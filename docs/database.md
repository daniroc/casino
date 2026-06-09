# Modelo relacional inicial

## users

- `id`
- `username`
- `email`
- `password_hash`
- `created_at`

## candy_accounts

- `id`
- `user_id`
- `balance`
- `updated_at`

## candy_transactions

- `id`
- `user_id`
- `type`
- `amount`
- `balance_after`
- `created_at`

## game_sessions

- `id`
- `user_id`
- `game`
- `bet`
- `reward`
- `result`
- `created_at`
