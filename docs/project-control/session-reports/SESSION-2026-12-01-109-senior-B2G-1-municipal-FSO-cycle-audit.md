# Senior Session 109 — B2G-1 municipal recruitment cycle audit
**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `478ca9d71bef1acdebcabe65eec530958debadde`  
**Session ending SHA:** Recorded by the final Session 109 project-control commit; see GitHub branch history and SESSION_LOG.  
**PR:** #15, open; no merge performed.

## Task and recovery
Read the complete Library operating document `ApexJobMasterGPT.md`, then recovered the eight handover-designated project-control and B2G files from the feature branch. Enumerated `public/data/jobs/exams.json`: 35 canonical exam records. Compared the feature branch with the handover SHA; GitHub reported identical (0 ahead / 0 behind). PR #15 was independently confirmed open via its GitHub issue/PR record. No local Termux working-tree status was available in this session.

## F03 — municipal Food Safety Officer (KMC), Advertisement 3 of 2022
Recovered and opened the issuer-authored, signed three-page WBMSC Advertisement No. 3 of 2022, dated 17-03-2022, for Food Safety Officer under Kolkata Municipal Corporation. The accessible copy is hosted by a third-party mirror, not the WBMSC first-party domain; treat its contents as strong document evidence but retain a provenance qualification until the official-host original is independently recovered.

Verified from the advertisement:
- Recruiting/conducting body: West Bengal Municipal Service Commission (WBMSC); requiring employer: Kolkata Municipal Corporation (KMC).
- Six FSO vacancies; cycle title: Recruitment Examination, 2022 for Food Safety Officer under KMC.
- Two successive stages: objective OMR Written Test, then Personality Test.
- Written: 150 MCQs × 2 = 300 marks; 2½ hours; questions in English; one mark deducted per incorrect answer.
- Personality Test: 60 marks. About three times the vacancies called on merit, subject to minimum qualifying percentages: General 45%, OBC-A/OBC-B 40%, SC/ST/PH 35%.
- Written paper includes General Studies (GK, current events, general science, Madhyamik-standard mathematics, elementary Indian history/geography, Constitution and polity) and a Food Science/Food Safety main-subject component.
- Main-subject topics include Food Chemistry; chemical constituents of foods; Food Microbiology; basal energy metabolism; storage requirements/structures; beverages; fluid milk; food-processing technology; food laws/organisations; hygiene/sanitation; public and occupational health/nutrition; principles of food spoilage and preservation.
- Training required under Food Safety and Standards Rules is a pre-appointment qualification condition, not an examination stage.

Canonical comparison: `municipal-fso` currently has generic stages and an abbreviated subject list and describes the covered post as “Food Safety Inspector”. The 2022 notice is specifically Food Safety Officer under KMC. This is a material cycle/title/post/syllabus mismatch requiring a cycle-aware proposal; no canonical change was made.

Source inspected: https://blogmedia.testbook.com/blog/wp-content/uploads/2022/03/emp_notice_wbmsc_web_5_direct-i_dated-17032022-1-d7f88b0b.pdf  
The PDF itself identifies WBMSC, is signed by its Deputy Secretary and directs applicants to www.mscwb.org. The hosting URL is third-party and is not represented as a first-party URL.

## Related municipal lead — Conservancy Mazdoor 2025
Inspected an accessible copy of WBMSC Advertisement No. 04 of 2025, dated 14-08-2025, for Conservancy Mazdoor under KMC. Its first-page text identifies 675 vacancies, read/write qualification, age 18–40 and KMC as the requiring body. The available Scribd copy is only one page; it does not expose the selection-method/syllabus pages. Therefore it does not resolve the 2025 scheme. Keep it separate from Advt. 11/2020; do not inherit the 2020 written + Personality Test + qualifying Field Test structure.

Source: https://www.scribd.com/document/905697537/A  
Status: secondary-hosted issuer-document copy; first-party original and complete selection pages still required.

## Decisions and non-changes
- Add a cycle-specific FSO 2022 evidence finding and patch proposal; retain the official-host provenance gap.
- Do not infer that the current generic municipal-fso row is universally the 2022 cycle.
- Do not merge Conservancy Mazdoor 2020 and 2025.
- No canonical JSON/CSV, generated exports, application code, database, Supabase, production, secrets, Actions, billing, deployment, PR merge, or base-branch changes.
- No runtime tests were run. Prior test results are not re-labelled as current-SHA validation.

## Remaining work / next action
1. Recover the original FSO Advt. 3/2022 and Mazdoor Advt. 04/2025 PDFs from the first-party WBMSC site/official application archive, including all pages.
2. Continue F03 against the remaining unreviewed rows in the 35-exam inventory; keep cycle, employer, conducting body, stages, marks, syllabus and post scope distinct.
3. Resolve municipal-FSO stable cycle identity and consumer-compatible representation before any canonical patch.
4. Continue F07 edge-by-edge role review and all other B2G-1 evidence/acceptance gates.
5. Obtain owner-run exact-final-SHA Termux checks only after a stable candidate SHA exists.

## Honest status
B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 remains HIGH / OPEN. B2G-2 remains blocked. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED. PR #15 remains open and unmerged.
