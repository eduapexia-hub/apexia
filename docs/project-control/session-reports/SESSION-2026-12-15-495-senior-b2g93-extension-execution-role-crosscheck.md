# Session 495 — Phase-15 extension execution-role cross-check

**Date:** 15 December 2026 | **Work ID:** B2G9-3-EXTENSION-EXECUTION-PROVENANCE-495  
**PR #32:** OPEN / DRAFT / UNMERGED | **Source/test candidate:** `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`  
**Scope:** read-only pg_stat_statements role/call inspection and existing digest privilege verification. No source/test or production mutation.

## Evidence observed

A read-only query of PostgreSQL `pg_stat_statements` returned normalized query families containing `extensions.digest`:

- INSERT/CTE statement family under `postgres`, calls=5, stats_since `2026-11-15 19:12:33+00`.
- Another INSERT/CTE statement family under `postgres`, calls=1, stats_since `2026-11-15 13:59:37+00`.
- Verification SELECT families under `supabase_read_only_user`, with observed entries/counters of 13, 6, 5 and 1 calls and stats_since values spanning 15–16 November 2026.

The statement text patterns align with the Phase-15 SQL sources: the two publish/finalize CTEs assemble staged chunks, call `extensions.digest`, validate content and insert an editorial version; verification SELECTs recompute the staged digest. Commit history records `publish-editorial-version.sql` with its publication/verification artifacts at 2026-11-15 19:13:02Z and Wave2 finalize/verification artifacts at 2026-11-16 02:58:23Z.

**Qualification:** pg_stat_statements normalizes SQL and aggregates repeated calls by query identity. The output therefore corroborates the database roles and time windows for these statement families, but it cannot map each individual call to one specific file, literal bundle hash, or exact execution event. It is not a complete audit log.

## Current digest EXECUTE checks

For both `extensions.digest(text,text)` and `extensions.digest(bytea,text)`, owner is postgres and extension is pgcrypto. `has_function_privilege` returns true for anon, authenticated, service_role, supabase_read_only_user, dashboard_user and postgres. These current object ACLs are not retroactively changed by ALTER DEFAULT PRIVILEGES.

## Result and remaining work

Role provenance is partially corroborated: publication/insert statement family appears under postgres, validation query families under supabase_read_only_user. Exact per-file invocation history, external consumers, future extension update path and actual managed PostgREST exposed-schema setting remain unresolved. The database connector does not expose the Dashboard API schema-setting value, and the PR tree contains no checked-in API allowlist.

No production SQL, GRANT/REVOKE/default ACL, RLS, API setting, deployment, provider, data or secret operation occurred. F9.3-011 remains OPEN; F9.3-010 is the hard production DDL/ACL blocker; F9.3-007 remains OPEN. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
