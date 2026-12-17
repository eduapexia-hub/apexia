## Session544 — WBMSC strict captured-reader hardening (17 December 2026)

**Result:** exact-head integrated CI PASS; reader remains unadmitted and source pagination remains PARTIAL.

The strict WBMSC parser candidate on PR #35 now matches the pinned route exactly, recognizes exactly one configured table and four headers, validates row/link shape and same-origin PDF paths, enforces the captured 68-row serial profile, and retains date/field provenance without inferring application windows. The independent raw HTML parity test is preserved. Tests exercise the shared family-reader publication gate. Current exact SHA 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6 passed Actions 50044910308 (6/6), including M5 Python 313/313.

No profile registration, source fetch, attachment fetch, canonical authority/family/assignment mutation or Stage 1 publication. M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING / NOT_ASSESSED, PARTIAL / pagination unproven / zero Stage 1. O1/O2/R7 remain partial/open; O7 automated pass only. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See Session544 report.

---

## Session542 — O7 exact current PR-head CI; residual queue unchanged (17 December 2026)

PR #35 final pre-publication HEAD `f56ca82112c4f7c7d02ee3d0baea86b9d7d8d2a5`, based on PR #32 `0dcd939d3db6d1c286cfcd75b111690963c330db`, passed Actions [50017133002](https://github.com/eduapexia-hub/apexia/actions/runs/50017133002) COMPLETED / SUCCESS 6/6 at that exact pull_request head. M5 Python 310/310, including both Session541 independent raw-source parity tests. Compare from test candidate `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8` is 3 ahead / 0 behind / 11 docs/manual/control paths; no executable input changed. O7 automated current-head CI PASS; manual/device/deployed/privacy remain NOT RUN / UNVERIFIED.

PR #36 remains open/draft/unmerged and untouched, but its base snapshot is stale: mergeable=false; recorded base SHA `f5a6f6798116539b9b554a17f44d255c71cc95`. At Session542 bootstrap, compare to PR #35 was 102 ahead / 0 behind and included app/test/workflow paths. The distance changes as PR #35 receives relay commits; re-fetch live refs and compare before any stack operation. Preserve it; no rebase/retarget absent explicit owner decision.

O1/O2/O3 remain PARTIAL / OPEN, O4 frozen-snapshot/structural-only PASS, O5 PARTIAL / BLOCKED, O6 OPEN / NOT IMPLEMENTED. The remaining required inputs are: source-approved captures for unresolved real reader states/denominators; independently adjudicated classifier holdout; owner-approved WP-M5.7 host/history scope; formal CF-M5-07 issue scope and row evidence; and authoritative read-only production schema/migration evidence plus approved immutable persistence contract. No further implementation task is presently unblocked by the recorded pinned evidence. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session541 — O2 custom ASP/JSP parity update (17 December 2026)

Exact candidate `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8` Actions [50016061962](https://github.com/eduapexia-hub/apexia/actions/runs/50016061962) SUCCESS 6/6; M5 Python 310/310. Independent raw HTML extraction now compares 15 WBCSC and 68 WBMSC source items to reader output. This is test-only over pinned captures; both readers retain PARTIAL pagination and zero Stage 1. O2 remains PARTIAL / OPEN and no criterion is passed by this test-only delta. O1/O3 partial; O5 blocked; O6 not implemented; O7 automated CI pass only with manual/device/deployed/privacy QA outstanding. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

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

---

## Session534 — M5 live-head CI and R10 continuation (17 December 2026)

PR #35's current event head `ae35134b490a7e2e80350632edbebac55e4855c9` passed integrated Actions [49890196999](https://github.com/eduapexia-hub/apexia/actions/runs/49890196999) SUCCESS 6/6; jobs used merge ref `a1eef10472d7fee2000a4a8f7c7a4af1da147c46`. The 22-commit / 16-path descendant from tested candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` is control/documentation-only, so application/test/workflow evidence remains reusable. The anonymous Data API job confirms GitHub Actions public Supabase variables are present and the no-row probe reaches nine routes (HTTP 200) while its negative control is denied (HTTP 401); this is not a security pass.

O7 current PR-head automation passes. O4's narrow frozen-state pass is unchanged. O1/O2/O3/O5/O6 remain PARTIAL/OPEN/BLOCKED. `M5-SUPABASE-CONFIG-483` is PARTIAL (Actions configured; Cloudflare/Edge Function not verified). CF-M5-07/G0, F9.3-007/011, F9.3-010, B2G-8.3 and deferred G-11 retain their prior states. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See Session534 report.


---

## Session533 — M5 exact-candidate CI / O4 frozen-readiness state verification (17 December 2026)

The Session532 exact source/test/workflow candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` passed integrated Actions [49887746048](https://github.com/eduapexia-hub/apexia/actions/runs/49887746048), SUCCESS 6/6 jobs, including the complete M5 Python reader/offline-contract job. This replaces the CI-pending wording in the original Session532 checkpoint. O2 stays PARTIAL / OPEN because only WBCSC (15 partial first-page rows) and WBMSC (68 partial rows) are covered; neither capture proves pagination terminality or closes the 62-host/notice-field denominator.

A deterministic offline check confirms O4 **PASS for the frozen P4 readiness snapshot only**: 145 unique hosts have 145 explicit states (62 LIST-PARSEABLE; 46 NO-ANSWER-HERE; 21 LIST-NOT-FOUND; 16 NEEDS-BROWSER), and the 62 unique parseable P4 hosts match the 62-row assignment overlay with zero unmatched. This does not establish freshness, live readiness, family identity, operational reader correctness or resolution of 50 NOT_ASSESSED source dispositions.

R10 matrix is revision 1.3. O1/O2/O3/O5/O6 remain partial/open/blocked; O7 is exact-candidate automated CI evidence with final M5 closeout open. CF-M5-07 G0, CF-M5-11 and CF-M5-12 remain open; CF-M5-15/F9.3-010 remains blocked; F9.3-007/011 remain open; O6/WP-M5.7 remains open; B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See Session533 report.

---

## Session520 — M5 R2 / R10 original crosswalk checkpoint (16 December 2026)


## Session521 addendum — CF-M5-07 replacement-crosswalk plan prepared (16 December 2026)

A separately labelled reversible plan is recorded at docs/project-control/evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_PLAN_SESSION521.md and the Session521 report at docs/project-control/session-reports/SESSION-2026-12-16-521-senior-M5-R2-CF-M5-07-replacement-crosswalk-plan.md. This is plan preparation only. The exact 13 formal family issue IDs were not recovered; M5-FA-002 and M5-FA-013 are candidate listing-truncation observations, not confirmed formal issue identities. The 19 Session517 parser/family classifications, seven Session518 public-label classifications and M5-FA-023 remain separate. No row adjudication, canonical update, source acquisition, production change, PR stack operation or milestone transition occurred. Plan state is DRAFT / OWNER REVIEW REQUIRED; CF-M5-07 remains OPEN, M5 NOT ACCEPTED and M6 CLOSED / NOT ELIGIBLE.


**Status:** bounded offline structural reconciliation completed; formal CF-M5-07 adjudications remain open.

The historical 214-authority recovery and P4 parse/readiness snapshots can be joined structurally to the reconstructed 62-row assignment overlay (62/62 host-key joins; P4 family ↔ family_p4 62/62). This does not supply the missing row-level P4-to-M5 crosswalk, establish identity, validate an operational reader family or adjudicate listing routes. Two literal P4 listing URL field truncations are present (M5-FA-002 and M5-FA-013); neither is treated as a formal adjudication or route repair.

**Required prerequisite before family/listing adjudication:** recover the original provenance-verifiable crosswalk/source package, or obtain a separate explicit owner decision authorising a separately labelled reversible replacement-crosswalk plan. Do not manufacture a replacement or infer the 13 family + 2 listing outcomes from current labels/counts. Keep M5-FA-023 / Conflict001 separately unresolved; do not repeat Session506's exhausted five-URL attempt.

Reuse Sessions516–518 and the source blobs enumerated in the Session520 report. Do not redo the historical 214/268/145/62 structural audit, the 19 parser/family classification or the seven public-label classification absent a concrete change trigger. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session518 — current M5 execution checkpoint (16 December 2026)

**Immediate position:** Session516's structural joins and Session517's 19 parser/current-family row classifications are retained. Session518 classified the seven historical/current public-label field differences: the historical generator derived labels from lifecycle status, whereas the current profile separates public_label (“Corpus designation”) from status. This is a repository/code semantics observation, not an owner-approved semantic migration decision. No canonical label/status change is authorised by this work. The six legacy and one merger-pending states remain preserved. wbbeprimary-org remains an explicit evidence hold because the existing WBBPE audit does not authenticate the exact host as official.

**Immediate critical B2 dependency:** M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. Existing evidence associates msduniv.ac.in with Murshidabad University, not MAKAUT; the relationship between msduniv.ac.in and murshidabaduniversity.ac.in remains unproven, and MAKAUT's official destination remains makautwb.ac.in. The Session506 five-URL read-only attempt is exhausted; it failed before HTTP/raw capture and produced no raw body, response metadata, redirect chain or hash. Do not repeat the same attempt or bypass site policy from this runtime. Further acquisition requires an exact finite scope and policy-compliant network-enabled approved environment, with new owner approval if scope or mechanism changes. Do not edit canonical authority/assignment/host records before a dated reversible adjudication.

**Next unblocked R2 work:** use the row-level R10 ledger and current B2 evidence records. Resolve only a specific, evidenced row mismatch, stale artifact or evidence contradiction among the remaining 13 family + 2 listing decisions. Do not restart broad source/site research, re-open the completed 19 parser/family classifications, or treat the seven public-label classifications as canonical decisions. If a row lacks adequate existing evidence, preserve its unresolved/held state and identify the exact missing prerequisite.

**Live PR control:** re-fetch PR #35 and branch head before any write. PR #35 remains OPEN / DRAFT / UNMERGED on its existing branch, based on PR #32. PR #36 is an untouched OPEN / DRAFT / UNMERGED child relationship pointing at the PR #35 branch name with a recorded base SHA that has lagged behind documentation-only relay commits; always recompute its exact base/head comparison before any stack operation. Do not rebase, retarget or merge any PR without explicit owner decision. No PR relationship change occurred in Session518.

The exact application/workflow candidate remains ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7; integrated Actions 49611328100 SUCCESS 6/6 and standalone Actions 49611328116 SUCCESS are attached only to that exact SHA. Session518 was documentation/control-only; no application tests, build, workflow or CI were run.

The P4 denominator remains 145 (62 parseable, 46 no-answer-here, 21 list-not-found, 16 needs-browser). The 62 assignments structurally match P4 and current catalogue records; this is not reader coverage. Preserve the 19 classified parser/family dispositions: 4 verified HTML fallback profiles (assignment reconciliation still open), 3 capture-backed exclusions/review-pending, 1 robots-blocked and 11 P4-only NOT_ASSESSED.

O1–O7 remain owner-approved exit tests, not passes. R2/B2/CF-M5-07 remain OPEN; M5-FA-023 unresolved; F9.3-007/011 OPEN; F9.3-010 remains the hard production DDL/ACL/RPC/migration blocker; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**


---

## Session505 — current M5 execution checkpoint (16 December 2026)

**Immediate active work:** B2 / CF-M5-07, beginning with M5-FA-023 raw capture and formal domain/route adjudication. Session505 reverified the current PR stack and corrected stale R10 control summaries. PR #35 OPEN / DRAFT / UNMERGED remains based on PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`; PR #32 OPEN / DRAFT / UNMERGED. Starting branch HEAD `f819884941c949441c7916afbfcaea57a5cbfeb8`.

The exact application/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` with integrated Actions 49611328100 SUCCESS 6/6 and standalone 49611328116 SUCCESS. Compare to Session505 starting HEAD is 37 commits ahead / 0 behind / 25 docs/control paths. No new tests or CI run.

**Owner criteria:** O1–O7 are confirmed exactly as written under D-M5-R10-OWNER-CRITERIA-502; CF-M5-13 is closed as the owner-decision dependency only. They remain mandatory exit criteria with separate evidence outcomes: O1 PARTIAL; O2 PARTIAL; O3 representative accuracy OPEN; O4 bounded source-state meta-check; O5 PARTIAL / real DB and recovery blocked; O6 OPEN / NOT IMPLEMENTED; O7 automated current-candidate evidence only. No pass or M5 acceptance is inferred.

**B2 blocker:** current official-source review supports Murshidabad institutional identity and distinct Results Notice / General Notice scope. The two-domain relationship remains unproven; raw robots.txt preflight failed DNS before HTTP in the current runtime. No raw capture or hash. Keep M5-FA-023 NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN and do not edit canonical assignments before a dated reversible decision.

After B2 is dispositioned, continue the remaining R1–R8 evidence reconciliation, then R9 exact final-candidate regression, then R10 owner M5 acceptance. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE pending separate owner authorization. B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

---

## Session 501 — R10 current-head reconciliation (16 December 2026)

R10 matrix revision 0.6 retains 53/53 first-pass traceability joins: A–P 16/16; R0–R9 10/10; B0–B8 9/9; B2G-5…9 5/5 parent rows; G-01…G-13 13/13. Current PR #32 candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` passed Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) 6/6 and standalone probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) PASS. The 24 commits to Session501 start `0dcd939d3db6d1c286cfcd75b111690963c330db` were docs-only; no new code test is claimed.

O1–O7 remain [ENG] proposals pending CF-M5-13. R1–R8 and listed G/B2G residuals, B2G-8.3, F9.3-007/010/011, manual/device/accessibility/data-rights/deployed/provider gates and G-11 remain open/partial/blocked/deferred. B2G-9.3 retains its qualified development-only seal; 9.4 complete; 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** No production changes.

**Next action:** record the owner's explicit CF-M5-13 decision on O1–O7. Keep Jobs API contract and F9.3-010/011 separate.

---
## Session 500 addendum — F9.3 current-head API evidence (15 December 2026)

Session500 resolved the GitHub Actions configuration mismatch in both read-only probe workflows (Variables preferred, existing Repository Secrets fallback; no credential values accessed or changed). Exact PR #32 code/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` passed integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) 6/6 and standalone probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116). Nine anonymous Jobs routes/projections returned HTTP 200; negative control HTTP 401; relation checks HEAD/`limit=0`; no relation rows; unique no-match RPC returned empty array. This is API reachability evidence, not security acceptance.

F9.3-007 remains OPEN pending hostile-path/API and object-contract review; F9.3-010 remains the HARD BLOCKER for production DDL/ACL/RPC/migrations pending authoritative production schema-only baseline and migration provenance; F9.3-011 remains OPEN for Jobs view/function exposure and least privilege. No production change. The D-B2G-036 qualified 9.3 development seal is unchanged. The next overall M5 closure activity remains R10 cross-package reconciliation and explicit owner acceptance; M5 NOT ACCEPTED, M6 CLOSED / NOT ELIGIBLE, B2-F G-11 DEFERRED / OPEN / NOT SEALED. See the Session500 report.

---

## Session 485 addendum — R10 A–P first-pass evidence joins and B2G-8.3 live-head refresh (12 December 2026)

The R10 working matrix is revision 0.3. Companion `docs/project-control/M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md` joins all 16 A–P definitions to exact repository artifacts/blob SHAs, available validation and residuals. This closes the initial **traceability join** only; it does not pass or accept those criteria. R0–R9, B0–B8, B2G-5…9 and G-01…G-13 row-level joins remain open. O1–O7 remain [ENG] proposals pending explicit owner confirmation under CF-M5-13.

Denominators remain unchanged: P4 145 checked hosts = 62 LIST-PARSEABLE + 83 non-parseable. The current 62-row M5 assignment register has 58 reconstructed/profile-open rows, four verified HTML profiles whose assignment reconciliation remains open, and 50 NOT_ASSESSED. Do not equate profile or capture verification with reader coverage.

**B2G-8.3 refresh:** PR #29 live head `dce3809140a7c990ffa41402282fbc29d9b529a1`, Actions `48986698214` SUCCESS on exact head. Session 484 added read-back-verified active/previous release pointer, per-resource body/marker read-back and bounded owned-cache LRU. B2G-8.3 remains OPEN/NOT SEALED: build is `UNSIGNED_NETWORK_ONLY` (1,327 eligible resources / 81,678,878 decoded bytes); snapshot consistency `NOT_PROVEN_NON_ATOMIC`; production key custody, supported-device quota/rollback/offline tests, release-wide all-resource transaction, production activation and deployment remain open. Preserve 8.4–8.6 seals.

**PR #32:** Session 485 bootstrap docs head `afc22b9178674cff190d099964c5794a5bee8a0e`; grouped evidence/control update commit `b011e1e25023c298186f6f8f916e7f09e9499c27`; tested application candidate `8722e9f050851005c2b1db7ea7c75d58338e0393`; Actions `48984222318` 5/6 PASS (M5 Python 287/287). The public Jobs API probe failed closed before HTTP due missing repository Variables; no request was sent. No new API result is claimed.

M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

## Session 483 addendum — R10 crosswalk v0.1 and current Supabase config gate (12 December 2026)

R10 work has started in `M5_R10_CROSS_PACKAGE_ACCEPTANCE_MATRIX_SESSION482.md` revision 0.1. It maps R0–R11, B0–B8, B2G-5…9, known G-01/G-02/G-11 dispositions and specific carry-forward items. Legacy A–P and G-03…G-10/G-12/G-13 definitions remain unreconciled and are explicitly not inferred. The matrix is not complete or an M5 seal.

Current PR #32 candidate `8722e9f050851005c2b1db7ea7c75d58338e0393` passed 5/6 jobs in Actions 48984222318. Web/build, mail lifecycle, M5 Python, B2G-7.3 and synthetic PostgreSQL 17 passed. The anonymous Jobs API probe failed closed before requests because the current GitHub Actions Variables were absent. The previous 9.4 6/6 historical evidence remains attached only to exact source `0e2e94ed49c92b41ae6fcd3894a05116edacc236`.

The source client no longer falls back to a committed Supabase key; modern `sb_publishable_` browser configuration is required. Owner reports old Supabase keys revoked. PR #34 replaces tracked `.env.example` values with placeholders; history remains unchanged. Owner must create current public publishable key and set GitHub Actions / Cloudflare Pages public environment values; server-only credentials belong in Supabase Edge Function Secrets. No key or secret values are requested in chat.

**Next:** clear safe browser configuration and rerun current-head anonymous API probe; meanwhile complete the legacy A–P/G-gate definition recovery and evidence joins. M5 NOT ACCEPTED; B2G-8.3 OPEN; B2-F G-11 deferred; M6 CLOSED / NOT ELIGIBLE.

---

## Session 482 addendum — 9.5 owner acceptance, 9.6 product disposition, R10 next (12 December 2026)

B2G-9.5 is **OWNER-ACCEPTED — ACCEPT WITH EXPLICIT QUALIFICATIONS** under D-B2G-038. The owner reviewed the packet, Session 480 and prior review materials and approved progression. Owner-only review is not independent peer review.

B2G-9.6 is **TECHNICAL COMPLETE WITH QUALIFICATIONS**; see `reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md`. Not M5 acceptance.

Email settings confirmed from source: Brevo SMTP API, `BREVO_API_KEY`, `APEXIA_FEED_KEY`, owner cap 275/day, and Apexia yellow/gold HTML. Production mail-lifeline v4 remains active with these settings. Candidate atomic reservation/retry changes are not deployed. Actual delivery, Outlook rendering and fresh secrets after owner-reported key deletion remain unverified. No live provider call occurred. Stale 250/day comment corrected to 275/day on PR #32 source candidate.

Public `.env.example` contained a secret-shaped value; the owner reports the key deleted/revoked. Draft security cleanup PR #34 replaces tracked values with placeholders. No history rewrite.

**Next:** M5 R10 cross-package matrix is active. Map A–P, B0–B8, R0–R9, G-01…G-13, B2G-5…9 and all held/unknown/qualification/deferral states to exact evidence. B2G-8.3 remains OPEN; B2-F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session 481 — D-B2G-037 sole-owner review policy; 9.5 owner review pending (12 December 2026)

The owner has explicitly directed that they alone will review and approve project milestone/sub-milestone outcomes. No second reviewer is to be requested, added or made a prerequisite. D-B2G-037 supersedes any prior requirement for a second-person review for B2G-9.5 and establishes the forward-looking owner-only review policy. Do not call owner review an independent peer review.

B2G-9.5 is now **OWNER-ONLY TECHNICAL REVIEW AND FINDING DISPOSITION**. Status is READY FOR OWNER REVIEW / NOT STARTED / NOT PASSED. Use `docs/project-control/reviews/B2G-9.5_OWNER_REVIEW_PACKET_2026-12-12.md`; exact tested source SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) SUCCESS (6/6 jobs). The owner must explicitly choose ACCEPT, ACCEPT WITH EXPLICIT QUALIFICATIONS, RETURN FOR SPECIFIC CORRECTION or DEFER. D-B2G-037 records review authority only and does not imply that owner review has already happened.

The owner-only policy does not waive evidence, security/privacy, manual/device/accessibility/data-rights checks, deployed-service gates, or production safety constraints. F9.3-010 remains a hard production DDL/SQL/migration/ACL/RPC blocker pending the authoritative production schema-only baseline and provenance. M5 remains NOT ACCEPTED. After 9.5 owner disposition, proceed to 9.6, then R10 cross-package M5 acceptance. M6 remains closed pending M5 and separate kickoff approval.

---

## Session 480 — B2G-9.4 exact-SHA integrated regression completed (12 December 2026)

Exact candidate `0e2e94ed49c92b41ae6fcd3894a05116edacc236` passed GitHub Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163), all 6 jobs: web/build/cross-package regression; mail/push Edge Function tests; synthetic PostgreSQL 17 candidate contract; B2G-7.3 network-disabled suite; M5 Python readers; row-free Jobs API probe. B2G-7.3 74/74; M5 Python 287; mail 32; push 4; M3 189; M4 31; B2G-2 12/6/8/9; B2G-8.3–8.6 6/28/16/10/2; route/sitemap 688/688/688.

Two stale pre-9.1 assumptions were fixed in tests only: B2G-7.3 now verifies exact pre-9.1 legacy relation arrays plus approved 27 cycle/27 cycle-role/2 alias additions; B2G-2 verifies exam-family role wording remains distinct from cycle-specific role evidence. No canonical inputs or product runtime changed.

B2G-9.3 remains owner-accepted/sealed with qualifications for development progression under D-B2G-036. Manual/deployed/operational/security qualifications are preserved for final audit/release readiness; F9.3-010 blocks production DDL only. Next is 9.5 sole-owner review under D-B2G-037, then 9.6 product disposition and R10/M5 acceptance. M5 remains NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

The integrated workflow is the existing `.github/workflows/b2g93-mail-lifecycle.yml` (branch display name “B2G-9.4 integrated M5 regression”) to preserve the repository's active PR trigger. The temporary separate B2G-9.4 workflow file was removed.

---

## Session 479 — D-B2G-036 qualified 9.3 seal and 9.4 release

B2G-9.3 is **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY** under D-B2G-036. B2G-9.4 exact-SHA integrated regression is **START AUTHORIZED**. This supersedes the earlier blanket instruction that no 9.4 work could begin until every manual/deployed/production gate had closed.

The owner approved deferring outstanding manual/owner-side checks to the final M5 audit. They remain NOT RUN/UNVERIFIED, not passes. Owner-only review remains assigned to 9.5 under D-B2G-037; no second reviewer is required. F9.3-010 remains a hard blocker for production DDL/SQL/migration/ACL/RPC, but no longer blocks source-level 9.4 regression. All deployed/security/data-rights/least-privilege residuals remain release blockers and must remain visible through R10; M5 is not accepted and M6 remains closed.

The initially-created standalone .github/workflows/b2g94-integrated-regression.yml was removed because its PR trigger was not active from the base workflow catalogue; its integrated jobs were moved into the active .github/workflows/b2g93-mail-lifecycle.yml (display name B2G-9.4 integrated M5 regression), which covers Node/TypeScript/build/bundle/routes, B2G-1/2, M2B/M3/M4, B2G-7.3 isolated tests, B2G-8.3–8.6 regressions, M5 Python readers, mail/push Deno tests, synthetic PostgreSQL 17 migration contract and row-free Jobs API probe. It has contents:read and no production credentials/deployment/provider operations.

**Stop rule:** reuse Sessions 477–478; run one exact-head 9.4 suite; fix concrete failures only. Do not reopen 9.3 without a changed source/configuration, failed invariant or missing frozen criterion. See D-B2G-036 and Session 479 report.

---
## Session 478 addendum — disposable PostgreSQL 17 candidate contract (12 December 2026)

Exact PR #32 candidate `9e1039e11c04a2d5aa34d840398f995df5101828` passed Actions [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926), all four jobs. A new disposable PostgreSQL 17 service job applied the exact existing mail/push candidate SQL files to a clean synthetic fixture and passed DDL, selected ACL/RPC, mail UTC reservation, push throttle rollover and concurrent-cap assertions. Mail lifecycle/content tests passed 32/32, push validation 4/4, full web regression and row-free Jobs API probe also passed. Standalone probe [48971269923](https://github.com/eduapexia-hub/apexia/actions/runs/48971269923) SUCCESS.

The new validation is **synthetic fixture only**. It is not a production schema-only baseline, migration provenance, full schema compatibility or rollout approval. Production migration list remains empty; deployed mail v4/push v3 unchanged. F9.3-003/009 gained candidate test evidence; F9.3-011's narrow registry ACL contract passed; F9.3-007 remains reachability-confirmed/security-open; F9.3-010 remains hard blocker. No production changes. B2G-9.3 remains open/not accepted/not sealed; 9.4 not started; M5 not accepted; M6 closed/not eligible.

**Next prerequisite:** obtain an authorised Supabase CLI/PostgreSQL 17 repo environment and generate/reconcile the read-only production schema-only baseline. Do not apply production SQL before baseline, review and separate approval.

---

## Session 477 addendum — current F9.3 disposition matrix (12 December 2026)

The frozen finding scope in §5.1 is consolidated with the Sessions 443–476 evidence in [Session 477's F9.3-001…011 disposition matrix](session-reports/SESSION-2026-12-12-477-senior-B2G9-3-frozen-finding-matrix-and-mail-content-integration.md). This addendum updates statuses and current candidate evidence; it does not change the original acceptance criteria or any prior owner decision/seal.

PR #32's exact source candidate `9e69680e12ca2aba62f20d63b5ceb2c417de7155` integrates PR #33's mail-content escaping, HTTPS URL validation, safe subject handling and Deno tests. Actions [48960394976](https://github.com/eduapexia-hub/apexia/actions/runs/48960394976) passed all three jobs, including web regression, mail lifecycle/content and the row-free Jobs API probe. Production mail v4/push v3 remain unchanged.

F9.3-007 remains reachability-confirmed/security-open; F9.3-010 remains a hard production DDL prerequisite; F9.3-011 remains open. F9.3-001…006 and 008–009 retain the precise qualified/source/manual/deployed statuses in the matrix. B2G-9.3 remains not accepted/not sealed; 9.4 not started; M5 not accepted; M6 closed/not eligible; B2-F G-11 deferred/open/not sealed.

**Next bounded prerequisite:** obtain an authorised local repository checkout with Supabase CLI and PostgreSQL 17 tools; generate and reconcile a read-only current production schema-only baseline. No production mutation is authorised by the source/CI pass.

---

# M5 Completion and M6 Start — Master Execution Plan

## Session 476 addendum — Jobs API reachability and current blocker (12 December 2026)

Exact current PR #32 HEAD `c94a2bd72fea91879faa2845c549384d12e493fc` passed Actions 48956124042. Nine anonymous Jobs Data API routes/projections returned HTTP 200 under HEAD/limit=0 or a unique no-match RPC; the negative-control `jobs.watch_config` route returned HTTP 401. No row values were read. Update the F9.3-007 interpretation to **reachability confirmed, security acceptance open**. F9.3-011 remains open because ACL remediation is not implemented or clean-tested.

PR #33 exact HEAD `738d500dd2c900205d1e7b150b57208a5aa8316d` passed Actions 48591652171, but remains non-mergeable on a stale base. Mail-content source safeguards are reviewed, not deployed. External/partner Jobs API consumers remain unknown. F9.3-010 remains a hard DDL blocker: migration list empty and no local CLI/PostgreSQL tools to generate the required authoritative schema-only baseline.

---


**Version:** 1.0 · **Date:** 10 December 2026 · **Repository:** `eduapexia-hub/apexia`  
**Status:** authoritative planning crosswalk only; it does not accept M5 or authorize M6.

This plan consolidates the legacy M5 R0–R11 roadmap, B2G-7/8/9 blueprints, current owner decisions and the Session 463 checkpoint. Historical plans remain preserved as evidence/criteria. Their old branch names and old status snapshots are not live status.

## 1. Status truth

| Area | Current recorded position | Rule |
|---|---|---|
| M5 | NOT ACCEPTED | R10 owner decision required after R0–R9 evidence |
| M6 | CLOSED / NOT ELIGIBLE | Separate owner approval after M5 |
| B2-F G-11 | DEFERRED / OPEN / NOT SEALED | Preserve all criteria; explicitly disposition at R10 |
| B2G-5 | Owner-accepted qualified seal, offline-only (D-B2G-019) | Live transport, durable authenticated review/publication and account headroom remain qualified |
| B2G-6 | Watchdog Tier 2 strategy workstream | Separate from M6; respect design/runtime boundary |
| B2G-7.0 | Closed with qualifications, owner-directed scope exit (D-B2G-022) | Not a denominator-completeness certification |
| B2G-7.1 | Owner-accepted qualified seal (Session 296) | Keep no-overlay candidates, partial/blocked outcomes, source-byte and denominator qualifications |
| B2G-7.2/7.3 | Later package work/owner decisions exist | Reconcile latest decisions/reports before changing status; do not rely on the 6 Dec snapshot |
| B2G-8.0/8.1 | Complete with qualifications / owner-authorised contract baseline | Runtime and manual limitations remain visible |
| B2G-8.3 | IN PROGRESS / NOT SEALED | Offline-cache delivery remains incomplete; preserve D-B2G-027 and implementation authority D-B2G-033 |
| B2G-8.4/8.5/8.6 | Owner-accepted qualified seals D-B2G-028/029/030 | Do not reopen absent a specific regression; manual/device qualifications are not passes |
| B2G-9.0 | Owner-accepted qualified seal D-B2G-031 | Product-surface inventory |
| B2G-9.1 | Owner-accepted qualified seal D-B2G-034 | Preserve held/evidence-open cycle edges and independent-review waiver |
| B2G-9.2 | Owner-accepted qualified seal D-B2G-035 | Bounded truthfulness scope; reopen only for concrete defect/regression |
| B2G-9.3 | IN PROGRESS / NOT ACCEPTED / NOT SEALED | Active package; findings classified below |
| B2G-9.4–9.6 | 9.4 complete; 9.5 owner review pending; 9.6 not started | Integrated regression, sole-owner review/disposition, product-track disposition |

Where a latest decision conflicts with an older report, the latest explicit owner decision controls only its stated scope. Re-fetch the current register and gate file before making status changes.

## 2. Overall M5 architecture

M5 has two related tracks: the established R0–R11 work packages and additive B2G-7 (syllabus), B2G-8 (PWA/offline), B2G-9 (product QA). B2G deliverables support R1–R9; they do not automatically close them.

### 2.1 Legacy R0–R11 crosswalk

| ID | Purpose | Required outcome |
|---|---|---|
| R0 | Project control/reproducibility/relay | Canonical manual, stable work IDs, frozen baselines, exact-SHA evidence and low-noise handover |
| R1 | Official source universe | Evidence-backed denominator, explicit exclusions/gaps; no unsupported exhaustive coverage claim |
| R2 | Authority/host/route identity | Distinct identities, aliases, shared hosts and route ownership; no slug/host conflation |
| R3 | Recruitment-role taxonomy | Evidence-backed conductor, employer, publisher, application vendor, direct recruiter and unresolved dispositions |
| R4 | Exam/route/cycle inventory | Distinct exam/post/cycle/stage rows with issuer sources; no family-only inference |
| R5 | Official syllabus/handoff | Issuer-backed stage/paper/topic/subtopic and coverage/omission matrix |
| R6 | Reader/capture/pagination/freshness | Reader per applicable host or bounded unsupported state; terminal/pagination/custody evidence |
| R7 | Classifier ground truth | Independently labelled real notices, valid denominator, per-class metrics, abstention/human-review path |
| R8 | Persistence/data contracts | Immutable Stage 1/additive Stage 2, idempotency, role/RLS boundary, non-production writes/read-back/recovery |
| R9 | Integrated final-candidate QA | Exact clean candidate, relevant M2B/M3/M4/B2G tests, consumer parity, security/privacy and operational boundary |
| R10 | M5 acceptance | One crosswalk across A–P, B0–B8, R0–R9, G-01…G-13, B2G-5…9 and explicit deferrals; owner decision |
| R11 | M6 proposal/start | Separate scope, architecture, risk/cost/safety proposal; M5 owner acceptance and separate M6 approval |

Historical baseline numbers (including 495 source observations, 13 gaps, 268 authorities, 145 hosts, 35 exam-family rows and 21 syllabus-source leads) are snapshots, not current denominators. Reuse the latest exact source register and reopen it only on a documented trigger.

### 2.2 Dependency order

```text
R0 continuous governance
  -> R1 source universe -> R2 identity/host/route
       -> R3 role taxonomy
       -> R4 exam/route/cycle -> R5 syllabus
       -> R6 reader/capture/pagination/freshness
R1–R6 + real labels -> R7 classifier
R2 + R4 + R5 + R6 + R7 -> R8 persistence/data contracts
R8 + B2G-7 + B2G-8 + B2G-9 -> R9 exact integrated QA
R9 -> R10 final evidence matrix + explicit owner acceptance
R10 -> R11 proposed M6 scope + separate owner start approval
```

Use existing accepted evidence to close crosswalk rows; do not rebuild work simply because a new senior has taken over.

## 3. B2G-7 — official syllabus evidence and learning handoff

Canonical detail: `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`.

| ID | Deliverable | Exit gate |
|---|---|---|
| 7.0 | Denominator readiness, source roles, inclusion/exclusion, candidate disposition | D-B2G-022 qualified owner-directed scope exit; not completeness certification |
| 7.1 | Source register/evidence custody normalization | Owner-accepted qualified seal; preserve seven no-overlay candidates, 9 partial/5 blocked family outcomes, source byte/denominator qualifications |
| 7.2 | Issuer scheme/syllabus inventory, bounded acquisition and verbatim extraction | Per exam/cycle/stage/paper; source version, page/section and custody evidence; unknown/unpublished/partial states explicit |
| 7.3 | Canonical hierarchy, schema/compatibility and reversible adapters | Exact issuer wording and provenance preserved; owner exception remains a waiver, never described as independent review |
| 7.4 | Coverage denominator and gap matrix | Exam × cycle × stage × paper × topic coverage, omissions and evidence quality visible |
| 7.5 | Learning-engine crosswalk | Versioned evidence-linked IDs; compatibility with lesson/quiz/question consumers |
| 7.6 | Adversarial QA / independent review | Duplicate/version/unsupported-topic tests; real and synthetic evidence distinguished; independent reviewer or explicit waiver |
| 7.7 | Qualified package handoff | Consolidated package, evidence index, consumer migration and residual register; no false completeness |

**Sequence:** reconcile latest 7.2/7.3 decisions; then finish 7.4–7.7 using the existing finite approved evidence. Do not widen external retrieval or alter canonical data beyond an explicit approval. Do not reopen sealed 7.0/7.1/7.3 absent a specific contradiction or regression.

## 4. B2G-8 — PWA and offline experience

| ID | Deliverable | Exit gate |
|---|---|---|
| 8.0 | Existing manifest/worker/routes/assets/storage/claims inventory | Every route classified; private vs public data and current behavior recorded |
| 8.1 | Freshness, route policy, exclusions, stale/fallback contract | Exact behavior/copy and owner-authorised limitations |
| 8.2 | Resource integrity, allowlist, eviction, quota, atomicity, update/rollback design | Threat model and deterministic test matrix |
| 8.3 | Reuse-first offline-cache implementation | Trust/manifest binding, controlled admission, atomicity, quota/eviction/retry, rollback/read-back and supported-device validation; remains OPEN |
| 8.4 | Poor-network/offline/update/error UX | D-B2G-028 qualified seal; retain rendered/device/localization limitations |
| 8.5 | Installability/device/accessibility | D-B2G-029 qualified seal; unrun Android/browser/AT checks remain qualifications |
| 8.6 | Performance/integrity/regression | D-B2G-030 qualified seal; does not seal B2G-8 overall while 8.3 is open |

Only 8.3 is the known outstanding feature package. Resume under D-B2G-033. No production signing keys, Cache Storage production activation, deployment, schema/security change or paid resource without separate approval. Do not re-audit 8.4–8.6 absent a concrete regression.

## 5. B2G-9 — Jobs product QA

| ID | Deliverable | Exit gate |
|---|---|---|
| 9.0 | Route/surface/state/data/source inventory | D-B2G-031 owner-qualified seal |
| 9.1 | Identity/cycle/route relation reconciliation | D-B2G-034 owner-qualified seal; held/evidence-open edges preserved |
| 9.2 | User-visible truthfulness and state claims | D-B2G-035 owner-qualified seal; narrow reopen only for concrete defect |
| 9.3 | Responsive, accessibility, privacy, security and user-path QA | In-scope findings fixed or explicitly escalated; manual/automated/deployed evidence distinguished |
| 9.4 | Exact-SHA integrated build/regression | Clean checkout; applicable Node/Python/Deno, B2G-2…8, M2B/M3/M4, route/search/feed/sitemap/internal links, snapshots/cache/offline/frozen hashes |
| 9.5 | Owner-only technical review and finding disposition | Sole project owner reviews exact candidate and records outcome; no second reviewer required; owner review is never labelled independent |
| 9.6 | B2G product-track disposition | Single evidence report, exact candidate and qualified residuals; not M5 acceptance |

### 5.1 F9.3-001…011 consolidated disposition — Session 466

| Finding | Evidence-backed state | Package classification and next action |
|---|---|---|
| 001 IP location | IPAPI city/region source and Admin Students legacy projection/export removed; one production profile has no value in checked location fields | Source remediated with a narrow live sample; historical/provider/backup/alternate paths remain qualified. No deletion. |
| 002 Admin PIN | PIN is convenience-only; OwnerGate checks authenticated user + server role; live owner RLS policies present | Source/catalog check pass; manual positive/negative owner-route and write tests open. |
| 003 push lifecycle | Production push v3 lacks unsubscribe; UI expects it. Branch source implements it but depends on rate-limit RPC/table absent from production | In-scope source/production mismatch. Pair function with a reviewed least-privilege rate-limit primitive; account linkage/retention remain open. |
| 004 data rights | Owner/associate inbox coverage confirmed; mailbox/case/identity/escalation/response/fulfilment not evidenced | Qualified operational gate; do not ask owner to reconfirm coverage or claim an untested SLA. |
| 005 delivery claim | Four production Cron jobs active; deployed mail v4/push v3. Twelve matched retained instant-mail and twelve push-news responses report zero sends; one profile has no alert email and push subscriptions=0 | Active runtime capability contradicts a broad disabled-delivery claim. Reconcile schedules/consent/copy; sampled zero sends are not proof of no historical delivery. |
| 006/007 responsive/accessibility and deployed security | Manual browser/device/AT/no-JS tests not run. Owner role/RLS and live catalog inspected; eight SECURITY DEFINER `jobs` views have anon/auth database grants; API schema not confirmed | Manual and scoped API/hostile-path review remain mandatory; no exploit or breach demonstrated. |
| 008 mail lifecycle | Branch pending/sent/failed/retry source and fake-client/SDK CI pass; active production mail v4 remains old | Deployed v4 stale; no provider/delivery verification. |
| 009 cross-day quota | Failed prior-day retry preserves old `created_at`; later current-day count omits that retry; global reservation non-atomic; mail schedules active | Confirmed source defect and in-scope operational blocker. Add attempt ledger/timestamp and atomic reservation; test cross-day retry, second same-day invocation and concurrency. Never repurpose `created_at`. |
| 010 migration registry | Production migration listing empty; no `supabase_migrations.schema_migrations`; branch push source depends on missing rate-limit RPC/table | Deployment/DDL prerequisite. Reconstruct the live baseline; do not replay validation-only or schema-reconstruction scripts. |
| 011 table ACL / views | Broad anon/auth grants incl. TRUNCATE/REFERENCES; RLS/no row policies on mail/push logs; eight SECURITY DEFINER `jobs` views and `jobs.search` have anon/auth database access | Bounded least-privilege/API-schema review required. No direct HTTP truncate or jobs API exploit demonstrated; owner/security review before migration. |

Other mail risks remain: non-atomic global cap, stale pending recovery, provider-accepted/finalization-failed reconciliation, historical sent rows and provider-log retention. Active schedules place the capability in the operational release scope. No production DDL, ACL, RPC, function or Cron change was made.

**Session 466 production evidence:** active Cron jobs: mail digest 30/30 retained runs, mail instant 1,436/1,436, push news 1,435/1,435, push reengage 30/30. Twelve matched retained instant-mail and twelve push-news responses returned HTTP 200 and reported `sent=0`. Current profile count=1 with no alert-email value; push subscriptions=0; mail_log=1 with no pending/failed row. Production Edge Functions remain mail v4/push v3. Branch unsubscribe depends on a missing production rate-limit RPC/table. Migration list empty. Supabase flags eight SECURITY DEFINER jobs views. See Session 466 report for limits.

**9.3 close sequence:** resolve schedule/copy truth; fix cross-day mail attempt accounting and atomic reservation; pair push unsubscribe with a production-ready rate-limit primitive; complete API/security review and manual responsive/accessibility/data-rights checks; validate final candidate; independent review; explicit owner acceptance. No 9.4 start until 9.3 closes.

## 6. Remaining M5 sequence

1. **B2G-7:** reconcile the latest 7.2/7.3 decision state; finish 7.4 denominator/gap matrix, 7.5 handoff, 7.6 adversarial/independent QA, 7.7 qualified close.
2. **B2G-8.3:** complete the only known open offline-cache feature package under D-B2G-033, including trust, atomicity, quota/eviction/retry, read-back, rollback and supported-device evidence. B2G-8 overall remains open until 8.3 accepted.
3. **B2G-9.3:** owner-accepted qualified seal under D-B2G-036 for development progression only; production/manual residuals remain release gates. **9.4** exact integrated regression is authorized; **9.5** owner-only technical review/defect disposition under D-B2G-037; **9.6** B2G disposition.
4. **R1–R8 crosswalk:** map every existing contract/artifact/status/denominator/test/residual to its R row. Reuse accepted evidence; reopen only changed/stale/failed invariants or missing criteria.
5. **R9:** one final clean exact-candidate build and regression for all applicable product tracks and M2B/M3/M4 consumers. Record generated-output/protected-input hashes and manual/device/deployed evidence or qualifications.
6. **R10:** one matrix covering legacy A–P, B0–B8, R0–R9, G-01…G-13, B2G-5…9, owner qualifications and B2-F G-11 deferral. Every row needs requirement, denominator, source contract, exact evidence/SHA, test result, reviewer, residual, risk and owner disposition. Explicit owner acceptance is required.
7. **R11:** only after M5 acceptance, prepare separate M6 scope/architecture/cost/safety package and obtain separate owner approval.

**M5 ends only at R10 owner acceptance.** No PR draft, green CI, B2G seal or technical completion automatically accepts M5.

## 7. M6 proposed WBS — planning only; milestone remains CLOSED

M6 is not B2G-6. It cannot start until M5 is accepted and the owner separately approves the M6 scope and kickoff.

| ID | Proposed purpose | Required gate |
|---|---|---|
| M6.0 | Scope, target outcomes, exclusions, acceptance contract | Owner-approved post-M5 brief |
| M6.1 | Architecture, trust zones, APIs, data flow and threat model | Independent architecture/security review |
| M6.2 | Cost/capacity/quota/storage/compute/email feasibility | Verified actual account limits; default $0 |
| M6.3 | Production data/security foundation: authoritative migration history, schema, least-privilege Auth/RLS, secrets, backup/recovery | Read-only baseline, isolated tests, reviewed plan and per-change approval |
| M6.4 | Secure source/runtime operations: host admission, SSRF/DNS/redirect protection, sandbox, scheduler/queue, quotas/retries/idempotency | Approved threat model and sandbox; verified capacity; no runtime without approval |
| M6.5 | Durable ingestion/review: immutable Stage 1, additive Stage 2, provenance, audit, correction and adjudication | Transaction/recovery tests and role boundary |
| M6.6 | Monitoring/operations: incidents, retention, provider logs, data rights, backups/restore, runbooks | Owner-approved policy and operational readiness evidence |
| M6.7 | Controlled pilot with bounded hosts/families and rollback | Separate pilot go/no-go and explicit limited deployment approval |
| M6.8 | Production release and sustained acceptance | Explicit release approval, independent tests and proven rollback |
| M6.9 | Operations handover and improvement loop | Named owners, accepted runbook and change governance |

### M5 prerequisites not postponed into M6

Before M5 acceptance, complete or explicitly qualify whatever is needed to claim the current product safe and truthful: source/data lifecycle and disclosures, reachable security boundaries, Stage 1/Stage 2 integrity, relevant non-production persistence/recovery evidence, retention/data-rights wording, supported browser accessibility and the exact release/rollback boundary. Do not pull new recurring crawlers, Worker/Cron, production cache activation, deployment, paid infrastructure or new product features into M5 merely because M6 proposes them.

## 8. Next senior's first actions

1. Refresh live PR #30 and the control-reset PR; verify branch/base/head and exact SHA.
2. Read Session 463 and this §5.1. Build/refresh the compact finding matrix from existing evidence; do not repeat discovery.
3. Decide whether mail send is in the frozen 9.3 user-facing scope; classify F9.3-009 accordingly and fix the confirmed defect before accepting that capability.
4. Complete bounded F9.3-011 reachability assessment and any required manual/device/a11y checks.
5. Historical sequencing note superseded by D-B2G-036/D-B2G-037: 9.3 is qualified-sealed, 9.4 is complete, 9.5 is owner-only review, and 9.6 follows owner disposition.
6. Crosswalk existing R1–R8 artifacts; close B2G-7 and B2G-8.3 residuals without reopening accepted predecessor work.
7. Do not start M6 or alter production.

## Session 467 addendum — B2G-9.3 source remediation and exact-head validation (10 December 2026)

PR #32 (OPEN/DRAFT/UNMERGED, stacked on PR #31) contains F9.3-005 alert-disclosure correction; F9.3-009 mail retry/quota source candidate using `last_attempt_at` plus advisory-locked UTC daily reservation; F9.3-003 push unsubscribe/rate-limit source candidate; and targeted F9.3-011 mail/push registry ACL revocations. Push delivery modes remain disabled.

Exact PR-head Actions [48547797519](https://github.com/eduapexia-hub/apexia/actions/runs/48547797519) passed every step on `2032052718d0a5e3503beadf8e74b1b731bf36d0`: Node guard, mail Deno tests, mail and push Edge Function checks, push Deno validation tests, TypeScript, production build and B2G-8.3–8.6 regression.

Two SQL files are unapplied candidates authored through GitHub APIs because no repository checkout or Supabase CLI was available. They have not been CLI-generated, clean-Postgres executed, migration-baseline reconciled or tested under real concurrent PostgreSQL transactions. Production lacks the proposed mail attempt column/RPC and push rate-limit table/RPC. Do not deploy/apply until the authoritative baseline is reconstructed and migrations are recreated/reviewed with the normal CLI workflow, clean-DB validated and separately approved.

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. F9.3-001/002/004/006/007/008/010/011, data-rights/retention, deployed/provider validation, full least-privilege/API review, manual accessibility/device/owner-path tests, independent review and explicit owner acceptance remain open. B2G-9.4 NOT STARTED; wait for 9.3 owner acceptance.
## 9. Update rules

A milestone changes only when its frozen criteria and owner gates are met. Qualified seal preserves non-passes; deferred is not complete; blocked names the exact action it blocks; not run is never pass. Any scope, denominator, exception or acceptance change requires a decision record before execution.


## Session 475 addendum — B2G-9.3 least-privilege evidence (12 December 2026)

F9.3-011 now has exact read-only object-level evidence for 104 non-owner MAINTAIN tuples plus target-schema default ACL groupings. Existing postgres-owned public defaults grant client privileges for future public objects and require a tested least-privilege redesign. Provider-owned defaults are kept outside application writes. See Session 475 report and updated Jobs Data API design. F9.3-010 remains a hard production-DDL blocker because the CLI-generated schema-only baseline and migration provenance are still absent. No production changes; B2G-9.3 remains open and 9.4 remains unstarted.
