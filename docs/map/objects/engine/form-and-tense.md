---
type: object
cluster: engine
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Form and Tense
description: Form/Tense/TenseTable types, joining and elision helpers
entity: src/engine/core.ts
---

# Form and Tense (`Form`, `Tense`, `TenseTable`)

The shared output shape of every engine: a tense with six person slots, each a `Form` (aux + word + after) or `null`.

## Why this shape

Splitting `aux` / `word` / `after` and storing `split` (where the ending starts) lets the UI colour the changing part and read "ne mange pas" or "lave-toi" without re-parsing strings. `null` marks persons a tense lacks (imperative je/il/ils).

## Shape

- `Form`: `aux, word, split, kind, after?`; French-only `stem, stemLen, silent` — `src/engine/core.ts:5`
- `Kind` = regular / spelling / irregular — `src/engine/core.ts:3`
- `Tense`: `id, label, time, level, usage?, que?, imperative?` — `src/engine/core.ts:13`; `Time` — `src/engine/core.ts:12`
- `join` (apostrophe-aware), `formText` — `src/engine/core.ts:26`
- `vowelStart` treats every h as mute (ponytail) — `src/engine/core.ts:30`

## Connected to

- **owned-by:** [conjugate-dispatch](conjugate-dispatch.md) re-exports these types
- **joins:** [french-engine](french-engine.md), [dutch-engine](dutch-engine.md), [comparison-languages](comparison-languages.md)
- **looks-like-but-is-not:** a stored record — forms are recomputed every time, never persisted

## If you change this

- **Hits:** `formText` / `join` output is the text of every spoken phrase → clip names change ([phrase-list](../audio/phrase-list.md)); `Tense.usage` excludes a tense from quizzes ([game-question](../state/game-question.md)); `level` drives `verbKind` and level-based quizzes
- **Does not hit:** [irregular-forms](../content/irregular-forms.md) data

## Surfaces

| Surface | Role |
|---|---|
| `components/ui.tsx`, VerbPage, Library, games | read |

## See

- Source: [src/engine/core.ts](../../../../src/engine/core.ts)
