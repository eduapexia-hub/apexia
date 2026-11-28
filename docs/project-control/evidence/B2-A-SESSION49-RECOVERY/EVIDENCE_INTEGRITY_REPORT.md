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
