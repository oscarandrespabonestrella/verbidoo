# Map schema — node types and card rules

## Node types (closed set)

| type | Folder | Template |
|---|---|---|
| object | `objects/<cluster>/` | [object.md](../_templates/object.md) |
| process | `processes/` | [process.md](../_templates/process.md) |

Clusters: `content`, `engine`, `state`, `audio`, `cloud`, `app`. A new cluster needs a row in [../AGENTS.md](../AGENTS.md).

## Frontmatter

| Field | Values |
|---|---|
| `type` | `object` or `process` |
| `cluster` | one of the clusters above (objects only) |
| `universe` | `live`, `leftover`, `ghost` |
| `status` | `stub`, `verified`, `stale` |
| `title`, `description` | one line each; feed the generated `_index.md` |
| `entity` | repo-relative path of the owning file |
| `verified` | `YYYY-MM-DD @ <short commit>` once `status: verified` |

## Rules

- File names are kebab-case slugs.
- Cite code as `path:line`. If a comment and the code disagree, the code wins and the card says so.
- `verified` needs a date, a commit and citations; otherwise use `stub` or `stale`.
- **If you change this** lists first-order Hits and one Does-not-hit (the obvious wrong next noun).
- Link to source and to `docs/*.md`; never copy them into a card.
