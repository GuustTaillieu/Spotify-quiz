# 0009: Spotify Token Lifecycle Management via Effect Service

We decided to manage Spotify OAuth access tokens using an Effect service with proactive pre-emptive refreshing before token expiration.

## Context

Spotify access tokens expire strictly after 60 minutes. If a host runs an extended quiz session, API calls or Web Playback SDK streaming can suddenly fail with 401 Unauthorized errors if token refreshing is only handled manually or reactively after failure.

## Decision

We implement a dedicated `SpotifyTokenService` in the server layer. Whenever any procedure or Web Playback token endpoint accesses Spotify credentials, the service checks if the token expiration timestamp is within 5 minutes of expiry. If expiring, it immediately executes an Effect HTTP call to Spotify's `/api/token` using the persisted refresh token, writes the renewed credentials to PostgreSQL via Drizzle, and returns the valid token.

## Consequences

- Completely transparent token renewals with zero interruptions to live party games.
- Concurrency-safe: duplicate refresh calls are avoided via Effect memoization and database locks.
