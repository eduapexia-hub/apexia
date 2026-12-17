## Session544 addendum — O7 exact current-head integrated CI (17 December 2026)

The matrix advances to **working revision 1.5** for automated O7 evidence only. Actions [50044910308](https://github.com/eduapexia-hub/apexia/actions/runs/50044910308) completed **SUCCESS 6/6** on the exact PR #35 event head `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6`. The M5 Python reader/offline-contract job passed **313/313 tests**. The other five jobs passed: mail lifecycle; disposable PostgreSQL 17 migration/concurrency contract; web regression/build; read-only anonymous Data API probe; and B2G-7.3 network-disabled synthetic adapter tests.

The two code commits after `45fafeb229abea6aebdc16f08d75f433048802be` changed only the WBMSC reader and its test module. The first attempt at `badf04b83f89a9a0569129027db1c075ef705d1f` exposed one stale test reason-code assertion; the corrected final candidate and run above are authoritative. PR #35 remains OPEN / DRAFT / UNMERGED on PR #32's exact base. PR #36 remains untouched, OPEN / DRAFT / UNMERGED, mergeable=false, with its stale recorded base SHA.

**O7 is AUTOMATED EXACT-CURRENT-PR-HEAD CI PASS.** This does not close manual/device/deployed/privacy QA or accept M5. O1/O2/O3 remain PARTIAL / OPEN; O4 remains a bounded frozen-P4 state/structural pass; O5 remains PARTIAL / BLOCKED; O6 remains OPEN / NOT IMPLEMENTED. CF-M5-07 G0 remains OPEN; B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session542 addendum — O7 final PR-head automated evidence (17 December 2026)

The matrix advances to **working revision 1.4** for O7 evidence only; the 53/53 joins remain traceability, not criterion passes. Pull-request Actions [50017133002](https://github.com/eduapexia-hub/apexia/actions/runs/50017133002) completed SUCCESS 6/6 on exact PR #35 HEAD `f56ca82112c4f7c7d02ee3d0baea86b9d7d8d2a5`. M5 Python readers/offline contracts passed 310/310 with both Session541 independent custom raw-source parity tests explicitly successful. Compare from exact test candidate `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8` to final tip: 3 commits ahead / 0 behind / 11 documentation/manual/control paths. O7 is AUTOMATED CURRENT-HEAD CI PASS.

O1/O2/O3 remain PARTIAL / OPEN; O4 remains PASS only for the frozen P4 readiness-state enumeration and 62/62 structural join; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED. Manual/device/deployed/privacy closeout remains NOT RUN / UNVERIFIED. No production or M5 acceptance is inferred.

PR #36 remains OPEN / DRAFT / UNMERGED, untouched and mergeable=false. Its recorded base SHA `f5a6f6798116539b9b554a17dbf44d255c71cc95` compares 102 commits behind PR #35 current HEAD; paths include code, tests and workflow. Preserve the PR and do not rebase/retarget without owner decision.

**M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

---

## Session540 — O2 independent WordPress raw-source parity (17 December 2026)

Exact test candidate `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7` passed Actions [49914247503](https://github.com/eduapexia-hub/apexia/actions/runs/49914247503), COMPLETED / SUCCESS, 6/6. The M5 Python suite passed 308/308. A test-side independent HTMLParser compares 39 pinned WordPress records (SCERTWB 8, WBTIDCL 4, Warehousing Corporation 26, CTC 1) to raw HTML-extracted expected text, rather than using only the production parser's retained `source_fields` sidecar. This is an incremental O2 evidence improvement, not a holdout or source-population closeout.

**O2 remains PARTIAL / OPEN.** O1/O3 remain PARTIAL / OPEN; O4 remains limited to frozen P4 state/structural join scope; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED; O7 automated exact-candidate CI PASS only, with manual/device/deployed/privacy QA NOT RUN / UNVERIFIED. CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 production hard blocker; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

Full report: `session-reports/SESSION-2026-12-17-540-senior-M5-O2-independent-wordpress-raw-source-parity.md`.

---

## Session539 — O2 WordPress source-row regression and exact-head CI (17 December 2026)

PR #35 code/test candidate `dc56035406227201e4eef6f051dcff9f25e2267e` passed Actions [49911766397](https://github.com/eduapexia-hub/apexia/actions/runs/49911766397), pull_request event, exact head, COMPLETED / SUCCESS, 6/6. The M5 Python readers/offline suite passed 307/307, including a new regression over 39 captured ITEMS from four existing verified WordPress profiles (SCERTWB 8, WBTIDCL 4, Warehousing Corporation 26, Calcutta Tramways 1). The test checks every result's URL/origin/listing and title/description/date-field consistency with retained parser source fields.

This is an incremental parser/source-field consistency regression, not an independently adjudicated ground-truth corpus. No independent second parser, new source acquisition, reader/profile/fixture change, canonical identity or full 62-host denominator is claimed. **O2 remains PARTIAL / OPEN.** O1 remains PARTIAL / OPEN; O3 PARTIAL / OPEN; O4 is limited to frozen P4 state enumeration/structural join; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED. O7 automated exact-candidate CI PASS 6/6 only; manual/device/deployed/privacy closeout remains NOT RUN / UNVERIFIED.

CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

Full report: `session-reports/SESSION-2026-12-17-539-senior-M5-O2-wordpress-row-source-provenance.md`.

---

## Session538 — exact M5 candidate and control update (17 December 2026)

PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session538 starting HEAD was `8a8ef8747f62fa69d95cd77d308b0d41dc881c1c`; exact test candidate is `214bdc8653a83ea7bbc5f0e0e0ab72cb54b95d80`. Actions [49909507698](https://github.com/eduapexia-hub/apexia/actions/runs/49909507698) completed SUCCESS on that exact pull_request event head, 6/6 jobs.

Only the two M5 custom ASP/JSP test modules changed (11 added lines each). New offline negative-control tests assert that unrelated markup remains UNRECOGNISED, not EMPTY, with no items, no complete pagination and no Stage 1 cards. No reader, fixture, capture, canonical assignment, workflow or runtime code changed. The start-to-candidate compare is 1 ahead / 0 behind with exactly those two test paths.

**O1 remains PARTIAL / OPEN:** these tests cover the UNRECOGNISED negative path only; they add no real source-backed EMPTY evidence and do not close the reader-family ITEMS/EMPTY denominator. O2/O3 partial; O4 frozen-state-only pass; O5 partial/blocked; O6 open/not implemented. O7 automated exact-candidate CI pass; manual/device/deployed/privacy closeout NOT RUN / UNVERIFIED. CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 hard blocker; B2G-8.3 OPEN; B2-F G-11 deferred. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

Full report: `session-reports/SESSION-2026-12-17-538-senior-M5-unrecognised-reader-negative-controls-and-exact-head-CI.md`.

---

## Session537 — exact PR-head CI and R10 continuity reconciliation (17 December 2026)

PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Verified starting PR head: `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63`. Pull-request Actions run [49906038175](https://github.com/eduapexia-hub/apexia/actions/runs/49906038175) completed SUCCESS on that exact event HEAD, with all six integrated jobs successful: web regression/build, disposable PostgreSQL 17 migration/concurrency contract, M5 Python readers/offline contracts, B2G-7.3 network-disabled synthetic adapters, read-only anonymous Data API probe, and mail lifecycle.

Compare `4b99b0d108deb4836885f88d9b038ca63e82b472` → `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63` is **1 commit ahead / 0 behind**, with 13 changed paths, all project-control/manual/session documentation; no application, reader, test, fixture, workflow, or runtime path changed. This confirms O7 automated current-PR-head evidence. It does not establish production database/schema approval, production deployment, API security acceptance, manual/device/deployed/privacy QA, or M5 acceptance.

Current owner-approved M5 criterion dispositions are unchanged: O1 PARTIAL / OPEN; O2 PARTIAL / OPEN; O3 PARTIAL / OPEN (representative adjudicated ground truth and per-class accuracy absent); O4 PASS only for the frozen 145-row P4 state enumeration and 62/62 structural parseable-host join; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED; O7 AUTOMATED CURRENT-HEAD CI PASS (run 49906038175), with final manual/device/deployed/privacy closeout NOT RUN / UNVERIFIED.

CF-M5-07 G0 remains OPEN; historic 13 family + 2 listing identities are not recovered and must not be invented. F9.3-007 and F9.3-011 remain OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration hard blocker. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. Frozen P4 counts remain 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER; keep these distinct. M5-FA-033 remains historical-archive-only; M5-FA-049 remains a non-recruitment document compendium.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** Only the owner can accept M5 and separately authorise M6. The current session is control-document-only; no production, credentials, source-acquisition, deployment, billing, or PR lifecycle action occurred.

### R10 traceability status

The matrix remains revision 1.4 with 53/53 first-pass traceability joins. These are evidence-index joins, not 53 passing criteria. O1/O2/O3/O5/O6 remain PARTIAL / OPEN / BLOCKED as individually recorded; O4 remains a bounded frozen-snapshot pass; O7 is automated exact-current-head CI pass only. No owner M5 acceptance is recorded.

---

## Session536 final exact-head CI closeout — 17 December 2026

**Verified source/test/workflow candidate:** `4b99b0d108deb4836885f88d9b038ca63e82b472`  
**Integrated pull-request run:** [49905292385](https://github.com/eduapexia-hub/apexia/actions/runs/49905292385) — COMPLETED / SUCCESS, **6/6 jobs**.  
**PR state:** PR #35 OPEN / DRAFT / UNMERGED; branch `senior/m5-r10-current-head-reconciliation-2026-12-15`; base PR #32 `0dcd939d3db6d1c286cfcd75b111690963c330db`.

| Integrated job | Exact-head result |
|---|---|
| clean-PostgreSQL-17-migration-contract | PASS |
| M5 Python readers and offline contracts | PASS |
| B2G-7.3 network-disabled synthetic adapter tests | PASS |
| web-regression | PASS |
| read-only-anonymous-Data-API | PASS |
| mail-lifecycle | PASS |

PostgreSQL job log confirms the exact B2G-9.3 candidate SQL ran against a disposable PostgreSQL 17.12 cluster and passed the synthetic ACL, UTC reservation, throttle rollover and concurrent-cap contracts. The log explicitly limits this evidence to synthetic fixtures; it is not an authoritative production schema baseline, production rollout approval or deployment.

**O7 disposition:** adopted O7 exact-current-candidate automated CI evidence is PASS on the exact tested head/run above. The final M5 QA closeout remains OPEN for manual/device/deployed/privacy checks that are still NOT RUN / UNVERIFIED. This does not waive any owner criterion.

**Other M5 acceptance truth remains:** O1 PARTIAL / OPEN; O2 PARTIAL / OPEN; O3 classifier implementation/contracts present but representative adjudicated ground truth and per-class accuracy evidence OPEN; O4 PASS only for frozen P4 state enumeration and 62/62 structural join; O5 PARTIAL / BLOCKED on approved immutable persistence and production schema/recovery evidence; O6 OPEN / NOT IMPLEMENTED pending exact host-scope and historical-record contract.

WP-M5.7 / O6 scope remains proposal-only. Frozen P4 has 16 NEEDS-BROWSER candidates, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 62 LIST-PARSEABLE; do not collapse the distinct categories or treat the 16 as live-verified browser-only hosts. M5-FA-033 remains historical archive only; M5-FA-049 remains a document compendium, not a recruitment feed. Do not implement browser automation/archive-reader scope until exact scope is decided.

CF-M5-07 G0 remains OPEN; the formal historical 13 family + 2 listing identities/adjudications have not been fabricated. F9.3-007 and F9.3-011 remain OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration blocker. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** M5 acceptance and M6 start remain owner-only decisions.

### Exact CI remediation chronology

- Starting HEAD `055de73c307dc995b3c84be3051187f40c3ed690`, run [49902146466](https://github.com/eduapexia-hub/apexia/actions/runs/49902146466) was 4/6 because Docker Hub rate limiting stopped the two container-dependent test jobs before their tests.
- `09d16d5b9c6330540d0d13ae585848da6afacfed` moved the PG17 contract to a runner-native PostgreSQL install and B2G-7.3 to exact host Node 22.23.5 inside a network namespace with no default route, read-only checkout and temporary `/tmp`. The first trial proved the B2G isolation job; subsequent PG setup iterations exposed and fixed the PGDG prompt, package/cluster creation and existing-cluster port collision.
- `4b99b0d108deb4836885f88d9b038ca63e82b472` is the tested final CI code candidate. It installs PostgreSQL 17, creates/starts `17/main` if absent/down, discovers its actual port (the runner selected 5433), passes `PGPORT` to database creation/readiness and the local `psql` helper, and preserves the explicit `PG_CONTAINER_ID` docker mode for local callers.
- [49905292385](https://github.com/eduapexia-hub/apexia/actions/runs/49905292385) ran on exact source/test/workflow HEAD `4b99b0d108deb4836885f88d9b038ca63e82b472`; all six jobs passed. Intermediate/cancelled runs are historical diagnostics only and are superseded by this exact-head 6/6 result.

### Changes and safety boundary

CI implementation changes are limited to `.github/workflows/b2g93-mail-lifecycle.yml` and `scripts/security/b2g93-postgres-migration-contract.sh`. No M5 reader, parser, source capture, fixture, classifier, canonical assignment or product application source changed in this CI remediation. The follow-up relay publication changes control documents only.

No production database/schema/migration/ACL/RPC/live data, credentials/secrets, deployment, paid resource, external source acquisition, mail/push sends, or PR lifecycle mutation was made. The PR remains open/draft/unmerged and retains its PR #32 base.

### Next bounded work

1. Continue the existing frozen M5 queue without reopening already completed source recovery, WBMSC proposal, holdout search or fixture-family audit absent new evidence.
2. Resolve O1/O2/O3/O5/O6 with source-bound evidence and explicit residuals; do not let the 6/6 CI result substitute for acceptance evidence.
3. Keep WP-M5.7 implementation blocked until exact host scope and historical-record contract are settled.
4. Keep final manual/device/deployed/privacy QA explicitly NOT RUN / UNVERIFIED until actually performed.


---

# M5 R10 — cross-package acceptance matrix, working revision 1.4

**Status:** IN PROGRESS — A–P 16/16; R0–R9 10/10; B0–B8 9/9; B2G-5…9 5/5 parent rows; G-01…G-13 13/13 first-pass traceability joins. Sessions517–518 preserve 19 parser/family and seven public-label structural classifications without canonical adjudication. Session533 records O4 PASS only for the frozen P4 readiness-state enumeration; O1/O2/O3/O5/O6 remain partial/open/blocked and O7 is an exact-candidate automated CI pass, not final milestone acceptance. The 53 joins remain traceability only; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
**Latest reconciliation:** Session533 — 17 December 2026 (Sessions485–532 evidence retained; Session533 verifies exact-head CI and the frozen P4 O4 state enumeration).  
**Working branch:** `senior/m5-r10-current-head-reconciliation-2026-12-15` (existing M5 R10 continuation branch on PR #35, based on PR #32; includes previously recorded reader/test changes and subsequent project-control relay updates; PR #35 OPEN / DRAFT / UNMERGED).  
**Live PR #35 stack at Session533 start:** base branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, base SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`; head branch `senior/m5-r10-current-head-reconciliation-2026-12-15`, start SHA `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`; PR #35 OPEN / DRAFT / UNMERGED.  
**Latest exact changed-source/test/workflow candidate:** `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`; Actions [49887746048](https://github.com/eduapexia-hub/apexia/actions/runs/49887746048) SUCCESS, 6/6 jobs. This exact result includes the Session532 WBCSC/WBMSC source URL and null-field test assertions, plus the current WBMSC reader implementation.  
**Previous exact-code candidate:** `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`; Actions [49879783744](https://github.com/eduapexia-hub/apexia/actions/runs/49879783744) SUCCESS, 6/6 jobs.  
These test results apply to their exact SHAs only. Session533 control-document changes do not create a new application/test/workflow result; neither run is M5 owner acceptance or production security certification.

This revision is an evidence-backed working crosswalk based on the active acceptance-gates table, current work register, master execution plan, M5 baseline/carry-forward, decisions, evidence index and session reports. G-01…G-13 are transcribed with evidence-backed dispositions. The authoritative A–P definitions are in docs/m5/M5_BASELINE.md and each now has a first-pass artifact/blob-SHA/test-or-residual join in docs/project-control/M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md. This is a traceability improvement, not a claim that the criteria passed. The first-pass joins now cover 53 top-level rows; underlying criteria remain open/partial/blocked as listed. O1–O7 were adopted verbatim under D-M5-R10-OWNER-CRITERIA-502; adoption is not a criteria pass. A row is not considered closed merely because a related package or test passed.

## 1. Disposition vocabulary

- **ACCEPTED / SEALED WITH QUALIFICATIONS:** owner decision exists; qualifications remain active.
- **COMPLETED:** the bounded technical deliverable and its stated evidence pass; does not close its parent package automatically.
- **PARTIAL / IN PROGRESS:** some required evidence or implementation exists, but exit criteria remain.
- **OPEN / NOT STARTED:** criterion or work item has not been completed.
- **BLOCKED:** a named prerequisite prevents the next action.
- **DEFERRED / OPEN / NOT SEALED:** owner-directed deferral; criteria are retained and not waived.
- **NOT RUN / UNVERIFIED / UNKNOWN / HELD / CONTRADICTED:** separate states; never converted to PASS by inference.

## 2. R0–R11 crosswalk

| R | Requirement | Current evidence and disposition | R10 status / next action |
|---|---|---|---|
| R0 | Project control, reproducibility and relay | Canonical root manual v3.14 after Session533; current-state checkpoints, decision log, work register, evidence index, session reports and exact candidate-SHA records. | **CONTINUOUS — EVIDENCE PRESENT, FINAL RECONCILIATION OPEN.** Fetch back final control files after the final candidate; preserve exact tested source SHA separately from later docs-only relay commits. |
| R1 | Official source universe | B1 evidence phase is owner-accepted/complete with qualifications; 495 observations and 13 known gaps were recorded. 26 IGOD rows were unexposed; P&RD hierarchy and PSU list are not exhaustive; PC-B-001 and PC-B-005 remain open. B0's historic 214-authority reconstruction is not a modern unique-site denominator. | **PARTIAL / NOT COMPLETE.** Map the 495 observation ledger and its denominator, preserve all 13 gaps, distinguish primary/secondary/derivative observations, and obtain explicit dispositions for every unexposed or unverified item. Do not claim exhaustive West Bengal coverage. |
| R2 | Authority, host and route identity | B2 remains OPEN. Current catalogue has 268 authority rows; P4 host work includes 145 hosts, with 62 detailed M5-derived host assignments. CF-M5-07 has 13 family plus 2 listing disputes; 19 historical-parser/M5-family differences remain separately classified; seven historical/current public-label field differences were classified in Session518 as status-derived historical labels versus current corpus designation plus lifecycle status. The `wbbeprimary-org` Official designation remains unsupported by existing first-party evidence; M5-FA-023 remains a priority identity conflict. | **OPEN.** Continue the authority, host, alias, shared-host, listing route, reader-family and disposition crosswalk. Preserve the wbbeprimary-org evidence hold; no canonical label or identity change without a dated reversible adjudication. |
| R3 | Recruitment/conducting/publishing/application role taxonomy | B3 remains OPEN; work-register exit requires first-party evidence for roles or explicit unresolved status. | **OPEN.** Crosswalk every role edge to its primary source; keep conductor, employer, publisher, application vendor and direct recruiter distinct. |
| R4 | Exam/post/route/cycle inventory | B4 is PARTIAL. A 35-family historical denominator exists but is not the recruitment-cycle denominator; source-backed cycle and route associations remain held, unbound or unresolved. B2G-9.1 added 27 cycle records, 27 cycle-role edges and 2 aliases; 20 verified / 7 review-required, with additional cycle-gap and held/evidence-open dispositions preserved. | **PARTIAL.** Keep exam family, post, recruiting cycle, stage and notice separate. Crosswalk all 35 families and 37 historical cycle gaps without treating counts as a frozen cycle denominator. |
| R5 | Official syllabus and learning handoff | B5 remains OPEN. The 21 syllabus-source rows are research leads, not a complete stage/paper/subject/topic corpus; official current version, cycle mapping and full hierarchy remain incomplete. | **OPEN.** Reuse the existing B2G-7.2/7.3 evidence. Preserve unpublished, missing, partial and issuer-access states; map each relevant cycle/stage/paper/topic or explicitly mark it unresolved. |
| R6 | Reader, capture, pagination and freshness | Reconstructed 62-host assignment overlay matches the 62 P4 LIST-PARSEABLE hosts; four WordPress HTML fallback profiles plus three explicit non-profile dispositions; WBCSC and WBMSC captured ASP/JSP readers/tests exist but both remain PARTIAL / zero Stage 1; SHG is historical-only; 13 other custom-HTML rows and both NIC rows are NOT_ASSESSED. | **PARTIAL.** Continue per-host reader/capture/pagination and source-state evidence; do not equate assignment-state enumeration or four WP profiles with all-family coverage. Preserve freshness, 50 NOT_ASSESSED source dispositions and CF-M5-07 identity limits. |
| R7 | Classifier ground truth | Existing fixture has 139 captured titles across seven hosts; nine WBMSC admit-card/call-letter examples entered subsequent rule work and are not independent holdout. Session530's bounded scan of 114 route-HTML captures found no defensible unused independent sample. | **OPEN.** Require separately sourced, frozen and independently adjudicated real notices/negative examples, class balance and per-class precision/recall; keep abstention/human-review behavior. Fixed-sample regression is not accuracy evidence. |
| R8 | Persistence/data contracts | B8 is IN PROGRESS. Python Stage 1/Stage 2 contracts and validation-only SQL/test work exist. The checked-in M5 Stage 1/2 objects remain in-memory; no `job_notices` DDL was found in the inspected repository SQL; `notifications_posts`, `sources` and `feed_items` have different existing semantics. Deployed catalog/migration history and final approved persistence table contract remain unverified. The authenticated validation JWT/REST harness waits on a protected secret. | **IN PROGRESS / PRODUCTION COMPATIBILITY BLOCKED.** Keep WP-M5.6 blocked until the read-only deployed schema/migration baseline and authoritative owner-approved immutable Stage 1 / append-only Stage 2 persistence contract exist. Test only in an isolated non-production database; no production writes. |
| R9 | Exact-candidate integrated QA | Exact source/test/workflow candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`; Actions [49887746048](https://github.com/eduapexia-hub/apexia/actions/runs/49887746048) SUCCESS 6/6, including M5 Python readers/offline contracts. Session529 candidate `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`, run 49879783744, also SUCCESS 6/6. | **CURRENT-CANDIDATE AUTOMATED CI PASS; FINAL M5 ACCEPTANCE OPEN.** Manual/device/deployed/privacy and final owner acceptance remain residuals. Do not re-label exact candidate CI as production compatibility proof or M5 acceptance. |
| R10 | Cross-package M5 acceptance and owner decision | This document is the working crosswalk. The owner accepted 9.5 with qualifications and 9.6 is technically complete with qualifications; those do not equal M5 acceptance. | **IN PROGRESS.** Complete every applicable legacy A–P, B0–B8, R0–R9, G-01…G-13 and B2G-5…9 row, include all unknowns and deferrals, then present one exact final candidate for explicit owner M5 acceptance. |
| R11 | M6 proposal and start | M6.0–M6.9 is planning only. Owner has not accepted M5 or separately approved M6 kickoff. | **CLOSED / NOT ELIGIBLE.** Prepare/activate only after R10 M5 owner acceptance and separate scope, cost and safety approval. |

## 3. B0–B8 crosswalk

| Package | Current recorded position | R10 qualification |
|---|---|---|
| B0 — historic 214-authority source recovery | COMPLETED WITH QUALIFICATIONS | Historic 214-row parser baseline and 14 core-file hashes were reconciled. This does not resolve current G-02, CF-M5-07, B2 or B6. |
| B1 — official source universe | COMPLETE WITH QUALIFICATIONS | Evidence phase sealed; global R1 remains PARTIAL. 13 gaps, 26 unexposed IGOD rows and other enumerated source/route limits stay visible. |
| B2 — authority/host/route identity | OPEN | 268-authority/145-host/62-assignment lineage and conflict reconciliation remains incomplete. |
| B3 — role taxonomy | OPEN | Every role requires primary evidence or an explicit unresolved state. |
| B4 — exam/cycle inventory | PARTIAL | 35 family rows do not represent a verified cycle denominator; cycle/stage/route gaps remain. |
| B5 — syllabus handoff | OPEN | 21 source leads are not the complete official cycle/stage/paper/topic hierarchy. |
| B6 — reader coverage | PARTIAL | 62-row P4 overlay / 62 parseable-host join is structurally complete for the frozen snapshot; four WP HTML fallback profiles; WBCSC/WBMSC custom readers remain PARTIAL / zero Stage 1; custom HTML lacks a verified current reader; NIC two rows remain NOT_ASSESSED. |
| B7 — classifier ground truth | OPEN | 139 captured-title examples are regression only; Session530 found no independent holdout among 114 existing route-HTML captures. |
| B8 — Stage 1/Stage 2 persistence | IN PROGRESS | Contract/validation evidence exists; deployed schema, protected authenticated write/read-back, production compatibility and recovery remain unverified or blocked. |

## 4. B2G-5 through B2G-9 crosswalk

### Session 484 B2G-8.3 implementation delta (12 December 2026)

On separate implementation PR [#29](https://github.com/eduapexia-hub/apexia/pull/29), branch `senior/b2g8-relay-recovery-2026-12-09`, exact candidate `e098ad2dd7d70ff6e03edf07d646ec84ea7b4a7a` passed push Actions [48986265778](https://github.com/eduapexia-hub/apexia/actions/runs/48986265778) and PR Actions [48986272018](https://github.com/eduapexia-hub/apexia/actions/runs/48986272018). Source progress: atomic single-record active/previous release pointer with read-back; persisted resource body revalidation before marker commit; bounded quota-aware LRU eviction restricted to verified Apexia-owned resources; unknown quota fails closed. Suites: offline-cache 21/21, worker safety 7/7, B2G-8.4 network 28/28, AdminEditors 16/16, B2G-8.5 10/10; TypeScript/build/routes/artifact assertions passed.

**B2G-8.3 remains OPEN / NOT SEALED.** Build output is UNSIGNED_NETWORK_ONLY (1,327 eligible resources / 81,678,878 decoded bytes). Per-resource commits remain separate; this is not a release-wide all-resource transaction. Production signing/key custody, real supported-device/browser Cache Storage quota/eviction/rollback tests, manual offline/update/multi-tab behavior and production cache activation/deployment remain NOT RUN / blocked. No production signing key/secret, deployment or Cache Storage activation occurred. See Session 484 report on PR #29.


| Package | Current recorded position | R10 treatment |
|---|---|---|
| B2G-5 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — OFFLINE ONLY (D-B2G-019) | Reuse accepted offline contracts and tests. Preserve no live transport, durable DB atomicity/recovery, authenticated durable review/publication and account-headroom qualifications. |
| B2G-6 | Documentary strategy accepted/approved with qualifications; separate from M6 | Keep the walled-host/corroboration strategy separate from M6. No recurring runtime, host admission, worker/cron or production implementation is inferred. |
| B2G-7.0 | Qualified owner-directed scope exit (D-B2G-022); denominator not certified | Do not reopen routine scope decisions; source/cycle denominator remains partial. |
| B2G-7.1 | Owner-accepted qualified seal | Reuse normalized source register/custody. Keep the seven no-overlay candidates and partial/blocked outcomes visible. |
| B2G-7.2 | Owner-accepted qualified seal | Documentary/source extraction qualifications remain. Do not imply complete official syllabus coverage. |
| B2G-7.3 | Owner-approved qualified reconciliation; isolated regression 74/74 on the 9.4 tested candidate | Preserve 27 cycles/27 edges/2 aliases, legacy parity and held/evidence-open relations. 7.4–7.7 are still required for full B2G-7 handoff. |
| B2G-7.4 | NOT COMPLETE | Coverage denominator and gap matrix across exam × cycle × stage × paper × topic required. |
| B2G-7.5 | NOT COMPLETE | Versioned evidence-linked learning-engine crosswalk and consumer compatibility required. |
| B2G-7.6 | NOT COMPLETE | Adversarial validation and sole-owner disposition with synthetic/real evidence clearly separated. |
| B2G-7.7 | NOT COMPLETE | Consolidated package, evidence index, consumer migration and residual register required. |
| B2G-8.3 | OPEN / NOT SEALED | D-B2G-033 authorizes a bounded implementation candidate only. Trust/manifest authenticity, integrity, atomic admission/update, quota/eviction/retry, rollback/read-back and supported-device verification remain release gates. Current worker/cache behavior must not be called production offline-cache delivery. |
| B2G-8.4 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-028) | Reuse accepted poor-network/update/error UX evidence; retain device/localization/manual qualifications. |
| B2G-8.5 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-029) | Reuse installability/source regression; physical Android/browser, assistive technology, zoom/reflow and rendered contrast checks remain NOT RUN where no evidence exists. |
| B2G-8.6 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-030) | Reuse 62/62 explicit tests and static audit; fresh browser/CWV/device/offline/manual tests remain NOT RUN. Does not close B2G-8 while 8.3 is open. |
| B2G-9.0 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-031) | Reuse Jobs surface inventory; per-path artifacts and manual runtime remain qualified. |
| B2G-9.1 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-034) | Preserve 27 cycle/role edges, legacy parity and held/contradicted/evidence-open relations; do not reopen without a specific trigger. |
| B2G-9.2 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-035) | Narrow truthfulness scope; only concrete defect triggers reopening. |
| B2G-9.3 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY (D-B2G-036) | Manual/deployed/privacy/security qualifications remain open; do not describe as production readiness. |
| B2G-9.4 | COMPLETED on exact source `0e2e94e…`, Actions 48974218163, 6/6 | Historical exact-candidate pass; current source descendant needs current complete final-candidate CI. |
| B2G-9.5 | OWNER-ACCEPTED — ACCEPT WITH EXPLICIT QUALIFICATIONS (D-B2G-038) | Sole-owner review, not independent peer review. |
| B2G-9.6 | TECHNICAL COMPLETE WITH QUALIFICATIONS | See `reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md`; not M5 acceptance. |

## 5. Global M5 G-01…G-13 crosswalk

The authoritative legacy gate definitions and historic dispositions are transcribed from `docs/project-control/ACCEPTANCE_GATES.md` (23-Nov M5 gate table, with later owner decisions applied). They remain separate from B0–B8, R0–R11 and additive B2G-5…9.

| Gate | Required evidence | Current evidence-backed disposition | R10 treatment |
|---|---|---|---|
| G-01 Scope and authority population | Approved in-scope source universe; 268/145/62 reconciliation; exclusions and denominator | **PARTIAL / FAIL FOR COMPLETENESS CLAIM.** B1 evidence phase is sealed with qualifications, but source-universe discovery is incomplete. PC-B-001 and PC-B-005 remain open; 26 IGOD results unenumerated; dynamic Panchayat lower tiers and full PSU census not established; 268/145/62 reconciliation is separate B2/CF-M5-07 work. | Preserve B1's qualified seal, but do not pass global G-01 or claim exhaustive source coverage. |
| G-02 Canonical source identity | Authority ↔ host ↔ source route crosswalk with aliases, shared-host and conflicts | **FAIL / OPEN.** 214 historical authorities, 268 current authorities, 145 P4 hosts and 62 P4-derived assignments remain distinct populations; CF-M5-07's formal 13+2 issues are unidentified; 19 parser/family and seven public-label comparisons remain separately classified; M5-FA-023/Conflict001 and the `wbbeprimary-org` evidence hold remain unresolved. | Keep B2 and CF-M5-07 open; do not infer identity or promote the reconstructed 25/7/14/14/2 family labels. |
| G-03 Official recruitment-source coverage | Evidence-backed route/disposition for all in-scope bodies and source families | **FAIL.** 62 assignments reconstructed; source/reader evidence partial; 83 historical non-parseable hosts still need disposition. | Finish host/site/route dispositions and source-denominator crosswalk. |
| G-04 Reader family correctness | Each applicable route has correct evidence-backed family/profile or explicit non-reader state | **PARTIAL.** Four WordPress HTML fallback profiles and three explicit non-profile outcomes; WBCSC/WBMSC source-bound reader tests exist but real results remain PARTIAL / zero Stage 1; SHG is historical-only; 13 custom-HTML and two NIC assignments lack assessed readers. | Continue exact host/family/route reader evidence and preserve source-captured, partial, blocked, historical-only and NOT_ASSESSED states; CF-M5-07 remains unresolved. |
| G-05 Pagination and archive completeness | First/later pages, stop conditions, duplicates, errors and declared-total reconciliation | **PARTIAL / FAIL FOR GLOBAL COMPLETENESS.** WBCSC ASP.NET pagination remains incomplete; Bankura 42-page discrepancy and Alipurduar conflict remain; all-family pagination coverage absent. | Retain per-host pagination stop evidence and incomplete/blocked states; do not infer archive completeness. |
| G-06 Classification accuracy | Frozen independently labelled real notice sample; per-class precision/recall and false positive/negative outcomes | **FAIL / OPEN.** The 139-row seven-host corpus is fixed-sample regression only; nine WBMSC admit-card/call-letter examples were used in rule work. Session530 checked 114 existing captures and found no defensible unused independent holdout. | Keep B7/O3 open until a separate independently adjudicated source-backed holdout and per-class metrics exist; do not count synthetic tests or training examples as held out. |
| G-07 Exam/recruitment-route inventory | Distinct exam/post/route/cycle records with official source and verified fields | **FAIL (legacy gate snapshot).** The cited gate snapshot recorded 35 exam rows with `source_url=null` and no completeness proof. Later B2G-9.1 added 27 cycle/27 role edges, but this does not prove the full original G-07 denominator. | Reconcile latest B4/R4 and B2G-9.1 cycle contract to original G-07; keep the older 35-row snapshot distinct from current exact-cycle evidence. |
| G-08 Official syllabus coverage | Official sources mapped by stage/paper/subject/topic, with gaps explicit | **FAIL (legacy gate snapshot).** Topics were missing from the corpus for all 35 rows in the cited gate snapshot; 17 PASS / 18 PARTIAL stage-subject checks did not establish the full official syllabus denominator. | Reconcile current B5/R5 and B2G-7.2/7.3 evidence. Keep 7.4 coverage matrix and 7.5 handoff open. |
| G-09 Stage 1 / Stage 2 persistence | Owner-approved contract, actual deployed schema/migrations, permissions and non-production proof | **PASS — VALIDATION SCOPE ONLY** in the legacy gate table. Sessions 41–43 and Actions run #65 attempt 2 reportedly verified Auth-issued student/owner JWT RLS behaviour, Stage 1/Stage 2 service-role REST write/read-back, idempotency/immutability and fixture cleanup on the validation project. This is not production schema or migration proof. | Preserve the bounded validation pass. R8 remains IN PROGRESS / production compatibility blocked because production deployed schema/migration state and authoritative final Stage 1/Stage 2 storage contract remain unverified. |
| G-10 Integration and regression | Full suite and relevant M4 checks on exact final-candidate SHA; error/boundary tests | **PASS — CURRENT EXACT CANDIDATE AUTOMATED REGRESSION** on `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`, Actions [49887746048](https://github.com/eduapexia-hub/apexia/actions/runs/49887746048), SUCCESS 6/6 (web regression, read-only anonymous Data API, mail lifecycle, disposable PostgreSQL 17 migration contract, M5 Python readers/offline contracts, B2G-7.3 synthetic adapters). | **AUTOMATED CI SCOPE ONLY.** Does not establish live production schema/security, deployment, manual/device/privacy acceptance or the owner's final M5 decision. |
| G-11 Operations and continuity | Owner-approved encrypted production backup scope, independent retention, PG17 restore, integrity verification and rollback/recovery | **DEFERRED / OPEN / NOT SEALED** under D-B2F-G11-014 (1 Dec 2026). Earlier technical status was PARTIAL / OPEN / BLOCKED: no export, no encrypted backup, no isolated production restore or rollback; cost headroom, encryption/key custody and transfer path remained unproven. | Respect owner deferral. Preserve the full manifest, encryption/key custody, transfer, isolated PG17 restore, integrity and rollback criteria. No gate passed or waived. |
| G-12 Risk disclosure and independence | All gates reported with evidence; unresolved risks/deferred work visible; senior independent review | **PARTIAL.** Risk-review/session disclosures exist, but the legacy table said final independent B2F gate reconciliation and acceptance report remained outstanding. D-B2G-037 subsequently establishes owner-only milestone review; do not label owner review independent or add a second reviewer. | Keep full risk disclosure and final cross-package owner disposition in R10. State that owner-only policy changes review authority and does not create independent certification. |
| G-13 Owner acceptance | Explicit owner decision on M5 criteria/exceptions and separate M5 acceptance record | **NOT ACCEPTED.** The owner adopted O1–O7 verbatim under D-M5-R10-OWNER-CRITERIA-502, closing CF-M5-13 as the criteria-selection dependency only. That decision does not pass any criterion or constitute the distinct M5 acceptance record. | Complete R10 evidence reconciliation and obtain the owner's separate, explicit M5 acceptance; do not infer acceptance from criteria adoption or traceability joins. |

**Important:** Later B2G work adds evidence to legacy gates but does not silently rewrite the legacy gate's denominator or original requirement. G-09/G-10 PASS statements above are bounded to their cited validation/candidate scope. G-13 remains NOT ACCEPTED until M5 itself is explicitly accepted.

## 6. Legacy M5 A–P baseline crosswalk

**Authoritative definition source:** `docs/m5/M5_BASELINE.md`, sections A–P. The baseline labels each item [BLUEPRINT], [ENG] or [OPEN]. This A–P crosswalk is distinct from the G-01…G-13 gate table.

| Letter | Original meaning | Current evidence / disposition | R10 action |
|---|---|---|---|
| A | M5 objective: readers for West Bengal government recruitment sites, supplying real, sourced notices to Jobs. | Reader/discovery/classification code and captures exist, but source/family/host coverage remains partial. | PARTIAL. Map each in-scope site, reader, data outcome and source evidence. |
| B | Authoritative scope: S3WaaS 25, WordPress 7, custom HTML/ASP 28, NIC 2; discovery; extraction; verbatim-first two-stage publish; six kinds; archive reader for server-unreachable hosts. Older Worker/Cron/15-minute v1 scope is superseded. | 62 host assignments reconstructed; CF-M5-07 has 13 family + 2 listing disputes; 4/7 WP HTML profiles verified; custom and NIC coverage incomplete; Stage 1/2 persistence and archive reader incomplete. | PARTIAL. Reconcile family counts and host assignments; keep superseded v1 runtime out of M5. |
| C | Functional F1–F7: all 62 parseable-host readers; listing/page discovery; title/description/dates/attachment/source extraction; Stage 1 before Stage 2; six kinds; archive reader; explicit EMPTY/UNRECOGNISED/unreachable states. | Reader and discovery code exists; 287 M5 Python tests passed on the prior exact candidate. Full real-family/host coverage is not proved; DB-backed Stage 1/2 absent; archive work open. | PARTIAL. Map each F requirement to code, fixture, denominator and current status. Do not equate unit tests with coverage. |
| D | Candidate journeys: publisher title/dates and official link; meaningful kind; unreadable-site copy must not claim “no notices”. | Truthfulness source/CI reviewed; manual route/device testing remains unverified. | PARTIAL. Map each journey state/copy to M2/M4 consumers and preserve NOT RUN manual checks. |
| E | Data contract: Stage 1 notice fields, lifecycle states and host route states; source corpus/readiness inputs. | SQL has notifications_posts, sources and feed_items; no job_notices DDL found; deployed schema and approved persistence contract unverified. | OPEN / WP-M5.6 BLOCKED. Do not invent a table or repurpose feed_items.raw. |
| F | Architecture: Next.js static export, Node Jobs generation, Python standard-library readers emitting JSON; no third-party parser. No schedule/Worker/Cron/paid service in M5. | Reader architecture and offline tests exist; provider/host availability and data persistence remain separate dependencies. | PARTIAL. Preserve Python/Node boundary and $0/no-runtime limit. |
| G | Provenance: verbatim title/description/date strings; strict dates with raw fallback; listing/source and attachment URL; news is reported, never official. | Parser tests exercise verbatim and raw-date handling; real family fixtures and source denominators are thin. | PARTIAL. Require hash-pinned real fixtures per family; never infer unsupported values. |
| H | UX: M5 adds no screen; use existing M2/M4 card; no colour-only status, invented count or broken-looking empty state. | Existing M2/M4 components and automated contracts passed; no new M5 screen. Real-device rendering remains unverified. | SOURCE/AUTOMATED EVIDENCE; MANUAL OPEN. Avoid new M5 UI scope. |
| I | Accessibility: no new M5 interface; M8 holds formal accessibility certification. | B2G-2 automated contracts passed; physical Android/browser, keyboard, screen reader, contrast, zoom/reflow and no-JS checks remain NOT RUN where no evidence exists. | AUTOMATED PARTIAL; MANUAL NOT RUN. Do not claim accessibility certification. |
| J | Performance: [OPEN] in blueprint; linear parsing/short tests are [ENG] proposals. Cadence and quotas belong to M6. | B2G-8.6 has qualified performance/integrity regression; no owner-approved M5 reader SLA or cadence found. | OPEN. Do not invent an M5 performance budget; keep cadence in later runtime work. |
| K | Offline/local data: offline-first applies to the reading interface, not the readers; readers run outside browser and write to data store. | Offline/UI work has 8.4–8.6 qualified seals; B2G-8.3 remains OPEN; persistent M5 Stage 1/2 storage remains unverified. | PARTIAL. Keep offline UI, reader ingestion and database persistence distinct. |
| L | Security/privacy: no personal data, no login, no government-ID/card account; no credentials in repo; readers request public pages only. | Reader boundary is public-source/offline. Supabase credentials were rotated/deleted; PR #34 replaces tracked .env values; Jobs API and complete least privilege/data-rights remain open. | PARTIAL. Keep public-only capture, credential hygiene and API/data-rights gates explicit. |
| M | WP-M5.1–M5.8 sequence: initial reader; discovery; WordPress; custom HTML/ASP; NIC; two-stage persistence; archive reader; final acceptance. | WP-M5.1 historical DONE; M5 Python 287 tests; WP-M5.2 partial discrepancies; WP-M5.3 4/7 WP profiles; WP-M5.4 partial; WP-M5.5 NIC uninspected; WP-M5.6 blocked; WP-M5.7 and WP-M5.8 incomplete. | IN PROGRESS. Reconcile current work register over stale original Next/Planned labels. |
| N | Testing: hash-pinned fixtures; independently sourced expected values; break-it tests; offline/no-network test execution; dated live probes; reconciled counts. | M5 Python 287/287 and B2G-7.3 74/74 passed on prior candidate; latest changed candidate 5/6 (API job stopped before HTTP due missing vars). Host-family denominator remains partial. | PARTIAL. Join each test to fixture hash, host, date, SHA and denominator. |
| O | O1–O7 acceptance tests: family ITEMS/EMPTY/UNRECOGNISED fixtures; verbatim data/source URL; explainable classifier/unclassified; explicit states for 62 + 83 hosts; Stage 1 before Stage 2; archive coverage/decision; all tests pass on final SHA with NOT RUN recorded. | Owner adopted O1–O7 exactly as written under D-M5-R10-OWNER-CRITERIA-502; CF-M5-13 is closed as the criteria-selection dependency only. Current evidence: O1 PARTIAL; O2 PARTIAL; O3 representative accuracy OPEN; O4 bounded source-state meta-check; O5 PARTIAL / real DB and recovery blocked; O6 OPEN / NOT IMPLEMENTED; O7 automated candidate CI evidence only. | OWNER-APPROVED EXIT TESTS — NOT PASSED AS A SET. Close each evidence requirement independently and retain NOT RUN / UNVERIFIED manual, device, deployed and privacy limits. Do not waive by adoption. |
| P | Exclusions: scheduling/cadence/state machine/dedupe/parent links/correction propagation to M6; monitoring/egress/route fallback/incident log to M7; voice/accessibility certification/CI budgets/launch/analytics to M8; specified deferred/future work; superseded v1 runtime; no paid service or extra M4 feature. | Zero-cost and no Worker/Cron/paid-service boundary preserved; M6 closed; CF-11/12/13 remain separately dispositioned. | EXCLUSIONS PRESERVED. Do not import these items into M5 without an explicit owner scope change. |

### Session487 historical O1–O7 status — superseded by Session502 owner adoption

The baseline explicitly labels O1–O7 as engineering proposals pending owner confirmation. Session 482 accepted the 9.5 review with qualifications and authorised progression; it did not expressly approve O1–O7 as formal M5 exit tests and did not accept M5. CF-M5-13 therefore remains open. Even after criteria are confirmed, each evidence requirement must still pass or be explicitly owner-dispositioned.

## 7. Specific carry-forward / blocker register

| ID / area | Current position | R10 action |
|---|---|---|
| CF-M5-07 | 13 family + 2 listing disputes; source family disagreement remains | Resolve with exact one-row-per-host evidence table before claiming family reader assignment complete. |
| CF-M5-08 | Alipurduar item-bearing layout not verified in cited capture | Keep host-specific claim bounded; obtain real listing or retain EMPTY-only/unknown disposition. |
| CF-M5-10 | Non-parseable host buckets include NO-ANSWER-HERE / LIST-NOT-FOUND / NEEDS-BROWSER | Preserve explicit disposition for each host; scope NEEDS-BROWSER separately. |
| CF-M5-11 | Real listing fixture coverage across each family incomplete | Require at least one hash-pinned real listing per applicable family; synthetic fixtures are separate. |
| CF-M5-12 | Classifier sample too small / real labelled ground truth incomplete | Keep B7 open until representative labelled corpus and metrics exist. |
| CF-M5-13 | O1–O7 are engineering proposals in baseline / carry-forward; owner confirmation is not located | Do not describe these proposed exit tests as owner-approved unless the later owner decision is found. |
| CF-M5-15 | Stage 1/Stage 2 persistence table and deployed schema state unavailable | Keep WP-M5.6 blocked; no table/RPC/migration changes without baseline and explicit approval. |
| F9.3-010 | Hard blocker for production DDL/SQL/migration/ACL/RPC | Requires authoritative read-only production schema-only baseline and provenance before any production DB change. |
| Jobs API / F9.3-007/011 | Prior row-free HTTP 200 reachability and 401 negative control were proven at an earlier exact candidate; hostile path, external consumers, API contract, ACL/default privileges remain open | Current candidate probe is **BLOCKED before any request** pending fresh GitHub Variables. Restore a valid modern publishable key only through secure account settings; then re-run. Do not use an old committed key. |
| Supabase browser configuration | PR #32 now requires env URL and modern `sb_publishable_` key; stale source fallback removed; login reports actual configuration. Latest CI API job exited before sending requests because repository Variables are absent. | Owner creates current key in Supabase and adds URL/key as GitHub Actions Variables and Cloudflare Pages environment values. Never add secret/server key to browser variables. |
| Mail | Brevo / owner 275 per day / gold-yellow template confirmed in source; production mail v4 and push v3 unchanged | Actual provider delivery, Outlook rendering, replacement function secrets and retry/concurrency behaviour remain unverified. Keep $0, no paid upgrade, no cap increase. |
| Accessibility / device | Automated source contracts are not physical/manual validation | Android/browser, keyboard, screen reader, contrast, zoom/reflow and no-JS remain NOT RUN / UNVERIFIED unless evidenced. |
| Data rights / retention | Source-level corrections and draft SOPs exist; full operational workflow and provider/backup copy deletion not evidenced | Preserve NOT RUN / UNVERIFIED until identity, case, handler, escalation, request fulfilment and propagation are tested/documented. |
| B2G-8.3 | OPEN / NOT SEALED | Keep trust, integrity, quota, atomic update/rollback, read-back and supported-device gates visible. |
| B2-F G-11 | DEFERRED / OPEN / NOT SEALED | Explicit owner disposition needed; no criteria waived. |

## 8. Current exact-candidate validation ledger

| Candidate / run | Result | Meaning |
|---|---|---|
| `0e2e94ed49c92b41ae6fcd3894a05116edacc236` / Actions 48974218163 | 6/6 PASS | Completed B2G-9.4 exact-candidate regression only. |
| `8722e9f050851005c2b1db7ea7c75d58338e0393` / Actions 48984222318 | 5/6 PASS; anonymous API job fails closed | Mail lifecycle, web build/regression, M5 Python, B2G-7.3 and synthetic PostgreSQL 17 pass. API job logged missing repository Variables and exited before any request. Full current-candidate 6/6 not claimed. |
| `8722e9f050851005c2b1db7ea7c75d58338e0393` / Actions 48984222267 | PASS | B2G-7.3 isolated network-disabled synthetic adapter suite. |
| `8722e9f050851005c2b1db7ea7c75d58338e0393` / Actions 48984222236 | BLOCKED before HTTP | Same fail-closed API configuration issue; log states no request sent. |

## 9. R10 completion rules and next actions

1. Join each recovered A–P baseline definition to its exact artifact, denominator, decision, SHA/date, validation and residual. `docs/m5/M5_BASELINE.md` is the current definition source. O1–O7 are owner-approved exit tests under D-M5-R10-OWNER-CRITERIA-502; track each separately against its evidence requirements. G-01…G-13 are transcribed from the acceptance-gates table.
2. Join every B0–B8 and R0–R9 work-register item to its controlling decision, report, artifact, denominator, exact tested SHA and residual.
3. Resolve contradictions using the latest explicit owner decision; preserve historic status as history, not current fact.
4. Reuse frozen baselines; reopen only for source/denominator/contract changes, failed invariants, changed security boundaries, stale evidence or a specific missing exit criterion.
5. Distinguish technical pass from owner acceptance, manual pass, deployed verification and release readiness.
6. Run current-candidate API probe only after modern public publishable configuration has been securely provisioned. Do not send secrets through chat.
7. Create one final matrix with all criteria and explicit owner qualifications/deferrals, then run the applicable exact final-candidate R9 suite.
8. Present M5 for explicit owner acceptance at the exact final SHA. M6 remains separate and requires a fresh scope/cost/safety kickoff approval.

## 10. Not authorised by R10

No production schema/SQL/ACL/RPC/Auth/data write, Edge Function deployment, Cron/scheduling/cache activation, email or push send, provider call, deletion/retention mutation, secret change, paid resource, PR merge/close, branch rewrite, default-branch update, M5 acceptance or M6 kickoff is authorised by this working matrix.


## 11. Session 485 evidence-join and live cross-branch delta — 12 December 2026

### 11.1 A–P first-pass evidence joins

The new companion ledger, docs/project-control/M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md, maps all sixteen A–P baseline categories to exact repository artifacts, Git blob SHAs, available validation and still-open residuals. This closes the *traceability gap* for A–P at first-pass level; it does not mark A–P criteria as passed or accepted.

The current assignment denominator is preserved exactly: P4 readiness has 145 checked hosts (62 LIST-PARSEABLE; 46 NO-ANSWER-HERE; 21 LIST-NOT-FOUND; 16 NEEDS-BROWSER). The 62-row assignment CSV contains four VERIFIED_HTML_PROFILE rows but all four remain PROFILE_VERIFIED_ASSIGNMENT_RECON_OPEN; 58/62 rows remain RECONSTRUCTED_PROFILE_OPEN. Fifty rows are NOT_ASSESSED. Three WP dispositions are explicit non-reader/blocked states; five custom candidates also remain mixed (content mismatch, partial pagination, historical-only, cross-origin robots block, robots timeout). These are not 62 completed readers.

### 11.2 B2G-8.3 live PR #29 refresh — supersedes the older R10 pointer only

PR #29 remains OPEN / DRAFT / UNMERGED. Its live head is now dce3809140a7c990ffa41402282fbc29d9b529a1, not the older e098ad2… candidate cited in earlier R10 rows. GitHub Actions 48986698214 completed SUCCESS on exact PR head dce3809140a7c990ffa41402282fbc29d9b529a1. The job passed offline-cache/service-worker integration, inherited worker safety, TypeScript, production static build, route/bank/bundle/artifact checks and inherited B2G-8.4/8.5 regressions. The Session 484 report records 21/21 integration and 7/7 worker-safety tests; source changes include one read-back-verified release-state pointer, persisted-body/marker read-back, and bounded owned-cache LRU eviction/retry.

The result does not seal 8.3. The build remains UNSIGNED_NETWORK_ONLY (1,327 eligible resources / 81,678,878 decoded bytes); no owner-controlled production signing key, supported-device/browser quota or rollback test, release-wide all-resource transaction, production cache activation or deployment exists. Snapshot consistency remains NOT_PROVEN_NON_ATOMIC. Do not reopen the 8.4–8.6 qualified seals.

### 11.3 PR #32 current candidate and acceptance truth

PR #32 bootstrap documentation head for Session 485 was afc22b9178674cff190d099964c5794a5bee8a0e; grouped evidence/control update commit is `b011e1e25023c298186f6f8f916e7f09e9499c27`. Re-fetch live branch metadata before any next write. Compare from the tested application candidate 8722e9f050851005c2b1db7ea7c75d58338e0393 shows only control-document changes; therefore its source test evidence remains associated with 8722e9f, not a new execution at afc22b9. Actions 48984222318 passed five jobs, including 287/287 M5 Python tests and the web/build, mail, B2G-7.3 and synthetic PostgreSQL jobs. The anonymous API configuration gate failed closed before HTTP because the required repository Variables were absent; no HTTP request was sent. Do not report six-of-six or a live API/security result.

B2G-9.5 remains owner-accepted with explicit qualifications (D-B2G-038); B2G-9.6 remains technical complete with qualifications. M5 remains NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

## 12. Session 486 — R0–R9, B0–B8, B2G and G-gate row-level joins (12 December 2026)

The companion ledger docs/project-control/M5_R10_ROW_LEVEL_JOIN_LEDGER_SESSION486.md provides first-pass joins for every remaining top-level R10 row: R0–R9 (10/10), B0–B8 (9/9), B2G-5…9 (5/5 parent packages with substage dispositions), and G-01…G-13 (13/13). Combined with Session485's A–P ledger (16/16), all 53 listed top-level rows now have traceability pointers to controlling artifacts, blob SHAs, existing validation and residuals.

**No acceptance status changes.** B2/B3/B4/B5/B6/B7/B8 and relevant R/G gates retain their OPEN/PARTIAL/FAIL/BLOCKED/DEFERRED statuses. B2G-8.3 remains OPEN / NOT SEALED; B2G-7.4–7.7 remain incomplete; G-11 remains DEFERRED / OPEN / NOT SEALED. O1–O7 remain [ENG] proposals pending explicit owner confirmation under CF-M5-13. G-09 is validation-scope only; G-10's 6/6 result is bound to its historical exact SHA; current changed candidate 8722e9f… remains 5/6 because the API job failed closed before HTTP.

The matrix is now working revision 0.4. This is traceability only. R10 remains IN PROGRESS; M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.


---

## Session 487 addendum — O1–O7 proposed-criteria evidence detail (12 December 2026)

See **M5_R10_O1_O7_PROPOSED_CRITERIA_EVIDENCE_MAP_SESSION487.md** for the full per-criterion artifact/test/blob-SHA map and exact residuals.

| Proposed criterion | Session 487 evidence disposition | Residual preserved |
|---|---|---|
| O1 — real ITEMS/EMPTY/UNRECOGNISED per reader family | **PARTIAL.** Real S3WaaS Bankura ITEMS and Alipurduar/Bankura-page-2 EMPTY; source-bound WordPress ITEMS profiles; generic WP EMPTY/UNRECOGNISED fixtures are synthetic. | No real EMPTY coverage for every adopted family; custom WBCSC remains PARTIAL due pager; NIC uninspected; identity/family crosswalk unresolved. |
| O2 — verbatim title/description/dates and source URL | **PARTIAL.** Real Bankura and selected WordPress capture tests verify raw fields and source links; generic contract tests are synthetic. | 50/62 assignment rows NOT_ASSESSED; not all in-scope notices covered. |
| O3 — explainable six-kind rules and unclassified fallback | **IMPLEMENTATION / TEST-CONTRACT EVIDENCE PRESENT.** Rule text and unclassified fallback are in contract.py; 15 hand-labelled real P4 titles plus synthetic false-positive tests; M5 Python 287/287 at exact SHA 8722e9f…. | No representative adjudicated real corpus/per-class metrics; CF-M5-12 and B7/R7/G-06 remain open. |
| O4 — explicit host states for 62 + 83 | **BOUNDED SOURCE META-CHECK.** 145 P4 rows have state categories; 62 M5 assignment rows have explicit source/decision dispositions. | 50 assignment rows NOT_ASSESSED; historical denominators and assignments remain separate; no family/reader completion inferred. |
| O5 — Stage 1 before Stage 2 | **PARTIAL.** Source writes all Stage 1 rows before Stage 2, with fake/in-memory read-back/idempotency tests. | Test explicitly demonstrates a partial-write window; no real DB/schema validation; CF-M5-15/WP-M5.6/R8 remain blocked. |
| O6 — archive reader and browser-only decision | **OPEN / NOT IMPLEMENTED.** Archive-only source dispositions exist. | No archive-reader module/test under M5 reader source/tests; 16 NEEDS-BROWSER and 46 NO-ANSWER-HERE states not resolved into an approved browser/archive plan. |
| O7 — all M5 tests on final commit | **AUTOMATED CURRENT-CANDIDATE CI EVIDENCE ONLY.** Current PR #32 candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` passed integrated Actions 49611328100 6/6 and standalone probe 49611328116. | O7 remains an [ENG] proposal pending CF-M5-13; manual/device/deployed/privacy and final M5 acceptance remain open. |

**Authority boundary — historical Session487 snapshot:** At that point O1–O7 still awaited owner confirmation. Session502 subsequently adopted them exactly as written under D-M5-R10-OWNER-CRITERIA-502 and closed CF-M5-13 as the criteria-selection dependency only. This historical note is superseded; adoption does not pass criteria or accept M5.


## Session 501 addendum — current-head reconciliation (16 December 2026)

Candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` passed integrated PR Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) 6/6 and standalone row-free probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) PASS. The 24 commits to Session501 starting HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db` are documentation-only; no Session501 test rerun is claimed.

The 53 first-pass joins remain A–P 16/16; R0–R9 10/10; B0–B8 9/9; B2G-5…9 5/5 parent rows; G-01…G-13 13/13. These are traceability joins, not passed criteria. R1–R8 and specific G/B2G residuals remain open/partial/blocked/deferred. R9/G-10/O7 now reference current automated 6/6 evidence; O1–O7 remain [ENG] proposals pending explicit CF-M5-13 owner decision.

F9.3-007 remains OPEN (reachability only; 3/8 flagged views and 1/7 flagged functions directly HTTP-tested); F9.3-010 remains OPEN / HARD BLOCKER for production DDL/SQL/migration/ACL/RPC; F9.3-011 remains OPEN. B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**


## Session 502 addendum — owner adopts O1–O7 and current-candidate O7 evidence (16 December 2026)

The owner confirmed **O1–O7 exactly as written**, without amendments, under CF-M5-13. D-M5-R10-OWNER-CRITERIA-502 records this decision. CF-M5-13 is therefore CLOSED as an owner-decision dependency only. The wording in M5_BASELINE.md §O is unchanged; the seven criteria are owner-approved M5 exit tests. The decision does not pass or waive any criterion.

| Criterion | Current evidence disposition after adoption |
|---|---|
| O1 | PARTIAL — S3WaaS real ITEMS/EMPTY evidence and selected WordPress real ITEMS exist; real EMPTY coverage across adopted families is incomplete; WBCSC pagination is partial and NIC reader inspection is absent. |
| O2 | PARTIAL — source-bound verbatim checks cover selected captures; full in-scope host/notice coverage remains incomplete. |
| O3 | IMPLEMENTATION / AUTOMATED CONTRACT EVIDENCE PRESENT; representative adjudicated classifier accuracy, class balance and per-class metrics remain OPEN (CF-M5-12 / R7). |
| O4 | PASS — FROZEN P4 READINESS SNAPSHOT STATE ENUMERATION ONLY; 145/145 explicit states; 62/62 parseable hosts matched to the assignment overlay. Freshness, reader/source readiness, identity and NOT_ASSESSED source dispositions remain separate/open. |
| O5 | PARTIAL — Stage 1-before-Stage 2 source ordering and in-memory contracts tested; no authoritative schema/real database recovery proof; CF-M5-15 / WP-M5.6 / R8 remain blocked. |
| O6 | OPEN / NOT IMPLEMENTED — no archive-reader module or archive-reader test is evidenced; browser-only and archive host dispositions remain unresolved. |
| O7 | AUTOMATED CURRENT-CANDIDATE EVIDENCE PASS — Actions 49611328100 SUCCESS 6/6 at `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`, plus standalone row-free probe 49611328116 SUCCESS. The later R10 documentation head is not claimed as a separately tested source SHA; the compare shows documentation-only descendants. Final M5 test inventory and manual/device/deployed/privacy limitations still need explicit closeout. |

The exact integrated workflow jobs were web regression, clean synthetic PostgreSQL 17 migration contract, read-only anonymous Data API probe, B2G-7.3 network-disabled synthetic adapter tests, M5 Python readers/offline contracts and mail lifecycle. The 25-commit compare from the tested candidate to Session502 starting HEAD `896175b723e61fa4153e7c1d80ac582f59071b7b` contains documentation-only files. Session502 adds only control/evidence records; no application tests were rerun.

The R10 matrix still has 53 first-pass traceability joins (A–P 16/16; R0–R9 10/10; B0–B8 9/9; B2G-5…9 parent rows 5/5; G-01…G-13 13/13). None of those joins implies criteria PASS. F9.3-007/010/011 remain open; B2G-8.3 remains open/not sealed; B2-F G-11 remains deferred/open/not sealed. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**


## Session516 addendum — authority, host and reader-family structural reconciliation (16 December 2026)

This bounded source meta-check uses only the pinned repository files and their Git blob SHAs listed in the Session516 report. It does not replace the earlier 53 traceability joins or promote any criterion.

| Join / comparison | Verified structural result | Qualification retained |
|---|---|---|
| Historic 214 → current 268 authority catalogue | 214/214 historical slugs retained; 54 current-only slugs; 0 host/name/role differences across common slugs | seven historic/current public-label field differences are classified by Session518; the wbbeprimary-org Official designation remains an evidence hold; 50 current records have no direct host value; 218 distinct non-empty current host values |
| P4 145 → M5 assignment 62 | 62/62 LIST-PARSEABLE hosts exactly match the assignment host set; no missing/extra host; P4 family label matches `family_p4` 62/62 | 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER remain distinct |
| Assignment 62 → current catalogue 268 | 62/62 authority slugs present; host and authority name exact; normalized P4 family → implementation family mapping 62/62 | Structural crosswalk only; not authority identity proof or reader coverage |
| Historical parser → current implementation family | 19/62 differences reproduced | 4 verified HTML profiles (assignment reconciliation open); 3 capture-backed non-admitted / review-pending; 1 ROBOTS_UNAVAILABLE; 11 P4-only NOT_ASSESSED. No automatic family disposition. |

The seven classified public-label field differences are `wbpsc-gov-in`, `wbbeprimary-org`, `wbbpe-org`, `wbbprimaryeducation-org`, `old-westbengalssc-com`, `wbmsc-com` and `hmcgov-in`; all preserve their corresponding current lifecycle status. The `wbbeprimary-org` Official designation remains unsupported by first-party WBBPE evidence. The 19 parser-difference assignments are `M5-FA-002, 006, 008, 011, 014, 015, 021, 022, 028, 032, 037, 041, 047, 048, 049, 051, 055, 060, 061`.

**Disposition:** R2/B2/CF-M5-07 remain OPEN; G-01 remains PARTIAL / FAIL FOR COMPLETENESS; G-02 and G-03 remain FAIL; G-04 remains PARTIAL. O1 remains PARTIAL and O4 remains bounded. M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. No data, reader, app or production changes. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session516 report](session-reports/SESSION-2026-12-16-516-senior-M5-R2-R10-authority-family-structural-reconciliation.md).


## Session517 addendum — legacy parser / current family row reconciliation (16 December 2026)

Session517 individually classified all 19 differences between the historical authority snapshot's `parser` field and the current M5 assignment's implementation `family`. The 19 IDs are `002, 006, 008, 011, 014, 015, 021, 022, 028, 032, 037, 041, 047, 048, 049, 051, 055, 060, 061`.

| Evidence disposition | Count | Assignment IDs |
|---|---:|---|
| Verified per-host WordPress HTML fallback profiles | 4 | `006, 032, 037, 060` |
| Captured but not admitted as verified profiles / scope mismatch / archive / review pending | 3 | `041, 049, 051` |
| Robots unavailable; no route body | 1 | `002` |
| P4-only, source disposition NOT_ASSESSED | 11 | `008, 011, 014, 015, 021, 022, 028, 047, 048, 055, 061` |

The historic `parser`, P4 `family_p4` and current implementation `family` fields are not established as the same taxonomy. The existing WordPress dispatcher is REST-first with only a verified per-host HTML fallback; the four HTML profiles therefore do not imply a platform-family change. The source evidence explains the current row states but does not adjudicate canonical families or authority identity. The 62-row P4-to-implementation family mapping remains 62/62.

M5-FA-023 remains unchanged. The seven historical/current public-label field differences are reconciled in Session518 as a status-to-designation model change; no canonical labels or lifecycle statuses were changed. No source, canonical data, reader, test, fixture, application or production resource changed. No tests or CI were run. The 42-commit comparison from the tested candidate to Session517 start contains 29 documentation/project-control paths only. See [Session517 report](session-reports/SESSION-2026-12-16-517-senior-M5-R2-R10-legacy-parser-family-row-reconciliation.md).

**M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** Next: continue the remaining R2/B2/CF-M5-07 identity, alias, route and reader-family work; keep the wbbeprimary-org Official designation as an evidence hold.


## Session518 addendum — historical/current public-label semantic reconciliation (16 December 2026)

Session518 compared the historical 214-row catalogue, the current 268-row authority data, the recovered historical generator and the current profile renderer. The seven differing values are six historical `Retired domain` values and one `Successor named in notice` value, while current `public_label` is `Official` for all 268 records. The historical generator explicitly maps `status` to `publicLabel`; the current profile separates `public_label` (“Corpus designation”) from lifecycle `status`. The six `legacy` and one `merger-pending` statuses remain preserved. Therefore these seven differences are not automatically seven identity/host corrections.

| Slug | Evidence disposition |
|---|---|
| `wbpsc-gov-in` | First-party PSC migration announcement supports legacy host status; official as a historical/corpus PSC identity only. |
| `wbbeprimary-org` | **Evidence hold:** Session129 does not confirm this host as official; the current Official designation remains unsupported. |
| `wbbpe-org`, `wbbprimaryeducation-org` | First-party WBBPE migration notice names both official predecessor domains and discontinues them from 26-05-2025. |
| `old-westbengalssc-com` | Existing dated Commission notices use the old host for cycle-specific official notices; not a second authority or unrestricted current site. |
| `wbmsc-com` | Madrasah Service Commission identity; current status remains merger-pending. Existing merger statements are corpus-qualified; no completed successor is inferred. |
| `hmcgov-in` | Corpus identifies it as an older/alternate Howrah site and `myhmc.in` as current; no first-party retirement date/active status confirmed in this review. |

No canonical `public_label`, `status`, authority, host, role, relation or alias was changed. No fresh source retrieval, test, build or CI was performed. R2/B2/CF-M5-07 remains OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See [Session518 report](session-reports/SESSION-2026-12-16-518-senior-M5-R2-R10-public-label-semantic-reconciliation.md).


### Session518 qualification — owner decision and PR stack

The seven-row explanation is based on the historical generator and current profile/schema semantics. No separate owner/architecture decision authorising the semantic migration was located in the reviewed records; no canonical label/status change is approved.

PR #36 remains OPEN / DRAFT / UNMERGED and was not changed. It targets the PR #35 branch name but reports base SHA `f5a6f6798116539b9b554a17dbf44d255c71cc95`, while current PR #35 head is `6f636662338799d94d1237b532c7564976de045c`. The intervening compare is four commits ahead / zero behind, all documentation/project-control. Do not rebase or retarget PR #36 without explicit owner approval.


### Final Session518 stack fetch-back

Final PR #35 head is `b7ea91f8706f30dd20c1291d45d51094879659a0`. PR #36 still reports base SHA `f5a6f6798116539b9b554a17dbf44d255c71cc95` (unchanged); it is five commits behind final PR #35 head / zero ahead, all intervening changes documentation/project-control. PR #36 remains untouched; no rebase/retarget is authorised here.


### Final Session518 PR-stack handling rule

PR #36 remains OPEN / DRAFT / UNMERGED and was not changed; its stored base SHA is `f5a6f6798116539b9b554a17f44d255c71cc95`, while its base ref names the PR #35 branch. The numerical ahead/behind distance is snapshot-sensitive because PR #35 received sequential documentation-only relay commits. Re-fetch the live PR #36 base SHA, PR #35 head SHA and compare before any operation. No rebase or retarget is authorised here.


## Session533 addendum — exact CI and O4 snapshot state reconciliation (17 December 2026)

Session532's exact candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` passed integrated Actions [49887746048](https://github.com/eduapexia-hub/apexia/actions/runs/49887746048), all six jobs. The M5 Python reader/offline-contract job passed with the complete suite; the other five jobs (web regression, read-only anonymous Data API, mail lifecycle, disposable PostgreSQL 17 migration contract and isolated B2G-7.3 adapter suite) also passed. This supersedes Session532's pending-at-report-time status. It is exact-candidate CI only.

O4's owner-approved requirement is host-state enumeration for 62 parseable and 83 non-parseable hosts from the readiness data. A deterministic offline check of P4 blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f` found 145 unique hosts, every row carrying one explicit state: 62 LIST-PARSEABLE; 46 NO-ANSWER-HERE; 21 LIST-NOT-FOUND; 16 NEEDS-BROWSER. The 62 unique hosts in assignment blob `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7` match all 62 parseable P4 hosts with zero unmatched hosts.

**O4: PASS — frozen P4 readiness-snapshot state enumeration only.** This does not assert snapshot freshness, live host state, recruitment-feed relevance, operational reader correctness, pagination, family/authority identity or resolution of the 50 NOT_ASSESSED source dispositions. CF-M5-07, CF-M5-11, CF-M5-12, CF-M5-15 and the remaining M5 acceptance gates retain their prior statuses.

The 53/53 first-pass R10 joins remain traceability only. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

---

## Session534 addendum — current PR-head CI and anonymous API configuration (17 December 2026)

- Exact PR #35 event head `ae35134b490a7e2e80350632edbebac55e4855c9`, base PR #32 `0dcd939d3db6d1c286cfcd75b111690963c330db`; workflow [49890196999](https://github.com/eduapexia-hub/apexia/actions/runs/49890196999) SUCCESS 6/6, jobs checked out merge ref `a1eef10472d7fee2000a4a8f7c7a4af1da147c46`.
- The descendant from previously tested candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` is 22 commits ahead / 0 behind / 16 paths; all 16 are documentation/control files. No reader/test/fixture/workflow/runtime source changed.
- R9/O7: current PR-head integrated automation PASS only. Manual/device/accessibility/privacy/deployed checks and final owner M5 acceptance remain open.
- Data API probe: nine no-row anonymous routes/projections HTTP 200; negative control HTTP 401. Configuration variables present in Actions (masked). Reachability, not security acceptance.
- O1 PARTIAL; O2 PARTIAL; O3 PARTIAL; O4 frozen-snapshot PASS only; O5 PARTIAL/BLOCKED; O6 OPEN/NOT IMPLEMENTED; O7 current-head automated pass. `M5-SUPABASE-CONFIG-483` PARTIAL; F9.3-007/011 OPEN; F9.3-010 HARD BLOCKER.
- CF-M5-07 G0 OPEN; CF-M5-11/O1, CF-M5-12/O3, CF-M5-15/O5, WP-M5.7/O6 and B2G-8.3 retain their open/partial/blocked states; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- 53/53 first-pass joins remain traceability only. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

---

## Session534 final-tip CI addendum — current PR #35 head (17 December 2026)

- Current head `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`; Actions [49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349) completed FAILURE, 4/6.
- Read-only anonymous Data API, web regression, M5 Python readers/offline contracts and mail-lifecycle jobs SUCCESS.
- PostgreSQL 17 migration-contract and B2G-7.3 network-disabled synthetic adapter jobs FAILED before tests due Docker Hub HTTP 429 pulling `postgres:17` and `node:22.23.5-bookworm-slim`; both suites are NOT RUN on this head.
- Parent docs head `ae35134b490a7e2e80350632edbebac55e4855c9` had prior Actions `49890196999` SUCCESS 6/6; application/test/workflow sources unchanged in the 23-commit/16-path docs-only descendant. Prior result is exact-parent evidence only.
- O7 current-tip integrated closeout infrastructure-incomplete; require clean rerun or explicit documented NOT RUN disposition. O1/O2/O3/O5/O6 unchanged; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


## Session535 addendum — O6 scope and exact-head O7 recheck (17 December 2026)

- **O6 / WP-M5.7 OPEN / NOT IMPLEMENTED.** The pinned P4 readiness blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f` contains 145 rows: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER. The 16 are candidate rows from an undated snapshot, not fresh browser-only proof or approved routes. The 46 and 21 remain separate states.
- Existing source dispositions do not close O6: M5-FA-033 SHG is a server-fetchable 14-row historical recruitment archive (2015–2020), with no current Stage 1; M5-FA-049 WBLLROA is a document compendium, not a recruitment feed. No archive reader or archive-reader test exists under the inspected app/jobs reader/test paths. An owner scope decision remains required before browser/archive implementation.
- **O7 current exact PR event head:** `4648e2040b288ec0a00a45a856a0dfeed16d017f`, Actions `49899650614`, 4/6. Anonymous API, M5 Python, web regression and mail lifecycle passed; PostgreSQL 17 and B2G-7.3 container image pulls failed before tests (auth/429). Mark both suites NOT RUN, not test assertion failures. Exact full-pass source/test/workflow candidate `750d6a44...` / run `49887746048` remains separate and cannot be promoted to current-head 6/6.
- Compare from `750d6a44...` to Session535 start: 27 ahead / 0 behind / 17 documentation/control paths. No code/test/fixture/workflow changes in that interval. ECR Public anonymous mirror is not a demonstrated safe fix because of shared source-IP 500GB/month limits and hosted-runner 429 experience; no registry, credential or paid-resource change.
- The 53/53 joins remain traceability only; no gate promotion. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Session545 addendum — O6 / WP-M5.7 frozen P4 scope proposal (17 December 2026)

The matrix records **working revision 1.6** for O6 scope evidence only; no criterion is passed by this proposal. The frozen P4 source blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f` reconciles 145 hosts: 62 LIST-PARSEABLE, 16 NEEDS-BROWSER, 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND. Session545 enumerates the 16 NEEDS-BROWSER rows as review candidates only, all with zero P4 sample items; the other 67 non-parseable rows remain held outside the implementation set. No host is adjudicated browser-only and no external capture is authorised.

Proposal: `docs/m5/WP_M5_7_SCOPE_ASSESSMENT_SESSION545.md`. **O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED** pending explicit owner disposition of the candidate scope and capture mode. O1/O2/O3 remain PARTIAL / OPEN; O4 retains its bounded frozen-state/structural-only pass; O5 remains PARTIAL / BLOCKED; O7 remains automated exact-candidate CI PASS at `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6`, Actions `50044910308`, 6/6. CF-M5-07 G0 remains OPEN. B2G-8.3 OPEN / NOT SEALED. **B2-F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

---
