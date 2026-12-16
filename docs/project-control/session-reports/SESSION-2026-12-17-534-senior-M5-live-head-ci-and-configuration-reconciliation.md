# Senior Session534 — live PR-head CI and configuration reconciliation

**Date:** 17 December 2026 (Asia/Kolkata)  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35  
**Starting HEAD:** `ae35134b490a7e2e80350632edbebac55e4855c9`  
**PR state at bootstrap:** OPEN / DRAFT / UNMERGED  
**PR base:** PR #32 base SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Work ID:** `M5-R10-CURRENT-HEAD-CI-AND-API-PROBE-534`  
**Disposition:** CURRENT PR-HEAD INTEGRATED CI SUCCESS 6/6; READ-ONLY ANONYMOUS API REACHABILITY VERIFIED; ACTIONS PUBLIC CONFIGURATION PRESENT; M5 ACCEPTANCE REMAINS OPEN.

## 1. Purpose and bounded scope

This session resumed from the live PR #35 branch and canonical repository manual v3.14. The Library mirror was version 3.0 and is stale; the repository-root manual and project-control records govern.

Scope: re-fetch PR #35 and its base/head; verify current-head integrated Actions and all job conclusions; inspect the read-only anonymous Jobs Data API probe log; reconcile M5 gate/work-register status; publish a grouped control/continuity update. No source acquisition, code/test/fixture/workflow change, manual workflow dispatch, database operation, deployment or PR lifecycle action was in scope.

## 2. Live repository and source-delta verification

PR #35 remained OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, with the original PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. Current PR-head at bootstrap was `ae35134b490a7e2e80350632edbebac55e4855c9`.

The full PR #35 diff against its base reports 49 changed files; that includes earlier application, reader, test and control changes carried by the PR. This must not be confused with the later documentation-only continuation delta.

GitHub compare from Session532's tested candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` to current PR head `ae35134b490a7e2e80350632edbebac55e4855c9` reports 22 commits ahead / 0 behind / 16 changed paths. Every changed path is project-control, M5 progress/control documentation, the root continuity manual or a session report/index. No application reader, test, fixture, source-capture, workflow or runtime path changed in that delta. Session533's O4 evidence and tested M5 reader/test/workflow sources therefore remain reusable without re-audit.

## 3. Exact current PR-head integrated CI

GitHub Actions [49890196999](https://github.com/eduapexia-hub/apexia/actions/runs/49890196999) — workflow `B2G-9.4 integrated M5 regression`, event `pull_request`, PR event head `ae35134b490a7e2e80350632edbebac55e4855c9`, job checkout merge ref `a1eef10472d7fee2000a4a8f7c7a4af1da147c46` — completed SUCCESS. The latest-attempt job list has six completed jobs, all SUCCESS:

| Integrated job | Result |
|---|---|
| `web-regression` | SUCCESS |
| `read-only-anonymous-Data-API` | SUCCESS |
| `mail-lifecycle` | SUCCESS |
| `clean-PostgreSQL-17-migration-contract` | SUCCESS |
| `M5 Python readers and offline contracts` | SUCCESS |
| `B2G-7.3 network-disabled synthetic adapter tests` | SUCCESS |

This is exact PR-head automated CI evidence for O7. The PR event head is `ae35134b490a7e2e80350632edbebac55e4855c9`; job logs show the PR merge ref `a1eef10472d7fee2000a4a8f7c7a4af1da147c46` was checked out. No test-count figure is inferred. This is not production validation, manual/device/accessibility/privacy certification or M5 acceptance.

## 4. Anonymous Data API probe and configuration status

The `read-only-anonymous-Data-API` job log shows both `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` supplied to the job; GitHub redacted their values. Neither value was inspected, copied or exposed in this session.

The job executed `scripts/security/b2g93-jobs-api-anon-http-probe.mjs` and observed nine anonymous routes/projections returning HTTP 200 without relation rows: `jobs.job_sources` privilege and operational-column projection; `jobs.job_notices` privilege and payload/signature projection; `jobs.jobs_live_version`; `jobs.authority_public`; `jobs.source_public`; `jobs.notice_public`; and `jobs.search` unique no-match RPC reachability. The negative-control `jobs.watch_config` anonymous SELECT returned HTTP 401.

The probe explicitly records reachability, **not a security pass**. Work-register item `M5-SUPABASE-CONFIG-483` is no longer accurately described as wholly blocked by missing GitHub Actions public variables. It is **PARTIAL**: the Actions public URL/key variables are present and the read-only probe runs; Cloudflare Pages public configuration and server-only Supabase Edge Function secret configuration were not independently verified. F9.3-007 and F9.3-011 remain OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration HARD BLOCKER. No privilege or API setting was changed.

## 5. M5 acceptance truth retained

Session533's O4 evidence is reused because neither pinned source artifact changed in the documentation-only descendant: P4 readiness blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f` and 62-row assignment overlay blob `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`.

O4 remains **PASS — frozen P4 readiness-state enumeration and 62-host structural join only**. It does not prove snapshot freshness, correct family identity, verified reader, source eligibility or resolution of the 50 `NOT_ASSESSED` source dispositions.

Current O1–O7:
- O1 PARTIAL / NOT PASSED — CF-M5-11, real EMPTY/state coverage and family identity remain open.
- O2 PARTIAL / OPEN — source URL/null-field assertions pass on two pinned WBCSC/WBMSC captures; 62-host/source-field denominator and pagination/Stage 1 remain incomplete.
- O3 PARTIAL / OPEN — 139-row corpus is fixed-sample regression, not an independent accuracy holdout.
- O4 PASS — frozen P4 state enumeration only.
- O5 PARTIAL / BLOCKED — approved immutable persistence contract and authoritative production schema/migration baseline remain missing.
- O6 OPEN / NOT IMPLEMENTED — archive reader and browser-only-host scope decision remain open.
- O7 AUTOMATED CURRENT PR-HEAD CI PASS — final M5 manual/deployed/privacy checks and owner acceptance remain open.

CF-M5-07 G0 remains OPEN: the original formal 13 family + 2 listing issue identities remain unavailable. Session522 placeholders are not formal IDs. Do not substitute Session517's 19 parser/family comparisons, Session518's seven public-label comparisons, M5-FA-002/-013 listing candidates, or M5-FA-023 / Conflict001. Session526's recovery sweep remains exhausted; Session528's WBMSC offline reader/test proposal is already complete and must not be repeated.

Other residuals remain: CF-M5-11/O1 PARTIAL; CF-M5-12/O3 PARTIAL; CF-M5-15/O5 and F9.3-010 BLOCKED; F9.3-007/011 OPEN; O6/WP-M5.7 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. R10's 53/53 joins remain traceability only.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** Only the project owner can accept M5; M6 requires separate scope, cost and safety approval after M5 acceptance.

## 6. Control-record updates and non-actions

The grouped publication updates the current-state checkpoint, project-control README, acceptance gates, blockers, evidence index, M5 execution plan, R10 matrix and O1–O7 map, session log/index, work register and root continuity manual (v3.15), and adds this report.

The work register now records this exact-head CI/probe task as complete; downgrades `M5-SUPABASE-CONFIG-483` from wholly blocked to partial; replaces the stale Session527 "next action: WBMSC parser proposal" text with the fact that Session528 already completed it; and keeps R10/M5 acceptance open.

No application, reader, test, fixture, capture, workflow, canonical authority/family/assignment data, production DB/schema/migration/ACL/RPC/RLS/API setting, credential/secret, deployment, billing or paid resource changed. No new workflow was dispatched. No PR merge/close/rebase/retarget/ready-for-review or history rewrite occurred.

## 7. Next action

Continue ordered R10 residual reconciliation from the current matrix and O1–O7 evidence map. Do not repeat completed archive/recovery sweeps, WBMSC reader work, Session530 holdout inventory or Session531 fixture audit without a new evidence/input trigger. Keep CF-M5-07 G0 held until exact formal identities have provenance or an exact 15-row scope is separately approved; do not invent IDs or adjudications. Advance only the next independently evidenced M5 gate, then refresh its exact-candidate validation and cross-package matrix.

**Stop condition:** do not request M5 owner acceptance while any mandatory O1–O7 criterion or R10 cross-package residual remains open, partial, blocked, deferred or unverified. Do not start M6.

## 8. Final-tip CI result — post-publication check (17 December 2026)

After the Session534 grouped docs commit moved PR #35 to `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, GitHub automatically ran [Actions 49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349) on that exact PR event head. The run completed **FAILURE (4/6 jobs succeeded; 2 infrastructure failures)**:

| Job | Result on `e6a0d2f` |
|---|---|
| read-only-anonymous-Data-API | SUCCESS |
| web-regression | SUCCESS |
| M5 Python readers and offline contracts | SUCCESS |
| mail-lifecycle | SUCCESS |
| clean-PostgreSQL-17-migration-contract | FAILED BEFORE TEST START — Docker Hub HTTP 429 while pulling `postgres:17` |
| B2G-7.3 network-disabled synthetic adapter tests | FAILED BEFORE TEST START — Docker Hub HTTP 429 while pulling `node:22.23.5-bookworm-slim` |

The two failures are runner/container image-pull throttling, not test assertion failures. PostgreSQL 17 and B2G-7.3 test steps did not start; treat those suites as NOT RUN on this head. No code/test/fixture/workflow source changed in the 23-commit / 16-path documentation-only descendant from `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`. The previous complete integrated PASS is Actions `49890196999` (6/6) on parent docs head `ae35134b490a7e2e80350632edbebac55e4855c9`, with the same application/test/workflow source tree. Do not describe run `49897895349` as 6/6 or transfer its two missing job conclusions.

**O7 disposition:** current-tip integrated CI is infrastructure-incomplete: four jobs PASS; PostgreSQL 17 and B2G-7.3 suites are NOT RUN due external Docker Hub 429. Prior code-equivalent candidate passed 6/6. A clean rerun or explicit documented NOT RUN disposition remains required before final O7 closeout; no test assertion failure is observed in this run.

Latest PR #35 HEAD `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, OPEN / DRAFT / UNMERGED; base PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No app/test/workflow/production/PR lifecycle change was made.

---

## 9. Final publication-head note — 17 December 2026

## Session534 final publication-head note — 17 December 2026

After the final-tip CI clarification was recorded, this documentation/control correction was published as commit `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6`, advancing PR #35 from `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a` to current HEAD `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6` by fast-forward. PR #35 remains OPEN / DRAFT / UNMERGED on the same PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`.

The correction commit is project-control/continuity documentation only; no application, reader, test, fixture or workflow source changed. The latest available integrated run remains [49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349), targeted at parent docs tip `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, and completed FAILURE 4/6: four jobs passed; PG17 and B2G-7.3 jobs failed before test start on Docker Hub HTTP 429. GitHub returned no newer pull_request workflow run associated with `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6` at final verification. The prior full 6/6 remains run `49890196999` on earlier parent docs head ae35134; do not call either prior run an exact test of `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6`.

Latest exact HEAD: `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6`. Latest observed automated state: run `49897895349` on parent docs tip `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, 4/6, with two infrastructure-blocked suites NOT RUN. O7 current final-tip closeout remains infrastructure-incomplete. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## CI retry state after Session534 final verification

GitHub accepted a retry of only the two failed jobs in Actions run `49897895349` (attempt 2). At final poll the run was PENDING, still bound to parent docs/code head `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`; no attempt-2 job records were yet available. This is NOT a pass and the two suites remain unresolved until the actual retry job conclusions are fetched. The retry does not modify repository or production source. Next senior: poll existing run `49897895349` attempt 2; do not start another retry unless attempt 2 completes unsuccessfully or is cancelled.

## 10. Failed-job retry final result — attempt 2 (17 December 2026)

The targeted retry of only failed jobs in Actions `49897895349` completed **FAILURE** on attempt 2:
- PostgreSQL 17 job `153781453048`: Docker pull `postgres:17` repeatedly returned `authentication required - incorrect username or password` before the service started.
- B2G-7.3 job `153781453383`: explicit Docker pull `node:22.23.5-bookworm-slim` returned `authentication required - incorrect username or password` before tests started.
- The other four jobs remained SUCCESS: Data API `153781454963`, M5 Python readers `153781455945`, web regression `153781543415`, mail lifecycle `153781549846`.

Attempt 1 returned Docker Hub HTTP 429; attempt 2 changed to auth-required errors. Both suites are NOT RUN, not assertion failures. Workflow inspection of `.github/workflows/b2g93-mail-lifecycle.yml` confirms the PostgreSQL service image at lines 175–187 and direct Node image pull at lines 200–221; neither job has a Docker login step or repository-supplied Docker credential. Do not infer an invalid repository secret. No Docker credential was inspected or changed.

No further retries were initiated. Treat this as Docker Hub/hosted-runner image-pull authentication blocker until a verified registry approach is available. No application, test, fixture, workflow, production or PR lifecycle source change was made. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
