# Senior Session 457 — B2G-9.3 Auth and mail-log lifecycle reconciliation

**Date:** 10 December 2026  
**Workstream:** M5 → B2 → B2G-9.3  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Inspected source HEAD:** `fe17ee4c138e8d4dd5a350e6fc5b28f8f0bc9033`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Status:** SOURCE RECONCILIATION ONLY; NOT SEALED

## Work performed

- Inspected `lib/supabase.ts`: client creation has no explicit auth storage/persistence/storage-key override; exact default behavior is left to the installed SDK version and browser runtime.
- Inspected OwnerGate and `lib/bridge.ts`: magic-link sign-in, session/profile role read and an `ownerSignOut()` helper are present. Sign-out is not account deletion. Generic `dbDelete(table,id)` is a row-level content/admin helper with best-effort audit logging, not an Auth-user deletion workflow.
- Inspected `supabase/step527_mail.sql`, mail-lifeline and the B2F schema-only reconstruction. The mail log stores recipient addresses and send metadata; function writes test/instant/digest rows; no prune/delete is present in the inspected function.
- Identified a source ACL discrepancy: Step 527 documents RLS/no policies and service_role-only access, while the schema-only reconstruction emits broad table grants to anon/authenticated for mail_log (and several other tables). RLS is enabled in that reconstruction; broad grants alone do not prove row access. Deployed state is unverified; no change was made.
- Created `docs/b2g/B2G-9.3_SESSION457_AUTH_AND_MAIL_LOG_LIFECYCLE_RECONCILIATION_2026-12-10.md`.

## Evidence limits

No package lock version/browser session test, live Auth/DB/RLS/ACL query, provider log, retention job, secret or deployed state was inspected. No Node/TS/build/tests/Actions/browser/device/a11y/mailbox/export/delete test was run. Source-only review does not prove absence of other workflows.

## Safety

No tokens, live rows, secrets or mailbox content were accessed. No SQL/schema/RLS/Auth/Edge Function, production, deployment, data, mailbox, merge or PR-close operation occurred.

## Closure assessment

Auth sign-out exists but is not account deletion; Supabase auth storage defaults require SDK/runtime confirmation; mail_log recipient persistence and source schema are identified, but retention and deployed ACL/RLS remain unverified. B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-8.3 remains separately open; B2-F G-11 deferred; M5 not accepted; M6 closed.
