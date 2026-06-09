import assert from 'node:assert/strict';
import { CandyAccount, RouletteGame, WalletService } from '../packages/domain/dist/index.js';

class InMemoryWalletRepository {
  account = CandyAccount.open('account-1', 'user-1', new Date('2026-01-01T00:00:00.000Z'));
  transactions = [];

  async findAccountByUserId(userId) {
    return this.account?.userId === userId ? this.account : null;
  }

  async saveAccount(account) {
    this.account = account;
  }

  async appendTransaction(transaction) {
    this.transactions.push(transaction);
  }

  async listTransactions(userId) {
    return this.transactions.filter((transaction) => transaction.userId === userId);
  }
}

const repository = new InMemoryWalletRepository();
const service = new WalletService(repository, { nextId: () => 'tx-1' }, { now: () => new Date('2026-01-01T12:00:00.000Z') });
const credit = await service.credit('user-1', 100, 'PURCHASE');
assert.equal(credit.ok, true);
assert.equal(credit.value.account.balance, 100);

const overBet = await service.placeBet('user-1', 101);
assert.equal(overBet.ok, false);
assert.equal(overBet.error.code, 'INSUFFICIENT_BALANCE');

const roulette = new RouletteGame({ nextFloat: () => 7 / 37 });
const spin = roulette.spin({ kind: 'NUMBER', number: 7, amount: 5 });
assert.equal(spin.ok, true);
assert.equal(spin.value.reward, 180);
assert.equal(spin.value.won, true);
