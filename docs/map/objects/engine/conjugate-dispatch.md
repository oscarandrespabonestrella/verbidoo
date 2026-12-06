---
type: object
cluster: engine
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: conjugate()
description: entry point - dispatches by language to the fr/nl engines and the comparison languages
entity: src/engine/conjugate.ts
---

# conjugate() and friends (`engine/conjugate.ts`)

The only door into the engines: given a `Verb` and a `Variant`, return its tense tables, infinitive, syllables, sentences, notes and spoken text.

## Why this shape

Callers never import a language engine directly for tables; one dispatcher keeps pages language-agnostic. The exceptions are French stem helpers (`frenchStems`, `stemFamily`, `COMPOUND`), imported straight from `engine/french.ts` by VerbPage and Library (and the `StemFamily` type by `components/ui.tsx`).

## Shape

- `conjugate(v, variant, pron)`: en inline, `fr` → `conjugateFrench`, `nl` → `conjugateDutch`, `it` → `conjugateItalian`, es/pt from `ES`/`PT` tables — `src/engine/conjugate.ts:167`
- `pronounFor` / `say` build the speakable "pronoun + form" (j' elision, que/qu') — `src/engine/conjugate.ts:16`, `src/engine/conjugate.ts:22`
- `infinitive`, `syllables`, `noteFor`, `ipaOf`, `hasPronominal` — `src/engine/conjugate.ts:192`–`208`
- `nonFiniteForms` (fr/nl only) — `src/engine/conjugate.ts:218`; `verbKind` (worst kind in level 1–2) — `src/engine/conjugate.ts:226`
- `COMPARABLE` merges `OWN` with `TARGETS[*].compare` — `src/engine/conjugate.ts:237`; `sentenceFor` (regional fallback) — `src/engine/conjugate.ts:242`

## Connected to

- **owns:** dispatch to [french-engine](french-engine.md), [dutch-engine](dutch-engine.md), [comparison-languages](comparison-languages.md)
- **joins:** [verb-concept](../content/verb-concept.md), [target-config](../content/target-config.md), [ui-strings](../content/ui-strings.md) (`PERSONS`)
- **looks-like-but-is-not:** `lib/games.ts` — that picks *which* form to ask; this only computes forms

## If you change this

- **Hits:** `say` / `pronounFor` / `sentenceFor` text → every clip name ([phrase-list](../audio/phrase-list.md)); `src/engine/conjugate.test.ts`, `scripts/wiktionary.test.ts`; Time Travel and comparison panel via `COMPARABLE`
- **Does not hit:** stored progress ([profile-and-progress](../state/profile-and-progress.md)) — only tense ids are persisted, not forms

## Surfaces

| Surface | Role |
|---|---|
| pages, `components/ui.tsx`, `lib/games.ts`, `lib/phrases.ts` | call |

## See

- Source: [src/engine/conjugate.ts](../../../../src/engine/conjugate.ts)
