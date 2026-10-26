import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "./schema/index"

const connectionString = process.env.DATABASE_URL || "postgres://postgres:postgres@localhost:5432/spotify_quiz"

// For queries
export const client = postgres(connectionString, { max: 10 })
export const db = drizzle(client, { schema })

export type Database = typeof db
