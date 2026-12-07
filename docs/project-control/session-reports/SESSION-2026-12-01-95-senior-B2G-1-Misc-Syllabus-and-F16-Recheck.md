# Senior Session 95 — B2G-1 Miscellaneous syllabus inspection and F16 recheck

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Recorded starting commit:** `99b07d2b6a2f924db7c0e8127c29cdf4755a3b59` (Session 94 latest recorded commit; branch ref was found, but a live branch-head SHA endpoint was not exposed by the available GitHub actions)  
**Role:** Sole senior project controller / developer

## Recovery and repository verification

- Read the complete Library copy of `ApexJobMasterGPT.md`.
- Retrieved and read `HANDOVER-NEXT-SENIOR-B2G-1-SEALING-2026-12-01.md`, archive README, current state, blockers, session 94 report, B2G-1 acceptance plan, exam semantic review, F16 source-recovery note and work register.
- Confirmed branch `senior/b2g-1-data-foundation-2026-12-01` exists.
- Verified recorded Session 94 commit `99b07d2b6a2f924db7c0e8127c29cdf4755a3b59` exists; its diff updates only the B2G-1 work-register row.
- PR #15 is confirmed OPEN via GitHub issue/PR record. The handover's last recorded draft/unmerged status is retained; no merge/base change was attempted.
- B2G-1 remains IN PROGRESS / NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred/open/not sealed.

## F03 — PSC Miscellaneous Services 13/2024 primary PDF inspected

Official PSC syllabus index lists Advertisement 13/2024 and upload date 25-04-2026:
https://psc.wb.gov.in/syllabus.jsp

The exact official PDF was successfully opened and its full two-page text inspected:
https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement

Verified from the PDF:
- Exact cycle: Miscellaneous Services Recruitment Examination, 2024, Advt. 13/2024.
- Preliminary: 200 marks; one objective paper, 100 MCQs; General Studies 150 and Arithmetic 50; 1 hour 30 minutes; screening only and not counted in final merit.
- Final written: 450 marks; three conventional papers — English (150), Bengali/Hindi/Urdu/Nepali/Santali (150), General Studies and Arithmetic (150, split 100/50); all three held on the same day.
- Personality Test: 100 marks.
- Final merit combines the three final written papers and Personality Test; Preliminary marks are excluded.
- GS syllabus is broad general knowledge; Arithmetic follows Madhyamik standard.
- Language paper topics and Higher Secondary standard are explicitly stated in the PDF.

This closes the document-bytes and page-inspection gap for this specific 2024 scheme. It does NOT close F03 overall, establish the complete 35-exam inventory, or authorize mutation of the undated umbrella `misc-services` row. The 2024 cycle must remain separately identified from older Miscellaneous Services cycles. Exact 19-post category coverage remains supported by the separate detailed Advt. 13/2024 source already recorded in the semantic review.

## F16 — Purulia Memo 990 corrigendum recheck

Reopened the official Purulia notice page:
https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/

The page lists Memo CMOH/Samiti/990 dated 02-11-2026, original application dates 05-11-2026 to 19-11-2026, and a distinct CORRIGENDUM ORDER attachment. The official attachment URL remains:
https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17945590181881.pdf

A fresh link-follow attempt again timed out before returning PDF bytes. Search results found secondary claims that Memo CMOH/Samiti/1018 dated 06-11-2026 changes BAMS to BHMS in the mode-of-selection wording, but no primary corrigendum bytes were available. This secondary claim is NOT accepted as evidence. Do not change qualification, selection wording, application dates, deadline or `public_state`.

F16 remains PARTIALLY RESOLVED / OPEN.

## Other acceptance gates — unchanged

Last recorded inventory remains: 35 exams (0/35 public `source_url`); 348 posts (0/348 public `source_url`); 321/348 historical internal post traces; external ledger 12 VERIFIED / 8 REVIEW_REQUIRED / 1 CANDIDATE_ONLY / 6 without external source records; 59/59 exam-authority edges still `conducting`; 7 vacancies/notices; 0 vacancy-post joins; 238 withheld post-department endpoints. These are Session 94 recorded counts, not freshly recomputed in this session.

No final candidate-SHA runtime was run. Static exporter `--check`, all six download parity checks, enhanced fixtures and full validator remain outstanding on the final candidate SHA. User-side Termux output is required; do not claim these tests passed.

## Changes and safety

This session is documentation/evidence only. No canonical JSON/CSV/relations/posts/notices/vacancies/authority rows, application code, generated outputs, database, Supabase, production, secrets, GitHub Actions, billing, deployment, PR merge or base-branch changes. No junior delegation and no paid resource use.

## Next actions

1. Add the inspected PSC PDF's page-level evidence to the cycle-specific exam evidence record; keep the 2024 cycle separate and do not patch canonical data without explicit exact approval.
2. Continue the first-party source audit for all 35 exams and 348 posts.
3. Continue F07 role taxonomy and individually evidence all 59 cycle-scoped edges; no bulk role conversion.
4. Continue F16 by obtaining the actual official corrigendum bytes from a reliable first-party route; preserve PDF/hash and inspect every page.
5. Resolve post provenance, WB-DA evidence_url, co-operative post gaps, vacancy/post relationships, unreadable attachments, department endpoints, contract, consumer compatibility, trust and rollback.
6. Run final pinned Termux syntax, fixtures, six-download parity, exporter `--check` and full validator on the exact final candidate SHA; disposition every warning.
7. Keep B2G-1 NOT ACCEPTED and B2G-2 blocked until every gate is evidenced and owner acceptance is explicit.
