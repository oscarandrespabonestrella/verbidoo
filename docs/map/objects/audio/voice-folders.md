---
type: object
cluster: audio
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: Voice folders and fallback
description: natural/classic folders per variant; playback natural, then classic, then browser voice, then silence
entity: src/lib/speech.ts
---

# Voice folders and fallback (`speak`, `clipDirs`)

How a phrase becomes sound: recorded mp3 for learning languages, the browser's speech synthesis for everything else.

## Why this shape

Recordings sound the same on every device and work offline; a child never hears French read by an English voice. A missing natural clip falls back to Piper; choosing classic never falls forward.

## Shape

- Folders per voice and variant come from `TARGETS[*].audio` ([target-config](../content/target-config.md)): natural `public/audio/natural/<variant>/`, classic `public/audio/fr`, `nl-NL`, `nl-BE`
- `clipDirs(variant, voice)`: chosen voice's folder, then classic — `src/lib/speech.ts:38`
- Clip URL `${BASE_URL}audio/<dir>/<clipName>.mp3` — `src/lib/speech.ts:60`
- `speak()` (cancels older playback via `token`) — `src/lib/speech.ts:109`; browser voice `voiceFor` — `src/lib/speech.ts:19`
- Chosen voice is `controls.voice` per profile ([profile-and-progress](../state/profile-and-progress.md))

## Connected to

- **joins:** [phrase-list](phrase-list.md) (`clipName`), [service-worker](../app/service-worker.md) (audio cache, max 800 clips)
- **looks-like-but-is-not:** `NATURAL_SERVICE` — only the Settings credit line, not playback

## If you change this

- **Hits:** `src/lib/speech.test.ts`; folder names must match `public/audio/` and the recorders' `--dir`; Piper voice credits (CC BY 4.0 siwis) must stay in Settings
- **Does not hit:** [phrase-list](phrase-list.md) contents

## Surfaces

| Surface | Role |
|---|---|
| `components/games.tsx`, `components/ui.tsx`, VerbPage, Practice, Settings | call |

## See

- Source: [src/lib/speech.ts](../../../../src/lib/speech.ts); as-built: [docs/AUDIO.md](../../../AUDIO.md)
