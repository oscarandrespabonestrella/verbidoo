---
type: object
cluster: cloud
universe: ghost
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Content schema (Phase 2)
description: content-in-Postgres design; not wired, do not build against it
entity: supabase/schema.sql
---

# Content schema, Phase 2 (`supabase/schema.sql`)

A planned Postgres model of the content (languages, concepts, lemmas, tenses, conjugations, sentences, media). **Ghost:** nothing in `src/` reads it.

## Why this shape

It mirrors the concept-based content model ([verb-concept](../content/verb-concept.md)) for a future where content is edited in a database. Its header still says "Verb Adventure" and "Not used by the MVP yet" — `supabase/schema.sql:1`.

## Shape

- Tables `language`, `language_variant`, `verb_concept`, `lemma`, `lemma_meaning`, `tense`, `conjugation`, `example_sentence`, `sentence_text`, `media` — `supabase/schema.sql:3`–`66`

## Connected to

- **looks-like-but-is-not:** [child-profile-row](child-profile-row.md) (the table actually in use); [verb-concept](../content/verb-concept.md) (the content actually in use, in TypeScript)

## If you change this

- **Hits:** nothing at runtime
- **Does not hit:** the app, tests or sync — do not edit it expecting an effect

## Surfaces

| Surface | Role |
|---|---|
| none | — |

## See

- Source: [supabase/schema.sql](../../../../supabase/schema.sql)
