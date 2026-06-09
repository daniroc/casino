export type Role = 'GUEST' | 'USER' | 'MODERATOR' | 'ADMIN';

export interface UserProfile {
  readonly id: string;
  readonly username: string;
  readonly email: string;
  readonly roles: readonly Role[];
  readonly createdAt: string;
}

export interface PaginatedResponse<T> {
  readonly items: readonly T[];
  readonly total: number;
  readonly page: number;
  readonly pageSize: number;
}
