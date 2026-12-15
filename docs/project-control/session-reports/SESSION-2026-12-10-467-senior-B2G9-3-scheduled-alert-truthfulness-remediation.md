# Senior Session 467 — B2G-9.3 scheduled-alert runtime disclosure correction

Date: 10 December 2026

## Takeover and exact repository state

Re-read the Library ApexjobmasterGPT.md v3.0 and Session 466 handover. PR #30 was OPEN/DRAFT/UNMERGED at d79ce579bff0ead40410d89149adca146bc1c472. PR #31 was OPEN/DRAFT/UNMERGED at b4f50c6ab5716a1365645298347e6cc46e63145b, stacked on PR #30. PR #32 was created OPEN/DRAFT/UNMERGED on senior/b2g93-alert-runtime-truthfulness-2026-12-10, based on the exact PR #31 head. The stack remains #30 → #31 → #32.

The operating manual requires owner acceptance for seals and prohibits self-merging or self-sealing. No predecessor seal, deferral or milestone state was changed.

## F9.3-005 source disclosure correction

Session 466 established active production mail-lifeline v4 and push-lifeline v3, with four active scheduled jobs. Twelve matched retained instant-mail and twelve push-news response records reported HTTP 200 and sent=0. The narrow profile snapshot had one profile without alert email and zero push subscriptions. These samples do not prove delivery is disabled or that no historical message was sent.

The application still described email/push delivery as disabled or not active and implied that browser subscriptions could be removed at any time. This wording did not match the scheduled runtime or deployed push v3 unsubscribe limitation.

Source commit 9c8095050d27d6d96f625aefaa037a3a4751ca0c corrected seven paths on PR #32: PushSetup; privacy policy; onboarding wizard; login; dashboard; onboarding metadata; and the source truthfulness guard. The new wording acknowledges scheduled processing but does not guarantee individual delivery. It removes the Never miss and unconditional browser-removal promises, and says browser removal remains pending unless the server confirms it.

Initial Actions run 48543867615 failed on an over-specific guard phrase; web-regression passed. The guard was corrected. Run 48544455783 passed both jobs on SHA bd91d8cd0f67e124cd6df85adc3cd7166b7e74e5. A later mail quota source candidate passed both jobs in 48546542253 on SHA 0f8832bb46f53ff9a51d258b9b1a6e2d5bb68e13. Final expanded exact PR-head run [48547797519](https://github.com/eduapexia-hub/apexia/actions/runs/48547797519) passed both jobs/all steps on 2032052718d0a5e3503beadf8e74b1b731bf36d0, including the Node guard, mail Deno tests, mail/push Edge Function type-checks, push Deno validation, TS, build and 8.3–8.6 regression.

CI does not execute SQL, prove real PostgreSQL concurrency, deployed services, provider delivery or manual acceptance.

The seven-path source diff was statically reviewed against PR #31 exact base. Thirteen targeted source-copy invariants passed in review. This is not a substitute for the Node guard, full CI, deployed runtime or manual acceptance.

## Refreshed read-only Supabase evidence

Production project grpljrehqhauydoxvgwx is ACTIVE_HEALTHY. mail-lifeline remains ACTIVE v4 with digest ffb778e4dd6eb587d5f1d00d1d32a444d460ed49244d5a7bafe4d7d92b094669; push-lifeline remains ACTIVE v3 with digest bec4218d315565d24a2be9a1af9f75249356a3ba949e9e7b27d50665df827a0c. Supabase migration listing remains empty.

The security advisor reports eight SECURITY DEFINER views in jobs, seven SECURITY DEFINER functions executable by anon and seven by authenticated, and 20 RLS-enabled tables without policies. It also reports mutable search paths, pg_net in public and leaked-password protection disabled. A read-only role query confirms anon/auth schema USAGE on jobs and SELECT on all eight jobs views. The queried pgrst.db_schemas setting returned NULL, so exposed-schema reachability is unverified. No anonymous HTTP exploit or data disclosure was demonstrated.

No user/recipient rows or secrets were read. No production database/schema/migration/RPC/grant/policy/RLS/Auth write, function deployment, Cron change, provider access, mail/push send or deletion occurred.

## 9.3 finding disposition

| Finding | Session 467 disposition |
|---|---|
| F9.3-001 | Prior source remediation and historical-scope qualification preserved; no external-log, backup or historical deletion claimed. |
| F9.3-002 | Source/catalog review remains; real positive/negative owner-route and privileged-write tests remain open. |
| F9.3-003 | PR #32 includes endpoint/key-matched unsubscribe source plus hashed-bucket rate-limit migration candidate; push type-check/Deno validation pass CI. Production v3 still lacks unsubscribe and the new RPC/table; candidate SQL unapplied/not CLI or clean-DB validated. Push delivery remains disabled; retention/account-link/cleanup require owner decision. OPEN. |
| F9.3-004 | Inbox monitoring was previously owner-confirmed; mailbox test, case controls, identity verification, escalation/response target and end-to-end fulfilment remain open. |
| F9.3-005 | UI correction in PR #32; final exact-head Actions 48547797519 passed both jobs on 2032052718d0a5e3503beadf8e74b1b731bf36d0. Scheduled runtime exists; individual delivery remains unverified/not guaranteed. |
| F9.3-006 | Real mobile/browser, keyboard, screen-reader, contrast, 200% zoom, no-JS and Android-device acceptance remains unrun. |
| F9.3-007 | Role/RLS/source/catalog review partial. API-schema reachability and hostile-path review open; no exploit demonstrated. |
| F9.3-008 | Deployed mail v4 remains stale compared with branch pending/sent/failed lifecycle source. Provider/deployed tests open. |
| F9.3-009 | PR #32 preserves created_at and adds last_attempt_at plus advisory-locked UTC daily reservation RPC and mocked RPC contract tests; exact-head CI passes. Production lacks new column/RPC; SQL hand-authored/not clean-Postgres or concurrency tested. Baseline/CLI/approved rollout open. |
| F9.3-010 | Production migration listing empty; mail/push candidate RPCs and column/table absent. Reconstruct authoritative baseline before DDL; candidate files not CLI/clean-DB validated. |
| F9.3-011 | PR #32 proposes targeted revocations on mail_log, push_subscriptions, push_log and client execution on mail_sent_today(); unapplied. Broad jobs SECURITY DEFINER/API reachability and full least-privilege review remain open; no HTTP exploit demonstrated. |

## Current milestone state and next steps

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. PR #32 is a draft source correction only. B2G-9.4 has not started. B2G-8.3 remains separately OPEN; B2G-8.6 retains its qualified owner seal under D-B2G-030; D-B2G-031/034/035 seals are preserved; B2-F G-11 remains DEFERRED; M5 is NOT ACCEPTED; M6 is CLOSED / NOT ELIGIBLE.

Next: obtain the follow-up Actions result; address push v3 unsubscribe/rate-limit through reviewed source/migration sequencing and specific production approval; design/test mail attempt accounting and atomic daily reservation; reconstruct authoritative migration baseline and finish ACL/SECURITY DEFINER/API review; perform real responsive/accessibility, owner-path and data-rights checks; obtain independent review; then request explicit owner acceptance. Start 9.4 only after 9.3 is accepted.

No paid resources, secrets access, production writes, mail/push sends, deployments, data deletion, billing changes, merges, PR closes, force pushes or branch rewrites were performed.

## Session 467 technical remediation addendum — exact-head source status

### F9.3-009 mail retry and atomic reservation candidate

PR #32 preserves `mail_log.created_at` and introduces `last_attempt_at` for daily attempt accounting. Mail sender now claims a pending log row, calls service-role-only `reserve_mail_daily_slot(uuid,integer)` before provider send, and fails closed without sending when reservation is unavailable. The candidate SQL uses a UTC-day advisory transaction lock, rechecks UTC date after lock acquisition, counts pending/sent/unknown attempts and creates a partial index. Deno mock-client tests cover reserved/capped/malformed responses and `last_attempt_at` query bounds. They do not prove real PostgreSQL locking/concurrency. Production has no column or RPC.

### F9.3-003 push unsubscribe/rate-limit candidate

Branch push-lifeline supports endpoint/key-matched unsubscribe. PR #32 adds a separate candidate migration for hashed rate-limit buckets, atomic upsert counters, service-role-only RPC execution, safe SECURITY DEFINER search_path and 24-hour expiry of throttle buckets. It removes browser-role grants from server-owned `push_subscriptions` and `push_log`. The 24-hour TTL applies only to hashed throttle buckets, not subscription or push-log retention. Production lacks the table/RPC. News/reengage/test delivery modes remain disabled (503); no push delivery is claimed.

### F9.3-011 targeted least-privilege candidate

Read-only metadata shows RLS/no policies on mail_log, push_subscriptions and push_log, broad anon/auth table grants and client execution on `mail_sent_today()`. Candidate migrations revoke unnecessary client/PUBLIC table privileges and client execution on the helper while retaining service-role use. This is not a full jobs-schema/API or least-privilege audit. No direct HTTP exploit was demonstrated.

### Migration creation and validation boundary

Both candidate SQL files were hand-authored directly via GitHub APIs because no local repository checkout or Supabase CLI was available. They have not been recreated through the normal Supabase CLI workflow, parsed/executed against clean PostgreSQL, migration-baseline reconciled, tested under real concurrent transactions or independently reviewed. Production migration listing is empty and production lacks the proposed mail/push schema/RPCs. Do not apply/deploy until the authoritative baseline is reconstructed, candidates are CLI-reviewed and clean-DB tested, independent review is complete and owner approves exact production action.

### Exact-head CI

[Actions 48547797519](https://github.com/eduapexia-hub/apexia/actions/runs/48547797519) passed both jobs/all steps on exact SHA `2032052718d0a5e3503beadf8e74b1b731bf36d0`: Node guard, mail Deno tests, mail/push Edge Function checks, push validation tests, TypeScript, production build and B2G-8.3/8.4/8.5/8.6 regression. CI does not execute SQL or prove deployed/provider/manual acceptance.

### Remaining acceptance state

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. F9.3-001 historic/external data scope; F9.3-002 real owner-route tests; F9.3-003 production migration/live unsubscribe and retention/account cleanup decision; F9.3-004 tested data-rights workflow; F9.3-006 real accessibility/device checks; F9.3-007 API/hostile-path review; F9.3-008 deployed mail v4/provider reconciliation; F9.3-009 clean-Postgres/concurrency and approved rollout; F9.3-010 authoritative migration baseline; F9.3-011 complete least-privilege/API review; independent review and explicit owner acceptance remain open. B2G-9.4 has not started.
