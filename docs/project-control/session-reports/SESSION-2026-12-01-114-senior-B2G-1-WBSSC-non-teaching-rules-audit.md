# Senior Session 114 — WBSSC Group C / Group D non-teaching recruitment audit
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `e5f0fafdbaf39e059b6ce2ba14037e5bbc117a1e`  
**PR #15:** Open / draft / unmerged at start; no merge.

## 1. 3rd Regional Level Selection Test (Non-Teaching), 2016
Inspected WB Central School Service Commission Advertisement 01/NT/2016 dated 08-08-2016. It covers Clerk and Group-D posts in recognized non-government aided/sponsored/Junior High/Secondary/Higher Secondary schools, excluding Hill Region. The listed Group-D post family includes Peon, Laboratory Attendant, Night Guard, Matron and Helper; the 2016 rule amendment also names Cook. This is not an all-school or all-cycle generic template.

The notice specifies:
- Clerk: MCQ written 60 marks, 1 hour, one mark/question, no negative marking; academic qualification 10; personality 5 + computer typing/computer proficiency 25; total 100.
- Group D: MCQ written 45 marks, 1 hour, one mark/question, no negative marking; personality test 5; total 50.
- Separate written test dates for Clerk and Group-D.
- The 2016 notice says syllabuses were published on WBSSC website, but the actual syllabus file was not recovered. Therefore current canonical subjects (GK/current affairs, English for Clerk, Arithmetic) remain unverified against the exact 2016 syllabus.
- 2016 Gazette amendment 727-SE(S), dated 02-06-2016, amended 2009 Non-Teaching Staff Rules and confirms Clerk selection: written 60 + academic qualification 10 + personality 5 + typing/computer 25; Group D: written 45 + personality 5.

Sources (official-document copies hosted by third parties):
- 3rd RLST 2016 notification: https://www.adda247.com/jobs/wp-content/uploads/sites/7/2021/06/19101126/Notification-NTRLST-2016_final_revised.pdf
- Kolkata Gazette 2016 amendment: https://www.wbsschelpdesk.com/info/downloads/rulesNT/NT_Rules_Amendments.pdf
- Supreme Court of India judgment 2025 INSC 437 independently corroborates 2016 WBSSC Group C and Group D recruitment, 2,067 Group C and 3,956 Group D, and records written-test/personality-test sequence: https://www.sci.gov.in/sci-get-pdf/?diary_no=188222024&from=latest_judgements_order&order_date=2025-04-03&type=j.

## 2. New Non-Teaching Staff Rules, 2025
Inspected the text of Kolkata Gazette Notification 1127-SL/5S/241/2025 dated 04-08-2025. It supersedes prior rules/orders/directions and creates a new framework for Librarian, Clerk and Group D school non-teaching posts. A third-party-hosted Gazette copy is available at https://govtexamupdate.com/wp-content/uploads/2025/08/WBSSC-Group-C-and-D-Official-Gazette-2025-PDF.pdf. First-party Gazette-host URL was not recovered.

2025 Schedule II:
- Clerk: OMR written 60; academic score 10 + similar experience 5; interview 10 + computer typing/computer proficiency 15; total 100.
- Group D: OMR written 40; similar experience 5; oral interview 5; total 50.
- The 2025 rules do not themselves prescribe a subject-wise syllabus; Central Commission determines syllabus and examination duration. Do not infer the 2016 subject list or marks into a 2025 cycle.

## 3. Canonical implications (proposal only)
Current `wssc-group-cd` combines Clerk and Group D under one generic Written Test → Interview stage and one generic subject list. It omits academic score and computer typing/proficiency for Clerk, and fails to distinguish 2016 scheme from 2025 Rules. The current covered posts omit Laboratory Attendant and Helper (and 2016 amendment also refers to Cook) while the 2016 advertisement's listed role set differs. Need cycle-/rule-specific representation and post taxonomy review.
No canonical patch applied. Do not assume a 2025 advertisement/selection cycle has already occurred solely because rules were published.

## 4. Actions / non-actions
- Added 2016 cycle and 2025 rules comparison as documentation-only evidence.
- No canonical JSON/CSV, generated exports, application code, database/schema, production, security/RLS, deployment, billing, Actions, secrets, PR merge or base-branch changes.
- No runtime tests or owner Termux validation.

## 5. Next work
Continue F03 for HRB, power JE/OE, High Court/district judiciary and remaining zero-review exam rows. Retrieve exact WBSSC 2016 syllabus, official Gazette host, and any specific 2025 recruitment advertisement/scheme. Continue F07 and all remaining B2G-1 gates.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 open/unmerged.
