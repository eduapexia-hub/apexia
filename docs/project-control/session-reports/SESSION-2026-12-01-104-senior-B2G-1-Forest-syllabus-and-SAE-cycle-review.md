# Senior Session 104 — Forest Service syllabus and SAE/Junior Engineer cycle review

**Date:** 2026-12-01  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `e9db61c02f50702947b3d6a4812ee5181936db92`  
**Scope:** Close the previously open Forest Service 2018 subject/syllabus evidence gap and revalidate the SAE-PSC/Junior Engineer 2022 record against exact PSC sources.

## Executive disposition

- **Forest Service 2018:** The complete four-page PSC-hosted scheme and syllabus has now been opened and inspected. Preliminary, compulsory Main, optional Main subjects, service-specific optional-subject counts and Personality Test marks are verified. The prior F03 subject/syllabus subgap is closed for this cycle.
- **SAE-PSC / Junior Engineers 2022:** Exact PSC advertisement and scheme confirm the official title, three engineering branches, engineering-only written paper and interview. Current generic GK/English subject claims are unsupported for this cycle. The proposed correction already exists in the F03 patch proposal and remains unapplied pending owner approval and contract/consumer review.

## 1. Forest Service 2018 — complete syllabus evidence

PSC-hosted four-page source:
https://pscwbapplication.in/pdf18/SCHEME-SYLLABUS-WBFS-WBSFS.pdf

The document is headed “West Bengal Forest Service and West Bengal Subordinate Forest Service Examination, 2018 — Scheme and Syllabus”. It establishes:

### Preliminary examination
- One objective paper, “General Studies and Arithmetic”.
- 200 MCQs, 200 marks, 2½ hours.
- Syllabus allocation: English Composition 20; General Science 25; Current Events of National and International Importance 25; History of India 25; World Geography 25; Indian Polity and Economy 20; Indian National Movement 20; General Mental Ability 20; Arithmetic 20.
- Screening only; preliminary marks are not included in final selection.

### Main written examination
Three compulsory papers, each 100 marks and three hours:
1. English Essay, Precis Writing and Composition.
2. Bengali/Hindi/Urdu/Nepali/Santhali essay, précis and composition.
3. General Studies.

Optional subjects:
- WBFS: any two subjects, each with two papers (100 marks each).
- WBSFS: one subject, with two papers (100 marks each).
- Subject list: Agriculture; Botany; Chemistry; Computer Application/Computer Science; Engineering (Agricultural, Chemical, Civil, Computer, Electrical, Electronics, Mechanical); Forestry; Geology; Horticulture; Mathematics; Physics; Statistics; Veterinary Science; Zoology; Environmental Science.
- The scheme specifies restrictions on combinations of optional subjects for WBFS.

### Personality Test and totals
- WBFS Personality Test: 200 marks; total examination marks 900.
- WBSFS Personality Test: 100 marks; total examination marks 600.
- Interview questions concern matters of general interest and assessment of personal qualities.

The prior generic subject text “English, GK, Math, Science/Forestry Subjects” is incomplete and imprecise. A cycle-specific representation should distinguish the Preliminary subject allocation, compulsory Main papers and service-specific optional-subject rules rather than flattening them into one undifferentiated list.

## 2. SAE-PSC / Junior Engineers 2022

First-party sources:
- Detailed Advertisement 09/2022: https://psc.wb.gov.in/Download?param1=Cur_20221115120312_Advertisement_PDF_compressed.pdf&param2=advertisement
- Scheme and Syllabus: https://psc.wb.gov.in/Download?param1=20221205164746_09_2022SYBwithAdden.pdf&param2=advertisement

Verified:
- Exact cycle title: **Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination, 2022**.
- Recruitment to Junior Engineer posts in the West Bengal Sub-ordinate Service of Engineers (Civil/Mechanical/Electrical), across government departments/directorates/offices.
- Three separate engineering branches: Civil, Mechanical and Electrical.
- Written examination: one branch-specific objective engineering paper, 100 questions × 2 marks = 200 marks, two hours.
- Interview: 100 marks; final merit combines written and interview marks.
- No General Knowledge or English components are stated in the written scheme.

The current `sae-psc` row's generic title “Sub-Assistant Engineer Examination” and subjects “Core Engineering Discipline, General Knowledge, English” should not be treated as verified for the actual 09/2022 cycle. The existing patch proposal already recommends the exact Junior Engineers title and engineering-only written subjects. It remains PROPOSAL ONLY / NOT APPLIED.

## 3. Remaining controls

1. Keep Forest Service cycle identity explicit and distinguish WBFS vs WBSFS optional-subject/Personality-Test differences.
2. Preserve subject hierarchy by stage; do not flatten Preliminary, compulsory Main and optional Main into a single subject list if the contract cannot represent this faithfully.
3. Preserve exact 09/2022 Junior Engineer title, three branches and engineering-only written scheme in the pending proposal.
4. Do not mutate canonical JSON/CSV, relations, source_url fields or application code without explicit owner approval of the exact diff and compatibility plan.
5. Complete the remaining 35-exam source/field review; this session closes only the Forest Service syllabus subgap and confirms the existing SAE/JE evidence.

## Verification and safety

- Read and inspected the full PSC-hosted Forest Service four-page syllabus PDF and PSC official Junior Engineer 09/2022 advertisement/scheme.
- No canonical data, source_url, generated CSV, app code, database/Supabase, secrets, Actions, billing, deployment, PR metadata or merge changed.
- No Termux/runtime test was run.
- F03 remains HIGH / OPEN overall; B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains blocked; B2F G-11 remains separate and deferred/open.
