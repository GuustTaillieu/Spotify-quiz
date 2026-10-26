# 0005: Host-Only Spotify Web Playback SDK Audio Architecture

We decided that all audio playback will be handled exclusively by the Host web browser screen using the Spotify Web Playback SDK, with no audio streamed to player mobile phones.

## Context

Spotify deprecated 30-second preview URLs on the Web API for many tracks, and playing audio on dozens of individual phones simultaneously causes synchronization drift, echoing in a party room, and licensing complexity. The Host must have Spotify Premium to log in, and their screen is connected to the room's speakers or TV.

## Decision

1. **Host as Dedicated Audio Output**: The Spotify Web Playback SDK is loaded and initialized exclusively within the Host screen in `apps/web`.
2. **Precision Snippet Seeking**: When a round starts, the Host client automatically transfers playback to the browser SDK instance, seeks to `startOffsetMs`, plays the snippet, and pauses at `endOffsetMs`.
3. **Silent Player Controllers**: The mobile application (`apps/mobile`) and guest web view act solely as interactive input controllers (showing question prompts, masked lyrics, buzz-in buttons, and guess inputs) without downloading or playing audio.

## Consequences

- Zero audio sync drift across players in the room.
- Guaranteed full-track catalog availability through Spotify Premium.
- Mobile app remains lightweight and free of media player background audio requirements.
