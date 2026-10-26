# Spotify Quiz

A real-time multiplayer music quiz application powered by Spotify Premium, TanStack Start, Expo (React Native), and Effect.

## Language

**Host**:
A Spotify Premium subscriber who authenticates via Spotify OAuth, creates and manages quizzes in Studio, and hosts a Game Session on a big screen.
_Avoid_: Admin, presenter, room owner, master

**Player**:
A participant who joins a Game Session using a room code on their mobile device or web browser without requiring an account.
_Avoid_: Guest, contestant, client, user

**Quiz**:
A curated collection of songs with configured question rules, snippet time offsets, and answer properties created by a Host.
_Avoid_: Game pack, tracklist, playlist

**Quiz Item (or Quiz Song)**:
A single song within a Quiz containing Spotify track metadata, question type, snippet start/end timestamps, accepted answers, and answer criteria.
_Avoid_: Question, track entry, card

**Question Type**:
The property players must identify for a given song: `TRACK_NAME`, `ARTIST_NAME`, or `FILL_IN_THE_GAP`.
_Avoid_: Challenge mode, quiz mode

**Accepted Answers**:
A list of pre-cleaned, normalized answer variations (e.g. individual collaborating artists, titles without remaster suffixes) automatically generated and editable by the Host in Studio.
_Avoid_: Correct answer string, answer options, choices

**Lobby**:
The pre-game waiting room identified by a unique join code where Players assemble before the Host starts the game.
_Avoid_: Room, waiting area, staging

**Game Session**:
An active, stateful playthrough of a Quiz running across the Host screen and all connected Player controllers.
_Avoid_: Match, round, tournament

**Speed Mode**:
The default game mode where every song is open to all connected Players simultaneously, and the fastest correct guess wins the point.
_Avoid_: Free for all, buzzer mode

**Turn-Based Mode**:
An alternative game mode where songs are presented sequentially to a rotating Active Player, who may guess or pass before the round falls back to other players or a speed round.
_Avoid_: Circle mode, rotation

**Round Phase**:
The three distinct lifecycle states of a single song challenge:
1. `ANNOUNCING`: Displays the upcoming Question Type on both Host and Player screens before audio starts.
2. `GUESSING`: Streams Spotify audio on the Host screen, starts the round timer, and accepts Player guesses.
3. `REVEALED`: Shows correct answer and winner while lowering playback volume for ambient listening until the Host triggers the next round.
_Avoid_: Round step, turn state, game tick

**Gap Snippet**:
A single contiguous sequence of one or more words enclosed in brackets `[hidden words]` in a lyrics question.
_Avoid_: Blanks, multiple gaps, masked text

**Guess**:
An answer submitted by a player, evaluated against the song's Accepted Answers via normalized fuzzy matching.
_Avoid_: Answer submission, response, input
