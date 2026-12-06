---
type: object
cluster: state
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Profile and progress store
description: single external store (useProgress/useProfiles), several profiles per device, progress keyed by lang and verb id
entity: src/lib/progress.ts
---

# Profile and progress store (`State`, `Profile`, `progress.ts`)

Every learner's progress, settings and rewards on this device, one `State` per profile, read by React through `useSyncExternalStore`.

## Why this shape

Local-first: memory is the truth and `localStorage` only persists it, so private mode still works. One external store (no context/provider) lets any module read or write. Progress is keyed by learning language so switching French ↔ Dutch never mixes verbs; XP and badges of the other language wait in `xpBy` / `badgesBy`.

## Shape

- `State` — `src/lib/progress.ts:23`: `verbs` keyed `${lang}:${verbId}`, `stats` keyed `${lang}|kind:…` / `${lang}|tense:…`, `unlocked` lang → tense ids, `controls`, `updatedAt`, `epoch`
- `Controls` (`voice`, `voiceCheck` off by default, `newPerDay`) — `src/lib/progress.ts:20`
- Storage keys keep the **old app name**: `verb-adventure:profiles`, `verb-adventure:v1` (legacy), `verb-adventure:p:<id>` — `src/lib/progress.ts:55`
- A saved target that is no longer a learning variant (saves from before French was the target) sends the learner back to setup — `src/lib/progress.ts:108`
- Hooks `useProgress` / `useProfiles` — `src/lib/progress.ts:127`; `setLanguages` swaps per-language XP/badges — `src/lib/progress.ts:249`
- `learner(s)` adapts `State` to the pure `Learner` for the current language — `src/lib/progress.ts:219`
- `answer()` records one answer (XP, Leitner box, stats, missions, badges) — `src/lib/progress.ts:272`; `BADGES` — `src/lib/progress.ts:314`

## Connected to

- **owns:** [adaptive-session](adaptive-session.md) input (`learner`), [rewards](rewards.md) counters
- **owned-by:** none; synced by [sync-merge](../cloud/sync-merge.md)
- **joins:** [verb-concept](../content/verb-concept.md) ids, engine tense ids, [target-config](../content/target-config.md)
- **looks-like-but-is-not:** [child-profile-row](../cloud/child-profile-row.md) — the cloud copy of the same `State` as JSON

## If you change this

- **Hits:** renaming the `verb-adventure:*` keys loses every saved profile; a new `State` field needs a default in `fresh()` (`src/lib/progress.ts:44`) and a merge rule in [sync-merge](../cloud/sync-merge.md) (else newest-copy wins); key format changes break `learner()` and the cloud JSON
- **Does not hit:** recordings or phrases ([phrase-list](../audio/phrase-list.md))

## Surfaces

| Surface | Role |
|---|---|
| every page | read; Practice, Setup, Learn, Settings, Profiles write |
| [sync-merge](../cloud/sync-merge.md) | reads all children, writes merged state (`applySynced`) |

## See

- Source: [src/lib/progress.ts](../../../../src/lib/progress.ts)
