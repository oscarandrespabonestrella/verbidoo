# Change-impact index — "I am changing X, open these cards"

A catalog, not a copy: each row names the cards to open before the change. The cards hold the Hits / Does-not-hit; if this table and a card disagree, fix the card and then this row.

## Inside the repo

| If you are changing… | Open first | Then |
|---|---|---|
| a verb row, meaning or example sentence | [verb-concept](../objects/content/verb-concept.md) | [change-content](../processes/change-content.md), [phrase-list](../objects/audio/phrase-list.md) |
| an irregular form or French spoken stem | [irregular-forms](../objects/content/irregular-forms.md) | [french-engine](../objects/engine/french-engine.md) or [dutch-engine](../objects/engine/dutch-engine.md), [change-content](../processes/change-content.md) |
| a conjugation rule | [french-engine](../objects/engine/french-engine.md) / [dutch-engine](../objects/engine/dutch-engine.md) | [form-and-tense](../objects/engine/form-and-tense.md), [phrase-list](../objects/audio/phrase-list.md) |
| a tense id, or a tense's level or `usage` | [form-and-tense](../objects/engine/form-and-tense.md) | [target-config](../objects/content/target-config.md), [profile-and-progress](../objects/state/profile-and-progress.md), [game-question](../objects/state/game-question.md) |
| pronoun labels, `say` / `join`, cue words | [conjugate-dispatch](../objects/engine/conjugate-dispatch.md) | [phrase-list](../objects/audio/phrase-list.md) (every clip name moves) |
| en / es / pt / it conjugation or the compare panel | [comparison-languages](../objects/engine/comparison-languages.md) | [conjugate-dispatch](../objects/engine/conjugate-dispatch.md) |
| per-language config (cheers, tense path, audio folders) | [target-config](../objects/content/target-config.md) | [adaptive-session](../objects/state/adaptive-session.md), [voice-folders](../objects/audio/voice-folders.md), [sync-merge](../objects/cloud/sync-merge.md) |
| adding a learning language | [target-config](../objects/content/target-config.md) | [docs/ARCHITECTURE.md](../../ARCHITECTURE.md) table, [mascot](../objects/content/mascot.md), [change-content](../processes/change-content.md) |
| an interface string or interface language | [ui-strings](../objects/content/ui-strings.md) | [rewards](../objects/state/rewards.md) (mission titles) |
| a mascot or its images | [mascot](../objects/content/mascot.md) | [rewards](../objects/state/rewards.md), [service-worker](../objects/app/service-worker.md) |
| a field of the saved `State` | [profile-and-progress](../objects/state/profile-and-progress.md) | [sync-merge](../objects/cloud/sync-merge.md), [answer-a-question](../processes/answer-a-question.md) |
| `localStorage` key names (`verb-adventure:*`) | [profile-and-progress](../objects/state/profile-and-progress.md) | — renaming loses every saved profile |
| Leitner, unlock or session rules | [adaptive-session](../objects/state/adaptive-session.md) | [answer-a-question](../processes/answer-a-question.md) |
| missions, badges, XP, characters | [rewards](../objects/state/rewards.md) | [profile-and-progress](../objects/state/profile-and-progress.md) |
| a game or a new game kind | [game-question](../objects/state/game-question.md) | [phrase-list](../objects/audio/phrase-list.md), [rewards](../objects/state/rewards.md) |
| how a clip is named or listed | [phrase-list](../objects/audio/phrase-list.md) | [change-content](../processes/change-content.md) |
| which voice plays, fallback, credits | [voice-folders](../objects/audio/voice-folders.md) | [target-config](../objects/content/target-config.md) |
| sync triggers or merge rules | [sync-merge](../objects/cloud/sync-merge.md) | [sync-a-device](../processes/sync-a-device.md) |
| the Supabase table or policies | [child-profile-row](../objects/cloud/child-profile-row.md) | [docs/CLOUD.md](../../CLOUD.md) |
| `supabase/schema.sql` | [content-schema](../objects/cloud/content-schema.md) | — ghost: no runtime effect |
| a route or page split | [routes](../objects/app/routes.md) | [service-worker](../objects/app/service-worker.md) |
| caching, `sw.js`, the Vite plugin, CI, Netlify | [service-worker](../objects/app/service-worker.md) | [build-and-deploy](../processes/build-and-deploy.md) |

## From outside the repo

Nothing outside the repo points at paths inside it (confirmed by the owner, 2026-12-06): no external configs, vault notes, scheduled jobs or other repos. Netlify builds from `netlify.toml` and CI from `.github/workflows/ci.yml`, both inside the repo. Two outward-facing names are still load-bearing on users' devices even though nothing in another system names them:

- `localStorage` keys `verb-adventure:*` ([profile-and-progress](../objects/state/profile-and-progress.md))
- cache names `verbidoo-audio-v1`, `verbidoo-fonts-v1` ([service-worker](../objects/app/service-worker.md))

If that changes, record the consumer on the card it lands on and add it here.
