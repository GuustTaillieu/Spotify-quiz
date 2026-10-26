import { Schema } from "effect"

export const GameMode = Schema.Literals(["SPEED_MODE", "TURN_BASED"])
export type GameMode = typeof GameMode.Type

export const RoundPhase = Schema.Literals(["ANNOUNCING", "GUESSING", "REVEALED"])
export type RoundPhase = typeof RoundPhase.Type

// Cooldown rule configurable by host in lobby settings
export const CooldownRule = Schema.Union([
  Schema.TaggedStruct("NoCooldown", {}),
  Schema.TaggedStruct("OneShot", {}),
  Schema.TaggedStruct("CustomSeconds", { seconds: Schema.Number })
])
export type CooldownRule = typeof CooldownRule.Type

export const SubmitGuessInput = Schema.Struct({
  lobbyCode: Schema.String,
  player: Schema.String,
  guess: Schema.String
})
export type SubmitGuessInput = typeof SubmitGuessInput.Type

export const Scoreboard = Schema.Record(Schema.String, Schema.Number)
export type Scoreboard = typeof Scoreboard.Type

// --- Client-Safe Round Prompts (Zero Cheating / No Answers Sent) ---
class BasePromptProps extends Schema.Class<BasePromptProps>("BasePromptProps")({
  startOffsetMs: Schema.Number,
  endOffsetMs: Schema.Number,
  isMultipleChoice: Schema.Boolean,
  multipleChoiceOptions: Schema.Array(Schema.String),
}) {}

export class TrackNameRoundPrompt extends BasePromptProps.extend<TrackNameRoundPrompt>("TrackNameRoundPrompt")({
  _tag: Schema.Literal("TrackNameRoundPrompt"),
  artist: Schema.String,
}) {}

export class ArtistNameRoundPrompt extends BasePromptProps.extend<ArtistNameRoundPrompt>("ArtistNameRoundPrompt")({
  _tag: Schema.Literal("ArtistNameRoundPrompt"),
  title: Schema.String,
}) {}

export class FillInTheGapRoundPrompt extends BasePromptProps.extend<FillInTheGapRoundPrompt>("FillInTheGapRoundPrompt")({
  _tag: Schema.Literal("FillInTheGapRoundPrompt"),
  title: Schema.String,
  artist: Schema.String,
  maskedLyrics: Schema.String,
  hiddenWordCount: Schema.Number,
}) {}

export const RoundPrompt = Schema.Union([
  TrackNameRoundPrompt,
  ArtistNameRoundPrompt,
  FillInTheGapRoundPrompt,
])
export type RoundPrompt = typeof RoundPrompt.Type

export class Game extends Schema.TaggedClass<Game>("Game")(
  "Game",
  {
    lobbyCode: Schema.String,
    mode: GameMode,
    cooldownRule: CooldownRule,
    currentRound: Schema.Number,
    totalRounds: Schema.Number,
    roundPhase: RoundPhase,
    activePlayerId: Schema.NullOr(Schema.String),
    scoreboard: Scoreboard,
  }
) {}

// --- Domain Errors ---
export class GameNotFoundError extends Schema.TaggedError<GameNotFoundError>()(
  "GameNotFoundError",
  {
    lobbyCode: Schema.String
  }
) {}

export class GameAlreadyStartedError extends Schema.TaggedError<GameAlreadyStartedError>()(
  "GameAlreadyStartedError",
  {
    lobbyCode: Schema.String
  }
) {}

export class PlayerCooldownActiveError extends Schema.TaggedError<PlayerCooldownActiveError>()(
  "PlayerCooldownActiveError",
  {
    player: Schema.String,
    remainingSeconds: Schema.Number,
  }
) {}

export class PlayerLockedOutError extends Schema.TaggedError<PlayerLockedOutError>()(
  "PlayerLockedOutError",
  {
    player: Schema.String,
    message: Schema.String,
  }
) {}

export class NotYourTurnError extends Schema.TaggedError<NotYourTurnError>()(
  "NotYourTurnError",
  {
    lobbyCode: Schema.String,
    activePlayerId: Schema.NullOr(Schema.String)
  }
) {}

// --- Domain Events ---
export class RoundAnnouncedEvent extends Schema.TaggedClass<RoundAnnouncedEvent>("RoundAnnouncedEvent")(
  "ROUND_ANNOUNCED",
  {
    roundNumber: Schema.Number,
    totalRounds: Schema.Number,
    questionTag: Schema.Literals(["TrackNameQuizSong", "ArtistNameQuizSong", "FillInTheGapQuizSong"]),
    announcementText: Schema.String,
  }
) {}

export class RoundStartedEvent extends Schema.TaggedClass<RoundStartedEvent>("RoundStartedEvent")(
  "ROUND_STARTED",
  {
    roundNumber: Schema.Number,
    prompt: RoundPrompt,
    timeLimitSeconds: Schema.Number,
    activePlayerId: Schema.NullOr(Schema.String),
  }
) {}

export class RoundEndedEvent extends Schema.TaggedClass<RoundEndedEvent>("RoundEndedEvent")(
  "ROUND_ENDED",
  {
    winner: Schema.NullOr(Schema.String),
    revealedTitle: Schema.String,
    revealedArtist: Schema.String,
    revealedCoverArtUrl: Schema.String,
    revealedLyrics: Schema.NullOr(Schema.String),
    scoreboard: Scoreboard,
  }
) {}

export class GameOverEvent extends Schema.TaggedClass<GameOverEvent>("GameOverEvent")(
  "GAME_OVER",
  {
    finalScoreboard: Scoreboard,
  }
) {}

export const GameEvent = Schema.Union([
  RoundAnnouncedEvent,
  RoundStartedEvent,
  RoundEndedEvent,
  GameOverEvent,
])
export type GameEvent = typeof GameEvent.Type
