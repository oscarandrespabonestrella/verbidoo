---
type: object
cluster: content
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Mascot
description: Gaston and Ollie - image per mood with fallbacks, rendered by components/mascot.tsx
entity: src/data/mascots.ts
---

# Mascot (`MASCOTS`, `<Mascot>`)

The learning companion per learning language: Gaston (French) and Ollie (Dutch), with an image per mood.

## Why this shape

Moods are semantic (`approve`, `sad`, `thinking`…), not file names, so a mascot with fewer images still works: a missing mood walks `FALLBACK` and then the default image.

## Shape

- `Mood`, `MascotId` — `src/data/mascots.ts:9`; `MascotConfig` — `src/data/mascots.ts:12`
- `MASCOTS` (images are `/img/<name>.webp`) — `src/data/mascots.ts:20`
- `FALLBACK` and `mascotImage()` — `src/data/mascots.ts:39`
- Rendered by `Mascot`, which follows the *learning* language via `useTarget()` — `src/components/mascot.tsx:18`

## Connected to

- **owned-by:** [target-config](target-config.md) (`mascot` field)
- **joins:** [rewards](../state/rewards.md) (character `owl` is the mascot), `public/img/*.webp`; the service worker precaches these images ([service-worker](../app/service-worker.md))

## If you change this

- **Hits:** `src/data/mascots.test.ts` (every mood resolves to an existing file; each learning language has its own mascot); precache list on next build
- **Does not hit:** saved profiles — the first companion character keeps id `owl` whatever the mascot is called (`src/lib/rewards.ts:57`); only its displayed name follows the mascot ([rewards](../state/rewards.md))

## Surfaces

| Surface | Role |
|---|---|
| Dashboard, Learn, Setup, Practice, VerbPage, ProgressPage | render |

## See

- Source: [src/data/mascots.ts](../../../../src/data/mascots.ts)
