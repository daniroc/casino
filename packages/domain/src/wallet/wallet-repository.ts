import type { CandyAccount, CandyTransaction } from './candy-account.js';

export interface WalletRepository {
  findAccountByUserId(userId: string): Promise<CandyAccount | null>;
  saveAccount(account: CandyAccount): Promise<void>;
  appendTransaction(transaction: CandyTransaction): Promise<void>;
  listTransactions(userId: string): Promise<readonly CandyTransaction[]>;
}
