# B2G-1 — Historical source-lineage and denominator reconciliation

**Audit date:** 2026-12-01  
**Working branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Scope:** Read-only reconciliation of the committed public exam/post records against the recovered historical research corpus and register evidence. No canonical data was changed.

## 1. Executive disposition

This audit distinguishes three different evidence levels:

1. **Historical internal-corpus trace:** a current row can be mapped to a recovered research file/row or line. This proves where the internal research corpus recorded the designation; it is not first-party verification.
2. **First-party official-source verification:** an official issuing-authority page, notice, PDF or archive supports the identity and relevant factual fields. The current public exam/post rows do not yet have this evidence attached.
3. **Untraced:** no exact single-line/corpus trace was established under the historical W2/M1/M2/M3 rules; aliases or token presence alone do not upgrade the row.

The recovered internal corpus materially improves lineage visibility, but **first-party source verification remains 0/35 exams and 0/348 posts through the current `source_url` fields**. Do not add guessed URLs or promote internal research traces to VERIFIED.

## 2. Exams — all 35 have historical corpus row references

Current `public/data/jobs/exams.json` contains 35 records. Each record maps by normalized exam name to the corresponding record in the recovered historical file:

`docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/exams.json`

Observed result:
- 35/35 current exam names map to the 35 historical canonical exam records.
- All 35 historical records have at least one `sourceRows[]` reference.
- 56 source-row references in total: 24 in `2search__CSV.txt` and 32 in `1stSearch__CSV.pdf.txt`.
- Historical `unmappedRows` is empty.
- Current exam `source_url` remains null for 35/35 records.

The source files are part of the recovered research corpus, not proof that an issuing authority published the current stages, subjects or post coverage. The 56 row references establish internal discovery lineage only. Each field still requires an official primary source and a field-level evidence record before publication as verified. All 35 exams do have at least one associated authority-level `source_url` candidate across 59 `exam_authority` edges; a 59-row discovery matrix is preserved in `B2G-1_EXAM_SOURCE_ROUTE_CANDIDATES_2026-12-01.csv`. These are authority landing routes, not exam-specific evidence. All 59 current edges use the role `conducting`; semantic review has found high-risk misassignments and is recorded separately in `B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md`.

## 3. Posts — 321 internal traces and 27 explicitly untraced

Historical artifacts:
- `docs/w2/post_provenance.csv` — 348 provenance rows; blob SHA `e7e7ad489246606dfbf2889f244de5674b49e467`.
- `docs/w2/untraced_posts.csv` — explicit 27-row untraced register; blob SHA `a433fe36bc624e4f6a05c21e4e562fe3601b642e`.
- `docs/m4/evidence/reconciliation/db_posts.json` — historical 348-row DB export.
- `docs/m4/evidence/reconciliation/post_reconciliation.json` — ID-level reconciliation output.

Counts in `post_provenance.csv`:
- **321/348 TRACED** to a historical corpus source file and line/match record:
  - 263 `W2-source-line`;
  - 50 `M1-exact`;
  - 5 `M3-token-set`;
  - 3 `M2-normalised`.
- **27/348 UNTRACED** under the historical trace rules. The separate `untraced_posts.csv` matches this exact 27-row set.
- Of the 27 UNTRACED rows, 14 have no matching line in the 20-file corpus and 13 matched only through an alias; the alias designation itself is not on the matching line. The separate untraced ledger labels all 27 as “all tokens present but not on one line (wording differs)”. These remain UNTRACED; token presence or an alias-only match is not exact evidence.
- All 348 current public post slugs match the historical 348-row DB export population one-to-one, but that identity match alone does not establish official-source correctness.
- Current public `source_url` is null for 348/348 posts.

Therefore, 321 rows have internal corpus traceability, not first-party verification. The 27 explicitly untraced rows remain a distinct unresolved subset. No source URL is to be inferred from `source_file`, `authority_label`, `exam_hint` or a matching alias.

### 3.1 External official-source verification of internally untraced posts

A separate official-source audit has source records for 21 of the 27 rows that remain UNTRACED in the historical 20-file corpus. These are:
- Three Child Helpline roles — Child Helpline Administrator, Project Coordinator and Counselor — in Government of West Bengal DCRT/SCPCR Memo 1273/CRT dated 04-08-2023: https://dcrtrecruitment.in/public/notices/1273_CRT_04_08_2023.pdf (PDF lines 33–39 and 56–60).
- Four school-teaching roles — Assistant Teacher Primary (WBBPE 2025 PDF), Assistant Teacher Secondary IX-X, Higher Secondary XI-XII and Upper Primary (official WBSSC recruitment/rules page): https://wbbpe.wb.gov.in/file/d5d7c9af-8475-4ec2-9448-1ca3b99dace6.pdf and https://www.westbengalssc.com/otr/recruitment/.
- Three college-service roles — Assistant Professor (WBCSC Ad 1/2026), Principal (Ad 2/2024) and Librarian (Ad 1/2024): https://www.wbcsconline.in/.
- One WBSETCL post — Junior Engineer (Electrical) Grade-II, Employment Notification REC/2026/04: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf.
- One WBHIDCO post — Senior Accountant, official recruitment notice dated 04-09-2025: https://www.wbhidcoltd.com/upload_file/b7863174468948a5fccdf19410504328.pdf.
- Four PSC service-role aliases — West Bengal Audit and Accounts Service (Advt. 10/2024), WBCS Executive Group A, and West Bengal Legal Service (Advt. 28/2018): https://psc.wb.gov.in/notification_announcement.jsp and https://psc.wb.gov.in/Download?param1=An_20241207150313_IndicativeAdvertisementNo.10_2024.pdf&param2=advertisement and https://psc.wb.gov.in/Download?param1=20210129230812_list_wbls_18.pdf&param2=advertisement.
- Four additional identity/scope-review rows: combined Assistant Teacher IX-X/XI-XII (WBSSC), LDA/LDC alias (PSC Clerkship Advt. 13/2023), generic Special Education Teacher (original WBSSC Memo 1702/7002/CSSC/ESTT/2025 for Upper Primary/Secondary/Higher Secondary; WBBPE separately recruits primary-school special educators) and Sub-Divisional Officer (WBCS service/posting scope).
- One candidate-only row: possible WBPDCL Senior Machine Learning Engineer; secondary discovery sources point to the official WBPDCL careers page, but the original official notice could not be retrieved.

Exact slug-to-source mapping is recorded in `B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`. This does **not** change the internal corpus count: 321/348 remain internally traced and 27/348 remain internally untraced. Of the 21 source-backed/candidate rows, 12 are exact role/source matches marked VERIFIED, eight require identity/scope normalization (REVIEW_REQUIRED), and one is a WBPDCL candidate-only lead; six of 27 have no external source record. The public `posts.json` `source_url` field remains null for all 348 rows pending cycle/identity review and owner approval.

## 4. WB-DA register — denominator field meaning reconciled with qualifications

The recovered historical source record is:

`docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/registers_m1.json`

Its `WB-DA` record contains exactly eight explicitly named development authorities. Those eight names match eight current authority names in the WB-DA member list. The current `public/data/jobs/registers.json` record has:
- `total = 21`: the stated total population;
- `named = 8`: the eight names explicitly present in the original source register;
- `members.length = 21`: the current expanded member list.

The 21 current member slugs comprise the original eight source-listed names plus 13 research-added development-authority entries represented in `relations.research_added_evidence`. The official UDMA page at `https://udma.wb.gov.in/bengali/history` enumerates 21 Development Authorities in its table (page lines 246–269); all 21 current WB-DA member names match that list after case/punctuation normalisation. A source extraction and row-to-slug mapping is preserved in `docs/b2g/evidence/wbda-udma-source-2026-12-01.json` (evidence ID `B2G1-EV-WBDA-001`). The page footer says last updated 2025-10-10; the capture/check date is 2026-12-01. This is first-party identity evidence for the enumerated names, with currentness qualified.

**Reconciliation:** `named` is not the number of current members and is not a completeness denominator. It records the original eight-name source subset. Those eight names match the eight current members retained from the historical source register. The other 13 names are independently present in the official UDMA enumerated list. The arithmetic `total=21` / `named=8` / `members=21` is therefore explainable as original named subset vs expanded member list.

**Qualification retained:** the official page's narrative at lines 79–81 says the Department set up “the 21 other Development Authorities” after describing KMDA, while its enumerated table lists 21 names including KMDA. This internal source wording could imply 22 total; do not use the page alone to assert a definitive statewide denominator of exactly 21. Also, the 13 `relations.research_added_evidence` rows still have null canonical `evidence_url` values even though the separate evidence capture now maps them to the official list. Do not promote those null row-level evidence pointers or make unqualified completeness claims. Findings B2G1-F08 and B2G1-F12 remain RESOLVED WITH QUALIFICATIONS; canonical evidence-linkage/trust work remains open under F02.

## 5. Department counts — populations distinguished, exact row reconciliation still open

The earlier shorthand `50 / 46 / 47` compared counts that do not describe one demonstrated population:

| Count | Actual observed population | Evidence |
|---:|---|---|
| 50 | `jobs.department` DB row count in `docs/NUMBERS.json` / `relations.json.meta.db_counts.departments` | DB count query metadata; recovered `seed_departments.py` contains 50 curated tuple entries |
| 46 | `jobs.authority` rows where `category='departments'` | `docs/NUMBERS.json` count query |
| 53 | IGOD `Departments` discovery observations | `docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv` has 53 data records |
| 40 | Department blocks in the historical corpus arithmetic (37 Ecosystem C Section B blocks + 3 W1 additions) | `docs/NUMBERS.json` |
| 47 | Prior handover count | No exact row-level source or matching population was identified in this audit |

These are different entities/universes: department-table rows, authority identities, directory observations and corpus blocks must not be expected to have identical counts. The 50 DB count matching 50 recovered seed entries is useful count-level corroboration, but not a row-by-row DB identity reconciliation. The prior 47 remains untraced.

**Disposition:** do not publish/unhide `relations.departments` or `post_department`. A read-only row-level export of the exact 50 `jobs.department` identities and their relation endpoints is still required to compare actual names/IDs against the seed and source universes. F10 remains OPEN WITH POPULATIONS DISTINGUISHED.

## 6. Export reproducibility — guarded exporter added; runtime check pending

Added `app/jobs/_gen/static-csv.mjs` to the B2G-1 branch as a replacement, in-repository path for the five legacy static CSV projections:
- `authorities.csv`
- `exams.csv`
- `posts.csv`
- `notices.csv`
- `registers.csv`

Default invocation is read-only:
```sh
node app/jobs/_gen/static-csv.mjs --check
```

It rebuilds the five declared projections in memory from committed JSON using the legacy `cell()` normalization and RFC-4180 writer, then compares exact bytes. It does not write in `--check` mode. A write requires both `--write` and `--confirm-static-csv-overwrite`; do not use either flag unless a separate regeneration decision is approved. This session did not run the exporter or modify any CSV. F15 is IMPLEMENTED / AWAITING OWNER-RUN READ-ONLY CHECK, not yet closed.

## 7. Validator enhancement

The offline validator has been extended to check:
- all 35 exam names against the recovered 35-row historical exam corpus and its 56 source-row references;
- all 348 post slugs against the 348-row provenance ledger, including the exact 321/27 traced/untraced split and the explicit untraced list;
- WB-DA's eight original source-listed names against the current 21-member list and the 13 research-added entries.

The prior Session 79 runtime PASS applies to the previous validator version. **The enhanced validator requires a new owner-run Termux execution before its new checks can be considered runtime-verified.** The full command remains read-only.

## 8. No-change and safety record

No canonical JSON/CSV, department export, vacancy/post relation, database, Supabase, production, schema, secret, build output, Actions workflow, billing or deployment was changed. No URL, post identity, exam fact, department row or vacancy-post edge was invented. The static exporter is guarded and was not executed in write mode.

## 9. Remaining acceptance work

1. Obtain and reconcile a read-only row-level export of the 50 `jobs.department` rows and `post_department` endpoints; keep public withholding.
2. Verify the 13 WB-DA research-added identities against official primary sources and attach field-level evidence; no inferred URLs.
3. Obtain first-party source evidence for all 35 exam records, including field-level support for stages/subjects/posts covered; preserve unverified status until then.
4. Obtain first-party source evidence for 348 posts; investigate the 27 untraced identities separately; no source URL invention.
5. Review the seven notice/vacancy records and any potential vacancy-post mappings against readable official notice attachments. Do not infer links from titles.
6. Run `node app/jobs/_gen/static-csv.mjs --check` and the enhanced full validator in Termux; record exact output and exit codes.
7. Complete the evidence/trust model, consumer compatibility review, data contract owner approval, and implementation/rollback plan.
8. Reconcile all acceptance gates and obtain a senior decision before any B2G-1 acceptance recommendation. B2G-1 is not sealed by this audit.


Remaining-post triage: the 11 rows without external source records are itemised in `B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md`. They comprise six co-operative posts without exact official notices, one composite school-teacher alias, one LDC alias, one generic special-education role spanning levels, one SDO posting/assignment and one ML Engineer with no first-party source found. Do not infer or merge them.
