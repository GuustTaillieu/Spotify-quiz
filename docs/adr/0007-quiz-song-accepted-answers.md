# 0007: Pre-Cleaned and Host-Curated Accepted Answers

We decided that each Quiz Song stores a list of `acceptedAnswers` that is pre-populated automatically via Spotify metadata cleaning algorithms and fully editable by the Host in Studio.

## Context

In live music trivia, songs frequently have complex metadata such as `"Under Pressure - Remastered 2011"` or `"David Bowie, Queen"`. Strict string matching causes false negatives that frustrate players who correctly identified the song or artist.

## Decision

1. **Automatic Pre-population**: When a song is added to a Quiz, an Effect service generates a set of candidate answers by:
   - Stripping remaster strings, bonus track labels, parentheses, and brackets.
   - Splitting collaborating artists (commas, `&`, `feat.`, `with`).
2. **Host Studio Customization**: In Quiz Studio, the Host can add aliases, abbreviations, or colloquial names (e.g. `"RHCP"` for `"Red Hot Chili Peppers"`), or remove unwanted options.
3. **Fuzzy Matching**: Incoming guesses are matched against any accepted answer using normalized string comparison that ignores casing, accents, punctuation, and minor typographical errors.

## Consequences

- Drastically reduces false negatives in live gameplay.
- Gives quiz creators full control over trivia strictness.
- Stored as a JSON array of strings in PostgreSQL and typed as `Schema.Array(Schema.String)` in `@quiz/domain`.
