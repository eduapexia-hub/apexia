# Session 479 — owner-approved qualified 9.3 seal and B2G-9.4 start

**Date:** 12 December 2026  
**Work IDs:** B2G9-3-QUALIFIED-SEAL-479 / B2G9-4-INTEGRATED-REGRESSION-479  
**Branch:** senior/b2g93-alert-runtime-truthfulness-2026-12-10 · PR #32  
**Disposition:** B2G-9.3 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY. B2G-9.4 START AUTHORIZED / IN PROGRESS.

## 1. Why the work was looping

The technical work had stopped at a repeated environment/acceptance boundary, not because the project lacked user approval:

1. F9.3-010 is a real prerequisite for production database writes: the production migration list is empty, migration history is absent, and a complete read-only production schema-only baseline/provenance reconciliation has not been produced.
2. The current agent runtime lacks an authorised local checkout/Supabase CLI/pg_dump/psql/PostgreSQL tooling route for generating that baseline. Repeating catalogue inspections and re-stating this absence could not create the missing evidence.
3. The package's status language conflated development progression with production release readiness. It treated every pending deployed/manual/operational check as a reason to stop unrelated exact-SHA integration work.
4. Later sessions repeatedly reconfirmed the same frozen F9.3-001…011 matrix instead of asking for a bounded owner disposition of carry-forward qualifications. This caused unnecessary loop/re-audit cost. "Think harder" cannot supply a missing CLI environment, production export, provider operation or physical-device evidence.

The corrective process is to keep one frozen finding ledger and two distinct gates: development/test progression versus production/release readiness. A cross-package blocker must name the action it blocks. Do not reopen completed checks without a concrete source/configuration/test change.

## 2. Owner decision D-B2G-036

The owner explicitly stated that remaining owner-side/manual approvals are approved for progression and that outstanding manual checks can be handled in a final project audit, while directing the team to complete the remaining sub-milestones, proceed from 9.4 onward, finish M5 and then M6.

Accordingly:
- B2G-9.3 is OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY.
- B2G-9.4 exact-SHA integrated build/regression is START AUTHORIZED.
- Owner-path, browser/device, accessibility and data-rights operational checks are carried forward to final M5 audit/operational readiness. They remain NOT RUN / UNVERIFIED, not passes.
- Independent review remains assigned to 9.5. It is not claimed completed or waived.
- Production DB/API/security residuals remain release blockers. This is not a production-readiness/security certification.

D-B2G-036 is recorded in docs/project-control/DECISIONS.md.

## 3. Technical evidence reused — no restart

The following exact-candidate evidence is reused from Session 478, with no re-investigation:

- Source candidate 9e1039e11c04a2d5aa34d840398f995df5101828.
- Actions [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926): all four jobs SUCCESS — web regression; mail lifecycle (32/32); push validation (4/4); row-free Jobs API probe; disposable PostgreSQL 17 candidate-migration contract.
- Standalone API probe [48971269923](https://github.com/eduapexia-hub/apexia/actions/runs/48971269923): SUCCESS.
- PostgreSQL 17 exercised exact mail/push candidate SQL on a clean synthetic fixture, including selected ACL/RPC, UTC quota, throttle rollover and concurrent-cap contracts.

Limitation preserved: synthetic PostgreSQL is not the complete production schema, authoritative migration baseline or migration provenance. Production migration list is empty; deployed mail v4/push v3 remain unchanged.

## 4. Remaining F9.3 qualifications — preserved as release gates

| Finding | Carry-forward disposition |
|---|---|
| 001 | Historical/provider/backup/alternate copies not claimed deleted. |
| 002 | Manual owner-route positive/negative checks deferred to final audit. |
| 003 | Push v3 deployed; source candidate not deployed; retention/account cleanup and deployed unsubscribe/rate-limit verification remain release gates. |
| 004 | Data-rights case/identity/escalation/fulfilment SOP remains unverified; final operational audit gate. |
| 005 | Source wording fixed; deployed scheduled runtime/user-path verification remains open. |
| 006 | Manual responsive/device/keyboard/screen-reader/contrast/200% zoom/no-JS checks deferred; not passed. |
| 007 | Nine row-free endpoints/projections are reachable; security/hostile-path review remains open; external API consumers unknown; owner API contract decision not silently selected. |
| 008 | Source/CI pass; deployed mail v4/provider delivery/finalization verification remains open. |
| 009 | Synthetic PG17 and concurrent-cap contract pass; production-schema compatibility/provider rollout remains open. |
| 010 | Hard blocker for production DDL/SQL/migration/ACL/RPC only; production schema-only baseline/provenance still absent. Does not block source-level 9.4. |
| 011 | Narrow candidate ACL test pass on fixture; full Jobs API/MAINTAIN/future-object default ACL review remains open. |

No untested or deployed state is being represented as complete. These gates must be closed or explicitly dispositioned before affected features are presented as production-ready and before M5 owner acceptance.

## 5. B2G-9.4 start

An initial standalone workflow file was created then removed because GitHub did not activate its PR trigger from the base workflow catalogue. The 9.4 jobs were integrated into the existing active `.github/workflows/b2g93-mail-lifecycle.yml`, whose display name on this branch is `B2G-9.4 integrated M5 regression`. It covers:

- Node 22 TypeScript, production build/export, bundle and route checks.
- B2G-1 snapshot/source bundle; B2G-2 tokens/components/layout/domain/accessibility.
- M2B role/composite compatibility; M3 Life Engine; M4 feeds/vacancy and local links/route/sitemap reconciliation.
- B2G-7.3 network-disabled synthetic tests.
- B2G-8.3–8.6 existing service-worker/network/admin/installability/static-audit regressions.
- M5 Python reader/offline contract suite.
- Deno 2 mail/push type checks and tests.
- Disposable PostgreSQL 17 candidate migration/concurrency contract.
- Row-free anonymous Jobs API reachability probe.
- Protected canonical-input hash/snapshot and diff checks.

The workflow uses only repository checkout, existing dependencies and an ephemeral PostgreSQL container. It has contents:read, no production credentials, no production DB connections, no deployments or provider sends. It does not imply B2G-8.3 is sealed or M5 accepted.

## 6. Stop rules to prevent another loop

1. Treat Session 477/478 evidence as frozen. Reuse it; do not repeat source, Jobs API catalogue, ACL, or mail-content investigation without a concrete changed input or failed test.
2. Run the 9.4 integrated suite once on the exact branch candidate. Fix actual failures only, then rerun the failed/relevant suite and one final exact-head gate.
3. Any manual/deployed/production item remains in the release-risk ledger; it does not repeatedly block code/build progression unless the 9.4 candidate changes the affected behavior.
4. Assign independent review to 9.5. Do not invent a second-person reviewer.
5. At 9.6, consolidate product-track dispositions and qualifications. Then crosswalk R0–R9 and all B2G/legacy packages into R10. M5 still requires a separate explicit owner acceptance; M6 still requires separate M5 completion and kickoff approval.
6. Reopen a sealed sub-milestone only for a demonstrable regression, changed source/configuration, a failed exact test or a specific missing frozen criterion.

## 7. Current state and next stop

- B2G-9.3: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY.
- B2G-9.4: completed in Session 480; exact tested SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions 48974218163 SUCCESS, all six integrated jobs passed. See Session 480 report.
- B2G-9.5: planned independent review; not started.
- B2G-9.6: planned product-track disposition; not started.
- M5: NOT ACCEPTED; B2G-8.3 remains separately OPEN; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- M6: CLOSED / NOT ELIGIBLE.

No production migration, ACL/RLS/API/Auth write, deployment, Cron/schedule change, provider request, email/push send, deletion, secret change, billing, PR merge/close, branch rebase/retarget or force-push was performed.

**Next action (superseded by Session 480):** exact-SHA 9.4 regression subsequently completed successfully; proceed to 9.5 independent review.
