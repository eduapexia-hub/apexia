# Senior Session 117 — municipal 2025 source and authority reconciliation
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `7c1ee8bea0e555eee95ef84cd732f276379605f3` (branch compared with this SHA: identical; no intervening commits)  
**PR #15:** Open at start; draft/unmerged state retained from existing project record. No merge attempted.

## 1. Operating and repository recovery
- Read the Library operating document `ApexJobMasterGPT.md` and followed its senior workflow, official-source-first rule, evidence-quality labels, project-control and session-archive discipline.
- Read the current project-control state, blockers, session log, work register, evidence index, semantic review, patch proposal, acceptance plan and session archive index; inspected Sessions 115 and 116.
- Verified repository `eduapexia-hub/apexia`, feature branch `senior/b2g-1-data-foundation-2026-12-01`; compare from `7c1ee8bea0e555eee95ef84cd732f276379605f3` to branch was `identical` (0 ahead / 0 behind).
- PR #15 remains open; no merge, retarget, or state change.
- Latest canonical exam inventory remains 35 records; municipal family records include `municipal-fso`, `municipal-mazdoor`, `municipal-ja`, `municipal-sae`, and umbrella `wbmsc-services`. No canonical changes.

## 2. First-party statutory role evidence — UDMA Order 127(Law), 03-03-2025
Inspected official Government of West Bengal UDMA PDF:
https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf

The order cites WBMSC Act 2018 section 7 and WBMSC Rules 2022 rule 9, reiterates that all recruitment of personnel in Urban Local Bodies (Municipal Corporations, Municipalities, Notified Area Authorities, Industrial Township Authorities) and relevant UDMA organisations is to be made through WBMSC, and differentiates requisition routes:
- Municipalities / Notified Area Authorities send requisitions through Director of Local Bodies, West Bengal.
- Municipal Corporations / Development Authorities send requisitions through UDMA Department.
This supports a distinct WBMSC conducting role and an employer role at the relevant municipal body; UDMA/Director of Local Bodies are requisition/administrative route participants, not automatically the employer or exam conductor for every cycle.

## 3. Conservancy Mazdoor — WBMSC Advertisement 04/2025, KMC
Identified the official notification and addendum links exposed on a secondary page that links to WBMSC's own download endpoint:
- Official notification locator: https://www.mscwb.org/home/download/Y0Fvd1N6NHRWYk51M3lFeDh3MFRhaGVqTmlCZ1hjekliWitqSmZTK1dTYWtXdU1SZ2F3MzdHdUNMZ3lLR0svcWtScXBKNmZiblYwbTMzdGdaV2d0WjJhYlplOUZGRk9mNHo0NG4wVkJMQkJtQ2pyc2trWU04dlE0dUFucnl0Skk%3D
- Official addendum locator: https://www.mscwb.org/home/download/ZmtRbWdsY1k1UFVWcWxsbWxlWFY1Y2hsbnp1SG9ZaHhsYWduMVoxU2cvenlMaGJhcUs0YmhCK0p1c3BETGYrWVBJYS9pK082eldkRG9vNWZpOWVkZTZCOG00aXVWNzFTcjQ5cko2QjV5T28rZUJVcGpxWDZsVzQ1MzJtUmdCUW0%3D
Both official endpoint retrieval attempts returned cache-miss errors in the research browser; WBMSC root also returned HTTP 406. These are official-source locators, not successfully inspected source files.

A one-page issuer-authored advertisement copy is visible on a third-party mirror:
https://www.scribd.com/document/905697537/A
It identifies WBMSC Advertisement 04/2025, dated 14-08-2025, recruitment for Conservancy Mazdoor under Kolkata Municipal Corporation (not a generic all-municipalities cycle), 675 vacancies, Read and Write qualification, age 18–40, Level 1 ROPA 2019 pay and KMC operational duties. The displayed copy is one page and does not contain the selection scheme, stages, marks, duration, subjects or syllabus. Do not infer these from another cycle.

The linked secondary page https://www.schools360.in/wbmsc-conservancy-mazdoor-recruitment/ exposes both official notification and addendum links, but gives conflicting/uncorroborated application closing dates (17 vs 21 September 2025) and a short “Merit and Physical Fitness” phrase. Other secondary reporting says written test/document verification. The available first page does not resolve these conflicts. Mark the 2025 scheme and final deadline unresolved until the official addendum/full notice or a later official test notice is inspected.

## 4. Municipal cycle separation — evidence-led status
- Conservancy Mazdoor 11/2020: prior Session 107 evidence says written + Personality Test + qualifying Field Test; syllabus deferred in the notice copy.
- Conservancy Mazdoor 4/2022: prior Session 110 evidence says Read & Write + time-based Field Test for 104 KMC posts; do not import 2020 written/personality stages.
- Conservancy Mazdoor 04/2025: KMC 675-post advertisement; current visible page-1 evidence is eligibility/duties/vacancies only; scheme unresolved. Do not import 2020 or 2022 stages.
- Paribesh Bandhu 05/2025: distinct KMC post/recruitment, not a Conservancy Mazdoor synonym. Existing `municipal-mazdoor.posts_covered` includes Paribesh Bandhu and requires cycle-aware taxonomy/consumer review before any correction.
- FSO Advt. 21/2018 and 3/2022 remain distinct cycles; 2018 method/syllabus deferred, 2022 300 written + 60 Personality Test.
- Junior Assistant Advt. 1/2022 and 15/2024 remain separate; 2022 scheme deferred, 2024 secondary evidence confirms written MCQ dates but not typing/full syllabus.
- KMC SAE 2023 branch notices remain separate from generic municipal SAE; 200 OMR + 40 Personality Test, branch-specific diploma syllabus.

## 5. F07 municipal authority-role proposal (NOT APPLIED)
For the KMC Conservancy Mazdoor 2025 cycle, candidate role map:
- `kmcgov-in`: recruiting employer (Kolkata Municipal Corporation).
- `mscwb-org`: conducting authority (WBMSC).
- `mscwbonline-applythrunet-co-in`: application portal.
- `udma-wb-gov-in`: UDMA notices / corporation requisition route context; do not label it employer or exam-conducting body based on Order 127 alone.
- The order names Director of Local Bodies as the requisition route for municipalities/Notified Area Authorities; the current authority register may not represent this statutory route as a distinct authority edge. Review exact authority inventory before proposing any new node/edge.
Current `municipal-mazdoor` canonical exam row lists only `mscwb-org`; it lacks explicit employer and portal relationships and has a generic plural “Municipalities” name. The cycle-specific KMC employer/portal roles should be represented in a cycle-aware model, not blindly appended to a cycle-neutral exam row. This is a proposal only; no owner approval for canonical relation changes was sought or assumed.

## 6. Actions / non-actions
- Added a documentation-only evidence and F07 role proposal.
- No canonical JSON/CSV, authority edges, generated exports, application code, DB/Supabase/schema, production, security/RLS, deployments, secrets, GitHub Actions, billing, paid resources, PR state or branch-base changes.
- No runtime tests or owner Termux validation.
- No junior delegation.

## 7. Next work
1. Obtain/inspect full official WBMSC Ad 04/2025 and its addendum; reconcile the application date and actual selection method.
2. Continue F03 remaining unreviewed exam rows, including the three inventory rows with no semantic-review mention (`wbmsc-services`, `slst`, `hc-steno`) and substantively unresolved cycle families.
3. Complete edge-by-edge F07 for all 59 relationships, distinguishing employer, conducting body, selection committee, publisher/result authority, portal and statutory regulator.
4. Continue post-source, WB-DA, notices/vacancy, department, trust/evidence, data-contract and consumer/rollback gaps.
5. Final exact-SHA Termux validation remains mandatory before acceptance.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. F07 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 OPEN / DRAFT / UNMERGED. No canonical changes or runtime tests.
