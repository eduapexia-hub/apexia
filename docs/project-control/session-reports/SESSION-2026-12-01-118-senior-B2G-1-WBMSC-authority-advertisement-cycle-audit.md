# Senior Session 118 — WBMSC authority and advertisement-cycle audit
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `4855d76b7288a18cf2eea01022ec2ed8fd400e42` (branch compared with this SHA: identical; no intervening commits)  
**PR #15:** Open; no merge or PR-state change.

## 1. Recovery
Read `ApexJobMasterGPT.md`, current project-control files, archive index and Session 117 report. Rechecked canonical 35-exam inventory and relevant authority records. The broad `wbmsc-services` row is still a catch-all record, not a single post-/cycle-specific examination. Relevant authority records include:
- `mscwb-org`: WBMSC, roles conducts/notices/apply.
- `newtown-kolkata-development-authority`: employer (source_url currently null).
- `changra-bandha-development-authority`: employer (source_url points to archived UDMA home, not a cycle-specific source).
- `mscwbonline-applythrunet-co-in`: application portal.
- `udma-wb-gov-in`: notices / requisition route context.
Branch compare from `4855d76b7288a18cf2eea01022ec2ed8fd400e42` was identical (0 ahead / 0 behind).

## 2. First-party WBMSC Advertisement 09/2025 — NKDA
Official WBMSC application portal PDF: https://mscwbonline.applythrunet.co.in/ApplicationDoc/09of2025.pdf
- Advertisement 09 of 2025, dated 22-09-2025, titled Recruitment Examination 2025 for 11 post categories under Newtown Kolkata Development Authority (NKDA): Assistant Engineer (Civil), Sub-Assistant Engineer (Electrical), Sub-Assistant Engineer (Mechanical), Accountant, Sanitary Inspector, Work Assistant, Sanitary Assistant, Assessment Inspector, Store Keeper, Surveyor and Draftsman.
- Application opens 03-10-2025; deadline 31-10-2025.
- Advertisement states two stages: written MCQ objective test, then Personality Test; final merit from total written + Personality Test marks.
- It does not state written-test marks, duration, negative marking or subject distribution in the inspected notice. It explicitly says the syllabus will be notified later on the WBMSC website.
- This is an NKDA-specific cycle, not a universal WBMSC or KMC scheme. The 11 post categories have different prescribed qualifications. Do not assign generic GK/English/Arithmetic or branch-specific syllabus until the promised syllabus notice is recovered.

## 3. First-party WBMSC Advertisement 12/2025 — Changrabandha Development Authority
Official WBMSC application portal PDF: https://mscwbonline.applythrunet.co.in/ApplicationDoc/12of2025.pdf
- Advertisement 12 of 2025, dated 24-11-2025, covers Assistant Engineer (Civil), Sub-Assistant Engineer (Civil) and Draftsman under Changrabandha Development Authority.
- Three posts total: one each of AE Civil, SAE Civil and Draftsman.
- Written OMR: 200 marks, 100 MCQs × 2 marks, −1 per incorrect answer, English, 90 minutes.
- Personality Test: 40 marks. Shortlisting up to 3× vacancies after original-document verification and category qualifying thresholds: General 45%, OBC 40%, SC/ST/PwD 35%; final merit combines written + Personality Test.
- Syllabus is explicitly post-specific:
  - AE Civil: AICTE-recognised degree-level Civil Engineering course content.
  - SAE Civil: AICTE-recognised diploma-level Civil Engineering course content.
  - Draftsman: GK, English (Madhyamik standard), Current Affairs, Mathematics (Madhyamik standard) and AICTE-recognised Diploma in Architecture/Civil Draftsmanship course content.
This single advertisement uses a common stage/mark structure but not a common subject syllabus. It is a Development Authority recruitment cycle, not automatically part of the `municipal-sae` KMC/municipality scope.

## 4. Draft-only WBMSC Advertisement 14/2025 — KMC AE Mechanical
Official portal file: https://mscwbonline.applythrunet.co.in/ApplicationDoc/14of2025.pdf
The PDF is explicitly labelled **Draft Advertisement No. 14 of 2025**, with undated header `xx-xx-2025`. It concerns 13 Assistant Engineer (Mechanical) posts under KMC and includes a draft 200-mark OMR written + 40-mark Personality Test scheme and AICTE degree-level Mechanical Engineering syllabus. Because the document is explicitly a draft, it is not accepted as the final issued scheme and must not be used to populate canonical fields absent a final signed advertisement/corrigendum.

## 5. Implications for F03 and the catch-all record
Current `wbmsc-services` says “Written Exam -> Personality Test / Interview” and generic “General Knowledge, English, Arithmetic; for Engineering posts: Domain-specific engineering and technical syllabus”, and covers Sub-Overseer, Mazdoor, Junior Assistant, Clerks, SAE and AE.
- Ad 09/2025 supports written + Personality Test but says syllabus later; no common subjects/marks are established.
- Ad 12/2025 confirms written 200 + PT 40 but has materially different post-specific syllabus content; only Draftsman includes GK/English/Maths, while AE/SAE Civil are branch-specific.
- Draft Ad 14/2025 is not final evidence.
Thus the catch-all row is not a safe canonical examination scheme. Candidate disposition: preserve WBMSC as a conducting authority/family index and decompose recruitment into employer-, advertisement-, post- and cycle-specific records; keep unverified syllabi explicitly open. Do not delete/replace canonical records without owner approval and consumer/contract impact review.

## 6. F07 candidate role map (NOT APPLIED)
- NKDA Ad 09/2025: `newtown-kolkata-development-authority` = employer/requiring body; `mscwb-org` = conducting authority; `mscwbonline-applythrunet-co-in` = application portal; UDMA = approval/requisition/notice context.
- Changrabandha Ad 12/2025: `changra-bandha-development-authority` = employer/requiring body; `mscwb-org` = conducting authority; `mscwbonline-applythrunet-co-in` = application portal; UDMA = approval/requisition/notice context.
These align with first-party UDMA Order 127(Law), 03-03-2025, which covers Development Authorities and specifies municipal corporation/development authority requisitions through UDMA. Do not label UDMA as employer or WBMSC as employer for these cycles.

## 7. Actions / non-actions
- Recorded first-party cycle-specific evidence and F03/F07 proposal only.
- No canonical JSON/CSV, authority edge, generated export, application code, database/Supabase/schema, production, security/RLS, deployment, secrets, Actions, billing, paid resources, PR or base-branch changes.
- No runtime tests or owner Termux validation; no junior delegation.

## 8. Next actions
1. Recover later WBMSC syllabus notice(s) for Ad 09/2025 and verify whether post-wise subject schemes were published.
2. Find final issued version or cancellation/disposition of draft Ad 14/2025 before treating KMC AE Mechanical as a live cycle.
3. Review the remaining unreviewed inventory records `slst` and `hc-steno`, plus substantively open MVI Technical and HRB cycles.
4. Complete the full 59-edge F07 role audit; prepare a cycle-aware role diff for owner review.
5. Continue posts, WB-DA, vacancy, department, data-contract, consumer/trust/rollback and final exact-SHA validation gates.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. F07 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 OPEN / DRAFT / UNMERGED. No canonical changes/runtime tests.
