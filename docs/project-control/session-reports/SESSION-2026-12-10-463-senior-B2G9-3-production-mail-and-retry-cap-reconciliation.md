# Senior Session 463 — B2G-9.3 takeover, current-head validation and mail quota accounting audit

**Date:** 10 December 2026 (IST)
**Role:** Senior Project Controller
**Workstream:** M5 → B2 → B2G-9.3
**Repository:** eduapexia-hub/apexia
**Branch:** senior/b2g92-truthfulness-audit-2026-12-10
**PR:** #30 OPEN / DRAFT / UNMERGED
**Starting observed HEAD:** da1192cb1d9cf1cb5e2f4e7c531576423c4476bd
**Latest audited HEAD:** 7e21aa8f0d0a158e3362b6c34c8252f67544c8b5
**Disposition:** Current-head full CI passed; new cross-day retry accounting blocker identified. B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## 1. Relay recovery and operating rules

Read Library ApexjobmasterGPT.md v2.0, including senior bootstrap, project-control, session archive, security/approval and end-of-session procedures. Recovered Session 462 and current repository control centre. Repository is eduapexia-hub/apexia; PR #30 targets senior/b2g91-identity-cycle-route-reconciliation-2026-12-09. The branch advanced during this session from the initially observed da119... to 7e21...; latest PR metadata was re-fetched before recording the ending candidate.

Preserved scope: M5 → B2 → B2G-9.3; B2-F G-11 remains DEFERRED; B2G-8.3 remains separately OPEN / NOT SEALED; M5 is NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE. No junior task was appropriate for this security-sensitive senior review.

## 2. Exact-head CI reconciliation

- Earlier full CI run 48502085319 succeeded at 3d5a97846c29b759a33e50bef0651214552b766b: Node truthfulness guard 61 assertions; Deno lifecycle/fake-client/Supabase JS query-builder tests 19/19; npm ci; TypeScript; production build/static export (1,300 pages, 2/2 export); B2G-8.3 6/6, B2G-8.4 network 28/28 and admin 16/16, B2G-8.5 10/10, B2G-8.6 2/2.
- That successful candidate was not the current PR head. Compare from 3d5a978... to 7e21aa8... was 29 commits ahead / 0 behind and included application-source, tests and workflow changes; the earlier result was not transferred to the newer candidate.
- Exact current-head GitHub Actions run 48504464082 completed SUCCESS at 7e21aa8f0d0a158e3362b6c34c8252f67544c8b5. Both mail-lifecycle and web-regression jobs passed. The mail job completed repository truthfulness guard, npm ci, Deno setup, Edge Function type-check and mail lifecycle test command. The web job completed TypeScript, production build/repository assertions and all B2G-8.3–8.6 regression steps.
- Intermediate run 48504230021 was superseded/cancelled; it is not a failure of the final candidate. No manual workflow dispatch or rerun was initiated; the final run was triggered by the existing PR workflow.

## 3. Source review — mail-lifeline

Reviewed current-head supabase/functions/mail-lifeline/index.ts, lifecycle.ts, mail-log.ts, lifecycle.test.ts, mail-log.test.ts and mail-log.supabase.test.ts.

Positive source findings:
- New claims explicitly insert pending; finalization is conditional on the row still being pending.
- Only exact failed rows are eligible for retry, using a conditional ref_key + status=failed update.
- sent, pending and unknown duplicates are suppressed; ambiguous provider outcomes are quarantined as unknown.
- Supabase JS query-builder tests exercise HTTP method, endpoint, filters, payload and count query using mocked fetch. They are adapter-shape evidence, not a live database/RLS test.
- The latest source refreshes the local reserved-slot count after a skipped claim, reducing stale per-invocation accounting after duplicate claims.

### New blocker F9.3-009 — cross-day failed-retry quota undercount

Current countReservedMailSlots filters sent/pending/unknown rows by created_at within the current UTC day. A failed-row retry changes only status from failed to pending; it preserves the row's original created_at. The production mail_log catalog currently exposes only created_at, not attempted_at or sent_at. Therefore, if a failed row created on a previous day is retried and sent today, the current invocation increments its local dailySent variable, but later invocations on the same day still exclude that row because created_at remains on the previous day. This is a deterministic undercount, separate from the already-known concurrent-invocation race.

Do not repurpose created_at as the last attempt timestamp; it is the original record creation time. The durable correction requires a separately recorded attempt/reservation timestamp or append-only attempt ledger, plus a transactionally atomic daily reservation mechanism. Add a regression case for a previous-day failed row retried today and verify the next independent invocation sees the reservation. No schema or RPC change was made.

Other remaining source/runtime risks: the global cap is not atomic across concurrent invocations; a process crash or failed finalization can leave pending rows indefinitely; provider-accepted/finalization-failed reconciliation is absent; historical rows created by the old deployed implementation may already be marked sent before provider acceptance.

## 4. Read-only production Supabase inspection

Connected project: apexia Project, ref grpljrehqhauydoxvgwx, ACTIVE_HEALTHY, PostgreSQL 17.11.0. No recipient rows, message contents, secrets or provider credentials were queried.

Current catalog evidence:
- public.mail_log: RLS enabled; zero policies; unique mail_log_ref_key_key on ref_key; kind check constraint only; status NOT NULL with default sent and no status check constraint.
- Columns returned: id, kind, to_email, subject, ref_key, status, created_at. No attempt timestamp or sent timestamp exists.
- anon and authenticated each have all seven listed table privileges (INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER). With RLS enabled and no policies, this is not evidence of direct row access; the grants are still broader than required. service_role has sender table privileges.
- public.mail_sent_today() is SECURITY DEFINER with search_path public; has_function_privilege confirms EXECUTE for anon, authenticated and service_role. Supabase security advisor also flags the anon-callable SECURITY DEFINER function.
- Production migration listing returned an empty array. The separate apexia-b2f-validation project is INACTIVE. The B2F staging security migration remains validation-only and is not a production baseline.
- Deployed mail-lifeline remains ACTIVE version 4 with old pre-send insert/default-sent/failure-not-transition behavior. Corrected branch source is not deployed.

No production SQL, grants, policies, schema, function, data, secret, deployment, mail send or deletion action occurred.

## 5. Control and acceptance disposition

- F9.3-008 source lifecycle correction and focused automated tests remain useful source-level progress; deployed database and function behavior remain open.
- F9.3-009 cross-day retry quota undercount is newly recorded as a P1 blocker; global atomic reservation remains independently open.
- Production ACL/RLS/RPC hardening requires migration-history reconciliation and a project-specific reviewed migration. Do not copy or apply the B2F staging-only migration.
- Retention, provider-log propagation, stale-pending handling, data-rights intake/fulfilment, complete export/delete, mailbox test, browser/device/accessibility and deployed provider tests remain open or unverified.
- The production mail-hardening plan remains a proposal only, not approval or deployment authority.

## 6. Changes and safety

This session made no application-source change. It updates the project-control report, archive index, evidence, blocker, acceptance and work-register records, and adds the cross-day accounting finding to the existing production mail-hardening proposal. No production/database/security/deployment/merge/PR-close mutation occurred.

## 7. Exact next actions for the next senior

1. Preserve exact current-head CI run 48504464082 as full automated PASS; do not rerun unnecessarily.
2. Design and test an attempt-timestamp/attempt-ledger contract for retries, including a prior-day failed row retried today and a second invocation on the same day.
3. Design a service_role-only transactionally atomic quota reservation keyed to the provider-aligned day bucket and ref_key. Resolve the provider quota reset timezone and definitive-failure reservation-release policy before schema/RPC work.
4. Reconcile the empty production migration history against the live catalog before preparing any production migration. Keep the inactive validation project and do not activate/create paid resources without separate owner approval.
5. Define stale-pending and provider-message reconciliation, historical legacy sent-row disposition, mail_log/provider retention, data-rights fulfilment and complete export/delete evidence.
6. Keep production deployment, DB/schema/RLS/grant/RPC changes, mail sending and destructive data actions blocked pending the specific approvals and isolated validation required by ApexjobmasterGPT.md.

**Ending audited HEAD:** 7e21aa8f0d0a158e3362b6c34c8252f67544c8b5 (documentation commit follows).
**Overall:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Session 463 addendum — production migration-history reconciliation

Further read-only reconciliation after the main audit confirmed:

- The production database has no supabase_migrations schema and no supabase_migrations.schema_migrations table; to_regclass returned NULL and Supabase list_migrations returned an empty array.
- The current repository tree contains 13 SQL files under supabase/migrations.
- The 2026-11-28 B2F schema-only reconstruction explicitly says it is a current schema snapshot, NOT a reconstructed historical migration chain. Its mail_log definition uses status default 'sent', RLS is enabled, and it grants all table privileges to anon/authenticated/service_role. Matching the live catalog does not prove it was applied.
- The 2026-11-28 B2F security remediation explicitly says isolated validation only and NOT approved for production. It revokes anon/auth mail_log grants, creates an owner-only policy and changes mail_sent_today to SECURITY INVOKER/revokes anon execute. It must not be replayed against production.

**New P1 F9.3-010:** no authoritative production migration ledger exists to establish which repository SQL files were applied. The next safe step is to build a live schema/ACL/function baseline and reconcile each migration's target and intent before any production DDL. No migration or production change occurred.

## Session 463 addendum — mail_log table-level ACL verification

A further read-only has_table_privilege query returned true for anon and authenticated on all seven privileges for public.mail_log: SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES and TRIGGER. The table has RLS enabled and no policies. PostgreSQL documentation explains that TRUNCATE and REFERENCES are not subject to RLS, even when normal row access is default-denied. Sources: https://www.postgresql.org/docs/16/ddl-rowsecurity.html and https://www.postgresql.org/docs/16/ddl-priv.html.

No direct PostgREST/HTTP TRUNCATE path was demonstrated, so this is recorded as excessive table-level ACL exposure, not a confirmed remote exploit. Add P1 F9.3-011; remove anon/auth privileges in a reviewed migration and verify effective ACLs in isolated validation. Production change remains blocked by the absent migration registry (F9.3-010). No grant/policy/schema change was made.
