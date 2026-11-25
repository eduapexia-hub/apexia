# 02 — Scope and Audit Methodology

## 1. Audit objective

Establish the true M5 repository state and preserve an evidence-based assessment of source coverage, examination/syllabus coverage, reader architecture, pagination, classification, persistence, testing and acceptance. The audit is intended to challenge prior agent claims rather than repeat them uncritically.

## 2. Repository identity and snapshot

- Repository: eduapexia-hub/apexia (private GitHub repository).
- Audited branch: jobs/m5-primary-recovery.
- Audited HEAD: 362ca5939d7d1e3e086837abc5cf0c3972450c0c.
- Main HEAD at audit: 39f0929b5b389dfee6036e9c20e69b67d5449327.
- Merge base: 39f0929b5b389dfee6036e9c20e69b67d5449327.
- Comparison: M5 branch is 87 commits ahead and zero behind main.
- Latest recorded full M5 offline test: run 45579528522 on 5a63b1ec60efd0ba5731af57358a314fe0cf5a8.
- Audited HEAD is one documentation-only commit after that tested SHA.

The remote GitHub API was used to inspect the repository, refs, commits, recursive tree, file contents, commit comparison, workflow runs, jobs, steps and job logs. The GitHub API does not expose a local developer working tree, so local uncommitted changes were not inspected.

## 3. Areas inspected

| Area | Status | Evidence / boundary |
|---|---|---|
| Repository identity, default branch and M5 branch ref | FULLY INSPECTED | GitHub repository metadata and refs |
| Commit lineage and audited HEAD | FULLY INSPECTED | Commit metadata and compare endpoints |
| M5 baseline, carry-forward, decisions, progress and next-run docs | SUBSTANTIALLY INSPECTED | Full files and relevant sections |
| M5 family assignment register | FULLY INSPECTED AS A REGISTER | 62 CSV data rows; reconstructed provenance retained |
| P4 parse readiness | FULLY INSPECTED AS A SNAPSHOT | 145 rows/counts and per-host entries |
| Authority identity corpus | STRUCTURE AND COUNT INSPECTED | 268 JSON records; 14-field schema; no parser field |
| Reader modules | CORE MODULES INSPECTED | Contract, discovery, table, family, WordPress and WBCSC modules |
| M5 tests and fixtures | INVENTORY AND KEY TEST EVIDENCE INSPECTED | Test tree and Actions logs |
| Custom/WordPress source captures | MANIFESTS, DISPOSITION REGISTERS AND SELECTED CAPTURES INSPECTED | Run directories and recorded SHA-256 values |
| Supabase SQL and feed-fetcher | REPOSITORY INVENTORY / DOCUMENTED RECONCILIATION INSPECTED | Schema reconciliation, SQL tree, Edge Function |
| Deployed Supabase catalog | NOT INSPECTED | No live database connection or read-only catalog access |
| Complete official recruitment source universe | NOT COMPLETED | No exhaustive external official-source survey |
| Examination records and F1 route classification | PARTIALLY INSPECTED | 35 exam records, source_url fields, F1 conducting/publishes-only split and syllabus completeness evidence inspected; no exhaustive official route survey |
| Official syllabus source-by-source reconciliation | NOT COMPLETED | F1 completeness CSV inspected; official syllabi not exhaustively checked |
| Production live ingestion | NOT END-TO-END TESTED | No live database writes or publication |
| Local working-tree status | NOT OBSERVABLE | Remote GitHub inspection only |
| M5 owner acceptance | NOT RECORDED IN INSPECTED M5 RECORDS | M4 authorization is not M5 acceptance |

## 4. Investigation methods

### 4.1 Git and repository inspection

- Retrieved repository metadata and confirmed the default branch.
- Retrieved the M5 branch ref and exact SHA.
- Compared main, M5 HEAD and the last tested SHA.
- Retrieved a recursive tree for the audited commit (3,683 tree entries; not truncated).
- Inspected relevant M5 docs, assignment CSV, readiness document, authority JSON, reader modules, test tree, fixtures, SQL paths and Edge Function path.
- Inspected docs/f1/F1_VERIFICATION.md, conducts_only.csv, conducts_split.csv, publishes_only.csv, syllabus_completeness.csv and public/data/jobs/exams.json; counted 28 CONDUCTS, 240 PUBLISHES_ONLY, 37 named-no-URL flags and 35/35 null exam source_url fields.
- Checked whether docs/audits and the proposed audit branch already existed before creating the audit branch.

### 4.2 Evidence inspection

Evidence was grouped into:
- Source-controlled documentation.
- Source code and tests.
- Captured public-source bytes and manifests.
- GitHub Actions run metadata and job logs.
- Historical run and commit references embedded in M5 records.

A successful capture workflow was not treated as proof that the page contained recruitment data. A successful parser fixture test was not treated as proof that the entire source universe was covered.

### 4.3 Test verification

The latest M5 reader workflow was queried directly. The run metadata, job steps and raw job log were inspected. The log shows CPython 3.13.18, compileall, 211 tests run, 0 failures, 0 errors, 0 skips and OK. The exact tested SHA is 5a63b1ec60efd0ba5731af57358a314fe0cf5a8.

The artifact metadata was inspected. The artifact is temporary (14-day retention) and not a substitute for committed evidence.

### 4.4 Dataset reconciliation

Three distinct datasets were counted and compared:
- public/data/jobs/authorities.json: 268 records.
- P4_PARSE_READINESS.md: 145 host snapshot, split into 62, 46, 21 and 16.
- M5_FAMILY_ASSIGNMENTS.csv: 62 assignment rows.

The family distribution in the 62-row CSV is 25 S3WaaS, 7 WordPress, 14 custom-ASP/JSP, 14 custom-HTML and 2 NIC. The assignment rows are reconstructed; they are not a verified crosswalk from the 268 authority corpus.

## 5. Evidence classifications

Use the evidence-state definitions in README.md. In addition, every implementation statement should carry one implementation maturity label:

- IMPLEMENTED — code or schema exists.
- IMPLEMENTED_NOT_TESTED — code exists, no relevant test evidence found.
- FIXTURE_TESTED — deterministic fixture test exists.
- CAPTURE_TESTED — tested against captured real-world bytes.
- INDEPENDENTLY_VERIFIED — source and expected result checked independently of the parser/agent.
- OWNER_ACCEPTED — owner approval is recorded for the exact scope.

A workflow run marked SUCCESS is not the same as OWNER_ACCEPTED. A fixture test is not a live-source verification. A source capture is not a complete reader.

## 6. Acceptance criteria used for this audit

This audit evaluates whether evidence supports the following:
1. Repository state and milestone boundary are known.
2. Source inventories are reconciled without mixing populations.
3. Host-family mapping is authoritative or explicitly marked reconstructed.
4. Reader coverage and unsupported dispositions are visible.
5. Pagination completeness is demonstrated, not inferred from page one.
6. Notice classification has adequate independent ground truth.
7. Stage 1/Stage 2 persistence has an approved schema contract.
8. Test results are attributed to exact commits and runs.
9. M5 exit criteria are owner-approved and acceptance recorded.
10. M6 remains closed until the owner accepts M5.

The M5 baseline's O1–O7 are engineering proposals pending owner confirmation; this audit does not treat them as already approved owner criteria.

## 7. Assumptions and limitations

- Repository records are evidence of what was committed, not proof that the statements in them are correct.
- Source captures are historical snapshots with dates and hashes; current live pages may have changed.
- No deployed Supabase catalog was queried.
- No live writes, migrations, deployment or production changes were performed.
- No exhaustive official government source discovery was performed in this preservation pass.
- No complete official examination/syllabus crosswalk was built.
- A remote API cannot reveal a local working tree.
- The prior conversational audit report is not treated as a primary evidence source where the repository can be checked.

## 8. Audit coverage conclusion

The repository/implementation/pagination/persistence review is substantial but not a complete end-to-end product audit. The government-source universe, examination universe, official syllabus coverage and deployed database remain open workstreams. Those gaps are explicitly carried into the findings and open-question registers.
