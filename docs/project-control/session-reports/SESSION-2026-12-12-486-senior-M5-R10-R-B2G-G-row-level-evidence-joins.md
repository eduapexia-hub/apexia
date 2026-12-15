# Senior Session 486 — M5 R10 R/B2G/G row-level evidence joins

**Date:** 12 December 2026 (Asia/Kolkata)  
**Work ID:** M5-R10-ROW-JOINS-486  
**Repository / branch:** eduapexia-hub/apexia / senior/b2g93-alert-runtime-truthfulness-2026-12-10  
**PR #32:** OPEN / DRAFT / UNMERGED  
**Starting HEAD:** 789125cb02cfe965c92ef0582d6b59f4d53c345d  
**Scope:** first-pass row-level joins for R0–R9, B0–B8, B2G-5…9 and G-01…G-13.

## 1. Continuity and scope

Continued directly from Session485. Reused the Session485 A–P ledger and matrix v0.3; no A–P re-audit or underlying source research was repeated.

The live PR #32 branch/head was re-fetched before writing. PR #32 was OPEN / DRAFT / UNMERGED at the starting SHA above, on the expected branch/base. PR #33 remains an older-base draft and was not modified. PR #29 remains the separate B2G-8.3 draft.

Frozen scope: control/evidence documentation only. No application code, tests, fixtures, canonical data, reader assignments, database, credentials, environment variables, provider settings, production services or PR lifecycle state were changed.

## 2. Work completed

Created M5_R10_ROW_LEVEL_JOIN_LEDGER_SESSION486.md, advanced the R10 working matrix to revision 0.4, and corrected two pre-existing WORK_REGISTER.csv quote-boundary defects under R0.

First-pass row-level joins recorded:
- R0–R9: 10/10 parent rows;
- B0–B8: 9/9 parent rows;
- B2G-5 through B2G-9: 5/5 parent rows, with relevant substage dispositions;
- G-01 through G-13: 13/13 legacy gate rows.

Together with Session485 A–P (16/16), 53 listed top-level rows now have traceability pointers to their controlling artifacts/decisions, blob SHAs, existing validation and unresolved residuals. This closes the first-pass traceability gap only; it does not pass any criteria or accept M5.

## 3. Material evidence retained

- B1 remains 495 source observations / 13 known gaps; 495 is not a unique employer/recruiter count. The 214 historic, 268 current authority, 145 P4 and 62 assignment populations remain distinct.
- P4 remains 145 checked = 62 LIST-PARSEABLE + 83 non-parseable (46 no-answer, 21 listing-not-found, 16 needs-browser). The 62 assignment set is not 62 completed readers: 58 remain profile-open, four verified WP profiles still need assignment reconciliation, and 50 are NOT_ASSESSED.
- The 13 family + two listing disputes, 19 historic parser/M5-family differences, seven public-label differences and M5-FA-023 remain open.
- The 21-row syllabus starter is research evidence, not complete syllabus coverage. B2G-7.4/7.5 remain incomplete.
- Synthetic classifier tests are not a representative adjudicated real-notice corpus. B7 remains open.
- Stage1/Stage2 contracts and adapter tests are linked, but production schema/migration baseline, authenticated validation and recovery remain unresolved. B8/R8 remain in progress/blocked.
- B2G-5 remains offline-only qualified; B2G-6 is a documentary strategy; B2G-7.4–7.7 remain incomplete; B2G-8.3 remains OPEN/NOT SEALED; B2G-8.4–8.6 retain qualified owner seals; 9.3 is sealed for development progression only; 9.4 is complete on its exact SHA; 9.5 is owner-accepted with qualifications; 9.6 is technical complete with qualifications.
- G-01…G-08 retain their open/partial/fail states; G-09 is validation-scope only; G-10's 6/6 pass belongs to its historical exact candidate; G-11 remains deferred; G-12 partial; G-13 not accepted.
- O1–O7 remain [ENG] proposals pending explicit owner confirmation under CF-M5-13. D-B2G-037 is the sole-owner review policy; no independent/second-person review is claimed.

## 4. Validation evidence reused

No tests were run in Session486 because only control documentation changed.

- 9.4 exact candidate 0e2e94ed49c92b41ae6fcd3894a05116edacc236: Actions 48974218163 SUCCESS, 6/6 jobs. This belongs only to that exact candidate.
- Latest changed application/config candidate 8722e9f050851005c2b1db7ea7c75d58338e0393: Actions 48984222318 completed 5/6 jobs. Web/build, mail, M5 Python 287/287, B2G-7.3 and synthetic PostgreSQL 17 passed; Jobs API step failed closed before HTTP because required repository Variables were absent. No request was sent.
- PR #29 B2G-8.3 head dce3809140a7c990ffa41402282fbc29d9b529a1: Actions 48986698214 SUCCESS on that exact head. This does not seal 8.3; unsigned/network-only and non-atomic/device/production qualifications remain.

Do not call the later PR #32 documentation head a new app-test run, and do not describe the latest changed candidate as 6/6.

## 5. Files updated

- New: docs/project-control/M5_R10_ROW_LEVEL_JOIN_LEDGER_SESSION486.md
- New: docs/project-control/session-reports/SESSION-2026-12-12-486-senior-M5-R10-R-B2G-G-row-level-evidence-joins.md
- Updated: matrix, CURRENT_STATE, README, EVIDENCE_INDEX, SESSION_LOG, session-report index and WORK_REGISTER.csv.

R0 control-record hygiene: two pre-existing WORK_REGISTER.csv rows had malformed quote/comma boundaries that split intended acceptance text into extra columns. The two rows were repaired by restoring the intended punctuation within the existing acceptance field; all populated CSV records now parse to the expected 11 columns. No work status or evidence value was changed.

All edits are control/evidence documentation only. The Library mirror is not changed; repository control files remain authoritative.

## 6. Acceptance truth and next action

R10 remains IN PROGRESS. A–P 16/16 and the 37 Session486 row joins are traceability, not acceptance. All OPEN/PARTIAL/FAIL/BLOCKED/DEFERRED/NOT RUN qualifications remain. O1–O7 require explicit owner confirmation; B2-F G-11 remains deferred.

M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE. Owner remains the sole reviewer under D-B2G-037; no independent/second-person review is claimed or requested.

**Next:** continue only against a specific residual or missing exit criterion in this ledger; do not repeat prior research or rerun unrelated tests. Restore the fail-closed API workflow only after modern public URL/publishable configuration is securely provisioned through owner-controlled settings. No secrets in chat or repository.

No production SQL/DDL/ACL/RLS/RPC/data operation, deployment, provider call/send, deletion/retention mutation, secret/variable write, paid resource, merge/close/retarget, branch rewrite or M5/M6 acceptance occurred.
