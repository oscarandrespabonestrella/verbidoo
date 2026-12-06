---
type: object
cluster: engine
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Dutch engine
description: Dutch rule engine
entity: src/engine/dutch.ts
---

# Dutch engine (`conjugateDutch`)

Builds every Dutch tense from an `NlLemma`: weak verbs by the 't kofschip rule, strong verbs from `past`/`pp` data, separable and reflexive verbs from flags.

## Why this shape

Dutch irregularity is concentrated in the simple past and participle; everything else is periphrasis (`zal`, `zou`, `gaan`, `aan het`) over those, so the data stays a few fields per verb.

## Shape

- `TENSES`: ids `ott prog vtt gaan imper` (L1), `ovt ottt ovtt` (L2), `vvt vttt vvtt` + literary `subj` (L3) — `src/engine/dutch.ts:85`
- `conjugateDutch(l, pron)` (no reflexive in `subj`) — `src/engine/dutch.ts:101`; `dutchNonFinite` — `src/engine/dutch.ts:106`
- Auxiliaries `AUX`, `ZAL`, `ZOU`, `GA`, `REFL` — `src/engine/dutch.ts:9`

## Connected to

- **owned-by:** [conjugate-dispatch](conjugate-dispatch.md)
- **joins:** [irregular-forms](../content/irregular-forms.md) (`NlLemma`), [form-and-tense](form-and-tense.md)
- **looks-like-but-is-not:** a per-variant engine — nl-NL and nl-BE share forms; only example wording (`exBE`) and recordings differ

## If you change this

- **Hits:** tense ids are referenced by `TARGETS.nl` ([target-config](../content/target-config.md)) and stored progress; any form change → `npm test`, `npm run check:nl`, re-record both nl-NL and nl-BE folders ([phrase-list](../audio/phrase-list.md))
- **Does not hit:** [french-engine](french-engine.md) stem metadata (Dutch forms carry none)

## Surfaces

| Surface | Role |
|---|---|
| `conjugate.ts`, `scripts/wiktionary.test.ts` | call |

## See

- Source: [src/engine/dutch.ts](../../../../src/engine/dutch.ts)
