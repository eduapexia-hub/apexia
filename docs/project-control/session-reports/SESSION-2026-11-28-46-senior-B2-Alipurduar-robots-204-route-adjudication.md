# Senior Session 46 — Alipurduar route refresh and robots-204 fail-closed adjudication

- Date: 2026-11-28 (Asia/Kolkata)
- Agent role: Senior B2 route evidence and validation owner
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Starting SHA after Session 45 control/archive update: `d67d59a6690143cc89510089c8735c13238059f1`
- Exact validation candidate SHA: `2cdfba4ce15abdedeb850c477d20029ea2d4c311`
- Validation receipt/current branch checkpoint after passing run: `6088c0c5d01699561dfd54b54c9d4c7e9aec42e6`
- PR #10 remains OPEN / DRAFT / UNMERGED.
- Scope: B2 only. No B3 work.

## 1. Target and prior discrepancy

M5-FA-001 (Alipurduar district) has a historical P4 recruitment route:
`https://alipurduar.gov.in/notice_category/recruitment/`.
The existing row-level disposition records an official recruitment route but an empty cached snapshot, while the earlier P4 sample count is five. The correct next step was a fresh robots-first capture, not an assumption that the route is empty or retired.

## 2. Three robots-first capture attempts

Dedicated capture workflow runs:
- [46120750543](https://github.com/eduapexia-hub/apexia/actions/runs/46120750543)
- [46120782701](https://github.com/eduapexia-hub/apexia/actions/runs/46120782701)
- [46120785554](https://github.com/eduapexia-hub/apexia/actions/runs/46120785554)

All three runs independently produced the same bounded result:
- First request only: `https://alipurduar.gov.in/robots.txt`.
- HTTP status: **204 No Content**.
- Response body: 0 bytes; SHA-256 is the standard empty-body digest `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.
- The existing CaptureRunner classifies 204 as `ROBOTS_UNAVAILABLE`, not as 404/410 no-rules.
- Recruitment route state: `SKIPPED_ROBOTS_POLICY`; the route was not requested. One HTTP request per run.
- WordPress API probes disabled; no external-origin fetch; no application submission; no retry, proxy or TLS bypass.
- No canonical or P4 assignment change.

This is a fail-closed result. HTTP 204 is not evidence that the recruitment page is empty, unavailable, retired or safe to fetch. No attempt was made to bypass the policy.

## 3. Row-level evidence and tests

Added `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION46.csv` with one M5-FA-001 row linking both run IDs, robots status/body hash, skipped route state, no-fetch boundary and next action.

Added `app/jobs/_tests/m5/test_b2_session46_alipurduar_robots204.py` with four checks:
1. HTTP 204 returns unknown / `ROBOTS_UNAVAILABLE` and fails closed.
2. Both capture manifests show exactly one robots request and no route GET.
3. Row-level CSV records both runs, both 204 outcomes and no bypass/canonical change.
4. HTTP 404 remains distinct and is the only no-published-rules case in this policy.

Also added `app/jobs/_watch/b2_session46_alipurduar_capture.py`, its configuration/safety tests and `.github/workflows/b2-session46-alipurduar-capture.yml`. The workflow uses the existing CaptureRunner with the exact P4 route, robots-first, no WordPress probing, same-origin redirects only and a 2 MiB body cap.

## 4. Exact validation

GitHub Actions [run 46121138276](https://github.com/eduapexia-hub/apexia/actions/runs/46121138276) passed on candidate SHA `2cdfba4ce15abdedeb850c477d20029ea2d4c311`.

- Full M5 offline suite: **243 tests PASS**.
- Session 46 Alipurduar robots-204 targeted tests: **4 PASS**.
- Session 45 WBSIDCL targeted tests: **5 PASS**.
- B2 CSV integrity and final integrity validators: PASS.
- Existing route capture, project-control, four WordPress reader profiles, family/reader addendum, 54/54 non-corpus identity continuity, WBSETCL capture/reader, WBSSC capture and WBSIDCL evidence checks: PASS.
- Overall bounded validation result: PASS.

The report is `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION31_VALIDATION_RESULTS.md`. Its PASS is evidence/structural/regression validation only, not B2 or M5 acceptance.

## 5. Changes and non-changes

Added:
- `app/jobs/_watch/b2_session46_alipurduar_capture.py`
- `app/jobs/_tests/m5/test_b2_session46_alipurduar_capture.py`
- `app/jobs/_tests/m5/test_b2_session46_alipurduar_robots204.py`
- `.github/workflows/b2-session46-alipurduar-capture.yml`
- `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION46.csv`

Updated the full validation workflow path filters, serialized validation receipt writers with a concurrency group, and updated `scripts/b2_session31_validate.py` to include the Session 46 targeted test and result.

No canonical authority data, P4 assignment, family assignment, reader, application, database/schema/migration, security, Cloudflare, deployment or production data was changed.

## 6. B2 disposition and next action

M5-FA-001 remains a known official recruitment-route lead with an unresolved current-content check. Its earlier five-item P4 sample and empty cached snapshot are not reconciled. The current fetch attempt is blocked by an HTTP 204 robots response. Do not bypass it; retry only after a valid robots policy response or an owner-approved access method.

B2 remains **IN_PROGRESS / NOT ACCEPTED**:
- R-001 / R-002: BLOCKED (original 13-family + 2-listing dispute definitions/rows not recovered).
- R-003: OPEN / NOT ADJUDICATED.
- G-02: FAIL; CF-M5-07: OPEN.
- M5: NOT ACCEPTED; B3: NOT STARTED / NOT READY; M6: CLOSED.

Next independent B2 task: investigate M5-FA-003 Bankura's declared 42-page recruitment listing versus the cached page-2 empty/unrecognised state. Preserve page 1 and page 2 as separate observations; do not claim pagination complete from the 42-page label or the empty/unrecognised page 2.

**Handover:** Continue on `senior/m5-b2-identity-reconciliation-2026-11-27`, PR #10. Next session is Session 47, B2 only.
