---
type: object
cluster: engine
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Comparison languages
description: en/es/pt (in conjugate.ts) and it (engine/italian.ts) conjugations for the comparison panel only
entity: src/engine/conjugate.ts
---

# Comparison languages (en, es, pt, it)

Conjugations in the languages a learner already speaks, used for translations and the side-by-side comparison panel — never quizzed.

## Why this shape

Learners compare "j'ai mangé" with their own "comí"; that needs the native verb conjugated in the matching tense (`COMPARABLE`), not a full learning engine. Italian is deliberately partial.

## Shape

- English table `EN` — `src/engine/conjugate.ts:45`
- Spanish/Portuguese regular endings `END`, `regular()`, regional `lemmaFor()` — `src/engine/conjugate.ts:65`, `src/engine/conjugate.ts:105`, `src/engine/conjugate.ts:118`; tables `ES`, `PT` — `src/engine/conjugate.ts:139`, `src/engine/conjugate.ts:152`
- pt future tagged `formal` (ponytail) — `src/engine/conjugate.ts:163`
- Italian: `conjugateItalian` — `src/engine/italian.ts:78`; no passato remoto, congiuntivo or imperativo (ponytail) — `src/engine/italian.ts:5`

## Connected to

- **owned-by:** [conjugate-dispatch](conjugate-dispatch.md)
- **joins:** `RomLemma`/`EnLemma` in [verb-concept](../content/verb-concept.md), `ItLemma` in [irregular-forms](../content/irregular-forms.md)
- **looks-like-but-is-not:** a learning language — `fr` appears here only as the native language of a French speaker learning Dutch

## If you change this

- **Hits:** comparison panel and translate/build games ([game-question](../state/game-question.md)); `npm run check:fr` covers es/pt simple tenses; `src/engine/conjugate.test.ts`
- **Does not hit:** recordings ([phrase-list](../audio/phrase-list.md)) — these languages use the browser voice

## Surfaces

| Surface | Role |
|---|---|
| VerbPage comparison panel, games needing the native language | read |

## See

- Source: [src/engine/conjugate.ts](../../../../src/engine/conjugate.ts), [src/engine/italian.ts](../../../../src/engine/italian.ts)
