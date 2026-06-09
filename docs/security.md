# Seguridad

- Contraseñas con Argon2.
- Access tokens JWT de vida corta.
- Refresh tokens rotados y almacenados como hash.
- Cookies `HttpOnly`, `Secure` y `SameSite=Lax` o `Strict` según el flujo.
- Rate limit por IP y por usuario autenticado.
- Protección CSRF para operaciones con cookies.
- Validación de entrada en adaptadores HTTP antes de invocar casos de uso.
- Logs de auditoría para administración y transacciones.
