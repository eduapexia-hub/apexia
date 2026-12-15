# Senior Session 497 — PostgreSQL extension function-level EXECUTE matrix and configuration reconciliation

**Date:** 15 December 2026; **PR:** #32 OPEN/DRAFT/UNMERGED; **branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; **base:** `senior/control-centre-m5-m6-reset-2026-12-10` at `b4f50c6ab5716a1365645298347e6cc46e63145b`; **starting HEAD:** `d3336418f2ffa2a54771245cd99ab2429eb014de`. Documentation-only; no source/test/workflow/migration/production config change.

## Takeover and CI
The canonical repository ApexJobMasterGPT.md v3.0 and Library mirror were read and agree. PR #32 was re-fetched before writing.

Actions [49587657460](https://github.com/eduapexia-hub/apexia/actions/runs/49587657460) ran on exact SHA `d3336418f2ffa2a54771245cd99ab2429eb014de`: **5/6 jobs PASS** (mail lifecycle, web regression, M5 Python, clean PostgreSQL17 contract, B2G-7.3 synthetic tests). Anonymous Data API probe stopped before HTTP: log says configure NEXT_PUBLIC_SUPABASE_URL and a current sb_publishable_ key as repository Variables; no request sent. Standalone [49587657592](https://github.com/eduapexia-hub/apexia/actions/runs/49587657592) shows both Variables empty; no request sent. Not an HTTP security pass/fail.

## Supabase configuration
Connected project grpljrehqhauydoxvgwx is ACTIVE_HEALTHY / PostgreSQL17.11. Project metadata does not expose managed Data API enabled state, Exposed Schemas or per-function toggles. Current key listing returned no active modern sb_publishable_ key. No key value recorded; this connector has no Actions Variables write action. Owner must create the modern key and add both Variables through secure UIs; never paste keys into chat.

## Function-level matrix
Fresh read-only query mapped **76/76 extension-member routines** (pg_cron7; pg_net12; pg_stat_statements3; pgcrypto36; plpgsql3; vault5; uuid-ossp10). Effective EXECUTE: anon 68/76; authenticated 68/76; service_role 71/76; read-only 68/76; dashboard 69/76; postgres 74/76. Anon/authenticated have schema USAGE on net/extensions, with 12/12 pg_net and 48/49 postgres-owned extensions routines EXECUTE. Conditional exposure risk, not proof of HTTP reachability. Anon/authenticated lack vault USAGE/EXECUTE; two vault SECURITY DEFINER secret functions are service_role-executable. See [full Session497 matrix](../POSTGRES_EXTENSION_FUNCTION_EXECUTE_MATRIX_SESSION497_2026-12-15.md).

## Reused evidence and disposition
Reuse Sessions494–496 four Phase-15 digest callsites, five active postgres cron consumers using net.http_post, normalized execution-role evidence and no-pgrst override. No cron command bodies, repeated source scan or repeat of completed 53 R10 joins.
- **F9.3-011 OPEN:** 76-routine matrix complete; managed API settings, external RPC clients, actual extension upgrade/install actor and final object-specific least-privilege disposition unresolved.
- **F9.3-010 OPEN / HARD BLOCKER** for production DDL/ACL/RPC; authoritative CLI schema-only baseline and migration provenance absent.
- **F9.3-007 OPEN:** anonymous probe has not reached HTTP.
- B2G-9.3 owner-accepted with qualifications for development progression only; B2G-9.4 complete; 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.**

## Next action
Owner supplies managed Data API settings evidence (enabled state, Exposed Schemas, per-function toggles), confirms external net/extensions RPC consumers, creates modern sb_publishable_ key plus NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as Actions Variables. Never paste keys into chat. Rerun existing row-free probe only after configuration. No production grants/API-setting change before F9.3-010 baseline and separate approval.

No production SQL/DDL/DML/grant/revoke/default ACL/RLS/API-setting change, migration, Cron change, deployment, provider call, email/push send, deletion, credential/secret mutation, billing, merge, PR lifecycle action, branch rewrite or M6 action.