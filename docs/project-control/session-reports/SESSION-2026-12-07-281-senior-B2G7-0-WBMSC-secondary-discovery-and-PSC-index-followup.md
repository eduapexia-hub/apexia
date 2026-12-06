# Senior Session 281 — B2G-7.0 WBMSC candidate discovery and WBPSC index follow-up

**Date:** 2026-12-07  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting verified HEAD:** `ba0d1d3e61690cca8d8f167216030a82c10b4edf`  
**PR:** #15 OPEN / DRAFT / UNMERGED  
**Disposition:** SECONDARY ISSUER-AUTHORED COPIES LOCATED; PRIMARY CUSTODY STILL OPEN; NO CANDIDATE PROMOTED

## 1. Bootstrap and authority

Read Library `ApexJobMasterGPT.md` v2.0, Session 280 report, archive index, current state, work register, blockers, evidence index, acceptance gates, roadmap and the Session 277 evidence ledger / append-only candidate overlay.

The live PR API reports PR #15 OPEN / DRAFT / UNMERGED with head `ba0d1d3e61690cca8d8f167216030a82c10b4edf`. The corresponding commit message is `docs(project-control): close Session 280 relay record`; its diff adds a Session 280 publication-closure entry to SESSION_LOG and identifies `ee9cbfeb14914751da7d5c215e4b63b8c390483f` as the report-publication checkpoint. The Session 280 report's earlier checkpoint SHA is therefore not treated as the live head for this session. No unexplained application or canonical-data change was observed in the current state reviewed.

Continued only the exact Session 276 owner-approved one-time/manual/read-only public issuer-source scope. No new candidate scope was added. No junior task was assigned.

## 2. WBMSC secondary discovery — B4C-048

A third-party-hosted copy of issuer-authored WBMSC Advertisement No. 12 of 2025 was opened and inspected:

- URL: https://files.allgovernmentjobs.in/public/2025/11/1764130594c0f73506d30d2e31af6877e51d665decdbf25535.pdf
- Issuer/document identity in copy: West Bengal Municipal Service Commission, Advertisement 12/2025, dated 24.11.2025.
- Title: Recruitment Examination 2025 for Assistant Engineer (Civil), Sub-Assistant Engineer (Civil) and Draftsman under Changrabandha Development Authority.
- The copy identifies three post streams under one advertisement and cites UDMA approval / requiring-body correspondence.
- Its method-of-recruitment section states a written objective OMR examination (200 marks: 100 questions × 2; one-mark negative marking; 1.5 hours) followed by Personality Test (40 marks).
- The post-wise syllabus statements describe degree-level Civil Engineering for AE(Civil), diploma-level Civil Engineering for SAE(Civil), and Madhyamik-standard GK/English/current affairs/mathematics plus diploma course content for Draftsman.

**Adjudication:** This is a useful detailed discovery lead, not issuer-primary verification. Do not treat the three post streams as three separate recruitment cycles. Keep B4C-048 REVIEW_REQUIRED until the official WBMSC-hosted original and relevant follow-up/corrigenda are retrieved and independently checked. No raw bytes, file size, MIME, page count or SHA-256 were retained.

## 3. WBMSC secondary discovery — B4C-047

A third-party-hosted Scribd copy of issuer-authored WBMSC Advertisement No. 09 of 2025 was inspected:

- URL: https://www.scribd.com/document/928751774/Emp-Notice-Wbmsc-Web-22-Direct-Dated-22092025
- Issuer/document identity in copy: West Bengal Municipal Service Commission, Advertisement 09/2025, dated 22.09.2025.
- Title identifies recruitment to 11 post categories under Newtown Kolkata Development Authority (NKDA).
- The copy describes written OMR test (200 marks; 100 MCQs × 2; one-mark negative marking; 90 minutes) and Personality Test (40 marks).
- The copy expressly says the syllabus will be notified later on the WBMSC website.

**Adjudication:** One bounded NKDA advertisement identity with multiple post categories; do not count each post as a separate cycle. The syllabus remains unverified. Third-party hosting prevents primary-source promotion. Keep B4C-047 REVIEW_REQUIRED.

## 4. WBMSC secondary discovery — B4C-040

A third-party-hosted copy of issuer-authored WBMSC Advertisement No. 04 of 2025 was inspected:

- URL: https://www.indiaexamalert.com/wp-content/uploads/2025/08/indiaexamalert-WBMSC-Mazdoor-under-KMC-Notification-2025-1.pdf
- Issuer/document identity in copy: West Bengal Municipal Service Commission, Advertisement 04/2025, dated 14.08.2025.
- Title identifies Conservancy Mazdoor under Kolkata Municipal Corporation; the copy states 675 vacancies.
- The advertisement says the examination date and scheme/syllabus will be published on the WBMSC website in due course.

**Adjudication:** The copy is secondary-hosted and does not establish the examination scheme. The exact official WBMSC direct-download locator already recorded in the base inventory remained inaccessible when rechecked in Session 279; the official WBMSC root was also inaccessible in this session. Keep B4C-040 REVIEW_REQUIRED. Do not infer an exam pattern from the copy.

## 5. WBPSC follow-up

The official PSC announcement search result continues to identify Indicative Advertisement 18/2024 for Motor Vehicle Inspector (Technical), but no detailed advertisement or scheme/syllabus was recovered in this pass. The official PSC syllabus index visible in the retrieved page does not show an 18/2024 MVI Technical scheme among the displayed entries. This bounded index observation is not proof that no later scheme exists.

No exact KPS recruitment-cycle advertisement or official scheme was recovered. Keep B4C-011 and B4C-065 unresolved as before; do not borrow the MVI Non-Technical 2019 scheme or an unrelated agriculture syllabus.

## 6. Evidence and repository changes

Appended three discovery-only rows to:
`docs/b2g/B2G-7.0_SESSION277_PRIMARY_SOURCE_EVIDENCE_LEDGER_2026-12-06.csv`

- `S281-WBMSC-040-SECONDARY-001`
- `S281-WBMSC-047-SECONDARY-001`
- `S281-WBMSC-048-SECONDARY-001`

Appended three candidate-level entries to:
`docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv`

- B4C-040: issuer-authored copy is secondary-hosted; scheme deferred to later WBMSC notice; remains REVIEW_REQUIRED.
- B4C-047: NKDA 09/2025 identity and two-stage structure appear in secondary copy; syllabus deferred; remains REVIEW_REQUIRED.
- B4C-048: Changrabandha 12/2025 one-advertisement / three-post-stream structure and scheme appear in secondary copy; remains REVIEW_REQUIRED pending issuer-original verification.

Updated archive README and project-control records. The 69-row base candidate inventory, 35-family crosswalk, canonical app data and historical overlay rows remain unchanged.

## 7. Limitations and non-actions

- Third-party mirrors are discovery-only; no candidate was promoted to VERIFIED.
- No original source bytes were retained and no SHA-256/file metadata is claimed.
- No official WBMSC primary PDF was retrieved.
- No WBHRB GNM, WBSSC Special Educator/original NTS, WBPSC KPS, P&RD or co-operative primary source was newly verified in this session.
- No independent reviewer was available/performed.
- No tests, builds, Actions, runtime, automated crawling, login/CAPTCHA access, DB/schema/canonical writes, secrets/account access, deployment, billing, paid services, merge or PR closure occurred.
- B2G-7.0 remains IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; recruitment-cycle/stage/paper/subject/topic denominator NOT FROZEN.
- B2G-7.1 onward remains gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE.

## 8. Exact next action

Continue the exact approved candidate list, prioritising issuer-hosted originals and schemes for WBSSC B4C-028/029/057, WBHRB B4C-062/064, remaining WBMSC B4C-036–048, WBPSC B4C-011/065, P&RD B4C-069 and co-operative B4C-068. Preserve secondary discovery separately from primary evidence. Once acquisition attempts are complete, perform the bounded 35-family official-index completeness review and independent recruitment-cycle denominator reconciliation. Do not seal B2G-7.0 or begin 7.1 prematurely.

## 9. Publication and verification

- Starting live PR head: `ba0d1d3e61690cca8d8f167216030a82c10b4edf`.
- Report and evidence/control updates are published in this session on the same development branch.
- Final branch head and PR metadata must be re-fetched after all sequential file commits; the final value is recorded in the owner handover and SESSION_LOG.


### Final publication verification addendum

- Final verified branch / PR #15 head after all Session 281 report, evidence and control-record commits: `41feb87592033fd1f93cce205514450ba53e2292`.
- PR #15 re-fetched: OPEN / DRAFT / UNMERGED; base `senior/b2g-0-blueprint-reconciliation-2026-12-01`; head `senior/b2g-1-data-foundation-2026-12-01`.
- Fetch-back verified this report, the archive README index, three evidence rows, three candidate adjudications, CURRENT_STATE, WORK_REGISTER, BLOCKERS, EVIDENCE_INDEX, SESSION_LOG, ACCEPTANCE_GATES and MASTER_ROADMAP.
- No merge, close, deployment, runtime, tests, Actions, database or canonical-data action occurred.
