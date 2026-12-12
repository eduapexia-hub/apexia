# Senior Session 487 — M5 R10 O1–O7 proposed-criteria evidence map

**Date:** 12 December 2026 (Asia/Kolkata)  
**Work ID:** M5-R10-O1-O7-MAP-487  
**Repository / branch:** eduapexia-hub/apexia / senior/b2g93-alert-runtime-truthfulness-2026-12-10  
**PR #32:** OPEN / DRAFT / UNMERGED  
**Starting PR #32 HEAD:** c5c94a6ecc4225013d0b197e8b76167a37015f85  \n**Grouped documentation publication commit:** 057ba57f273464c03eccf095f465e13a4f280d65  
**Parent/base:** PR #31 head b4f50c6ab5716a1365645298347e6cc46e63145b  
**Tested application candidate reused:** 8722e9f050851005c2b1db7ea7c75d58338e0393  
**Scope class:** control/evidence documentation only

## 1. Continuity and frozen scope

Continued from Session 486 and the Session 485/486 R10 ledgers. No A–P or 53-row traceability join was repeated. The single delta was to resolve the next specific open R10 question: O1–O7 exist in M5_BASELINE.md as [ENG] proposals, but the owner has not confirmed or amended them under CF-M5-13.

The owner-only review rule under D-B2G-037 is preserved. No second reviewer was requested. D-B2G-038 / Session 482's qualified acceptance of B2G-9.5 is not treated as approval of O1–O7 or M5 acceptance.

## 2. Work completed

Created M5_R10_O1_O7_PROPOSED_CRITERIA_EVIDENCE_MAP_SESSION487.md. It maps each proposed criterion to:
- controlling wording and exact source/test/fixture blob SHAs;
- source-captured evidence versus synthetic fixture evidence;
- mocked/in-memory persistence versus actual database validation;
- exact-candidate automated run evidence and limitations;
- current disposition and the missing closure evidence.

Updated only R10/control documentation to link the map and record its dispositions. O1–O7 remain proposed; no proposal was promoted to approved exit criterion or PASS.

## 3. Material evidence confirmed

### O1 — reader states

Real S3WaaS fixtures and tests demonstrate Bankura ITEMS and Alipurduar EMPTY (including a terminal empty Bankura page 2). Verified WordPress source fixtures demonstrate selected ITEMS paths (SCERTWB, WBTIDCL, WBSWC and CTC). A real WordPress EMPTY state for each claimed profile is not demonstrated; generic WordPress EMPTY/UNRECOGNISED fixtures are synthetic. WBCSC's real ASP.NET capture shows 15 first-page records but an active pager, so the reader remains PARTIAL and emits zero Stage 1 cards. NIC coverage remains absent. O1 is PARTIAL.

### O2 — verbatim notice fields

The real Bankura fixture tests independently derive expected titles and assert raw dates, source URL and attachment behavior. Source-bound WordPress tests verify selected SCERTWB/WBTIDCL fields; generic contract tests are synthetic. With 50 of the 62 assignment rows still NOT_ASSESSED, completeness across all in-scope notices is not demonstrated. O2 is PARTIAL.

### O3 — explainable classifier

The current contract implements six ordered rule-based kinds, returns the matched rule explanation and falls back to unclassified. A 15-title hand-labelled sample of real P4 titles and synthetic false-positive/precedence cases are tested. The exact M5 Python job passed 287/287 at 8722e9f… . This supports the code contract only; it does not establish representative classifier accuracy. CF-M5-12 and B7/R7/G-06 remain open.

### O4 — host-state coverage

P4 readiness contains 145 host-state rows (62 parseable, 83 non-parseable). The 62-row assignment register has populated source/decision disposition columns for all rows, including 50 NOT_ASSESSED. This is bounded metadata/state coverage, not a reader-completion or identity-resolution pass. The original 145-host snapshot and 62-row parseable overlay remain distinct.

### O5 — Stage 1 before Stage 2

The adapter validates Stage 1 checksums and Stage 2 derivation, writes/read-verifies all Stage 1 rows before Stage 2 rows, and uses idempotency keys. Its tests use an in-memory fake. The offline persistence test explicitly confirms the sequential adapter can leave two Stage 1 rows and one Stage 2 row after a simulated accepted-but-lost Stage 2 response, before retry. No real production-compatible schema/read-write proof exists; WP-M5.6/R8 remains blocked by CF-M5-15. O5 is PARTIAL.

### O6 — archive reader

No archive-reader module or archive-reader test exists under app/jobs/_watch or app/jobs/_tests/m5. Historic archive-only and “document archive not recruitment feed” rows are source dispositions, not reader implementation. The 16 NEEDS-BROWSER and 46 NO-ANSWER-HERE cases are not a completed browser-only decision. O6 remains OPEN / NOT IMPLEMENTED.

### O7 — final exact-candidate tests

Actions 48984222318 completed 5/6 jobs at exact source SHA 8722e9f… . Web regression, mail lifecycle, M5 Python 287/287, B2G-7.3 and disposable PostgreSQL 17 passed. The anonymous Jobs API job failed closed before HTTP because current GitHub Actions Variables were absent. Its log explicitly says no request was sent. The prior 9.4 6/6 result belongs only to SHA 0e2e94e… and cannot be transferred. O7 remains OPEN / NOT MET.

## 4. Validation and limitations

- No application, test, fixture, workflow, canonical data or production file changed.
- No tests were run in Session 487 because this was a documentation/evidence mapping delta. The existing 287/287 M5 Python result is reused only at exact source SHA 8722e9f050851005c2b1db7ea7c75d58338e0393.
- The compare from 8722e9f… to bootstrap HEAD c5c94a6… showed only control/matrix/ledger/work-register/session-report documentation changes, so the tested application inputs are unchanged.
- Actions 48984222318 remains 5/6, not 6/6. The API job did not issue an HTTP request.
- No production SQL/DDL/DML, migration, grants/revokes, RLS/policy, Supabase configuration, GitHub Variables/secrets, Edge Function deployment, Cron, provider request/send, data deletion, credential rotation, paid resource, PR merge/close/rebase/retarget, branch rewrite or M5/M6 acceptance occurred.

## 5. R0 register hygiene and publication record\n\n- Grouped documentation commit: 057ba57f273464c03eccf095f465e13a4f280d65.\n- O1–O7 evidence map Git blob: 39011f414c0bb8c8f9281232d583935f15c02c78.\n- Session report Git blob at publication: 47c941d7f2b2cac92debf97481788367b3e45d82.\n- Fetch-back verified: evidence map, session report, current state, R10 matrix revision 0.5, Session486 ledger addendum, WORK_REGISTER.csv (243 populated rows parse to 11 columns), Session Log and report index. Four legacy Work ID collisions are already catalogued in IDENTIFIER_COLLISIONS.md (blob 30ec1f4faf02870c7f5bbcbdf1a09d94e1e6ba17); no historical row was changed, and the new Session487 Work ID was checked unique.\n\n## 6. Acceptance truth and next action

R10 remains IN PROGRESS. The Session 485/486 53/53 joins remain traceability only. O1–O7 are mapped but remain [ENG] proposals pending the owner decision required by CF-M5-13. O1/O2/O5 are partial; O3 has bounded code/test-contract evidence but no representative accuracy proof; O4 has bounded host-state metadata coverage; O6 is not implemented; O7 remains 5/6 with the API job blocked before request.

M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**Next action:** obtain the owner's explicit confirm/amend/decline decision for O1–O7 under CF-M5-13. In parallel, R9's API job cannot be completed until the owner securely configures a fresh public Supabase URL and modern publishable key in GitHub Actions repository Variables. No secret or credential should be sent in chat or committed to Git.
