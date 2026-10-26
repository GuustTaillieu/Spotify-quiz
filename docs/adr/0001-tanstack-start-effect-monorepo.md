# 0001: TanStack Start and Effect 4 Monorepo Architecture

We decided to build the music quiz as a pnpm monorepo containing a full-stack TanStack Start application (`apps/web`), an Expo React Native mobile controller (`apps/mobile`), and shared domain/client libraries (`shared/*`). Backend server logic is hosted directly inside TanStack Start server functions and API routes using Effect 4.0 LTS instead of an independent NestJS backend service.

## Context

The previous prototype maintained a separate NestJS backend alongside TanStack Start and Expo, leading to duplicate domain models, manual synchronization overhead, and underutilization of TanStack Start's native server capabilities. Furthermore, typical TypeScript backends suffer from implicit exceptions and runtime type drifts across wire boundaries.

## Decision

1. **Unified Backend inside TanStack Start**: We eliminate the standalone NestJS backend. All server functions (`createServerFn`), Spotify OAuth callbacks, real-time event endpoints, and database interactions live directly within TanStack Start in `apps/web`.
2. **Effect 4.0 LTS as Core Engine**: All domain models, validation schemas, errors (`Schema.TaggedError`), business services, and API contracts (`RpcGroup` via `effect/rpc`) are defined using Effect.
3. **End-to-End Type Safety for Mobile & Web**: The mobile Expo app and the web client consume the backend via a shared, derived typed client (`@quiz/client-sdk`) generated from `QuizRpcs`, eliminating manual HTTP fetch calls, untyped REST endpoints, and schema drift.
4. **Stateful In-Memory Session Coordination**: Game sessions and lobbies live in unified Effect service layers backed by `globalThis` persistence to ensure state survives Vite dev server reloads and bridges server functions with API routes.

## Consequences

- Full typesafety across Web and Mobile with compile-time checked error handling (`Effect.catchTags`).
- Single deployment surface for web and backend services.
- Requires strict separation of client-safe schemas in `shared/domain` from server-only DB or secret logic.
