# 09 — Testing and Acceptance Evidence

## 1. Latest full M5 reader test run

| Field | Value |
|---|---|
| Workflow | M5 reader tests |
| Run ID | 45579528522 |
| URL | https://github.com/eduapexia-hub/apexia/actions/runs/45579528522 |
| Event | push |
| Branch | jobs/m5-primary-recovery |
| Tested commit | 5a63b1ec60efd0ba5731af57358a314fe0cf5a8 |
| Runtime | CPython 3.13.18 |
| Compile step | Compile all reader and test modules — SUCCESS |
| Test step | Run complete offline M5 test suite — SUCCESS |
| Count | 211 tests |
| Failures | 0 |
| Errors | 0 |
| Skips | 0 |
| Duration | 0.478 seconds |
| Result | OK |
| Job ID | 139085759349 |
| Artifact ID | 15005642450 |
| Artifact name | m5-reader-tests-5a63b1ec60efd0ba5731af57358a314fe0cf5a8 |
| Artifact ZIP digest | sha256:11abaf4a461b80c98639cc0245f82f0bb449d0b61ee1e7fc4c54ec0931f65d61 |
| Retention | 14 days; expires 2026-12-09 |

The raw job log was fetched and inspected. It reports “Ran 211 tests in 0.478s” and “OK”. The artifact contains the raw unittest output. The artifact is temporary; committed repository evidence and the workflow run are the durable references.

## 2. Exact commit distinction

The audited branch HEAD is 362ca5939d7d1e3e086837abc5cf0c3972450c0c. GitHub compare shows it is one commit ahead of the tested SHA. The intervening commit changes only:
- docs/m5/M5_BASELINE.md
- docs/m5/M5_CARRY_FORWARD.md
- docs/m5/M5_PROGRESS.md
- docs/m5/NEXT_RUN.md

No application source file changed in that one-commit interval. Nevertheless, the 211-test result belongs to 5a63b1ec, not to a test run executed on 362ca593. A final acceptance run should be performed on the final accepted M5 commit.

## 3. Earlier historical M5 test runs

| Run ID | Tested commit | Result | Meaning |
|---|---|---|---|
| 45568302334 | cdd4ce33c49a68d9914a83274bb7ee020b5a9206 | 191 tests, success | Historical WordPress disposition checkpoint |
| 45578045492 | 673f027410942be94996a18b49dbc1f313d69a83 | 208 tests, success | Historical custom-host disposition checkpoint |
| 45579528522 | 5a63b1ec60efd0ba5731af57358a314fe0cf5a8 | 211 tests, success | Latest full offline suite reviewed |

These are separate tested commits and should not be added together as unique tests.

## 4. Capture workflows

| Run ID | Purpose | Tested commit | Outcome | What it proves |
|---|---|---|---|---|
| 45579037204 | Single custom-host capture M5-FA-005 | 769a51197ebf56fd1353500705aaa06acbb359d5 | Workflow SUCCESS | Capture runner executed and saved robots/route evidence |
| 45570508473 | Custom-host batch capture/audit | Run manifest records branch commit 01cd17cf4a91f04ead6ce0c446655b152eacf0b3 | Three outcomes reviewed; no new verified reader | Source capture dispositions for SHG, Siliguri and WBMSC |
| 45578045492 | M5 reader tests | 673f027410942be94996a18b49dbc1f313d69a83 | 208 tests, success | Offline regression at that commit |
| 45568302334 | M5 reader tests | cdd4ce33c49a68d9914a83274bb7ee020b5a9206 | 191 tests, success | Offline regression at that commit |

A successful capture workflow does not mean that the source is a recruitment listing or that a parser is verified. The FA-005 capture returned HTTP 200 for a civic/property-tax article and was rejected as a recruitment route.

## 5. Test suite coverage

The audited M5 test tree includes:
- test_classification_cases.py
- test_contract.py
- test_custom_fa005_capture.py
- test_custom_host_capture_probe.py
- test_custom_wbcsc_reader.py
- test_discovery.py
- test_family_reader.py
- test_reader_table.py
- test_register.py
- test_source_capture.py
- test_wordpress_dispositions.py
- test_wp_capture_probe.py
- test_wp_dispatch.py
- test_wp_html.py
- test_wp_rest.py

Fixtures include Alipurduar and Bankura S3WaaS pages, a Bankura page-two capture, four WordPress profile pages, and generic HTML empty/article fixtures. Captured custom and WordPress raw evidence is also committed under docs/m5/evidence/.

## 6. What the 211 tests prove

They provide evidence that the tested code version:
- Compiles under the workflow's Python runtime.
- Enforces Stage 1 schema/checksum rules in tested cases.
- Builds additive Stage 2 enrichment without mutating Stage 1 in tested cases.
- Handles known table reader and discovery fixtures.
- Handles the tested WordPress REST and HTML pagination/attachment cases.
- Applies exact-profile dispatch and source disposition guards.
- Detects the recorded WBCSC partial pagination state.
- Reproduces and validates register/evidence overlay behaviours covered by tests.

## 7. What the 211 tests do not prove

They do not prove:
- Every authority in West Bengal is in the source inventory.
- Every source in the 62-row register is a recruitment source.
- Every P4 family assignment is authoritative.
- All 25 S3WaaS sources work.
- All 7 WordPress sources have functioning readers.
- All 28 custom sources have functioning readers.
- The 2 NIC sources are covered.
- All pages of Bankura or WBCSC have been traversed.
- Classifier precision/recall across real notices.
- Deployed Supabase schema correctness.
- M5 Stage 1/Stage 2 database persistence.
- End-to-end publication in the existing UI.
- Continuous scheduled monitoring or lifecycle management.
- Official examination/syllabus completeness.
- M5 owner acceptance.

## 8. F1 examination/syllabus verification evidence

The repository's F1 verification record is dated 2026-11-20. It records:
- 35 examination rows in two batches (25 + 10).
- Per-stage subject check: 17 PASS and 18 PARTIAL.
- Topics missing for 35 of 35.
- No topic field in exams.json at the time of the F1 check.
- The current audited public/data/jobs/exams.json has 35 records and source_url is null for all 35.

This is a repository-recorded verification of the F1 inventory and a direct data inspection in this audit. It is not a current official-source syllabus audit.

## 9. M4 regression and acceptance context

docs/m4/OWNER_ACCEPTANCE.md records M4 owner acceptance with documented exceptions and separately authorises M5. It explicitly distinguishes owner acceptance from technical verification and production release verification. The record notes that rendered-page verification, production build, screen-reader testing, physical Android testing, selected scripts and production deployment had outstanding or unverified states at that M4 acceptance point.

The M5 branch is based on the accepted M4 main commit. This audit did not rerun the full M4 regression suite or production build. M5 acceptance must require whatever M4 regression and release checks the owner-approved M5 exit plan calls for.

## 10. M5 acceptance gates

The M5 baseline lists O1–O7 as engineering-proposed exit criteria pending owner confirmation. The carry-forward record and latest NEXT_RUN snapshot state that M5 remains open. No M5 owner acceptance record was found in the audited branch tree.

Before M5 acceptance, the project should:
1. Confirm O1–O7 or replace them with owner-approved criteria.
2. Reconcile all source counts and dispositions.
3. Resolve required pagination and classifier evidence.
4. Resolve the Stage 1/Stage 2 persistence blocker.
5. Execute tests on the final M5 commit.
6. Record all NOT RUN, blocked and partial cases.
7. Record a separate owner acceptance decision.

## 11. Conclusion

The latest offline suite is green and meaningful, but its scope is bounded. It must not be used as a proxy for complete recruitment-source coverage, operational persistence or M5 acceptance.
