---
type: object
cluster: content
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: UI strings and languages
description: UiLang/TargetLang/Variant types, persons, UI strings for en/es/pt/fr/it
entity: src/data/i18n.ts
---

# UI strings and languages (`i18n.ts`)

The language vocabulary of the app: which languages exist in which role, their regional variants, subject pronouns, categories and every interface string.

## Why this shape

The interface language and the learning language are separate axes; the types make the split explicit (`fr` is in both). English strings define the `Strings` type, so a missing translation is a type error.

## Shape

- `UiLang` = en, es, pt, fr, it — `src/data/i18n.ts:5`; `TargetLang` = fr, nl — `src/data/i18n.ts:7`; `Variant` — `src/data/i18n.ts:12`
- `NATIVE_VARIANTS` / `TARGET_VARIANTS` — `src/data/i18n.ts:17`
- `PERSONS` (pronoun labels per language, with variant-only and usage flags) — `src/data/i18n.ts:37`
- `CATEGORIES` — `src/data/i18n.ts:52`
- `en` strings — `src/data/i18n.ts:63`; `Strings = typeof en` — `src/data/i18n.ts:146`; `STRINGS` with fr/it from `i18n-fr.ts`, `i18n-it.ts` — `src/data/i18n.ts:317`
- `Text3` (en/es/pt only) is what hand-written content carries — `src/data/i18n.ts:11`

## Connected to

- **owned-by:** none; imported by every layer
- **joins:** [target-config](target-config.md), [verb-concept](verb-concept.md)
- **looks-like-but-is-not:** learning-language words such as BRAVO / GOED ZO — those are `TARGETS.words` ([target-config](target-config.md))

## If you change this

- **Hits:** `PERSONS` labels for fr/nl are part of every spoken phrase → clip names change, re-record ([phrase-list](../audio/phrase-list.md)); a new string key must be added to es, pt, fr, it or `tsc` fails; a new `Variant` needs `VARIANTS` and, for targets, [target-config](target-config.md)
- **Does not hit:** stored progress (strings are not persisted)

## Surfaces

| Surface | Role |
|---|---|
| all pages and components | read via `t()` (`src/lib/progress.ts:344`) |

## See

- Source: [src/data/i18n.ts](../../../../src/data/i18n.ts)
