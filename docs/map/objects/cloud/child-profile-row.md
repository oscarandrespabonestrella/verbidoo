---
type: object
cluster: cloud
universe: live
status: verified
verified: 2026-12-06 @ 282c3ed7
title: child_profile row
description: the only synced table - nickname, avatar, progress per child, RLS per parent
entity: supabase/cloud.sql
---

# child_profile row (`supabase/cloud.sql`, `lib/cloud.ts`)

One row per learner per parent account in Supabase: nickname, avatar and the whole `State` as JSON. Product name: "cloud backup".

## Why this shape

Privacy first: only nickname, avatar and progress ever leave the device, and row-level security limits each parent to their own rows. Storing `State` as `jsonb` means new fields need no migration — the merge handles them.

## Shape

- Table `child_profile(parent, id, name ≤ 20 chars, avatar, data jsonb, updated_at)`, PK `(parent, id)` — `supabase/cloud.sql:6`
- Policy `own_children` — `supabase/cloud.sql:19`; `delete_my_account()` — `supabase/cloud.sql:23`
- Client loaded only when `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` are set — `src/lib/cloud.ts:11`; table name `TABLE` — `src/lib/cloud.ts:26`
- `syncNow`, `initCloud`, auth helpers, `deleteAccount` — `src/lib/cloud.ts:48`–`106`

## Connected to

- **owns:** remote copy of [profile-and-progress](../state/profile-and-progress.md)
- **joins:** [sync-merge](sync-merge.md) (implements its `Remote`)
- **looks-like-but-is-not:** [content-schema](content-schema.md) — planned content tables, not deployed

## If you change this

- **Hits:** every deployed Supabase project must re-run the SQL by hand ([docs/CLOUD.md](../../../CLOUD.md)); privacy docs and the consent text if new personal fields are added
- **Does not hit:** devices without cloud env vars — Supabase is never downloaded there

## Surfaces

| Surface | Role |
|---|---|
| Settings (parent area) | sign up / in, sync now, delete account |
| `App.tsx` | `initCloud` on start |

## See

- Source: [supabase/cloud.sql](../../../../supabase/cloud.sql), [src/lib/cloud.ts](../../../../src/lib/cloud.ts); as-built: [docs/CLOUD.md](../../../CLOUD.md)
