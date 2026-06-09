import { failure, type DomainResult, success } from '../common/result.js';
import type { CandyAccount, CandyTransaction, CandyTransactionType } from './candy-account.js';
import type { WalletRepository } from './wallet-repository.js';

export interface IdGenerator {
  nextId(): string;
}

export interface Clock {
  now(): Date;
}

export interface WalletOperationResult {
  readonly account: CandyAccount;
  readonly transaction: CandyTransaction;
}

export class WalletService {
  constructor(
    private readonly repository: WalletRepository,
    private readonly ids: IdGenerator,
    private readonly clock: Clock
  ) {}

  async credit(userId: string, amount: number, type: Exclude<CandyTransactionType, 'BET'>): Promise<DomainResult<WalletOperationResult>> {
    const account = await this.repository.findAccountByUserId(userId);
    if (account === null) {
      return failure('INVALID_AMOUNT', 'Candy account was not found for user.');
    }

    const updated = account.credit(amount, this.clock.now());
    if (!updated.ok) {
      return updated;
    }

    const transaction = this.createTransaction(userId, type, amount, updated.value.balance);
    await this.repository.saveAccount(updated.value);
    await this.repository.appendTransaction(transaction);

    return success({ account: updated.value, transaction });
  }

  async placeBet(userId: string, amount: number): Promise<DomainResult<WalletOperationResult>> {
    const account = await this.repository.findAccountByUserId(userId);
    if (account === null) {
      return failure('INVALID_AMOUNT', 'Candy account was not found for user.');
    }

    const updated = account.debit(amount, this.clock.now());
    if (!updated.ok) {
      return updated;
    }

    const transaction = this.createTransaction(userId, 'BET', -amount, updated.value.balance);
    await this.repository.saveAccount(updated.value);
    await this.repository.appendTransaction(transaction);

    return success({ account: updated.value, transaction });
  }

  private createTransaction(userId: string, type: CandyTransactionType, amount: number, balanceAfter: number): CandyTransaction {
    return {
      id: this.ids.nextId(),
      userId,
      type,
      amount,
      balanceAfter,
      createdAt: this.clock.now()
    };
  }
}
