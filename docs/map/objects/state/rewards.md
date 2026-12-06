---
type: object
cluster: state
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Missions, badges, characters
description: missions, badges and characters
entity: src/lib/rewards.ts
---

# Rewards (`MISSIONS`, `WEEKLY`, `CHARACTERS`)

Daily missions, the weekly challenge, XP levels and unlockable companion characters.

## Why this shape

Goals are data (`Goal<T>` with a `value` reader) over daily/weekly counters, so adding a mission is one row; the day's missions come from a stable hash so every device shows the same ones.

## Shape

- `Daily`, `Weekly` counters — `src/lib/rewards.ts:4`, `src/lib/rewards.ts:8`
- `MISSIONS`, `WEEKLY` — `src/lib/rewards.ts:17`, `src/lib/rewards.ts:25`; `dailyMissions` — `src/lib/rewards.ts:34`
- `CHARACTERS`; the first (`owl`) is the learning language's mascot and keeps id `owl` for saved profiles — `src/lib/rewards.ts:55`
- Badges are not here: `BADGES` lives in `src/lib/progress.ts:314`

## Connected to

- **owned-by:** [profile-and-progress](profile-and-progress.md) (`daily`, `weekly`, `character`, `missionsTotal`)
- **joins:** [mascot](../content/mascot.md), [ui-strings](../content/ui-strings.md) (titles are `StringKey`s)
- **looks-like-but-is-not:** [adaptive-session](adaptive-session.md)

## If you change this

- **Hits:** `src/lib/rewards.test.ts`; a new title key needs strings in all five UI languages; renaming a character id loses learners' chosen companion
- **Does not hit:** [sync-merge](../cloud/sync-merge.md) rules — counters follow the newest copy, totals take the max

## Surfaces

| Surface | Role |
|---|---|
| Dashboard, Practice, ProgressPage, Settings | read |

## See

- Source: [src/lib/rewards.ts](../../../../src/lib/rewards.ts)
