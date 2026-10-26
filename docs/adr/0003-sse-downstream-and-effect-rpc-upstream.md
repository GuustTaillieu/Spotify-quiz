# 0003: Real-Time Transport: SSE Downstream and Effect RPC Upstream

We decided to reject standalone WebSocket servers in favor of Server-Sent Events (SSE) for downstream broadcasts and typed Effect RPC for upstream player actions.

## Context

The previous prototype relied on NestJS WebSockets (`@nestjs/websockets` / socket.io). Because TanStack Start runs directly on HTTP Web request/response primitives without a dedicated socket gateway daemon, WebSockets would introduce infrastructure fragmentation, complex session proxying, and deployment overhead.

## Decision

1. **Downstream Event Stream**: The Host and Mobile players subscribe to real-time events via an SSE endpoint (`GET /api/lobby/:code/events`). Events are converted from Effect `Stream` to Web `ReadableStream` on the server and validated using `Schema.decodeUnknownSync(LobbyEvent)` on the client.
2. **Upstream Player Actions**: Players execute actions (joining lobbies, submitting guesses, passing turns) via strongly typed Effect RPC calls (`POST /api/rpc`) derived from `QuizRpcs`.

## Consequences

- No external WebSocket daemon or reverse-proxy socket configuration needed.
- Browsers handle automatic reconnection natively via `EventSource`.
- Mobile uses standard HTTP fetch streaming with zero additional socket libraries.
- Strict compile-time error tags enforced on all upstream operations.
