# Verbidoo — entry file

Verbidoo (formerly "Verb Adventure"; `verbidoo` in the service worker) is a local-first PWA where people practise **French** (fr-FR, fr-CA) or **Dutch** (nl-NL, nl-BE) verb conjugation, explained in English, Spanish, Portuguese, French or Italian. React 19 + Vite + Tailwind 4 + TypeScript, optional Supabase parent accounts, deployed on Netlify.

## Commands

```bash
npm run dev            # http://localhost:5173 (reachable from phones on the LAN)
npm run build          # tsc --noEmit && vite build (fills sw.js VERSION/PRECACHE in dist/)
npm run format         # oxfmt (.oxfmtrc.json; skips src/data/ and *.md); CI runs format:check
npm run lint           # oxlint (.oxlintrc.json); warnings are known debt, errors fail CI
npm test               # vitest run src; single file: npx vitest run <path>; by name: -t "<name>"
npm run check:fr       # engine forms vs Wiktionary (fr, nl, es, pt); check:nl for Dutch only
npm run audio:list     # regenerate every public/audio/**/phrases.json
```

Linter: oxlint; formatter: oxfmt; `tsc --noEmit` is the type check. Optional cloud: `.env.example` → `.env.local`.

## Where things live

| Path | What it holds |
|---|---|
| [docs/map/](docs/map/AGENTS.md) | the system map: one card per noun, "what else moves if I change X" |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | layers, requirements, adding a language, roadmap |
| [docs/AUDIO.md](docs/AUDIO.md) | voices, recording scripts, re-recording, licenses |
| [docs/CLOUD.md](docs/CLOUD.md) | Supabase setup, sync merge rules |
| [CONTRIBUTING.md](CONTRIBUTING.md) | conventions (layers, `// ponytail:` shortcuts, PRs) |
| `src/` | `pages → components → lib/engine → data` (depend only downward) |
| `scripts/` | Wiktionary check, audio list, Python recorders |
| `public/audio/` | ~50k pre-recorded clips; never hand-edit, regenerate |
| `supabase/` | `cloud.sql` (in use), `schema.sql` (planned, not wired) |

## Route by task

| If you are | Open first |
|---|---|
| changing anything in `src/`, `supabase/` or `public/sw.js` | [docs/map/effects/CONTEXT.md](docs/map/effects/CONTEXT.md): the cards to open for that change |
| changing any verb, sentence, tense or engine rule | the [change-content](docs/map/processes/change-content.md) card (tests, Wiktionary check, re-recording) |
| adding a learning or interface language | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) "Adding a learning language" |
| touching progress, profiles or sync | [docs/map/](docs/map/AGENTS.md) `state/` and `cloud/` clusters |
| touching audio playback or recordings | [docs/AUDIO.md](docs/AUDIO.md) |
| editing `public/sw.js` | leave the `/*VERSION*/` and `/*PRECACHE*/` markers alone; `vite.config.ts` rewrites them |

## Rules that never bend

- A conjugation ships only if `npm test` and `npm run check:fr` pass. Irregular forms, example sentences and French spoken stems are **not yet native-reviewed**.
- Privacy first: no ads, trackers or uploads; voice checking off by default; only nickname, avatar and progress ever sync.
- Commits and PRs carry no `Co-Authored-By` or "Generated with" lines.
