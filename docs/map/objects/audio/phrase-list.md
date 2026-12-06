---
type: object
cluster: audio
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Phrase list and clip name
description: targetPhrases() is everything said aloud; clipName() hashes text to the mp3 file name
entity: src/lib/phrases.ts
---

# Phrase list and clip name (`targetPhrases`, `clipName`, `phrases.json`)

The single list of every phrase the app can say in a learning language, and the rule that names each recording after its text.

## Why this shape

A clip's file name is a hash of its exact text (cyrb53), so no lookup table is needed and the same phrase has the same name in every folder. The cost: **any change to spoken text renames its clip**, and the new name has no recording until the recorders run.

## Shape

- `clipName(text)` — `src/lib/phrases.ts:21`
- `AUDIO_DIRS` (folder → variants) built from `TARGETS[*].audio` — `src/lib/phrases.ts:34`
- `targetPhrases(variants)`: infinitive, syllables, every `say()` form (plain and pronominal), non-finite forms, Time Travel cue lines, sentences, tapped words, Build tiles — `src/lib/phrases.ts:39`
- `scripts/audio-list.test.ts` writes `public/audio/<dir>/phrases.json` as `{t, f}` (text, file) — the Python recorders read `f` and never re-hash
- Guards: `src/lib/phrases.test.ts:11` (every phrase a game says is listed), `src/lib/phrases.test.ts:23` (no name collisions)

## Connected to

- **joins:** [conjugate-dispatch](../engine/conjugate-dispatch.md) (`say`, `sentenceFor`), [target-config](../content/target-config.md) (`cue`, `compare`, `travel`, `audio`), [verb-concept](../content/verb-concept.md)
- **looks-like-but-is-not:** [voice-folders](voice-folders.md) — that decides *which folder* plays; this decides *which file name*

## If you change this

- **Hits:** after any change to verbs, sentences, tenses, pronouns, cue words or `join`: `npm run audio:list`, then the recorders in `scripts/` for classic and natural folders (they record missing clips, delete stale ones); changing `clipName` itself orphans all ~50k clips
- **Does not hit:** en/es/pt/it speech (browser voices, no clips)

## Surfaces

| Surface | Role |
|---|---|
| `lib/speech.ts` | builds clip URLs |
| `scripts/audio-list.test.ts`, `scripts/*.py` | write lists, record |
| Settings, VerbPage, `components/games.tsx` | read |

## See

- Source: [src/lib/phrases.ts](../../../../src/lib/phrases.ts); as-built: [docs/AUDIO.md](../../../AUDIO.md)
