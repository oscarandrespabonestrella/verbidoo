---
type: object
cluster: state
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Adaptive session
description: Leitner boxes, tense unlock path, session building (pure)
entity: src/lib/adaptive.ts
---

# Adaptive session (`Learner`, `adaptive.ts`)

Pure functions that decide what to practise next: Leitner review of verbs, which tense opens next, per-game difficulty and the verb list for a session.

## Why this shape

Kept pure (no store, no React) so it is fully unit-tested; `progress.ts` adapts `State` into a `Learner` for one language and calls in.

## Shape

- `VerbProgress` (box, due, correct, wrong), `Learner` — `src/lib/adaptive.ts:11`
- `INTERVALS` days per box, `NEW_PER_DAY` — `src/lib/adaptive.ts:22`; `review()` — `src/lib/adaptive.ts:31`
- `TENSE_PATH = TARGETS.fr.tensePath` is only the default when a `Learner` has no `path` — `src/lib/adaptive.ts:39`; `learner()` always passes the current language's path (`src/lib/progress.ts:227`)
- `nextUnlock` (≥ 6 tries, ≥ 75 %) — `src/lib/adaptive.ts:46`; `tenseWeight` — `src/lib/adaptive.ts:54`
- `buildSession`: focus → due → weak → ≤ 3 new → rest — `src/lib/adaptive.ts:92`; `recommendations` — `src/lib/adaptive.ts:113`

## Connected to

- **owned-by:** [profile-and-progress](profile-and-progress.md)
- **joins:** [target-config](../content/target-config.md) (`tensePath`), [game-question](game-question.md) (`Kind`)
- **looks-like-but-is-not:** [rewards](rewards.md) — XP and missions do not affect what is scheduled

## If you change this

- **Hits:** `src/lib/adaptive.test.ts`; Dashboard recommendations and tricky verbs; unlock thresholds change when tenses open for every learner
- **Does not hit:** stored data shape — `VerbProgress` fields are persisted, so *changing them* would hit [profile-and-progress](profile-and-progress.md) and [sync-merge](../cloud/sync-merge.md), but tuning numbers does not

## Surfaces

| Surface | Role |
|---|---|
| Practice, Dashboard, ProgressPage, Settings | call |

## See

- Source: [src/lib/adaptive.ts](../../../../src/lib/adaptive.ts); as-built: [docs/ARCHITECTURE.md](../../../ARCHITECTURE.md)
