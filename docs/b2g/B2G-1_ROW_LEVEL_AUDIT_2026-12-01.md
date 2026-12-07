## Session 80 remaining post triage

The 11 posts still without external source evidence are itemised in `B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md`: six co-operative roles lacking exact official notices; composite/alias or scope issues for combined assistant-teacher, LDC, special-education and SDO rows; and one ML Engineer with no first-party source found. All remain unverified; no canonical data changed.

## Session 80 external post-source verification addendum

Twenty-one of the 27 posts that remain UNTRACED in the historical internal corpus now have separate official source records: three Child Helpline roles (DCRT Memo 1273/CRT), four school-teaching roles (WBBPE/WBSSC) and three college-service roles (WBCSC). Twelve have exact role/source matches, eight have source evidence but require identity/scope review, one is candidate-only, and six of 27 still have no external source record. This does not change the internal lineage classification or the 348/348 null public `source_url` state. See `B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`. No canonical posts were edited.

## Session 80 PSC exam content/cycle addendum (2026-12-01)

Primary-source review of 12 PSC-linked exam records found six requiring cycle/title/content correction: `sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services`, `forest-service`. The official PSC sources identify a Junior Engineers 2022 exam rather than “Sub-Assistant Engineer”, separate MVI Technical/Non-Technical cycles, ICDS Supervisor Female Only for AWWs/CWs, KPS as originally WBSSC-conducted then PSC-finalized, 19 Miscellaneous Services 2024 post categories, and the combined Forest/Sub-Ordinate Forest Service 2018 exam. See `B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`. F03 HIGH / OPEN; no canonical changes.

## Session 80 vacancy/post and notice-state addendum (2026-12-01)

All seven notice records were checked against official district/department pages and accessible official PDFs. Twelve candidate `vacancy_post` edges across five notices and seven candidate new post identities are documented, but no canonical edges or posts were added. Two official attachments remain unreadable (`vac-003` Purulia BCW&TDP Memo 3158 and original Bankura AYUSH Memo 5863 for cancellation `vac-005`). See `B2G-1_VACANCY_POST_RECONCILIATION_2026-12-01.md`.

The official CMOH/Samiti/1039 and 990 PDFs list four and eight Purulia Health/AYUSH roles respectively and name the District Level Selection Committee, Purulia. Existing `staff-nurse` and `additional-inspector-bcw-td` department_slug values conflict with the respective Health and BCW & TD notice contexts. The hidden `post_department` DB table has 238 rows but public export has zero, so row-level reconciliation remains required.

Notice freshness: `relations.meta.exported_on=2026-11-22`; `vac-007` ended 2026-11-19 but remains `closing-soon` at export; `vac-006` was open at export (end 2026-11-26) but expired by audit date 2026-12-01. F16 MEDIUM / OPEN. Enhanced validator warns on states already stale at export.

## Session 80 addendum — historical source lineage and denominator reconciliation (2026-12-01)

- Exams: 35/35 current records map to 35 historical internal exam records and 56 source-row references; none has a first-party `source_url`.
- Posts: 348/348 current IDs reconcile to the historical DB-export population; the provenance ledger classifies 321 as internally traced and 27 as untraced. None has a first-party `source_url`.
- WB-DA: original source list has eight names; these match current `named=8`. Current `total=21` and `members=21`; 13 additional members are research-added with null evidence URLs. Semantics resolved with qualifications; 13 additions remain unverified.
- Departments: 50 DB department rows, 46 authority-category rows, 53 IGOD observations and 40 corpus blocks are distinct populations; prior 47 handover count remains untraced. No row-level DB identities were available; public department exports remain withheld.
- See `B2G-1_SOURCE_LINEAGE_AUDIT_2026-12-01.md` for evidence paths and limitations.

# Senior Session 74 — B2G-1 Row-Level Reconciliation Audit

**Date:** 2026-12-01  
**Task:** Continue B2G-1 data foundation reconciliation  
**Repository:** eduapexia-hub/apexia  
**Working branch:** senior/b2g-1-data-foundation-2026-12-01  
**PR:** https://github.com/eduapexia-hub/apexia/pull/15  
**PR state at start:** OPEN / DRAFT / UNMERGED; head 395bd43e838e73365089b34fe13c3f3e6cfc1ad3.

## Work performed

Fetched complete current JSON source arrays and paired CSV files from the B2G-1 branch, then ran read-only in-memory row-level checks for uniqueness, relation endpoints, duplicate edge tuples, date values, exam-authority assignments, register membership, vacancy-notice matching and JSON/CSV field parity. Inspected docs/NUMBERS.json, the historical 348-row post export, its reconciliation result, and the existing Jobs generator/feed-generator logic.

## Results

- Unique IDs: 268 authority slugs, 35 exam slugs, 348 post slugs, 4 register keys, 7 vacancy slugs and 7 notice keys. No duplicate populated authority hosts.
- No dangling endpoints or duplicate edge tuples across authority_post (380), exam_post (145), exam_authority (59), register_member (70) and notice_vacancy (7). All vacancy authority endpoints resolve; all 35 exam authority strings resolve and each exam has at least one conducting relation.
- All 7 notice-vacancy relationships match exactly one notice using the repository's memo/reference or no-memo title rule. Two Purulia notices share a truncated display slug but retain distinct notice keys and memo references.
- Register member arrays exactly match relation rows (70 members), but WB-DA total=21, named=8, members=21; denominator semantics remain unresolved.
- Strict JSON/CSV parity: authorities 5 whitespace-only differences; exams 41 substantive field differences (stages 25, subjects 12, posts_covered 4); posts 0 differences. Exam CSV parity is a confirmed blocker.
- Source coverage: all 35 exams and 348 public posts have null source_url. All 348 post slugs match the historical DB export, but the reconciliation separately lists 27 rows as untraced. Historical identity continuity does not establish first-party verification. Only 16 of 145 exam-post links carry a file/line evidence reference in the numbers record; public relation export omits those details.
- Department discrepancy remains 50 DB rows / 46 docs/NUMBERS.json category count / 47 prior handover; 37 corpus blocks + 3 W1 additions do not reconcile the row identities. Department exports remain withheld.
- Populated dates in the seven notice and seven vacancy rows pass strict calendar-date validation. vacancy_post remains 0; every vacancy has an empty posts array.

## Repository updates

Added the detailed audit to docs/b2g/B2G-1_DATA_FOUNDATION_RECONCILIATION.md, added findings F-11 (exam CSV parity) and F-12 (register denominator semantics), and updated the Session 74 report and project-control records. No canonical JSON/CSV source rows or application files were modified.

## Safety and execution boundary

No production or validation database access, no SQL, no schema/data migration, no canonical data edits, no secrets, no Actions run, no paid resource, no billing change, no deployment, no merge. The audit ran as an in-memory read-only diagnostic; it is not yet a committed reusable validator and no repository-local test suite was run. Codespaces remains prohibited as an unreliable mobile route.

## Disposition / next step

**B2G-1 remains IN PROGRESS / NOT ACCEPTED.** The exam CSV parity failure, provenance gaps, 27 untraced post rows, WB-DA denominator ambiguity, department discrepancy, and missing vacancy-post edges remain open. Next: create offline deterministic validators and regression fixtures, test them against an exact locally accessible snapshot without Actions, then specify versioned JSON/CSV contracts and a compatibility/rollback plan. Do not repair canonical records or regenerate public exports without a separately reviewed change plan and owner approval. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F and M5 remain unaccepted.
