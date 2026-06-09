export type AuthRole = 'GUEST' | 'USER' | 'MODERATOR' | 'ADMIN';

export interface AuthSession {
  readonly userId: string;
  readonly roles: readonly AuthRole[];
  readonly accessTokenExpiresAt: string;
}

export interface TokenPair {
  readonly accessToken: string;
  readonly refreshToken: string;
}
