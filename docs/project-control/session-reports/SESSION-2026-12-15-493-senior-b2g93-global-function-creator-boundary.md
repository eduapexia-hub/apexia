# Session 493 — PostgreSQL global function-default creator boundary

**Date:** 15 December 2026 | **Work ID:** B2G9-3-FUNCTION-CREATOR-BOUNDARY-493  
**PR #32:** OPEN / DRAFT / UNMERGED | **Branch:** senior/b2g93-alert-runtime-truthfulness-2026-12-10  
**Validated source/test candidate:** `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`

## Result

A global `ALTER DEFAULT PRIVILEGES FOR ROLE postgres REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC` is cross-schema: it affects future postgres-created functions in `extensions`, public, Jobs and other schemas. It does not rewrite existing function ACLs and does not rewrite the independent defaults of supabase_admin/supabase_auth_admin.

## Exact test evidence

Two test files only changed: `supabase/tests/b2g93-least-privilege-contract.sql` adds 58 lines (626 total, one final ROLLBACK); `supabase/tests/b2g93-migration-fixture.sql` adds a disposable supabase_admin NOLOGIN role. The runner was unchanged; no application source changed.

Actions [49574474560](https://github.com/eduapexia-hub/apexia/actions/runs/49574474560): **5/6 PASS**, overall failure solely due anonymous Data API probe blocked before HTTP. PG17 contract, web regression, M5 Python294, B2G-7.3, mail32 and push4 pass. Probe log: missing NEXT_PUBLIC_SUPABASE_URL/current sb_publishable_ Variable; “no request sent.” Standalone probe [49574474927](https://github.com/eduapexia-hub/apexia/actions/runs/49574474927) same blocker. This is not HTTP reachability/security acceptance.

An intermediate test attempt failed because “existing function” setup was placed after the global revoke. Corrected setup precedes the revoke; final candidate passes. One final ROLLBACK.

## Live PG17.11 read-only catalogue

- 49 postgres-owned extension-member functions under `extensions`: pgcrypto36, uuid-ossp10, pg_stat_statements3; 48 currently EXECUTE-able by anon/authenticated.
- anon/authenticated/service_role have USAGE on extensions. This does not prove PostgREST exposed-schema membership; a bounded pg_db_role_setting check found no pgrst.db_schemas/db_extra_search_path entries. Effective API exposure remains UNKNOWN.
- Provider-owned defaults are separate: supabase_admin, supabase_auth_admin, supabase_realtime_admin and supabase_storage_admin.
- `is_owner_admin()` has 21 RLS policy refs; `apexia_current_profile_role()` serves profile self-update; provider-owned `auth.uid()` is used by seven own-record policies.
- Four app triggers: auth.users→handle_new_user (Auth table owner supabase_auth_admin, function owner postgres); jobs.job_notices→bump_live_version; public.profiles→prevent_profile_role_escalation; public.syllabus_map→touch_syllabus_map. Provider triggers kept separate.
- Bounded pg_depend, inspected nine public/Jobs routine bodies and public/jobs/storage default-expression checks found no direct extension function references. Not repo-wide or external-client evidence.

## Gates

F9.3-011 OPEN: full function consumers/API exposure/object grants remain unresolved. F9.3-010 OPEN/HARD BLOCKER for production DDL/ACL/RPC because application migration provenance and authoritative CLI schema-only baseline are absent. F9.3-007 OPEN: current API probe did not reach HTTP, external Jobs consumers unknown. No production changes. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. Next: verify actual PostgREST exposed schemas and bounded external/source extension callers. PostgreSQL docs: https://www.postgresql.org/docs/17/sql-alterdefaultprivileges.html and https://www.postgresql.org/docs/17/ddl-priv.html.
