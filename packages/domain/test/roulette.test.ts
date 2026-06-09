import { describe, expect, it } from 'vitest';
import { RouletteGame, type RandomNumberGenerator } from '../src/index.js';

const rngReturning = (value: number): RandomNumberGenerator => ({ nextFloat: () => value });

describe('RouletteGame', () => {
  it('pays number bets with a 36x multiplier', () => {
    const game = new RouletteGame(rngReturning(7 / 37));

    const result = game.spin({ kind: 'NUMBER', number: 7, amount: 5 });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value).toMatchObject({ number: 7, color: 'RED', parity: 'ODD', reward: 180, won: true });
  });

  it('rejects invalid roulette numbers', () => {
    const game = new RouletteGame(rngReturning(0));

    const result = game.spin({ kind: 'NUMBER', number: 37, amount: 5 });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.error.code).toBe('INVALID_ROULETTE_CHOICE');
  });
});
