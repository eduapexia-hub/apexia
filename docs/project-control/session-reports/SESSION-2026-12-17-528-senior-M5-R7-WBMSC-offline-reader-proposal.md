# Senior Session 528 — WBMSC offline reader proposal

**Date:** 17 December 2026  
**Role:** Senior developer / M5 R10 continuation  
**Work ID:** `M5-R7-WBMSC-OFFLINE-READER-528`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35 (OPEN / DRAFT / UNMERGED)  
**PR base:** PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Starting HEAD:** `b8bcae41700bda9542a7182392c201b4a4a580c3`  
**Code commit:** `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`  
**Final Session528 documentation head before Session529:** `f8d34fe06e4420ae85a281b6ed3ff303f603a26c`

## 1. Frozen scope

Add a pure offline reader proposal for the pinned M5-FA-051 WBMSC recruitment table and source-bound tests. Use only the saved capture and existing 68-row fixture. No live fetch, PDF retrieval, Stage 1 publication, canonical assignment update or production operation.

## 2. Baseline reused; no re-audit

Session507 established 68/68 parity across title, serial, recruitment reference, displayed date and attachment href. Capture: `docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html`; SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`. Rows 37 and 63 share a PDF href but remain separate source observations. The saved capture contains no positive terminal-pagination evidence.

## 3. Implementation

Added `app/jobs/_watch/custom_wbmsc_reader.py` and `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`. The parser targets the observed `table.tender-tabl`, exact WBMSC origin and 68-row profile; retains raw serial/title/recruitment/date/href provenance; resolves but never fetches same-origin attachments; keeps duplicate href observations; parses only the exact weekday/month/day/year label; never maps displayed dates to start/end; rejects malformed rows and off-origin links. This capture always remains PARTIAL / PAGINATION_NOT_PROVEN and the card builder always emits zero Stage 1 cards.

Tests cover capture SHA, all 68 rows and serial order, five-field parity against all WBMSC fixture rows, duplicate preservation, date semantics, pagination fail-closed, wrong origin, malformed row and off-origin attachment.

## 4. Validation

- Python syntax compilation of reader source: PASS.
- Synthetic 68-row parser exercise: PASS (rows retained, duplicate target retained, PARTIAL state, zero cards, malformed row flagged).
- Actions run [49879783744](https://github.com/eduapexia-hub/apexia/actions/runs/49879783744), exact candidate SHA `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`: M5 Python readers and offline contracts job **PASS**; compile step PASS; **304 tests, 0 failures, 0 errors**.
- First attempt of run 49879783744 was cancelled in `web-regression`; the M5 Python job passed. The cancelled `web-regression` job was rerun as attempt 2 (job `153714456272`) and **PASS**. Latest attempt's six jobs all completed SUCCESS: `web-regression` (`153714456272`), `mail-lifecycle` (`153714458507`), `clean-PostgreSQL-17-migration-contract` (`153714533832`), `M5 Python readers and offline contracts` (`153714550718`), `read-only-anonymous-Data-API` (`153714553949`), and `B2G-7.3 network-disabled synthetic adapter tests` (`153714566046`). Workflow run conclusion is **SUCCESS** at exact code SHA `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`; M5 reader suite: 304 tests, 0 failures, 0 errors; compile PASS. The rerun changed no code. Session507 source/fixture meta-check is reused, not re-audited.

## 5. Acceptance truth and non-actions

**OFFLINE PARSER IMPLEMENTED; SOURCE-BOUND TESTS ADDED; M5 PYTHON READER JOB PASS (304/304); INTEGRATED WORKFLOW PASS (6/6 JOBS) ON RERUN ATTEMPT 2 AT THE EXACT CODE SHA.** M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING; pagination NOT_ASSESSED; zero Stage 1 cards. This does not verify the live reader profile, terminal completeness, PDF content, vacancy status or P4 family/authority mapping. R7 / CF-M5-12 remains PARTIAL / OPEN; CF-M5-07 remains OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

No source/network acquisition, PDF fetch, canonical data, production, database, schema, migration, secret, deployment, billing or PR lifecycle change. No merge, close, rebase, retarget or force-push.

## 6. Next action

Continue with the remaining M5 acceptance blockers. Do not repeat the WBMSC parity/source review or the completed CI run absent a code change or concrete regression. Keep pagination unproven and Stage 1 cards at zero; no profile promotion without positive terminal-pagination evidence and all publication gates.
