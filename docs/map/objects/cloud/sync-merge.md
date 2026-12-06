---
type: object
cluster: cloud
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Sync merge
description: per-child merge - most answers per verb wins, XP max, badges union, settings last-writer, erase wins
entity: src/lib/sync.ts
---

# Sync merge (`mergeStates`, `syncOnce`)

How two copies of one learner's `State` (this device, the cloud) become one, so nothing earned is lost.

## Why this shape

Devices play offline; overwriting would lose answers. Merge rules per field keep learning data (most answers per verb, unions, maxima) and take settings from the newest copy. `epoch` makes "erase progress" win over older copies. XP takes the max, not the sum (ponytail: can lose a little XP, never double-counts).

## Shape

- `Remote` interface (list / upsert / remove) — `src/lib/sync.ts:12`; in-memory version in `src/lib/sync.test.ts`
- `mergeStates(a, b)` — `src/lib/sync.ts:34`: higher `epoch` wins outright; `verbs` by most answers; `badgesBy`, `unlocked` unions (re-sorted by `tensePath`); `xpBy`, `bestStreak`, `missionsTotal`, `weeklyWins` max; `history` busier day; everything else from the newer `updatedAt`
- `syncOnce`: push deletions, pull, merge each child on either side, save locally, push — `src/lib/sync.ts:66`

## Connected to

- **joins:** [profile-and-progress](../state/profile-and-progress.md) (`State`, `applySynced`), [child-profile-row](child-profile-row.md), [target-config](../content/target-config.md) (`tensePath`)
- **looks-like-but-is-not:** a backup restore — it never replaces local data wholesale unless `epoch` differs

## If you change this

- **Hits:** `src/lib/sync.test.ts`; a new `State` field with no rule here silently follows the newest copy
- **Does not hit:** the SQL table ([child-profile-row](child-profile-row.md)) — `data` is opaque jsonb

## Surfaces

| Surface | Role |
|---|---|
| `lib/cloud.ts` | calls `syncOnce` ~5 s after changes, on start, reconnect, "Sync now" |

## See

- Source: [src/lib/sync.ts](../../../../src/lib/sync.ts); as-built: [docs/CLOUD.md](../../../CLOUD.md)
