# B1 Source Discovery — Batch 02: Six Universities Under Departmental Purview

**Checked:** 2026-11-26 (Asia/Kolkata)  
**Primary directory:** https://wbsche.wb.gov.in/universities  
**Status:** DISCOVERY EVIDENCE ONLY — no canonical data changed.

## 1. Directory scope and corpus comparison

WBSCHE separately lists six universities under the purview of the Department of Higher Education, in addition to its 31 State Universities, 11 Private Universities and one Deemed-to-be University:

1. Bidhan Chandra Krishi Viswavidyalaya (BCKV) — https://www.bckv.edu.in/
2. West Bengal University of Animal and Fishery Sciences (WBUAFS) — https://www.wbuafscl.ac.in/
3. The West Bengal National University of Juridical Sciences (WBNUJS) — https://www.nujs.edu/
4. Uttar Banga Krishi Viswavidyalaya (UBKV) — https://www.ubkv.ac.in/
5. The West Bengal University of Health Sciences (WBUHS) — https://www.wbuhs.org/
6. Aliah University — https://www.aliah.ac.in/

A name/slug search of the current 268-row `public/data/jobs/authorities.json` found no corresponding authority record for any of these six names. They are therefore a separate candidate population missing from the current corpus; do not silently append them to the 31 State University denominator.

The current corpus does contain MAKAUT and Murshidabad University as separate records, but it also contains a high-confidence host/identity mismatch involving `msduniv.ac.in` (see Section 4).

## 2. First-party recruitment/source-route findings

| University | First-party source / route | Senior finding | Evidence status |
|---|---|---|---|
| Bidhan Chandra Krishi Viswavidyalaya (BCKV) | https://www.bckv.edu.in/index.php/en/notice-board-en/recruitment | Official-domain Career/Recruitment index search result lists 2026 recruitment notices, including PRADAN recruitment process (11.02.2026), Technology Agent, Security Officer, Associate Dean and Field/Lab Assistant posts. Direct page open returned 403; content is search-index evidence, not a full page capture. | PARTIAL first-party route evidence |
| West Bengal University of Animal and Fishery Sciences (WBUAFS) | https://wbuafscl.ac.in/category/employment/ and https://wbuafs.ac.in/ | First-party Employment page lists 2026 JRF/Project Associate and Field Worker posts; also an AMUL Trainee Veterinary Officer notice (third-party employer). The `.ac.in` homepage lists a 16.09.2026 cancellation notice for recruitment notifications for various KVK posts. Do not surface cancelled posts as active. | VERIFIED first-party employment route; domain adjudication remains open |
| West Bengal National University of Juridical Sciences (WBNUJS) | https://www.nujs.edu/home/careers/ | Official-domain Careers/Internships index lists Programme Manager, contractual Stenographer and Assistant Manager–Accounts, IPR Chair Professor, Research Assistant and faculty/research roles. Direct open timed out; indexed content is available. | PARTIAL first-party route evidence |
| Uttar Banga Krishi Viswavidyalaya (UBKV) | https://www.ubkv.ac.in/recruitment/ | Directly opened first-party Recruitment page. It lists 2026 Young Professional I/II, Project Fellow, Project Assistant, Research Scholar, JRF and guest lecturer notices, plus a 2025 Junior Clerk written-test notice. Many 2026 interview dates have passed; preserve dates and status rather than treating all notices as open. | VERIFIED first-party recruitment route |
| West Bengal University of Health Sciences (WBUHS) | https://wbuhs.ac.in/notice-and-circular/page/2/ and https://wbuhs.ac.in/notice-and-circular/page/4/ | Current `.ac.in` site lists 2026 contractual recruitment/selection notices for Principal and Vice-Principal, contractual teaching faculty at University College of Nursing, and departmental promotion/interview notices. Official WBUHS PDFs state the `.ac.in` website and Registrar details. | VERIFIED first-party notices/recruitment publisher |
| Aliah University | https://aliah.ac.in/recruitment-new | Directly opened first-party Recruitment page. It lists 2026 Visiting Faculty, Project Associate-I, temporary Clinical Tutor and Legal Retainer notices, among other employment items. | VERIFIED first-party recruitment route |

These are university-employer recruitment and project/contractual roles. They do not prove that the universities conduct state competitive examinations. The WBUAFS AMUL notice is a third-party employer item published on the university's employment surface; do not misclassify AMUL as the university employer.

## 3. Domain discrepancies and safety

### 3.1 WBUAFS

WBSCHE lists `wbuafscl.ac.in`. The senior also found `wbuafs.ac.in` presenting the university identity and current employment/notification content, while `wbuafscl.ac.in` has a live Employment category with 2026 notices and matching university contact/address information. A third `wbuafsce.org` domain appears in linked navigation for admissions.

Keep all observed domains as candidates/aliases pending formal identity/host adjudication. Do not select a canonical host from suffix similarity alone. The `.cl.ac.in` Employment route is useful first-party evidence; the `.ac.in` page's 16.09.2026 KVK cancellation notice must be retained to avoid false active-vacancy claims.

### 3.2 WBUHS

WBSCHE lists `wbuhs.org`, which currently displays only an “under construction” page. The active university site is `wbuhs.ac.in`; first-party PDFs state “The West Bengal University of Health Sciences” and list `www.wbuhs.ac.in` as the website. Use the `.ac.in` site as the current operational source candidate; do not send users to the empty `.org` page. Preserve the directory mismatch for later B2 review.

### 3.3 BCKV and WBNUJS retrieval limitations

BCKV's official recruitment route returned 403 to the browser, although the official-domain search index exposed recruitment entries. WBNUJS Careers page timed out on direct open, while the official-domain search index exposed its Careers/Internships list. Neither is a negative finding; retain partial evidence status.

## 4. High-priority B2 identity/host mismatch — MAKAUT vs Murshidabad University

This is a separate conflict discovered while reconciling the six-university batch with the current corpus.

### 4.1 Current canonical records

The 268-row `public/data/jobs/authorities.json` contains:
- `makaut` — “MAKAUT”, category `state university`, but `host = null` and `source_url = null`;
- `murshidabad-university` — “Murshidabad University”, category `state university`, but `host = null` and `source_url = null`;
- `msduniv-ac-in` — “Maulana Abul Kalam Azad University of Technology (formerly WBUT)”, category `education`, host `msduniv.ac.in`, source URL `https://msduniv.ac.in/`.

### 4.2 First-party evidence

- WBSCHE's state-university directory lists MAKAUT at https://www.makautwb.ac.in/ and Murshidabad University separately at https://www.murshidabaduniversity.ac.in/.
- MAKAUT's first-party homepage https://www.makautwb.ac.in/ explicitly identifies “Maulana Abul Kalam Azad University of Technology, West Bengal (formerly West Bengal University of Technology)” and lists Recruitment notices, including a Training Placement Officer notice with last date 04.12.2026.
- An official PDF hosted on `msduniv.ac.in`, titled “Murshidabad University”, identifies the institution as Murshidabad University, gives its Berhampore address and lists `www.msduniv.ac.in` as its website. Source: https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf (revised notice dated 04.09.2024).
- The current 62-row `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` includes `M5-FA-023`: `authority_slug = msduniv-ac-in`, `authority_name = Maulana Abul Kalam Azad University of Technology (formerly WBUT)`, host `msduniv.ac.in`, P4 listing URL `https://msduniv.ac.in/Results-notice.aspx`, family `custom-asp-jsp`, decision status `RECONSTRUCTED_PROFILE_OPEN`.

### 4.3 Senior assessment

**HIGH-CONFIDENCE IDENTITY/HOST MISMATCH CANDIDATE:** `msduniv.ac.in` is evidenced as Murshidabad University, not MAKAUT. The current corpus has separate MAKAUT and Murshidabad University identity rows, both missing their proper source URLs, while the Murshidabad domain is assigned to a third row named MAKAUT. This can cause Murshidabad University content to be attributed to MAKAUT and can hide MAKAUT's actual recruitment source.

Do not edit `authorities.json`, `M5_FAMILY_ASSIGNMENTS.csv` or source-family records in this batch. Preserve `M5-FA-023` as a historical reconstructed row. B2 must adjudicate the identity, alias/domain relationship and any assignment reassignment after B0 provenance is resolved. The source family may remain custom ASP.NET; the identity mapping is the disputed dimension.

## 5. B1/B2 disposition

- Six departmental-purview university candidates are identified and are absent from the current 268-row authority corpus.
- Four have strong first-party recruitment/employment routes (UBKV, WBUHS, Aliah, WBUAFS); BCKV and WBNUJS have partial first-party route evidence due direct-fetch errors.
- WBUAFS and WBUHS have domain variants requiring formal host adjudication.
- The MAKAUT/Murshidabad mismatch is a high-priority B2 conflict affecting one of the 62 P4 assignments (M5-FA-023).
- MAKAUT's official recruitment source has a TPO vacancy listed with last date 04.12.2026; do not assume it is present in Apexia's current authority corpus.

No canonical data, source_url, host, alias, family or role was changed. B1 remains IN_PROGRESS; B2 remains OPEN and blocked from final reconciliation by B0. Keep the six departmental universities separate from the 31 State Universities, 11 Private Universities and one Deemed-to-be University.
