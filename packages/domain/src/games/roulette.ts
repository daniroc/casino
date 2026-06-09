import { failure, type DomainResult, success } from '../common/result.js';
import type { RandomNumberGenerator } from './rng.js';

export type RouletteColor = 'RED' | 'BLACK' | 'GREEN';
export type RouletteParity = 'EVEN' | 'ODD';

export type RouletteBet =
  | { readonly kind: 'NUMBER'; readonly number: number; readonly amount: number }
  | { readonly kind: 'COLOR'; readonly color: Exclude<RouletteColor, 'GREEN'>; readonly amount: number }
  | { readonly kind: 'PARITY'; readonly parity: RouletteParity; readonly amount: number };

export interface RouletteSpinResult {
  readonly number: number;
  readonly color: RouletteColor;
  readonly parity: RouletteParity | 'NONE';
  readonly reward: number;
  readonly won: boolean;
}

const redNumbers = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

export class RouletteGame {
  constructor(private readonly rng: RandomNumberGenerator) {}

  spin(bet: RouletteBet): DomainResult<RouletteSpinResult> {
    const validation = validateBet(bet);
    if (!validation.ok) {
      return validation;
    }

    const number = Math.floor(this.rng.nextFloat() * 37);
    const color = getRouletteColor(number);
    const parity = number === 0 ? 'NONE' : number % 2 === 0 ? 'EVEN' : 'ODD';
    const won = isWinningBet(bet, number, color, parity);
    const reward = won ? bet.amount * getMultiplier(bet.kind) : 0;

    return success({ number, color, parity, reward, won });
  }
}

const validateBet = (bet: RouletteBet): DomainResult<void> => {
  if (!Number.isInteger(bet.amount) || bet.amount <= 0) {
    return failure('INVALID_BET', 'Roulette bet amount must be a positive integer.');
  }

  if (bet.kind === 'NUMBER' && (!Number.isInteger(bet.number) || bet.number < 0 || bet.number > 36)) {
    return failure('INVALID_ROULETTE_CHOICE', 'Roulette number must be between 0 and 36.');
  }

  return success(undefined);
};

const getRouletteColor = (number: number): RouletteColor => {
  if (number === 0) {
    return 'GREEN';
  }

  return redNumbers.has(number) ? 'RED' : 'BLACK';
};

const isWinningBet = (
  bet: RouletteBet,
  number: number,
  color: RouletteColor,
  parity: RouletteParity | 'NONE'
): boolean => {
  switch (bet.kind) {
    case 'NUMBER':
      return bet.number === number;
    case 'COLOR':
      return bet.color === color;
    case 'PARITY':
      return bet.parity === parity;
  }
};

const getMultiplier = (kind: RouletteBet['kind']): number => {
  switch (kind) {
    case 'NUMBER':
      return 36;
    case 'COLOR':
    case 'PARITY':
      return 2;
  }
};
