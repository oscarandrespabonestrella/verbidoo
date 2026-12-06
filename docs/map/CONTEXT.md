# How to walk the map

1. Read [AGENTS.md](AGENTS.md) (names and clusters).
2. Open one cluster's `_index.md`, then only the cards your change touches.
3. Follow a card's **See** link to the source; never load a whole cluster.

## Universes

| Universe | Meaning |
|---|---|
| live | in force; implement and cite against it |
| leftover | still present, no longer the main path; touch only if that path is in scope |
| ghost | named or filed but not wired; do not build against it (e.g. `supabase/schema.sql`) |

## Status

Each card's frontmatter carries `status:` — `stub` (frontmatter only), `verified` (filled, with a date, commit and `path:line` citations) or `stale` (code moved on). `_index.md` files are generated; never edit them by hand:

```bash
python -I docs/map/_tools/index.py docs/map/objects/content docs/map/objects/engine docs/map/objects/state docs/map/objects/audio docs/map/objects/cloud docs/map/objects/app docs/map/processes
python -I docs/map/_tools/links.py docs/map
```

## Build state

| Slice | State |
|---|---|
| 1 catalog + stub cards | done |
| 2 object cards filled | done: 21 cards verified 2026-12-06 @ 282c3ed7 |
| 3 process cards (`processes/`) | done: 4 cards verified 2026-12-06 @ 459a7e32 |
| 4 change-impact index (`effects/`) | done 2026-12-06; no outside consumers |
