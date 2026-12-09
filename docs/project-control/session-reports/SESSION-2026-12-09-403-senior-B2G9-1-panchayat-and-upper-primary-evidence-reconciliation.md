# Senior Session 403 — B2G-9.1 Panchayat and Upper Primary evidence reconciliation (2026-12-09)

## Instruction and recovered context
Continue the owner's standing instruction to develop Apexia Jobs, resuming B2G-9.1 after Session 402. Read `ApexJobMasterGPT.md` from Library and recovered the archive index, CURRENT_STATE, MASTER_ROADMAP, SESSION_LOG, WORK_REGISTER, EVIDENCE_INDEX, PR #28 description, Session 402 report and 59-row F07 reconciliation crosswalk.

## Repository checkpoint
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`
- Starting HEAD: `987376809ba2398b12a7003f9d688010adef55d9` (Session 402 control-sync commit / PR #28 head)
- PR #28: open, draft, unmerged; base remains the B2G-9.0 product-surface branch. No merge action.
- Session 403 evidence CSV commit: `7a62e295d6ca27d554008809167db00310fa1b5c`
- GitHub connector was used; local Git working-tree status was not available.

## Investigation (checked 2026-12-09)

### A. Upper Primary TET versus SLST appointment selection
1. Reopened the old-host WBSSC counselling notice for 79 petitioners in 1st SLST(AT), 2016, Upper Primary: `https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_Counselling_Upper_79_Petitioners_1stSLSTAT2016_05_Nov_2026.pdf`. It is a recruitment/counselling lifecycle notice, not a TET examination notice.
2. Inspected the issuer-authored 1st SLST(AT) Upper Primary 2016 notification copy: `https://www.wbsschelpdesk.com/info/downloads/TET2015/Notification-UPPER_PRIMARY-2016_web.pdf`. The copy bears the West Bengal Central School Service Commission heading, Memo 861/6723/CSSC/ESTT/2016 dated 23-09-2016, and states that TET examinations 2011 and 2015 conducted by the Central School Service Commission are valid and used for 40-mark TET weightage in the separate Upper Primary SLST appointment selection. The same notice distinguishes TET weightage, academic/professional qualification and personality test in the recruitment merit process.
3. The PDF is hosted on a non-Commission helpdesk domain. It is issuer-authored content, but its hosting location is not first-party provenance. The original contemporaneous TET 2011/2015 notices and a first-party archive locator were not recovered. Therefore this supports bounded candidate evidence for two distinct prior TET cycles and their use in 2016 recruitment, not a fully verified original TET source chain.
4. Reopened WBBPE's official notice index: `https://wbbpe.wb.gov.in/pages/notice.aspx`. It explicitly labels TET-2022 and TET-2023 for Classes I-V (Primary). This does not support reassigning those primary TET cycles to Upper Primary.
5. Current WBSSC portal `https://www.westbengalssc.com/otrgrpcd/recruitment/` supports the Commission's Upper Primary teacher appointment-selection rules/streams, not a standalone current Upper Primary TET. Keep eligibility-test cycles separate from SLST recruitment cycles.

**Disposition:** F07 rows #53 and #54 retain their historical role/disposition and cycle-unbound state. New Session 403 annotations clarify that the exam slug `upper-primary-tet` may refer to historical TET 2011/2015 eligibility evidence, while the cited 2016 Upper Primary SLST is a separate appointment-selection cycle. No cycle ID or canonical relationship is created. Original TET notice provenance remains unresolved.

### B. Panchayat 6,652-post direct recruitment
1. Reopened P&RD Order 5198-PN/O/III/2E-12/2012 dated 28-08-2023: `https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf`. It reconstitutes district-level selection committees for recruitment under Gram Panchayat, Panchayat Samiti and Zilla Parishad/Mahakuma Parishad establishments, with a separate hill-area structure for Darjeeling/Kalimpong GTA areas.
2. Recovered and inspected the exact P&RD Notification I/488949/2024 dated 27-02-2024: `https://pnrdblob.blob.core.windows.net/public/PNRD_HRMS_PROD/BULLETINBOARD_IMG/f71af53b-09f1-4906-b5c8-357c96565feb-Order%20Copy.pdf`. The Governor's notification concerns direct recruitment to an aggregate 6,652 vacancies across Gram Panchayats, Panchayat Samitis, Zilla Parishads and Siliguri Mahakuma Parishad. It directs each district DLSC and the separate GTA hill-area DLSC to take appropriate recruitment action under extant rules.
3. The official P&RD Panchayat Recruitment Management System is `https://wbprms.in/`, branded as a Department of Panchayats & Rural Development initiative. It is recorded as a recruitment-management portal, not as a separate recruiting authority.
4. This is strong exact-cycle framework evidence for the contradiction on F07 edges #13 and #14: DLSA/WBSLSA are not the evidenced conducting actors for the 6,652-post Panchayat recruitment. P&RD is the issuing/administrative department; district-level selection committees are the recruitment-selection actors; PR-body establishments are employers.
5. The 6,652 aggregate spans multiple districts, institutions and post categories. Annexure-level district/post mapping, named committee members, individual employer/post advertisements and selection notices remain outstanding. No single statewide DLSC identity is inferred.

**Disposition:** Rows #13 and #14 retain their contradicted DLSA/WBSLSA relationship history. The exact 2024 notification and statutory framework are appended as stronger evidence; no canonical relation deletion/replacement or district-specific authority IDs are introduced.

## Crosswalk integrity
- The F07 crosswalk remains 59 data rows.
- Four append-only Session 403 columns added; total 52 columns.
- Four rows annotated: #13, #14, #53, #54. The other 55 rows are explicitly marked `NOT_REVERIFIED_SESSION403`.
- CSV structural check: 59 data rows, 52 columns, zero malformed row widths.
- Exact cycle bindings remain unchanged; the 37 previously identified unbound edges are not reduced by candidate evidence annotations.

## Files changed
- `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv` — appended four Session 403 evidence columns and four row annotations.
- This session report.
- Archive README and project-control checkpoint/log/roadmap/evidence/work register updated in the control-sync commits following the CSV.
- PR #28 description updated to summarize Session 403 after verification.

## Tests and non-actions
- Deterministic CSV structural integrity check: PASS (59 rows, 52 columns, 0 malformed widths).
- No application tests, Actions, builds, runtime/browser/HTTP/device checks or local Git commands were run.
- No canonical JSON, IDs, public relations, database/schema, app code, auth/RLS, secrets, production deployment, billing, merge or PR closure.
- No source claim beyond the exact documents and portal pages listed above. Third-party hosting limitation for the 2016 TET notification copy remains explicit.

## Status and next action
- B2G-9.1 remains IN PROGRESS; PR #28 remains OPEN/DRAFT/UNMERGED.
- B2G-9.0 remains owner-accepted SEALED WITH QUALIFICATIONS under D-B2G-031; B2G-8 overall remains NOT SEALED; B2-F G-11 remains DEFERRED; M5 remains NOT ACCEPTED; M6 remains ineligible.
- Next: continue the remaining 55 F07 rows using exact primary-source evidence, then reconcile the 380 authority-post and 145 exam-post relationships with deterministic integrity checks. Keep the 59-edge denominator and do not create cycle joins from framework-level or third-party-hosted evidence.
