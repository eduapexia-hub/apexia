# 01 — Executive Audit Report

**Audit date:** 2026-11-25  
**Audited HEAD:** 362ca5939d7d1e3e086837abc5cf0c3972450c0c  
**Branch:** jobs/m5-primary-recovery  
**Verdict:** M5 NOT READY FOR ACCEPTANCE

## 1. Executive decision

The M5 implementation is a credible reader-engineering foundation, but it is not a complete or operationally accepted recruitment watch system. The project should preserve the current work, correct the inventory and provenance foundations, finish source-family dispositions and pagination evidence, validate classification against an independent sample, and resolve the persistence contract before M5 acceptance.

The most consequential distinction is between:

1. **Code exists:** a module or contract is present in the repository.
2. **Code works on a fixture:** a deterministic test proves behaviour against an authored or captured fixture.
3. **Code works against captured real-world evidence:** a recorded public-source response is parsed as expected.
4. **Code is independently verified:** the evidence and method have been separately checked against a suitable ground truth.
5. **Functionality is accepted:** the project owner has approved the result against explicit acceptance criteria.

The M5 branch has substantial evidence at levels 1–3 for parts of the reader framework. It does not establish level 4 for the full source universe or level 5 for M5.

## 2. Original product and M5 objective

The product objective is a comprehensive, reliable West Bengal government-job discovery and competitive-examination preparation platform. Its intended value depends on users seeing relevant official recruitment notices, understanding the examination route and eligibility, accessing the original official notification, and preparing against the correct examination syllabus.

The M5 baseline on the audited branch defines M5 as “The watch engine, part 1: readers.” Its scope includes readers for source families, listing discovery, notice extraction, six-kind classification, a verbatim Stage 1 card followed by additive Stage 2 enrichment, and an archive-reader scope question for sources that cannot be reached by a server-side client.

The baseline records target family counts of S3WaaS 25, WordPress 7, custom 28 and NIC 2, corresponding to 62 P4 parseable host assignments. It also records 83 non-parseable hosts in the P4 snapshot. These are baseline scope counts, not proof that the source universe is complete.

The baseline explicitly places scheduling/runtime/cadence and several lifecycle functions outside M5 in the later M6/M7 workstreams. The older M5 definition in 05_GRAND_BLUEPRINT_JOBS.md that describes a Cron/Worker system and a 15-minute live appearance is recorded as superseded by Blueprint v2 in the M5 baseline. The precise historical status of that older blueprint document was not independently reconstructed in this pass.

## 3. Repository state and lineage

GitHub verified:

| Item | Verified value |
|---|---|
| Repository | eduapexia-hub/apexia |
| Default branch | main |
| Default branch HEAD at audit | 39f0929b5b389dfee6036e9c20e69b67d5449327 |
| M5 branch | jobs/m5-primary-recovery |
| M5 branch HEAD | 362ca5939d7d1e3e086837abc5cf0c3972450c0c |
| M5 branch relation to main | 87 commits ahead, 0 behind |
| Merge base | 39f0929b5b389dfee6036e9c20e69b67d5449327 |
| Latest 211-test SHA | 5a63b1ec60efd0ba5731af57358a314fe0cf5a8 |
| Audited HEAD after test SHA | 1 documentation-only commit later |

The last commit from the tested SHA to the audited HEAD changed only M5 documentation files: M5_BASELINE.md, M5_CARRY_FORWARD.md, M5_PROGRESS.md and NEXT_RUN.md. This is useful lineage evidence, but it does not change the fact that the test result belongs to 5a63b1ec and was not run on 362ca593.

A GitHub remote inspection does not expose the local working-tree status. No assertion is made about local uncommitted changes.

## 4. What is implemented

The following are present in the audited repository:

- Python standard-library reader modules under app/jobs/_watch/.
- A table reader for a S3WaaS-style table layout.
- Listing discovery and next-link pagination.
- A common family-reader publication gate.
- Stage 1 and Stage 2 in-memory object builders with a canonical JSON checksum.
- WordPress REST reader and API discovery.
- WordPress HTML reader, pagination handling and host-specific profiles.
- WordPress dispatch that binds profiles to exact evidence listing URLs.
- Source capture and capture provenance helpers.
- A source-specific WBCSC ASP.NET ListView parser for one captured page.
- Offline fixtures and tests under app/jobs/_tests/m5/.
- GitHub Actions workflows for reader tests and host capture.
- M5 baseline, carry-forward, decisions, progress, family assignments and schema reconciliation documents.

These facts establish that the work is not merely a design document. They do not establish that every assigned host is served by a complete reader.

## 5. Major strengths

### 5.1 Fail-closed reader states

The reader framework distinguishes ITEMS, EMPTY, UNRECOGNISED and error/partial conditions rather than silently treating an unknown page as an empty recruitment listing. This is an important data-integrity safeguard.

### 5.2 Source-bound profiles

The WordPress dispatch layer requires a verified profile and exact listing URL. A profile is not automatically applied to every page on a host. This reduces the risk of parsing an unrelated page or third-party content as recruitment data.

### 5.3 Provenance and checksums

Stage 1 cards include source/listing provenance, attachment information, capture data, limitations and a SHA-256 checksum over the card body. Stage 2 validates the Stage 1 checksum and records the Stage 1 hash it enriches. This is a sound in-memory integrity pattern.

### 5.4 Explicit incomplete-pagination handling

The WBCSC reader detects enabled ASP.NET DataPager controls and refuses to emit Stage 1 cards while pagination is incomplete. The WordPress and S3WaaS logic also has explicit partial/stop states.

### 5.5 Deterministic offline tests

The latest M5 Actions run compiled the reader/test modules and ran 211 offline tests on Python 3.13.18. The run completed successfully with zero failures, errors or skips. Tests are useful evidence for the implemented contracts and parser behaviour.

## 6. Major weaknesses and blockers

### 6.1 Source-universe completeness is not established

The repository contains three distinct source populations:

| Population | Count | Meaning |
|---|---:|---|
| Current authority identity corpus | 268 | public/data/jobs/authorities.json |
| Historical P4 readiness snapshot | 145 | host readiness sample with four disposition states |
| M5 family assignment register | 62 | reconstructed P4 parseable host rows |

The 268-row JSON authority corpus has identity/category/role fields but no parser field. The original 214-authority data/authorities.json cited in the carry-forward record is absent from the audited branch tree. The 62-row assignment CSV is reconstructed from the P4 readiness data and source-pinned overlays. It is not an authoritative family crosswalk.

The 13 family and 2 listing disagreements remain open. No complete independent official-source universe audit was completed in this preservation pass.

### 6.2 Actual reader coverage remains narrow

The M5 progress record documents four evidence-backed WordPress HTML profiles. The other three WordPress assignments have blocked, unrelated-content or document-archive dispositions rather than functioning readers.

Five of 28 reconstructed custom assignments have source dispositions. WBCSC has a partial first-page parser, SHG/WBSCL is historical-only, Siliguri is blocked by a cross-origin robots redirect, WBMSC timed out on robots retrieval, and Bidhannagar's captured P4 route is a civic/property-tax article rather than a recruitment listing. No custom reader is verified end-to-end.

The two NIC assignments remain uninspected/without demonstrated reader coverage.

The 25 S3WaaS-labelled assignments are not individually demonstrated as complete readers. Alipurduar's P4 sample count and captured fixture conflict; Bankura has a declared-page-count discrepancy.

### 6.3 Classifier accuracy is not established

The carry-forward record reports 17 initial tests and only four real titles from one listing as the early real-title basis. The latest suite includes classification tests, but no independent labelled sample across multiple source families with recorded ground truth, reviewer agreement, false-positive and false-negative accounting was established in the inspected record.

### 6.4 Persistence is not established

The Stage 1 and Stage 2 objects are built in memory. The schema reconciliation states that no job_notices DDL was found in the inspected repository SQL. Existing objects include notifications_posts, sources and feed_items. The legacy feed-fetcher writes to feed_items and is not the M5 Stage 1/Stage 2 persistence path.

The deployed Supabase catalog and migration ledger were not queried. No live write was performed. No approved persistence contract was established.

### 6.5 Central live-job lifecycle is outside the demonstrated M5 implementation

The M5 baseline places scheduling, cadence, deduplication, parent links and correction propagation outside M5. The current reader work therefore does not demonstrate unattended continuous monitoring, amendment history, deadline extensions, vacancy-count revisions, cancellation propagation, or source-outage recovery as a central user-visible lifecycle.

This is not automatically a defect against the narrower M5 v2 scope, but it is a blocker to claiming the intended live-job experience is already operational.

### 6.6 Examination and syllabus completeness remain separate, unclosed work

The repository contains 35 examination records in public/data/jobs/exams.json; all 35 have source_url=null, although all have authority_slugs. docs/f1/F1_VERIFICATION.md reports 17 PASS and 18 PARTIAL for per-stage subject checks, with topics MISSING for 35/35. docs/f1/syllabus_completeness.csv records topics_in_corpus_field = 0 and topics_status = MISSING for every row. This is direct repository evidence of source-provenance and content gaps. It is not a verified, complete examination universe and was not reconciled against every current official syllabus in this audit.

The expanded examination and official syllabus scope in the independent audit prompt therefore remains only partially audited.

## 7. Testing and validation maturity

The latest relevant run is:

- Workflow: M5 reader tests.
- Run ID: 45579528522.
- Commit tested: 5a63b1ec60efd0ba5731af57358a314fe0cf5a8.
- Branch: jobs/m5-primary-recovery.
- Runtime: CPython 3.13.18.
- Compileall: passed.
- Offline suite: 211 tests, 0 failures, 0 errors, 0 skips.
- Duration: 0.478 seconds.
- Artifact ID: 15005642450.
- Artifact ZIP digest: 11abaf4a461b80c98639cc0245f82f0bb449d0b61ee1e7fc4c54ec0931f65d61.

This is a successful offline test result. It is not a live end-to-end ingestion test and not proof of exhaustive source coverage. The artifact is recorded with a 14-day retention policy and should not be treated as the permanent evidence store.

Earlier successful reader test runs include 45578045492 (208 tests on 673f027410942be94996a18b49dbc1f313d69a83) and 45568302334 (191 tests on cdd4ce33c49a68d9914a83274bb7ee020b5a9206). They are historical checkpoints, not the latest suite.

## 8. Acceptance status

M5 is authorised and in progress according to M5_BASELINE.md. The M4 owner acceptance record authorises M5; it is not an M5 acceptance record.

The M5 baseline states that O1–O7 are engineering-proposed exit criteria pending owner confirmation. The carry-forward and progress records say M5 remains open and no final M5 owner acceptance has been recorded.

The existence of a green test run does not close the source, classifier, persistence or owner-acceptance gates.

## 9. Overall readiness matrix

| Area | Assessment | Reason |
|---|---|---|
| Repository state and M5 docs | VERIFIED | Exact branch and HEAD; M5 records present |
| Reader framework exists | VERIFIED | Source modules in audited tree |
| Table reader behaviour | PARTIALLY VERIFIED | Fixture tests; source-specific gaps remain |
| S3WaaS host completeness | PARTIALLY VERIFIED | Two fixtures, one conflicting sample, one pagination discrepancy |
| WordPress reader profiles | PARTIALLY VERIFIED | Four captured HTML profiles; three other dispositions |
| Custom HTML/ASP/JSP | PARTIALLY VERIFIED | Five dispositions; no complete custom reader |
| NIC reader coverage | UNVERIFIED | Two assignments, no demonstrated reader |
| Authority universe completeness | UNVERIFIED | 268/145/62 populations unreconciled |
| Examination universe completeness | UNVERIFIED | No independent full conducting-body/route inventory |
| Official syllabus completeness | PARTIALLY VERIFIED | F1 CSV exposes gaps; official route-by-route reconciliation not done |
| Classifier real-world accuracy | UNVERIFIED | No adequate independent labelled sample |
| Stage 1/2 in-memory contract | VERIFIED | Code and tests |
| Stage 1/2 persistence | UNVERIFIED / BLOCKED | No approved schema contract; deployed schema not inspected |
| Live lifecycle operations | UNVERIFIED | Not implemented in M5 reader modules; largely later scope |
| M5 owner acceptance | UNVERIFIED / NOT RECORDED | No M5 acceptance record |

## 10. Executive recommendation

Preserve the reader framework. Do not expand it blindly. First recover and adjudicate the source/authority crosswalk, then complete evidence-backed source dispositions and pagination. In parallel, prepare an independent classifier ground-truth sample and a complete examination/syllabus reconciliation plan. Only after the persistence contract is approved should persistence implementation be considered.

The recommended next execution sequence is in 11_REMEDIATION_AND_RECOMMENDED_ROADMAP.md. All work packages are recommendations and require owner approval where stated. This dossier does not approve remediation or M6.
