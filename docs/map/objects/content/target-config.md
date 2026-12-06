---
type: object
cluster: content
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Target config (TARGETS)
description: everything that varies per learning language - flag, variants, mascot, cheers, tense path, audio folders
entity: src/data/targets.ts
---

# Target config (`TARGETS`, `TargetConfig`)

One record per learning language (`fr`, `nl`) holding every per-language difference, so components never branch on the language.

## Why this shape

"Language is configuration, not conditionals": adding a learning language is a new entry here plus data, an engine, a mascot and recordings — not edits scattered through pages.

## Shape

- `TargetConfig`: `lang, flag, variants, mascot, words, cue, tensePath, compare, travel, audio` — `src/data/targets.ts:17`
- `TARGETS.fr` `src/data/targets.ts:34`, `TARGETS.nl` `src/data/targets.ts:46`
- `tensePath` / `compare` / `travel` hold **tense ids** that must exist in the engine's `TENSES` (fr: `src/engine/french.ts:222`, nl: `src/engine/dutch.ts:85`)
- `audio` maps voice style → variant → folder under `public/audio/` — `src/data/targets.ts:30`
- `NATURAL_SERVICE` picks the Settings credit and must match who recorded `public/audio/natural/` — `src/data/targets.ts:11`

## Connected to

- **owns:** `MascotId` choice ([mascot](mascot.md))
- **joins:** [ui-strings](ui-strings.md) (`TargetLang`, `Variant`), engines (tense ids), [voice-folders](../audio/voice-folders.md)
- **looks-like-but-is-not:** `TARGET_VARIANTS` in `src/data/i18n.ts:18` — a separate list that must agree with `variants` here

## If you change this

- **Hits:** `cue` words and `compare`/`travel` ids change Time Travel phrases → re-record ([phrase-list](../audio/phrase-list.md)); `tensePath` order changes unlock order ([adaptive-session](../state/adaptive-session.md)) and the order in synced `unlocked` lists ([sync-merge](../cloud/sync-merge.md)); `audio` folders change `AUDIO_DIRS` and where clips load from
- **Does not hit:** the conjugation rules themselves ([conjugate-dispatch](../engine/conjugate-dispatch.md))

## Surfaces

| Surface | Role |
|---|---|
| `components/mascot.tsx` (`useTarget`), games, adaptive, phrases, speech, sync, Settings | read |

## See

- Source: [src/data/targets.ts](../../../../src/data/targets.ts); as-built: [docs/ARCHITECTURE.md](../../../ARCHITECTURE.md)
