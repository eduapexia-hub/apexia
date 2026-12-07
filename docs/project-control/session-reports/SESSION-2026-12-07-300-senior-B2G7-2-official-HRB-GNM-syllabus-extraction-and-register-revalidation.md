# Senior Session 300 — official HRB GNM syllabus extraction and post-QA register correction

**Date:** 2026-12-07  
**Task:** Follow the directly linked official HRB GNM syllabus source within approved ACQ-09; extract the source-verbatim page-1 headings and revalidate the Session 298/299 evidence register after correction.

## Scope and evidence

This is a direct link from the already inspected official HRB notices index (no adjacent-source search or new target group). Official index https://www.hrb.wb.gov.in/notice lists the CBT syllabus for Staff Nurses Grade-II (GNM), Advertisement R/Staff Nurses, Gr. II/GNM/7/2025 dated 07.08.2025, under Notice Memo 941/HFW-53024/8/2025-SECY(HRB)(HFW)-Dept. of H&FW dated 03.11.2025. The direct issuer-hosted PDF opened:
https://www.hrb.wb.gov.in/uploads/notices/notice_69089e8ecf76c.pdf

PDF web view reports one page. Page 1 title and references identify the exact GNM post/cycle/ad and Memo 941. Twelve syllabus headings are text-inspected and extracted verbatim into:
docs/b2g/B2G-7.2-D_HRB_GNM_7-2025_OFFICIAL_CBT_SYLLABUS_EXTRACT_2026-12-07.csv

Headings:
1 Anatomy and Physiology
2 Microbiology
3 Nutrition
4 First Aid
5 Nursing Foundation
6 Medical Surgical Nursing (I)
7 Medical Surgical Nursing (II)
8 Child Health Nursing
9 Mental Health Nursing
10 Community Health Nursing (I & II)
11 Midwifery and Gynaecological Nursing
12 Nursing Education, Introduction to Research, Professional Trends & Adjustment & Nursing Administration & Ward Management

**Custody limitation:** original PDF bytes were not retained; no file-size/MIME/SHA-256 claim. Source is official issuer-hosted and directly linked from official notice index; page 1 is text-inspected. The extracted content is syllabus headings only; no detailed topic/subtopic, marks/weighting, question count or complete selection scheme is inferred.

## Register correction and QA

Updated ACQ-09 in the 17-group register to show the official issuer-hosted CBT syllabus and 12 source-verbatim headings extracted from PDF page 1. All 17 ACQ groups remain unique and complete; raw_bytes_retained false in every row; SHA fields blank throughout. The updated register parses as 17 rows / 15 columns, all row widths consistent, with ACQ-09 as the one extraction-complete row and 16 others not extracted or only exam notice inspected. The 12-row clause CSV has one header plus 12 source clause rows; all point to same official source/page 1 with order preserved.

Revised evidence QA supersedes Session 299's pre-follow-through snapshot count: Session 299 originally confirmed no extraction at that point; Session 300's official direct-link follow-through adds one verified syllabus-heading extraction and reruns structural checks. The Session 299 QA artifact is append-updated with this post-QA correction; no hidden overwrite of earlier work or status.

## Result and gates

- ACQ-09: official issuer-hosted GNM CBT syllabus found and page-1 headings extracted; source-byte custody still not complete.
- 7.2-D: bounded 17-group source inspection plus one source-verified syllabus heading extraction complete with qualifications; remaining groups and raw-byte custody are partial/open.
- 7.2-E: initial structural QA passed; revalidation after register correction passed.
- B2G-7.2 overall: IN PROGRESS / NOT SEALED. One syllabus heading set is not complete syllabus coverage or a verified cycle denominator.
- Recruitment-cycle / stage / paper / subject / topic denominators: NOT FROZEN.
- Independent review: OUTSTANDING.
- No canonical syllabus data/schema/app/DB/runtime/Actions/deployment/billing/merge/main or M5/M6 action.

## Next

Continue repository-only residual review and prepare owner-facing exact gap/scope proposal. Further source acquisition beyond the approved 17 groups, alternate host, retry or wider search requires new exact owner approval. Do not seal 7.2 based on one source extraction.
