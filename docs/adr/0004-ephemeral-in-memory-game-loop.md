# 0004: Ephemeral In-Memory Game Loop

We decided that active Game Sessions, player scores, round timers, and buzz-in states will exist exclusively in memory during gameplay and will not be persisted to PostgreSQL.

## Context

A music quiz is a fast-paced live party game with high-frequency state updates (15-second countdowns, buzzer hits, rapid guesses, pass rotations). Writing each turn or guess event to a database table incurs disk I/O, latency, and unnecessary schema maintenance.

## Decision

- Game sessions and lobbies are held in memory using Effect `Ref<Map<string, GameSession>>` attached to `globalThis` to preserve state across dev server HMR cycles.
- When a game concludes, the scoreboard is broadcasted to connected clients. Finished sessions are pruned from memory without writing score history to the database.
- The database is reserved strictly for durable resources: Quizzes, Quiz Songs, and Host Accounts.

## Consequences

- Ultra-fast sub-millisecond gameplay response times without database bottlenecks.
- If the server process completely restarts during an active match, active in-progress games are lost, which is acceptable for ephemeral party lobbies.
