# Candy Casino Platform

Plataforma académica de entretenimiento con moneda virtual **Caramelos**. El monorepo está preparado para trabajar arquitectura hexagonal, APIs REST, WebSockets, persistencia relacional, seguridad, observabilidad y testing.

> Este proyecto no utiliza npm para la gestión de dependencias. Usa `pnpm` y conserva `pnpm-lock.yaml` como única fuente de resolución.

## Estructura

```text
apps/
  web/         # SvelteKit + TypeScript + Tailwind + PWA
  api/         # NestJS + TypeScript + Prisma
packages/
  domain/      # Entidades, puertos y casos de uso sin dependencias de infraestructura
  ui/          # Componentes compartidos
  shared/      # Tipos y contratos compartidos
  auth/        # Contratos de autenticación y autorización
services/
  game-engine/ # Orquestación de juegos
  candy-wallet/# Operaciones de monedero
  ranking/     # Cálculo de rankings
infra/         # Docker, Nginx y despliegue

docs/          # Documentación del proyecto
```

## Principios

- TypeScript strict y sin `any`.
- Arquitectura hexagonal: los casos de uso dependen de puertos, no de Prisma.
- Saldo de caramelos nunca negativo.
- JWT, refresh tokens, cookies HttpOnly, Argon2, rate limit, CSRF y validación de entrada.
- Pruebas automáticas obligatorias con objetivo mínimo de cobertura del 80%.

## Primeros comandos

```bash
corepack enable
pnpm install
pnpm test
pnpm typecheck
```
