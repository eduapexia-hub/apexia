# Senior Session 101 — Police recruitment exam-cycle reconciliation

**Date:** 2026-12-01  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting GitHub HEAD:** `6cdf8f47234bb37a33ee0296e638c2ff6c29d443`  
**Scope:** First-party source review of the combined `prb-constable` and `prb-si` exam records.

## Executive finding

The current `prb-constable` and `prb-si` rows combine distinct West Bengal Police (WBP) and Kolkata Police (KP) recruitment cycles. Their post scopes and examination schemes differ. They cannot safely be represented as a single undated cycle. F03 remains HIGH / OPEN. This session records evidence only; no canonical row, authority edge, source_url or public CSV was changed.

## 1. Constable recruitment — WBP 2024 vs KP 2024

### WBP Constables 2024

WBPRB's official applicant information identifies the drive as **Recruitment to the post of Constables in West Bengal Police - 2024**. It specifies one Written Examination (85 marks, OMR/MCQ) followed by PMT, PET and Interview. The Board's recruitment page and subsequent official notices separately record written result, PMT/PET and interview for this WBP 2024 drive.

Official sources:
- Applicant information and method: https://prb.wb.gov.in/uploads/recruitment/170963013450177.pdf
- WBPRB recruitment record: https://prb.wb.gov.in/recruitments/12bf94a84e003c37
- Written result / PMT-PET notice: https://prb.wb.gov.in/uploads/recruitment/176701633838740.pdf
- Interview notice: https://wbpolice.gov.in/writereaddata/wbp/Notice_ConstInterview.pdf

### Kolkata Police Constables/Lady Constables 2024

The official applicant information identifies a separate drive for **Constables & Lady Constables in Kolkata Police - 2024**. Its method is Preliminary Written Test (100 marks, qualifying) → PMT → PET → Final Written Examination → Interview. The final written examination is an additional stage absent from the WBP Constable 2024 scheme.

Official sources:
- Applicant information and method: https://wbprb.applythrunet.co.in/ApplicationDoc/Online_KPCons2024.pdf
- WBPRB recruitment record: https://prb.wb.gov.in/recruitments/6e50c07d61e0194f

**Disposition:** The existing combined `prb-constable` row must not merge these cycles or their stages. The cycle/post distinction is primary-source supported.

## 2. Sub-Inspector recruitment — WBP 2024 vs KP 2023

### WBP Sub-Inspectors 2024

The official applicant information names only **Sub-Inspector (Unarmed Branch)** and **Sub-Inspector (Armed Branch) in West Bengal Police - 2024**. Its sequence is Preliminary Examination (200 marks, screening) → PMT → PET → Final Combined Competitive Examination → Personality Test. The West Bengal Police Gazette's 2024 Combined Recruitment Rules independently identifies WBPRB as the recruiting agency and establishes the statutory recruitment method.

Official sources:
- Applicant information and method: https://wbpolice.gov.in/writereaddata/wbp/Information_ApplicantsSI2024.pdf
- 2024 Combined Recruitment Rules: https://wbpolice.gov.in/writereaddata/wbp/Poli2024040007.pdf
- WBPRB recruitment record: https://prb.wb.gov.in/recruitments/9b380303ea68fda3

### Kolkata Police SI/Inspectress/Sergeant 2023

The separate 2023 KP drive is titled **Sub-Inspector/Sub-Inspectress (Unarmed Branch), Sub-Inspector (Armed Branch) and Sergeant in Kolkata Police - 2023**. Its applicant information confirms the distinct Kolkata Police post set and the sequence Preliminary Examination → PMT → PET → Final Combined Competitive Examination → Personality Test. It specifies the KP cycle's own final examination papers and marks.

Official sources:
- 2023 applicant information and method: https://wbpolice.gov.in/writereaddata/wbp/Information_applicants_KP23.pdf
- WBPRB recruitment record: https://prb.wb.gov.in/recruitments/1ccd26097f52ee30
- WBPRB 2025 tentative exam schedule independently names the KP 2023 Final Combined Competitive Examination separately from the WBP 2024 SI Preliminary Examination: https://wbpolice.gov.in/writereaddata/wbp/WBPRB_tentativedates.pdf

**Disposition:** The existing `prb-si` row conflates at least WBP SI 2024 and KP SI/Inspectress/Sergeant 2023, with different service/post identities and cycle identifiers. Similar broad stages do not justify merging their exam definitions.

## 3. Model and evidence implications

1. Preserve WBP vs KP as separate authority/employer/recruitment scopes and attach exact advertisement/cycle IDs.
2. Separate Constable WBP 2024 from Constable/Lady Constable KP 2024; do not invent a shared scheme.
3. Separate WBP SI 2024 from KP SI/Inspectress/Sergeant 2023; retain the KP post variants only where the final official cycle notice supports them.
4. Keep the current canonical rows unchanged pending cycle-aware data-contract design, consumer review and explicit owner approval of an exact diff.
5. The 2024 WBP and KP constable schemes show a material stage difference (one written exam vs preliminary + final written); validator should eventually assert that a cycle-specific scheme cannot be silently combined.
6. Do not interpret recruitment-page event histories as a substitute for the detailed scheme when the exact scheme is not retrieved.

## Verification and safety

- GitHub source files were read from the active B2G-1 branch; official WBPRB/WB Police recruitment records and applicant-information PDFs were reviewed.
- No canonical data, relations, CSVs, app code, database, Supabase, secrets, Actions, billing, deployment, PR metadata or merge was changed.
- No Termux command or runtime test was run.
- F03 remains HIGH / OPEN; B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains blocked.
