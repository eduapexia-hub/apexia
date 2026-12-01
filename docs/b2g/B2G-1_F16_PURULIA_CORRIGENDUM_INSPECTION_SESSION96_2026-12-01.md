# B2G-1 F16 — Purulia Memo 1018 corrigendum inspection (Session 96)

**Review date:** 2026-12-01  
**Status:** Corrigendum retrieval/wording subtask RESOLVED; F16 overall PARTIALLY RESOLVED / OPEN.  
**Uploaded source:** `Purulia_copy.pdf` (5 pages; SHA-256 `d5f877d3a3a7854b475c3e2cfad883cff76e6c2ef32fd87ef1a4c0229dc9c3b4`).

## 1. Primary-source identity

The uploaded document contains the official Government of West Bengal, Department of Health & Family Welfare, Office of the Chief Medical Officer of Health, Purulia corrigendum on page 1 and the underlying recruitment notification on pages 2–5.

Corrigendum:
- Memo No. CMOH/Samiti/1018
- Date: 06.11.2026
- Heading: CORRIGENDUM NOTICE
- Refers to original recruitment notification Memo CMOH/SAMITI/990 dated 02.11.2026 for contractual posts under National AYUSH Mission, District AYUSH Samity, Purulia.

Original notice:
- Memo No. CMOH/Samiti/990
- Date: 02.11.2026
- Online applications: 05.11.2026 (10:00 hrs) to 19.11.2026
- Last date of online registration: 18.11.2026

## 2. Exact correction

Page 1 says that an inadvertent typographical error occurred in the Mode of Selection criteria for:
- Sl. No. 2: Ayush Doctor at Mobile Medical Unit — For Tribal Dominated Population.
- Sl. No. 5: Ayush Doctor — Lymphatic Filariasis.

It directs that the word **“BAMS”** appearing under the heading **Mode of Selection** against those posts shall be read as **“BHMS”**.

Page 2 and page 3 of the original notice independently show that the essential qualification for both Ayush Doctor posts is a graduate degree in Homeopathy (BHMS) from a recognised university. Their selection-score text contains the inconsistent reference to the “total BAMS examination”; the corrigendum corrects that reference to BHMS.

The corrigendum expressly says:
- All other terms and conditions of the Recruitment Notification remain unchanged.
- The corrigendum is an integral part of the original Recruitment Notification.

## 3. Date and notice-state impact

The original notice gives 05.11.2026–19.11.2026 application dates and 18.11.2026 registration deadline. The corrigendum contains no extension or replacement date and says all other terms/conditions remain unchanged. Therefore, retain the original dates. Memo 1039 remains a distinct notice and must not be merged into Memo 990.

The separate stale snapshot issue remains: Memo 990 ended 19.11.2026, while the dataset's `exported_on` is 22.11.2026 and its stored `public_state` is `closing-soon`. The corrigendum confirms no date extension, but does not define the application's `public_state` contract. Proposed correction remains `closing-soon` → `closed` on the exact internal notice row and public projection only, subject to owner approval and contract confirmation.

## 4. Source disposition

- **RESOLVED:** primary corrigendum content, memo identity/date, exact two-post scope and BAMS→BHMS correction.
- **RESOLVED:** no change to original application/registration dates is stated; all other terms remain unchanged.
- **OPEN:** semantic contract for stored `public_state`, owner approval for exact canonical correction, regenerated CSV parity and final pinned runtime validation.
- **No change:** no eligibility criteria, marks arithmetic, experience rules, age limits, remuneration, post count or other clauses should be modified on the basis of this corrigendum.

Official source page:
https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/

Official linked attachment URL:
https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17945590181881.pdf

Owner-provided PDF was inspected page-by-page; page 1 is the corrigendum and pages 2–5 are the original notice. This evidence note records the actual uploaded document's content and SHA-256; the official host's prior timeout is no longer a blocker to inspection.

## 5. Safety boundary

No canonical JSON/CSV, generated CSV, application code, database, Supabase, production, secrets, GitHub Actions, billing, deployment, PR merge or base branch was changed. No runtime tests were run. Do not apply the narrow public-state patch without explicit owner approval.
