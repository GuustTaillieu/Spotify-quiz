# 0006: Effect Schema Standardization (Replacing Zod)

We decided to standardize exclusively on `effect/Schema` across the entire monorepo for domain modeling, network contracts, database parsing, and form validation, eliminating Zod completely.

## Context

Many React projects use Zod alongside other validation libraries. However, our architecture is built around Effect 4.0 LTS. Maintaining Zod alongside Effect leads to dual schema definitions, redundant bundle size, and impedance mismatches when converting between Zod issues and Effect `TaggedError`s.

## Decision

All schemas, transformations, inputs, and error models are defined using `Schema` from `effect`. UI forms and route parameters parse and validate directly through `Schema.decodeUnknownEffect` or `Schema.decodeUnknownSync`.

## Consequences

- Zero duplicate schema maintenance across frontend and backend.
- Elimination of `@zod` dependencies from all packages.
- Compile-time error matching via `Schema.TaggedError` without manual error translation.
