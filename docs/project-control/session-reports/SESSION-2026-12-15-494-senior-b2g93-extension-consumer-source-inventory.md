# Session 494 — PostgreSQL extension SQL caller inventory

**Date:** 15 December 2026 | **Work ID:** `B2G9-3-EXTENSION-SQL-CALLERS-494`  
**PR #32:** OPEN / DRAFT / UNMERGED | **Latest prior docs head:** `5df2871ac305e22ae53ed02e38770a1dedaf209e`  
**Tested source candidate:** `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`  
**Scope:** repository SQL source inventory + live read-only function resolution; no code or production changes.

## Source inventory

A recursive Git tree check showed 35 SQL files under `supabase/` and `syllabus-engine-phase15/`. All were examined except the 3 MB generated syllabus seed payload, which is a data export. Four files contain explicit `extensions.digest(...,'sha256')` calls:

| File | Git blob SHA | Use |
|---|---|---|
| `syllabus-engine-phase15/migrations/publish-editorial-version.sql` | `63d8dd2e7891597af9b42b921f42fec973d202e4` | Verifies staged payload SHA-256 before inserting editorial version |
| `syllabus-engine-phase15/migrations/wave2-finalize.sql` | `f8b9bb738a497f3dba490eed7842690fcaed6821` | Same hash gate for Wave 2 finalize path |
| `syllabus-engine-phase15/validation/verify-published.sql` | `3a36e14158a1a319c0f25819011cd95dce83e31c` | Recomputes staged-bytes SHA-256 for verification |
| `syllabus-engine-phase15/validation/wave2-verify.sql` | `907b315964f248c16e706319494476a664ef8367` | Recomputes Wave 2 staged-bytes SHA-256 |

These are direct repository SQL consumers of the existing `extensions.digest(text,text)` pgcrypto function. They are publish/verify scripts, not application routine bodies. Whether/when they were executed and under which role is not established by this source scan.

## Live function resolution (SELECT-only)

- `extensions.digest(text,text)` and `extensions.digest(bytea,text)` are owned by postgres and members of pgcrypto; anon/authenticated/service_role currently have EXECUTE on both.
- Separate `extensions.gen_random_uuid()` is a pgcrypto extension member owned by postgres.
- The four unqualified `gen_random_uuid()` calls found in Supabase step SQL resolve under the live configured search_path `\"$user\", public, extensions` / effective `{pg_catalog,public,extensions}` to `pg_catalog.gen_random_uuid()`, not the extension member. That built-in is owned by supabase_admin and currently executable to anon/auth/service_role.
- Thus the current code callsites should not be misclassified as extension-member use based solely on function name. The explicit `extensions.digest` references are genuine extension-member references.

PostgreSQL default privilege changes do not rewrite current `extensions.digest` object ACLs. A future postgres-created extension function/overload could nevertheless inherit the changed global default, depending on extension installation/update execution path. Extension upgrade scripts and migration operators need role provenance review.

## Configuration/exposure limits

The PR tree contains no checked-in `supabase/config.toml`, `postgrest.conf` or API exposed-schema allowlist. Supabase project controls accessible in this session return project health/engine metadata and catalogue access, but not the managed Dashboard API exposed-schema setting. The bounded `pg_db_role_setting` query returned no `pgrst.db_schemas` / `pgrst.db_extra_search_path` rows. Schema USAGE is not proof that `extensions` is exposed through PostgREST. Effective API schema list remains UNKNOWN.

## Gate disposition

F9.3-011 remains OPEN: the direct SQL callsites are now mapped, but invocation history/role, external consumers, actual PostgREST schema exposure, extension update path and final object-level grant matrix remain open. F9.3-010 remains OPEN/HARD BLOCKER for production DDL/ACL/RPC. F9.3-007 remains OPEN. The Session493 Actions result is unchanged (5/6; anonymous probe failed before HTTP, no request sent). No production grants/default ACLs/API settings or runtime changes were made. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
