import { describe, expect, it } from 'vitest';
import { CandyAccount, type CandyTransaction, type WalletRepository, WalletService } from '../src/index.js';

class InMemoryWalletRepository implements WalletRepository {
  private account: CandyAccount | null = CandyAccount.open('account-1', 'user-1', new Date('2026-01-01T00:00:00.000Z'));
  private readonly transactions: CandyTransaction[] = [];

  async findAccountByUserId(userId: string): Promise<CandyAccount | null> {
    return this.account?.userId === userId ? this.account : null;
  }

  async saveAccount(account: CandyAccount): Promise<void> {
    this.account = account;
  }

  async appendTransaction(transaction: CandyTransaction): Promise<void> {
    this.transactions.push(transaction);
  }

  async listTransactions(userId: string): Promise<readonly CandyTransaction[]> {
    return this.transactions.filter((transaction) => transaction.userId === userId);
  }
}

const fixedClock = { now: (): Date => new Date('2026-01-01T12:00:00.000Z') };
const sequentialIds = (): { nextId: () => string } => {
  let current = 0;
  return { nextId: (): string => `tx-${++current}` };
};

describe('WalletService', () => {
  it('credits caramelos and records balance_after', async () => {
    const repository = new InMemoryWalletRepository();
    const service = new WalletService(repository, sequentialIds(), fixedClock);

    const result = await service.credit('user-1', 100, 'PURCHASE');

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.account.balance).toBe(100);
    expect(result.value.transaction).toMatchObject({ amount: 100, balanceAfter: 100, type: 'PURCHASE' });
  });

  it('prevents negative candy balances', async () => {
    const repository = new InMemoryWalletRepository();
    const service = new WalletService(repository, sequentialIds(), fixedClock);

    const result = await service.placeBet('user-1', 1);

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.error.code).toBe('INSUFFICIENT_BALANCE');
  });
});
