# B2-D — Method, evidence boundaries and remaining gaps

**Status:** COMPLETE_WITH_QUALIFICATIONS as a bounded evidence/recovery-disposition deliverable under owner-approved Option 2; the original 13+2 substantive disputes remain unresolved and are carried forward.  
**Owner:** Senior Developer / Project Controller  
**Active integration:** existing PR #10 only; no new branch or PR  
**Scope authority:** B2-D row in B2-A's B2_REQUIREMENT_EVIDENCE_INVENTORY.csv; residuals R-001, R-002 and R-005.

## 1. Objective and non-substitution rule

B2-D covers two distinct evidence obligations:

1. Integrity and provenance reconciliation of the **54 non-corpus source-review records**.
2. Recovery/adjudication of the **original 13 family-dispute and 2 listing-dispute records**.

The following populations are separate and cannot replace one another:

| Population | Count | Meaning |
|---|---:|---|
| Historical authority/parser register | 214 | Recovered historical corpus register with coarse parser values |
| Current canonical authority records | 268 | Current authority identity records |
| P4 readiness hosts | 145 | Historical readiness snapshot |
| M5 family assignments | 62 | Later P4-derived reconstruction |
| Non-corpus source reviews | 54 | Row-level review population from Sessions 31–37 |
| Original family disputes | 13 | Historical disputed rows; original IDs/definitions remain unavailable |
| Original listing disputes | 2 | Historical disputed routes; original row details remain unavailable |
| Later family differences | 19 | Literal historical-parser/M5-family differences |
| Later route differences | 44 | Historical-entry/P4 route differences |

Do not infer original 13/2 rows from the 19/44 later discrepancy registers, 214 historical parser rows, 54 source reviews, current M5-FA rows, or aggregate WAVE_STATE counts.

## 2. 54-row source-review integrity method

The validator reads:

- B2_NONCORPUS_54_SOURCE_REVIEW_COVERAGE_SESSION48.csv
- B2_NONCORPUS_54_RECONCILIATION.csv
- B2_CANONICAL_268_STRUCTURAL_AUDIT.csv
- Session 31–37 row-level non-corpus adjudication CSVs
- B2_SESSION35_NONCORPUS_IDENTITY_KEY_RECONCILIATION.csv
- B2_RESIDUAL_UNCERTAINTY_AND_PROPOSED_EXCEPTION_REGISTER.csv

Checks performed:

- Exact 54/54 canonical non-corpus coverage and 54/54 B0 reconciliation keys.
- 54 unique row-level source-review keys across seven batches; expected distribution 14 + 6 + 6 + 6 + 6 + 6 + 10.
- 53 exact key joins plus one explicit Session35 Kalyani mapping (kalyani-university → university-of-kalyani).
- 183 HTTP(S) evidence URL references across 72 hosts; all 54 review rows contain a URL and an explicit 2026-11-28 check marker.
- All 54 rows contain primary-evidence text, next action, confidence and canonical_or_assignment_change=NONE.
- Zero malformed evidence URLs, empty coverage evidence references or source-file pointer errors.
- Two preserved display/taxonomy variations: Chandannagore's canonical membership taxonomy versus its session category label; and University of Burdwan versus The University of Burdwan. Neither is rewritten.

**Qualification:** the 183 URLs are references recorded by Sessions 31–37. B2-D validates their syntax and provenance linkage; it does not represent 183 new live fetches. This result proves source-review record coverage, not 54 legal-identity decisions, 54 distinct hosts, 54 live recruitment feeds or current route completeness.

## 3. Historical 214 parser-register recovery

The targeted B0 recovery package contains:

- recovered_snapshot/apexia_synthesis/data/authorities.json — exact historical JSON source.
- historical_214_parser_register.csv — derived review view.

The exact JSON SHA-256 is 14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27.

The B2-D validator independently confirms:

- 214 JSON records, 214 CSV records, 214 unique slugs and 214 unique hosts.
- JSON/CSV slug, host, name and parser fields agree 214/214.
- JSON SHA-256 matches the recorded reproduction hash.
- The 214 historical slugs and hosts match the 214 current origin=corpus rows exactly.
- B2-B's 214 historical comparison rows show 214/214 host, name and source-URL matches.
- The B2-B current legal-identity evidence status remains UNVERIFIED for all 214.
- Historical parser distribution: 101 custom, 91 nic, 22 s3waas.

### Senior interpretation

The historical 214 parser register is now **recovered as a source artifact with qualified provenance**. This supersedes earlier recovery notes that said the 214 register itself was unavailable. It does not create a detailed P4/M5 family crosswalk, prove current legal identity, create runnable reader profiles, or adjudicate the original 13+2 disputes.

The older Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx and Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx contain stale statements that the historical 214 register was missing. The later targeted B0_214_Parser_Recovery_Evidence.xlsx records the recovery, exact JSON hash, original corpus provenance and exact 214-host cohort. Only the old "214 register missing" statement is superseded. The four original dispute/configuration artifacts below remain missing.

This does not change the already-recorded B0 R2 source-recovery acceptance with qualifications, B2-B acceptance, any canonical row, reader-family assignment, or global G-02/CF-M5-07/M5 gate.

## 4. Standalone workbook and recovery-artifact examination

Four separately preserved XLSX files were opened and scanned read-only:

1. B0_214_Parser_Recovery_Evidence.xlsx — 10 worksheets.
2. B0_54_NonCorpus_Senior_Review.xlsx — 3 worksheets.
3. reference/Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx — 16 worksheets.
4. reference/Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx — 9 worksheets.

The scan covered 38 worksheets and produced 110 candidate rows. Candidate matches are discovery leads only; the workbook Recovery Ledger and disposition rows were reviewed separately. Full hashes, row counts and priority candidate rows are in B2D_SOURCE_REVIEW_AND_WORKBOOK_RECOVERY_AUDIT.md.

The recovered B0 package does not contain these original artifacts:

- family_reconciliation.json
- adjudication_register.json
- db_watch_config.json
- host_profiles.json

The later B0_214 workbook explicitly says the full 443,860,271-byte workspace archive was not copied into the evidence package because it also contained unrelated/private files; only relevant hash-manifested files were selectively extracted. Do not request or circulate the full archive if the four relevant source files can be supplied separately.

The recovered 214 JSON/CSV, the 20-file corpus provenance, the 62-row reconstruction, the 54 reviews and the 19/44 later differences are not substitutes for the original 13+2 dispute records.

## 5. Residual dispositions

| Residual | Current state | B2-D effect |
|---|---|---|
| R-001 — original 13 family disputes | BLOCKED | Original row IDs, definitions, compared values and source pointers not recovered |
| R-002 — original 2 listing disputes | BLOCKED | Original rows, URLs, compared values and source pointers not recovered |
| R-003 — 268-wide identity adjudication | NOT_ADJUDICATED | 54 reviews and 214 historical continuity matches do not close 268 legal identities |
| R-005 — 54 non-corpus review subset | SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS | Coverage/evidence integrity structurally checked; no canonical changes |

No original dispute rows, IDs or decisions are invented. The owner-approved replacement method accepts only a bounded recovery/disposition record, not a substantive exception or waiver of the unresolved disputes.

## 6. Acceptance criteria and blocker

B2-D bounded acceptance criteria under the owner-approved replacement method:

1. The 54-row source-review integrity checks remain reproducible on the final candidate SHA.
2. The 214 historical parser register remains hash/key/cohort verified with all current legal-identity statuses explicitly UNVERIFIED.
3. Exactly 15 new recovery-disposition cases are recorded: 13 family + 2 listing, using new B2D-RF/B2D-RL IDs and no invented original values.
4. Every original ID, definition, compared value, source pointer and individual decision remains explicitly NOT_RECOVERED / UNKNOWN.
5. No replacement ID is mapped to the 19 family or 44 route discrepancy populations, or to any other denominator.
6. Deterministic validator and focused tests pass on the exact PR head; the prior 54-row integrity audit also passes.
7. Senior review and all project-control/session archive updates are complete.

**Disposition:** B2-D may be marked COMPLETE_WITH_QUALIFICATIONS as a bounded evidence/recovery-disposition deliverable only. The underlying historical disputes remain substantively unresolved: R-001/R-002 stay OPEN/BLOCKED as carried-forward risks. This method does not pass G-02, close CF-M5-07, accept B2 overall, accept M5, or authorise B2-E automatically. B2 overall remains IN_PROGRESS / NOT ACCEPTED; G-02 remains FAIL; CF-M5-07 remains OPEN; M5 remains NOT ACCEPTED; B3 remains NOT READY / NOT STARTED; M6 remains CLOSED.

## 7. Next action

The owner approved Option 2 on 2026-11-28. The replacement method, 15-row recovery-disposition register, validator and tests are now recorded in this folder. Reopen only if an authentic original artifact or independently verifiable archival source is supplied; preserve the replacement record and append the recovered original mapping separately.

No canonical, assignment, source URL, host, reader, route, application, database, migration, security, deployment or production changes are authorised by B2-D.


## 8. Owner-approved replacement disposition (Session 58)

See `B2D_REPLACEMENT_DISPOSITION_METHOD.md` and `B2D_REPLACEMENT_RECOVERY_DISPOSITIONS.csv`. The 15 new IDs record source-recovery outcomes only; no historical dispute definition, compared value, original ID or individual decision is inferred. The 19/44 populations remain separate. This closes B2-D's bounded evidence/recovery-disposition work with qualifications, while R-001/R-002 remain unresolved and carried forward.


## 9. Exact-head validation receipt — Session 58

The owner-approved replacement method, 15-row register, validator and tests passed in GitHub Actions run [46155561898](https://github.com/eduapexia-hub/apexia/actions/runs/46155561898) on implementation candidate `7b9d5a6b3a436f0b25f6ebbee6491bbe317393cf`: existing B2-D audit + 8 tests PASS; replacement validator 15/15; replacement tests 5/5 PASS. The run was successful. Project-control/archive reconciliation was subsequently committed without changing the B2-D validator, register or method criteria.
