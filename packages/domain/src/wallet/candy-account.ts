import { failure, type DomainResult, success } from '../common/result.js';

export type CandyTransactionType = 'PURCHASE' | 'BONUS' | 'BET' | 'REWARD' | 'DAILY_GIFT';

export interface CandyTransaction {
  readonly id: string;
  readonly userId: string;
  readonly type: CandyTransactionType;
  readonly amount: number;
  readonly balanceAfter: number;
  readonly createdAt: Date;
}

export interface CandyAccountSnapshot {
  readonly id: string;
  readonly userId: string;
  readonly balance: number;
  readonly updatedAt: Date;
}

export class CandyAccount {
  private constructor(private readonly snapshot: CandyAccountSnapshot) {}

  static restore(snapshot: CandyAccountSnapshot): DomainResult<CandyAccount> {
    if (!Number.isInteger(snapshot.balance) || snapshot.balance < 0) {
      return failure('INVALID_AMOUNT', 'Candy account balance must be a non-negative integer.');
    }

    return success(new CandyAccount(snapshot));
  }

  static open(id: string, userId: string, openedAt: Date): CandyAccount {
    return new CandyAccount({ id, userId, balance: 0, updatedAt: openedAt });
  }

  get id(): string {
    return this.snapshot.id;
  }

  get userId(): string {
    return this.snapshot.userId;
  }

  get balance(): number {
    return this.snapshot.balance;
  }

  credit(amount: number, updatedAt: Date): DomainResult<CandyAccount> {
    if (!Number.isInteger(amount) || amount <= 0) {
      return failure('INVALID_AMOUNT', 'Credit amount must be a positive integer.');
    }

    return success(
      new CandyAccount({
        ...this.snapshot,
        balance: this.snapshot.balance + amount,
        updatedAt
      })
    );
  }

  debit(amount: number, updatedAt: Date): DomainResult<CandyAccount> {
    if (!Number.isInteger(amount) || amount <= 0) {
      return failure('INVALID_AMOUNT', 'Debit amount must be a positive integer.');
    }

    if (amount > this.snapshot.balance) {
      return failure('INSUFFICIENT_BALANCE', 'Candy account cannot have a negative balance.');
    }

    return success(
      new CandyAccount({
        ...this.snapshot,
        balance: this.snapshot.balance - amount,
        updatedAt
      })
    );
  }

  toSnapshot(): CandyAccountSnapshot {
    return { ...this.snapshot };
  }
}
