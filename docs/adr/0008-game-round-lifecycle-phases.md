# 0008: Game Round Lifecycle Phases: Announce, Guess, and Ambient Reveal

We decided that every song challenge progresses through three distinct round states: `ANNOUNCING`, `GUESSING`, and `REVEALED` with continuous low-volume background playback.

## Context

User testing demonstrated two critical player behaviors:
1. Players look primarily at the Host's big screen and need to know the question type (e.g. "GUESS THE ARTIST") *before* the music plays.
2. Abruptly cutting off music when someone guesses right creates an awkward silence in party settings.

## Decision

1. **`ANNOUNCING` Phase**: Before audio begins, a transition screen prominently broadcasts `NEXT UP: [QUESTION TYPE]` to both the Host display and mobile controllers.
2. **`GUESSING` Phase**: The Spotify Web Playback SDK seeks to `startOffsetMs`, plays at full volume (100%), activates the timer, and enables the guess input on Player phones.
3. **`REVEALED` Phase**: When a player guesses correctly or time expires, the round reveals the answer, awards points, and immediately ducks playback volume to 25-30%, letting the song play in the background until the Host advances to the next round.

## Consequences

- Smooth, continuous party atmosphere without jarring audio cuts.
- Players are prepared for the specific challenge type before the snippet starts.
- Requires volume ducking commands (`setVolume(0.3)`) on the Host Spotify SDK player.
