---
type: object
cluster: engine
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: French engine
description: French rule engine; forms carry stem metadata (stem, stemLen, silent) for coloured spoken stems
entity: src/engine/french.ts
---

# French engine (`conjugateFrench`)

Builds every French tense from a `FrLemma`, tagging each form with its spoken stem and silent tail.

## Why this shape

Most French endings are silent, so the engine teaches what you *hear*: each form records which spoken stem it uses (`stem`, `stemLen`) and how many trailing letters are silent, from the `stems` data (Dubois's "bases").

## Shape

- `TENSES`: 18 rows; ids `pres prog pc proche imper` (L1), `imp fut cond impneg subj` (L2), `pqp futant condp subjp` + literary `ps pa subjimp subjpqp` (L3) — `src/engine/french.ts:222`
- `conjugateFrench(l, pron)` — `src/engine/french.ts:245`; `frenchNonFinite` — `src/engine/french.ts:103`
- `silentTail` — `src/engine/french.ts:122`; `frenchStems` — `src/engine/french.ts:143`; `stemFamily` — `src/engine/french.ts:166`; `COMPOUND` — `src/engine/french.ts:174`
- Impératif passé deliberately omitted (ponytail) — `src/engine/french.ts:242`

## Connected to

- **owned-by:** [conjugate-dispatch](conjugate-dispatch.md)
- **joins:** [irregular-forms](../content/irregular-forms.md) (`FrLemma`), [form-and-tense](form-and-tense.md)
- **looks-like-but-is-not:** the Italian engine — Italian is never learned, see [comparison-languages](comparison-languages.md)

## If you change this

- **Hits:** a tense id rename breaks `TARGETS.fr.tensePath`/`compare`/`travel` ([target-config](../content/target-config.md)) and stored `unlocked` / `stats` keys ([profile-and-progress](../state/profile-and-progress.md)); any form change → `npm test`, `npm run check:fr`, re-record ([phrase-list](../audio/phrase-list.md)); stem helpers → VerbPage colouring and Library family filter
- **Does not hit:** [dutch-engine](dutch-engine.md)

## Surfaces

| Surface | Role |
|---|---|
| `conjugate.ts`, `pages/VerbPage.tsx`, `pages/Library.tsx`, `components/ui.tsx` | call |

## See

- Source: [src/engine/french.ts](../../../../src/engine/french.ts)
