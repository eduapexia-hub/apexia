# Senior Session 467 — B2G-9.3 scheduled-alert runtime disclosure correction

Date: 10 December 2026

## Takeover and exact repository state

Re-read the Library ApexjobmasterGPT.md v3.0 and Session 466 handover. PR #30 was OPEN/DRAFT/UNMERGED at d79ce579bff0ead40410d89149adca146bc1c472. PR #31 was OPEN/DRAFT/UNMERGED at b4f50c6ab5716a1365645298347e6cc46e63145b, stacked on PR #30. PR #32 was created OPEN/DRAFT/UNMERGED on senior/b2g93-alert-runtime-truthfulness-2026-12-10, based on the exact PR #31 head. The stack remains #30 → #31 → #32.

The operating manual requires owner acceptance for seals and prohibits self-merging or self-sealing. No predecessor seal, deferral or milestone state was changed.

## F9.3-005 source disclosure correction

Session 466 established active production mail-lifeline v4 and push-lifeline v3, with four active scheduled jobs. Twelve matched retained instant-mail and twelve push-news response records reported HTTP 200 and sent=0. The narrow profile snapshot had one profile without alert email and zero push subscriptions. These samples do not prove delivery is disabled or that no historical message was sent.

The application still described email/push delivery as disabled or not active and implied that browser subscriptions could be removed at any time. This wording did not match the scheduled runtime or deployed push v3 unsubscribe limitation.

Source commit 9c8095050d27d6d96f625aefaa037a3a4751ca0c corrected seven paths on PR #32: PushSetup; privacy policy; onboarding wizard; login; dashboard; onboarding metadata; and the source truthfulness guard. The new wording acknowledges scheduled processing but does not guarantee individual delivery. It removes the Never miss and unconditional browser-removal promises, and says browser removal remains pending unless the server confirms it.

Initial Actions run 48543867615 failed in the Node repository truthfulness guard because one assertion expected the exact phrase scheduled push processing exists while the UI says Apexia has scheduled push processing. The separate web-regression job passed, including TypeScript, production build and B2G-8.3–8.6 regressions. The guard was corrected in commit bd91d8cd0f67e124cd6df85adc3cd7166b7e74e5. Follow-up run 48544455783 was IN_PROGRESS at the time of this report; no CI pass is claimed yet.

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
| F9.3-003 | PR #32 corrects the removal promise. Deployed push v3 still lacks unsubscribe; branch source depends on a production-missing rate-limit RPC/table. OPEN. |
| F9.3-004 | Inbox monitoring was previously owner-confirmed; mailbox test, case controls, identity verification, escalation/response target and end-to-end fulfilment remain open. |
| F9.3-005 | UI correction in PR #32; follow-up run 48544455783 was in progress. Scheduled runtime exists; per-user delivery remains unverified and not guaranteed. |
| F9.3-006 | Real mobile/browser, keyboard, screen-reader, contrast, 200% zoom, no-JS and Android-device acceptance remains unrun. |
| F9.3-007 | Role/RLS/source/catalog review partial. API-schema reachability and hostile-path review open; no exploit demonstrated. |
| F9.3-008 | Deployed mail v4 remains stale compared with branch pending/sent/failed lifecycle source. Provider/deployed tests open. |
| F9.3-009 | Cross-day retry undercount confirmed because retries preserve prior-day created_at; global cap remains non-atomic. Attempt ledger and atomic reservation tests open. |
| F9.3-010 | Production migration listing empty; authoritative live baseline required before DDL. |
| F9.3-011 | Broad grants and SECURITY DEFINER/API review remain open; role grants alone do not prove public HTTP reachability. |

## Current milestone state and next steps

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. PR #32 is a draft source correction only. B2G-9.4 has not started. B2G-8.3 remains separately OPEN; B2G-8.6 retains its qualified owner seal under D-B2G-030; D-B2G-031/034/035 seals are preserved; B2-F G-11 remains DEFERRED; M5 is NOT ACCEPTED; M6 is CLOSED / NOT ELIGIBLE.

Next: obtain the follow-up Actions result; address push v3 unsubscribe/rate-limit through reviewed source/migration sequencing and specific production approval; design/test mail attempt accounting and atomic daily reservation; reconstruct authoritative migration baseline and finish ACL/SECURITY DEFINER/API review; perform real responsive/accessibility, owner-path and data-rights checks; obtain independent review; then request explicit owner acceptance. Start 9.4 only after 9.3 is accepted.

No paid resources, secrets access, production writes, mail/push sends, deployments, data deletion, billing changes, merges, PR closes, force pushes or branch rewrites were performed.