# Session 49 recovery and B2 evidence inventory

**Task:** B2-A — Session 49 recovery and complete B2 evidence inventory
**Status:** SUBMITTED FOR SENIOR REVIEW; not accepted
**Executing session:** Arena Agent Mode, Session 51 (junior B2-A)
**Repository:** `eduapexia-hub/apexia`
**Working branch:** `work/junior-b2-B2-A-session49-recovery-2026-11-28`
**Starting SHA:** `4082994e6ff74843070c8aaf93f70b88eabf9327`
**Active senior branch at review:** `senior/m5-b2-identity-reconciliation-2026-11-27` @ `c8e29828400435e050d32342d11cc6178bd3f0e8`
**Integration:** Existing PR #10 only; open/draft/unmerged, base `jobs/m5-primary-recovery`. The predecessor branch is historical-only.

## Scope and authority

This is a recovery, evidence inventory and gap report. No canonical identity, alias, family, route, parser, reader, source-role, architecture or production decision was made. No B2/M5 acceptance is claimed. Populations are not interchangeable: original R-001 13 family disputes; original R-002 two listing disputes; 19 family differences among 62 assignments; 44 route differences; 268 authority identity population; and 54 non-corpus source-review records.

The complete master prompt was read from `/home/user/uploads/ApexJobMasterGPT.md`, version 2.0. The authoritative B2-A packet was read from senior-branch `docs/project-control/JUNIOR_TASKS.md`, B2-A section. Current controls reviewed included branch authority, current state, blockers, acceptance gates, evidence index, work register, roadmap, residual register, session archive and Session42–50 reports where present. The fetched session-report archive had no Session49 report; this is documented as a source gap, not silently reconstructed as an original report.

## Session 49 reconstruction and provenance

Session49 work is recoverable from the actual cumulative overlay (CSV and Markdown), test source, commit history, saved validation receipt, Actions run metadata/jobs/logs and later project-control summaries. Core source paths on the active senior history are:

- `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROUTE_ADJUDICATION_CUMULATIVE_OVERLAY_SESSION49.md`
- `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROUTE_ADJUDICATION_CUMULATIVE_OVERLAY_SESSION49.csv`
- `app/jobs/_tests/m5/test_b2_session49_route_overlay.py`
- Saved receipt: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION31_VALIDATION_RESULTS.md`

Session49 source commits include `b4aa6f8de36741b6bef79198548faae9bcaac159` (five-test overlay integrity suite), `938a5dca4afa3b875d4fb100621a6a0b9d2244fe` (assert cumulative R-011 counts), `582aeea2cbab9b91d31f4ba91f4d38c26026f62a` (cumulative evidence across 44 routes), `b5783ccb522ed08a3175b53fff5e9681708c79e4` (distinguish no change made from no authorization), and subsequent label corrections ending in candidate `e13df33ccabccd301643d6c69e54a071cb451689`. These are later commits/artifact corrections within Session49 history; do not present them as a contemporaneous standalone session report.

The overlay is a cumulative evidence index/update over the Session30 baseline, not a new route adjudication. Independent CSV audit confirms 44 rows, 44 unique IDs, exact ID-set match to the Session30 baseline, all 44 matching the 62-row P4 assignment crosswalk, the 268-row structural audit, the discrepancy register and the independent 44-row recheck; all compared field mappings had zero mismatches. All nine distinct `latest_evidence_files` references resolve in the assigned checkout. 30 rows are `ROW_LEVEL_EVIDENCE_OVERLAY`; 14 are `BASELINE_ONLY` (M5-FA-002, -005, -013, -021, -022, -023, -032, -033, -034, -037, -038, -049, -050, -051). Every row records canonical/assignment change `NONE` and authorization `NO`; all 44 register records remain `OPEN; route delta; not presumed defect`. R-011 therefore stays OPEN.

Session31 captured 28 of the 44 candidate rows: nine routes fetched (HTTP 200) and 19 skipped under robots policy. Robots results included 204 (17), 200 (6), 404 (4), 403 (1). A 204/403/timeout or skipped route is not proof of absence. Later linked evidence includes Session46 M5-FA-001 robots HTTP 204 with route not fetched, Session47 M5-FA-003 robots HTTP 204 with route not fetched and pagination unresolved, plus row-level updates M5-FA-055 (Sessions39/41/42), M5-FA-057 (Session44), and M5-FA-062 (Session43). Overlay coverage is not a claim of full-route or pagination completeness.

### Tests and CI chronology

The five test methods in `test_b2_session49_route_overlay.py` are: `test_44_route_differences_remain_open_after_evidence_indexing`, `test_capture_coverage_counts_are_reconciled`, `test_later_row_level_updates_are_linked_to_correct_records`, `test_no_canonical_changes_and_no_bulk_authorization`, and `test_overlay_covers_all_44_baseline_rows_once`. They test population/key uniqueness, evidence coverage counts, update linkage, open disposition/no-change boundary, and full baseline coverage. The saved receipt includes five tests, 0.003 s, `OK`, and exit code 0.

- Earlier candidate Actions run [46123916160](https://github.com/eduapexia-hub/apexia/actions/runs/46123916160) on `a7e8cd0e9363854dcee0de4992d9c90c93d7fc6d`: **overall FAILURE**. Its log has `route_overlay_session49_integrity` exit 0 / PASS, but `noncorpus_session48_coverage_integrity` exit 1 / FAIL; `overall` is FAIL and job step “Fail if any recorded check failed” failed. Do not call this run a Session49 overall pass.
- Corrected exact candidate Actions run [46124334345](https://github.com/eduapexia-hub/apexia/actions/runs/46124334345) on `e13df33ccabccd301643d6c69e54a071cb451689`: successful `b2_checks`, route-overlay subcheck PASS, overall PASS. Separate read-only historical deep scan [46124337962](https://github.com/eduapexia-hub/apexia/actions/runs/46124337962) succeeded on the same SHA.
- The runs above validate senior-branch source at those SHAs, **not** the five B2-A deliverables created on the junior branch. No local application tests were run in B2-A.

## Requirement evidence inventory

The companion `B2_REQUIREMENT_EVIDENCE_INVENTORY.csv` contains 16 requirement/scope rows, exact paths, provenance, denominators, validation references, evidence status, limitations and next actions. Summary by `evidence_status`: 0 `VERIFIED`; 10 `PARTIALLY VERIFIED`; 1 `UNVERIFIED`; 5 `BLOCKED`. The single `UNVERIFIED` row is R-003 as an overall 268-authority adjudication requirement; five `BLOCKED` rows retain explicit blockers including R-001/R-002 and acceptance/runtime controls. (`validation_status` denotes bounded artifact/test evidence, not acceptance; inventory `evidence_status` is the scope disposition.) The broad 268 population remains NOT_ADJUDICATED. R-005 is source-review complete with qualifications for 54, not blanket identity resolution. R-010 (19/62 family comparisons) and R-011 (44 route deltas) remain OPEN. R-022 remains PARTIALLY_VERIFIED. G-02 is FAIL; CF-M5-07 OPEN.

## Gap/blocker summary

The companion `B2_GAP_BLOCKER_MATRIX.csv` has 12 stable gap rows: two original-dispute recovery blockers; 268 identity adjudication; qualified 54-row review and CI chronology; 19 family differences; 44 route differences and the 28-row capture subset/pagination limits; runtime/deployment; G-02; CF-M5-07; Session49 provenance/archive absence; and separate validation/review of B2-A outputs. Each row names exact evidence, attempts, blocker, evidence needed, senior decision and next action. Senior decisions are required for identity/family/route dispositions, risk and gate acceptance, operational scope, and any exception; no junior decision is implied.

## Current state / critical limitations

- **R-001 / R-002:** original 13 family and 2 listing rows, original IDs/definitions/compared values/source pointers remain unrecovered. Do not replace them with 19 or 44.
- **R-003:** all 268 remain NOT_ADJUDICATED overall; structural consistency is not legal-identity adjudication.
- **R-005:** 54/54 non-corpus rows are source-review covered (53 exact canonical keys + one documented Kalyani mapping), with qualifications; not 54 legal identity decisions, standalone hosts or live feeds.
- **R-010:** 19 literal differences among 62 assignments; the three family taxonomies are not interchangeable. Ten P4-only family rows are separately noted in current state.
- **R-011:** 44 open route differences, 30 later row evidence overlays, 14 baseline-only; route deltas not presumed defects, pagination/route completeness not proven.
- **R-022:** PARTIALLY_VERIFIED; offline test results do not establish live runtime, persistence or deployment.
- **G-02 / CF-M5-07:** G-02 FAIL; CF-M5-07 OPEN. B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 not started.

## Changed files

Only the five paths allowed in the B2-A packet are created/changed:
1. `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/SESSION49_RECOVERY_REPORT.md`
2. `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/B2_REQUIREMENT_EVIDENCE_INVENTORY.csv`
3. `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/B2_GAP_BLOCKER_MATRIX.csv`
4. `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/EVIDENCE_INTEGRITY_REPORT.md`
5. `docs/project-control/session-reports/SESSION-2026-11-28-51-junior-B2-A.md`

## Validation and submission

Pre-edit checks: branch was the assigned branch at exact starting SHA `4082994e6ff74843070c8aaf93f70b88eabf9327`; working tree clean; task packet confirmed. Independent audit commands included Python CSV crosswalk/path checks and read-only Git/Actions inspection. After generation, `python3 /tmp/validate_b2a_outputs.py` checked exact CSV headers, row widths, required nonempty fields, unique IDs, evidence-path existence, and the exact five-path allowlist; it passed (inventory 16 rows × 15 columns; matrix 12 × 12; all evidence paths resolved). `git diff --check` also passed. The validation was repeated against the committed final tree; exact commit and results are recorded in the dated submission report and final submission note. No application or deployment tests were run.

**Recommended disposition:** SUBMITTED for senior review, not accepted. The senior reviewer must validate this new output set at its final SHA and decide any escalations.


## Senior review addendum — Session 52 (2026-11-28)

**Disposition: ACCEPTED WITH QUALIFICATIONS for B2-A only.** Not B2 overall or M5 acceptance.

Senior verified junior commit 2e23d9ee3faec06302bda059e46ecfc0c2c2fc34 from assigned start 4082994e6ff74843070c8aaf93f70b88eabf9327: one commit, exactly five allowlisted files, no application/canonical/reader/route/assignment/security/DB/deployment changes. PR #10 was rechecked before integration: head senior/m5-b2-identity-reconciliation-2026-11-27@c8e29828400435e050d32342d11cc6178bd3f0e8, base jobs/m5-primary-recovery, OPEN / DRAFT / UNMERGED. The junior branch is not PR #10's head and is not merged wholesale.

Original junior CSVs independently parsed: inventory 16×15; matrix 12×12; unique IDs; no blank cells or duplicate rows. The active senior branch's complete non-truncated tree confirmed all 34 distinct referenced paths exist. Session49 overlay audit: 44 unique IDs, exact ID-set match to Session30 baseline, 44/44 joins to P4 assignment, 268 structural, discrepancy and independent route-recheck registers; 28 Session31 captures reconcile; 30 overlay + 14 baseline-only; all 44 no-change/no-authorization. Nine distinct overlay evidence paths resolve. These are structural/key/path checks, not legal-identity adjudication or full route/page completeness.

Corrected B2-ACCEPT's misleading next action: the junior branch is not PR #10's head. Five B2-A files were selectively integrated into the senior branch. Inventory expanded to 24 rows with B2-A–H mapping; matrix expanded to 14 rows with B2-G/H future gates. Original junior session report is preserved unchanged. Historical CI 46123916160 failed overall (Session48 check); 46124334345 passed on e13df33...; neither validates these new B2-A files. No application/security/runtime/persistence/production/deployment tests were run in this task.

### B2-A–H map and dependencies

| Package | Scope | Dependency / exit evidence | Status |
|---|---|---|---|
| B2-A | Session49 recovery and requirement/evidence inventory | Provenance, denominators, gap matrix, senior review and selective integration | ACCEPTED WITH QUALIFICATIONS |
| B2-B | Identity and family reconciliation | A accepted; source-first row-level decisions; keep 268/145/62/19 and original 13 distinct | NOT STARTED |
| B2-C | Route, pagination and lifecycle reconciliation | A and B identity anchors; 44-row route dispositions, permitted captures and terminal-page proof | NOT STARTED |
| B2-D | Source-review and evidence-integrity closure | A plus B/C evidence; 54 qualified reviews and original 13+2 provenance/exception | NOT STARTED |
| B2-E | Security and technical validation closure | A–D evidence, final candidate diff, security and exact-SHA tests | NOT STARTED |
| B2-F | Runtime/deployment acceptance | E plus owner-authorised environment, persistence and operational evidence | BLOCKED |
| B2-G | Independent final audit | A–F accepted/frozen; exact final SHA; full source/test/security/runtime/gate/residual package | BLOCKED |
| B2-H | PR integration and official B2 sealing | G PASS; exact PR #10 head/base/checks/reviews; explicit owner merge/seal approval | BLOCKED |

### B2-G independence and authority

B2-G is a read-only independent audit. The reviewer must not be the same agent/person/session that authored or materially implemented B2-A–F; reviewer identity, prior involvement and conflict declaration must be recorded. The reviewer must inspect the frozen final SHA, complete diffs, original sources/provenance, all requirement denominators, row-level identity/family/route/source-review decisions, technical/security tests, runtime/persistence/deployment evidence, gate matrix, residual risks and proposed exceptions. Findings need stable IDs, severity, evidence, owner, disposition and retest/closure proof. The reviewer cannot edit audited artifacts or self-certify fixes. The senior coordinates and resolves findings but cannot call its own implementation review the independent B2-G audit. The owner remains final authority for M5 acceptance.

### B2-H integration and seal boundary

B2-H is later than this selective B2-A integration. It requires B2-G PASS, full PR #10 diff and exact head/base verification, required CI/reviews, all upstream exits, critical blocker dispositions and explicit owner approval for consequential merge/seal. B2 seal and M5 acceptance are separate decisions.

### Remaining qualifications

Original Session49 contemporaneous report absent; reconstruction is transparently labelled. R-001/R-002 remain BLOCKED; R-003 NOT_ADJUDICATED; R-005 source-review complete with qualifications; R-010/R-011 OPEN; R-022 PARTIALLY_VERIFIED; G-02 FAIL; CF-M5-07 OPEN. B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.
