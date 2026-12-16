# M5 R10 — row-level cross-package evidence-join ledger (Session 486)

**Date:** 12 December 2026 (Asia/Kolkata)  
**Work ID:** M5-R10-ROW-JOINS-486  
**Branch:** senior/b2g93-alert-runtime-truthfulness-2026-12-10  
**PR #32:** OPEN / DRAFT / UNMERGED  
**Starting HEAD:** 789125cb02cfe965c92ef0582d6b59f4d53c345d  
**Matrix:** M5_R10_CROSS_PACKAGE_ACCEPTANCE_MATRIX_SESSION482.md — working revision 0.4  
**Disposition:** FIRST-PASS TRACEABILITY JOINS RECORDED; M5 ACCEPTANCE OPEN.

## 1. Scope and evidence rules

This continues Session485. It joins the remaining R10 rows to controlling work-register entries, accepted decisions, source/contract artifacts, exact Git blob SHAs, existing validation and unresolved qualifications. It reuses the Session485 A–P ledger; no source, syllabus, semantic or recruitment-site research was repeated.

This is a traceability ledger, not a test pass, criteria pass or package seal. A row is joined when its governing evidence and material gap are traceable. That does not mean the requirement has passed. Existing denominators and owner decisions are reused without reinterpretation.

First-pass top-level joins recorded here:
- R0–R9: 10/10;
- B0–B8: 9/9;
- B2G-5 through B2G-9: 5/5 parent rows, with substages listed;
- G-01 through G-13: 13/13.

Combined with Session485 A–P (16/16), this links 53 top-level R10 rows for traceability only. No test was executed in Session486.

## 2. R0–R9 row-level joins

| Row | Principal evidence and exact blob SHA | Existing evidence / validation | R10 disposition and residual |
|---|---|---|---|
| R0 — control / reproducibility / relay | ApexJobMasterGPT.md 2efdb581f616c6bebd41399ffb86b25bef6466d; M5_M6_MASTER_EXECUTION_PLAN.md a1cf92d7bcb76001e9a1cff6a08746547cc5ee46; CURRENT_STATE.md 70a37e1099ff7585ae01dadefd508c93a8a1d523; WORK_REGISTER.csv a50f2baf88eabe86e3fd4c5104a482b57af7033b. | Session485/486 checkpoints, live PR metadata and exact-SHA evidence are recorded in the control centre. | CONTINUOUS / TRACEABILITY JOINED. Keep future edits tied to exact SHA and preserve low-noise relay discipline. R0 does not imply overall M5 acceptance. |
| R1 — official source universe | B1.6 master ledger ae6f443b51630ed55839f5d0d575b49683728c43; B1.6 README 2e6ec805e4a801e84e352cbda5378b91dfa34efe; known gaps fe83bf7162e2d805f67e4b4758b1d85dfe12ade0; B1.2 coverage matrix 5212cdd785f540e4cc0e44d0ab17fa9436ebd4fc. | Owner-sealed B1 evidence phase: 495 source observations (154 + 232 primary index candidates + 105 secondary IGOD + 4 minority-share JVs). | COMPLETE WITH QUALIFICATIONS as evidence phase; GLOBAL R1/G-01 NOT PASSED. 495 are observations, not unique employers/recruiters. Thirteen gaps, 26 unexposed IGOD rows, PC-B-001 and PC-B-005 remain. |
| R2 — authority / host / route identity | B0 senior review de89639057b57b3c9a8d9807c5892bcdc8934d46; B2 conflict record 6791ef2d1a2db51500b3a360a1b1f7ed4668a8e0; 62-row assignments 6ffaa3996fdaaef6b1bf226bd21db36b4a3d81f1; B1.5 crosswalk a2629f6328206a39342b7c3c803b1abdd36a2e2a. | B0 historic 214 cohort matched 214/214 and 14 core-file hashes verified. | B2/R2 OPEN. Keep 214 historic rows, 268 current authorities, 145 P4 hosts and 62 assignments distinct. Thirteen family + two listing disputes, 19 historic parser/M5-family differences, seven public-label differences and M5-FA-023 remain. |
| R3 — recruitment role taxonomy | B1.4 shared-route verification d5d306b1aec220378eca7d09f02ad25a9b57ef6d; B1.5 identity crosswalk a2629f6328206a39342b7c3c803b1abdd36a2e2a; B2G-1 role vocabulary proposal 08c93dc1d842ef083bc56be0bcfdcfb25cc61195. | Existing role vocabulary and shared-route evidence are linked. | B3/R3 OPEN; work-register row remains unassigned/open. No complete per-authority role table. Employer, conducting authority, notice publisher, application vendor and source host must remain distinct; unsupported roles stay unresolved. |
| R4 — exam / post / cycle inventory | B2G-9.0 route matrix 924bce5f42b9fc7646739d8fc77dffdfec72988a; B2G-9.1 35-row disposition 0a1e5dbfea111153b8a9c59ff301155f44014403; cycle-role manifest 1acc0e87cc37b5058843b72bd17a006832674f9d. | B2G-9.1 preserves legacy relations and adds 27 cycles, 27 cycle-role edges and two aliases. | B4/R4 PARTIAL. Thirty-five historical family rows are not a verified cycle denominator. Review-required/held relations and source/identity gaps remain; the additive layer does not certify every exam/post/route/cycle/stage. |
| R5 — syllabus handoff | B5 starter 7b3c9f7fe5341c852ec1d14cea55d616a6f77e81; B2G-7.2 gap matrix a677b0c06ec01e54301a049068b09c741dd554ff; B2G-7.3 contract 8d6beabba806d336e7450825d6efb7d46dc9a6d8; executable oracle 716f90cc9f0a50d4deb9bdfbb1bb234cb0370e6d. | Twenty-one starter rows are research evidence. B2G-7.2/7.3 define extraction/provenance/hierarchy; 7.3 isolated regression recorded 74/74 on the 9.4 candidate. | B5/R5 OPEN. Twenty-one leads are not complete current syllabus coverage. Full exam-cycle/stage/paper/subject/topic extraction and B2G-7.4/7.5 remain incomplete. Synthetic tests are not official coverage. |
| R6 — readers / capture / pagination | P4 readiness 779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f; assignments 6ffaa3996fdaaef6b1bf226bd21db36b4a3d81f1; WP dispositions 5e8c39527785f2b15ad83e55f8cff33dd2b3a6fd; custom dispositions d94858161e2865995512b6a21b077db7fa3f1017; reader table c4807bbef6084408e1774a1bac0b3ae5bbc3bb10; discovery 69eafa0df2dc00fba121624ac2e7e7d9bc5f37e1; family reader 5007b578b15078684bac6a3e8180f448fde4403d. | P4 is 145 checked = 62 LIST-PARSEABLE + 83 non-parseable (46 no-answer, 21 listing-not-found, 16 needs-browser). | B6/R6 PARTIAL. Four verified WP profiles still have assignment reconciliation open; 58/62 are profile-open/reconstructed; 50 are NOT_ASSESSED. Custom/NIC, pagination, archive and real-family fixtures remain incomplete; no claim of 62 completed readers. |
| R7 — classifier ground truth | Classification tests 7968834b51cfd2c15e5ab45a256d1ada0a2fc47b; contract tests 0ec348482406aa6929da6638b47466360145ab5f; carry-forward d194cbb76ad7d8539a4541378ca1cb6a5c728096. | Synthetic/source-contract cases are in the M5 Python suite; 287 Python tests passed at 8722e9f… in Actions 48984222318. | B7/R7 OPEN. No representative adjudicated real-notice/negative dataset or credible per-class metrics. Synthetic tests and a few observed titles are not ground truth; CF-M5-12 remains open. |
| R8 — Stage 1 / Stage 2 persistence | Proposal 01166278ab14e1e23ef47dba92c9e939748dd744; schema reconciliation 87b3029536f40bb596578706ef9b34cdbe0a58e2; contract.py ba0ba04110b4f18aec0c6fb9ed4fcd5cbce458b7; persistence.py ec1c1a56ac72984b1f881a09d061f4942453c028; test_persistence.py 5091c7daf27f8858290952161c225437a437c5fb. | In-memory contracts, server-only adapter, offline tests and historical validation-project evidence exist. | B8/R8 IN PROGRESS; production compatibility BLOCKED. No authoritative production migration chain or proven job_notices production DDL; notifications_posts/sources/feed_items have different semantics. Protected authenticated validation configuration remains unavailable. Do not repurpose feed_items.raw. |
| R9 — final integrated candidate QA | Session480 report b063efbfa3df24841fd8fe9d740276a501c62583; current state 70a37e1099ff7585ae01dadefd508c93a8a1d523. | Exact 9.4 candidate 0e2e94ed… passed Actions 48974218163 (6/6). Later code/config candidate 8722e9f… passed 5/6 in 48984222318; web/build, mail, Python 287, B2G-7.3 and synthetic PG17 passed; API job failed closed before HTTP because required Variables were absent. | R9 PARTIAL — final candidate not acceptable yet. The 9.4 6/6 result is bound to its old exact SHA. Current 8722e9 API probe made no request. Run the API/integrated gate only after safe owner-controlled modern public config is provisioned. |

## 3. B0–B8 row-level joins

| Package | Controlling evidence and exact blob SHA | Current disposition | Material residual |
|---|---|---|---|
| B0 | Senior review de89639057b57b3c9a8d9807c5892bcdc8934d46. | COMPLETED WITH QUALIFICATIONS for historical recovery only: 214/214 cohort matches, 14 core files verified. | Does not close modern B2 identity or B6 reader-family correctness. Original archive checksum/CRC is manifest-reported, not independently recomputed. |
| B1 | B1.6 ledger ae6f443b51630ed55839f5d0d575b49683728c43; README 2e6ec805e4a801e84e352cbda5378b91dfa34efe. | COMPLETE WITH QUALIFICATIONS as evidence phase. | PC-B-001/005, 13 gap rows and 26 unexposed IGOD observations remain; global G-01 not passed. |
| B2 | Conflict 6791ef2d1a2db51500b3a360a1b1f7ed4668a8e0; assignments 6ffaa3996fdaaef6b1bf226bd21db36b4a3d81f1. | OPEN. | M5-FA-023, 13 family and two listing disputes, 19 legacy parser/family labels and seven public-label differences remain. |
| B3 | Role vocabulary proposal 08c93dc1d842ef083bc56be0bcfdcfb25cc61195; B1.4 route review d5d306b1aec220378eca7d09f02ad25a9b57ef6d. | OPEN / unassigned in register. | No complete evidence-backed role disposition per authority; unknown roles remain unresolved. |
| B4 | B2G-9.0 matrix 924bce5f42b9fc7646739d8fc77dffdfec72988a; B2G-9.1 cycle manifest 1acc0e87cc37b5058843b72bd17a006832674f9d. | PARTIAL. | Historical family denominator and new cycle denominator remain distinct; seven review-required edges and source gaps stay visible. |
| B5 | 21-row starter 7b3c9f7fe5341c852ec1d14cea55d616a6f77e81; B2G-7.2 matrix a677b0c06ec01e54301a049068b09c741dd554ff; B2G-7.3 contract 8d6beabba806d336e7450825d6efb7d46dc9a6d8. | OPEN. | Source leads do not equal complete current official syllabus coverage; 7.4 and 7.5 remain incomplete. |
| B6 | P4 readiness 779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f; assignments 6ffaa3996fdaaef6b1bf226bd21db36b4a3d81f1; WP/custom dispositions 5e8c39527785f2b15ad83e55f8cff33dd2b3a6fd / d94858161e2865995512b6a21b077db7fa3f1017. | PARTIAL. | 62 assignments are not 62 readers; 58 profile-open, four assignment-open, 50 not assessed; pagination/custom/NIC gaps remain. |
| B7 | Classification tests 7968834b51cfd2c15e5ab45a256d1ada0a2fc47b; carry-forward d194cbb76ad7d8539a4541378ca1cb6a5c728096. | OPEN. | No representative real labelled dataset or per-class metrics. |
| B8 | Proposal 01166278ab14e1e23ef47dba92c9e939748dd744; schema reconciliation 87b3029536f40bb596578706ef9b34cdbe0a58e2; persistence tests 5091c7daf27f8858290952161c225437a437c5fb. | IN PROGRESS. | Production schema, migration history, authenticated write/read-back and recovery remain blocked/unverified; WP-M5.6 remains blocked. |

## 4. B2G-5 through B2G-9 row-level joins

| Package | Controlling decision / artifact | Current disposition | Qualification retained |
|---|---|---|---|
| B2G-5 | D-B2G-019 in DECISIONS.md blob bf4e62f9bf94009597e901134bbebe3f610a996c; architecture review 7a4cf0bd38418d12db194d1b6f2028a6a0a3fc69. | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — OFFLINE ONLY. | No scheduled Worker/Cron, live fetch, DB/schema/write, durable runtime atomicity/recovery, authenticated durable review/publication, account-headroom proof or independent review. |
| B2G-6 | D-B2G-019 handover; strategy c00b23f0a916eeaa33a2107173c379aa26c1cccd. | Documentary strategy package; matrix records accepted/approved with qualifications. Distinct from M6. | No runtime, recurring host admission/crawling, Worker/Cron, DB/write, secrets, deployment, paid resource or M6 kickoff is implied. |
| B2G-7 | Blueprint fd302863467904921fbd05a768aa79e505725ad2; 7.2 gap matrix a677b0c06ec01e54301a049068b09c741dd554ff; 7.3 contract 8d6beabba806d336e7450825d6efb7d46dc9a6d8; oracle 716f90cc9f0a50d4deb9bdfbb1bb234cb0370e6d; owner decisions bf4e62f9bf94009597e901134bbebe3f610a996c. | 7.0 qualified scope exit; 7.1/7.2 owner-accepted qualified seals; 7.3 approved qualified contract with 74/74 isolated regression evidence. | 7.4 coverage denominator, 7.5 learning-engine crosswalk, 7.6 adversarial/owner disposition and 7.7 final handoff remain incomplete. |
| B2G-8 | 8.3 safety implementation 6e795534dda71f0e622eef29915d03fd5576d363; PR #29 head dce3809140a7c990ffa41402282fbc29d9b529a1 / Actions 48986698214; D-B2G-028/029/030 in decisions blob bf4e62f9bf94009597e901134bbebe3f610a996c. | 8.3 OPEN / NOT SEALED; 8.4–8.6 owner-accepted qualified seals. | 8.3 build UNSIGNED_NETWORK_ONLY (1,327 resources / 81,678,878 decoded bytes); snapshot NOT_PROVEN_NON_ATOMIC; production signing, device quota/rollback and deployment open. Do not reopen 8.4–8.6 without a concrete trigger. |
| B2G-9 | 9.0 route matrix 924bce5f42b9fc7646739d8fc77dffdfec72988a; 9.1 cycle manifest 1acc0e87cc37b5058843b72bd17a006832674f9d; Session479 a897616a83014b73a0d9834f52afb50466262e; Session480 b063efbfa3df24841fd8fe9d740276a501c62583; Session482 46ad23f59ae4f6abbf3704fe84afbbf20c20a8e9; 9.6 report 0d44cbd5a9e824d30a759f4a5d692810d7b73f8d. | 9.0/9.1/9.2 owner-accepted qualified seals; 9.3 development-progression seal only; 9.4 exact candidate 6/6; 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications. | These do not equal M5 acceptance. Manual/device, accessibility, data-rights, deployed mail/push, Jobs API/least-privilege and production migration-baseline qualifications remain. Sole-owner review is not independent. |

## 5. G-01 through G-13 row-level joins

Controlling legacy gate source: ACCEPTANCE_GATES.md blob ef06bc4325700e84c0bd80605f5331d812956e03. Current gate dispositions remain in matrix v0.4, section 5.

| Gate | Principal evidence | Status retained | Residual / non-inference |
|---|---|---|---|
| G-01 scope / authority population | B1.6 ledger ae6f443b51630ed55839f5d0d575b49683728c43; known gaps fe83bf7162e2d805f67e4b4758b1d85dfe12ade0; assignments 6ffaa3996fdaaef6b1bf226bd21db36b4a3d81f1. | PARTIAL / FAIL FOR COMPLETENESS. | 495 observations are not unique recruiters; PC-B-001/005, 26 unexposed IGOD rows and 268/145/62 reconciliation remain. |
| G-02 canonical identity | B0 review de89639057b57b3c9a8d9807c5892bcdc8934d46; B2 conflict 6791ef2d1a2db51500b3a360a1b1f7ed4668a8e0; B1.5 crosswalk a2629f6328206a39342b7c3c803b1abdd36a2e2a. | FAIL / OPEN. | Historic recovery does not solve current identity/alias/shared-host conflicts; 13+2 disputes, 19 label differences, seven public-label differences and M5-FA-023 remain. |
| G-03 official source coverage | B1.6 ledger ae6f443b51630ed55839f5d0d575b49683728c43; P4 779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f; assignments 6ffaa3996fdaaef6b1bf226bd21db36b4a3d81f1. | FAIL. | 62 assignments reconstructed; 83 historical non-parseable hosts and other source/route gaps remain. |
| G-04 reader-family correctness | P4 readiness 779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f; WP/custom dispositions 5e8c39527785f2b15ad83e55f8cff33dd2b3a6fd / d94858161e2865995512b6a21b077db7fa3f1017. | PARTIAL. | Four WP profiles do not equal reconciled assignments; custom/NIC/S3WaaS and family fixtures incomplete. |
| G-05 pagination / archive | P4 readiness 779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f; carry-forward d194cbb76ad7d8539a4541378ca1cb6a5c728096; WP/custom dispositions above. | PARTIAL / FAIL FOR GLOBAL COMPLETENESS. | WBCSC pages 2–4, Bankura/Alipurduar, archive/unsupported states and all-family pagination remain. |
| G-06 classifier accuracy | Classification tests 7968834b51cfd2c15e5ab45a256d1ada0a2fc47b; CF register d194cbb76ad7d8539a4541378ca1cb6a5c728096. | FAIL. | No representative real labelled corpus, adjudication or per-class metrics; synthetic tests do not equal ground truth. |
| G-07 exam / recruitment routes | B2G-9.0 route matrix 924bce5f42b9fc7646739d8fc77dffdfec72988a; 9.1 cycle manifest 1acc0e87cc37b5058843b72bd17a006832674f9d; 35-row disposition 0a1e5dbfea111153b8a9c59ff301155f44014403. | FAIL against legacy completeness requirement; later additive evidence joined. | Preserve historic 35 family rows vs 27 cycle records/27 edges; no proof of full exam/post/route denominator. |
| G-08 syllabus coverage | B5 source starter 7b3c9f7fe5341c852ec1d14cea55d616a6f77e81; B2G-7.2 matrix a677b0c06ec01e54301a049068b09c741dd554ff; 7.3 contract 8d6beabba806d336e7450825d6efb7d46dc9a6d8. | FAIL against legacy full-coverage criterion. | Twenty-one leads and 7.2/7.3 contracts do not provide complete syllabus coverage; 7.4/7.5 remain incomplete. |
| G-09 Stage1/Stage2 persistence | Proposal 01166278ab14e1e23ef47dba92c9e939748dd744; schema reconciliation 87b3029536f40bb596578706ef9b34cdbe0a58e2; persistence tests 5091c7daf27f8858290952161c225437a437c5fb. | PASS — VALIDATION SCOPE ONLY in legacy gate history; current R8 still in progress. | Validation-project write/read-back is not production schema/migration proof or current authenticated validation. |
| G-10 integrated regression | Session480 report b063efbfa3df24841fd8fe9d740276a501c62583; Actions 48974218163 at exact SHA 0e2e94ed49c92b41ae6fcd3894a05116edacc236; current changed candidate 8722e9f… Actions 48984222318. | Historical 9.4 exact-candidate PASS 6/6; later changed candidate PARTIAL 5/6. | API job on 8722e9f failed before HTTP due missing Variables; no latest HTTP result and no final-candidate acceptance. |
| G-11 operations / continuity | D-B2F-G11-014 in DECISIONS.md blob bf4e62f9bf94009597e901134bbebe3f610a996c. | DEFERRED / OPEN / NOT SEALED. | No production export, encrypted backup, independent retention, full PG17 restore, integrity or rollback. Deferral preserves all criteria; it does not waive them. |
| G-12 risk disclosure / review | D-B2G-037 / D-B2G-038 in DECISIONS.md blob bf4e62f9bf94009597e901134bbebe3f610a996c; matrix v0.4 and this ledger. | PARTIAL. | Owner-only final review does not constitute independent peer review or certification; final consolidated risks remain for R10. |
| G-13 owner M5 acceptance | M5_BASELINE.md d9646f05c6ee49168c24052fa487d9245d3ed3ae; carry-forward d194cbb76ad7d8539a4541378ca1cb6a5c728096; owner decisions bf4e62f9bf94009597e901134bbebe3f610a996c. | NOT ACCEPTED. | O1–O7 remain [ENG] proposals awaiting owner confirmation under CF-M5-13. 9.5/9.6 approvals are not M5 acceptance; distinct explicit M5 acceptance is required. |

## 6. O1–O7 and protected deferrals

O1–O7 remain [ENG] proposals in M5_BASELINE.md and CF-M5-13. No later owner decision in Sessions482–485 expressly confirms them as formal M5 exit tests. They remain PENDING EXPLICIT OWNER CONFIRMATION, not passed, waived or rejected.

D-B2G-037 makes the project owner the sole reviewer. Owner-only review is not independent peer review; do not request a second reviewer.

B2-F G-11 remains DEFERRED / OPEN / NOT SEALED under D-B2F-G11-014. This is separate from B2G-6 and separate from M6. The deferral preserves all backup/restore criteria and does not pass or waive them.

## 7. Traceability result and acceptance truth

| Evidence group | First-pass parent joins | Meaning |
|---|---:|---|
| A–P (Session485 ledger) | 16/16 | Traceability only |
| R0–R9 | 10/10 | Row-level traceability only |
| B0–B8 | 9/9 | Row-level traceability only |
| B2G-5 through B2G-9 | 5/5 | Parent rows joined; incomplete substages remain open |
| G-01 through G-13 | 13/13 | Gate-to-evidence/residual traceability only |

This is not an acceptance percentage. It does not convert OPEN, PARTIAL, FAIL, BLOCKED, DEFERRED, NOT RUN, UNKNOWN or NOT ACCEPTED into PASS. B2G-8.3 remains OPEN; R8 production compatibility remains blocked; R9 latest changed candidate remains 5/6; G-11 remains deferred; O1–O7 await explicit owner confirmation.

## 8. Next action

Continue from this ledger and Session485's A–P ledger. Resolve only a specific row mismatch, stale artifact, evidence contradiction or missing frozen criterion. Do not restart syllabus/source/semantic/site research or rerun unrelated tests. The current Supabase/API workflow stays fail-closed until the owner securely provisions modern public configuration through account settings; no credential belongs in chat or repository.

M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE.


---

## Session 487 addendum — O1–O7 evidence map

Session487 adds a detailed evidence map at **M5_R10_O1_O7_PROPOSED_CRITERIA_EVIDENCE_MAP_SESSION487.md**. It distinguishes source-captured ITEMS/EMPTY evidence from synthetic fixtures, source-bound host profiles from unresolved assignments, rule-contract tests from real classifier accuracy, explicit state labels from reader completion, fake persistence from database verification, archive dispositions from an archive reader, and the latest 5/6 integrated run from historical exact-SHA 6/6 evidence.

O1/O2/O5 remain PARTIAL; O3 has bounded implementation/test-contract evidence but no representative ground truth; O4 has bounded metadata coverage only; O6 is not implemented; O7 remains open/not met. This does not change any criteria status.

O1–O7 remain [ENG] proposals pending the explicit owner decision under CF-M5-13. Session487 did not run tests or change application code. The latest M5 Python result remains 287/287 at exact application SHA 8722e9f050851005c2b1db7ea7c75d58338e0393; integrated run 48984222318 remains 5/6 because the API job stopped before HTTP due absent public Variables.


---

## Session 488 addendum — R8 / WP-M5.6 production persistence catalogue

Read-only production catalogue at project grpljrehqhauydoxvgwx (ACTIVE_HEALTHY, PostgreSQL 17.11) did not find m5_stage1_cards or m5_stage2_enrichments in any non-system schema. Supabase migration-list interface returned an empty list. Production does contain distinct public.notifications_posts, public.sources, public.feed_items and jobs.job_notices relations; none is an approved substitute for the immutable M5 Stage 1 / append-only Stage 2 contract.

The repository migration 20261129125309_m5_stage1_stage2_persistence.sql is explicitly validation-only. Historical Session31 records successful application and SQL-level tests in the separate validation project under owner approval limited to validation; the validation DB could not be freshly queried in Session488. No production mutation occurred.

**R8 remains BLOCKED / NOT ACCEPTED.** The live schema absence is now confirmed; the authoritative migration baseline, production contract approval, backup/restore/rollback, secure deployed writer and real DB read-back remain open. See Session488 report and M5_STAGE2_SCHEMA_RECONCILIATION.md addendum.


---

## Session 489 addendum — R7 / CF-M5-12 captured-title classifier calibration

Added `app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv` (71 rows, six existing source hosts, four provisional P4 labels), `app/jobs/_tests/m5/test_classifier_ground_truth.py`, and source-backed rule refinements in `app/jobs/_watch/contract.py`.

The provisional single-pass label distribution is Application 24, Cancellation 2, Corrigendum 2, Panel 2, Result 15 and Unclassified 26; the fixed regression matched 71/71 after preserving the pre-existing generic cancellation behavior. There are zero real Admit card titles. This is not representative accuracy or inter-rater agreement. P4 identity remains reconstructed under CF-M5-07; WBCSC is a partial one-page capture, and SHG-WBSCL is historical-only. R7/B7/G-06/CF-M5-12 therefore remain PARTIAL / OPEN. No new source retrieval or canonical/production changes.


## Session489 verification — exact candidate CI

Implementation `d10399b925d945111ac7536a4794c29f3b57ba99`; run `48996545912`: five jobs pass including M5 Python 292/292, web, mail, disposable PG17 fixture and B2G-7.3 synthetic. Anonymous API job fails closed before HTTP due missing current public Variables and logs “no request sent”. Overall workflow 5/6, not green. R7 remains PARTIAL / OPEN.


## Session 501 addendum — current exact-candidate evidence (16 December 2026)

The 53 first-pass R10 joins remain. Candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` passed integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) 6/6 and standalone probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116). The 24 commits to Session501 start `0dcd939d3db6d1c286cfcd75b111690963c330db` are docs-only. R9/G-10/O7 now reference current-candidate automated CI; O1–O7 remain [ENG] pending CF-M5-13. No row join is converted into criterion acceptance; F9.3-007/010/011 remain open.


## Session518 addendum — public-label comparison completed; B2 remains open

Session518 classifies all seven historical/current public-label field differences as a historical status-derived label versus current corpus-designation/lifecycle-field separation. No owner-approved semantic migration decision was found; no canonical label/status change is authorised. The six legacy and one merger-pending statuses remain represented. The wbbeprimary-org current Official designation remains unsupported by existing WBBPE first-party evidence and is held.

This does not close B2, CF-M5-07 or G-02. M5-FA-023 remains unresolved. Session506's five-URL attempt is exhausted and must not be repeated from this runtime. Continue only a specific evidence-backed family/listing/identity row mismatch using existing repository evidence, or wait for an exact, policy-compliant approved capture scope in a suitable environment. Do not restart broad source/site research. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
