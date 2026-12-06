---
type: object
cluster: content
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Irregular forms
description: explicit per-verb irregular data and spoken stems (french.ts, dutch.ts, italian.ts); not native-reviewed
entity: src/data/french.ts
---

# Irregular forms (`FrLemma`, `NlLemma`, `ItLemma`)

Per-verb lemma records for French, Dutch and Italian that list only what the rule engine gets wrong; product UI shows them as the "Irregular / Spelling / Regular" badge.

## Why this shape

Accuracy over quantity: a regular verb is `inf` + `syl` (+ `ipa`), and every extra field is an exception the engine cannot derive. Small explicit data is reviewable; bulk tables are not. None of it is native-reviewed yet.

## Shape

- `FrLemma`: `inf, syl, ipa`, optional `pres, fut, pp, etre, imp, ps, subj, imper, ppres, pronominal, noImper, stems`, `ex`, `exCA` — `src/data/french.ts:23`; spoken stems `Stems` — `src/data/french.ts:21`
- `NlLemma`: `stem, pres, past, pp, aux, sep, prep, noGe, refl, noImper, imper, subj`, `ex`, `exBE` — `src/data/dutch.ts:15`
- `ItLemma`: `pres, imperf, fut, pp, ger, essere, isc`, `ex` — `src/data/italian.ts:9` (interface/comparison only)
- Records keyed by verb id: `FRENCH` `src/data/french.ts:36`, `DUTCH` `src/data/dutch.ts:30`, `ITALIAN` `src/data/italian.ts:16`
- es/pt irregulars are `RomLemma` inside the verb row — `src/data/verbs.ts:21`

## Connected to

- **owned-by:** [verb-concept](verb-concept.md) (joined by id)
- **joins:** [french-engine](../engine/french-engine.md), [dutch-engine](../engine/dutch-engine.md), [comparison-languages](../engine/comparison-languages.md)
- **looks-like-but-is-not:** full conjugation tables — those come only from [conjugate-dispatch](../engine/conjugate-dispatch.md)

## If you change this

- **Hits:** forms checked by `npm test` and `npm run check:fr` (must pass before shipping); phrases said aloud → `npm run audio:list` + re-record ([phrase-list](../audio/phrase-list.md)); French `stems` change stem colouring on the verb page and the stem-family filter in the library
- **Does not hit:** [verb-concept](verb-concept.md) ids or meanings

## Surfaces

| Surface | Role |
|---|---|
| `src/engine/*.ts` | read |
| `scripts/wiktionary.test.ts` | checks against Wiktionary |
| native reviewers (pending) | should review |

## See

- Source: [src/data/french.ts](../../../../src/data/french.ts), [src/data/dutch.ts](../../../../src/data/dutch.ts), [src/data/italian.ts](../../../../src/data/italian.ts)
