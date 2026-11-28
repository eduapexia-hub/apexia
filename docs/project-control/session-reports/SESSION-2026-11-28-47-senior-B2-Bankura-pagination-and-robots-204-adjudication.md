# Senior Session 47 — Bankura pagination discrepancy and robots-204 adjudication

- Date: 2026-11-28 (Asia/Kolkata)
- Agent role: Senior B2 route evidence and pagination owner
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Starting SHA after Session 46 control update: `e9efdcb3db13c5489963e34e06ffa593edf01cef`
- Capture workflow run: [46121631461](https://github.com/eduapexia-hub/apexia/actions/runs/46121631461)
- Full validation run: [46121742658](https://github.com/eduapexia-hub/apexia/actions/runs/46121742658)
- Tested candidate SHA: `6c0b3042bb3e6c5438a68255922f71aa900ec54e`
- PR #10 remains OPEN / DRAFT / UNMERGED.
- Scope: B2 only.

## 1. Prior discrepancy and cached fixture recheck

M5-FA-003 Bankura had a page-1 fixture declaring 42 pages and linking page 2, while the cached page-2 fixture appeared empty and had no pagination controls. Re-ran the actual repository `reader_table.read_listing` against both exact fixtures and independently recorded SHA-256 values.

- Page 1 fixture: 122,940 bytes; SHA-256 `5049d4521caf627477fe1918387260338135b326636657a25f5ee585ff9dfb24`; parser state ITEMS; four items; pagination label `Page - 1                    of 42`; explicit same-origin page-2 link.
- Page 2 fixture: 116,665 bytes; SHA-256 `05fd98087c3740bfa8fc2ecba9a0fbf64b38866c600d012caa11b60ee2d86f35`; parser state EMPTY because the site explicitly states “No notice matched this category”; no pagination controls.
- Page 2 is not UNRECOGNISED and not a header-only empty table. The initial test drafts incorrectly assumed those states; the tests were corrected to match the actual parser output and fixture text.
- Page 1 and page 2 are materially different observations. The explicit empty state on page 2 does not prove that the declared 42-page archive is complete or that no further pages exist.

## 2. Fresh robots-first live capture

Dedicated capture [run 46121631461](https://github.com/eduapexia-hub/apexia/actions/runs/46121631461) passed all six offline configuration/fixture/policy tests and ran the exact page-1/page-2 capture workflow.

- Only request made: `https://bankura.gov.in/robots.txt`.
- HTTP 204 No Content; 0-byte body; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.
- Both recruitment routes were `SKIPPED_ROBOTS_POLICY`; neither page was fetched.
- The existing policy treats 204 as unavailable/unknown and fails closed. No robots bypass, external CDN/attachment fetch, WordPress API probe, retry, application submission or TLS/proxy bypass.
- One request total; no canonical or P4 assignment change.

## 3. Row-level evidence and validation

Added `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION47.csv` with the prior fixture hashes and parser states, page-1 pagination label/link, page-2 explicit empty reason, live robots 204, skipped route states, no-fetch boundary and next action.

Added `app/jobs/_tests/m5/test_b2_session47_bankura_live_capture_result.py` with three tests proving the actual capture stopped after robots 204, cached fixture hashes/parser states are reproduced, and the row-level addendum preserves the pagination gap.

Full validation [run 46121742658](https://github.com/eduapexia-hub/apexia/actions/runs/46121742658) passed on candidate SHA `6c0b3042bb3e6c5438a68255922f71aa900ec54e`:
- Full M5 offline suite: **252 tests PASS**.
- Session 47 Bankura live-capture result tests: **3 PASS**.
- Session 46 Alipurduar robots-204 tests: **4 PASS**.
- Session 45 WBSIDCL evidence tests: **5 PASS**.
- B2 CSV integrity and final integrity: PASS.
- Existing route-capture, project-control, four WordPress profiles, family/reader, 54/54 non-corpus identity, WBSETCL, WBSSC and WBSIDCL bounded checks: PASS.
- Overall validation: PASS.

This establishes test/evidence integrity, not pagination completeness, legal identity or B2/M5 acceptance.

## 4. Files and non-changes

Added:
- `app/jobs/_watch/b2_session47_bankura_pagination_capture.py`
- `app/jobs/_tests/m5/test_b2_session47_bankura_pagination_capture.py`
- `app/jobs/_tests/m5/test_b2_session47_bankura_live_capture_result.py`
- `.github/workflows/b2-session47-bankura-capture.yml`
- `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION47.csv`

Updated the full B2 validation trigger paths and validation receipt script to run/report Session 47 evidence checks.

No canonical authority data, P4 assignment, family assignment, reader production status, application code, database/schema/migration, security, Cloudflare, deployment or production data changed.

## 5. B2 disposition and next actions

M5-FA-003 remains **PAGINATION COMPLETENESS OPEN**. The cached fixture discrepancy is now precisely classified, but live page 1 and page 2 remain unobserved because robots.txt returned 204. Do not infer a terminal page or crawl the declared 42 pages. Recheck only after a valid robots policy response or owner-approved access method.

B2 remains **IN_PROGRESS / NOT ACCEPTED**:
- R-001 / R-002: BLOCKED (original 13-family + 2-listing dispute definitions/rows not recovered).
- R-003: OPEN / NOT ADJUDICATED.
- G-02: FAIL; CF-M5-07: OPEN.
- M5: NOT ACCEPTED; B3: NOT STARTED / NOT READY; M6: CLOSED.

Next senior action: work an independent B2 identity/family reconciliation slice that does not substitute for the missing original 13+2 records, while keeping the Bankura and Alipurduar live-route checks blocked by their recorded robots responses. Continue on Session 48, B2 only.
