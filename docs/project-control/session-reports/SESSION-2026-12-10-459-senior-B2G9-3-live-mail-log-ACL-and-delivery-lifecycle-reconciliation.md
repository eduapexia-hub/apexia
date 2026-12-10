# Senior Session 459 — B2G-9.3 live mail-log ACL and delivery-lifecycle reconciliation

**Date:** 10 December 2026 (IST)  
**Role:** Sole Senior / project controller  
**Workstream:** M5 → B2 → B2G-9.3  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Starting HEAD:** `d36968f3d5b011ec3d8563aa81b259a52dbc6279`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Status:** IN PROGRESS / NOT ACCEPTED / NOT SEALED

## Owner instruction and recovered context

Continue B2G-9.3 toward evidence-based closure under Library `ApexJobMasterGPT.md` v2.0. Preserve B2-F G-11 as DEFERRED, keep B2G-8.3 separately open, and do not seal M5 or start M6. Reviewed the master prompt, current PR metadata, project-control state, archive index, Sessions 455–458 and the lifecycle addenda.

The live PR head at bootstrap was `d36968f3d5b011ec3d8563aa81b259a52dbc6279`. PR #30 remains OPEN / DRAFT / UNMERGED. Exact-head pull_request workflow runs and combined statuses returned zero records; no workflow was dispatched.

## Work performed

### 1. Reconciled prior lifecycle work

Confirmed the durable record of Sessions 456–458:
- Additional browser-local activity and admin/site preference stores were identified.
- Admin Students CSV was correctly treated as a privileged subset export, not a complete account export.
- Supabase sign-out was distinguished from account deletion.
- `mail_log` recipient storage, missing source retention path and the source-artifact ACL discrepancy were recorded.
- Historical `signup_city` / `signup_region` were removed from the Admin Students read/search/display/CSV source path; historical DB values remain untouched and unverified.

### 2. Read-only live Supabase catalog and ACL inspection

Identified the connected `apexia Project` as ACTIVE_HEALTHY, PostgreSQL 17.11. Used catalog/table metadata and SELECT-only inspection; no personal rows were selected.

Findings:
- `public.mail_log` exists with RLS enabled.
- `pg_policies` returned no policies for `public.mail_log`.
- `has_table_privilege` returned true for SELECT/INSERT/UPDATE/DELETE for `anon` and `authenticated`, as well as `service_role`.
- This is a broad-grant / least-privilege concern, but with RLS enabled and no policies it does **not** by itself prove anon/authenticated row access through normal RLS-enforced requests. No direct recipient-data exposure is claimed.
- `mail_sent_today()` is SECURITY DEFINER, owned by `postgres`, executable by PUBLIC/anon/authenticated/service_role. Its inspected role is aggregate counting of sent rows, not returning recipient addresses.
- Supabase migration-list operation returned an empty list; that is an unavailable migration-history result, not proof that no migrations ran.

### 3. Inspected deployed mail-lifeline function

Live Edge Function `mail-lifeline` is ACTIVE v4, `verify_jwt=false`, with a custom `x-apexia-key` request gate. No secret value was read and no invocation was made.

Confirmed source defect:
- Instant/digest flows insert `mail_log` before attempting provider delivery.
- The table default status is `sent`.
- A provider failure is not followed by a status update in the inspected code.
- The pre-inserted unique `ref_key` can prevent a retry, and the aggregate daily count can count the row as sent.
- Test mode writes only after successful provider delivery.

This is a deployed-source observation, not a live delivery test. It is recorded as new finding F9.3-008, with separate retention, state-correction, retry-test and provider-verification sub-gates.

## Durable artifacts

- Added `docs/b2g/B2G-9.3_SESSION459_LIVE_MAIL_LOG_ACL_AND_DELIVERY_RECONCILIATION_2026-12-10.md`.
- Added this session report.
- Updated project-control README, CURRENT_STATE, BLOCKERS, EVIDENCE_INDEX, ACCEPTANCE_GATES, SESSION_LOG and session-report index.

## Validation and limits

- Live catalog/policy/ACL inspection: PASS for the bounded read-only statements executed.
- Live deployed function metadata/source retrieval: PASS; no invocation.
- Repository source review: PASS for the inspected paths.
- Exact PR-head Actions runs: 0 returned; combined statuses: 0 returned.
- Repository Node guard, TypeScript, build, regressions, browser/device/a11y, mail delivery, mailbox, provider retention and end-to-end export/delete: NOT RUN.
- No live personal rows, recipient addresses, Auth users, secrets, storage bytes or provider logs read.
- No DB/schema/RLS/ACL/Edge Function/data/secret/production/deployment/mailbox/billing/merge/PR-close mutation.

## Current verdict

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. F9.3-008 is newly recorded as an open lifecycle and mail-send-state issue. Existing retention, push lifecycle, operational request intake, full data map, complete export/delete, runtime/build/CI and browser/device/a11y gates remain open.

PR #30 remains OPEN / DRAFT / UNMERGED. B2G-8.3 remains separately OPEN. B2-F G-11 remains DEFERRED. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.

## Precise next action

Prepare a narrow PR-branch-only correction for mail-lifeline status/dedup semantics, with tests for success, provider failure, retry, duplicate suppression and daily-cap accounting. Keep production untouched. In parallel, retain the no-auto-prune posture until the owner approves a purpose, retention period, deletion scope and fulfilment procedure. Do not seal until all mandatory gates and owner acceptance are evidenced.


## Session 459 clarification — staging-only migration boundary

A further exact-source check of `supabase/migrations/20261128184501_b2f_staging_security_remediation_20261128.sql` is important: its header explicitly says it is an isolated B2-F validation-project candidate and **not approved for production**. It revokes broad mail_log grants, creates an owner-only SELECT policy, and changes `mail_sent_today()` to SECURITY INVOKER with authorization checks. These are validation-project design choices, not an authorized production baseline. Therefore the live production metadata must not be described as a migration failure or assumed drift from a production-approved migration. The migration-list connector returned no records, so deployment history is not established.

The live production project remains as observed: mail_log RLS enabled/no policies; broad role table grants; mail_sent_today SECURITY DEFINER with `search_path=public` and public EXECUTE. Because RLS has no policies, the grants alone do not establish anon/authenticated row access. The RPC's aggregate count is publicly executable in the inspected ACL; this is a limited aggregate disclosure/abuse-surface consideration, not recipient-row exposure. Any production hardening requires its own security review, exact scope and explicit approval; do not apply the staging migration.



## Fetched-source meta-check and publication record

A separate V8 meta-check evaluated eight exact-branch source conditions: instant and digest pre-send ordering; absence of failed-status updates; Step 527 default status and RLS; staging-only migration production exclusion; owner-only staging policy; and SECURITY INVOKER staging RPC. **8/8 PASS.** This is a source meta-check only, not execution of the repository Node guard, Deno tests, TypeScript, build, Actions or live email delivery.

Documentation publication commits (same PR branch):
- Session 459 addendum initial: `c6802e78d95df67e5ebd9ccd64fbfb4c96005985`; clarification: `a9baa71f4c27bba44becdeb515f5515931199a15`.
- Session 459 report initial: `624768d475d2b6662b0c5af47238251cd1aa2371`; clarification: `c02bd197ddb0b394f32127d2835cc962500e858b`.
- Report index: `719df9d5db1c40b0162a7400a8d4b3181f777fcd`.
- Current state: `439bd15c9c9fdc341670c75044a9bc680f103de2`; staging-boundary clarification: `67f72ebe3645e20cc50949b256e35850a7aeb17f`.
- Blockers: `29f2486aeff06fd9dc16c291022773692213bf5b`; clarification: `2ad8f1387a1025694c837e8d167c7c7ea5320007`.
- Evidence index: `4338038d3c1de829b13510cf6b722ad841ece8fe`; clarification: `a998b671053674ef4f87fcd3f4e81fc9165d7b80`.
- Acceptance gates: `d44de2429806fd0b767c32ce0966cc921d0b591d`; clarification: `a8a6f5b8cbe15eef1997df9e480cbf8f89dcf604`.
- Session log: `3f30efba6e1a99a82890b1fa9d45aa2a789670e4`; clarification: `8bebc0c6dd3c03f76ef1ca83bf0ed2921c8e6f6b`.
- Project README: `3208d42a062720e22a606bd3924d9bf829620870`; clarification: `f343133e46109a06a8d66bb8a79262be0e09f81f`.
- Work register F9.3-008 row: `374ebf83dfe3b7e888c5f969c0859f492f23df9a`; staging-boundary qualification: `517f26b8794d4ff4b66c6873cf7e00331b8a1b67`.

The last verified PR head before this report-finalization update was `517f26b8794d4ff4b66c6873cf7e00331b8a1b67`. This report update is the final session publication commit; re-fetch PR metadata after it to establish the resulting exact head. No application/runtime or production mutation occurred.
