# PostgreSQL function creator boundary — Session 493

**Date:** 15 December 2026 | **Project:** grpljrehqhauydoxvgwx | **PostgreSQL:** 17.11  
**Source/test candidate:** `cab0bb9e2d11689945a6240f2665b95dd55d7bfc` | **PR #32:** OPEN / DRAFT / UNMERGED  
**Scope:** bounded SELECT-only production catalogue evidence and synthetic PG17 tests; not an authoritative schema-only dump or production migration.

## PostgreSQL default behavior

ALTER DEFAULT PRIVILEGES affects future objects created by the selected creator role, not existing object ACLs. Per-schema defaults are additive to global defaults, so a schema-specific REVOKE cannot subtract a global PUBLIC grant. References: https://www.postgresql.org/docs/17/sql-alterdefaultprivileges.html and https://www.postgresql.org/docs/17/ddl-priv.html.

## Extension inventory

| Schema | Extension | Owner | Members | anon/auth EXECUTE |
|---|---|---|---:|---:|
| extensions | pgcrypto | postgres | 36 | 36 |
| extensions | uuid-ossp | postgres | 10 | 10 |
| extensions | pg_stat_statements | postgres | 3 | 2 |
| **Total** | | | **49** | **48** |

anon/authenticated/service_role have USAGE on extensions. The pg_stat_statements reset function is the only member not executable by anon/auth. Future postgres-created functions in this schema are within scope of a global postgres default revoke; existing ACLs are not retroactively changed.

## Creator boundaries

| Creator | Examples | Effect of postgres-targeted default change |
|---|---|---|
| postgres | public/Jobs application functions and all 49 extension members | Affects future postgres-created functions in any schema |
| supabase_admin | cron/net and provider-managed routines | Independent defaults are not rewritten |
| supabase_auth_admin | Auth-owned routines | Independent defaults are not rewritten |
| supabase_realtime_admin | Realtime routines/triggers | Independent defaults are not rewritten |
| supabase_storage_admin | Storage routines/triggers | Independent defaults are not rewritten |

## Policy and trigger anchors

- `public.is_owner_admin()`: 21 RLS policy references.
- `public.apexia_current_profile_role()`: authenticated profile self-update policy.
- `auth.uid()`: provider-owned; seven own-record policy references.
- Four application triggers: Auth `auth.users/on_auth_user_created → public.handle_new_user()` (Auth table owner supabase_auth_admin, function owner postgres); Jobs `jobs.job_notices → jobs.bump_live_version()`; profiles `public.profiles → public.prevent_profile_role_escalation()`; syllabus `public.syllabus_map → public.touch_syllabus_map()`.
- Auth trigger has a distinct creator path: supabase_auth_admin creates a trigger that invokes a postgres-owned function. The synthetic contract requires EXECUTE to the creating role, but no direct EXECUTE to ordinary clients for invoking the existing trigger.
- Provider triggers on cron, realtime and storage remain separate.

## Bounded dependency and API checks

Inspected Jobs routines: `bump_live_version()`, `search(q text)`; public: `apexia_current_profile_role()`, `handle_new_user()`, `is_owner_admin()`, `mail_sent_today()`, `prevent_profile_role_escalation()`, `push_sub_count()`, `touch_syllabus_map()`. No direct extension-function dependency was found through the inspected pg_depend query or in the nine routine bodies; public/jobs/storage column-default checks found no extension dependency. This is not a repository-wide call graph or external-client inventory.

anon/authenticated USAGE on extensions does not prove PostgREST exposure. A bounded pg_db_role_setting query returned no pgrst.db_schemas or pgrst.db_extra_search_path rows. Effective Data API exposed-schema configuration remains unknown.

## Disposable PostgreSQL 17 regression

Integrated run [49574474560](https://github.com/eduapexia-hub/apexia/actions/runs/49574474560) on `cab0bb9e2d11689945a6240f2665b95dd55d7bfc` proves: (1) existing postgres-created extension function retains EXECUTE; (2) future postgres-created extension function does not inherit PUBLIC EXECUTE; (3) supabase_admin-created function remains on that creator's defaults; (4) RLS-helper, ordinary-trigger, Auth-trigger-creator, Jobs service_role and storage schema-default assertions pass; and (5) one final transaction ROLLBACK.

PG17, web, M5 Python294, B2G-7.3, mail32 and push4 pass. Sole integrated failure is anonymous Data API probe blocked before HTTP due missing URL/current publishable GitHub Variable; no request sent.

## Release boundaries

F9.3-011 OPEN; F9.3-010 OPEN/HARD BLOCKER for production DDL/ACL/RPC; F9.3-007 OPEN. No production mutation. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
