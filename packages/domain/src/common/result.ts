export type DomainResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: DomainError };

export type DomainErrorCode =
  | 'INVALID_AMOUNT'
  | 'INSUFFICIENT_BALANCE'
  | 'INVALID_BET'
  | 'INVALID_ROULETTE_CHOICE';

export interface DomainError {
  readonly code: DomainErrorCode;
  readonly message: string;
}

export const success = <T>(value: T): DomainResult<T> => ({ ok: true, value });

export const failure = <T = never>(code: DomainErrorCode, message: string): DomainResult<T> => ({
  ok: false,
  error: { code, message }
});
