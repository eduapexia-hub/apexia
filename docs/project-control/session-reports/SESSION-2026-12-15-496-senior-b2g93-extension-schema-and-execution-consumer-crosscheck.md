# Senior Session 496 — PostgreSQL extension schema and execution-consumer cross-check

Date: 15 December 2026  
Repository: eduapexia-hub/apexia  
PR: #32 — OPEN / DRAFT / UNMERGED  
Branch: senior/b2g93-alert-runtime-truthfulness-2026-12-10  
Starting HEAD: 97560c9c7a41a6fa8c79fa64e59c4f080fa4a88a  
Base: senior/control-centre-m5-m6-reset-2026-12-10 at b4f50c6ab5716a1365645298347e6cc46e63145b  
Scope: read-only production catalogue, active scheduled-job metadata, and current CI/log/config reconciliation. No application source/test edits and no production/provider changes.

## 1. Takeover and exact-CI position

The canonical repository-root ApexJobMasterGPT.md v3.0 was read; it overrides the Library mirror. The live PR and branch ref were rechecked before publication. The supplied Session493/494/495 SHAs were not treated as the live head: 97560c9c7a41a6fa8c79fa64e59c4f080fa4a88a was the branch head at Session496 start. Session493's 5df2871ac305e22ae53ed02e38770a1dedaf209e is an ancestor.

The latest integrated run on the exact starting source/test head is Actions 49580588858. Five of six jobs passed: clean PostgreSQL 17 migration/ACL contract; web regression; M5 Python readers/offline contracts; mail lifecycle/type checks and push checks; B2G-7.3 network-disabled synthetic adapter tests.

The only failing job is read-only-anonymous-Data-API. Its log states NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY are empty and that no request was sent. Standalone API probe run 49580589076 stopped for the same reason. This is a preflight configuration block, not an HTTP result, reachability result, or API security pass/fail. The connected project's key listing did not return a current sb_publishable_ key; a legacy key value was not used or copied. No probe request was sent in this session.

Session496 publication is documentation-only. The CI result above applies to the exact starting source/test head, not the later documentation-only commit.

## 2. Read-only production catalogue — extension members and privileges

The connected apexia Project remains ACTIVE_HEALTHY on PostgreSQL 17.11.0.018. A read-only pg_depend / pg_extension / pg_proc inventory returned 76 extension-member routines across seven installed extensions:

| Extension | Version | Owner | Member routines | EXECUTE observations |
|---|---:|---|---:|---|
| pg_cron | 1.6.4 | supabase_admin | 7 | 5/7 for anon/authenticated/service_role/read_only/dashboard |
| pg_net | 0.20.4 | supabase_admin | 12 | 12/12 for anon/authenticated/service_role/read_only/dashboard |
| pg_stat_statements | 1.11 | postgres | 3 | 2/3 for anon/authenticated/service_role/read_only; dashboard 3/3 |
| pgcrypto | 1.3 | postgres | 36 | 36/36 for checked roles |
| plpgsql | 1.0 | supabase_admin | 3 | System-language handlers in pg_catalog |
| supabase_vault | 0.3.1 | supabase_admin | 5 | anon/authenticated 0; service_role 3 |
| uuid-ossp | 1.1 | postgres | 10 | 10/10 for checked roles |

This extends, rather than overwrites, Session493's narrower count of 49 postgres-owned extension members in extensions (pgcrypto 36, uuid-ossp 10, pg_stat_statements 3). The 27 remaining members belong to provider-owned extensions and are a separate creator/upgrade boundary. No blanket revoke is proposed.

### Schema USAGE boundary

Read-only has_schema_privilege checks returned:
- extensions: USAGE for anon, authenticated, service_role, supabase_read_only_user and dashboard_user.
- net: USAGE for the same checked roles.
- cron: USAGE only for supabase_read_only_user among those checked; anon/authenticated/service_role/dashboard_user are false.
- vault: USAGE for service_role and supabase_read_only_user; anon/authenticated/dashboard_user are false.

Therefore, net and extensions are conditionally API-reachable if they are included in the managed PostgREST exposed-schema list and the relevant per-function exposure settings permit the call. Their USAGE and EXECUTE grants alone do not prove that they are exposed. The cron and vault schemas currently lack client USAGE for anon/authenticated, notwithstanding some EXECUTE ACL bits on individual routines. plpgsql members are in pg_catalog.

## 3. Active pg_cron / pg_net consumers

A metadata-only query of cron.job returned five active jobs. Every job's database username is postgres, and every stored command matched net.http_post:
- apexia-feed — */30 * * * *
- apexia-mail-instant — 15,45 * * * *
- apexia-mail-digest — 30 2 * * *
- apexia-push-news — 5,35 * * * *
- apexia-push-reengage — 30 3 * * *

To avoid exposing embedded credentials or provider material, command bodies were not selected or returned; only job names, schedule/active state, database role, command length/fingerprint and boolean function-reference flags were queried. No scheduled job was changed.

The pg_stat_statements(true) snapshot corroborates database-side execution families:
- normalized net.http_post statement family under postgres: 5,125 calls, with a second normalized variant at 1 call;
- cron.schedule under postgres: 6 calls; cron.unschedule variants also appear under postgres;
- Phase-15 digest publisher INSERT/CTE families under postgres (5 and 1 calls);
- Phase-15 verification SELECT families under supabase_read_only_user (observed entries at 13, 6, 5 and 1 calls).

These normalized counters support role-level and internal-job provenance. They are not a per-execution audit log, do not prove one SQL file per statement family, and do not identify every external client. A bounded scan of non-extension stored routine definitions found no direct net.http_post, net.http_get, extensions.digest or cron.schedule body references; the five cron.job commands are direct consumers. A view-definition scan surfaced vault.decrypted_secrets in the vault schema.

## 4. Managed Data API exposure — still unverified

Read-only checks of pg_roles.rolconfig, current_setting('pgrst.db_schemas', true), current_setting('pgrst.db_extra_search_path', true) and pg_db_role_setting found no database/role-level PostgREST override. This does not reveal the managed Dashboard Exposed Schemas list. The connected Supabase project controls do not expose that setting. The project log-source list includes edge_logs, function_edge_logs, function_logs, pgbouncer_logs and postgres_logs, but no PostgREST service-log source; the bounded Postgres-log search returned no PGRST/schema-cache configuration lines.

Supabase's current Data API documentation and changelog describe project-level Exposed Schemas and per-table/per-function exposure controls. References:
- https://supabase.com/docs/guides/api
- https://supabase.com/changelog/45702-developer-update-may-2026
- https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically
- https://supabase.com/kb/troubleshooting/postgrest-error-pgrst002-could-not-query-the-database-for-the-schema-cache-c396e9

The actual managed Exposed Schemas value, Data API enabled state, per-function exposure decisions, and external application/client consumers remain UNKNOWN. No claim is made that net or extensions is currently reachable over HTTP.

## 5. Gates and remaining work

- F9.3-011: OPEN. The bounded extension/role/schema map and internal scheduled consumers are better evidenced. Managed Data API exposure, external consumer inventory, exact per-file Phase-15 invocation history, future extension-upgrade creator path, and final object-specific EXECUTE disposition remain open.
- F9.3-010: OPEN / HARD BLOCKER. No authoritative production CLI schema-only baseline or migration provenance has been produced. No production DDL/ACL/RPC/migration is authorized.
- F9.3-007: OPEN. The anonymous API probe has not reached HTTP because required repository Variables are absent.
- B2G-9.3: remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — development progression only, under D-B2G-036. Session496 does not alter that decision.
- B2G-9.4: completed on its previously accepted exact candidate. 9.5 remains owner-accepted with explicit qualifications; 9.6 remains technically complete with qualifications.
- M5: NOT ACCEPTED. M6: CLOSED / NOT ELIGIBLE. B2-F G-11: DEFERRED / OPEN / NOT SEALED.

### Next safe action

Obtain an owner-authorized export/screenshot of the live Supabase Project Settings / Data API page showing Data API enabled state, Exposed Schemas, and per-function exposure controls; also confirm any external client that intentionally calls net or extensions RPCs. Separately, create a current sb_publishable_ key in Supabase and add the project URL and publishable key as GitHub Actions repository Variables NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Do not paste the key into chat. After that, rerun the existing anonymous probe against the same source candidate and complete the function-by-function grant matrix. Any production database/API setting change still requires its own explicit authorization and validated rollback plan.

Session496 actions: read-only SQL/catalogue and logs only; no production SQL/DDL/DML/GRANT/REVOKE/default ACL/RLS/API setting change, no scheduled-job change, no provider call, no secret write, no code/test change, no deployment, no paid resource, no branch/PR lifecycle change, no merge, no owner acceptance or M6 action.