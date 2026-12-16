# Senior Session 529 — exact-head integrated CI rerun and continuation handoff

**Date:** 17 December 2026  
**Work ID:** `M5-R10-EXACT-HEAD-CI-RERUN-AND-HANDOFF-529`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35  
**PR state:** OPEN / DRAFT / UNMERGED  
**PR base:** PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Session529 starting HEAD:** `f8d34fe06e4420ae85a281b6ed3ff303f603a26c`

## 1. Purpose and exact scope

Close the pending CI verification from Session528 without changing code. The previous attempt cancelled the `web-regression` job during production build. Reran only that cancelled job under the existing workflow run, then verified the latest attempt and every job. No full workflow dispatch or source change.

## 2. Exact candidate and result

- Tested code commit: `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`.
- Workflow run: [49879783744](https://github.com/eduapexia-hub/apexia/actions/runs/49879783744), attempt 2.
- Final run status: **COMPLETED / SUCCESS**.
- Six of six jobs passed:
  - `web-regression` — job `153714456272` (rerun after attempt 1 cancellation)
  - `mail-lifecycle` — `153714458507`
  - `clean-PostgreSQL-17-migration-contract` — `153714533832`
  - `M5 Python readers and offline contracts` — `153714550718`
  - `read-only-anonymous-Data-API` — `153714553949`
  - `B2G-7.3 network-disabled synthetic adapter tests` — `153714566046`
- M5 Python job compiled reader/test modules and ran **304 tests, 0 failures, 0 errors**.
- The rerun made no code changes. This result is bound to code SHA b1e1123; docs-only commits do not change the tested code candidate. It is not an M5 acceptance decision.

## 3. WBMSC reader status (carry-forward, no re-audit)

- Reader: `app/jobs/_watch/custom_wbmsc_reader.py`.
- Tests: `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`.
- Capture: `docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html`; SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`.
- Session507's 68/68 five-field parity baseline reused. All 68 source rows preserved; repeated PDF href observations at rows 37 and 63 remain distinct rows. No PDF or network fetch.
- Displayed date is retained as source metadata, not start/end date. Pagination terminality remains unproven; result remains PARTIAL / PAGINATION_NOT_PROVEN; zero Stage 1 cards. M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING.
- Do not repeat source/fixture parity review or CI absent a code change, concrete mismatch, or regression trigger.

## 4. CF-M5-07 and remaining gates

- G0 remains OPEN: source-bearing modern crosswalk and exact historical 13 family + 2 listing IDs remain unrecovered after the bounded archive/recovery work.
- Session527 owner delegation permits senior-led evidence reconstruction and separately labelled proposal preparation. It does not authorise invented historical IDs, automatic row adjudication, or canonical application.
- Session522 decision approves reversible sidecar method and non-adjudicative intake only. Reuse its nine source pins and Session526 archive findings; do not repeat completed searches.
- Keep the formal 13+2 separate from Session517's 19 parser/family comparisons, Session518's seven public-label differences, M5-FA-002/-013 listing candidates, and M5-FA-023 / Conflict001.
- R7 / CF-M5-12 remains PARTIAL / OPEN. F9.3-007 and F9.3-011 remain OPEN. F9.3-010 remains production DDL/ACL/RPC/migration HARD BLOCKER. B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

## 5. Safety and milestone truth

No production, canonical assignment/data, database, schema, migration, secrets, deployment, billing, external-source acquisition, or PR lifecycle operation. PR #35 remains draft and unmerged; no stack operation.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** Owner remains sole reviewer under D-B2G-037.

## 6. Next senior's exact starting action

Continue CF-M5-07 using the Session527 delegation and the approved reversible sidecar method. Prepare evidence-backed proposal-local rows only where each row has traceable source support, preserve unknowns and uncertainty, and explicitly distinguish reconstruction from recovered historical identity. Do not adjudicate or apply canonically until formal row identity/scope and the required owner gates are satisfied. If evidence does not support a proposed row, leave it unresolved rather than infer.

If this work is blocked, take the next independent open M5 gate from the live `ACCEPTANCE_GATES.md` and `BLOCKERS.md`; do not repeat the completed WBMSC, CI, issue-search or Termux archive investigations.

## 7. Handoff files

Read in order: repository-root `ApexJobMasterGPT.md` (v3.10), `docs/project-control/CURRENT_STATE.md`, `WORK_REGISTER.csv`, `ACCEPTANCE_GATES.md`, `BLOCKERS.md`, `EVIDENCE_INDEX.md`, `SESSION_LOG.md`, then this report and the Session527/522/526 reports it cites. The Library manual copy is a mirror; repository-root copy is canonical.
