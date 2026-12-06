---
type: process
status: verified
verified: 2026-12-06 @ 459a7e32
title: Build and deploy
description: CI tests and builds every push; Netlify builds dist and the service worker gets its version and precache list
consumes: [../objects/app/service-worker.md, ../objects/app/routes.md]
produces: [../objects/app/service-worker.md]
---

# Build and deploy

Source becomes the deployed PWA: type check, Vite build, service worker filled in, served by Netlify.

## Input → Movement → Output

`npm run build` type-checks, bundles into `dist/`, then the `serviceWorker()` plugin rewrites `dist/sw.js` with the precache list and a version hash of its contents. CI runs oxfmt --check, oxlint, tests and the build on every PR and push to `main`; Netlify runs the same build and publishes `dist/`.

## Why this shape

The version hash changes only when precached files change, so installed users get a new shell exactly when needed while the audio cache survives.

## Steps

1. `npm run build` = `tsc --noEmit && vite build` (`package.json`)
2. `serviceWorker()` plugin fills `/*PRECACHE*/[]` and `/*VERSION*/'dev'` in `dist/sw.js` — `vite.config.ts:14`, `vite.config.ts:35`
3. CI: `npm ci`, `npm run format:check`, `npm run lint`, `npm test`, `npm run build` on Node 24 — `.github/workflows/ci.yml`
4. Netlify: `npm run build`, publish `dist`, Node 24 — `netlify.toml`; `VITE_SUPABASE_*`, if the deploy uses cloud accounts, must be set there (`.env.local` is never committed)

## If you change this

- **Hits:** the marker strings in `public/sw.js`; the Node version in both CI and `netlify.toml`
- **Does not hit:** `npm run check:fr` and the audio recorders — neither runs in CI or on Netlify

## Surfaces

| Surface | Role |
|---|---|
| GitHub Actions | test + build |
| Netlify (outside the repo; also reachable via the `netlify` MCP server in `.codex/config.toml`) | build + host |

## See

- Objects: [service-worker](../objects/app/service-worker.md), [routes](../objects/app/routes.md)
- Source: [vite.config.ts](../../../vite.config.ts), [.github/workflows/ci.yml](../../../.github/workflows/ci.yml), [netlify.toml](../../../netlify.toml)
