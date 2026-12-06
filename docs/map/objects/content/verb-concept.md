---
type: object
cluster: content
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Verb concept
description: one verb = a concept with a lemma per language and parallel example sentences (verbs.ts, verbs-more.ts, meanings.ts, notes-extra.ts)
entity: src/data/verbs.ts
---

# Verb concept (`Verb`, `VERBS`)

A verb is a *concept* (`eat`) carrying one lemma per language (en, es, pt, fr, nl, it), a meaning per interface language and two parallel example sentences; product UI calls it "a verb".

## Why this shape

Modelling the concept, not the French word, gives cross-language comparison and translations for free: every game that needs "the same verb in the child's language" reads a sibling field. Only irregular data is stored; the engines build the rest.

## Shape

- `Verb` = `id, emoji, cat, en, es, pt, fr, nl, it, mean, ex` — `src/data/verbs.ts:32`
- Hand-written part is `BaseVerb` (no fr/nl/it, `mean` only en/es/pt) — `src/data/verbs.ts:40`; rows in `BASE` (`src/data/verbs.ts:42`) and `MORE_VERBS` (`src/data/verbs-more.ts:8`)
- `VERBS` joins each base row to `FRENCH[id]`, `DUTCH[id]`, `ITALIAN[id]`, `MEANING_FR[id]`, `MEANING_IT[id]` by **id** — `src/data/verbs.ts:397`
- `Sentence` = `[en, es, pt-BR, pt-PT?]`, conjugated verb in `{braces}` — `src/data/verbs.ts:30`; fr/nl/it sentences live on their lemmas
- `NOTES_EXTRA` holds French/Italian notes **keyed by the English note text** — `src/data/notes-extra.ts:8`

## Connected to

- **owns:** [irregular-forms](irregular-forms.md) (joined by id)
- **owned-by:** none; it is the root of content
- **joins:** [ui-strings](ui-strings.md) (`Category`, `Text3`, `Variant`)
- **looks-like-but-is-not:** a database row — [content-schema](../cloud/content-schema.md) is the unbuilt Postgres version

## If you change this

- **Hits:** every phrase said aloud ([phrase-list](../audio/phrase-list.md)) → `npm run audio:list` and re-record; a new id needs entries in `FRENCH`, `DUTCH`, `ITALIAN`, `MEANING_FR`, `MEANING_IT` or the join yields `undefined`; changing an English note's text orphans its `NOTES_EXTRA` entry; renaming an id orphans stored progress keyed `${lang}:${verbId}` ([profile-and-progress](../state/profile-and-progress.md))
- **Does not hit:** the engines' rules ([french-engine](../engine/french-engine.md)) — content only feeds them

## Surfaces

| Surface | Role |
|---|---|
| every page, `lib/games.ts`, `lib/adaptive.ts`, `lib/phrases.ts` | read |
| `scripts/wiktionary.test.ts` | reads to check forms |

## See

- Source: [src/data/verbs.ts](../../../../src/data/verbs.ts)
