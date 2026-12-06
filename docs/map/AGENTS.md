# Verbidoo system map — catalog

Cards for the nouns of this repo, so an agent can answer "what is X" and "what else moves if I change it" without reading `src/`. The code is the source of truth; cards cite it and never restate it.

## Names that collide

| You will see | It means |
|---|---|
| Verbidoo / Verb Adventure / `verbidoo` | the same app: current name, old name (still in some comments), service-worker cache name |
| `fr` | both a learning language (`TargetLang`) and an interface language (`UiLang`); `it` is interface + comparison only, never learned |
| learning vs. interface language | `TargetLang` = `fr`, `nl`; `UiLang` = `en`, `es`, `pt`, `fr`, `it` ([src/data/i18n.ts](../../src/data/i18n.ts)) |
| `natural` / `classic` | voice styles (`controls.voice`), not services: natural = Google Chirp 3 HD or Azure, classic = Piper |
| `schema.sql` vs `cloud.sql` | planned content tables (ghost) vs the one table actually in use |

## Clusters

| Cluster | Open for | Index |
|---|---|---|
| content | verbs, irregular data, per-language config, UI strings, mascots | [objects/content](objects/content/_index.md) |
| engine | conjugation rules and the dispatcher | [objects/engine](objects/engine/_index.md) |
| state | profiles, progress, adaptive sessions, rewards, game questions | [objects/state](objects/state/_index.md) |
| audio | what is said aloud and which clip plays | [objects/audio](objects/audio/_index.md) |
| cloud | Supabase row and sync merge | [objects/cloud](objects/cloud/_index.md) |
| app | routes and the service worker | [objects/app](objects/app/_index.md) |

Processes (how things move: answering, syncing, changing content, deploying): [processes/_index.md](processes/_index.md).

About to change something? Start at [effects/CONTEXT.md](effects/CONTEXT.md): which cards to open for each kind of change.

How to walk it, and what `live` / `leftover` / `ghost` mean: [CONTEXT.md](CONTEXT.md). Card rules: [_meta/schema.md](_meta/schema.md).
