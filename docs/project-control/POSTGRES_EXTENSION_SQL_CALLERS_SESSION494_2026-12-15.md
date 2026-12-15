# PostgreSQL extension SQL callers — Session 494

**Date:** 15 December 2026  
**PR #32:** OPEN / DRAFT / UNMERGED  
**Source/test candidate:** `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`  
**Scope:** current PR tree SQL source search and live read-only PostgreSQL function resolution. No production or application changes.

## Direct extension-qualified SQL callsites

A recursive Git tree identified 35 SQL files under `supabase/` and `syllabus-engine-phase15/`. The generated 3 MB syllabus seed payload was excluded as a data export; other SQL files in these trees were inspected for explicit extension qualification, known pgcrypto function names and extension DDL. Four source files contain direct `extensions.digest(...,'sha256')` references:

| SQL artifact | Blob SHA | Call purpose |
|---|---|---|
| `syllabus-engine-phase15/migrations/publish-editorial-version.sql` | `63d8dd2e7891597af9b42b921f42fec973d202e4` | Recomputes staged payload SHA-256 before editorial version insert |
| `syllabus-engine-phase15/migrations/wave2-finalize.sql` | `f8b9bb738a497f3dba490eed7842690fcaed6821` | Same hash gate for Wave 2 finalize |
| `syllabus-engine-phase15/validation/verify-published.sql` | `3a36e14158a1a319c0f25819011cd95dce83e31c` | Recomputes staged-bytes SHA-256 for verification |
| `syllabus-engine-phase15/validation/wave2-verify.sql` | `907b315964f248c16e706319494476a664ef8367` | Recomputes Wave 2 staged-bytes SHA-256 |

These are direct SQL-source consumers of existing `extensions.digest(text,text)` / pgcrypto. They are publication/verification SQL scripts, not the nine inspected public/Jobs routine bodies. Whether/when these scripts were executed and under which role is not established by the source scan.

## Live PostgreSQL 17.11 function resolution

A read-only query found:
- `extensions.digest(text,text)`: owner postgres, extension pgcrypto, anon/authenticated/service_role EXECUTE true.
- `extensions.digest(bytea,text)`: owner postgres, extension pgcrypto, anon/authenticated/service_role EXECUTE true.
- `extensions.gen_random_uuid()`: a distinct pgcrypto extension member, owner postgres.
- `pg_catalog.gen_random_uuid()`: built-in, owner supabase_admin, no pgcrypto extension membership; anon/authenticated/service_role EXECUTE true.

The live configured search_path is `"$user", public, extensions`; effective path is `{pg_catalog,public,extensions}`. Thus the unqualified `gen_random_uuid()` calls in `supabase/step28_resources.sql`, `step515_liveboard.sql`, `step527_mail.sql` and `step531_push.sql` resolve to `pg_catalog.gen_random_uuid()`, not `extensions.gen_random_uuid()`. Do not misclassify them as extension-member callers.

The existing digest ACLs remain unchanged by ALTER DEFAULT PRIVILEGES. A future global postgres function default change is still relevant to new postgres-created functions and possible extension update scripts, but is not a retroactive revoke of these digest overloads.

## API exposure / repository configuration

The PR tree contains no `supabase/config.toml`, `postgrest.conf` or checked-in API exposed-schema allowlist. Connected Supabase project controls return project health/version and DB catalogue access, but not the managed Dashboard API exposed-schema setting. A bounded `pg_db_role_setting` check returned no `pgrst.db_schemas` / `pgrst.db_extra_search_path` entries. anon/auth schema USAGE on `extensions` is not proof of PostgREST API exposure. Actual exposed-schema list remains UNKNOWN.

## Gates

- F9.3-011 OPEN: callsites mapped, but actual invocation role/history, extension upgrade path, external consumers, API exposure and exact object-level grant plan remain unresolved.
- F9.3-010 OPEN / HARD BLOCKER for production DDL/ACL/RPC.
- F9.3-007 OPEN: current API probe remains blocked before HTTP; no request sent.
- No production grants/default ACLs, API settings, RLS, function/trigger, data, secret, provider or deployment changes.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


## Session 495 — execution role and current EXECUTE cross-check

The live `pg_stat_statements` query returned normalized statement families containing `extensions.digest`:
- An INSERT/CTE family recorded under database role `postgres`, with 5 calls and `stats_since=2026-11-15 19:12:33+00`.
- Another INSERT/CTE family under `postgres`, with 1 call and `stats_since=2026-11-15 13:59:37+00`.
- Verification SELECT families under `supabase_read_only_user`, observed counters 13, 6, 5 and 1 calls with `stats_since` spanning 15–16 November 2026.

The statement shapes match the Phase‑15 publication/finalize CTE and verification SELECT artifacts; their GitHub commits and persisted validation output files align with those date windows. This corroborates the database roles used by the statement families. It does not establish a complete per-file invocation log: pg_stat_statements normalizes constants and aggregates calls, so individual calls cannot be attributed exactly to a file, bundle hash or run.

Both existing overloads `extensions.digest(text,text)` and `extensions.digest(bytea,text)` are owned by postgres and are members of pgcrypto. Current EXECUTE checks return true for anon, authenticated, service_role, supabase_read_only_user, dashboard_user and postgres on both signatures. Their existing ACLs are not retroactively changed by default privilege alteration.

**Disposition:** execution role is corroborated at normalized statement-family level; exact one-to-one file/call attribution remains unproven. Continue to seek any exact operator/script invocation history only if the owner needs it for the grant matrix. Managed PostgREST exposed schema and external consumer set remain unresolved.

## Session 496 — full extension schema and scheduled-consumer cross-check

### Current extension inventory (PostgreSQL 17.11)

A read-only pg_extension / pg_depend / pg_proc catalogue query found 76 extension-member routines:

| Extension | Version | Owner | Routines |
|---|---:|---|---:|
| pg_cron | 1.6.4 | supabase_admin | 7 |
| pg_net | 0.20.4 | supabase_admin | 12 |
| pg_stat_statements | 1.11 | postgres | 3 |
| pgcrypto | 1.3 | postgres | 36 |
| plpgsql | 1.0 | supabase_admin | 3 |
| supabase_vault | 0.3.1 | supabase_admin | 5 |
| uuid-ossp | 1.1 | postgres | 10 |

This preserves Session493's exact 49 postgres-owned members in extensions. The other 27 are provider-owned members and should not be conflated with postgres creator defaults.

### Current schema USAGE and EXECUTE boundary

- extensions: USAGE is true for anon, authenticated, service_role, supabase_read_only_user and dashboard_user. pgcrypto has 36/36 EXECUTE for these roles; uuid-ossp 10/10; pg_stat_statements 2/3 for anon/authenticated/service_role/read_only and 3/3 for dashboard_user.
- net: USAGE is true for the same checked roles. All 12 pg_net routines report EXECUTE for anon, authenticated, service_role, supabase_read_only_user and dashboard_user.
- cron: only supabase_read_only_user has schema USAGE among the checked roles. Anon/authenticated/service_role/dashboard_user lack it. Five of seven pg_cron functions nevertheless show EXECUTE privileges; lack of schema USAGE is an independent barrier.
- vault: anon/authenticated/dashboard_user lack schema USAGE; service_role and supabase_read_only_user have it. No anon/authenticated EXECUTE on the five supabase_vault routines; service_role has three.
- plpgsql routines reside in pg_catalog.

Security interpretation: net and extensions have a potentially important conditional Data API surface because client schema USAGE and routine EXECUTE coexist. This does not establish HTTP reachability. The actual managed Exposed Schemas value and per-function exposure controls remain unknown; do not assume these schemas are included. No privilege or API setting changed.

### Active scheduled consumers (command bodies withheld)

A metadata-only query of cron.job returned five active records, all executing as database role postgres; each stored command matched net.http_post:
- apexia-feed — */30 * * * *
- apexia-mail-instant — 15,45 * * * *
- apexia-mail-digest — 30 2 * * *
- apexia-push-news — 5,35 * * * *
- apexia-push-reengage — 30 3 * * *

No SQL command bodies, headers or embedded credentials were fetched. Only job name, schedule, active flag, database username, command length/fingerprint and boolean function-reference results were selected.

### Statement-statistics corroboration

pg_stat_statements(true) returned:
- net.http_post normalized query family under postgres: 5,125 calls; a second form: 1 call.
- cron.schedule under postgres: 6 calls; cron.unschedule forms also occur under postgres.
- Phase-15 digest INSERT/CTE families under postgres: 5 and 1 calls.
- Phase-15 digest verification SELECT families under supabase_read_only_user: entries with 13, 6, 5 and 1 calls.

This is aggregated normalized statement evidence, not a per-execution audit log or complete external-consumer inventory. Exact Phase-15 file-to-call attribution remains unproven.

### Routine/view and configuration checks

A bounded search of non-extension stored routine definitions found no direct net.http_post, net.http_get, extensions.digest or cron.schedule textual references. The five scheduled command records are the observed direct pg_net callers. A view scan identified vault.decrypted_secrets under vault.

pg_roles.rolconfig, current_setting('pgrst.db_schemas', true), current_setting('pgrst.db_extra_search_path', true) and pg_db_role_setting showed no database/role PostgREST override. This cannot reveal the managed Dashboard Exposed Schemas value. The connected log source list did not include PostgREST logs; a bounded postgres-log search for PGRST/schema-cache terms returned no rows.

Supabase current controls include project-level Data API schema settings and per-function exposure toggles:
- https://supabase.com/docs/guides/api
- https://supabase.com/changelog/45702-developer-update-may-2026
- https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically
- https://supabase.com/kb/troubleshooting/postgrest-error-pgrst002-could-not-query-the-database-for-the-schema-cache-c396e9

### CI / gates

At exact starting source/test HEAD 97560c9c7a41a6fa8c79fa64e59c4f080fa4a88a, Actions 49580588858 passed 5/6; the anonymous API job failed before HTTP because NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY repository Variables were empty. No HTTP request was sent. A current sb_publishable_ key was not returned by the connected project's key listing; no legacy key value was used or copied. Session496 makes docs-only changes and does not claim a new code test run.

F9.3-011 remains OPEN pending managed schema/function exposure, external clients, exact invocation provenance and final object-level grant decisions. F9.3-010 remains OPEN / HARD BLOCKER for production DDL/ACL/RPC. F9.3-007 remains OPEN. No production changes; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.