## Session546 — WP-M5.7 P4-to-catalogue metadata crosswalk (17 December 2026)

- Re-fetched PR #35; it remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, retaining PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Joined the 16 P4 NEEDS-BROWSER hosts to the current 268-authority catalogue by exact host string: 16/16 matches; all P4 sample_items=0. P4 blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`; catalogue blob `49b08381ec2af26409c3714860d9a094c4295b2d`.
- Added `docs/m5/WP_M5_7_SCOPE_CATALOGUE_CROSSWALK_SESSION546.md` and report `session-reports/SESSION-2026-12-17-546-senior-M5-WP-M5-7-catalogue-crosswalk.md`. Catalogue roles/statuses are review flags, not recruitment-source or family adjudication.
- O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED; no capture or reader implementation. 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND remain separate from the 16 candidate hosts.
- CF-M5-07 G0 remains OPEN. B2-F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session545 — WP-M5.7 / O6 frozen P4 scope assessment (17 December 2026)

- Starting PR #35 HEAD `6b7a8c046c5b1dca969cf44e957acf071ae8012e`; OPEN / DRAFT / UNMERGED, unchanged PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Reused Session544 exact tested code SHA `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6`, Actions 50044910308 SUCCESS 6/6, M5 Python 313/313. Five subsequent commits are docs/control-only; no rerun.
- Frozen P4 source blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`: 62 LIST-PARSEABLE / 16 NEEDS-BROWSER / 46 NO-ANSWER-HERE / 21 LIST-NOT-FOUND = 145. Prepared a 16-host review-candidate list; all 16 have zero P4 sample items. The other 67 non-parseable rows are held outside implementation. No browser-only conclusion.
- Proposal `docs/m5/WP_M5_7_SCOPE_ASSESSMENT_SESSION545.md`; O6 remains OPEN / NOT IMPLEMENTED pending owner scope/capture-mode decision. No live requests, source capture, code/test/fixture/workflow or production changes.
- CF-M5-07 G0 OPEN; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Report: `session-reports/SESSION-2026-12-17-545-senior-M5-WP-M5-7-host-scope-assessment.md`.

---

## Session544 — current state (17 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on active branch senior/m5-r10-current-head-reconciliation-2026-12-15; base remains PR #32 exact SHA 0dcd939d3db6d1c286cfcd75b111690963c330db. PR #32 remains OPEN/DRAFT/UNMERGED. The exact tested code head is 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6; its integrated Actions run 50044910308 completed 6/6. All descendants after that code/test commit are documentation/manual/project-control only (13 paths; no application, test, fixture or workflow path changed). Before any subsequent write, re-fetch the live PR #35 metadata and branch ref; never rely on a handover's old tip SHA. No CI rerun is needed for docs-only descendants.
- Session544 made two commits after start 45fafeb229abea6aebdc16f08d75f433048802be, changing exactly two paths: app/jobs/_watch/custom_wbmsc_reader.py and app/jobs/_tests/m5/test_custom_wbmsc_reader.py. The final exact-head Actions run 50044910308 completed SUCCESS 6/6; M5 Python suite 313/313.
- WBMSC reader hardening now requires exact pinned listing URL, exactly one tender-tabl table, exact four headers, four fields per row, one matching link, same-origin PDF attachments and fixed 68-row/serial contract. Dates are retained as displayed page metadata only. Tests use the shared family_reader.build_cards publication gate.
- Independent 68-row raw-HTML parity, capture digest, row 37/63 duplicate-target preservation and fixture parity remain tested. Pagination terminality remains unproven; a page marker is not treated as terminal. Output is PARTIAL, zero Stage 1. The candidate has not been registered/promoted; M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING / NOT_ASSESSED.
- First test attempt run 50044786151 on badf04b83f89a9a0569129027db1c075ef705d1f caught one stale test reason-code expectation; that run's web regression was cancelled when its corrective successor superseded it. The corrected exact-head run 50044910308 is authoritative: SUCCESS 6/6; 313 tests / 0 failures / 0 errors.
- PR #36 remains OPEN/DRAFT/UNMERGED, head af16511daa5ffd93e8bcb157da2534de5d43a67f, recorded base SHA f5a6f6798116539b9b554a17f44d255c71cc95, mergeable=false. It was not edited/rebased/retargeted/closed. PR #37 remains OPEN/DRAFT/UNMERGED on PR #32. Re-fetch refs before any stack operation.
- O1 / CF-M5-11 remains PARTIAL/OPEN; O2 remains PARTIAL/OPEN; O3 remains PARTIAL/OPEN; O4 remains frozen P4 state/structural-only PASS; O5 PARTIAL/BLOCKED; O6 / WP-M5.7 OPEN/NOT IMPLEMENTED; O7 automated exact-head CI PASS, manual/device/deployed/privacy NOT RUN/UNVERIFIED.
- CF-M5-07 G0 remains OPEN; formal 13 family + 2 listing IDs were not recovered/adjudicated. Keep separate from 19 parser/family classifications, seven public-label classifications, M5-FA-002/-013 candidates and M5-FA-023 / Conflict001. Do not repeat Sessions523–526 archive recovery.
- F9.3-007 / 011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER. B2G-8.3 OPEN / NOT SEALED. **B2-F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Report: session-reports/SESSION-2026-12-17-544-senior-M5-R7-WBMSC-strict-captured-reader-hardening.md.

---

## Session543 — M5 takeover and B2G-8.3 evidence reconciliation (17 December 2026)

PR #35 exact starting HEAD `b34223bffd1298fd0b24f8f20595aa869e60ff86` is OPEN / DRAFT / UNMERGED on unchanged PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. Exact pull_request Actions [50019414277](https://github.com/eduapexia-hub/apexia/actions/runs/50019414277) completed SUCCESS 6/6 on that SHA; M5 Python readers/offline contracts passed 310/310. Compare from Session542 tested head `f56ca821...` is 2 commits ahead / 0 behind, all 13 changed paths documentation/control only.

The earlier PR #20 handoff covered only the safety interlock. Session353/D-B2G-027 records owner acceptance of that containment baseline, not offline-cache delivery. Later full implementation is on PR #29: live head `dce3809140a7c990ffa41402282fbc29d9b529a1`; exact-head Actions [48986698214](https://github.com/eduapexia-hub/apexia/actions/runs/48986698214) SUCCESS. Session484 code candidate `e098ad2...` added atomic release-state pointer read-back, persisted-body/marker verification and bounded owned-cache LRU/eviction. B2G-8.3 remains OPEN / NOT SEALED: unsigned network-only build, no production signing key/cache activation, no real-device/browser quota/lifecycle validation, and no proven all-resource release transaction. 8.4–8.6 qualified seals preserved.

O1/O2/O3 PARTIAL / OPEN; O4 frozen-state/structural-only PASS; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED; O7 exact-current-head automated CI PASS only. CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 HARD BLOCKER. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No further code/source task currently unblocked; see Session543 report for exact prerequisites and limits.

---

## Session542 — O7 final-tip CI and M5 residual gate reconciliation (17 December 2026)

PR #35 final verified pre-publication HEAD `f56ca82112c4f7c7d02ee3d0baea86b9d7d8d2a5` remains OPEN / DRAFT / UNMERGED on the unchanged PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. Actions [50017133002](https://github.com/eduapexia-hub/apexia/actions/runs/50017133002) is now COMPLETED / SUCCESS **6/6** on that exact final PR event head. M5 Python readers/offline contracts passed **310/310**; both Session541 independent raw-HTML parity tests explicitly passed. The other five integrated jobs (mail lifecycle, B2G-7.3 isolated adapters, clean PostgreSQL17 contract, web regression/build, read-only anonymous Data API) also passed. The compare from Session541 test candidate `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8` to final-tip `f56ca821...` is 3 commits ahead / 0 behind / 11 changed paths, all manual/project-control/session documentation; no executable input changed. The final-tip run independently confirms O7 automated current-head evidence.

PR #32, #35, #36 and #37 remain OPEN / DRAFT / UNMERGED. PR #36 remains untouched but GitHub reports `mergeable=false`; its recorded base SHA `f5a6f6798116539b9b554a17dbf44d255c71cc95` is stale against PR #35's branch. At Session542 bootstrap, the comparison to PR #35 was 102 commits ahead / 0 behind and included application, test and workflow paths as well as documentation. PR #35 then received the Session542 documentation-only relay commit, changing the numeric distance; re-fetch live refs and compare before any stack operation. Do not infer the mergeability cause or change PR #36's base without explicit owner decision.

O7 is AUTOMATED EXACT-CURRENT-PR-HEAD CI PASS. O1/O2/O3 remain PARTIAL / OPEN; O4 remains a bounded frozen-P4-state / 62-of-62 structural pass only; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED. O1–O6 evidence gaps and all source/owner/production prerequisites remain. No further code/source task is presently unblocked by the recorded approvals and pinned evidence. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See Session542 report.

---

## Session541 — current state (17 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; its exact PR #32 base remains `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session541 started from `e5b13f1dd7b84ad11ddfafe6482112e7f0087dad`; exact test commit and PR event head is `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`.
- The test-only change modifies exactly `app/jobs/_tests/m5/test_custom_wbcsc_reader.py` and `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`. Independent test-side raw HTML extraction compares 15 WBCSC ListView rows and 68 WBMSC table rows with reader output. The captures remain pinned to their existing SHA-256 evidence. No reader, capture, fixture, assignment, workflow or runtime file changed.
- Integrated Actions [50016061962](https://github.com/eduapexia-hub/apexia/actions/runs/50016061962) COMPLETED / SUCCESS **6/6** on exact SHA `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`. M5 Python readers/offline contracts PASS **310/310**; both new custom raw-source tests explicitly PASS. Anonymous Data API, mail lifecycle, disposable PG17 contract, web regression/build and B2G-7.3 isolated adapters all PASS.
- O2 strengthened with 83 more existing custom-source item observations (15 WBCSC + 68 WBMSC); together with Session540's 39 WordPress records this is 122 item-level pinned parity observations, not full host coverage. O2 remains PARTIAL / OPEN; 50/62 source dispositions remain NOT_ASSESSED and the reconstructed 62-host assignment denominator remains unresolved.
- O1 / CF-M5-11 PARTIAL / OPEN; WBCSC and WBMSC remain PARTIAL / zero Stage 1 due pagination boundaries; real WordPress EMPTY and NIC/custom-HTML reader coverage remain outstanding. O3 / CF-M5-12 PARTIAL / OPEN; Session530 found no defensible existing-capture holdout, and the 139-row classifier fixture remains fixed-sample regression only.
- O4 PASS only for frozen P4 145-state enumeration and the 62/62 structural join; no freshness, reader or identity pass. O5 PARTIAL / BLOCKED; F9.3-010 remains HARD BLOCKER for production DDL/ACL/RPC/migration. O6 / WP-M5.7 OPEN / NOT IMPLEMENTED. O7 automated exact-candidate CI PASS; manual/device/deployed/privacy remains NOT RUN / UNVERIFIED.
- CF-M5-07 G0 OPEN; formal 13 family + two listing adjudications unresolved. Keep separate from 19 parser/family, seven public-label comparisons and M5-FA-023/Conflict001. F9.3-007/011 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- No production, database, credential, deployment, source-acquisition, mail/push-send, billing, PR lifecycle or M6 action.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- **Next:** continue only a bounded, already-approved residual that uses pinned evidence; do not repeat completed captures, fixture/holdout audits or prior custom/WordPress parity. Obtain exact owner/source prerequisites before broader O1/O2/O3, WP-M5.7, persistence or CF-M5-07 adjudication.
- Full report: `docs/project-control/session-reports/SESSION-2026-12-17-541-senior-M5-R7-O2-custom-asp-jsp-independent-raw-source-parity.md`.

---


---

## Session540 — exact-candidate O2 independent WordPress raw-source parity (17 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, with unchanged PR #32 base SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Starting head `ee8d3987150e1b0592510b4bd633ceebcdf0b5e7`; exact test candidate `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7`.
- Added 224 lines in one test-only file, `app/jobs/_tests/m5/test_wp_html.py`: independent test-side raw-HTML table/div extraction compares all 39 records over four already-pinned WordPress profiles (SCERTWB 8, WBTIDCL 4, Warehousing Corporation 26, CTC 1). No reader/profile/capture/fixture/canonical data changed.
- Exact pull_request Actions [49914247503](https://github.com/eduapexia-hub/apexia/actions/runs/49914247503): **COMPLETED / SUCCESS 6/6** on exact `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7`. M5 Python PASS **308/308** with the new independent raw-source parity test explicitly PASS; anonymous Data API, mail lifecycle, disposable PostgreSQL17, B2G-7.3 isolated adapters and web regression/build all PASS.
- O2 remains PARTIAL / OPEN: this compares 39 existing captured items to independently extracted raw HTML text; it is not a human-adjudicated classifier holdout, full 62-assignment population or live-source/currentness test. O1/O3 PARTIAL; O4 frozen P4 state/join scope only; O5 PARTIAL/BLOCKED; O6 OPEN/NOT IMPLEMENTED. Manual/device/deployed/privacy QA remains NOT RUN / UNVERIFIED.
- CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- **Next:** continue only the existing approved M5 residual queue using pinned/approved evidence; do not repeat completed audits or bypass owner/source prerequisites.

Full report: `docs/project-control/session-reports/SESSION-2026-12-17-540-senior-M5-O2-independent-wordpress-raw-source-parity.md`.

---

## Session539 — M5 O2 WordPress source-field regression (17 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, with unchanged PR #32 base SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Starting head `806900f9d028f9b26bfa0ad5bc1c7595d29511a9`; source/test commit `dc56035406227201e4eef6f051dcff9f25e2267e`.
- Added one offline source-bound test to `app/jobs/_tests/m5/test_wp_html.py`, checking all 39 items across four pinned WordPress HTML profiles (SCERTWB 8, WBTIDCL 4, Warehousing Corporation 26, Calcutta Tramways 1). No reader/profile/source/canonical data changed.
- Exact pull_request Actions [49911766397](https://github.com/eduapexia-hub/apexia/actions/runs/49911766397) at `dc56035406227201e4eef6f051dcff9f25e2267e`: **SUCCESS 6/6**. M5 Python PASS 307/307; anonymous Data API, mail lifecycle, disposable PostgreSQL17, B2G-7.3 and web regression/build all PASS.
- O2 remains PARTIAL / OPEN; this is parser/source-field consistency, not an independent ground-truth test or full 62-host coverage. O1/O3 PARTIAL; O4 frozen snapshot only; O5 PARTIAL/BLOCKED; O6 OPEN/NOT IMPLEMENTED; manual/device/deployed/privacy QA NOT RUN / UNVERIFIED.
- CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 HARD BLOCKER for production DDL/ACL/RPC/migration; B2G-8.3 OPEN; B2-F G-11 DEFERRED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- **Next:** continue only recorded M5 residuals with existing approved evidence. Do not repeat the prior source/holdout/fixture audits without a new evidence trigger.

---

## Session538 — exact M5 candidate and control update (17 December 2026)

PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session538 starting HEAD was `8a8ef8747f62fa69d95cd77d308b0d41dc881c1c`; exact test candidate is `214bdc8653a83ea7bbc5f0e0e0ab72cb54b95d80`. Actions [49909507698](https://github.com/eduapexia-hub/apexia/actions/runs/49909507698) completed SUCCESS on that exact pull_request event head, 6/6 jobs.

Only the two M5 custom ASP/JSP test modules changed (11 added lines each). New offline negative-control tests assert that unrelated markup remains UNRECOGNISED, not EMPTY, with no items, no complete pagination and no Stage 1 cards. No reader, fixture, capture, canonical assignment, workflow or runtime code changed. The start-to-candidate compare is 1 ahead / 0 behind with exactly those two test paths.

**O1 remains PARTIAL / OPEN:** these tests cover the UNRECOGNISED negative path only; they add no real source-backed EMPTY evidence and do not close the reader-family ITEMS/EMPTY denominator. O2/O3 partial; O4 frozen-state-only pass; O5 partial/blocked; O6 open/not implemented. O7 automated exact-candidate CI pass; manual/device/deployed/privacy closeout NOT RUN / UNVERIFIED. CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 hard blocker; B2G-8.3 OPEN; B2-F G-11 deferred. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

Full report: `session-reports/SESSION-2026-12-17-538-senior-M5-unrecognised-reader-negative-controls-and-exact-head-CI.md`.

---

## Session537 — exact PR-head CI and R10 continuity reconciliation (17 December 2026)

PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Verified starting PR head: `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63`. Pull-request Actions run [49906038175](https://github.com/eduapexia-hub/apexia/actions/runs/49906038175) completed SUCCESS on that exact event HEAD, with all six integrated jobs successful: web regression/build, disposable PostgreSQL 17 migration/concurrency contract, M5 Python readers/offline contracts, B2G-7.3 network-disabled synthetic adapters, read-only anonymous Data API probe, and mail lifecycle.

Compare `4b99b0d108deb4836885f88d9b038ca63e82b472` → `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63` is **1 commit ahead / 0 behind**, with 13 changed paths, all project-control/manual/session documentation; no application, reader, test, fixture, workflow, or runtime path changed. This confirms O7 automated current-PR-head evidence. It does not establish production database/schema approval, production deployment, API security acceptance, manual/device/deployed/privacy QA, or M5 acceptance. The current session reuses the exact evidence and performs documentation/control-only relay maintenance; no CI dispatch or application re-test is needed.

Current owner-approved M5 criterion dispositions are unchanged:
- O1 PARTIAL / OPEN; CF-M5-11 reader-state coverage incomplete.
- O2 PARTIAL / OPEN; source-bound assertions cover two partial captures only; pagination and broader denominator remain unresolved.
- O3 PARTIAL / OPEN; representative independently adjudicated ground truth and per-class accuracy remain absent.
- O4 PASS only for the frozen 145-row P4 state enumeration and 62/62 structural parseable-host join; not live freshness, reader coverage or resolution of 50 NOT_ASSESSED dispositions.
- O5 PARTIAL / BLOCKED; immutable persistence contract and authoritative production schema/migration/recovery evidence unresolved. F9.3-010 blocks production DDL/ACL/RPC/migration activity.
- O6 OPEN / NOT IMPLEMENTED; WP-M5.7 host scope and historical-record contract remain undecided.
- O7 AUTOMATED CURRENT-HEAD CI PASS (run 49906038175, exact HEAD `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63`); final manual/device/deployed/privacy closeout remains NOT RUN / UNVERIFIED.

CF-M5-07 G0 remains OPEN; historic 13 family + 2 listing identities are not recovered and must not be invented. F9.3-007 and F9.3-011 remain OPEN. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. Frozen P4 counts remain 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER; keep these states distinct. The 16 candidates are not approved browser-only sources. M5-FA-033 remains historical-archive-only; M5-FA-049 remains a non-recruitment document compendium.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** M5 acceptance and M6 start remain owner-only decisions. No production database/schema/migration/ACL/RPC/live-data, credentials/secrets, external source acquisition, deployment, billing/paid resource, email/push send, or PR lifecycle/merge action occurred in this session.

**Next bounded action:** continue only source-bound, already-approved offline M5 evidence work that does not depend on new source acquisition or unresolved owner scope. Keep WP-M5.7, CF-M5-07 row adjudication/canonical mutation and production persistence work blocked until their recorded prerequisites are met. Do not repeat completed Sessions 526/528/530/531/535/536 work absent a specific new trigger.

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

## Session534 — failed-job retry final result (17 December 2026)

Actions [49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349) attempt 2 completed FAILURE. Only the two container-dependent jobs failed, both before tests: PostgreSQL service pull `postgres:17` and B2G-7.3 Node image pull `node:22.23.5-bookworm-slim` returned **authentication required — incorrect username or password**. Attempt 1 had returned HTTP 429. Four jobs remained successful (anonymous Data API, web regression, M5 Python readers/offline contracts, mail lifecycle). Treat PG17 and B2G-7.3 suites as NOT RUN, not test failures.

Workflow inspection of `.github/workflows/b2g93-mail-lifecycle.yml` confirms these are direct public Docker Hub pulls (PG service lines 175–187; B2G-7.3 pull lines 200–221) without Docker login or repo-supplied credentials. Do not infer a bad repository secret; no credential was inspected/changed. No further retry was initiated. O7 remains infra-incomplete. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session534 final publication-head note — 17 December 2026

After the final-tip CI clarification was recorded, this documentation/control correction was published as commit `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6`, advancing PR #35 from `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a` to current HEAD `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6` by fast-forward. PR #35 remains OPEN / DRAFT / UNMERGED on the same PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`.

The correction commit is project-control/continuity documentation only; no application, reader, test, fixture or workflow source changed. The latest available integrated run remains [49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349), targeted at parent docs tip `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, and completed FAILURE 4/6: four jobs passed; PG17 and B2G-7.3 jobs failed before test start on Docker Hub HTTP 429. GitHub returned no newer pull_request workflow run associated with `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6` at final verification. The prior full 6/6 remains run `49890196999` on earlier parent docs head ae35134; do not call either prior run an exact test of `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6`.

Latest exact HEAD: `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6`. Latest observed automated state: run `49897895349` on parent docs tip `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, 4/6, with two infrastructure-blocked suites NOT RUN. O7 current final-tip closeout remains infrastructure-incomplete. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session534 final-tip addendum — latest CI truth (17 December 2026)

Current PR #35 head is `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, OPEN / DRAFT / UNMERGED, base PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Actions [49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349) completed FAILURE on this exact head: read-only Data API, web regression, M5 Python readers/offline contracts and mail lifecycle PASS (4/6). The PG17 contract job failed before tests because Docker Hub returned HTTP 429 pulling `postgres:17`; B2G-7.3 adapter job failed before tests because Docker Hub returned HTTP 429 pulling `node:22.23.5-bookworm-slim`. Both suites are NOT RUN on this head; these are infrastructure failures, not assertion failures.

Parent docs head `ae35134b490a7e2e80350632edbebac55e4855c9` had run 49890196999 SUCCESS 6/6 and app/test/workflow source paths are unchanged in the 23-commit / 16-path documentation-only descendant. Do not transfer the old 6/6 result as if run 498978 were green. O7 current-tip closeout remains infrastructure-incomplete pending clean rerun or explicit NOT RUN disposition. O1/O2/O3/O5/O6 remain as previously recorded; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Current project checkpoint — Senior Session534 (17 December 2026)

PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, with PR #32 base SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Current PR-head at Session534 bootstrap: `ae35134b490a7e2e80350632edbebac55e4855c9`. GitHub Actions [49890196999](https://github.com/eduapexia-hub/apexia/actions/runs/49890196999) is COMPLETED / SUCCESS at PR event head `ae35134b490a7e2e80350632edbebac55e4855c9`; all six integrated jobs passed. The PR merge ref checked out by the jobs was `a1eef10472d7fee2000a4a8f7c7a4af1da147c46`.

The compare from tested candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` to current PR head is 22 commits ahead / 0 behind / 16 changed paths, all project-control/continuity documentation; no application, reader, test, fixture, source-capture, workflow or runtime paths changed. The full PR diff against its base remains 49 files, including earlier code/test paths.

The read-only anonymous Data API job had both public Supabase Actions variables present (values masked), observed nine routes/projections HTTP 200 without retrieving relation rows, and a negative-control route HTTP 401. This confirms reachability, not a security pass. `M5-SUPABASE-CONFIG-483` is PARTIAL rather than wholly blocked: GitHub Actions configuration works; Cloudflare Pages and Supabase Edge Function secret configuration remain unverified. F9.3-007/011 stay OPEN; F9.3-010 stays the production DDL/ACL/RPC/migration HARD BLOCKER.

O4 remains PASS for frozen P4 state enumeration and 62-host structural join only. O1 PARTIAL; O2 PARTIAL; O3 PARTIAL; O5 PARTIAL/BLOCKED; O6 OPEN/NOT IMPLEMENTED; O7 current PR-head integrated CI PASS, final M5 closeout open. CF-M5-07 G0 and other blockers remain open; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. R10 53/53 joins remain traceability only.

**M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session534 report](session-reports/SESSION-2026-12-17-534-senior-M5-live-head-ci-and-configuration-reconciliation.md).

---

## Session533 — exact-candidate CI and O4 frozen-readiness verification (17 December 2026)

- PR #35 branch `senior/m5-r10-current-head-reconciliation-2026-12-15`; starting head `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`; PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #35 remains OPEN / DRAFT / UNMERGED.
- Session532 exact candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` passed Actions [49887746048](https://github.com/eduapexia-hub/apexia/actions/runs/49887746048): completed SUCCESS, all 6/6 jobs. The six successful jobs are web-regression, read-only anonymous Data API, mail lifecycle, disposable PostgreSQL 17 migration contract, M5 Python readers/offline contracts and B2G-7.3 network-disabled synthetic adapters.
- O2 remains PARTIAL / OPEN: 15 WBCSC and 68 WBMSC source-bound rows now assert exact source/listing URLs and null non-source fields; both captures remain PARTIAL / zero Stage 1 and do not close the 62-host/source-field denominator.
- O4 **PASS — FROZEN P4 READINESS SNAPSHOT ONLY**. P4 blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`: 145 unique hosts / 145 explicit states = 62 LIST-PARSEABLE + 46 NO-ANSWER-HERE + 21 LIST-NOT-FOUND + 16 NEEDS-BROWSER. Assignment overlay blob `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`: 62 unique hosts match all 62 parseable P4 hosts, zero unmatched. This is state enumeration only, not freshness, identity, reader, source eligibility or resolution of 50 NOT_ASSESSED dispositions.
- O1 PARTIAL / NOT PASSED; O2 PARTIAL / OPEN; O3 PARTIAL / accuracy OPEN; O4 snapshot-state PASS; O5 PARTIAL / production persistence blocked; O6 OPEN / NOT IMPLEMENTED; O7 current-candidate automated CI pass, final M5 closeout open.
- CF-M5-07 G0 OPEN (formal 13+2 dispute IDs absent); CF-M5-11/O1 PARTIAL; CF-M5-12/O3 PARTIAL; CF-M5-15/O5 and F9.3-010 blocked; F9.3-007/011 OPEN; O6/WP-M5.7 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- R10 matrix refreshed to revision 1.3; 53/53 first-pass joins remain traceability only. No new CI dispatch or application/test/fixture/workflow change in Session533. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Report: [Session533](session-reports/SESSION-2026-12-17-533-senior-M5-exact-ci-and-O4-state-coverage-reconciliation.md).

---

## Session532 — O2 source URL / verbatim-field assertions (17 December 2026)

- PR #35 start HEAD `d660b9058f1ee8aeac7028a167eabeeda2e422de`; branch `senior/m5-r10-current-head-reconciliation-2026-12-15`; PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`; OPEN / DRAFT / UNMERGED.
- Added source-bound assertions to WBCSC and WBMSC custom reader tests. For all 15 WBCSC extracted rows, asserts exact listing/source URL, no fabricated description or application-window dates, and a retained displayed-date source field. For all 68 WBMSC rows, the existing source-fixture title/serial/recruitment-number/display-date/attachment-href comparison now also asserts exact source/listing URL and null description/start/end fields.
- Reader code, raw captures, expected-value fixture, workflows and canonical assignments unchanged. CI result pending exact new SHA; no pass claimed here.
- O2 remains PARTIAL / OPEN; the two captured hosts do not close the 62-host denominator, other NOT_ASSESSED source rows or family identity. O1/CF-M5-11 remains PARTIAL / OPEN.
- CF-M5-07 G0 OPEN; O3 PARTIAL; O5/F9.3-010 blocked; O6 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- See [Session532 report](session-reports/SESSION-2026-12-17-532-senior-M5-O2-source-url-and-verbatim-field-assertions.md).

---

## Session531 — M5 CF-M5-11 fixture-family coverage reconciliation (17 December 2026)

- Starting PR #35 HEAD `2ff71372e7f3b83d45b8743081a0fe1c430ed887`; PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Corrected the stale CF-M5-11 statement that no WordPress/custom fixtures existed. Current evidence includes S3WaaS listings, four source-bound WordPress HTML fallback fixtures/profiles, two custom ASP/JSP source-capture readers/tests (both PARTIAL, zero Stage 1), one SHG custom-HTML historical-only capture, and no NIC capture/reader.
- P4-derived 62-row labels remain reconstructed (25 S3WaaS / 7 WordPress / 14 custom-ASP/JSP / 14 custom-HTML / 2 NIC); not family adjudication. WordPress has four verified HTML fallback profiles and three non-profile source dispositions.
- CF-M5-11 remains PARTIAL / OPEN. O1 remains PARTIAL / NOT PASSED because real source evidence does not yet satisfy all family/state requirements; EMPTY/UNRECOGNISED WordPress examples are synthetic, and custom HTML/NIC gaps remain.
- Documentation/control-only; no code, test, fixture, workflow, source acquisition, canonical mapping, production, DB, secret, deployment, billing or PR lifecycle change. No test/CI run.
- Session529 exact-code Actions 49879783744 remains SUCCESS 6/6 on `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`; reused without claiming new code validation.
- CF-M5-07 G0 OPEN; CF-M5-12/O3 PARTIAL; CF-M5-15/O5, F9.3-010, O6, B2G-8.3 and B2-F G-11 retain open/blocked/deferred states. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- See [Session531 report](session-reports/SESSION-2026-12-17-531-senior-M5-CF-M5-11-fixture-family-coverage-reconciliation.md).

---

## Session530 — M5 O3 / CF-M5-12 holdout scope review (17 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; session start HEAD `c877aeec3727c4c1e7924b64d46c3bddd1c8fca4`; PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Current classifier fixture has 139 source-bound titles across seven captured hosts. The current test verifies fixed-sample regression agreement; it does not prove independent accuracy. Nine WBMSC admit-card/call-letter rows were included in later rule work and are not an independent holdout.
- A bounded inventory of 114 committed route-HTML captures plus recorded candidate source dispositions found no defensible unused holdout: remaining material is duplicate/repeat captures, historical-only, blocked, out of recruitment scope, or too small for representative validation.
- O3 / R7 / CF-M5-12 remains PARTIAL / OPEN. No classifier, fixture, test or workflow changes; no CI run.
- CF-M5-07 G0 remains OPEN under Session527 delegation; no historical identities, old/proposed values or adjudications invented. Session522's placeholders remain non-adjudicative.
- Session529 Actions 49879783744 attempt 2 remains exact-code evidence: SUCCESS 6/6 at `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`; this session is documentation-only, not a fresh test.
- F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN/NOT SEALED; O6 OPEN/NOT IMPLEMENTED; B2-F G-11 DEFERRED/OPEN/NOT SEALED.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session530 report](session-reports/SESSION-2026-12-17-530-senior-M5-O3-existing-capture-holdout-scope-review.md).

---

## Session529 — exact-head integrated CI rerun closed; continuation handoff (17 December 2026)

- PR #35 is **OPEN / DRAFT / UNMERGED**. Branch: `senior/m5-r10-current-head-reconciliation-2026-12-15`. Session529 starting HEAD: `f8d34fe06e4420ae85a281b6ed3ff303f603a26c`. Base remains PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. No merge, close, retarget, rebase, force-push or stack operation.
- Session528 code commit: `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`. Docs-only Session528 follow-up commit: `f8d34fe06e4420ae85a281b6ed3ff303f603a26c`. No code changes after the tested code SHA.
- Actions run [49879783744](https://github.com/eduapexia-hub/apexia/actions/runs/49879783744), workflow `B2G-9.4 integrated M5 regression`, run attempt 2: **SUCCESS, 6/6 jobs**. The previously cancelled `web-regression` job was rerun as job `153714456272` and passed. Other latest-attempt jobs also passed: mail-lifecycle `153714458507`; clean PostgreSQL 17 migration contract `153714533832`; M5 Python readers/offline contracts `153714550718`; read-only anonymous Data API `153714553949`; B2G-7.3 network-disabled synthetic adapter `153714566046`. The run's tested `head_sha` is exactly code commit b1e1123. M5 reader job compiled and ran 304 tests, 0 failures/errors. This is exact-candidate automated evidence, not M5 acceptance.
- WBMSC implementation: `app/jobs/_watch/custom_wbmsc_reader.py`; tests: `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`. Reuses Session507's 68/68 five-field baseline. Capture SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`. Preserve all 68 rows and duplicate PDF href observations (rows 37/63); no PDF fetch. Displayed dates are not application dates. Pagination remains unproven; parser state PARTIAL; Stage 1 cards zero; M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING.
- CF-M5-07 remains OPEN: G0 formal 13 family + 2 listing identity is unresolved. Session526 archive inspection did not recover the modern source-bearing register. Session527 owner delegation authorises senior evidence reconstruction/proposals only; it does not create historical IDs or an exact owner-approved 15-row list. Session522 sidecar method approval is not row adjudication or canonical-application approval. Keep the 13+2 separate from Session517's 19 comparisons, Session518's seven label differences, M5-FA-002/-013 candidates, and M5-FA-023/Conflict001. No repeat of exhausted searches/archive review.
- Other open gates remain: R7 / CF-M5-12 PARTIAL/OPEN; F9.3-007 and F9.3-011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN/NOT SEALED; B2-F G-11 DEFERRED/OPEN/NOT SEALED. Preserve D-B2G-037 sole-owner-review policy.
- No production, canonical application data, assignment, schema, database, migration, secrets, deployment, billing, external-source acquisition, or PR lifecycle changes.
- **Milestone truth: M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- **Next action:** resume the evidence-backed CF-M5-07 replacement-proposal work under the Session527 delegation, using pinned evidence and reversible sidecar only. Establish proposal-local identity and provenance without pretending to recover historical IDs; record uncertainty and exact source support for every proposed row. Do not adjudicate or apply canonically until the applicable owner gates are explicitly met. If that work is blocked, select the next independent open M5 gate from the live acceptance/blocker registers; do not repeat completed WBMSC or archive investigations.
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-529-senior-M5-exact-head-CI-rerun-and-handoff.md`.

---

## Session528 — WBMSC offline reader proposal (17 December 2026)

- PR #35 OPEN / DRAFT / UNMERGED; branch `senior/m5-r10-current-head-reconciliation-2026-12-15`; start HEAD `b8bcae41700bda9542a7182392c201b4a4a580c3`; base PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Added pure offline WBMSC reader and source-bound tests. Reuses Session507's 68/68 five-field parity baseline; no re-audit.
- Capture SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`; preserve 68 source rows and duplicate PDF href at rows 37/63.
- Displayed date remains metadata; pagination unproven; state PARTIAL; zero Stage 1 cards. No PDF fetch or network acquisition.
- M5 Python readers and offline contracts job PASS at exact HEAD b1e1123b0dc7b398027d8ebe99f1a14052d45c80 in Actions run 49879783744; compile step PASS; 304 tests ran, 0 failures/errors. Integrated workflow run 49879783744 ended CANCELLED: five of six jobs completed SUCCESS; web-regression was cancelled during its production-build step. M5 Python readers job independently PASS (304 tests).
- M5-FA-051 SOURCE_CAPTURED_REVIEW_PENDING; R7/CF-M5-12 PARTIAL/OPEN; R2/CF-M5-07 OPEN; M5 NOT ACCEPTED; M6 CLOSED/NOT ELIGIBLE.
- No canonical assignments/overlays, production/database/schema/migration/secrets/deployment/billing or PR lifecycle changes.
- Next: assess the cancelled web-regression job and use an approved test trigger if a rerun is available; do not claim integrated workflow PASS.
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-528-senior-M5-R7-WBMSC-offline-reader-proposal.md`.

---

## Session527 — owner-delegated CF-M5-07 reconstruction boundary (17 December 2026)

- PR #35 re-fetched OPEN / DRAFT / UNMERGED; branch and PR head `b176b6a9fa675162b3e17af0e628bc52ba42053d`; base remains PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Owner explicitly delegated responsibility for investigating and preparing an evidence-backed CF-M5-07 replacement proposal to the senior developer because the original register/exact 13+2 list is not in the owner's possession. Decision D-M5-R2-CF-M5-07-OWNER-DELEGATED-RECONSTRUCTION-527 records the authority and limits.
- Delegation is not recovery of historical IDs or an exact owner-approved 15-row list. Do not infer 13 family rows from Session517's 19 comparisons, listing IDs from M5-FA-002/-013, or include M5-FA-023/Conflict001. No row adjudication/canonical application is authorised. G0 remains OPEN.
- Session526 archive result and Session522 nine source-hash pins are reused; no exhausted archive/issue/code/branch/source searches repeated. No re-audit trigger.
- Next bounded independent M5 task: prepare a pure offline WBMSC parser/test proposal from the pinned M5-FA-051 capture and existing fixture; preserve 68 rows and duplicate target, keep pagination unproven, and zero Stage 1 cards. No PDF fetch/source retry.
- No application/test/fixture/workflow/canonical-data/production/secret/deployment/billing changes; no CI or workflow dispatch; no PR lifecycle/stack operation.
- R2/B2/CF-M5-07 OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-527-senior-M5-owner-delegated-CF-M5-07-reconstruction-boundary.md`.

---

## Session526 — private Termux recovery archive inspection (16 December 2026)

- PR #35 is OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; starting HEAD `63bd670a9e61bdc28be7a1610e987dd6a392d85d`. Its base remains PR #32 exact HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #32 remains OPEN / DRAFT / UNMERGED.
- Canonical repository manual at session start: v3.6. Library mirror: v3.0, stale; repository copy governs. The repository manual is updated to v3.7 in this checkpoint.
- Library archive `/apexia-termux-recovery.tar.gz`: 340,708,326 bytes. Independently computed SHA-256 `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`, exact match to GitHub asset metadata.
- Archive inventory: 13,688 entries / 610,976,032 uncompressed regular-file bytes. Embedded Git repository and its refs/reflogs/unreachable commits inspected; nested B0/research ZIPs inspected by filename; 576 M5/project-control text files targeted for the missing issue list. Historical 214-authority source recovery is present; no formal modern CF-M5-07 crosswalk/adjudication register or exact 13+2 issue list was found.
- G0 remains OPEN / NOT SATISFIED. Session522 decision approves the reversible sidecar method and non-adjudicative intake only. The 15 placeholders are not formal IDs; no row-level values or proposed adjudications are authorised. Keep the 19 parser/family rows, seven public-label rows, M5-FA-002/-013 listing candidates and M5-FA-023/Conflict001 separate.
- Compare from tested app/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` to starting HEAD: 70 commits ahead / 0 behind / 38 paths, all documentation/control. No new CI/test result.
- No full archive extraction, public release/share, source acquisition, canonical/app/production/DB/schema/migration/secret/deployment/billing change, workflow dispatch or PR lifecycle/stack operation.
- **Next:** original source-bearing register/Git bundle with provenance, or a separately recorded exact owner-approved list of 15 stable formal row IDs (13 family, two listing). General approval/method approval is not sufficient. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Report: `docs/project-control/session-reports/SESSION-2026-12-16-526-senior-M5-R2-CF-M5-07-Termux-recovery-archive-inspection.md`.

---

## Session525 — supplementary GitHub/Supabase recovery-source sweep (16 December 2026)

- Re-fetched PR #35 at `c2a089b5fe62ce2e0863bceb32b833419a480fea`; it remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 at `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Canonical repository manual is v3.6; the Library mirror found is v3.0 and is stale. Repository copy remains authoritative.
- Supabase read-only inspection found no formal crosswalk/adjudication/dispute table or matching identity column in the scanned application schemas. Storage filename search for crosswalk/adjudication/register/M5/backup/archive terms returned no match.
- GitHub Actions artifact inventory: 84 retained artifacts; none is the source-bearing CF-M5-07 register.
- **New recovery candidate:** draft/unpublished release `B2G-4.1 Recovery Archive`, tag `recovery-archive-2026-12-04`, asset `apexia-termux-recovery.tar.gz` (340,708,326 bytes; GitHub digest SHA-256 `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`). Metadata only was accessible; archive bytes/listing remain unread. Do not publish this potentially sensitive archive.
- G0 remains OPEN. No IDs were inferred, no source populations were substituted, and no canonical data changed.
- **Next:** obtain a private owner-authorised path to inspect the draft asset's file inventory only. If it does not contain the register, an exact owner-approved replacement 15-row scope remains required. See Session525 report.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session524 — current state (16 December 2026)

- Starting PR #35 HEAD: `55d7d6e3ebfcdd80a6773eb95b9a7881d1aa1434`. Session524 performed a bounded offline recovery sweep for the original CF-M5-07 formal dispute identities.
- Exact GitHub issue searches for CF-M5-07, M5-FA-002, M5-FA-013, M5-FA-023, Conflict001 and family/listing dispute returned zero matching issues. Repository code search for CF-M5-07 and family/listing issue identity returned no matching results. Branch search for crosswalk returned none; commit search yielded no source-bearing adjudication list.
- Recursive PR #35 tree contains the known plan, intake, B0 audit, B1 candidate crosswalk, P4 evidence, reconstructed 62-row M5 assignments and Sessions516–521 reports. No original formal adjudication register/crosswalk is tracked. Library search surfaced historical progress/control summaries, not the source-bearing original artifact or an exact approved row list.
- G0 remains OPEN / NOT SATISFIED. 13 family + two listing identities are still missing. The 19 parser/family differences, seven public-label differences, M5-FA-002/-013 listing candidates and M5-FA-023/Conflict001 remain separate; none is substituted into the formal 15.
- No source acquisition, code/test/fixture/workflow/canonical-data/assignment/reader/DB/schema/migration/production/secret/deployment/billing or PR-stack operation. No CI dispatched.
- **Smallest unblocking owner input:** original source-bearing crosswalk/register or sanitised Git object bundle with provenance; alternatively an explicit exact 15-row owner-approved list containing 13 stable family dispute IDs and two stable listing dispute IDs. Method approval/count-only/general approval does not identify rows.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See Session524 report.

---

## Session523 — current state (16 December 2026)

- PR #35 session start HEAD was `c6977dcefc1689912d331c935ee6599a1c6f9ca6`: OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, base PR #32 HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #32 remains OPEN / DRAFT / UNMERGED. PR #36 and #37 remain OPEN / DRAFT / UNMERGED.
- Session523 independently validated the Session522 intake: 15 unique proposal-local slots (13 family, two listing), all formal IDs / old values / proposed values null, every row held. All nine pinned source blobs matched the current PR #35 tree (9/9).
- G0 remains OPEN. Exact 13 family and two formal listing issue IDs remain unrecovered; M5-FA-002/-013 are candidates only. The 19 parser/family and seven public-label sets remain separate; M5-FA-023 / Conflict001 remains separate. G1 hash pins remain verified; G2/G3 evidence and owner disposition not started; G4/G5 formal sidecar work and G6 canonical application not started / not authorised.
- PR #35 is 66 commits ahead / 0 behind tested app/workflow SHA `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`, with documentation/control-only paths; no new CI or application test is claimed.
- PR #36 recorded base `f5a6f6798116539b9b554a17dbf44d255c71cc95` is 25 commits behind current PR #35. PR #36 head is diverged: 8 commits ahead / 25 behind current PR #35. Actions 49771917375 SUCCESS. No rebase/retarget performed.
- PR #37 remains sibling on PR #32, 24 commits ahead / 0 behind; Actions 49773939068 SUCCESS; preview bot success is not production verification. No PR operation performed.
- Library manual mirror is v3.0; repository manual v3.6 is canonical. No Library mirror mutation.
- No code/test/workflow/fixture/canonical-data/source-capture/database/schema/migration/production/secret/deployment/billing changes; no CI dispatched. R2/B2/CF-M5-07 OPEN; F9.3-007/011 OPEN; F9.3-010 production DDL hard blocker; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Session523 final publication HEAD: `4c63e1f5461c95aebd182bbfdd73dcf63b55641f` (one docs/control commit ahead of the recorded start; 0 behind). PR #35 base PR #32 SHA remains unchanged. Report and control files were fetched back at that final head.
- Next: recover the formal source-bearing IDs or separately record an exact owner-approved formal 15-row replacement scope. Do not infer from unrelated comparison populations.

---

## Session522 — current state (16 December 2026)

- PR #35 was re-fetched before writing: OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, exact base PR #32 HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db`; Session522 starting HEAD `f8a47544fb49f5b6229e6384f7e42a6cd7db7c30`. The primary owner-decision / plan / intake / report commit is `2f99c9e79c3c2f3567f9cb033bfa9b8a1b19c8a8`. PR #32 remains OPEN / DRAFT / UNMERGED. PR #36 and #37 remain OPEN / DRAFT / UNMERGED; their stack/sibling relationships were not modified.
- Owner decision `D-M5-R2-CF-M5-07-SIDECAR-METHOD-522` adopts the Session521 reversible sidecar method for continued preparation. This is method/intake preparation approval only, not row adjudication or canonical application authority.
- Created `docs/project-control/evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_INTAKE_SHELL_SESSION522.json` with exactly 15 unique proposal-local staging keys: 13 family slots and two listing slots. No formal issue IDs or assignment IDs are asserted. All historical/current/P4/assignment/adjudication values remain null; no proposed value is populated.
- Nine Session521 source-manifest blob hashes were re-fetched from the live branch and matched 9/9: historical 214 authorities, historical P4 parse, P4 readiness, current 268 authorities, reconstructed 62 assignments, reader/evidence overlay, M5 decisions, B0 recovery audit and Session520 report. This is a provenance/hash freeze, not row adjudication.
- G0 remains OPEN: the exact 13 formal family IDs and two formal listing issue IDs were not recovered. FAM-01…13 and LIST-01…02 are proposal-local placeholders only. M5-FA-002/-013 remain candidate assignment references, not proven formal listing issues. The Session517 19-row parser/family comparison and Session518 seven public-label comparison remain separate. M5-FA-023 / Conflict001 remains separate.
- G1 source hash check: 9/9 exact matches. G2 row evidence, G3 row decision, G4 formal sidecar generation and G6 canonical application remain NOT STARTED / NOT AUTHORISED. Intake-shell structural check passed: 15 unique placeholders, correct 13/2 split, zero non-null formal IDs and zero old/proposed values.
- No tests/build/CI were run or dispatched. The existing Actions 49611328100 (6/6) and 49611328116 (PASS) apply only to tested app/workflow SHA `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.
- No canonical/source/assignment/reader/app/test/fixture/workflow/database/schema/migration/production/secret/deployment/billing/external-acquisition change. No PR lifecycle or stack operation.
- R2 / B2 / CF-M5-07 remain OPEN; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Next: recover the exact formal row IDs with provenance, or record a separately approved exact formal row list. Do not infer IDs or populate proposed values before that gate.

---

## Session521 — current state (16 December 2026)

- PR #35 task-start branch/ref/head verified at 34d51ded6c30281a1ad16ab116f8235c16ccf9b1 on senior/m5-r10-current-head-reconciliation-2026-12-15; PR #35 remains OPEN / DRAFT / UNMERGED on exact PR #32 base 0dcd939d3db6d1c286cfcd75b111690963c330db. PR #32, #36 and #37 remain OPEN / DRAFT / UNMERGED. PR #36's base ref/snapshot is preserved without retargeting; PR #37 remains a sibling on PR #32.
- Session521 prepared a separately labelled reversible plan at docs/project-control/evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_PLAN_SESSION521.md and report at docs/project-control/session-reports/SESSION-2026-12-16-521-senior-M5-R2-CF-M5-07-replacement-crosswalk-plan.md. Owner authorisation covered preparation only. The plan is DRAFT / OWNER REVIEW REQUIRED and is not approved for adjudication, canonical use, external acquisition or production change.
- Re-fetched source blob SHAs: historical 214 authorities 91f5f60ccd178c09152a90f330538e9d2006ce29; historical P4 parse 9ac89ce78bbecbc86c27119bf9a2319eb2f67e7; P4 readiness 779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f; current 268 authorities 49b08381ec2af26409c3714860d9a094c4295b2d; reconstructed 62 assignments 2aaeb9702e14429ed59f6ecdbd9350867e99b9f7; reader/evidence overlay a0113ddaa52de15caf28c667dbf02627b753634c.
- Historical source recovery is present with qualifications. Original P4-to-M5 family/route crosswalk and original adjudication register remain missing. Exact 13 family issue IDs were not identified; no mapping to the Session517 19-row parser-difference set was guessed.
- P4 source retains full original listing strings for M5-FA-002 and M5-FA-013 while the reconstructed CSV holds 90-character prefixes and blank effective listing URLs. These are candidate references only; they do not conclusively identify the formal two listing issue IDs or prove valid routes. M5-FA-002 remains robots-blocked/fail-closed; M5-FA-013 remains not assessed.
- Session517's 19 historical-parser/current implementation-family comparisons and Session518's seven public-label comparisons remain separate. M5-FA-023 / Conflict001 remains separately unresolved. Session506's finite five-URL attempt remains exhausted.
- No test/build/CI was run. Last tested application/workflow SHA remains ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7; Actions 49611328100 (6/6) and 49611328116 (PASS) are bound only to that exact SHA.
- No canonical, source, reader, app, test, fixture, workflow, DB, schema, migration, production, secret, deployment, external acquisition or PR relationship changed. Only documentation was added to the existing PR #35 branch.
- R2 / B2 / CF-M5-07 remain OPEN; F9.3-007/011 OPEN; F9.3-010 remains the production-change HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- **Next:** owner review the proposed method; identify/approve exact formal issue IDs and scope; then build a separate sidecar only after that gate. Do not edit canonical mappings or production from this plan.

---

## Session520 — current state (16 December 2026)

- Starting PR #35 branch/ref/head was freshly verified at `b97fa6cff2df3ed96623a951fff6cd3810233337`; branch `senior/m5-r10-current-head-reconciliation-2026-12-15`. PR #35 remains OPEN / DRAFT / UNMERGED, with PR #32 exact base `0dcd939d3db6d1c286cfcd75b111690963c330db`; PR #32 remains OPEN / DRAFT / UNMERGED.
- PR #36 remains OPEN / DRAFT / UNMERGED with head `af16511daa5ffd93e8bcb157da2534de5d43a67f`; it still references PR #35's branch as base but its recorded base SHA is `f5a6f6798116539b9b554a17f44d255c71cc95`, behind the current PR #35 head. PR #37 remains OPEN / DRAFT / UNMERGED with head `6b545a3f3aa69c551a7a369b84869368a11cc422` and remains a sibling on PR #32. No PR stack operation occurred.
- Session520 performed offline structural joins only: all 62 reconstructed M5 assignment host keys syntactically match the historical authority and P4 parse records; P4 `family` matches assignment `family_p4` 62/62. No real-world identity, operational reader-family or source-route adjudication is inferred.
- Historical `parser`, P4 `family_p4` and current `family` remain distinct semantics. Session517's 19 comparison rows remain classified; Session518's seven public-label comparisons remain classified. Neither set resolves CF-M5-07.
- Two literal historical/current P4 listing URL differences remain at M5-FA-002 and M5-FA-013; the current reconstructed raw field contains only a 90-character prefix and effective listing URL remains blank. These do not close or fully identify the formal two listing adjudications.
- The historical 214-authority recovery is present with qualifications, but the original P4-to-M5 identity/family/route crosswalk and provenance-verifiable adjudication register were not found in the repo or accessible Library. The 62-row overlay is reconstructed. No explicit approval for a separately labelled replacement was found; no replacement or canonical change was created.
- M5-FA-023 / Conflict001 remains separately unresolved. Session506's exact five-URL acquisition attempt remains exhausted and was not repeated.
- Last tested code candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`, with Actions 49611328100 SUCCESS 6/6 and standalone 49611328116 SUCCESS at that exact SHA only. Compare to start: 49 commits ahead / 0 behind / 30 paths, all documentation/project-control. Session520 runs no tests/build/CI.
- R2 / B2 / CF-M5-07 OPEN; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- **Next:** recover the original crosswalk with verifiable provenance, or obtain a separate explicit owner decision for a reversible, separately labelled replacement-crosswalk plan. Only after that prerequisite, adjudicate the precise 13 family / two listing rows. Reuse Session516–518; do not restart those completed comparisons or Session506.

---

## Session518 — current state (16 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; Session518 task start was `167206b16831c0dcad6f694c9f0a8beb6d7777db`; subsequent Session518 control-sync commits are documentation-only. Its base remains exactly PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PRs #32, #35, #36 and #37 remain open/draft/unmerged. PR #36 remains untouched but its base ref points to PR #35's branch at recorded base SHA `f5a6f6798116539b9b554a17f44d255c71cc95`; the exact ahead/behind distance is snapshot-sensitive and must be re-fetched from live refs before any stack operation. Observed intervening commits are documentation/project-control only. Do not rebase/retarget PR #36 absent explicit owner decision.
- Session518 classified all seven historical/current public-label field differences using repository evidence only. The historical generator derived `publicLabel` from lifecycle status (legacy → “Retired domain”; merger-pending → “Successor named in notice”); the current model separates `public_label` (“Corpus designation”) from `status`. Current counts: 268/268 `public_label=Official`; statuses 227 active, 34 declared, 6 legacy and 1 merger-pending. The seven affected lifecycle states are preserved. This is a structural explanation only; no explicit owner/architecture decision authorising the semantic migration was found, so no canonical label/status change is approved.
- The seven rows are named in the Session518 report. One explicit evidence hold remains: `wbbeprimary-org` is not confirmed by a first-party WBBPE source, and Session129 says its current “Official” designation is unsupported. Do not infer it was an official retired domain, claim fraud, delete it, or change canonical metadata without a dated reversible proposal and owner decision.
- PSC and the two named WBBPE predecessor domains have first-party migration evidence; the old WB Central School Service Commission host has cycle-specific official notice evidence; the Howrah old-host and Madrasah merger statements retain corpus/source-quality qualifications. No label, status, authority, host, role, alias, reader family or canonical data changed.
- Session517's 19 historical parser/current implementation-family rows remain classified; P4-to-implementation mapping remains 62/62. M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN; Conflict001 / B2 / CF-M5-07 remains OPEN. Protected 27-post decision unchanged.
- Exact tested application/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; Actions 49611328100 SUCCESS 6/6 and standalone 49611328116 SUCCESS are bound only to that SHA. Compare from tested candidate to Session518 starting HEAD: 44 commits ahead / 0 behind / 30 changed paths, all documentation/project-control. Session518 adds documentation/control only; no tests, build or CI run.
- O1–O7 remain owner-approved exit tests, not passes. R2/B2/CF-M5-07 OPEN; R7/B6 partial/open; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- **Next:** continue the remaining R2/B2/CF-M5-07 identity, alias and route issues. Keep `wbbeprimary-org` as an evidence hold; do not edit canonical labels or acquire sources without a dated, exact, approved basis.


---

## Session516 — current state (16 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; starting head verified as `f5a6f6798116539b9b554a17dbf44d255c71cc95`. Its base is exactly PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`; PR #32 remains OPEN / DRAFT / UNMERGED. PR #36 and #37 were not modified; preserve their stacked/sibling relationships.
- Tested application/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; Actions 49611328100 SUCCESS 6/6 and standalone probe 49611328116 SUCCESS are bound only to that exact SHA. Compare to Session516 starting head: 41 commits ahead / 0 behind / 26 changed paths, all project-control/documentation; no new CI or tests.
- Offline source meta-check joins the historical 214-row and current 268-row authority catalogues: 214/214 historical slugs retained; 54 current-only slugs; 0 host/name/role changes across the common set; 7 public-label differences retained. Current catalogue: 50 records without direct host values, 218 distinct non-empty hosts.
- P4 readiness remains 145 = 62 LIST-PARSEABLE + 46 NO-ANSWER-HERE + 21 LIST-NOT-FOUND + 16 NEEDS-BROWSER. The 62 assignment rows exactly match the 62 parseable P4 hosts and current authority host/name/slug values. P4 family ↔ implementation family mapping matches 62/62 after the documented taxonomy map.
- The 19 legacy-parser/current-implementation-family differences remain unresolved as semantic decisions: 4 verified HTML profiles (assignment reconciliation open), 3 capture-backed exclusions/review-pending, 1 robots-blocked, 11 P4-only / NOT_ASSESSED. Seven public-label differences remain separate.
- M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. Conflict001 / B2 / CF-M5-07 OPEN. No canonical data changed; no external captures or retries.
- O1–O7 remain owner-approved exit tests with existing individual evidence states; no pass inferred. R2/B2/CF-M5-07 OPEN; R7 and B6 remain partial/open; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER. B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- **Next:** continue the existing-capture-only row-level reconciliation of the 19 legacy parser differences. Keep the 11 P4-only rows NOT_ASSESSED; no new source fetch without a new exact, policy-compliant finite approval. Do not change M5-FA-023 or canonical data before a dated reversible adjudication.

---

## Session505 — current state (16 December 2026)

- Live PR #35 is OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; PR #32 is OPEN / DRAFT / UNMERGED. PR #35 base is exactly PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR metadata and branch ref agreed at starting HEAD `f819884941c949441c7916afbfcaea57a5cbfeb8`.
- R10 tested application/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; integrated Actions 49611328100 SUCCESS 6/6 and standalone probe 49611328116 SUCCESS. Compare from that candidate to Session505 starting HEAD is 37 commits ahead / 0 behind / 25 documentation/control paths. No new CI was run.
- Owner decision D-M5-R10-OWNER-CRITERIA-502 adopts O1–O7 exactly as written. CF-M5-13 is closed as the criteria-selection dependency only. O1/O2 PARTIAL; O3 representative accuracy OPEN; O4 bounded state-label meta-check; O5 PARTIAL / real DB persistence and recovery blocked; O6 OPEN / NOT IMPLEMENTED; O7 automated candidate CI evidence only. No criterion is passed by adoption.
- Current official-source review again confirms the statutory rename and DHE listing of Murshidabad Maharaja Krishnanath University at `msduniv.ac.in`; WBSCHE still lists Murshidabad University at `murshidabaduniversity.ac.in` and MAKAUT separately at `makautwb.ac.in`. Results Notice is results/review/marksheet content; General Notice is mixed and recruitment-bearing, but not validated as a reader.
- Fresh robots.txt-only preflight failed DNS before HTTP (curl exit 6) for both Murshidabad hosts. No raw response/status/headers/redirect/policy/hash exists. Domain alias/redirect/transfer relationship remains unproven.
- M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. Conflict001 / B2 / CF-M5-07 OPEN. Preserve distinct 214 / 268 / 145 / 62 populations; among 62, 50 source dispositions NOT_ASSESSED and 58 profiles UNRESOLVED.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **Next:** obtain policy-compliant raw captures in an approved network-enabled environment and first-party evidence of the two Murshidabad domains' relationship; then prepare reversible M5-FA-023 adjudication. No canonical change before recorded decision/reversal path.

---

## Session 504 continuation — B2 / CF-M5-07 current route corroboration and raw-capture boundary (16 December 2026)

- Rechecked the exact P4 Results Notice and separate General Notice through current rendered retrieval. Results Notice contains exam results/review/marksheet items; General Notice is mixed-purpose and includes Guest Teacher selection/interview notices. Its 15-Dec-2026 Registrar-linked PDF is a selection notification, not an open-vacancy proof.
- A 04-Sep-2024 Registrar notice hosted on msduniv.ac.in already identifies that domain as Murshidabad University's website. The statutory rename and current DHE directory are established; WBSCHE still lists the older Murshidabad domain. The technical redirect/alias/domain-transfer relationship remains unproven.
- Raw robots.txt preflight for both domains failed before HTTP at DNS resolution (curl exit 6). No status, headers, redirect chain, raw body, robots policy or SHA-256 was captured. This is an environment limitation, not a host-availability finding.
- M5-FA-023 remains unchanged: NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. Conflict001, B2 and CF-M5-07 remain OPEN. No canonical data/profile/application change.
- Reused 214 / 268 / 145 / 62 populations and exact application validation; this was a documentation/evidence session with no new CI run. Among 62 assignments, 50 source dispositions remain NOT_ASSESSED and 58 profiles UNRESOLVED.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. F9.3-007/011 OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration hard blocker; B2G-8.3 OPEN; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **Next:** obtain policy-compliant original HTTP captures for both routes in a network-enabled approved environment and formal domain relationship evidence; then make a dated reversible M5-FA-023 adjudication. Do not change canonical rows before the decision and reversal path exist.
---

## Session 503 continuation — B2 / CF-M5-07 direct route and legal-identity evidence (16 December 2026)

- West Bengal Act VI of 2026, published 01 April 2026, renamed Murshidabad University to Murshidabad Maharaja Krishnanath University with immediate commencement. The Department of Higher Education currently lists that institution with https://msduniv.ac.in/; WBSCHE still lists “Murshidabad University” with https://www.murshidabaduniversity.ac.in/. Legal identity is strengthened; the two-domain relationship remains unresolved.
- Direct rendered-page source review now confirms the exact P4 https://msduniv.ac.in/Results-notice.aspx is a Results Notice route with examination results/review/marksheet entries, not a recruitment-listing feed. Separate https://msduniv.ac.in/General-notice.aspx is a mixed notice stream containing Guest Teacher selection and interview notices; it is a candidate route for separate reader assessment.
- Evidence class is SOURCE REVIEWED, not raw-byte capture or reader verification: no HTTP status/headers, raw HTML bytes, SHA-256, redirect-chain proof or pagination interaction was captured. The local raw retrieval attempt failed DNS resolution.
- M5-FA-023 remains unchanged: the existing MAKAUT-named host association is unsupported by the reviewed first-party evidence, but no canonical authority JSON, assignment CSV, source-family or profile edit is made before a reversible adjudication. Conflict001 and B2 / CF-M5-07 remain OPEN.
- Preserve distinct 214 historic authority, 268 current authority, 145 P4 host and 62 assignment populations; among the 62, 50 source dispositions remain NOT_ASSESSED and 58 profiles UNRESOLVED.
- **Next:** obtain policy-compliant raw captures for both notice routes with timestamps, status/redirect evidence and SHA-256; establish the formal relationship between the two Murshidabad domains; then prepare the reversible M5-FA-023 mapping decision and continue the remaining B2 conflicts. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session 502 continuation — B2 / CF-M5-07 identity evidence delta (16 December 2026)

- Official-source recheck of B2 Conflict001 establishes a high-confidence identity mismatch: `msduniv.ac.in` is associated with Murshidabad University / Murshidabad Maharaja Krishnath University, while MAKAUT's separate official source/career page is `makautwb.ac.in`. WBSCHE presently links Murshidabad University to `murshidabaduniversity.ac.in`; its relation to `msduniv.ac.in` still needs formal alias/domain-history proof.
- Exact P4 `Results-notice.aspx` has not been captured or classified. M5-FA-023 canonical row remains unchanged; no authority/assignment/profile/app data changed. Conflict001 OPEN; B2 and CF-M5-07 remain OPEN.
- Preserve denominators: 214 historical authorities, 268 current authorities, 145 P4 readiness hosts and 62 parseable assignments. Among 62, 50 are NOT_ASSESSED and 58 profiles remain UNRESOLVED; these counts are not substitutes for one another.
- Next: prove domain relationship, capture exact P4 route, prepare reversible identity adjudication and continue remaining host-family reconciliation. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

# Authoritative current state — Session 502 (16 December 2026)

## Session 502 — O1–O7 owner decision recorded; R10 evidence refreshed

- **Owner decision:** D-M5-R10-OWNER-CRITERIA-502 records the owner's confirmation to adopt O1–O7 exactly as written, without amendments. CF-M5-13's criteria-selection dependency is CLOSED. The seven tests are adopted exit criteria; this is not a pass or M5 acceptance.
- **Live stack at session start:** PR #35 OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #32 remains OPEN / DRAFT / UNMERGED. Starting PR #35 HEAD: `896175b723e61fa4153e7c1d80ac582f59071b7b`.
- **Current tested application/workflow candidate:** `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS 6/6 (web regression, clean synthetic PostgreSQL 17 migration contract, row-free anonymous Data API probe, B2G-7.3 synthetic adapter suite, M5 Python readers/offline contracts, mail lifecycle). Standalone probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS.
- **Candidate lineage:** GitHub compare from `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` to Session502 starting HEAD `896175b723e61fa4153e7c1d80ac582f59071b7b` reports 25 commits and documentation-only paths. This session changes documentation/control records only; application code, tests, workflows, fixtures, schema and runtime remain unchanged. No new Actions run is claimed.
- **Adopted O1–O7 evidence:** O1 PARTIAL; O2 PARTIAL; O3 implementation/automated contract evidence present but representative accuracy OPEN; O4 bounded source meta-check only; O5 PARTIAL with real database/persistence contract still blocked; O6 OPEN / NOT IMPLEMENTED; O7 automated current-candidate 6/6 PASS, while final M5 QA closeout and all unavailable manual/device/deployed/privacy checks remain open or NOT RUN / UNVERIFIED.
- **Cross-package state:** R10 matrix revision 0.7 continues to preserve 53 first-pass traceability joins (A–P 16/16; R0–R9 10/10; B0–B8 9/9; B2G parent rows 5/5; G-01…G-13 13/13). These are traceability joins, not criteria passes. R1–R8 and remaining G/B2G gates keep their previous qualified statuses.
- **Independent blockers unchanged:** F9.3-007 remains OPEN for hostile-path/API security; F9.3-010 remains OPEN / HARD BLOCKER for production DDL/SQL/migration/ACL/RPC; F9.3-011 remains OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **Milestone truth:** M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE. The owner remains the sole reviewer under D-B2G-037.
- **Next action:** continue B2 / CF-M5-07 host-to-family identity and denominator reconciliation, since it is a prerequisite to claiming O1 reader-family coverage and affects the 62-host / 145-host crosswalk. Preserve 214 historical authorities, 268 current authorities, 145 P4 hosts and 62 parseable assignments as distinct populations.



## Session 506 — owner-approved five-URL read-only acquisition attempt (16 December 2026)

- Owner explicitly approved one free, read-only attempt limited to the two exact robots.txt URLs, `msduniv.ac.in/Results-notice.aspx`, `msduniv.ac.in/General-notice.aspx` and `murshidabaduniversity.ac.in/`.
- One raw HTTP attempt per URL failed before HTTP with DNS resolution error `[Errno -3] Temporary failure in name resolution`. No status, headers, redirect chain, raw bytes or SHA-256. No retry or bypass.
- Rendered retrieval was successful only for Results Notice (results/review/marksheet content) and General Notice (mixed notices including Guest Teacher recruitment-related content). Both robots.txt URLs and the legacy-domain root were inaccessible via rendered retrieval. SOURCE REVIEWED only; raw capture remains BLOCKED.
- M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN; no canonical data changed. Domain relationship remains unproven. Conflict001 / B2 / CF-M5-07 OPEN.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-16-506-senior-M5-FA-023-five-URL-read-only-acquisition-attempt.md`. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- **Next:** use a network-enabled approved environment for the same exact raw captures and formal first-party domain relationship evidence; then prepare reversible adjudication. No retry/bypass here.


## Latest continuation checkpoint — Senior Session 507 (16 December 2026)

- Work ID: `M5-R7-WBMSC-CAPTURE-FIXTURE-PARITY-507`. Evidence / work-register commit: `1979d4bc4923e09277a589fb304ae6d8f6b44470`; parent/start HEAD: `38297e14871da536b706da467d2ada26e3da5c97`. Branch `senior/m5-r10-current-head-reconciliation-2026-12-15`.
- PR #35 remains OPEN / DRAFT / UNMERGED on PR #32's exact base branch. PR #32 remains OPEN / DRAFT / UNMERGED. No merge, retarget, rebase, close or ready transition.
- Offline WBMSC review compared the saved 68-row listing capture to the 68 WBMSC fixture rows: exact 68/68 parity for serial/title/recruitment reference/displayed date/PDF href; zero mismatches. There are 67 distinct PDF hrefs because rows 37 and 63 share one target. Captured visible date range corrected in a dated report to 30-Jul-2014–13-Mar-2026; the earlier JSON disposition is preserved unchanged.
- WBMSC `M5-FA-051` remains `SOURCE_CAPTURED_REVIEW_PENDING`; profile NULL / NOT_ASSESSED; pagination terminality unproven despite no pager markup; 68 attachments unfetched; zero Stage 1 cards. No source capture, assignment, overlay, canonical data, reader or application code changed.
- Existing M5 Python Actions job 152530557715 in run 49541201476 passed 294 tests at `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`. The whole integrated run failed at the separate read-only anonymous Data API job. Session507 dispatched no CI. Candidate/code lineage checks show no M5 source/test/fixture changes in subsequent docs/workflow/SQL descendants; do not claim a new CI run.
- R7 / CF-M5-12 remains PARTIAL / OPEN; B2 / CF-M5-07 remains OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; F9.3-007/010/011 remain open with F9.3-010 the production DDL/ACL/RPC/migration hard blocker.
- Report: `docs/project-control/session-reports/SESSION-2026-12-16-507-senior-M5-R7-WBMSC-capture-fixture-parity-review.md`.
- **Next bounded action:** prepare a pure offline WBMSC parser/test proposal against the pinned capture. It must preserve all 68 source rows and duplicate attachment target as separate row observations, keep pagination completeness unproven and emit zero Stage 1 cards unless positive terminal-page evidence and the other publication gates are later met. No new source request or attachment fetch without exact owner approval.


---

## Session535 — current state (17 December 2026)

- PR #35 branch and metadata verified at starting HEAD `4648e2040b288ec0a00a45a856a0dfeed16d017f`; OPEN / DRAFT / UNMERGED; base remains PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Exact PR event Actions run `49899650614` on HEAD `4648e204...`: 4/6 passed (anonymous Data API, M5 Python readers, web regression, mail lifecycle). PostgreSQL 17 and B2G-7.3 jobs failed during public image pulls before tests; both suites NOT RUN. No assertion failure.
- Compare from exact 6/6 source/test/workflow candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` to starting HEAD is 27 commits ahead / 0 behind / 17 paths; all paths are project-control/session docs. The 6/6 result is bound only to `750d6a4`; current HEAD has the separate 4/6 result.
- O6/WP-M5.7 evidence packet prepared from pinned P4/capture data only. Frozen P4 population: 145 total = 62 parseable, 46 no-answer, 21 not-found, 16 needs-browser. The 16 browser candidates remain a scope decision, not live-verified browser-only sources. SHG M5-FA-033 is a server-fetchable historical archive, not a browser-only source; WBLLROA M5-FA-049 is a document archive, not recruitment feed. No archive reader exists in inspected code/test paths; O6 remains OPEN / NOT IMPLEMENTED.
- ECR Public registry alternative assessed and not applied: anonymous shared-IP transfer limits can themselves cause 429 failures on hosted runners; no owner-controlled authenticated path exists. No workflow change, credential, paid service or retry.
- O1/O2/O3/O5 remain PARTIAL/OPEN/BLOCKED; O4 pass remains snapshot-only; O7 4/6 infra-incomplete. CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-535-senior-M5-WP-M5-7-scope-and-exact-head-CI-reconciliation.md`. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Session536 — M5 runner-native CI remediation and exact-head status (17 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Starting head `055de73c307dc995b3c84be3051187f40c3ed690`; current code candidate `58be50394edee97f4cd64fbe961bd3b6c70603d8`.
- Actions [49902146466](https://github.com/eduapexia-hub/apexia/actions/runs/49902146466) on starting head 055de73 completed 4/6; Docker Hub 429 blocked the PG17 and B2G-7.3 suites before tests.
- Runner-native CI change `09d16d5b9c6330540d0d13ae585848da6afacfed` moved PostgreSQL17 to disposable runner-local PGDG installation and B2G-7.3 to exact host Node22.23.5 inside a network namespace/read-only checkout. Run [49903503423](https://github.com/eduapexia-hub/apexia/actions/runs/49903503423) on that candidate: B2G-7.3, Data API, mail lifecycle and M5 Python PASS; PG setup stopped at the PGDG helper's Enter confirmation, so SQL contract NOT RUN; web regression CANCELLED when PR head advanced.
- Prompt handling was corrected at HEAD `58be50394edee97f4cd64fbe961bd3b6c70603d8` using `echo | sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh`. No `pull_request` Actions run for this exact head was returned at final check. The correction remains UNVERIFIED; O7 is not a pass.
- No production/credential/database/canonical data/deployment/billing/paid-resource change; no manual workflow dispatch; no PR lifecycle change. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

Report: `session-reports/SESSION-2026-12-17-536-senior-M5-O7-runner-native-CI-and-live-relay-reconciliation.md`.
