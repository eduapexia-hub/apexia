# Senior Session 306 — B2G-7.2 semantic review and source-locator correction (2026-12-07)

## Task and governing scope
Continued the owner-approved Session 305 follow-through: senior-owned structural/semantic review of the published source extracts, crosswalk and residual package. Read Library `ApexJobMasterGPT.md` v2.0, archive README, current state, Session 305 report, Session 304 owner decision packet and Session 303 candidate reconciliation. Work remained $0 and documentation/evidence-only. No new source acquisition, downloads, source-byte custody, candidate adjudication, denominator freeze, canonical data/schema/overlay/app/DB/runtime/Actions/secrets/deployment/billing/merge/production action.

## Repository bootstrap
- Repository: `eduapexia-hub/apexia`.
- Development branch: `senior/b2g-1-data-foundation-2026-12-01`.
- Starting HEAD verified by comparing the live branch with the recorded checkpoint: `a416e7967b7c4500433e2569b61f43025cbcf54b` (identical; zero ahead/behind).
- PR #15 live metadata rechecked: OPEN / DRAFT / UNMERGED; 2,924 commits, 1,107 changed files, 56,475 additions and 8,606 deletions at this checkpoint. No PR lifecycle action.
- No local checkout or local working-tree state was available or claimed.

## Semantic review findings

### 1. Purba Medinipur source URL typo — corrected
The Session 305 extraction CSV contained two malformed source URLs: `PURBA-02` (English Stenographer) and `PURBA-04` (Group D) used `cdnbbsr.s3waas.gov.cn`. The canonical issuer PDF URL in the source-pass register and the other Purba rows uses `cdnbbsr.s3waas.gov.in`. Directly opening the `.gov.in` URL succeeded and identified the Office of the District Recruitment Committee, Purba Medinipur District Judgeship, Employment Notification 01/DRC/Purba Medinipur dated 30 January 2025; the PDF viewer exposed 10 pages and the post-wise scheme at PDF pages 4–6. Opening the mistyped `.gov.cn` URL failed. Corrected exactly those two URL cells; no excerpt, page locator, normalized outline, status or qualification was changed. This is a locator correction to an existing extract, not a new source or a candidate mapping decision.

### 2. Extract content and limits
- Purba rows: four distinct posts (LDC, English Stenographer, Process Server, Group D) remain separate; page/section locators align to §5 on PDF pages 4–6. The source text retains issuer spellings such as “Grammer”; no silent editorial correction was made to source-verbatim text.
- City Civil rows: Stenographer Group B and Group D remain distinct posts under City Civil Court Employment Notification 01-2024. Session 305 records that the official seven-page PDF was opened and pp.2–3 inspected. This review did not independently re-open the City Civil locator because the current reader returned an access error; no stronger source-custody or fresh-authenticity claim is made.
- WBSSC Special Educator row remains a selection-scheme extract only; detailed subject syllabus is not established and the external host is not proven issuer-controlled.
- P&RD Secretary GP row remains content-extracted with Azure Blob issuer control unverified.
- No original source bytes were retained or hashed in Session 305 or this review. Page counts are viewer observations only.

### 3. Candidate crosswalk / denominator guard
Reconciled Session 305's 12-row NP-to-ACQ/candidate crosswalk against the Session 303 provisional association file. NP-11 still associates ACQ-07/08 and provisional B4C-066/067; NP-12 associates ACQ-06/17 and provisional B4C-050–055 plus B4C-066/067. The repeated B4C-066/067 links are explicitly recorded in Session 303 as overlapping court-family leads, not as adjudicated mappings. Session 305 correctly says to maintain Bankura 01-2024, Purba Medinipur 01/DRC 2025 and City Civil Court 01-2024 as separate issuer/cycle records and not double-count. No candidate mapping, overlay status, source/cycle association or denominator was changed.

### 4. Remaining semantic/source gaps
Bankura original scheme remains inaccessible; WBSSC NTS originating notice and detailed post-wise scheme remain open; MVI Technical and Non-Technical detailed schemes remain separate and unresolved; Audit & Accounts 10/2024 scheme remains absent; HRB Pharmacist original remains unopened; WBMSC originals remain blocked/not surfaced; P&RD host control remains unproven; KPS exact cycle remains unresolved; HRB medical candidate/post mapping remains unresolved; WBSSC Special Educator detailed subject syllabus remains absent. The 69-row matrix is a candidate/lead inventory, not a recruitment-cycle denominator; family and custody counts are different populations.

## Change made and QA
- Updated `docs/b2g/B2G-7.2_RESIDUAL_OFFICIAL_SCHEME_EXTRACTS_2026-12-07.csv`: corrected exactly two `.gov.cn` host typos to the verified `.gov.in` host.
- Quote-aware CSV parser run in-memory on the corrected content: 9 total rows (header + 8 records), 8 columns each, no malformed quoting; all four Purba rows now use the same `.gov.in` canonical document host. This is structural validation of the edited CSV, not an automated repository test or independent review.
- No other extraction field or crosswalk row changed.
- No junior task was assigned or submitted; review was senior-owned. This is not independent review by a separate reviewer.

## Disposition
**Session 306 semantic review: COMPLETE WITH QUALIFICATIONS for the bounded documentary package.** The two URL locator defects are corrected. Candidate associations remain provisional; no candidate adjudication, denominator freeze, source-byte custody, source authenticity hashing, full syllabus completeness or independent review is claimed.

B2G-7.2 remains **IN PROGRESS / NOT SEALED**. Source-byte custody and detailed syllabus coverage remain PARTIAL/OPEN; recruitment-cycle and syllabus denominators remain NOT FROZEN; independent review remains OUTSTANDING. B2G-7.1 remains owner-accepted/sealed with qualifications. B2-F G-11 remains DEFERRED. M5 remains NOT ACCEPTED; M6 remains GATED. PR #15 remains OPEN / DRAFT / UNMERGED.

## Next action
Prepare a reviewer-ready independent-review packet containing the corrected extract CSV, source-pass register, both NP/ACQ crosswalks, Session 305/306 reports, exact locator correction and unresolved-gaps checklist. A separate reviewer must verify source excerpts and candidate-to-cycle mappings against original issuer documents before any 7.2 seal or denominator decision. Do not reopen accepted 7.1 or deferred B2-F G-11 absent a material contradiction or invariant break.
