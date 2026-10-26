# 0010: Discriminated Union Domain Modeling for Quiz Songs and Client Prompts

We decided to model Quiz Songs (`QuizSong`) and client-side round prompts (`RoundPrompt`) as strict Discriminated Unions of Tagged Classes rather than single flat classes with nullable fields.

## Context

When modeling domain concepts that vary by question type (such as track title, artist name, and lyrics gaps), naive models often create a single object with nullable fields (`lyricsGap: null | string`, `hiddenWordCount: null | number`). This "nullable soup" leaks database storage concessions into domain logic, allows invalid combinations (such as a Title question having lyric gaps), and forces null checks throughout consumer code.

Furthermore, sending full song objects to clients exposes answers in network requests, allowing players to cheat using browser developer tools or HTTP proxies.

## Decision

1. **Pure Domain Discriminated Union**:
   - `TrackNameQuizSong` (`_tag: "TrackNameQuizSong"`)
   - `ArtistNameQuizSong` (`_tag: "ArtistNameQuizSong"`)
   - `FillInTheGapQuizSong` (`_tag: "FillInTheGapQuizSong"`, containing `lyricsWithGap: string`)
2. **Deterministic Computations**: Properties like `hiddenWordCount` and `maskedLyrics` are derived functions on `lyricsWithGap`, avoiding duplicated or desynchronized state.
3. **Zero-Leak Client Prompts**: During active guessing, clients receive a sanitized `RoundPrompt` (`TrackNameRoundPrompt`, `ArtistNameRoundPrompt`, or `FillInTheGapRoundPrompt`). The targeted answer property and `acceptedAnswers` are strictly withheld until the `ROUND_ENDED` event.

## Consequences

- Full TypeScript exhaustiveness checking via `switch (prompt._tag)`.
- Zero nullable fields (`NullOr`) on specialized domain variants.
- 100% cheat-proof network payload: inspecting network traffic reveals no answers during active rounds.
- Database persistence layer (`shared/db`) handles mapping between the discriminated union and the flattened PostgreSQL table.
