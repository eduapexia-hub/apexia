# B2-A evidence integrity report

## Scope
This report assesses the recoverable Session49 evidence and the integrity checks performed for the B2-A inventory. It does not adjudicate canonical identity, route, family or source role and does not accept B2/M5.

## Session49 source integrity
- Baseline population: `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv`, 44 rows. Overlay population: `B2_ROUTE_ADJUDICATION_CUMULATIVE_OVERLAY_SESSION49.csv`, 44 rows. Both have 44 unique record IDs and identical ID sets; field-level source mapping to baseline produced zero mismatches.
- Crosswalk joins: 44/44 map to the P4 assignment crosswalk, 268-row structural audit by slug, 70-row discrepancy register's 44 route-difference rows, and independent 44-row recheck; zero mismatches in checked slug/host/route values. Session31 capture CSV contains 28 rows and matches exactly the 28 IDs the overlay labels with Session31 evidence.
- Evidence refs: nine distinct paths in `latest_evidence_files`, all resolve in the assigned checkout (44 row-level references; duplicate path references counted by rows).
- Status arithmetic: 30 `ROW_LEVEL_EVIDENCE_OVERLAY` + 14 `BASELINE_ONLY` = 44; Session31 9 fetched + 19 robots-policy skips = 28; 44 route rows remain open.
- Change boundary: 44/44 rows record canonical/assignment change `NONE` and authorization `NO`.
- Limitation: overlay is an evidence index, not route/canonical adjudication; 14 rows baseline-only; robots-policy skips and incomplete pagination remain unresolved.

## Test and remote CI evidence
Five test names and bounded purpose are recorded in `SESSION49_RECOVERY_REPORT.md`. Saved senior-branch receipt `B2_SESSION31_VALIDATION_RESULTS.md` reports all five `ok`, suite exit code 0. Remote Actions run 46124334345 on exact SHA `e13df33ccabccd301643d6c69e54a071cb451689` passed `b2_checks`, route-overlay integrity and overall checks. Deep scan 46124337962 succeeded on that SHA. Earlier candidate run 46123916160 at `a7e8cd0e9363854dcee0de4992d9c90c93d7fc6d` failed overall because Session48 coverage integrity failed, although the Session49 overlay subcheck passed. This historical failure is preserved; subsequent corrected run is not used to erase it.

The remote checks concern senior-branch artifacts only, not B2-A files. No local Session49 test was re-run here; no local application tests were run. B2-A documentation CSV/file checks are separate and will be reported with exact command and final tested SHA in the dated junior report.

## Scope arithmetic and claims controlled
- 268 authorities = 214 historical corpus + 54 non-corpus; NOT_ADJUDICATED overall.
- 54 non-corpus source reviews = 53 exact canonical-key matches + 1 documented Kalyani key mapping; SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS, not identity/host/feed acceptance.
- 19 family differences / 62 assignments are separate from original R-001's unrecovered 13 family disputes.
- 44 route differences are separate from original R-002's unrecovered two listing disputes.
- R-010 and R-011 remain OPEN; R-022 PARTIALLY_VERIFIED; G-02 FAIL; CF-M5-07 OPEN; B2/M5 not accepted.

## New B2-A deliverable checks
See dated report for exact run command, SHA, file allowlist and test outcomes. New deliverable structural checks do not substitute for senior review or remote integration validation.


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
