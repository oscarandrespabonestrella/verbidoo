---
type: object
cluster: app
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Service worker
description: offline cache; VERSION and PRECACHE markers rewritten by vite.config.ts after build
entity: public/sw.js
---

# Service worker (`public/sw.js`, cache `verbidoo-*`)

Offline support for the installed PWA: precached app shell, cache-first build assets, a separate audio cache that survives updates.

## Why this shape

The build fills `PRECACHE` and `VERSION` so each deploy that changes the shell gets a new cache and old ones are dropped; audio lives in `verbidoo-audio-v1`, capped at 800 clips, so updates never re-download it. No service worker runs in dev.

## Shape

- Markers `/*VERSION*/'dev'` and `/*PRECACHE*/[]` — `public/sw.js:8`; caches `SHELL`, `AUDIO`, `FONTS`, `AUDIO_MAX` — `public/sw.js:10`
- Rewritten in `dist/` by the `serviceWorker()` Vite plugin (VERSION = hash of the precache contents) — `vite.config.ts:14`, `vite.config.ts:35`

## Connected to

- **joins:** [voice-folders](../audio/voice-folders.md) (audio cache), [mascot](../content/mascot.md) (precached images), [routes](routes.md) (chunks)
- **looks-like-but-is-not:** `public/manifest.webmanifest` — install metadata, not caching

## If you change this

- **Hits:** editing or reformatting the two marker strings breaks the build rewrite; renaming `verbidoo-audio-v1` drops every learner's cached clips
- **Does not hit:** `npm run dev` behaviour

## Surfaces

| Surface | Role |
|---|---|
| browsers of installed users | run |
| `vite.config.ts` | rewrites at build |

## See

- Source: [public/sw.js](../../../../public/sw.js), [vite.config.ts](../../../../vite.config.ts)
