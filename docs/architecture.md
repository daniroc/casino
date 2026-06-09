# Arquitectura hexagonal

La plataforma separa el dominio de los detalles técnicos para que los casos de uso sean testeables y estables.

```text
Frontend
   │ REST / WebSocket
Application
   │ puertos
Domain
   │ interfaces
Infrastructure
```

## Reglas obligatorias

1. Los casos de uso no importan Prisma, Redis ni controladores HTTP.
2. Todo acceso a base de datos pasa por repositorios definidos como puertos.
3. La infraestructura implementa los puertos del dominio.
4. Las transacciones monetarias registran siempre `balanceAfter`.
5. Ninguna operación puede producir saldo negativo.

## Módulos iniciales

- `CandyAccount`: entidad de monedero.
- `CandyTransaction`: registro inmutable de movimientos.
- `RouletteGame`: motor de ruleta determinista bajo RNG inyectado.
- `WalletRepository`: puerto de persistencia para monederos.
