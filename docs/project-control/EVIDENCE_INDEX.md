# Session 469 — call-site, cumulative invocation and API-route evidence

| Evidence | Exact result | What it proves / limitation |
|---|---|---|
| Statistics window | `pg_stat_statements_info.stats_reset = 2026-11-07T07:53:33.599935Z`; `track_functions=none` | Cumulative counters since reset, not a time series; function stats view has no counters. |
| `public.mail_sent_today()` | 1,479 calls: service_role 1,474; postgres 3; anon 1; authenticated 1. Both client-role statements are PostgREST-generated scalar-RPC wrappers. | Public RPC invoked through PostgREST under both anon/auth at least once in the cumulative period; no caller identity or HTTP response/status. High service_role count is consistent with deployed mail v4. |
| `public.push_sub_count()` | Four calls: postgres 2, anon 1, authenticated 1. Client-role entries are PostgREST-generated scalar-RPC wrappers. | Same observed client-role RPC invocation; current PR #32 migration has not yet dispositioned this function. |
| `public.is_owner_admin()` | Authenticated 55, postgres 28, supabase_admin 3, anon 1; authenticated query text is SQL `DO` tests. | Referenced by multiple live RLS policies; revocation can break owner and public-read policies. Not ordinary API-only helper. |
| Profile role and trigger helpers | `apexia_current_profile_role()` referenced by authenticated profile-update policy; `handle_new_user()` and `prevent_profile_role_escalation()` attached to Auth/profile triggers. | Preserve dependency-aware grants; no blanket revoke. |
| Jobs views and search | Eight view names and `jobs.search` appear in cumulative stats, primarily role postgres. Anon authority view count comes from aggregate diagnostic SQL, not PostgREST wrapper. | No proof of custom `jobs` schema Data API exposure. |
| Application source | Inspected current Jobs search/listing code uses static `/jobs/search.json`; no call to `jobs.search` or Jobs views in these modules. | Bounded path review only; does not rule out other consumers. |
| Deployed vs candidate runtime | Deployed mail v4 calls `mail_sent_today()`; branch mail candidate uses `reserve_mail_daily_slot`. Deployed push v3 lacks `consume_push_rate_limit`/endpoint-key unsubscribe; branch candidate adds them. | Runtime mismatch remains; no production deploy. |

---

