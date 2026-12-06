---
type: object
cluster: state
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Game question
description: question generators per game; invariants tested for every verb x level
entity: src/lib/games.ts
---

# Game question (`Q`, `makeQ`)

One question in one of eight games (picture, listen, conjugate, complete, timetravel, translate, build, pronounce), with options, answer and the phrase read aloud.

## Why this shape

Every game reduces to the same `Q` so `components/games.tsx` renders any of them, and tests can generate every game × verb × level and check invariants. `spoken` is the exact text played after the answer, which ties games to recordings.

## Shape

- `Kind` — `src/lib/games.ts:10`; `Q` — `src/lib/games.ts:13`
- Quizzable tenses: unlocked ids (or level), never `usage`-tagged (literary) tenses — `src/lib/games.ts:33`
- Persons limited to everyday use for the variant — `src/lib/games.ts:37`
- `NEEDS_OTHER_LANGUAGE` (translate, build) and `playable` — `src/lib/games.ts:48`
- `makeQ(kind, verb, pool, level, target, native, opts)` — `src/lib/games.ts:52`; `pronunciationScore` / `PASS_SCORE` — `src/lib/games.ts:184`

## Connected to

- **joins:** [conjugate-dispatch](../engine/conjugate-dispatch.md), [target-config](../content/target-config.md) (cues, travel), [adaptive-session](adaptive-session.md) (`weightedPick`)
- **looks-like-but-is-not:** the game UI — that is `src/components/games.tsx`

## If you change this

- **Hits:** `src/lib/games.test.ts`; **`src/lib/phrases.test.ts` fails if a game can say something not in `targetPhrases()`** ([phrase-list](../audio/phrase-list.md)); a new `Kind` touches `stats` keys ([profile-and-progress](profile-and-progress.md)) and missions counting kinds ([rewards](rewards.md))
- **Does not hit:** the engines ([french-engine](../engine/french-engine.md))

## Surfaces

| Surface | Role |
|---|---|
| `components/games.tsx`, Practice | call |

## See

- Source: [src/lib/games.ts](../../../../src/lib/games.ts)
