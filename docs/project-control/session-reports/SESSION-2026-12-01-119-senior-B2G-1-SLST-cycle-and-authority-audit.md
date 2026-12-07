# Senior Session 119 — SLST cycle and authority audit
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Comparison baseline:** `1800ca2b0f78021582874f44649ef27bbeb608b9`; branch was one commit ahead / zero behind, with the only delta a 7-line addition to the session-report README. That report-index-only change was inspected; no canonical or control-state delta was present.  
**PR #15:** Open; no merge or PR-state change.

## 1. Recovery and prior evidence
- Read the current project-control records and Session 102 report; Session 102 already identified that generic `slst` stages/subjects do not describe 2nd SLST (AT) 2025 and that Upper Primary is a separate route under Rules 2025.
- Rechecked current canonical `slst`: stages `PT, Subject Paper, Interview`; subjects `PT: GK, Current Affairs, English, Arithmetic; Mains: Subject Expertise, Pedagogy`; posts_covered `Assistant Teacher (Class 9-12)`; no source_url.
- Rechecked authority register: `westbengalssc-com` is Central School Service Commission with roles conducts/notices/apply; `old-westbengalssc-com` is old site with notices only. Yet the canonical `slst` authority_slugs includes both, and all 59 exam_authority edges are still recorded as `conducting`.
- Branch has one README-only commit after the last known Session 118 acceptance-plan SHA; inspected delta, no unexpected data or code change.

## 2. First-party WBSSC 2nd SLST (AT), 2025
Official WBSSC recruitment page: https://www.westbengalssc.com/otr/recruitment/
The page explicitly scopes 2nd SLST (AT) 2025 to Assistant Teachers in Government Aided/Sponsored secondary and higher-secondary schools, Classes IX-X and XI-XII. It lists four selection components:
1. OMR-based written test;
2. evaluation of educational qualification;
3. evaluation of prior teaching experience;
4. oral interview and lecture demonstration.

Official FAQ specifics:
- Written paper: 60 MCQs, 1 mark each, 90 minutes, no negative marking; PH candidates receive 20 minutes extra.
- Merit allocation for both IX-X and XI-XII: written 60 + educational qualification 10 + prior teaching experience 10 + oral interview 10 + lecture demonstration 10 = 100.
- Preliminary interview shortlist: category-wise approximately 1.6 candidates per final vacancy, subject to the cut-off and credential verification.
- Official FAQ says detailed subject syllabus/equivalence is to be published separately; do not infer PT GK/English/Arithmetic or a separate Mains paper.
- Official answer-key page records preliminary model answer keys for 11 IX-X subjects and 36 XI-XII subjects, confirming subject-level paper variants; it does not substitute for the detailed syllabus.
Official answer-key page: https://www.westbengalssc.com/otr/answerkey/

## 3. Gazette Rules 2025 — distinct Upper Primary route
First-party Kolkata Gazette, School Education Department Notification 764-SE/S/10M-03/2025 dated 29-05-2025:
https://www.westbengalssc.com/otr/downloads/notice/RULES_2025_FOR_APPOINTMENT_29_May_2025.pdf

The 2025 Rules supersede the 2019 Assistant Teacher selection rules and cover Upper Primary (except Work Education/Physical Education), IX-X and XI-XII. Schedule II specifies:
- IX-X: written 60 + academic 10 + teaching experience 10 + oral interview 10 + lecture demonstration 10.
- XI-XII: written 60 + academic 10 + teaching experience 10 + oral interview 10 + lecture demonstration 10.
- Upper Primary: academic 10 + TET weightage 40 + written 25 + oral interview 15 + lecture demonstration 5 + teaching experience 5.
Upper Primary is therefore a distinct selection route, not part of the 2nd SLST (AT) 2025 IX-X/XI-XII advertisement. Do not merge it with the 2025 2nd SLST AT cycle.

## 4. Other WBSSC recruitment families visible on official portal
The current official recruitment page separately lists:
- 2nd SLST (AT) 2025 — Assistant Teacher, IX-X/XI-XII;
- 1st SLST (SPL EDU) 2025 — Special Educator;
- 1st SLST (NTS) 2025 — Non-Teaching Staff.
These are different recruitment families and must not be combined into the 2nd SLST AT record. Their separate schemes require their own evidence review. Preserve historical 1st SLST (AT) 2016/older rules as separate cycles; 2025 Rules supersede the 2019 rules for the new process.

## 5. F03 candidate disposition (NOT APPLIED)
The current canonical `slst` row's PT + Subject Paper + Interview and generic PT/Mains subject labels are unsupported for 2nd SLST (AT) 2025. Proposed disposition:
- Replace only after approved cycle-aware model: represent 2nd SLST (AT) 2025 as OMR written 60 (60 MCQ, 90m, no negative) + academic 10 + teaching experience 10 + oral interview 10 + lecture demonstration 10.
- Keep subject syllabus unresolved / subject-specific pending official detailed syllabus.
- Represent Upper Primary as a separate route under the 2025 Rules (TET 40 + written 25 + academic 10 + oral 15 + lecture demonstration 5 + experience 5), not as part of 2nd SLST AT 2025.
- Keep 1st SLST SPL EDU 2025, 1st SLST NTS 2025, and historical 1st SLST AT 2016 as separate records/cycles.
- Candidate source URL for the 2025 AT cycle: official WBSSC recruitment page above; no canonical source_url added.

## 6. F07 authority-role candidate (NOT APPLIED)
- `westbengalssc-com`: Central Commission conducts selection test, sets process/syllabus, issues notices, applies portal.
- `old-westbengalssc-com`: legacy notices/archival host only; not a second conducting body. Current authority record says notices only, but the `slst` edge remains `conducting` under the 59/59 generic edge state.
- Rules 2025 distinguish Central Commission from Regional Commissions: Central Commission conducts OMR test, sets syllabus/merit and prepares lists; Regional Commissions assist, verify credentials, conduct counselling and recommend appointment. Do not conflate regional support with the old website alias.
- Propose correcting the old-site relationship to notices/legacy source role and representing Regional Commission roles only when a proper authority identity and edge model is established.

## 7. Actions / non-actions
- Recorded first-party cycle evidence and F03/F07 proposal only.
- No canonical JSON/CSV, exam-authority edge, generated export, application code, DB/Supabase/schema, production, security/RLS, deployment, secrets, Actions, billing, paid resources, PR or base-branch changes.
- No runtime tests or owner Termux validation; no junior delegation.

## 8. Next actions
1. Review the remaining unmentioned exam family `hc-steno` and close its cycle/title scope.
2. Continue HRB Medical Officer/Homoeopathic MO/Physiotherapist and MVI Technical 18/2024 primary-source recovery.
3. Complete all 59 F07 edges with role-specific evidence and prepare the owner-approved diff.
4. Continue provenance, vacancy/department, contract/consumer/trust/rollback and final exact-SHA validation gates.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. F07 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 OPEN / DRAFT / UNMERGED. No canonical changes/runtime tests.
