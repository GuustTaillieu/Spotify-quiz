# 0002: PostgreSQL and Drizzle ORM for Quizzes and Host Auth

We decided to use PostgreSQL with Drizzle ORM as our primary relational database, orchestrated locally via Docker Compose.

## Context

The backend is now consolidated directly into TanStack Start. We need a reliable, relational datastore to manage Spotify user accounts, sessions (via Better-Auth), and persisted Quiz track collections with snippet metadata.

## Decision

We use PostgreSQL with Drizzle ORM defined in `@quiz/db`. Schemas define `user`, `session`, `account` (holding Spotify OAuth access and refresh tokens), `quizzes`, and `quiz_songs`.

## Consequences

- Full relational integrity for quiz songs, user ownership, and Spotify account tokens.
- Standardized migrations managed via `drizzle-kit`.
- Requires a running PostgreSQL instance in local development (provided via `docker-compose.yml`).
