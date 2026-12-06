---
type: process
status: verified
verified: 2026-12-06 @ 459a7e32
title: Sync a device
description: push deletions, pull every child, merge per child, save locally, push back
consumes: [../objects/state/profile-and-progress.md, ../objects/cloud/child-profile-row.md]
produces: [../objects/state/profile-and-progress.md, ../objects/cloud/child-profile-row.md]
---

# Sync a device

This device's profiles and the parent's cloud rows become one merged set on both sides.

## Input → Movement → Output

A local change, app start, reconnect or "Sync now" triggers `syncNow()`. It pushes pending deletions, pulls all rows, merges each child present on either side with `mergeStates`, replaces local profiles with the result, and upserts it. Only runs when cloud env vars are set and a parent is signed in.

## Why this shape

Merge, not overwrite: two devices that played offline both keep their answers. Debouncing on a local version counter (not on every store notify) means data that just arrived from the cloud does not trigger another sync.

## Steps

1. `initCloud()` on app start — `src/App.tsx:42` → `src/lib/cloud.ts:67`
2. Triggers: store changes with a new `localVersion()` schedule a sync in 5 s — `src/lib/cloud.ts:79`, `src/lib/cloud.ts:63`; `online` event — `src/lib/cloud.ts:80`
3. `syncNow()` records the version it syncs and calls `syncOnce` — `src/lib/cloud.ts:48`
4. `syncOnce`: remove pending deletions — `src/lib/sync.ts:68`; list rows — `src/lib/sync.ts:70`; merge per child with `mergeStates` — `src/lib/sync.ts:34`
5. `applySynced(merged)` rewrites local profiles without bumping the version — `src/lib/sync.ts:86` → `src/lib/progress.ts:178`
6. Upsert merged rows — `src/lib/sync.ts:87`; re-schedule if changes happened meanwhile — `src/lib/cloud.ts:60`

## If you change this

- **Hits:** `src/lib/sync.test.ts` (in-memory `Remote`); if `applySynced` bumped `version`, every sync would trigger another
- **Does not hit:** devices without `VITE_SUPABASE_*` — none of this runs and Supabase is never downloaded

## Surfaces

| Surface | Role |
|---|---|
| `lib/cloud.ts` | trigger and Supabase `Remote` |
| Settings (parent area) | "Sync now", sign-in |

## See

- Objects: [sync-merge](../objects/cloud/sync-merge.md), [child-profile-row](../objects/cloud/child-profile-row.md), [profile-and-progress](../objects/state/profile-and-progress.md)
- Source: [src/lib/sync.ts](../../../src/lib/sync.ts); as-built: [docs/CLOUD.md](../../CLOUD.md)
