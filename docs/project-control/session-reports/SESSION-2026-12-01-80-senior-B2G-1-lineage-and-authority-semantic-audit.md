# Senior Session 80 — B2G-1 lineage and authority semantic audit

**Date:** 2026-12-01  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Working branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Session start branch head:** `b7a370b80649247b3dd0b2b4786264491fd88053`  
**Branch head after implementation/documentation updates, before this report:** `550e419c0ec5e70e723cf289553f3d864fc3935c`  
**Validated data snapshot:** `d8cad70001b9a48d4de221022497d0d78c292a06`  
**Owner-run corrected validator snapshot:** `2d99a2d9607f6d31f8e29af0a4d99e2aa9756231`

## 1. Governance and continuity

Recovered and reviewed the project master developer prompt from the Library, project-control README, roadmap, work register, decisions, evidence index, blockers, acceptance gates, session archive and Sessions 77–79. Verified PR #15 remains open/draft/unmerged and its head branch is the B2G-1 work branch. No merge, production branch update or deployment was performed.

Existing non-negotiable boundaries retained: ₹0 spend; no paid services; no production/Supabase/database/schema/secrets/Actions/billing/deployment changes; no canonical data edits without explicit owner approval; no inferred URLs or relationship edges. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. B2F/M5 remain unaccepted.

## 2. Historical source-lineage reconciliation

### Exams
- 35/35 current exam records map by normalized name to the 35 historical recovered exam records.
- All 35 historical records have one or more `sourceRows[]`; 56 source-row references total (32 in `1stSearch__CSV.pdf.txt`, 24 in `2search__CSV.txt`); historical `unmappedRows` is empty.
- 35/35 exams still have null public `source_url`. These internal research-corpus references are not official first-party evidence.
- All 35 exams have at least one linked authority-level URL candidate across 59 `exam_authority` edges. A 59-edge discovery matrix was added at `docs/b2g/B2G-1_EXAM_SOURCE_ROUTE_CANDIDATES_2026-12-01.csv`; those are authority landing routes, not exam-specific source proof.

### Posts
- The 348-row historical provenance ledger reconciles to the 348 current public post slugs.
- 321/348 have an internal corpus trace: 263 W2-source-line, 50 M1-exact, 5 M3-token-set and 3 M2-normalised.
- 27/348 remain explicitly UNTRACED: 14 have no matching line in the 20-file corpus and 13 matched only through an alias, not as a designation on the source line. The separate `untraced_posts.csv` matches the exact 27-row set.
- 348/348 current public post rows still have null `source_url`. Internal corpus trace is not first-party official verification.

Full evidence and qualifications are recorded in `docs/b2g/B2G-1_SOURCE_LINEAGE_AUDIT_2026-12-01.md`.

## 3. WB-DA register evidence

Historical `registers_m1.json` contains eight originally named WB-DA members; those eight match the current `named=8` subset. Current `total=21` and `members=21`. The official UDMA history page enumerates 21 Development Authority names and all 21 current WB-DA member names match after normalisation. The source extraction and exact row-to-slug mapping are captured in `docs/b2g/evidence/wbda-udma-source-2026-12-01.json` (evidence ID `B2G1-EV-WBDA-001`), source URL `https://udma.wb.gov.in/bengali/history`, capture date 2026-12-01, page footer last updated 2025-10-10.

Qualification: the same page narrative says “21 other Development Authorities” after describing KMDA, while the enumerated table lists 21 names including KMDA. Do not infer an unqualified statewide total of exactly 21. The 13 research-added `relations.research_added_evidence` rows still have null canonical `evidence_url` pointers even though the separate evidence capture maps all 13 identities to the official list. F08/F12 are RESOLVED WITH QUALIFICATIONS; row-level evidence linkage/trust remains under F02.

## 4. Department population reconciliation

The shorthand 50/46/47 comparison was not apples-to-apples:
- 50 `jobs.department` DB rows; recovered `seed_departments.py` contains 50 curated tuple entries (count corroboration only, not row identity proof).
- 46 `jobs.authority` rows with `category='departments'`.
- 53 IGOD department discovery observations.
- 40 historical corpus blocks (37 plus 3 W1 additions).
- Prior 47 handover count remains untraced to an exact row population.

These are distinct populations. No read-only row-level export of the exact 50 department identities/endpoints was available. Departments and `post_department` remain withheld. F10 stays OPEN WITH POPULATIONS DISTINGUISHED.

## 5. Exam-authority semantic audit — high-priority new finding

All 59 current `exam_authority` edges use role `conducting`. Official-source review documented:
- `coop-bank` currently points to the Municipal Service Commission; the Co-operation Department identifies WEBCSC as a statutory body, and Co-operative Societies Rules distinguish vacancies reported to the Co-operative Service Commission. The broad record may need cycle splitting because not every cooperative vacancy is Commission-governed.
- `gp-ps` currently points to DLSA South 24 Parganas and WBSLSA; the P&RD Department's 2023 order establishes district-level selection committees for Gram Panchayat/Panchayat Samiti/Zilla Parishad recruitment.
- `power-je`/`power-oe` point to WBERC and WBSEDCL, while WBERC's statutory functions are regulatory and the official WBSETCL careers page lists JE (Electrical) Gr-II and Office Executive; WBSEDCL separately lists its own JE (Electrical) cycle.
- Four Calcutta High Court records mark the Formflix application portal as `conducting`, although the authority record identifies it as an application portal.

Detailed evidence, current edges and proposed treatment are in `docs/b2g/B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md`. F07 is elevated to HIGH / OPEN. The validator now warns when all exam-authority edges use `conducting`. No canonical relationship was changed; an exact cycle-level patch requires owner approval and a reviewed role vocabulary.

## 6. F15 — static CSV exporter implementation

Added `app/jobs/_gen/static-csv.mjs` as a guarded in-repository exporter for the five legacy static CSV projections. Default `--check` mode is read-only and compares exact bytes. Write mode requires both `--write` and `--confirm-static-csv-overwrite`. Neither mode was run in this session; F15 is IMPLEMENTED / AWAITING OWNER-RUN CHECK. No CSV was written.

## 7. Validator changes and runtime state

Enhanced `app/jobs/_tests/assert-b2g1-data-foundation.mjs` to check:
- 35 exam records against 56 historical internal source-row references;
- all 348 post slugs against the 321/27 provenance ledger and explicit untraced set;
- WB-DA historical eight-name subset and all 21 member names against the official UDMA evidence capture;
- all-conducting exam-authority role semantics as a warning.

Session 79's owner-run full validator remains valid for the previous version: 14 checks passed, 4 warnings, 0 failures, exit 0. **The enhanced Session 80 version has not yet been run by the owner.** The new static exporter also awaits a read-only owner run. No new runtime pass is claimed.

## 8. Findings disposition

- F07: HIGH / OPEN — all-conducting exam-authority role semantics and confirmed misassignments.
- F08/F12: RESOLVED WITH QUALIFICATIONS — WB-DA named subset semantics reconciled; all 21 names match UDMA table; total wording and canonical evidence links qualified.
- F09: RESOLVED BY SESSION 79 RUNTIME PASS — applies to the Session 79 validator version.
- F10: OPEN WITH POPULATIONS DISTINGUISHED — no row-level 50-department export; departments remain withheld.
- F15: IMPLEMENTED / AWAITING OWNER CHECK — guarded static exporter added.
- F02/F03/F04/F05 and other findings remain open as recorded.

## 9. Changes and safety

Documentation/evidence and offline validation code only were changed on the B2G-1 task branch. No canonical `authorities.json`, `exams.json`, `posts.json`, `registers.json`, `relations.json`, CSV download, generated output, database, Supabase, schema, secret, Actions workflow, billing, production or deployment was changed. No source URL or exam/post/vacancy relationship was invented. PR #15 remains DRAFT / OPEN / UNMERGED. B2G-1 remains IN PROGRESS / NOT ACCEPTED; B2G-2 is not activated.

## 10. Next actions

1. Owner-run the read-only static CSV check and enhanced offline validator against the current snapshot. See the exact Termux patch-and-run command in the Session 80 handover.
2. Obtain a read-only row-level export for the 50 department rows and endpoints; keep departments withheld.
3. Complete primary-source evidence for all 35 exams and 348 posts; investigate the 27 untraced posts separately.
4. Complete the exam-authority role vocabulary and exact cycle-level relation diff; request owner approval before changing canonical edges.
5. Review seven notice/vacancy records and establish vacancy-post links only from readable official attachments.
6. Attach the WB-DA official source pointer to canonical research-added relation rows only after explicit owner approval; preserve the page count qualification.
7. Complete data contract approval, consumer compatibility, evidence/trust projection, exporter runtime check and rollback plan.
8. Reconcile every B2G-1 acceptance gate; obtain a senior/owner decision before sealing or starting B2G-2.


## 11. Vacancy/post and notice-state reconciliation addendum

Reviewed all seven notice/vacancy records against official district and department pages and accessible official PDFs. The official CMOH/Samiti/1039 PDF lists four Purulia Health roles (two Medical Officer–AYUSH MIHT variants, Pharmacist–RBSK, Staff Nurse–RBSK) and identifies the District Level Selection Committee, Purulia. The official CMOH/Samiti/990 PDF lists eight AYUSH roles (three MPW variants, two Ayush Doctor variants, LDC, Accountant, Data Entry Operator) and also identifies the District Level Selection Committee, Purulia.

A candidate set of **12 vacancy_post edges across five vacancies and seven candidate new post identities** is documented in `docs/b2g/B2G-1_VACANCY_POST_RECONCILIATION_2026-12-01.md`. No edge or post was added. `vac-003` (Purulia BCW&TDP Memo 3158) and the original Bankura AYUSH Memo 5863 referenced by cancellation `vac-005` remain unresolved because the official attachments could not be read. `vac-006` has an exact existing post-title candidate (`additional-inspector-bcw-td`); `vac-004` has existing Pharmacist/Staff Nurse candidates plus a new specific AYUSH-MIHT role; `vac-007` has existing LDC/Accountant candidates plus new AYUSH Doctor, MPW and Data Entry Operator identities. `vac-001` and `vac-002` require new Counsellor, House Father and Protection Officer identities.

Two post department contexts conflict with the official notices:
- `staff-nurse` currently points to UDMA, but the CMOH/Samiti/1039 source is a Health & Family Welfare recruitment.
- `additional-inspector-bcw-td` currently points to Animal Resources Development, but the Bankura notice is BCW & TD.

The internal `post_department` table has 238 DB rows but 0 public rows; a read-only row-level export is required before changing these assignments. No canonical change was made.

## 12. F16 — notice-state freshness

`relations.meta.exported_on=2026-11-22`. `vac-007` has official end date 2026-11-19 but stored `public_state=closing-soon`, already stale at export. `vac-006` has end date 2026-11-26 and `public_state=open`, valid at export but expired by the 2026-12-01 audit date. The enhanced validator now warns about notice states already stale at the dataset export date. F16 is MEDIUM / OPEN; confirm whether `public_state` means state-at-export or current state, and audit consumers before any owner-approved update.

The validator now has an additional notice-state warning category. Its Session 80 enhanced version still requires owner-run Termux execution. Session 79's 14-check PASS remains limited to the prior validator version.

## 13. Updated next actions

1. Owner-run the read-only static CSV check and enhanced offline validator using `docs/b2g/B2G-1_SESSION80_TERMUX_HANDOVER.md`.
2. Obtain a read-only row-level export for the 50 department rows and 238 `post_department` edges.
3. Prepare the exact owner-approval patch for the 12 candidate vacancy_post edges and seven new post identities, after resolving department context and role semantics; leave vac-003/vac-005 unmapped until source attachments are readable.
4. Resolve F16 `public_state` semantics and consumer usage.
5. Continue first-party exam/post source coverage and authority-role reconciliation; then complete contract, compatibility, trust and rollback gates.

## 14. PSC exam content/cycle semantic review addendum

A targeted primary-source review of the 12 PSC-linked exam rows found six records requiring correction or cycle separation:
- `sae-psc`: current title says Sub-Assistant Engineer, but its own post list and official Advt. 09/2022 identify Junior Engineers (Civil/Mechanical/Electrical); the official written paper is engineering-only, not GK/English.
- `mvi`: the current row combines the 2019 Motor Vehicles Inspector (Non-Technical) cycle and 2024 Motor Vehicle Inspector (Technical) cycle.
- `icds-supervisor`: current title omits Female Only and AWW/CW scope; current generic prelims/mains sequence is not established by the primary sources reviewed.
- `kps`: original Advt. 04/WBSSC/2016 was conducted by WBSSC; PSC later finalized it. The judgment records 150 written marks (Part I 120 MCQ, Part II 30 English précis) followed by interview; the current graph omits WBSSC and the subject variants do not capture this structure.
- `misc-services`: the official 2024 detailed advertisement lists 19 post categories; the current row contains only two partial post lists.
- `forest-service`: the official 2018 cycle title includes both West Bengal Forest Service and West Bengal Sub-Ordinate Forest Service; current title omits the latter.

The full evidence and proposed treatments are in `docs/b2g/B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`. F03 remains HIGH / OPEN. The enhanced validator now warns for these six PSC-linked rows. No canonical exam or relation was changed. The targeted review covers 12 PSC-linked records only; all remaining exam records still need source verification.

## 15. External official-source evidence for internally untraced posts

The internal corpus result remains 321/348 TRACED and 27/348 UNTRACED. A separate first-party source ledger now has source records for 16 of those 27 internally untraced rows: 12 exact VERIFIED and four PSC service-role aliases marked REVIEW_REQUIRED for identity/title normalization;
- Three Child Helpline roles (Child Helpline Administrator, Project Coordinator, Counselor) from Government of West Bengal DCRT/SCPCR Memo 1273/CRT dated 04-08-2023.
- Four school-teaching roles: Assistant Teacher Primary (WBBPE), Assistant Teacher Secondary IX-X, Higher Secondary XI-XII and Upper Primary (WBSSC).
- Three college-service roles: Assistant Professor (WBCSC Ad 1/2026), Principal (Ad 2/2024) and Librarian (Ad 1/2024).

Two further official sources verify Junior Engineer (Electrical) Grade-II at WBSETCL (REC/2026/04) and Senior Accountant at WBHIDCO (notice dated 04-09-2025). The exact source URLs, memo/date details and scope notes are in `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`. Fifteen of the 27 internally untraced posts still lack external source evidence. All 348 public `posts.json.source_url` fields remain null; no canonical post row was edited. The enhanced validator now structurally validates the external source ledger and reports its coverage.
