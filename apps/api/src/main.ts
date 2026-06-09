export const apiBootstrapPlan = {
  framework: 'NestJS',
  persistence: 'Prisma through repository adapters only',
  security: ['JWT', 'refresh tokens', 'Argon2', 'HttpOnly cookies', 'rate limit', 'CSRF']
} as const;
