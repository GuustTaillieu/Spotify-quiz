import { Schema } from "effect"

// Helper to extract the hidden word count from "[words inside brackets]"
export function getGapWordCount(lyricsWithGap: string): number {
  const match = lyricsWithGap.match(/\[(.*?)\]/)
  if (!match || !match[1]) return 1
  return match[1].trim().split(/\s+/).filter(Boolean).length
}

// Helper to mask lyrics: "Never [gonna give] you up" -> "Never [__________] you up"
export function getMaskedLyrics(lyricsWithGap: string): string {
  return lyricsWithGap.replace(/\[(.*?)\]/g, (_, word) => `[${"_".repeat(Math.max(word.length, 6))}]`)
}

// Base properties shared by every quiz song
class BaseQuizSongProps extends Schema.Class<BaseQuizSongProps>("BaseQuizSongProps")({
  id: Schema.String,
  quizId: Schema.String,
  spotifyTrackId: Schema.String,
  trackTitle: Schema.String,
  trackArtist: Schema.String,
  trackAlbum: Schema.String,
  trackCoverArtUrl: Schema.String,
  startOffsetMs: Schema.Number,
  endOffsetMs: Schema.Number,
  acceptedAnswers: Schema.Array(Schema.String),
  isMultipleChoice: Schema.Boolean,
  multipleChoiceOptions: Schema.Array(Schema.String),
}) {}

export class TrackNameQuizSong extends BaseQuizSongProps.extend<TrackNameQuizSong>("TrackNameQuizSong")({
  _tag: Schema.Literal("TrackNameQuizSong"),
}) {}

export class ArtistNameQuizSong extends BaseQuizSongProps.extend<ArtistNameQuizSong>("ArtistNameQuizSong")({
  _tag: Schema.Literal("ArtistNameQuizSong"),
}) {}

export class FillInTheGapQuizSong extends BaseQuizSongProps.extend<FillInTheGapQuizSong>("FillInTheGapQuizSong")({
  _tag: Schema.Literal("FillInTheGapQuizSong"),
  lyricsWithGap: Schema.String, // e.g. "Never [gonna give] you up"
}) {}

export const QuizSong = Schema.Union([
  TrackNameQuizSong,
  ArtistNameQuizSong,
  FillInTheGapQuizSong,
])
export type QuizSong = typeof QuizSong.Type

export class Quiz extends Schema.TaggedClass<Quiz>("Quiz")(
  "Quiz",
  {
    id: Schema.String,
    creatorId: Schema.String,
    title: Schema.String,
    description: Schema.NullOr(Schema.String),
    isAiGenerated: Schema.Boolean,
    songs: Schema.Array(QuizSong),
    createdAt: Schema.Date,
  }
) {}
