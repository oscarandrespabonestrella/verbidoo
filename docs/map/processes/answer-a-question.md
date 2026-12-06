---
type: process
status: verified
verified: 2026-12-06 @ 459a7e32
title: Answer a question
description: a practice round - build the session, ask, record the answer, unlock, reward, persist
consumes: [../objects/state/adaptive-session.md, ../objects/state/game-question.md, ../objects/content/verb-concept.md]
produces: [../objects/state/profile-and-progress.md, ../objects/state/rewards.md]
---

# Answer a question

A learner answers one game question and the store records it: Leitner box, stats, missions, XP, possibly a newly opened tense.

## Input → Movement → Output

Practice builds a session from the learner's due, weak and new verbs, asks one `Q` per round, and calls `answer()` with the result. `answer()` updates the active profile's `State` in one `set()`, then checks for a tense unlock and badges. The new `State` is saved to `localStorage` and bumps the local version that cloud sync watches.

## Why this shape

All learning effects happen in one function on one store, so the UI only reports what came back (`gained`, `unlocked`, `missions`, `weeklyWon`); adaptive logic stays pure and is fed through `learner()`.

## Steps

1. Practice derives the `Learner` for the current language — `src/pages/Practice.tsx:47` via `src/lib/progress.ts:219`
2. Session queue: `buildSession(learner(s), open, ROUNDS, focus)` — `src/pages/Practice.tsx:126`
3. Each question: `makeQ(kind, verb, open, levelFor(L, kind), target, native, { unlocked, weight })` — `src/pages/Practice.tsx:124`
4. On answer: `answer(verbId, correct, meta)` — `src/pages/Practice.tsx:184`
5. Inside `answer()` — `src/lib/progress.ts:272`: stats by kind and tense, daily counters and missions, weekly challenge, history, streak, `review()` of the verb's box, one `set()`
6. `set()` stamps `updatedAt`, writes `localStorage`, bumps `version` — `src/lib/progress.ts:122`
7. `nextUnlock(learner(state))` opens the next tense on the path; `awardBadges()` — `src/lib/progress.ts:307`
8. Practice reads the spoken phrase aloud — `src/pages/Practice.tsx:194`

## If you change this

- **Hits:** `src/lib/adaptive.test.ts`, `src/lib/rewards.test.ts`; any new field written here needs a merge rule ([sync-merge](../objects/cloud/sync-merge.md)); XP values change levels and characters ([rewards](../objects/state/rewards.md))
- **Does not hit:** the engines or recordings — answering never changes what is said

## Surfaces

| Surface | Role |
|---|---|
| `pages/Practice.tsx`, `components/games.tsx` | drive |
| [sync](sync-a-device.md) | picks up the change ~5 s later |

## See

- Objects: [adaptive-session](../objects/state/adaptive-session.md), [game-question](../objects/state/game-question.md), [profile-and-progress](../objects/state/profile-and-progress.md), [rewards](../objects/state/rewards.md)
- Source: [src/lib/progress.ts](../../../src/lib/progress.ts)
