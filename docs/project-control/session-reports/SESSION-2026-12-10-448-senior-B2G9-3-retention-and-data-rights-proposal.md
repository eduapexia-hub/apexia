# Senior Session 448 — B2G-9.3 push retention and data-rights proposal

**Date:** 2026-12-10  
**Role:** Sole Senior / project controller  
**Status:** DESIGN COMPLETE — OWNER DECISIONS REQUIRED; B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED  
**Starting branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Starting HEAD:** `58b061bf34a73c2030801bb02c755a6bf44b24a9`  
**PR #30:** OPEN / DRAFT / UNMERGED; base `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`

## 1. Instruction and continuity recovered

Read Library `ApexJobMasterGPT.md` v2.0, current project-control records, Session 447 report, Session 445 account-data inventory and the current PR #30 state. The senior operating loop requires live repository reconciliation, evidence-led implementation, separate dated reports, updated project-control centre and archive index. The canonical repository is private `eduapexia-hub/apexia`.

Preserved constraints:
- B2G-F G-11 remains DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- B2G-8 is a separate stream; PR #29 remains separate, B2G-8.3 is not sealed, and 8.4–8.6 remain owner-sealed with qualifications.
- Do not reopen previously sealed sub-milestones absent a concrete defect and required approval.
- No invented retention period, contact address, response SLA, privacy/legal conclusion, or production fact.
- No database/schema/RLS/auth/Edge Function/production/destructive operation without separate explicit authorization.

## 2. Live repository reconciliation

Fetched PR #30 metadata: branch `senior/b2g92-truthfulness-audit-2026-12-10`, head `58b061bf34a73c2030801bb02c755a6bf44b24a9`, base `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, OPEN / DRAFT / UNMERGED.

Exact-head PR workflow query returned **0 runs**; combined commit status query returned **0 statuses**. No workflow was dispatched. These are empty result sets, not successful checks.

Repository metadata confirms private repo and connected admin/push permission. No checkout/runtime execution was available in this session.

## 3. Source investigation

Re-fetched exact source files:
- `supabase/step531_push.sql`, blob `d662c791112d56485e5d2f3f09debd702c93dd6a`
- `supabase/functions/push-lifeline/index.ts`, blob `f993a97c81a1eae2534744da4b26915f03d1dc5d`
- `components/PushSetup.tsx`, blob `156f3a7299ea11ab9b41df9c9da49143831f5c21`
- `app/contact/page.tsx`, blob `194a7e6b457b5ea54538743490db8c2284cbc6ed`
- `app/privacy/page.tsx`, blob `86e9da8d4296a97354b81a1d984de9643e2221cc`
- `scripts/assert-b2g92-truthfulness.mjs`, blob `ecee1592eca9062c6e7700595f16aba6191ee3e2`
- `package.json`, blob `e8ef1a879cced3340cc4f6c181d51e150ede008b`

Findings:
1. The inspected push registry schema stores endpoint, subscription JSON/keys, targets and timestamps; no authenticated-user ownership column appears in that migration.
2. The inspected Edge Function supports subscribe, heartbeat and endpoint+key-matched idempotent unsubscribe. Push delivery modes return 503 `push_delivery_disabled`.
3. The inspected migration defines `push_log` without a retention rule. The rate-limit RPC backing-state lifecycle was not fully inventoried.
4. No automatic age-pruning path was found in the inspected push migration/function. This is not proof that no deployed/provider-side retention exists.
5. Session 447 PushSetup supports current-browser remove/re-register only; it does not prove account-wide or stale-row cleanup.
6. Contact page says the Help/Contact form is arriving with student account sync and official email will be published at launch. It does not evidence a currently monitored privacy/data-rights channel.
7. The current privacy policy correctly discloses the absence of a verified monitored channel and complete export/deletion controls.

No live database query, deployed function/config inspection, provider inspection, or complete repository-wide writer/deleter inventory was performed.

## 4. Work completed

Created:
- `docs/b2g/B2G-9.3_PUSH_RETENTION_AND_DATA_RIGHTS_WORKFLOW_PROPOSAL_SESSION448_2026-12-10.md`

The proposal:
- Recommends no automatic pruning or guessed expiry period as an interim posture while retaining current-browser unsubscribe, subject to owner decision.
- Defines alternative retention decision paths and required evidence before implementation.
- Defines operational prerequisites for a real monitored data-rights destination: destination, operator/backup, response targets, identity verification, restricted case tracking, secure fulfilment, audit and escalation.
- Defines a data inventory that distinguishes server, auth, profile, push, storage/provider/log/backup and browser-local data.
- Explicitly blocks account-wide deletion until unlinked push rows and all other data stores can be reliably scoped.
- Requests owner decisions without fabricating contact details or response commitments.

Updated project-control records:
- `CURRENT_STATE.md`
- `BLOCKERS.md`
- `ACCEPTANCE_GATES.md`
- `MASTER_ROADMAP.md`
- `WORK_REGISTER.csv` (new work item `B2G9-3-RETENTION-DATA-RIGHTS-448`)
- `EVIDENCE_INDEX.md`
- `SESSION_LOG.md`
- `README.md`

Proposal commit: `b92ee1f6b34579c1e1eb7a4eef4a4749e129b214`  
Control-record commits:
- CURRENT_STATE: `1d0b4fa676569a95bc79ca4106595ec702ff6411`
- BLOCKERS: `ddd1c9467e37d46f79638a3e53425490f913b2f5`
- ACCEPTANCE_GATES: `8772a9dac2186830a26ad2c8a32ae869850b616a`
- MASTER_ROADMAP: `cecab87c73f696a3930e85b8e1beb09e51640aca`
- EVIDENCE_INDEX: `17c25a29de7dfa323a74303a1d775e9dbcf08f74`
- SESSION_LOG: `944aee488341f8b613a412eab629fafd4657f65c`
- README: `f3f48a6ced6ca3161c9d9a6c9626f43cae7d0aa8`
- WORK_REGISTER: `f593462a9357c4c0a597e7fb6ca348ce30064681`

## 5. Validation and limitations

- Source inspection only; no application code changed.
- No repository Node guard execution, TypeScript, lint, build, test suite, browser/device, responsive/accessibility, live push, live DB/RLS/function, provider or production validation.
- No Actions dispatch; exact-head PR run/status queries were empty.
- No SQL, schema, auth, RLS, Edge Function, secrets, database, production, deployment, billing, merge, PR close, or data deletion.
- No independent review was performed.

## 6. Current disposition

- F9.3-001: prospective IP-derived location source path removed in Session 446; historical data and deployed behavior remain unverified.
- F9.3-002: Admin PIN copy corrected in Session 447; plaintext localStorage remains a convenience-only UI lock; deployed authorization remains unverified.
- F9.3-003: current-browser removal UX source implemented in Session 447; retention, account linkage, account-wide cleanup and stale-row lifecycle remain OPEN.
- F9.3-004: privacy-policy copy corrected in Session 447; operational monitored data-rights channel and verified export/deletion remain OPEN.
- F9.3-005: disabled-delivery copy corrected; runtime/registered guard execution remains open.
- F9.3-006/007: manual responsive/accessibility and deployed security/runtime validation NOT RUN / UNVERIFIED.

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** No sub-milestone seal is requested in this report.

## 7. Next session handover

1. Obtain owner decision on the recommended interim no-auto-pruning posture.
2. Obtain the actual monitored data-rights destination and accountable operator/backup, or leave policy disclosure unchanged.
3. Continue read-only source inventory of all push registry, push-log and rate-limit state writers/deleters; verify full schema/RPC definitions from repository.
4. Complete the full server/provider/storage/log/backup/local-device data map.
5. Only after owner decisions and scope verification, prepare a separately bounded implementation proposal. Any production deletion, schema/RLS/auth change or account-wide deletion requires separate explicit authorization.
6. Execute registered Node guard, TypeScript/build/regressions and manual responsive/accessibility/device checks only in a permitted no-cost runner; do not interpret empty Actions results as a pass.

**End state:** proposal and project-control records committed to the PR #30 branch; no application/runtime/production change. Re-fetch PR #30 for the final branch tip before the next session.
