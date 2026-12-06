---
type: process
status: verified
verified: 2026-12-06 @ 459a7e32
title: Change content
description: add or edit a verb, sentence, tense or rule - test, check against Wiktionary, regenerate phrase lists, re-record
consumes: [../objects/content/verb-concept.md, ../objects/content/irregular-forms.md, ../objects/engine/conjugate-dispatch.md]
produces: [../objects/audio/phrase-list.md]
---

# Change content

A verb, example sentence, tense or engine rule changes, and every place that depends on its exact text is brought back in step.

## Input → Movement → Output

Edit content in `src/data/` or rules in `src/engine/`. The forms must pass the unit tests and the Wiktionary check; then the phrase lists are regenerated and the recorders fill in the clips whose text changed, deleting stale ones.

## Why this shape

Correctness is the core requirement, and clip names are hashes of spoken text: skipping the audio steps leaves new phrases silent (or read by the browser voice); skipping the checks ships wrong forms.

## Steps

1. Edit: a verb row in `BASE` / `MORE_VERBS` plus entries in `FRENCH`, `DUTCH`, `ITALIAN`, `MEANING_FR`, `MEANING_IT` (joined by id — `src/data/verbs.ts:397`); notes in French/Italian go in `NOTES_EXTRA` keyed by the English text
2. `npm test` — engine reference forms, game invariants, `phrases.test.ts` (every said phrase is listed)
3. `npm run check:fr` (or `check:nl`) — fetches kaikki.org Wiktionary data — `scripts/wiktionary.test.ts:23`; **not run in CI**, so run it locally
4. `npm run audio:list` — rewrites each `public/audio/<dir>/phrases.json` (`scripts/audio-list.test.ts`)
5. Record missing clips: Piper `python scripts/make_audio.py --voice <onnx> --dir <dir>` (`scripts/make_audio.py:32`) and the natural recorder (`make_audio_google.py` or `make_audio_azure.py`); each deletes clips no longer listed — `scripts/make_audio.py:40`
6. Re-record bad takes with `--redo "phrase1,phrase2"` ([docs/AUDIO.md](../../AUDIO.md))

## If you change this

- **Hits:** ~50k clips under `public/audio/` (only changed ones are re-recorded); Settings credits must still match `NATURAL_SERVICE`
- **Does not hit:** saved progress, unless a verb id or tense id is renamed ([profile-and-progress](../objects/state/profile-and-progress.md))

## Surfaces

| Surface | Role |
|---|---|
| maintainer, with API keys in env vars (never committed) | runs |
| native reviewers (pending) | should review new forms and sentences |

## See

- Objects: [verb-concept](../objects/content/verb-concept.md), [irregular-forms](../objects/content/irregular-forms.md), [phrase-list](../objects/audio/phrase-list.md), [voice-folders](../objects/audio/voice-folders.md)
- Source: [scripts/](../../../scripts/make_audio.py); as-built: [docs/AUDIO.md](../../AUDIO.md)
