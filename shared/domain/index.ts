import { Schema } from "effect"

export class NetworkError extends Schema.TaggedError<NetworkError>()("NetworkError", {
  message: Schema.String
}) {}

export * from "./contract"
export * from "./lobby"
export * from "./game"
export * from "./quiz"
export * from "./spotify"
export * from "./auth"
