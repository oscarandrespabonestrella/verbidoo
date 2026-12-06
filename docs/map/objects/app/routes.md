---
type: object
cluster: app
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Hash routes
description: hand-rolled hash router (#/verbs, #/verb/<id>, #/play, ...); Dashboard and Setup eager, others lazy
entity: src/App.tsx
---

# Hash routes (`App.tsx`, `go()`)

The app's pages, chosen from `location.hash` split into `page/arg/extra`.

## Why this shape

A handful of routes needs no router dependency (ponytail: add react-router if routes need loaders or nesting) — `src/App.tsx:22`. Hash routing works on any static host and offline.

## Shape

- `useHash` / `go(path)` — `src/App.tsx:24`; pages import `go` from `App.tsx` (a deliberate upward import)
- Order — `src/App.tsx:48`: `#/profiles`, `#/settings` work before setup; no languages or `#/setup` → Setup; `#/learn` → Learn
- Main switch — `src/App.tsx:89`: `#/verb/<id>` VerbPage, `#/verbs/<cat>` Library, `#/play/<game>/<focus>` Practice, `#/progress`, else Dashboard
- Lazy chunks: Library, Settings, Practice, Profiles, ProgressPage, VerbPage — `src/App.tsx:15`; Dashboard, Learn, Setup in the main bundle

## Connected to

- **joins:** [profile-and-progress](../state/profile-and-progress.md) (setup gate), [child-profile-row](../cloud/child-profile-row.md) (`initCloud`, password recovery → settings)
- **looks-like-but-is-not:** URL paths — Netlify serves one page; everything after `#` is client-side

## If you change this

- **Hits:** every `go('…')` and `href="#/…"` in `src/pages` and `src/App.tsx`; lazy vs eager changes the precache list ([service-worker](service-worker.md))
- **Does not hit:** `netlify.toml` (no redirects; hash routes never reach the server)

## Surfaces

| Surface | Role |
|---|---|
| all pages | navigate |

## See

- Source: [src/App.tsx](../../../../src/App.tsx)
