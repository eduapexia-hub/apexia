## Current project checkpoint — Senior Session546 (17 December 2026)

Session546 joined the 16 P4 NEEDS-BROWSER host rows to the current 268-authority catalogue by exact host string: 16/16 matches, all with P4 sample_items=0. The new addendum `../m5/WP_M5_7_SCOPE_CATALOGUE_CROSSWALK_SESSION546.md` records current authority names/slugs/roles/statuses beside the P4 route. Roles/statuses are review flags, not proof of recruitment feed, browser-only status, identity adjudication or reader family. Session545's scope proposal remains proposal-only: 16 review candidates; 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND held separately; 62 LIST-PARSEABLE remain in the server-side stream. O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED pending owner disposition of exact scope/capture mode. PR #35 remains OPEN / DRAFT / UNMERGED, base PR #32 unchanged. Canonical manual v3.28. CF-M5-07 G0 OPEN; **B2-F G-11 DEFERRED / OPEN / NOT SEALED**; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See [Session546 report](session-reports/SESSION-2026-12-17-546-senior-M5-WP-M5-7-catalogue-crosswalk.md).

---

## Current project checkpoint — Senior Session545 (17 December 2026)

Session545 prepared a proposal-only WP-M5.7 / O6 scope assessment from the frozen P4 host-state register. The exact 145-row denominator reconciles to 62 LIST-PARSEABLE, 16 NEEDS-BROWSER, 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND. The 16 NEEDS-BROWSER rows are candidates for browser-assisted review only (all have zero P4 sample items); the 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND hosts are held outside the archive-reader implementation set until exact source evidence exists. No host is asserted browser-only. Proposal: `../m5/WP_M5_7_SCOPE_ASSESSMENT_SESSION545.md`. O6 remains OPEN / NOT IMPLEMENTED; explicit owner disposition of the proposed scope/capture mode is required before implementation. Session544 exact code/test candidate `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6` / Actions `50044910308` SUCCESS 6/6 is inherited unchanged; current PR #35 has six documentation/control commits after that candidate. CF-M5-07 G0 remains OPEN. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See [Session545 report](session-reports/SESSION-2026-12-17-545-senior-M5-WP-M5-7-host-scope-assessment.md).

---

## Current project checkpoint — Senior Session 544 (17 December 2026)

Session544 hardened the pinned-capture WBMSC reader on PR #35 by consolidating PR #36's stricter exact-route/table/header/PDF/68-row checks while preserving the independent raw-HTML parity test already on PR #35. Tests now exercise the shared family_reader.build_cards gate. At exact tested code head 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6, integrated Actions run 50044910308 completed SUCCESS 6/6; M5 Python/offline contracts passed 313/313. PR #35 remains OPEN / DRAFT / UNMERGED on its active R10 branch, based on PR #32 exact SHA 0dcd939d3db6d1c286cfcd75b111690963c330db. The tested code head is 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6; later commits are documentation/control only. Re-fetch the live branch ref before any subsequent write. The capture remains PARTIAL / pagination unproven / zero Stage 1; M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING and the candidate is not registered as an admitted profile. No source, PDF, canonical assignment, production or database operation occurred.

PR #35 remains OPEN / DRAFT / UNMERGED on the exact PR #32 base. PR #36 remains a separate OPEN / DRAFT / UNMERGED, mergeable=false branch with stale recorded base; it was not rewritten. CF-M5-07 formal 13+2 scope remains G0 OPEN. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session544 report](session-reports/SESSION-2026-12-17-544-senior-M5-R7-WBMSC-strict-captured-reader-hardening.md).

---

## Session543 — M5 takeover and B2G-8.3 evidence reconciliation (17 December 2026)

PR #35 exact starting HEAD `b34223bffd1298fd0b24f8f20595aa869e60ff86` is OPEN / DRAFT / UNMERGED on unchanged PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. Exact pull_request Actions [50019414277](https://github.com/eduapexia-hub/apexia/actions/runs/50019414277) completed SUCCESS 6/6 on that SHA; M5 Python readers/offline contracts passed 310/310. Compare from Session542 tested head `f56ca821...` is 2 commits ahead / 0 behind, all 13 changed paths documentation/control only.

The earlier PR #20 handoff covered only the safety interlock. Session353/D-B2G-027 records owner acceptance of that containment baseline, not offline-cache delivery. Later full implementation is on PR #29: live head `dce3809140a7c990ffa41402282fbc29d9b529a1`; exact-head Actions [48986698214](https://github.com/eduapexia-hub/apexia/actions/runs/48986698214) SUCCESS. Session484 code candidate `e098ad2...` added atomic release-state pointer read-back, persisted-body/marker verification and bounded owned-cache LRU/eviction. B2G-8.3 remains OPEN / NOT SEALED: unsigned network-only build, no production signing key/cache activation, no real-device/browser quota/lifecycle validation, and no proven all-resource release transaction. 8.4–8.6 qualified seals preserved.

O1/O2/O3 PARTIAL / OPEN; O4 frozen-state/structural-only PASS; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED; O7 exact-current-head automated CI PASS only. CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 HARD BLOCKER. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No further code/source task currently unblocked; see Session543 report for exact prerequisites and limits.

---

## Session542 — O7 final-tip CI and M5 residual gate reconciliation (17 December 2026)

PR #35 final verified pre-publication HEAD `f56ca82112c4f7c7d02ee3d0baea86b9d7d8d2a5` remains OPEN / DRAFT / UNMERGED on the unchanged PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. Actions [50017133002](https://github.com/eduapexia-hub/apexia/actions/runs/50017133002) is now COMPLETED / SUCCESS **6/6** on that exact final PR event head. M5 Python readers/offline contracts passed **310/310**; both Session541 independent raw-HTML parity tests explicitly passed. The other five integrated jobs (mail lifecycle, B2G-7.3 isolated adapters, clean PostgreSQL17 contract, web regression/build, read-only anonymous Data API) also passed. The compare from Session541 test candidate `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8` to final-tip `f56ca821...` is 3 commits ahead / 0 behind / 11 changed paths, all manual/project-control/session documentation; no executable input changed. The final-tip run independently confirms O7 automated current-head evidence.

PR #32, #35, #36 and #37 remain OPEN / DRAFT / UNMERGED. PR #36 remains untouched but GitHub reports `mergeable=false`; its recorded base SHA `f5a6f6798116539b9b554a17dbf44d255c71cc95` is stale against current PR #35 head. The compare is 102 ahead / 0 behind and includes application, test and workflow paths as well as documentation. Do not infer the conflict cause or change its base without explicit owner decision.

O7 is AUTOMATED EXACT-CURRENT-PR-HEAD CI PASS. O1/O2/O3 remain PARTIAL / OPEN; O4 remains a bounded frozen-P4-state / 62-of-62 structural pass only; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED. O1–O6 evidence gaps and all source/owner/production prerequisites remain. No further code/source task is presently unblocked by the recorded approvals and pinned evidence. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See Session542 report.

---

## Session541 — M5 O2 independent custom ASP/JSP raw-source parity (17 December 2026)

PR #35 test candidate `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8` passed pull_request Actions [50016061962](https://github.com/eduapexia-hub/apexia/actions/runs/50016061962), exact event head, **COMPLETED / SUCCESS 6/6**. The M5 Python readers/offline suite passed **310/310**. Two test-only independent extractors compare the pinned WBCSC ASP.NET ListView capture (15 items) and WBMSC recruitment-table capture (68 rows) directly from raw HTML with production reader output. Both new tests explicitly passed. No production reader/profile/fixture/source/canonical assignment changed.

This strengthens O2 evidence but is not an adjudicated holdout, external source validation or full-denominator closeout. **O2 remains PARTIAL / OPEN**. O1/O3 remain PARTIAL / OPEN; O4 is frozen P4 enumeration/structural-join scope only; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED; O7 exact-candidate automated CI PASS, with manual/device/deployed/privacy QA NOT RUN / UNVERIFIED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

CF-M5-07 G0 remains OPEN; formal 13 family + two listing adjudications remain unresolved. F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

Full report: [Session541](session-reports/SESSION-2026-12-17-541-senior-M5-R7-O2-custom-asp-jsp-independent-raw-source-parity.md).

---


---

## Session540 — M5 O2 independent WordPress raw-source parity (17 December 2026)

PR #35 test candidate `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7` passed integrated pull_request Actions [49914247503](https://github.com/eduapexia-hub/apexia/actions/runs/49914247503), exact event head, **COMPLETED / SUCCESS 6/6**. The M5 Python readers/offline suite passed **308/308**. The regression covers 39 existing records across four pinned verified WordPress profiles (SCERTWB 8, WBTIDCL 4, Warehousing Corporation 26, Calcutta Tramways 1). A test-only independent `HTMLParser` extracts expected title/description/date text directly from pinned HTML rather than the production reader's `source_fields` sidecar. Source URL presence, listing URL, allowed origin and date-null rules are asserted. No production reader/profile/fixture/source/canonical assignment changed.

This strengthens O2 evidence but is not an adjudicated holdout, external source validation or full-denominator closeout. **O2 remains PARTIAL / OPEN**. O1/O3 remain PARTIAL / OPEN; O4 is frozen P4 enumeration/structural-join scope only; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED. O7 automated exact-candidate CI PASS only; manual/device/deployed/privacy QA remains NOT RUN / UNVERIFIED. CF-M5-07 G0, F9.3-007/011, F9.3-010 production hard blocker, B2G-8.3 and B2-F G-11 dispositions are unchanged. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

Full report: [Session540](session-reports/SESSION-2026-12-17-540-senior-M5-O2-independent-wordpress-raw-source-parity.md).

---

## Session539 — M5 O2 WordPress row-source regression (17 December 2026)

PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session539 added one offline source-field/URL consistency regression to `test_wp_html.py` across 39 items in four pinned verified WordPress profiles (8 SCERTWB, 4 WBTIDCL, 26 Warehousing Corporation, 1 Calcutta Tramways). Exact test commit `dc56035406227201e4eef6f051dcff9f25e2267e`; Actions [49911766397](https://github.com/eduapexia-hub/apexia/actions/runs/49911766397) passed 6/6, including 307/307 M5 Python tests and the new regression. O2 remains PARTIAL / OPEN; no independent ground-truth or full-denominator claim. Full report: [Session539](session-reports/SESSION-2026-12-17-539-senior-M5-O2-wordpress-row-source-provenance.md).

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

## Current project checkpoint — Senior Session536 final CI result (17 December 2026)

PR #35 remains OPEN / DRAFT / UNMERGED on the existing M5 R10 branch and retains PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. The exact tested source/test/workflow candidate is `4b99b0d108deb4836885f88d9b038ca63e82b472`; integrated Actions [49905292385](https://github.com/eduapexia-hub/apexia/actions/runs/49905292385) completed SUCCESS, **6/6 jobs**. PostgreSQL17 synthetic migration/concurrency, B2G-7.3 isolated synthetic tests, M5 Python readers, anonymous Data API probe, mail lifecycle and web regression all passed. O7 automated exact-current-candidate CI evidence is PASS. Manual/device/deployed/privacy QA remains NOT RUN / UNVERIFIED. O1/O2/O3/O5 remain PARTIAL/OPEN/BLOCKED; O4 pass is limited to frozen P4 state enumeration/62-62 join; O6 remains OPEN / NOT IMPLEMENTED pending exact host scope. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session536 report](session-reports/SESSION-2026-12-17-536-senior-M5-O7-runner-native-CI-and-live-relay-reconciliation.md).

---
## Current project checkpoint — Senior Session534 (17 December 2026)

PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, with PR #32 base SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Current PR-head at Session534 bootstrap: `ae35134b490a7e2e80350632edbebac55e4855c9`. GitHub Actions [49890196999](https://github.com/eduapexia-hub/apexia/actions/runs/49890196999) is COMPLETED / SUCCESS at PR event head `ae35134b490a7e2e80350632edbebac55e4855c9`; all six integrated jobs passed. The PR merge ref checked out by the jobs was `a1eef10472d7fee2000a4a8f7c7a4af1da147c46`.

The compare from tested candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` to current PR head is 22 commits ahead / 0 behind / 16 changed paths, all project-control/continuity documentation; no application, reader, test, fixture, source-capture, workflow or runtime paths changed. The full PR diff against its base remains 49 files, including earlier code/test paths.

The read-only anonymous Data API job had both public Supabase Actions variables present (values masked), observed nine routes/projections HTTP 200 without retrieving relation rows, and a negative-control route HTTP 401. This confirms reachability, not a security pass. `M5-SUPABASE-CONFIG-483` is PARTIAL rather than wholly blocked: GitHub Actions configuration works; Cloudflare Pages and Supabase Edge Function secret configuration remain unverified. F9.3-007/011 stay OPEN; F9.3-010 stays the production DDL/ACL/RPC/migration HARD BLOCKER.

O4 remains PASS for frozen P4 state enumeration and 62-host structural join only. O1 PARTIAL; O2 PARTIAL; O3 PARTIAL; O5 PARTIAL/BLOCKED; O6 OPEN/NOT IMPLEMENTED; O7 current PR-head integrated CI PASS, final M5 closeout open. CF-M5-07 G0 and other blockers remain open; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. R10 53/53 joins remain traceability only.

**M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session534 report](session-reports/SESSION-2026-12-17-534-senior-M5-live-head-ci-and-configuration-reconciliation.md).

---

## Current project checkpoint — Senior Session533 (17 December 2026)

Session532 exact candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` passed integrated Actions [49887746048](https://github.com/eduapexia-hub/apexia/actions/runs/49887746048), 6/6 jobs including the full M5 Python reader/offline-contract suite. O4 now passes for the frozen P4 readiness snapshot only: 145/145 hosts have explicit states and the 62 parseable P4 hosts match the 62-row assignment overlay. This does not establish freshness, reader correctness, source eligibility or resolve the 50 NOT_ASSESSED dispositions. O1 PARTIAL; O2 PARTIAL; O3 PARTIAL; O5 blocked; O6 open. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session533 report](session-reports/SESSION-2026-12-17-533-senior-M5-exact-ci-and-O4-state-coverage-reconciliation.md).

---

## Current project checkpoint — Senior Session532 (17 December 2026)

Session532 strengthened the O2 source URL/null-field assertions in the WBCSC and WBMSC captured-reader tests without changing reader code or captures. All 15 WBCSC partial-result rows and all 68 WBMSC partial-result rows are now checked for the exact listing/source URL and for no invented description/application-window dates; WBMSC's source columns continue to be compared against the pinned source fixture. CI for the exact new test SHA is pending. **O2 remains PARTIAL / OPEN; O1/CF-M5-11 remains PARTIAL / OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session532 report](session-reports/SESSION-2026-12-17-532-senior-M5-O2-source-url-and-verbatim-field-assertions.md).

---

## Current project checkpoint — Senior Session531 (17 December 2026)

Session531 corrected the stale CF-M5-11 fixture statement: the current tree has four source-bound WordPress HTML fallback profiles and WBCSC/WBMSC custom ASP/JSP parser/test pairs, in addition to S3WaaS fixtures. Both custom source readers remain PARTIAL / zero Stage 1; custom-HTML has only a historical-only SHG capture/no verified reader; two NIC assignments remain NOT_ASSESSED with no capture/reader. The 62-row P4 family split remains reconstructed pending CF-M5-07. **CF-M5-11 remains PARTIAL / OPEN; O1 remains PARTIAL / NOT PASSED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session531 report](session-reports/SESSION-2026-12-17-531-senior-M5-CF-M5-11-fixture-family-coverage-reconciliation.md).

---

## Current project checkpoint — Senior Session530 (17 December 2026)

The Session530 offline scope review found no defensible independent classifier holdout in the already committed capture corpus. The current classifier fixture has 139 rows, including nine WBMSC admit-card/call-letter examples already used during rule work; its test is fixed-sample regression, not representative accuracy. O3 / CF-M5-12 remains PARTIAL / OPEN. CF-M5-07 G0 remains OPEN; no formal 13+2 identities or row adjudications were invented. PR #35 remains OPEN / DRAFT / UNMERGED; **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session530 report](session-reports/SESSION-2026-12-17-530-senior-M5-O3-existing-capture-holdout-scope-review.md).

---

## Current project checkpoint — Senior Session 527 (17 December 2026)

Owner delegated responsibility for evidence-led CF-M5-07 reconstruction/proposal preparation to the senior developer because the original register and exact 13+2 list are not in the owner's possession. This is not recovery of the historical register or approval of an exact 15-row list. G0 remains OPEN; no identities or adjudications are invented. Session526 archive findings and Session522 source pins are reused. Next independent task: prepare the offline WBMSC parser/test proposal from the pinned capture only. PR #35 remains OPEN / DRAFT / UNMERGED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See [Session527 report](session-reports/SESSION-2026-12-17-527-senior-M5-owner-delegated-CF-M5-07-reconstruction-boundary.md).

---

## Current project checkpoint — Senior Session 526 (16 December 2026)

Session526 privately inspected the Library Termux recovery archive. Its independently computed SHA-256 exactly matches GitHub's asset digest. The tar contains 13,688 entries and 610,976,032 bytes of uncompressed regular files; the embedded Git metadata, nested B0/research recovery ZIPs and targeted M5/project-control text were inspected. The already-recovered historical 214-authority parser source is present, but no modern CF-M5-07 source-bearing crosswalk/adjudication register or exact formal 13+2 issue list was found. G0 remains OPEN; the 15 intake slots remain placeholders. Do not infer from the separate 19 parser/family rows, seven public-label rows, M5-FA-002/-013 candidates or M5-FA-023/Conflict001. PR #35 remains OPEN / DRAFT / UNMERGED on its original PR #32 base. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session526 report](session-reports/SESSION-2026-12-16-526-senior-M5-R2-CF-M5-07-Termux-recovery-archive-inspection.md).

---

## Current project checkpoint — Senior Session 525 (16 December 2026)

Session525 performed a read-only recovery-source inventory after Session524. Supabase's scanned application schemas and Storage filename search did not reveal a formal CF-M5-07 crosswalk/adjudication source; all 84 retained GitHub Actions artifacts were checked by metadata without finding a matching register. A new candidate was found: the draft/unpublished GitHub release `B2G-4.1 Recovery Archive` includes `apexia-termux-recovery.tar.gz` (340,708,326 bytes; GitHub SHA-256 `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`). The connected session can read metadata but not the binary, so its contents remain uninspected. Do not publish the potentially sensitive archive. G0 remains OPEN; no formal issue IDs inferred and no canonical/production changes. PR #35 remains OPEN / DRAFT / UNMERGED on its original PR #32 base. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** See [Session525 report](session-reports/SESSION-2026-12-16-525-senior-M5-R2-CF-M5-07-GitHub-Supabase-backup-recovery-audit.md).

---

## Current project checkpoint — Senior Session 523 (16 December 2026)

Session523 started from PR #35 HEAD `c6977dcefc1689912d331c935ee6599a1c6f9ca6`, then published a docs/control checkpoint at final HEAD `4c63e1f5461c95aebd182bbfdd73dcf63b55641f` (1 ahead / 0 behind, seven control/manual/report paths). PR #35 remains OPEN / DRAFT / UNMERGED on its original base. The session revalidated the Session522 CF-M5-07 intake (15 unique proposal-local placeholders, 13 family + 2 listing, no formal IDs or proposed values) and all nine pinned source hashes (9/9). G0 remains OPEN: the formal 13 family + two listing IDs are not recovered. The 19 parser/family rows, seven public-label rows, two listing candidates and M5-FA-023 remain separate. PR #36 is 25 commits behind current PR #35 and diverged 8 ahead / 25 behind; it was not rebased or retargeted. PR #37 remains a sibling on PR #32. Both PR36/PR37 Actions runs succeeded on their exact heads, but do not create M5 acceptance. PR #35 remains docs/control-only relative to tested app/workflow SHA `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; no new CI. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See [Session523 report](session-reports/SESSION-2026-12-16-523-senior-M5-R2-CF-M5-07-G0-and-stack-revalidation.md).

---

## Current project checkpoint — Senior Session 522 (16 December 2026)

The owner approved the Session521 reversible CF-M5-07 replacement-crosswalk method. Session522 staged a non-adjudicative 15-slot JSON intake shell using proposal-local placeholders only (13 family slots, two listing slots). Nine pinned source hashes matched 9/9. The original 13 formal family IDs and two listing issue IDs remain unverified; the placeholders are not formal IDs. M5-FA-002 and -013 remain listing candidates only; M5-FA-023 / Conflict001 remains separate. No row values, canonical mappings, source captures or production state changed. R2/B2/CF-M5-07 remain OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See [Session522 report](session-reports/SESSION-2026-12-16-522-senior-M5-R2-CF-M5-07-method-approval-and-intake-shell.md), [owner decision](DECISIONS.md#d-m5-r2-cf-m5-07-sidecar-method-522) and [intake shell](evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_INTAKE_SHELL_SESSION522.json).

---

## Current project checkpoint — Senior Session 521 (16 December 2026)

Session521 prepared a separately labelled, reversible CF-M5-07 replacement-crosswalk plan for owner review. This is plan preparation only: no replacement crosswalk, row adjudication, canonical mapping, source acquisition, production change, PR lifecycle operation or milestone transition is authorised. The exact 13 formal family issue IDs were not found; the 19 Session517 parser/family comparisons and seven Session518 public-label comparisons remain separate. M5-FA-002 and M5-FA-013 are observed listing-truncation candidates only; their full original strings survive in the pinned P4 source and effective routes remain blank. M5-FA-023 remains separate. See [Session521 report](session-reports/SESSION-2026-12-16-521-senior-M5-R2-CF-M5-07-replacement-crosswalk-plan.md) and [proposed plan](evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_PLAN_SESSION521.md). Plan state DRAFT / OWNER REVIEW REQUIRED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Current project checkpoint — Senior Session 520 (16 December 2026)

Session520 performed a bounded, offline source-meta reconciliation at PR #35 starting HEAD `b97fa6cff2df3ed96623a951fff6cd3810233337`. The 62 M5 assignment host keys join syntactically to the historical 214-authority and 145-host P4 snapshots; P4 `family` matches assignment `family_p4` 62/62. These are structural joins only, not identity, reader-family or listing adjudications. Two P4 listing URL strings (M5-FA-002 and M5-FA-013) show a 90-character reconstructed raw-field truncation; effective listing routes remain blank. The formal 13 family + 2 listing adjudications remain OPEN.

The provenance-verifiable original P4-to-M5 crosswalk and original adjudication register were not found in the repository or accessible Library. The 62-row assignment remains a reconstruction. No replacement-crosswalk approval or source artifact was found, and none was created. The 19 parser/family classifications (Session517), seven public-label classifications (Session518), and M5-FA-023 identity conflict remain separate and are not reopened. No canonical data, application, test, workflow or production state changed; no CI run claimed. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See [Session520 report](session-reports/SESSION-2026-12-16-520-senior-M5-R2-R10-original-crosswalk-adjudication-readiness.md).

---

## Current project checkpoint — Senior Session 518 (16 December 2026)

Session518 reconciled the seven historical/current authority public-label field differences using repository evidence only. The historical generator derived `publicLabel` from lifecycle status; the current catalogue separates `public_label` (corpus designation) from `status`. The six legacy and one merger-pending states remain preserved. One evidence hold remains: `wbbeprimary-org` is not authenticated as an official WBBPE domain under the existing Session129 audit. No canonical label/status, authority, host, role, reader, app, production or generated-output change; no tests or CI run. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See [Session518 report](session-reports/SESSION-2026-12-16-518-senior-M5-R2-R10-public-label-semantic-reconciliation.md).

---

## Session 517 — M5 R2 / R10 historical parser-family reconciliation (16 December 2026)

Session517 classified all 19 historical parser/current implementation-family differences: four verified HTML fallback profiles, three captured non-profile/exclusion/review-pending rows, one robots-blocked/no-route-body row and eleven P4-only NOT_ASSESSED rows. The parser, P4 family_p4 and current implementation family remain distinct fields; P4-to-implementation mapping remains 62/62. No canonical family/identity decision or source acquisition. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See [Session517 report](session-reports/SESSION-2026-12-16-517-senior-M5-R2-R10-legacy-parser-family-row-reconciliation.md).

---

## Session516 — M5 R2 / R10 authority and reader-family structural reconciliation (16 December 2026)

Performed an offline source meta-check across the historical 214-authority snapshot, current 268-row catalogue, 145-row P4 readiness table and 62-row M5 assignment overlay. All 214 historical slugs remain in the current catalogue; seven public-label differences and 19 legacy-parser/current-family differences are preserved. The 62 assignments structurally match the 62 P4 parseable hosts and current catalogue records. Existing evidence splits the 19 legacy-family differences into four verified HTML profiles, three captured-but-not-admitted routes, one robots-blocked route and eleven P4-only unassessed rows. No data or application changes; R2/B2 remain open, M5 not accepted and M6 closed. See [Session516 report](session-reports/SESSION-2026-12-16-516-senior-M5-R2-R10-authority-family-structural-reconciliation.md).

---

## Session 505 — takeover and current control-state reconciliation (16 December 2026)

Session505 re-fetched the live PR #35 / PR #32 stack and branch ref, confirming PR #35 remains an open draft child of PR #32 and the branch ref matches the PR metadata at starting HEAD `f819884941c949441c7916afbfcaea57a5cbfeb8`. The 37-commit compare from tested candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` remains documentation/control-only; existing integrated 6/6 and standalone PASS are reused at that exact candidate, with no new CI.

The owner has already adopted O1–O7 exactly under D-M5-R10-OWNER-CRITERIA-502; CF-M5-13 is closed as the decision dependency only. Current R10/roadmap summaries were corrected; individual criterion statuses remain unchanged and none is thereby passed. Current official-source review again distinguishes Results Notice from the mixed General Notice route. A fresh robots.txt-only preflight still fails DNS before HTTP for both domains; no raw response/hash or domain-alias proof exists. M5-FA-023 remains unresolved, B2/CF-M5-07 OPEN, M5 NOT ACCEPTED and M6 CLOSED. See Session505 report.

---

## Session 504 — M5 B2 / CF-M5-07 route corroboration and capture boundary (16 December 2026)

Session504 independently corroborates the P4 Results Notice as a results/review/marksheet surface and General Notice as a mixed-purpose Guest Teacher recruitment-bearing candidate, with a linked Registrar selection notice dated 15-Dec-2026. A 04-Sep-2024 Registrar notice hosted on msduniv.ac.in shows the university used that domain before the 2026 statutory rename. The old-domain alias/redirect/transfer relationship remains unproven. Raw robots.txt preflight for both domains failed DNS before HTTP; no raw capture was obtained. M5-FA-023 unchanged; B2 and Conflict001 remain open. M5 NOT ACCEPTED; M6 CLOSED. See Session504 report and Conflict001 §6.8.

---

## Session 503 — B2 / CF-M5-07 route-scope and legal-identity evidence (16 December 2026)

Session503 advanced Conflict001 / M5-FA-023 with the Gazette's 01-Apr-2026 statutory rename of Murshidabad University, the Department of Higher Education's current listing of Murshidabad Maharaja Krishnanath University at msduniv.ac.in, and direct rendered-page review of the exact P4 Results Notice and separate General Notice routes. Results Notice is not a recruitment listing; General Notice is a mixed-purpose recruitment-bearing candidate. The raw response bytes/status/headers/checksum and pagination were not captured, so this is SOURCE REVIEWED, not reader verification. No canonical authority, assignment, profile or application changes. Domain relation to murshidabaduniversity.ac.in remains unresolved; B2 and Conflict001 OPEN. See Session503 report and Conflict001 §6.7.

---

## Session 502 — M5 R10 owner criteria adoption and O7 evidence refresh (16 December 2026)

The owner confirmed O1–O7 exactly as written under CF-M5-13; decision D-M5-R10-OWNER-CRITERIA-502 closes that decision dependency without marking any criterion passed. The current application/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` has integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS 6/6 and standalone row-free probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS. Compare to the Session502 starting head confirms 25 documentation-only commits; this session is docs-only. O1/O2 remain partial, O3 accuracy open, O4 bounded, O5 partial/blocked, O6 not implemented, O7 automated candidate CI evidence only. F9.3-007/010/011 remain open; M5 NOT ACCEPTED; M6 CLOSED. See [Session502 report](session-reports/SESSION-2026-12-16-502-senior-M5-R10-owner-criteria-adoption-and-O7-refresh.md).

---



---

## Session 501 — R10 cross-package current-head reconciliation (16 December 2026)

Session500 candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` passed integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) **6/6** and standalone row-free probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) PASS. Twenty-four commits to Session501 starting HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db` were documentation-only. R10 matrix revision 0.6 retains 53/53 traceability joins—not criteria passes. O1–O7 remain pending CF-M5-13; F9.3-007/010/011 remain open; M5 NOT ACCEPTED; M6 CLOSED; no production change. See [Session501 report](session-reports/SESSION-2026-12-16-501-senior-M5-R10-current-head-reconciliation.md).

---

## Session 500 — exact-head Jobs API probe and Actions configuration fix (15 December 2026)

Fixed the workflow configuration after the owner screenshot showed both Supabase public configuration names under Repository Secrets. The standalone and integrated read-only probe jobs now use Variables first and existing Secrets as fallback; no credential values were accessed or changed. Exact PR candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`: integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS, 6/6; standalone [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS. Nine anonymous Jobs routes/projections returned HTTP 200 with relation checks HEAD/`limit=0`; the negative control returned 401; the RPC returned an empty array. This confirms reachability, not security acceptance. F9.3-007/010/011 remain open; no production changes. See [Session500 report](session-reports/SESSION-2026-12-15-500-senior-b2g93-probe-config-and-exposure-reconciliation.md).

---

## Session 499 — Data API configuration and Jobs security reconciliation (15 December 2026)

Fresh exact-head CI still reaches 5/6 integrated jobs; the remaining anonymous Data API probe fails closed before HTTP because the new PR event receives both public configuration `vars` as empty. The owner supplied Supabase Dashboard evidence showing `graphql_public`, `jobs` and `public` exposed, 25/54 tables and 7/9 functions exposed, automatic new-table exposure ON, and confirmed no external RPC consumers. Read-only production checks confirm eight SECURITY DEFINER Jobs views and seven SECURITY DEFINER functions with anon/auth EXECUTE; no production changes. F9.3-007/010/011 remain open and M5 is not accepted. See [Session499 report](session-reports/SESSION-2026-12-15-499-senior-b2g93-data-api-config-and-security-reconciliation.md).

---
## Session 496 — PostgreSQL extension schema and scheduled-consumer cross-check (15 December 2026)

A read-only PG17.11 inventory found 76 extension-member routines. Five active postgres-owned pg_cron jobs store net.http_post commands (command bodies not read); normalized statistics corroborate net.http_post and cron.schedule execution under postgres and Phase-15 digest publishing under postgres / verification under supabase_read_only_user. Anon/authenticated have schema USAGE on net and extensions plus broad routine EXECUTE, so API reachability is conditional on managed Data API Exposed Schemas and per-function settings, which remain UNKNOWN. The anonymous Actions probe is blocked before HTTP because required Variables are absent. F9.3-011, F9.3-010 and F9.3-007 remain open; no production changes. See [Session496 report](session-reports/SESSION-2026-12-15-496-senior-b2g93-extension-schema-and-execution-consumer-crosscheck.md) and [Sessions494–496 caller map](POSTGRES_EXTENSION_SQL_CALLERS_SESSION494_2026-12-15.md).

## Session 495 — Phase-15 extension execution-role cross-check (15 December 2026)

Read-only pg_stat_statements reports normalized extensions.digest insert/CTE statement families under postgres and verification SELECT families under supabase_read_only_user. Both digest overloads currently allow EXECUTE for anon/authenticated/service_role/read_only/dashboard_user/postgres. The statistics corroborate role-level provenance but do not give a complete per-file execution audit. See [Session495 report](session-reports/SESSION-2026-12-15-495-senior-b2g93-extension-execution-role-crosscheck.md) and [Session494 caller map](POSTGRES_EXTENSION_SQL_CALLERS_SESSION494_2026-12-15.md). API exposed-schema config and external consumers remain open; no production changes.

## Session 494 — PostgreSQL extension SQL caller inventory (15 December 2026)

A recursive PR-tree review of SQL source found four explicit `extensions.digest(...,'sha256')` callsites in Phase‑15 publish/verify scripts. Live PostgreSQL confirms both digest overloads are postgres-owned pgcrypto members and currently EXECUTE-able by anon/auth/service_role. Unqualified `gen_random_uuid()` calls resolve to `pg_catalog.gen_random_uuid()` on the current effective search path, not to the pgcrypto member. The PR tree has no checked-in PostgREST schema allowlist, and managed API exposure plus Phase‑15 script role/history remain unknown. See [Session494 report](session-reports/SESSION-2026-12-15-494-senior-b2g93-extension-consumer-source-inventory.md) and [caller map](POSTGRES_EXTENSION_SQL_CALLERS_SESSION494_2026-12-15.md). No code or production changes; F9.3-011 remains open and M5 is not accepted.

## Session 493 — PostgreSQL global function creator boundary (15 December 2026)

Read-only production catalogue found 49 postgres-owned extension-member functions (pgcrypto36, uuid-ossp10, pg_stat_statements3); 48 currently permit anon/auth EXECUTE. Those roles have extensions schema USAGE, but PostgREST exposure remains unknown. Synthetic PG17 regression confirms a global postgres default affects future postgres-created functions across schemas without rewriting existing ACLs or supabase_admin-created functions. Candidate `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`; Actions [49574474560](https://github.com/eduapexia-hub/apexia/actions/runs/49574474560) 5/6 PASS; sole API probe blocked before HTTP (no request). See Session493 report and creator-boundary map. No production change; F9.3-011 open; M5 unaccepted.

## Session 492 — F9.3-011 PostgreSQL 17 least-privilege contract (15 December 2026)

Added a transactional synthetic PG17 test for Session491's 25-table anon/auth MAINTAIN exposure and future-object defaults. It verifies MAINTAIN-only removal, preservation of other privileges, service_role maintenance, the inherited global PUBLIC EXECUTE default, a synthetic inverse and rollback. Actions [49562541296](https://github.com/eduapexia-hub/apexia/actions/runs/49562541296) passed the PG17, web, mail, M5 Python and B2G-7.3 jobs; overall 5/6 because the Jobs API probe failed closed before HTTP for missing fresh public Variables (no request sent). This is synthetic validation only; F9.3-011 remains open and F9.3-010 still blocks production DDL. See [Session 492 report](session-reports/SESSION-2026-12-15-492-senior-b2g93-least-privilege-pg17-contract.md).

## Latest development — Session 489 (12 December 2026)

M5 R7 captured-title calibration: 71 provisional manually labelled title/subject cells from six existing issuer captures/four reconstructed P4 labels, source provenance CSV and offline regression test, plus source-backed classifier refinements. Fixed sample match 71/71 after preserving existing cancellation behavior. It is not population accuracy or inter-rater evidence and has no real Admit card positive. CF-M5-12/R7 remains PARTIAL / OPEN; CF-M5-07 remains unresolved. No new source acquisition or production change. See Session489 report.

---

## Session 488 — R8 production persistence catalogue recheck (12 December 2026)

PR #32 remains OPEN / DRAFT / UNMERGED. A read-only production catalogue recheck found no dedicated m5_stage1_cards or m5_stage2_enrichments table, and the Supabase migration-list interface returned an empty list. Existing public.notifications_posts, public.feed_items, public.sources and jobs.job_notices are distinct legacy/Jobs contracts, not M5 persistence substitutes. The 29-Nov persistence migration remains validation-only. R8/WP-M5.6 remains BLOCKED / NOT ACCEPTED; no production or validation mutation occurred. See [Session 488 report](session-reports/SESSION-2026-12-12-488-senior-M5-R8-production-persistence-catalogue-recheck.md).

---

## Session 487 — R10 O1–O7 proposed-criteria evidence map (12 December 2026)

Session487 mapped each proposed O1–O7 exit test to its source, fixture, mocked-test and exact-CI evidence. The proposals remain [ENG] pending owner confirmation under CF-M5-13. O1/O2/O5 partial; O3 bounded classifier contract evidence but representative accuracy open; O4 host-state metadata only; O6 archive reader absent; O7 latest integrated run 5/6. See [O1–O7 evidence map](M5_R10_O1_O7_PROPOSED_CRITERIA_EVIDENCE_MAP_SESSION487.md) and [Session 487 report](session-reports/SESSION-2026-12-12-487-senior-M5-R10-O1-O7-proposed-criteria-evidence-map.md).

---

## Session 486 — M5 R10 row-level cross-package evidence joins (12 December 2026)

R10 matrix advanced to revision 0.4. Session485 A–P first-pass traceability remains 16/16. New companion ledger M5_R10_ROW_LEVEL_JOIN_LEDGER_SESSION486.md adds row-level joins for R0–R9 (10/10), B0–B8 (9/9), B2G-5…9 (5/5 parent rows with substage status), and G-01…G-13 (13/13). This is traceability only, not criteria acceptance. M5 remains NOT ACCEPTED.

The ledger preserves the distinct 214 historic / 268 authority / 145 P4 / 62 assignment populations, 83 non-parseable host states, 13 family + 2 listing disputes, 19 parser/family differences, seven public-label differences, M5-FA-023, incomplete syllabus/reader/classifier work, B8 production persistence gate, B2G-8.3 OPEN/NOT SEALED and every G-gate residual. O1–O7 remain [ENG] proposals pending explicit owner confirmation under CF-M5-13. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

PR #32 remains OPEN/DRAFT/UNMERGED on the existing senior branch. Latest changed code candidate 8722e9f050851005c2b1db7ea7c75d58338e0393 has Actions 48984222318 at 5/6; the API job failed closed before HTTP due missing GitHub Variables. The 9.4 6/6 pass on 0e2e94e… / Actions 48974218163 is historical evidence for that exact candidate only. No source/test/production change or new test run was made in Session486.

See [Session 486 report](session-reports/SESSION-2026-12-12-486-senior-M5-R10-R-B2G-G-row-level-evidence-joins.md) and [row-level ledger](M5_R10_ROW_LEVEL_JOIN_LEDGER_SESSION486.md).

---

## Session 485 — R10 A–P first-pass evidence joins (12 December 2026)

R10 working matrix advanced to revision 0.3. Companion `M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md` provides first-pass artifact/blob-SHA/validation/residual joins for all A–P categories. This is traceability completion only, not criteria acceptance. R0–R9, B0–B8, B2G-5…9 and G-01…G-13 row-level joins remain open; O1–O7 remain [ENG] proposals pending owner confirmation under CF-M5-13.

The current 62-row M5 host assignment denominator remains reconstructed: 58/62 PROFILE_OPEN, four VERIFIED_HTML_PROFILE but assignment-reconciliation-open, and 50/62 NOT_ASSESSED. P4 remains 145 checked = 62 LIST-PARSEABLE + 83 non-parseable. Five custom-host captures remain mixed outcomes, not completed readers.

PR #29 / B2G-8.3 refreshed to live head `dce3809140a7c990ffa41402282fbc29d9b529a1`; Actions `48986698214` SUCCESS at that exact head. Session 484 advanced read-back-verified release pointer, per-resource body/marker integrity and bounded owned-cache LRU. B2G-8.3 remains OPEN / NOT SEALED: UNSIGNED_NETWORK_ONLY, snapshot consistency NOT_PROVEN_NON_ATOMIC, production signing, supported-device validation and deployment open.

PR #32 remains OPEN / DRAFT / UNMERGED. Session 485 bootstrap docs head was `afc22b9178674cff190d099964c5794a5bee8a0e`; grouped evidence/control update commit is `b011e1e25023c298186f6f8f916e7f09e9499c27`. Re-fetch live PR metadata before any next write. Latest tested application candidate remains `8722e9f050851005c2b1db7ea7c75d58338e0393`; Actions `48984222318` passed 5/6 jobs, including M5 Python 287/287. The anonymous Jobs API job failed closed before HTTP because the required GitHub Variables were absent; no request was sent.

9.5 remains owner-accepted with explicit qualifications (D-B2G-038); 9.6 technical complete with qualifications. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED. See [Session 485 report](session-reports/SESSION-2026-12-12-485-senior-M5-R10-A-P-evidence-joins-and-B2G8-3-current-head-reconcile.md) and the [A–P evidence-join ledger](M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md).

---

## Session 481 — sole-owner review policy; 9.5 ready for owner (12 December 2026)

D-B2G-037 records the owner's instruction that they alone are the final reviewer/acceptance authority. No second reviewer is to be requested or required; owner review is not labelled independent. B2G-9.5 is re-scoped to OWNER-ONLY TECHNICAL REVIEW AND FINDING DISPOSITION and remains pending the owner's explicit outcome. See `docs/project-control/reviews/B2G-9.5_OWNER_REVIEW_PACKET_2026-12-12.md`. Exact 9.4 tested candidate remains `0e2e94ed49c92b41ae6fcd3894a05116edacc236`, Actions 48974218163 SUCCESS. Production/manual qualifications remain open; M5 not accepted, M6 not eligible.

---

## Session 480 — B2G-9.4 exact-SHA integrated regression complete (12 December 2026)

Exact candidate `0e2e94ed49c92b41ae6fcd3894a05116edacc236` passed [Actions 48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163), all six integrated jobs: web/build/cross-package regressions, mail/push Edge Function tests, disposable PostgreSQL17 contract, B2G-7.3 network-disabled suite, M5 Python readers and row-free Jobs API. Test totals: mail 32, push 4, Python 287, B2G-7.3 74, M3 189, M4 31, B2G-2 component/layout/domain/a11y 12/6/8/9, B2G-8 regressions 6/28/16/10/2; route/sitemap 688/688/688. Two stale pre-9.1 test assumptions were fixed without changing runtime or canonical data. B2G-9.3 remains qualified-sealed for development progression only under D-B2G-036; 9.5 independent review is next. Production release gates and F9.3-010 remain unchanged. See [Session 480 report](session-reports/SESSION-2026-12-12-480-senior-B2G9-4-integrated-regression-completion.md).

---

## Session 479 — owner-approved qualified 9.3 seal and 9.4 progression (12 December 2026)

Under D-B2G-036, the owner accepted B2G-9.3 with explicit qualifications for development progression and authorized B2G-9.4. Outstanding manual/owner-side checks are deferred to the final M5 audit and remain NOT RUN/UNVERIFIED, not passes. Independent review remains assigned to 9.5. Production release gates remain open, including F9.3-010 (hard blocker for production DDL only); this does not block source-level 9.4.

The initially-created standalone .github/workflows/b2g94-integrated-regression.yml was removed because its PR trigger was not active from the base workflow catalogue; its jobs were moved into active .github/workflows/b2g93-mail-lifecycle.yml (display name B2G-9.4 integrated M5 regression) for exact-SHA cross-package Node/Python/Deno, build, route, feed, M2B/M3/M4, B2G-1/2/7/8/9, mail/push, synthetic PG17 and row-free API checks. No production credentials, deployments or provider sends. See Session 479 report and D-B2G-036.

---

## Session 478 — PostgreSQL 17 candidate-migration contract (12 December 2026)

Added a disposable PostgreSQL 17 CI job for the existing PR #32 mail/push migration candidates. Exact candidate `9e1039e11c04a2d5aa34d840398f995df5101828` passed Actions [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926), all four jobs: full web regression, mail lifecycle/content (32/32), push validation (4/4), row-free Jobs API probe, and synthetic PostgreSQL 17 DDL/ACL/UTC reservation/rollover/concurrency contract. The synthetic fixture is not an authoritative production schema baseline, migration provenance or rollout approval. Production migration list remains empty; mail v4/push v3 unchanged. F9.3-010 remains hard blocker; B2G-9.3 not accepted/sealed. See [Session 478 report](session-reports/SESSION-2026-12-12-478-senior-B2G9-3-postgresql-17-migration-contract.md).

---

## Session 477 — frozen 9.3 matrix and current-head mail-content safety (12 December 2026)

Session 477 consolidated the frozen F9.3-001…011 disposition and reapplied the mail-content safeguards from stale PR #33 onto current PR #32 without rewriting either PR branch. Exact source candidate `9e69680e12ca2aba62f20d63b5ceb2c417de7155` passed Actions run [48960394976](https://github.com/eduapexia-hub/apexia/actions/runs/48960394976): full web regression, mail lifecycle/content tests and row-free Jobs API probe. Source changes are not deployed. F9.3-010 remains the hard production DDL blocker; F9.3-007 route reachability is confirmed but security acceptance remains open; F9.3-011 remediation is still open. See [Session 477 finding matrix and report](session-reports/SESSION-2026-12-12-477-senior-B2G9-3-frozen-finding-matrix-and-mail-content-integration.md).

## Session 476 — current-head Jobs Data API reachability and relay verification (12 December 2026)

The exact current PR #32 HEAD `c94a2bd72fea91879faa2845c549384d12e493fc` passed Actions `48956124042`. The row-free anonymous probe confirmed nine Jobs Data API routes/projections return HTTP 200 and a negative-control route returns HTTP 401. Relation checks used HEAD/limit=0; the RPC query was unique/no-match; no row values were read. This confirms reachability but not security acceptance. PR #33's exact current head also passed Actions `48591652171`; its mail-content source controls were reviewed, but the PR remains non-mergeable on a stale base. External/partner consumers remain unknown. The migration list is empty and the current runtime lacks CLI/PostgreSQL tooling for the authoritative schema-only baseline. No production changes. See [Session 476 report](session-reports/SESSION-2026-12-12-476-senior-B2G9-3-jobs-api-live-reachability-and-relay-verification.md).

---

## Session 475 — object-level least-privilege disposition (12 December 2026)

Read-only Supabase pg_catalog review enumerated 104 non-owner MAINTAIN ACL tuples across public/jobs and the exact anon/authenticated public objects affected. It separated 12 additional postgres self-grantee defaults from 48 provider-owned supabase_admin public defaults, and identified the existing broad anon/authenticated defaults for future public objects. Object-level dispositions and an approval-gated migration/rollback runbook are recorded. No production changes; F9.3-007/010/011 remain open. See [Session 475 report](session-reports/SESSION-2026-12-12-475-senior-B2G9-3-object-level-least-privilege-disposition.md).

---

## Session 474 — ACL/default-privilege reconciliation (12 December 2026)

Session 474 compared the 28-Nov snapshot's direct grants and default privileges to live PostgreSQL 17 ACLs. All 777 snapshot table/sequence privilege tuples, 7 schema ACL tuples, 29 function EXECUTE tuples and 47 Postgres-owned default-privilege tuples exist live. There are 104 additional MAINTAIN tuples: service_role on 27 Jobs relations and 27 public tables; anon/authenticated each on 25 public tables (all RLS-enabled and including mail_log, push_log and push_subscriptions). The snapshot also excludes 48 supabase_admin default ACL tuples. No production change. F9.3-010/011 remain open. See [Session 474 report](session-reports/SESSION-2026-12-12-474-senior-B2G9-3-acl-and-default-privilege-reconciliation.md) and Session 473 baseline manifest.

---

## Session 473 — production migration-baseline structural reconciliation (12 December 2026)

Session 473 compared the 28-Nov production-catalogue snapshot with the current live public/Jobs catalogue. Bounded structural parity: 46 tables, 8 views, 7 sequences (61 relations); all 46 table column-name sets/counts; 9 function identity signatures; 45 policy identities; 161 constraint names; 17 explicit indexes; 46 RLS-enabled table identities; and four application triggers match. The snapshot is not a historical migration chain; it explicitly excludes provider-managed extension objects and `supabase_admin` default ACLs. Its 220 GRANT statements / 2 REVOKEs were not ACL-reconciled. Production migration registry remains absent; no production mutation. F9.3-010 remains open. See [Session 473 report](session-reports/SESSION-2026-12-12-473-senior-B2G9-3-production-baseline-structural-reconciliation.md) and [baseline recovery manifest](PRODUCTION_MIGRATION_BASELINE_RECOVERY_MANIFEST_SESSION473_2026-12-12.md).

---

## Session 472 — Jobs API consumer and migration-baseline reconciliation (12 December 2026)

PR #32 remains OPEN/DRAFT/UNMERGED; Session 472 started at `0eca60ea4db8ad2d30570bb61f3da74bf42e7f1d`, main docs commit `1ef2034357a5a6d6fba87369f3aa9a55bc9c7f07`, relay alignment commits `79e732bc851fdb7d616e7bfd3e6deaac368eec28` and `9181133e96bb27ed1cb1ccbca8e0c8ad35c06ca5`; re-fetch live PR head before next write. PR #33 remains OPEN/DRAFT/UNMERGED with stale base and was not modified. Session 472 reused Session 471's exact row-free anonymous HTTP proof, completed the next bounded first-party consumer and read-only catalogue/migration-history delta, and reconciled the earlier curated-v2 vs private/static-only design conflict. First-party Jobs search uses generated static JSON; external/partner API consumers remain UNKNOWN. Production has 54 public/jobs relations, 9 functions and 45 policies; the Jobs schema has 19 tables and 8 legacy views, with anon/auth SELECT on three tables and all eight views. Production migration registry remains absent; no production change. B2G-9.3 remains open. See [Session 472 report](session-reports/SESSION-2026-12-12-472-senior-B2G9-3-jobs-api-consumer-and-migration-baseline-reconciliation.md).

---

## Session 471 — Jobs API anonymous HTTP confirmation and probe hardening (12 December 2026)

PR #32 remains OPEN/DRAFT/UNMERGED; the tested source candidate was `57337afe570dbbb036b3dd84ecc20cf457a06170`. Session 471 confirmed anonymous Jobs Data API reachability with Actions `48646292140`; it also corrected an earlier probe that had returned one projected sample row from three relations. The new HEAD/limit=0 probe passed exact-SHA Actions `48949985733`: nine anonymous route/field/RPC checks HTTP 200, negative control HTTP 401, no relation rows returned. This confirms exposure, not a breach or security pass. F9.3-007 and F9.3-011 remain open; production migration baseline F9.3-010 remains open and blocks DDL. PR #33 remains open/draft with stale base; no production or PR lifecycle mutation. See [Session 471 report](session-reports/SESSION-2026-12-12-471-senior-B2G9-3-jobs-api-http-validation-and-probe-hardening.md).

---
## Session 470 — Jobs API anonymous access and probe preparation

PR #32 remains OPEN/DRAFT/UNMERGED. Its latest source/workflow candidate is `42b0f3a663f63349aeb0e65bb105b0c14786da70`; subsequent relay-record commits are documentation-only. Re-fetch the live PR head before any future write. Session 470 extends the Jobs API review: anonymous PostgreSQL role simulation sees 215 source rows, 7 published notices and 1 live-version row; source and notice table grants include operational column access beyond the curated public projections. First-party search remains static `/jobs/search.json`; external consumers remain unknown. A row-safe HTTP probe is committed but no run/status exists for this candidate, so HTTP remains NOT RUN. Production migration registry remains empty; no database/production change. F9.3-007 PARTIAL/OPEN, F9.3-011 OPEN, F9.3-010 OPEN. See [Session 470 report](session-reports/SESSION-2026-12-11-470-senior-B2G9-3-jobs-api-anon-access-and-http-probe.md).

---

Exact PR #32 head 83859da0965493a20e924cbc4a11af2e7669e268 passed Actions [48632752034](https://github.com/eduapexia-hub/apexia/actions/runs/48632752034). Security Advisor maps anon-executable jobs.search to /rest/v1/rpc/search and flags eight SECURITY DEFINER Jobs views. Design recommends keeping operational jobs private and continuing static /jobs/search.json for first-party public discovery. External consumers unknown; migration registry empty; no production changes. F9.3-007/011 remain open. See [design](JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md).

---

## Session 468 — Jobs Data API reachability and least-privilege review

Owner-confirmed Data API settings include the `jobs` schema. Read-only PostgreSQL catalogue/role simulation confirms anon/auth SELECT on all eight owner-privileged Jobs views and anon/auth EXECUTE on SECURITY DEFINER `jobs.search(text)`; a blank anon search returns 40 rows. Direct client DML on the audited 19 base tables/8 views is denied. The view projections include authority contact/notes fields and enabled source/watch configuration. First-party Jobs search inspected here uses static JSON; external consumers are unknown. No HTTP request or production change. F9.3-007/011 remain open; see [Session 468 report](session-reports/SESSION-2026-12-11-468-senior-B2G9-3-jobs-api-object-reachability.md).

---

## Session 467 — source remediation and exact-head validation

PR #32 (OPEN/DRAFT/UNMERGED) now includes alert-disclosure correction, mail retry/quota reservation candidate, push unsubscribe/rate-limit candidate, targeted mail/push registry ACL revocations and mail/push CI coverage. Exact-head Actions [48547797519](https://github.com/eduapexia-hub/apexia/actions/runs/48547797519) passed all steps on `2032052718d0a5e3503beadf8e74b1b731bf36d0`. The two SQL files are hand-authored, unapplied candidates—not CLI-generated or clean-Postgres/concurrency tested. Production services are unchanged and lack their dependencies. B2G-9.3 remains open; see [Session 467 report](session-reports/SESSION-2026-12-10-467-senior-B2G9-3-scheduled-alert-truthfulness-remediation.md).

---

# Project control centre — start here

## Session 498 — live PR/configuration and relay reconciliation (15 December 2026)

The latest PR #32 HEAD, exact workflow result, Supabase key/migration metadata, Data API configuration gaps and canonical-manual mirror mismatch are reconciled in the [Session498 report](session-reports/SESSION-2026-12-15-498-senior-b2g93-live-head-config-and-relay-integrity.md). Integrated Actions 49592702433 passed 5/6 on the starting HEAD; follow-on run 49596834780 on the ending HEAD failed at preflight because both Variables were empty and no request was sent. Session468's owner evidence confirms `jobs` is exposed; `net`/`extensions` and external consumers remain unresolved. F9.3-011/010/007 remain open in their distinct scopes; M5 not accepted, M6 closed, B2-F G-11 deferred.

## Session 497 — extension function-level EXECUTE matrix (15 December 2026)

Session497 completed the read-only 76/76 extension-routine EXECUTE matrix and documented schema USAGE, role and owner boundaries. It did not establish managed API exposure or external consumers, did not claim HTTP reachability, and did not change production privileges. See the [Session497 report](session-reports/SESSION-2026-12-15-497-senior-b2g93-extension-function-execute-matrix.md) and [76-routine matrix](POSTGRES_EXTENSION_FUNCTION_EXECUTE_MATRIX_SESSION497_2026-12-15.md).

---

## Canonical senior-developer entry points

1. **`/ApexJobMasterGPT.md`** — mandatory operating instructions, takeover bootstrap, scope lock, approvals, exact-SHA tests and relay.
2. **`M5_M6_MASTER_EXECUTION_PLAN.md`** — consolidated M5 R0–R11 and B2G-7/8/9 sequence, F9.3 scope classification, M5 acceptance and proposed M6 WBS.
3. **`CURRENT_STATE.md`** — newest verified checkpoint; re-fetch live metadata.
4. **`ACCEPTANCE_GATES.md`, `BLOCKERS.md`, `DECISIONS.md`** — gate status, blocker relevance, approvals and qualifications.
5. **`WORK_REGISTER.csv`, `EVIDENCE_INDEX.md`, `SESSION_LOG.md`** — active tasks, evidence and chronology.
6. **`session-reports/README.md`** — report index; read newest report and follow only direct links.
7. **`IDENTIFIER_COLLISIONS.md`** — legacy duplicate decision/work IDs; use exact title/date until references are safely reconciled.

## Publication and mirror status

The repository-root `/ApexJobMasterGPT.md` v3.0 remains canonical. Session498 found that its Library mirror was stale (159 lines versus 326 in the repository copy), despite Session497 reporting an exact match. A replacement was attempted but not completed; the Library mirror remains stale. Until a later senior completes the replacement and verifies the full text by fetching it back, all seniors must use the repository-root manual at the current PR #32 head. The manual and control-centre changes remain on PR #32's stacked draft branch, not on the default branch; no merge or publication to production/default branch occurred.

## Takeover principle

Do not restart from chat history or old branch names. Verify live branch/PR/head, read latest checkpoint and report, reuse frozen baselines and execute only the next registered delta. A new finding must be classified before it expands the active milestone. One coherent update per meaningful session; preserve historic reports and owner decisions. Full rules: root `ApexJobMasterGPT.md` §§1–13.

## Current milestone truth

B2G-9.3 is OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS for development progression only under D-B2G-036; B2G-9.4 is complete at the exact candidate recorded by Session480; B2G-9.5 is owner-accepted with qualifications under D-B2G-038; B2G-9.6 is technically complete with qualifications. PR #32 remains OPEN / DRAFT / UNMERGED at the Session498 ending HEAD `22dd7e295810199ece41f6263529bb093c7bd2e9`. Current integrated Actions [49592702433](https://github.com/eduapexia-hub/apexia/actions/runs/49592702433) passed 5/6 jobs; the anonymous Data API job stopped before HTTP because its required Actions Variables were missing, and no request was sent. Follow-on run [49596834780](https://github.com/eduapexia-hub/apexia/actions/runs/49596834780) on the ending HEAD failed preflight with both Variables empty and no HTTP request sent. Historical row-free Jobs API reachability remains evidenced by Actions [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926), but full hostile-path/security acceptance remains open. Session497 completed the 76-routine extension EXECUTE matrix; owner evidence from Session468 confirms `jobs` is exposed, while `net`/`extensions` exposure, per-function settings and external RPC consumers remain unverified. F9.3-011 remains OPEN; F9.3-010 remains a hard blocker for production DDL/ACL/RPC because the authoritative schema-only migration baseline/provenance is absent; F9.3-007 remains security-open. The primary Supabase project is ACTIVE_HEALTHY / PG17.11; its migration list is empty, a legacy anon key exists, and no modern `sb_publishable_` key was returned. The validation project is inactive and was not restored. B2G-8.3 separately remains OPEN; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED; M5 is NOT ACCEPTED; M6 is CLOSED / NOT ELIGIBLE. See the [Session498 report](session-reports/SESSION-2026-12-15-498-senior-b2g93-live-head-config-and-relay-integrity.md). Production changes, credentials, merge and paid resources remain approval-gated.

---

## Session 466 — scheduled production runtime reconciliation

Four active production Cron jobs target the old deployed mail/push functions (mail v4; push v3). Twelve retained matched instant-mail and twelve push-news responses reported zero sends; current production has one profile with no alert email and zero push subscriptions. Current push unsubscribe UI does not match deployed v3; branch push source depends on a missing production rate-limit RPC/table. Mail cross-day retry and global cap remain blockers. Eight SECURITY DEFINER views in the `jobs` schema require bounded API/security review; anonymous HTTP exposure is not proven. No production mutation. B2G-9.3 remains open; see [Session 466 report](session-reports/SESSION-2026-12-10-466-senior-B2G9-3-extended-production-and-scheduled-runtime-reconciliation.md).

---

## Session 463 — exact-head CI pass; production mail blockers remain

PR #30 remains OPEN/DRAFT/UNMERGED. The tested source/workflow candidate was `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5`; exact-head Actions run [48504464082](https://github.com/eduapexia-hub/apexia/actions/runs/48504464082) completed SUCCESS: mail-lifecycle and web-regression jobs passed, including TypeScript, production build and B2G-8.3–8.6 regression suites. Read-only production inspection confirms mail-lifeline v4 is old, mail_log RLS/no policies and broad anon/auth grants, public SECURITY DEFINER mail_sent_today, empty migration listing and inactive validation project. New P1 F9.3-009: prior-day failed retry retains old created_at and is omitted from subsequent current-day quota counts. The tested source/workflow candidate was `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5`; exact-head full CI run 48504464082 passed on that SHA. Session 463 project-control/report updates were committed afterward as documentation-only changes (first docs commit `d7dade52eaa6d581947eb813073c1360d11818ec`); no application-source changes followed the tested candidate. Fetch the live PR head before any further commit.

No production mutation; B2G-9.3 remains open.

---

## Session 462 — full automated gates pass; production blockers confirmed

Exact CI run [48502085319](https://github.com/eduapexia-hub/apexia/actions/runs/48502085319) SUCCESS: 61 Node assertions, Deno 19/19 including Supabase JS query-builder tests, TypeScript, production build/static export, B2G-8.3 through B2G-8.6 regression suites. Read-only production audit confirms mail-lifeline still deployed v4 with old behavior; mail_log broad anon/auth grants and no RLS policies; mail_sent_today SECURITY DEFINER callable by anon/auth. Production migration list empty; validation project inactive. No production mutation. B2G-9.3 remains not accepted/sealed pending reviewed security, deployment, cap, pending recovery, retention/data-rights/export-delete and manual/device/a11y.

---

## Session 462 — expanded automated validation passed

Actions [48500854617](https://github.com/eduapexia-hub/apexia/actions/runs/48500854617) SUCCESS at exact source/workflow SHA `aead21f`: Node truthfulness guard 61 assertions; Deno mail lifecycle/fake-client 16/16; npm ci, TypeScript and production build/static export (1,300 pages); B2G-8.3/8.4/8.5/8.6 regression suites all passed. Remaining blockers are deployed Supabase/provider/security, global cap concurrency, stale pending/reconciliation, retention/data-rights/export-delete and real browser/device/assistive-tech. B2G-9.3 remains open/not sealed.

---

## Session 462 final-head CI confirmation

The exact final PR #30 HEAD `165f021175556d2840549bbc3714fa20cd5849b6` passed focused Node + Deno CI (run [48500453846](https://github.com/eduapexia-hub/apexia/actions/runs/48500453846)). Post-source commits were documentation/report-only. B2G-9.3 remains open: full build, deployed Supabase/provider, global cap, pending recovery, retention, data-rights/export-delete and manual/device/a11y gates remain.

---

## Session 462 — B2G-9.3 current position

The mail-log claim/retry/finalization module and fake-client tests are committed. Focused CI run [48500203820](https://github.com/eduapexia-hub/apexia/actions/runs/48500203820) passed on exact candidate `5eb86c6`: Node 22 repository truthfulness guard (61 assertions) and Deno 2 lifecycle/mail-log tests. This does not validate deployed Supabase query/RLS behavior or full project build/runtime. Daily-cap concurrency, stale-pending recovery, provider reconciliation, retention, data-rights/export-delete and device/accessibility gates remain open. B2G-9.3 is not accepted or sealed. See Session 462 report.

---

## Session 461 exact test result

The focused Deno 2 mail lifecycle helper workflow passed on exact candidate `acdd1501f239435e774f5bb074c5f6f3ad11ebca` (Actions run 48499107776). This is a narrow helper-test pass, not adapter, deployed mail or overall B2G-9.3 acceptance. Daily cap concurrency, stale pending recovery, retention and data-rights remain open.

---

## Session 461 — B2G-9.3 current position

Mail-lifeline delivery-state and daily-cap count validation source corrections are committed; a focused Deno 2 PR workflow has been added. Exact workflow execution is pending. The daily cap remains per-invocation (not atomic across concurrent invocations), stale pending recovery and provider-finalization reconciliation are open, and retention/data-rights/export-delete plus deployed/manual acceptance remain unverified. B2G-9.3 is IN PROGRESS / NOT ACCEPTED / NOT SEALED. See Session 461 report, CURRENT_STATE, BLOCKERS and ACCEPTANCE_GATES.

---

## Session 459 ACL provenance clarification

The restrictive B2F ACL migration is explicitly validation-project-only and not approved for production; it is not a production baseline. Live mail_log RLS/no policies, broad anon/auth grants and publicly executable SECURITY DEFINER aggregate RPC are recorded as a bounded least-privilege review, not proof of recipient-row exposure. No production change was made.

---

## Current project checkpoint — Senior Session 459 (2026-12-10)

- **B2G-9.3:** IN PROGRESS / NOT ACCEPTED / NOT SEALED. Session 459 performed bounded read-only live mail-log ACL/RLS inspection and retrieved deployed mail-lifeline v4 source. RLS is enabled with no mail_log policies, but anon/authenticated have broad table grants; this is not proof of direct row exposure. Deployed instant/digest source marks pre-send log inserts as sent by default and does not update failures, creating retry/daily-cap correctness risk. New F9.3-008 remains open. See Session 459 addendum and report.
- **PR #30:** OPEN / DRAFT / UNMERGED at starting head `d36968f3d5b011ec3d8563aa81b259a52dbc6279`; session documentation commits follow.
- **Validation:** exact-head Actions/status results empty; Node/TS/build/tests/browser/device/a11y/mailbox/provider/export-delete remain NOT RUN. No database/function/ACL/production mutation.
- **B2G-8:** PR #29/B2G-8.3 remains separate and open. **B2-F G-11:** DEFERRED. **M5:** NOT ACCEPTED. **M6:** CLOSED / NOT ELIGIBLE.

---

## Current project checkpoint — Senior Session 455 (2026-12-10)

- **B2G-9.3:** IN PROGRESS / NOT ACCEPTED / NOT SEALED. Session 455 refined local-data lifecycle and profile-schema provenance, corrected a stale local-store sync comment and extended the guard. See `docs/b2g/B2G-9.3_SESSION455_SOURCE_LIFECYCLE_RECONCILIATION_2026-12-10.md` and Session 455 report.
- **PR #30:** OPEN / DRAFT / UNMERGED; Session 455 starting head `d78ebb47a910d3a0e774ef83993866e84e5240ff`; source commits `b9243f86fd663f7d3c1e45f1ab9cc6402703d124` and `73e49f9a8807b0e49f2f101d3c95f9864cd9666a`; control/report commits follow on the same isolated branch.
- **Validation:** no PR-head workflow runs or status records returned; repository Node guard/TS/build/tests/browser/device/a11y/deployed/mailbox validation NOT RUN.
- **B2G-8:** separate PR #29/B2G-8.3 remains open; B2-F G-11 deferred; M5 not accepted; M6 closed.

---
## Current project checkpoint — Senior Session 448 (2026-12-10)

- **B2G-9.3:** IN PROGRESS / NOT ACCEPTED / NOT SEALED. Session 448 prepared a documentation-only push-retention and operational data-rights workflow proposal after rechecking PR #30 source and Contact route. No retention period or contact address invented; no data/production mutation. See `docs/b2g/B2G-9.3_PUSH_RETENTION_AND_DATA_RIGHTS_WORKFLOW_PROPOSAL_SESSION448_2026-12-10.md` and Session 448 report.
- **PR #30:** OPEN / DRAFT / UNMERGED at `58b061bf34a73c2030801bb02c755a6bf44b24a9` at bootstrap; exact-head Actions run/status queries returned zero records, not passes.
- **B2G-8:** PR #29 remains a separate open workstream; B2G-8.3 remains NOT SEALED; 8.4–8.6 remain owner-sealed with qualifications.
- **B2-F G-11:** DEFERRED. **M5:** NOT ACCEPTED. **M6:** CLOSED / NOT ELIGIBLE.
- No application/SQL/DB/schema/auth/RLS/Edge Function/production/Actions/deployment/billing/merge changes in Session 448.

---

## Current project checkpoint — Senior Session 445 (2026-12-10)

- **B2G-9.3:** IN PROGRESS / NOT ACCEPTED / NOT SEALED. Session 445 mapped account/local data, IPAPI location, Admin PIN, push subscription lifecycle and policy export/delete claims. See `docs/b2g/B2G-9.3_ACCOUNT_DATA_AND_PRIVACY_LIFECYCLE_INVENTORY_SESSION445_2026-12-10.md` and [Session 445 report](session-reports/SESSION-2026-12-10-445-senior-B2G9-3-account-data-and-push-lifecycle-inventory.md).
- **B2G-9.2:** narrowly reopened for F9.3-005 only; D-B2G-035 qualified seal otherwise preserved. Session 444 copy correction/source assertions remain unexecuted by repository Node runtime.
- **B2G-8:** PR #29 remains OPEN/DRAFT/UNMERGED. B2G-8.3 remains IN PROGRESS / NOT SEALED; 8.4–8.6 owner-sealed with qualifications.
- **B2-F G-11:** DEFERRED. **M5:** NOT ACCEPTED. **M6:** CLOSED / NOT ELIGIBLE.
- No source/DB/auth/RLS/production/Actions/deployment/billing/merge changes in Session 445.

---
## Current checkpoint — Senior Session 443 (2026-12-10)

**B2G-9.2 owner-approved sealed with qualifications; B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Session 443 read-only source audit documented P1 privacy/security/truthfulness issues (IPAPI location disclosure/retention, plaintext local Admin PIN, push subscription lifecycle/retention, privacy policy sync/export/delete claims, push UI vs disabled delivery) and P2 responsive/accessibility/deployed-config validation gaps. No app/runtime/live DB changes. See Session 443 report, BLOCKERS, ACCEPTANCE_GATES and CURRENT_STATE. Next: bounded remediation, owner-safe privacy/security proposals, correct confirmed copy, exact-candidate and manual accessibility/responsive validation.

---
## Current checkpoint — Senior Session 442 (2026-12-10)

B2G-9.2: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS under D-B2G-035. B2G-9.3 is NEXT / RELEASED. The seal is bounded to Sessions 440–441 truthfulness corrections and source-guard coverage. Full claim inventory, repo Node script execution, exact checkout TS/build/regressions, browser/device/service runtime and privacy clearance remain qualifications, not passes. IPAPI city/region, admin PIN and push-subscription retention/deletion are 9.3 entry gates. See Session 442 report, D-B2G-035 and CURRENT_STATE.

Next: begin B2G-9.3 privacy/security/responsive/accessibility review. Exact-SHA regression validation remains B2G-9.4. Do not reopen sealed 9.1 or 8.4–8.6 absent concrete regression.

---
## Current checkpoint — Senior Session 440 (2026-12-10)

B2G-9.1 is **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS** (Session 439 / D-B2G-034). B2G-9.2 is **IN PROGRESS / NOT SEALED**. Session 440 corrected false claims in TestPlayer answer persistence, Tests page exam-hall equivalence and account-sync, and onboarding update/email-alert copy; added a deterministic source assertion and package command; escalated IP-derived city/region handling to 9.3 privacy/security review. No test script execution, TypeScript/build, browser/device, email/Supabase runtime or privacy review is claimed. See [Session 440 report](session-reports/SESSION-2026-12-10-440-senior-B2G9-2-truthfulness-audit-and-copy-corrections.md) and CURRENT_STATE.

Next: finish inventory-driven claim audit, exact-candidate script/build/regression validation, then prepare a qualified 9.2 exit matrix. Do not reopen sealed 9.1 or 8.4–8.6.

---

## Current checkpoint — Senior Session 425 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED. Review/disposition coverage is 147/147 LOW-confidence semantic rows and 95/95 lexical-only exam-post rows. This is not acceptance; partial and unresolved source/title mappings remain.

- Semantic ledger: 525 rows / 28 columns (Session 424: 86 source reviews; Session 425: 61).
- F07 ledger: 59 rows / 132 columns (Session 424: 32 annotations; Session 425: 10; 41 unique F07 rows annotated).
- Historical exact-cycle/notice-unbound denominator: 37/59; 37x12 gap-candidate ledger maps every gap.
- F07 canonical role proposal: 59 rows / 18 columns, one-to-one with all legacy F07 edges, exact zero-based JSON pointers. 35 OWNER_DECISION_READY; 24 HOLD_SOURCE_OR_IDENTITY_GAP; all 59 PROPOSED_NOT_APPLIED.
- Owner approval packet: `docs/b2g/B2G-9.1_F07_OWNER_APPROVAL_PACKET_SESSION425_2026-12-09.md`. It requests a decision only on the 35 ready rows and excludes the 24 held rows.
- Read ApexJobMasterGPT.md v2.0, archive README, latest reports, current controls, D-B2G-031, B2G-7.3 and B2G-1 F07 contracts. J-SOURCE-003 remains READY but has no junior assigned; no junior work started.
- Final tested candidate before the latest proposal/readiness-only updates: `9f334a4487cc1866fb48807c65246ef8b7bee41a`; push #48260610123 and PR #48260617457 PASS. Latest validator now also checks 18 columns, exact pointers and 35/24 readiness and requires a fresh exact-head run.
- PR #28 remains OPEN / DRAFT / UNMERGED.
- See [Session 425 report](session-reports/SESSION-2026-12-09-425-senior-B2G9-1-low-confidence-and-cycle-gap-disposition.md).

Next: validate the final 18-column role proposal, obtain owner decision on the 35 ready rows, finish remaining cycle/source adjudication, verify seven notice PDF bodies/hashes and arrange independent review. B2G-9.0 qualified seal and B2-F G-11 deferred status remain unchanged; M5 remains unaccepted and M6 ineligible.

---

## Current checkpoint — Senior Session 424 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED. Session 424 added 86 primary-source source-review annotations across the 525-row semantic ledger (now 24 columns) and 32/59 F07 exam-authority annotations (now 128 columns). The 37 exact-cycle/notice-unbound F07 rows remain unbound; no canonical cycle IDs or relations were created.

Evidence strengthened:
- WBPRB official mandate supports 20 of 24 mixed-family authority-post rows; fire-service and Probation-cum-After Care Officer rows remain unresolved under that mandate.
- WBBPE official notices support six primary/primary-special-education post rows; five secondary/upper-primary/higher-secondary/Clerk/Group-D rows are WBBPE-scope mismatch candidates with WBSSC evidence; Headmaster and Librarian remain unresolved.
- PSC issuer-hosted notices support Clerkship 2023, Food SI 2018, ICDS 2019, Miscellaneous Services 2023, MVI 2018, Fire Operator 2018 and Forest Service 2018. Other post/service matches are marked exact, partial or still unresolved without over-normalising.
- High Court's official 2024 LDA notice explicitly uses Formflix for e-admit cards; Formflix is a portal, not conducting authority. This is a canonical role-correction candidate, not applied.
- WBMSC statutory remit and utility employer/cycle distinctions are carried forward; official WBMSC original ad recovery remains open.

The original 147 LOW-confidence rows remain the denominator; 86 received Session 424 source review, 61 remain untouched. Of 95 lexical-only exam-post rows, 49 received Session 424 review and 46 remain untouched. These are review counts, not acceptance counts.

Updated deterministic validator requires semantic 525x24 / 86 source-reviewed and F07 59x128 / 32 source-reviewed, preserves 37 exact-cycle gaps and asserts no unapproved cycle rows. Exact-head push run 48258423163 and PR run 48258434055 both PASS at `1af433b3e179e231cd02147022a7ef8315bf98a2`.

No canonical relation/role/identity/cycle mutation, DB write, deployment, billing or PR merge. PR #28 remains OPEN/DRAFT/UNMERGED. See [Session 424 report](session-reports/SESSION-2026-12-09-424-senior-B2G9-1-primary-source-cycle-and-authority-reconciliation.md). B2G-9.0's qualified seal and B2-F G-11 deferred status remain unchanged.

---

## Current checkpoint — Senior Session 423 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED. Session 423 reverified the official Government of West Bengal Co-operation Department Rules 104A–106 and 152, strengthening the statutory distinction between co-operative-society recruitment/WEBCSC and the municipal commission. F07 #5 now has append-only first-party statutory evidence; official webcsc.org notice originals and exact bank/post/cycle mapping remain open. F07 is 59 rows / 124 columns with 37 exact-cycle/notice-unbound edges unchanged.

Added a 525-row / 12-column proposal-only remediation register: 53 alias duplicate candidates, 36 contradiction/scope candidates, 10 eligibility relation-type candidates, six unsupported PSC-SAE holds, five conflicting route reviews, 95 lexical-only source reviews and 320 other scoped source reviews. Every row remains PROPOSED_NOT_APPLIED. Added a deterministic Node 22 GitHub Actions validator; exact-head push run 48257054400 and PR run 48257067941 both PASS at `bb2b562970a8e106c682e71c064c4c54dbe2f5ca`. The gate verifies source snapshot and audit-artifact integrity only, not semantic source truth or application runtime.

The seven notice-vacancy metadata rows remain PASS, but PDF body/hash verification is still open. No canonical relation/identity/cycle changes, database writes, deployment, billing or PR merge. PR #28 remains OPEN/DRAFT/UNMERGED. See [Session 423 report](session-reports/SESSION-2026-12-09-423-senior-B2G9-1-cooperative-rules-and-reconciliation-integrity.md). B2G-9.0's qualified seal and B2-F G-11 deferred status are unchanged.

---

## Current checkpoint — Senior Session 422 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED. Session 422 strengthened F07 #5: official UDMA Order 127(Law) confines WBMSC recruitment remit to ULBs, Development Authorities and UDMA organisations; issuer-authored WEBCSC 2025 advertisement copies identify separate co-operative bank/society recruitment. F07 #23 current HRB official host and six post families were reverified from the Board's archive; historical hrb.wb.gov.in alias remains unproven. F07 #24 wbhrb.in remains unresolved. F07 crosswalk now 59 rows / 120 columns, 3 Session 422 rows annotated, 56 not reverified; 37 exact-cycle/notice-unbound unchanged. Six HRB authority-post rows refined in the 525-edge semantic audit. No canonical changes, cycle IDs, tests/build/Actions, DB changes or deployment.

---

## Current checkpoint — Senior Session 421 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED on PR #28 OPEN/DRAFT/UNMERGED. Session 421 added a 525-row / 20-column semantic triage inventory for all 380 authority-post and 145 exam-post legacy edges. The inventory distinguishes employer, recruiter/conducting body, portal, legacy host, eligibility-test and post-family semantics; it does not mutate canonical relations. Structural uniqueness/orphan results are inherited from Session 419. High-confidence exceptions include 53 exact alias-duplicate edges (46 PSC legacy host + 7 WBSSC old host), 12 DLSA/WBSLSA-to-Panchayat contradictions, two WBERC utility-employer contradictions, eight non-Group-D WBGDRB edges and two WBSSC post-family contradictions. 37 of 59 F07 edges remain unbound to exact cycle/notice. The 95 exam-post lexical text matches are not source verification. No canonical changes, tests/build/Actions, DB changes or deployment.

---

## Current checkpoint — Senior Session 420 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED. Session 420 reconciled all seven existing notice-vacancy links: each resolves by notice_key and vacancy_slug, with exact title, source URL, start date and memo matches. Two Purulia CMOH records share a notice slug but are safely distinguished by separate notice_key values. The four recruitment-to-application-window mappings are expected under the build contract; no taxonomy blocker remains. PDF bodies and hashes were not independently verified; no canonical relation or vacancy-post changes. B2G-9.0 D-B2G-031 remains untouched; B2-F G-11 deferred; M5 not accepted; M6 ineligible.

---

## Current checkpoint — Senior Session 419 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, PR #28 OPEN/DRAFT/UNMERGED. Session 419 added a 525-row structural inventory of the 380 authority-post and 145 exam-post legacy relations: all endpoints resolve and all pairs are unique on the exact reviewed snapshot, but semantic/cycle scope remains unreviewed. F07 #37 has official Development Authority statutory-route support for WBMSC SAE recruitment; the MKDA Advt. 17/2025 copy remains secondary-hosted. F07 #48 remains unresolved; PSC JE Advt. 09/2022 is not SAE. The F07 crosswalk is 59 rows / 116 columns; #37/#48 annotated, 57 not reverified, and 37 exact-cycle/notice-unbound remain. No canonical/app/DB changes or tests/Actions/build/runtime were performed. B2G-9.0 qualified owner seal D-B2G-031 unchanged; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Current checkpoint — Senior Session 391 (2026-12-09)

B2G-9.0 inventory/traceability technical gate is COMPLETE WITH QUALIFICATIONS — READY FOR OWNER ACCEPTANCE. Evidence: 732 sitemap URLs / zero duplicates; 688 Jobs URLs exactly match generated Jobs HTML targets; 44 app URLs exactly match allowlist; search 662 rows / 659 distinct URLs / zero missing targets; 38 app source entries, 38 separate Life routes, 40 components, 22 state surfaces and 16 findings. Every surface has a Senior B2G-9.4 test owner. No 9.0 tests or runtime checks were run. Per-path Next export artifact not retained; TestPlayer autosave wording, IP lookup, admin PIN boundary and push retention remain follow-ups. B2G-9.1 gated pending owner disposition. B2G-8.6 D-B2G-030 unchanged; B2G-8 overall NOT SEALED; B2-F G-11 deferred; M5 NOT ACCEPTED; M6 ineligible.

---

## Current checkpoint — Senior Session 390 (2026-12-09)

B2G-9.0 remains IN PROGRESS / PARTIAL. A 12-row client state/persistence inventory now documents localStorage profile/follows/progress/history, language and push dismissal; browser PushManager; Supabase profile/push interactions; and LiveBoard sessionStorage snapshot. A candidate TestPlayer “auto-save” copy mismatch and optional IP city/region lookup are logged for later B2G-9.2/privacy review. No code fix. Route/search/sitemap subchecks remain recorded; complete UI consumer, storage caller/deletion, privacy, source/freshness/learning, shared component and orphan/test-owner traceability remains open. B2G-9.1 gated. B2G-8.6 qualified seal D-B2G-030; B2G-8 overall and M5 not accepted; B2-F G-11 deferred; M6 ineligible.

---

## Current checkpoint — Senior Session 389 (2026-12-09)

B2G-9.0 remains IN PROGRESS / PARTIAL. Search index 662 rows / 659 distinct URLs, all generated targets present; four register rows share one route and seven notice fragments map to vacancy details. Sitemap 732 URLs / 688 Jobs URLs, zero duplicates, all Jobs targets present; 44 non-Jobs Next routes need build-output mapping. Full UI/data/source/freshness/learning/saved-state/component/PWA/error/orphan traceability remains open; 9.1 gated. B2G-8.6 remains SEALED WITH QUALIFICATIONS; B2G-8 overall and M5 NOT ACCEPTED; B2-F G-11 deferred; M6 ineligible.

---

## Current checkpoint — Senior Session 388 (2026-12-09)

B2G-8.6 is SEALED WITH QUALIFICATIONS under D-B2G-030. B2G-9.0 remains IN PROGRESS / INVENTORY PARTIAL on PR #27. Current exact source tree has 37 app page entries + one JSON route handler; sitemap has 732 URLs / 688 Jobs URLs; Jobs search index has 662 rows / 659 distinct URL strings / seven notice fragments. A 38-row source route inventory CSV is committed. Full dynamic URL, search target/duplicate, shared component, saved-state/storage, PWA/error and orphan-consumer traceability remains open; B2G-9.1 gated. B2G-8 overall and M5 remain unaccepted; B2-F G-11 deferred; M6 ineligible.

---

## Current checkpoint — Senior Session 387 (2026-12-09)

B2G-8.6 is SEALED WITH QUALIFICATIONS — OWNER ACCEPTED under D-B2G-030. B2G-9.0 is IN PROGRESS on isolated branch `senior/b2g90-product-surface-inventory-2026-12-09`, draft PR #27 stacked on PR #26. Initial read-only source map is in Session 387; complete 37-route/sitemap, search/detail/learning/saved-state/PWA/error consumer traceability and orphan inventory remain open. No application or canonical data changes. B2G-9.1 remains gated; B2G-8 overall and M5 remain unaccepted; B2-F G-11 deferred; M6 ineligible.

---

## Current checkpoint — Senior Session 386 (2026-12-09)

B2G-8.6 is **SEALED WITH QUALIFICATIONS — OWNER ACCEPTED** under D-B2G-030. Exact candidate `7b0470bccd369ee39c94a87cedd1973391d5e787`; [Actions run 48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428) SUCCESS (14/14 steps; 62/62 explicit tests). Static audit: 2,024 HTML, 67 JS, 1 CSS, 0 missing local refs. Admin JS chunk warning remains (1,911,989 raw / 773,993 gzip / 692,283 Brotli). No-JS browser, fresh CWV/HTTP, Android/browser install, rendered accessibility/zoom/keyboard/screen-reader, offline/API retry/storage/worker/push/deep-link checks remain NOT RUN. Network-only worker; no Cache Storage content reads/writes; offline cache N/A.

**Next: B2G-9.0 Product Surface Inventory and Traceability — START AUTHORIZED.** B2G-8 overall remains NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. PR #25/#26 remain OPEN/DRAFT/UNMERGED; no merge/deployment. See Session 386 and D-B2G-030.

---

## Current checkpoint — Senior Session 385 (2026-12-09)

B2G-8.6 automated technical gates are COMPLETE / PASS WITH QUALIFICATIONS on exact candidate `7b0470bccd369ee39c94a87cedd1973391d5e787`; [Actions run 48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428) succeeded across all 14 steps and 62/62 explicit tests. Static audit: 2,024 HTML, 67 JS, 1 CSS, 0 missing refs. Admin JS chunk warning remains (1,867 KB). No-JS browser, fresh CWV/HTTP and carried 8.5 manual device/accessibility/network/storage/worker/push checks remain NOT RUN. B2G-8.6 is ready for owner acceptance but NOT SEALED; B2G-8 overall NOT SEALED; M5 NOT ACCEPTED; M6 ineligible. PR #25/#26 remain open/draft/unmerged. See Session 385.

---

## Current checkpoint — Senior Session 384 (2026-12-09)

B2G-8.6 remains IN PROGRESS / NOT SEALED. Current candidate `e6ff51bbeee51e9c06da8d260a5c58a5664c2e19`; Actions run [48237067468](https://github.com/eduapexia-hub/apexia/actions/runs/48237067468) has setup, locked dependency install and TypeScript PASS; build IN_PROGRESS; later checks pending. Audit v2 memoizes static asset measurements, avoids inline-JS double counting, uses Brotli quality 5 and emits complete generated HTML route inventory. Fixture regression passed on intermediate candidate and awaits current rerun. No-JS browser and fresh CWV/HTTP evidence NOT RUN; 8.5 manual qualifications carry. PR #25/#26 remain open/draft/unmerged; no production/cache/DB/auth/billing changes. See Session 384.

---

## Current checkpoint — Senior Session 383 (2026-12-09)

B2G-8.6 remains IN PROGRESS / NOT SEALED. Exact candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`; Actions run [48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643) steps 1–8 PASS, static audit step 9 IN_PROGRESS, regression steps 10–13 PENDING. The source route inventory is 37 entries (Sessions 344/355); the current export checker checks 13 named paths, so full generated-export reconciliation remains OPEN. Approved 8.1 freshness/privacy contract confirms network-required default; current worker remains network-only with no Cache Storage content reads/writes. Offline asset-cache completeness is N/A, no-JS browser and fresh CWV/HTTP checks remain NOT RUN. PR #25/#26 remain open/draft/unmerged; no production, billing, DB/auth or cache enablement. See Session 383.

---

## Current checkpoint — Senior Session 382 (2026-12-09)

B2G-8.5 remains SEALED WITH QUALIFICATIONS under D-B2G-029. B2G-8.6 remains IN PROGRESS on isolated branch `senior/b2g86-performance-regression-2026-12-09`, draft PR #26 stacked on PR #25's 8.5 branch. Exact candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`; Actions run [48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643) has steps 1–8 PASS, static audit step 9 IN_PROGRESS and inherited regression steps 10–13 PENDING. Ten intervening commits are documentation-only. Static audit is HTML/JS/CSS only and not browser performance/HTTP transfer. Historical performance baselines date from 2026-11-20. Physical device/browser and Core Web Vitals checks remain NOT RUN. PR #25/#26 remain open/draft/unmerged; no cache enablement, merge, deployment, DB/auth or billing action. B2G-8 overall NOT SEALED; M5 NOT ACCEPTED; M6 ineligible. See [Session 382](session-reports/SESSION-2026-12-09-382-senior-B2G8-6-exact-run-follow-up-and-source-boundary-review.md).

---


## Current checkpoint — Senior Session 380 (2026-12-09)

B2G-8.5 is **SEALED WITH QUALIFICATIONS — OWNER ACCEPTED** under D-B2G-029, on the owner's explicit instruction to close 8.5 and proceed. Exact Actions run [48232456888](https://github.com/eduapexia-hub/apexia/actions/runs/48232456888) SUCCESS at source/test SHA `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`: 10/10 focused source assertions, inherited network UX/AdminEditors suites, TypeScript, production build and repository assertions PASS. Android/browser/rendered accessibility/network/storage/worker/push/no-JS checks remain NOT RUN; they are not waived or represented as passed. B2G-8.6 performance/integrity/regression is next. PR #25 remains OPEN/DRAFT/UNMERGED; no merge/deployment. B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. See [Session 380](session-reports/SESSION-2026-12-09-380-senior-B2G8-5-qualified-seal-and-B2G8-6-release.md).

---

## Current checkpoint — Senior Session 372 (2026-12-09)

B2G-8.5 exact candidate `7a57d672c09c653b485a71c394f6ea0590855c56`; PR #25 OPEN/DRAFT/UNMERGED. Dedicated workflow active; run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333): focused B2G-8.5 and inherited B2G-8.4 suites plus TypeScript PASS; production build in progress at checkpoint. Install-button contrast source correction added. Physical-device/rendered accessibility and installability checks remain NOT RUN; 8.5 not sealed. B2G-8.4 remains SEALED WITH QUALIFICATIONS; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. See [Session 372 report](session-reports/SESSION-2026-12-09-372-senior-B2G8-5-exact-ci-and-contrast-remediation.md).

### Session 355 addendum — route-level findings

The 37-route entry pass found concrete UX gaps in /daily-quiz, /exams/live, /tests/live, /practice, /resources and /syllabus-prototype. These are recorded in B2G-8.4 contract §9. Full nested child/form review remains open; no application code has changed.

### Session 355 addendum — concrete shared-component gaps

B2G-8.4's focused component audit found live-data failure/empty ambiguity in DbPublic and LiveStrips; LiveBoard's 60-second sessionStorage cache is distinct from service-worker Cache Storage and falls back to SYSTEM_ITEMS on live failure; LearnJourney and BlueprintInspector lack user-initiated retry; onboarding remote sync is best-effort. See B2G-8.4 contract §8. Route-level inventory remains open.

## Current checkpoint — Senior Session 355 (2026-12-08)

B2G-8.3 safety interlock remains CLOSED WITH QUALIFICATIONS — OWNER ACCEPTED; offline-cache delivery remains NOT COMPLETE / NOT SEALED and Cache Storage reads/writes remain disabled. B2G-8.4 now has a **design baseline complete with qualifications — not implemented**: repository UX inventory and state/copy/accessibility/test contract are published at [B2G-8.4 contract](../b2g/B2G-8.4_OFFLINE_POOR_NETWORK_AND_LIFECYCLE_UX_CONTRACT_SESSION355_2026-12-08.md). Current gaps include navigator.onLine being only a connectivity hint, no explicit live-region announcement, and no update-ready/rollback UX. Cache-dependent states remain unavailable. Next: route-level retry/input-preservation inventory and bounded implementation packet. See [Session 355](session-reports/SESSION-2026-12-08-355-senior-B2G8-4-offline-poor-network-lifecycle-ux-inventory.md).

B2G-8.5 and 8.6 remain downstream. B2G-8 overall is NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Current checkpoint — Senior Session 354 (2026-12-08)

B2G-8.3 safety interlock/containment is **CLOSED WITH QUALIFICATIONS — OWNER ACCEPTED** under Session 353. The offline-cache product is **NOT COMPLETE / NOT SEALED**; Cache Storage reads/writes remain disabled. PR #20 is OPEN/DRAFT/UNMERGED. Session 354 verified the current network-only worker and test-source presence, but did not rerun tests, build, Actions or browser/device validation. Cloudflare's successful deployment comment is branch-preview evidence only. Next workstream is B2G-8.4 offline/poor-network states and lifecycle UX, initially repository-only UX/state inventory and test design. See [Session 354](session-reports/SESSION-2026-12-08-354-senior-B2G8-3-qualified-safety-close-and-8-4-handoff.md).

B2-F G-11 remains DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Current checkpoint — Senior Session 348 (2026-12-08)

B2G-8.3 remains **IN PROGRESS / NOT SEALED**. Session 348 inventoried 762 public files / 22,218,709 Git blob bytes and documented the same-origin trust limitation. No resource path or numeric budget is approved; worker remains network-only. See `docs/b2g/B2G-8.3_RESOURCE_INVENTORY_AND_TRUST_ROOT_ASSESSMENT_SESSION348_2026-12-08.md` and Session 348 report. PR #20 OPEN/DRAFT/UNMERGED; 0 reviews; exact-head Cloudflare check IN_PROGRESS at retrieval. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Current checkpoint — Senior Session 347 (2026-12-08)

B2G-8.3 implementation is **IN PROGRESS — FAIL-CLOSED SAFETY INTERLOCK IMPLEMENTED; OFFLINE CACHE IMPLEMENTATION NOT COMPLETE / NOT SEALED**. Owner explicitly approved implementation. The prior broad same-origin fetch/cache worker was replaced with a network-only worker that deletes only the exact known legacy cache after activation, retains push notifications and removes the unsupported saved-pages/lessons offline claim. Five focused Node VM tests pass; no browser/Android runtime proof exists.

Trusted manifest authenticity/key custody and measured byte budgets remain OPEN. The 17,144,211-character blueprint JSON is excluded. No offline payload caching, full build, Actions, deployment, DB/Supabase, auth/RLS, secrets or billing action occurred. See the B2G-8.3 implementation record and Session 347 report. B2-F G-11 remains DEFERRED; M5 remains NOT ACCEPTED; M6 ineligible.

## Current B2G-8 checkpoint — Senior Session 342 (2026-12-08)

B2G-7.3 is **SEALED WITH QUALIFICATIONS — OWNER ACCEPTED** under D-B2G-026. The owner personally reviewed and explicitly waived the second-person review for B2G-7.3 only; independent human review is honestly recorded as **WAIVED BY OWNER — NOT PERFORMED**. B2-F G-11 remains DEFERRED; M5 remains NOT ACCEPTED.

B2G-8.0 is **IN PROGRESS — FIRST-PASS REPOSITORY INVENTORY RECORDED**, not complete or sealed. Existing manifest, service worker, PWA setup and push setup were inspected. 37 Next app route/page entry files were counted. Broad same-origin runtime caching, route classification, freshness/quota handling and update lifecycle require further review. See [Session 342](session-reports/SESSION-2026-12-08-342-senior-B2G8-0-first-pass-pwa-inventory.md). No code or production change was made.

## Current B2G-7.3 checkpoint — Senior Session 341 (2026-12-08)

B2G-7.3 is **SEALED WITH QUALIFICATIONS — OWNER ACCEPTED** under D-B2G-026. The owner personally reviewed the package and explicitly waived the second-person independent review for this sub-milestone only. Independent review is recorded honestly as **WAIVED BY OWNER — NOT PERFORMED**; PR #18 still has zero submitted reviews and zero threads. Technical evidence remains 97/97 per-case, 12/12 global, H0–H6 with H6 qualification, 74/74 tests and 5/5 static CSV parity. See [Session 341](session-reports/SESSION-2026-12-08-341-senior-B2G7-3-owner-qualified-seal-and-B2G8-handoff.md).

B2G-8 is eligible for its own controlled planning/bootstrap after recovery of its exact plan and entry criteria. No implementation approval is implied. B2-F G-11 remains DEFERRED; M5 remains NOT ACCEPTED.

## Current B2G-7.3 checkpoint — Senior Session 324 (2026-12-08)

Session 324 completed a fresh AI adversarial design review at exact HEAD `5842202d57d9000f45b38e67974b90548d4a4c69`. Verdict **CONDITIONAL**: architecture direction is coherent, but A18's positive byte-identity fixture and the machine-readable H2 expected-output oracle require correction; A27/A29 need clarification; H4 parity and OS-level network isolation remain unproven. The reviewer is AI, not a natural person, so formal independent-person review remains outstanding. No adapter/semantic execution or implementation is authorized. B2G-7.3 remains **IN PROGRESS / NOT SEALED**. See [Session 324](session-reports/SESSION-2026-12-08-324-senior-B2G7-3-adversarial-design-review.md).

## Current B2G-7.3 checkpoint — Senior Session 321 (2026-12-07)

Session 321 prepared a self-contained independent design-review packet for the owner-approved architecture, provenance contract, structured A01–A30 fixtures, offline harness and pure adapter test interface. Review is **NOT YET PERFORMED**; no independent reviewer has certified the design. B2G-7.3 remains IN PROGRESS / NOT SEALED. After review, a separate owner implementation decision is required before code/schema/DB/runtime work. See [Session 321](session-reports/SESSION-2026-12-07-321-senior-B2G7-3-independent-design-review-packet.md) and [review packet](../b2g/B2G-7.3_INDEPENDENT_DESIGN_REVIEW_PACKET_SESSION321_2026-12-07.md).

## Current B2G-7.3 checkpoint — Senior Session 320 (2026-12-07)

Session 320 published a provisional pure adapter test interface and exact semantic assertion oracle for A01–A30. This is design-only; no adapter implementation or semantic execution exists. The structured fixture draft has 30 cases, 8/8 structural/fidelity checks and zero unintended extended reference defects. Independent review and a separate owner implementation decision remain outstanding. See [Session 320](session-reports/SESSION-2026-12-07-320-senior-B2G7-3-pure-adapter-interface-and-semantic-assertions.md) and [interface contract](../b2g/B2G-7.3_PURE_ADAPTER_INTERFACE_AND_SEMANTIC_ASSERTION_CONTRACT_SESSION320_2026-12-07.md).

## Current B2G-7.3 checkpoint — Senior Session 319 (2026-12-07)

Session 319 found that original A01–A30 `input` values are descriptive strings, so they were not directly executable. A separate structured synthetic input draft now contains 30 object inputs; exact IDs/titles/descriptions/expected outcomes/invariants are preserved. 8/8 structural/fidelity assertions pass, with zero unintended core reference-integrity problems. The new draft remains NOT EXECUTED and is not a production schema. See [Session 319](session-reports/SESSION-2026-12-07-319-senior-B2G7-3-structured-synthetic-fixture-conversion.md), [structured fixture JSON](../b2g/B2G-7.3_STRUCTURED_SYNTHETIC_FIXTURES_DRAFT_SESSION319_2026-12-07.json), and [input contract](../b2g/B2G-7.3_STRUCTURED_FIXTURE_INPUT_CONTRACT_SESSION319_2026-12-07.md).

## Current B2G-7.3 checkpoint — Senior Session 318 (2026-12-07)

Session 318 published the H0–H6 offline harness contract and A01–A30 semantic coverage map. The harness is not implemented; H1 alone has a prior 10/10 structural pass. H2 semantic execution, H4 parity and H5 failure-injection remain unrun. No schema/adapter/DB/runtime approval is implied. See [Session 318](session-reports/SESSION-2026-12-07-318-senior-B2G7-3-offline-harness-and-adversarial-execution-contract.md) and [harness contract](../b2g/B2G-7.3_OFFLINE_HARNESS_AND_ADVERSARIAL_EXECUTION_CONTRACT_SESSION318_2026-12-07.md).

## Current B2G-7.3 checkpoint — Senior Session 317 (2026-12-07)

Session 317 completed a bounded source-content/generated-output compatibility pass at PR #18 HEAD `664c6d040d64cbb2c4bcfd72c70a6534da0f9284`. It confirmed 35 Jobs family rows, zero Jobs cycle/cycle-authority edges, generated-output write boundaries, a Supabase/networking `npm run build` hazard, and a case-sensitive missing import in the existing Phase 1.5 candidate test script. No runtime/build/test/DB operation was executed. B2G-7.3 remains **IN PROGRESS / NOT SEALED**. See [Session 317](session-reports/SESSION-2026-12-07-317-senior-B2G7-3-source-content-and-generated-output-compatibility.md) and [compatibility addendum](../b2g/B2G-7.3_SOURCE_CONTENT_AND_GENERATED_OUTPUT_COMPATIBILITY_ADDENDUM_SESSION317_2026-12-07.md).

## Current B2G-7.3 checkpoint — Senior Session 316 (2026-12-07)

B2G-7.3 remains **IN PROGRESS / NOT SEALED**. PR #18 is OPEN / DRAFT / UNMERGED at the Session 316 verified head. A01–A30 passed 10/10 structural assertions only; semantic fixture execution, exhaustive compatibility search, offline harness, independent review and separate implementation approval remain outstanding. Continue from [Session 316](session-reports/SESSION-2026-12-07-316-senior-B2G7-3-fixture-structure-and-relay-recovery.md). B2-F G-11 remains DEFERRED; B2G-8 gated; M5 NOT ACCEPTED.

## Current B2G-7.1 checkpoint — Senior Session 295 (2026-12-07)

The consolidated [B2G-7.1 residual and acceptance review](../b2g/B2G-7.1_RESIDUAL_AND_ACCEPTANCE_REVIEW_2026-12-07.md) recommends **TECHNICAL PACKAGE COMPLETE WITH QUALIFICATIONS — READY FOR INDEPENDENT REVIEW AND OWNER DECISION; NOT SEALED**. The 88-row register/custody package, 146-link lineage matrix, candidate/family joins, provenance/custody mapping and two retained asset hashes are verified. Seven candidates have no overlay row; 9 family outcomes remain partial and 5 blocked; source-byte custody and independent review remain qualified. 7.2 is not started. See [Session 295](session-reports/SESSION-2026-12-07-295-senior-B2G7-1-residual-and-acceptance-assessment.md).

## Repository hygiene note — Session 294 (2026-12-07)

One Session 293 report was accidentally committed to default `main` (documentation-only; one changed path). Identical report now exists on the development branch. The accidental main copy is disclosed and awaits explicit owner approval for deletion. No further work will target `main`. See [Session 294](session-reports/SESSION-2026-12-07-294-senior-development-branch-publication-correction.md).

## Current B2G-7.1 checkpoint — Senior Session 293 (2026-12-07)

Session 293 completed the bounded role/provenance/custody-state mapping (zero mismatches), published a 146-link candidate-to-observation/overlay/family crosswalk for all 69 candidate IDs and 35 families, and independently verified the exact byte sizes/SHA-256 hashes of both retained PDFs against the existing checksum manifest. Seven candidate IDs have no overlay row and remain explicitly unadjudicated. Final residual/acceptance review, independent review and owner acceptance remain pending; 7.1 is not sealed. See [Session 293](session-reports/SESSION-2026-12-07-293-senior-B2G7-1-provenance-lineage-and-retained-hash-review.md).

## Current B2G-7.1 checkpoint — Senior Session 292 (2026-12-07)

Session 292 reconciled three duplicate source IDs inherited from the original evidence ledger. Both observations in each pair are retained; the second occurrence receives a derived `-DUPLICATE-02` key in both the normalized register and custody manifest. Original ledger unchanged. Fetch-back: 88 unique register IDs, 88 unique custody IDs, exact key parity, zero unmapped candidate IDs and zero candidate/family mismatches. This is a structural correction only; provenance/custody/lineage review and independent review remain pending. See [Session 292](session-reports/SESSION-2026-12-07-292-senior-B2G7-1-duplicate-source-id-reconciliation.md).

## Current B2G-7.1 checkpoint — Senior Session 291 (2026-12-07)

Session 291 published the first normalized register/custody package from existing repository evidence only: [88-row normalized source register](../b2g/B2G-7.1_NORMALIZED_SOURCE_REGISTER_2026-12-07.csv) and [88-row custody manifest](../b2g/B2G-7.1_SOURCE_CUSTODY_MANIFEST_2026-12-07.csv). The source ledger has one malformed P&RD Gazette row (unquoted comma) and six blank lines; the derived view repairs the row without changing the original. The 35-family review matrix is structurally valid. Two retained issuer PDFs are referenced with checksum-manifest hashes, not re-hashed in Session 291. B2G-7.1 remains IN PROGRESS pending one structural reconciliation and custody review; no 7.2 extraction is started. See [Session 291](session-reports/SESSION-2026-12-07-291-senior-B2G7-1-source-register-normalization-pass1.md).

## Current B2G-7 checkpoint — Senior Session 290 (2026-12-07)

B2G-7.0 is **CLOSED WITH QUALIFICATIONS — OWNER-DIRECTED SCOPE EXIT** under D-B2G-022. This closes the readiness/triage loop; it does not certify full family/cycle completeness or freeze the recruitment-cycle/stage/paper/subject/topic denominators. B4/R4 remains PARTIAL, B5/R5 OPEN, source-byte custody incomplete and independent review outstanding. B2G-7.1 is now **OPEN / IN PROGRESS**, limited to source-register normalization and evidence-custody reconciliation. See [Session 290](session-reports/SESSION-2026-12-07-290-senior-B2G7-0-qualified-close-and-7-1-start.md) and [D-B2G-022](DECISIONS.md).

## Current B2G-7.0 checkpoint — Senior Session 289 (2026-12-07)

Owner separately approved the bounded, manual/read-only official-index completeness review for the exact 35 family slugs. The review matrix is published at [B2G-7.0 35-family official-index review](../b2g/B2G-7.0_35_FAMILY_OFFICIAL_INDEX_COMPLETENESS_REVIEW_2026-12-07.csv), with report [Session 289](session-reports/SESSION-2026-12-07-289-senior-B2G7-0-35-family-official-index-review.md). All 35 slugs have a documented disposition: 21 REVIEWED_MATCHES_FOUND, 9 REVIEWED_PARTIAL, 5 BLOCKED_ISSUER_INDEX (WBMSC). This completes the bounded review pass, **not** cycle completeness certification. New family-level leads require exact B4C reconciliation; no candidate inventory/crosswalk or canonical data changed. Distinct recruitment-cycle denominator and stage/paper/subject/topic denominator remain NOT FROZEN; independent review outstanding. B2G-7.0 entry gate NOT MET; B2F G-11 DEFERRED; M5 NOT ACCEPTED.

## Current B2G-7.0 checkpoint — Session 283 (2026-12-07)

B2G-7.0 remains IN PROGRESS / ENTRY GATE NOT MET. Session 283 adds official WBSSC downstream corroboration of the Special Educator 1st SLST 2025 originating notification identity (B4C-028), while retaining REVIEW_REQUIRED because the original notice and full scheme/syllabus are not recovered. See [Session 283 report](session-reports/SESSION-2026-12-07-283-senior-B2G7-0-WBSSC-Special-Educator-cross-reference-and-official-index-followup.md), evidence ledger and append-only adjudication overlay. The 35-family official-index review and independent cycle/stage/paper/subject/topic denominator remain outstanding. B2F G-11 remains deferred; M5 not accepted.

## Senior Session 277 — approved B2G-7.0 primary-source acquisition (2026-12-06)

Owner approval for the exact Session 276 one-time/manual/read-only scope is recorded at [approval record](../b2g/B2G-7.0_SOURCE_ACQUISITION_APPROVAL_2026-12-06.md). Session 277 inspected official WBPSC indicative notices for B4C-008/011/012; official WBSSC portal/NTS material for B4C-028/029; official City Civil Court Employment Notification 01-2024 and follow-up for B4C-056; and P&RD statutory framework. B4C-056 is supported as a bounded verified recruitment claim with separate Stenographer and Group-D schemes, pending independent reviewer confirmation. Evidence ledger: [Session 277 primary-source ledger](../b2g/B2G-7.0_SESSION277_PRIMARY_SOURCE_EVIDENCE_LEDGER_2026-12-06.csv). Original bytes were not retained in this environment; no SHA-256 values are claimed. Other candidates remain review-required/unverified where exact first-party source was unavailable. B2G-7.0 entry gate remains NOT MET; B4/R4 PARTIAL; B5/R5 OPEN. Continue the approved exact scope only; do not broaden or freeze the denominator yet.

## Current relay checkpoint — Senior Session 276 (2026-12-06)

Prepared and published the bounded owner-facing request at [B2G-7.0 source-acquisition approval request](../b2g/B2G-7.0_SOURCE_ACQUISITION_APPROVAL_REQUEST_2026-12-06.md). This is a planning artifact only: no external source was opened or retrieved. The request scopes one-time manual/read-only issuer-source resolution for 29 candidate IDs, keeps eligibility/framework/draft/lineage populations separate, and requires explicit owner approval before retrieval. B2G-7.0 entry gate remains NOT MET; B4/R4 PARTIAL; B5/R5 OPEN. Session 276 report is indexed below. Continue from the request; do not acquire sources until the separate decision is recorded.

## Current relay checkpoint — Senior Session 275 (2026-12-06)

Session 275 published a B2G-7.0 route-population/denominator diagnostic after live PR #15 verification. The 69 B4C rows reconcile to 34 verified bounded claims, 26 review-required and 9 unverified; these are not unique cycles. Thirty rows are bounded verified recruitment claims, while 16 recruitment candidates and nine recruitment/family leads remain unresolved at varying levels. Eligibility, promotion, limited-departmental, frameworks, lineage and draft items remain separate. B2G-7.0 entry gate is NOT MET; B4/R4 PARTIAL; B5/R5 OPEN. No external retrieval is authorized. Read the Session 275 diagnostic and report before continuing.

## Current relay checkpoint — Senior Session 274 (2026-12-06)

Published the dependency-aware detailed submilestone blueprint: `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`. It decomposes B2G-7.0–7.7, B2G-8.0–8.6, B2G-9.0–9.6 and M5 R0.1–R0.7. This is a plan only. B2G-7.0 remains ENTRY GATE NOT MET; B2G-8/9 are planned, not started; R0 is continuous, not fully complete. Continue from Session 273 evidence; do not reopen accepted B2G-5 or change B2F G-11. M5 NOT ACCEPTED; separate M6 CLOSED / NOT ELIGIBLE. Session 274 report is indexed below.

## Current relay checkpoint — Senior Session 273 (2026-12-06)

B2G-7.0 remains IN PROGRESS / ENTRY GATE NOT MET. Session 273 published a repository-only inventory of existing cycle-specific syllabus/scheme evidence: `docs/b2g/B2G-7.0_EXISTING_SYLLABUS_EVIDENCE_INVENTORY_2026-12-06.md`. The inventory identifies sparse retained issuer PDFs, report-only historical inspections, third-party provenance gaps, eligibility/promotion/framework exclusions and a material WBCS 2025 cancelled-source discrepancy in B4C-006. Next: append-only candidate adjudication and source-backed cycle denominator. No external source acquisition or runtime is authorized; separate owner approval is required before retrieval. B2G-5 qualified offline-only seal, B2G-6 documentary strategy qualifications, B2F G-11 deferred, M5 not accepted and separate M6 closed/not eligible remain unchanged.


## Senior Session 272 addendum — family crosswalk (2026-12-06)

The 69-row B4C candidate register is now cross-referenced to all 35 exact `exams.json` family slugs in [the family-to-candidate crosswalk](../b2g/B2G-7.0_FAMILY_TO_CYCLE_CANDIDATE_CROSSWALK_2026-12-06.csv). All 35 families have at least one historical candidate/lead row; 24 have a bounded verified cycle claim, 9 are review-required-only, and 2 have unresolved-family-lead-only dispositions. This does not prove complete cycle discovery: family-level source_url remains null for 35/35 and some candidate rows are frameworks or leads, not cycles. B4/R4 remains PARTIAL; B2G-7.0 entry gate not met.

## Current relay checkpoint — Senior Session 272 (2026-12-06)

B2G-7.0 has a new offline B4/R4 consolidation: 69 deduplicated cycle/framework/lineage/family-lead rows with stable IDs B4C-001…B4C-069, sourced from Sessions 100–120 and the previously inspected Session 95 Miscellaneous Services cycle. This is a candidate inventory, **not** a frozen cycle denominator. 34 bounded claims are marked verified, 26 review-required and 9 unverified; frameworks, drafts, lineage and unresolved leads are explicitly retained but must not be counted as recruitment cycles. No external source retrieval or syllabus acquisition occurred. Read [cycle-candidate register](../b2g/B2G-7.0_CYCLE_CANDIDATE_INVENTORY_SESSIONS100-120_2026-12-06.csv), [reconciliation report](../b2g/B2G-7.0_CYCLE_CANDIDATE_RECONCILIATION_SESSIONS100-120_2026-12-06.md), and [Session 272](session-reports/SESSION-2026-12-06-272-senior-B2G7-0-cycle-candidate-consolidation.md). B4/R4 remains PARTIAL; B5/R5 OPEN; B2G-7.0 entry gate not met.

## Current relay checkpoint — Senior Session 271 (2026-12-06)

Owner approved the B2G-6 documentary strategy direction with qualifications (D-B2G-020); this is design-only, not runtime/source-acquisition approval. B2G-7.0 readiness is IN PROGRESS / ENTRY GATE NOT MET. The original 21-row B5 CSV is recovered and metadata-triaged as academic curriculum/programme discovery, not recruitment-exam syllabus coverage. The 35 `exams.json` rows are family-level records, not the cycle denominator. B4/R4 remains PARTIAL; B5/R5 remains OPEN. Read [B2G-7.0 readiness reconciliation](../b2g/B2G-7.0_READINESS_AND_SCOPE_RECONCILIATION_2026-12-06.md), the derived [21-row disposition CSV](../b2g/B2G-7.0_SOURCE_LEAD_SCOPE_DISPOSITION_2026-12-06.csv), and [Session 271](session-reports/SESSION-2026-12-06-271-senior-B2G7-0-readiness-scope-reconciliation.md). No source acquisition, runtime, Actions, DB, secrets, deployment, billing or M6 activity is authorized.

## Senior Session 270 — B2G-6.8 internal strategy review and B2G-7 handoff (2026-12-06)
B2G-6.8 is **COMPLETE WITH QUALIFICATIONS — INTERNAL DOCUMENTARY CONSISTENCY REVIEW**. Deliverable: `docs/b2g/B2G-6.8_STRATEGY_ACCEPTANCE_AND_B2G7_HANDOFF_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-270-senior-B2G6-8-strategy-acceptance-and-B2G7-handoff.md`. B2G-6.1–6.7 deliverables and constraints reconciled. Overall B2G-6 is READY FOR OWNER DESIGN REVIEW WITH QUALIFICATIONS, NOT OWNER-ACCEPTED and NOT RUNTIME-READY. No independent senior review available; owner design acceptance pending. B2G-7 readiness 7.0 is BLOCKED pending M5 B5/R5 source/denominator reconciliation, exact 21-lead register disposition, syllabus denominator/schema, detailed plan and separate source-acquisition approval. No syllabus collection, runtime, network, Actions, account, DB or billing action. **Next: owner review of B2G-6 documentary strategy; then resolve B2G-7 entry blockers.** PR #15 OPEN/DRAFT/UNMERGED; all strict $0/no-runtime constraints remain.

## Senior Session 269 — B2G-6.7 operating model and decision package (2026-12-06)
B2G-6.7 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY DECISION PACKAGE ONLY; OWNER DESIGN ACCEPTANCE PENDING**. Deliverable: `docs/b2g/B2G-6.7_OPERATING_MODEL_AND_DECISION_PACKAGE_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-269-senior-B2G6-7-operating-model-and-decision-package.md`. Compared manual intake, static evidence packages, external capture, future on-demand and scheduled polling. Recommendation: manual owner-reviewed evidence intake with static versioned evidence packages; acquisition separately permissioned; no scheduled polling, Actions, Worker/Cron or automated publication. Lifecycle, roles, failure/rollback, retention/privacy, manual monitoring, $0 and approval gates documented. No option implemented or activated. Owner design acceptance pending; this is not runtime approval. **Next: B2G-6.8 exact-scope strategy acceptance and B2G-7 handoff.** PR #15 OPEN/DRAFT/UNMERGED; all no-runtime boundaries remain.

## Senior Session 268 — B2G-6.6 offline zero-cost feasibility model (2026-12-06)
B2G-6.6 is **COMPLETE WITH QUALIFICATIONS — OFFLINE FEASIBILITY MODEL ONLY; ACCOUNT HEADROOM UNKNOWN**. Deliverable: `docs/b2g/B2G-6.6_ZERO_COST_FEASIBILITY_AND_WORKLOAD_ENVELOPE_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-268-senior-B2G6-6-zero-cost-feasibility-and-workload-envelope.md`. Defines source-route/cadence/page/detail/retry/byte/retention/review variables and workload formulas; includes hypothetical sensitivity examples clearly not forecasts; distinguishes daily quotas from per-invocation CPU/subrequest/connection ceilings; reuses the dated B2G-5.7 public quota matrix; compares manual, static snapshot, external capture and future runtime options. Actual source denominator, payload, CPU, account usage and headroom remain UNKNOWN. No account access, provisioning, payment method, Actions, network, runtime, DB or billing action. **Strict $0 feasibility NOT ESTABLISHED. Next: B2G-6.7 decision package.** PR #15 OPEN/DRAFT/UNMERGED; all no-runtime constraints remain.

## Senior Session 267 — B2G-6.5 documentary threat model (2026-12-06)
B2G-6.5 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY THREAT MODEL ONLY**. Deliverable: `docs/b2g/B2G-6.5_THREAT_MODEL_AND_ABUSE_CASE_REVIEW_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-267-senior-B2G6-5-threat-model-and-abuse-case-review.md`. Threat register covers SSRF/DNS rebinding, redirect and URL parsing abuse, shared-tenant escape, source impersonation/compromise, hostile HTML/PDF and prompt injection, archive poisoning, duplicate laundering, timestamps/hash integrity, resource/rate exhaustion, credentials/privacy, canonical pollution, reviewer/audit failure, partial persistence, workflow execution and cost/quota exposure. Existing offline helpers and documentary controls are distinguished from missing runtime enforcement. No tests, source/network/archive access, Actions/runtime, DB/secrets/deployment/billing or paid resources. P0 transport, source identity and durable publication risks remain open. **Next: B2G-6.6 zero-cost feasibility and workload envelope.** PR #15 OPEN/DRAFT/UNMERGED; strict $0/no-runtime restrictions remain.

## Senior Session 266 — B2G-6.4 documentary evidence model (2026-12-06)
B2G-6.4 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY EVIDENCE MODEL ONLY**. Deliverable: `docs/b2g/B2G-6.4_INDEPENDENT_CORROBORATION_AND_EVIDENCE_MODEL_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-266-senior-B2G6-4-independent-corroboration-and-evidence-model.md`. Defines claim-level primary/secondary/archive source classes; publisher ownership vs upstream syndication independence; duplicate/dependent-source treatment; publication/effective/capture/archive/check/review timestamps; source-version/content-hash/record-hash semantics; stale, unavailable, superseded and withdrawn states; conflict matrix and append-only human adjudication. No real source or publisher adjudicated, no retrieval/archive request, no automated scoring/matching, no host admission/allowlist, no canonical mutation. Tests NOT RUN; offline cases proposed only. **Next: B2G-6.5 threat model and abuse-case review.** PR #15 remains OPEN/DRAFT/UNMERGED; branch `senior/b2g-1-data-foundation-2026-12-01`; strict $0/no Actions/network/runtime/DB/secrets/deployment/billing/paid-resource limits remain. B2G-5 remains owner-accepted qualified offline-only; B2F G-11 deferred/open/not sealed; M5 NOT ACCEPTED; separate M6 CLOSED / NOT ELIGIBLE.

## Roadmap update — Senior Session 261 (2026-12-06)
- **Full path to M5 acceptance and M6 start:** `docs/project-control/M5_COMPLETION_AND_M6_START_BLUEPRINT_2026-12-06.md`. It decomposes B2G-6 through B2G-9 and M5 R0–R11, dependencies, acceptance/exit criteria, qualifications and handover rules.
- **Next:** B2G-6 Tier 2 walled-host/corroboration strategy, read-only inventory/design only. B2G-7 syllabus handoff, B2G-8 PWA/offline and B2G-9 product QA are named downstream packages; their detailed contracts remain to be authored and reconciled.
- **State unchanged:** B2G-5 qualified offline-only seal; M5 NOT ACCEPTED; B2F G-11 deferred/open/not sealed; separate M6 CLOSED until explicit M5 owner acceptance. No runtime/Actions/network/DB/secrets/deployment/billing/merge authority inferred.

## Current project checkpoint — Senior Session 260 (2026-12-06)

- **B2G-4:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; all five limitations retained.
- **B2G-5:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS under Option A (D-B2G-019). Scope is offline-only; scheduled Worker/Cron/network runtime is excluded and remains under M5 v2 M6/M7 boundary. 5.1 closed; 5.2/5.4 offline PASS; 5.3/5.5/5.6/5.7 limitations retained; 5.8 owner-accepted.
- **Evidence:** exact candidate `21ec9003344850449e4404916c446fd9609caae4`; Actions run 47633450799 / run 112 SUCCESS; 77/77 Python tests; generated output `e392d16c78b32fd992b85df31c332db44a3fb42c`; artifact 15981016179.
- **Next:** B2G-6 Watchdog Tier 2 — walled-host/corroboration strategy, read-only inventory/design. [B2G-6 handover plan](../b2g/B2G-6_TIER2_WALLED_HOST_CORROBORATION_STRATEGY.md). GitHub Actions remains prohibited for Tier 2 unless separately authorized.
- **PR #15:** OPEN / DRAFT / UNMERGED; branch `senior/b2g-1-data-foundation-2026-12-01`.
- **B2F G-11:** DEFERRED / OPEN / NOT SEALED. **M5:** NOT ACCEPTED. **Separate M6:** CLOSED / NOT ELIGIBLE until explicit M5 owner acceptance. B2G-6 is distinct from M6.
- **Report:** [Session 260](session-reports/SESSION-2026-12-06-260-owner-approval-b2g5-offline-qualified-seal-and-b2g6-handover.md).

## Current project checkpoint — Senior Session 259 (2026-12-06)

- **B2G-4:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; all five limitations retained.
- **B2G-5:** IN PROGRESS / OFFLINE-ONLY / NOT SEALED. Session 258 canonical review hashes plus Session 259 same-revision rejection/state-preservation test. Exact candidate `21ec9003344850449e4404916c446fd9609caae4`; Actions run 47633450799 / run 112 SUCCESS; 77/77 Python tests. Generated output `e392d16c78b32fd992b85df31c332db44a3fb42c`; artifact 15981016179.
- **Open gates:** 5.1 scope hierarchy; 5.3 actual secure transport; 5.5 whole-batch database atomicity/durable recovery; 5.7 account/workload headroom; 5.8 broader integration and owner acceptance.
- **PR #15:** OPEN / DRAFT / UNMERGED; branch `senior/b2g-1-data-foundation-2026-12-01`.
- **B2F G-11:** DEFERRED / OPEN / NOT SEALED. **M5:** NOT ACCEPTED. **B2G-6/M6:** NOT STARTED; do not start M6 before M5 owner acceptance.
- **Report:** [Session 259](session-reports/SESSION-2026-12-06-259-senior-B2G5-correction-review-state-preservation-exact-head-validation.md).

## Current project checkpoint — Senior Session 258 (2026-12-06)

- **B2G-4:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; all five limitations retained.
- **B2G-5:** IN PROGRESS / OFFLINE-ONLY / NOT SEALED. B2G-5.6 initial and correction review revisions now require canonical lowercase SHA-256. Exact candidate `212b94f206c07c0e47534ce5e5444388c596819f`; Actions run 47632844948 / run 111 SUCCESS with 77/77 Python tests and configured acceptance checks. Generated-output commit `b31858bf1ad1d1eb514a2d45fc6f238169889cd5`; artifact 15980696126.
- **Open B2G-5 gates:** 5.1 Worker/Cron vs M5 v2 scope conflict; 5.3 no actual secure transport; 5.5 whole-batch DB atomicity/durable recovery; 5.7 account/workload headroom; 5.8 broader integration and owner acceptance.
- **PR #15:** OPEN / DRAFT / UNMERGED; branch `senior/b2g-1-data-foundation-2026-12-01`.
- **B2F G-11:** DEFERRED / OPEN / NOT SEALED. **M5:** NOT ACCEPTED. **B2G-6/M6:** NOT STARTED. Do not start M6 before M5 owner acceptance.
- **Report:** [Session 258](session-reports/SESSION-2026-12-06-258-senior-B2G5-review-revision-hash-hardening-and-exact-head-validation.md).

## Current project checkpoint — Senior Session 240 (2026-12-06)

- **B2G-4:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; all five limitations retained under D-B2G-018 / Session 239.
- **B2G-5:** IN PROGRESS — architecture/security/zero-cost review only; runtime implementation BLOCKED pending scope reconciliation, threat model, workload benchmark and account-specific free-tier evidence.
- **Key scope conflict:** B2G-0 Tier 1 proposal mentions Worker/Cron; M5 v2 baseline places scheduling/Worker/Cron in M6/M7 and marks old M5 Tier 1 runtime wording superseded. No silent override.
- **B2F G-11:** DEFERRED / OPEN / NOT SEALED. PR #15 OPEN/DRAFT/UNMERGED.
- **Architecture draft:** [B2G-5 Watchdog Tier 1 review](../b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md).
- **Report:** [Session 240](session-reports/SESSION-2026-12-06-240-senior-B2G5-watchdog-tier1-source-and-cost-review.md).

## Current project checkpoint — Senior Session 239 (2026-12-06)

- **B2G-4:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS by explicit owner decision in Session 239; all five limitations retained: no physical Android/browser test; no manual keyboard/screen-reader test; no 200% zoom/reflow test; no live HTTP/Cloudflare preview validation; snapshot atomicity NOT_PROVEN_NON_ATOMIC.
- **B2G-5:** IN PROGRESS — Watchdog Tier 1 architecture/security/zero-cost feasibility review only. No Worker, cron, Supabase resource/schema/write, secret, deployment or paid service authorised.
- **B2F G-11:** DEFERRED / OPEN / NOT SEALED.
- **PR #15:** OPEN / DRAFT / UNMERGED; live head at Session 239 bootstrap bd7310510663e51278aa9db4fdc4e5eb013ecf61.
- **Report:** [Session 239](session-reports/SESSION-2026-12-06-239-senior-B2G4-owner-acceptance-and-B2G5-watchdog-tier1-bootstrap.md).

## Current project checkpoint — Senior Session 238 (2026-12-06)

- **B2G-4.2:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS.
- **B2G-4.3, 4.4 and 4.5:** TECHNICAL PASS; qualifications remain documented.
- **B2G-4.6:** TECHNICAL PASS WITH QUALIFICATIONS — OWNER ACCEPTANCE PENDING. Actions run 47562112030 SUCCESS; 7,727 cross-route assertions across 658 detail routes, 662 search results and 732 sitemap paths; 688 route/sitemap parity; 13,843 links zero broken/missing; frozen inputs unchanged.
- **Overall B2G-4:** NOT YET SEALED. Explicit owner acceptance required before B2G-5.
- **PR #15:** OPEN / DRAFT / UNMERGED; branch `senior/b2g-1-data-foundation-2026-12-01`; source candidate `4fd62816115788a4e20cbd353144bf002e9b3916`; current generated-output HEAD `71008b781c8cf5ff33c050db32268fd39a07b303`.
- **Qualifications:** manual Android/browser/keyboard/screen-reader/200% zoom/live HTTP/unknown-route/Cloudflare checks not run; snapshot atomicity `NOT_PROVEN_NON_ATOMIC`.
- **B2F G-11:** DEFERRED / OPEN / NOT SEALED.
- **Full report:** `docs/project-control/session-reports/SESSION-2026-12-06-238-senior-B2G4-6-cross-route-integration-technical-pass-and-owner-acceptance.md`.

## Current project checkpoint — Senior Session 237 (2026-12-06)

- **B2G-4.2:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS.
- **B2G-4.3 and B2G-4.4:** TECHNICAL PASS.
- **B2G-4.5:** TECHNICAL PASS WITH MANUAL ACCESSIBILITY/HTTP QUALIFICATIONS. Actions run 47560950846 SUCCESS; 4,640 assertions across 658 detail routes; full Jobs/Life, route/link and frozen-input regressions passed.
- **Next:** B2G-4.6 cross-route integration and exact-SHA validation. Overall B2G-4 remains open; explicit owner acceptance is required before its seal and B2G-5.
- **PR:** #15 OPEN/DRAFT/UNMERGED; generated-output head `b68e6161f9a5644575e17182abc6cb6795d1f6ca`.
- **Qualifications:** manual Android/browser/keyboard/screen-reader/200% zoom/live HTTP/unknown-route checks unrun; snapshot atomicity NOT_PROVEN_NON_ATOMIC.
- **B2F G-11:** DEFERRED / OPEN / NOT SEALED.
- **Full report:** docs/project-control/session-reports/SESSION-2026-12-06-237-senior-B2G4-5-shared-detail-states-technical-pass-and-B2G4-6-handover.md.

## Current project checkpoint — Senior Session 233 (2026-12-05)

- **B2G-4.1:** owner-accepted qualified closure (Session 221).
- **B2G-4.2:** TECHNICAL PASS — OWNER ACCEPTANCE PENDING; NOT SEALED. GitHub Actions run 47552213792 passed fixtures, generated-output integration, Jobs/Life generation, M4/B2G-2 regressions, routes, links, frozen-input checks and whitespace check.
- **Final PR head:** f47f5267702384ff6f11c21b4faf26d9928b8271; PR #15 OPEN/DRAFT/UNMERGED. Generated public/jobs output is committed to the PR branch after successful workflow validation.
- **Evidence:** 124 Node tests + 33 M2B assertions + 10 B2G-4.2 fixtures; 13,843 links zero broken; 688 expected/generated/sitemap routes; seven notice fragments.
- **Workflow:** .github/workflows/b2g42-acceptance.yml; owner authorized GitHub Actions as the routine development/test environment. Termux is no longer required. Repository remains private; no paid resources, secrets or database used.
- **Qualifications:** physical Android/browser/keyboard/screen-reader/200% zoom and live HTTP checks remain unrun; snapshot atomicity remains separate.
- **Next:** obtain explicit owner acceptance for B2G-4.2. Then continue B2G-4.3 through 4.6 per roadmap; B2G-5 follows the overall B2G-4 gate.
- **Full report:** docs/project-control/session-reports/SESSION-2026-12-05-233-senior-B2G4-2-GitHub-Actions-acceptance-and-generated-output.md.

## Current project checkpoint — Senior Session 222 (2026-12-04)

- **B2G-4.1:** owner-accepted qualified closure (Session 221).
- **B2G-4.2:** IN PROGRESS / NOT SEALED. First increment adds safe source link projection from vacancy and paired notice records, recorded notice-state separation and snapshot/live-status disclosure. Ten fixture assertions PASS in copied-file isolated Node v22.16.0 validation; full repo/generator validation pending.
- **Immediate next:** exact-candidate syntax + fixture run, existing regressions, safe Jobs generator then Life Engine generator, compare full output and frozen data/NUMBERS, route/sitemap/link review.
- **Report:** `docs/project-control/session-reports/SESSION-2026-12-04-222-senior-B2G4-2-vacancy-notice-detail-first-implementation.md`.
- PR #15 OPEN/DRAFT/UNMERGED; no main/production changes. Zero budget and all safety boundaries remain.

## Current project checkpoint — Senior Session 221 (2026-12-04)

- **B2G-4.1:** OWNER-ACCEPTED / QUALIFIED CLOSURE. 658 detail routes (268 authority, 35 exam, 348 post, 7 vacancy) plus 7 notice-fragment aliases; reported 59/59 focused regressions and route/build/link validation as detailed in Session 221 report.
- **B2G-4.2:** OWNER-AUTHORIZED / IN PROGRESS / NOT SEALED. Vacancy/notice details: sourced values only, explicit missing/unknown/conflict states, no inferred eligibility/deadlines or unsupported links.
- **Continuity report:** `docs/project-control/session-reports/SESSION-2026-12-04-221-senior-B2G4-1-qualified-closure-and-B2G4-2-continuation.md`.
- **Reconciliation gap:** older remote Session 214 docs still report B2G-3.2 implementation pending/B2G-4 not started. Session 221 recovery archive contains dirty worktree and its application integration to remote HEAD is not established. Preserve and inspect; do not reset/clean or claim integrated.
- **Remote state:** PR #15 OPEN/DRAFT/UNMERGED; observed head 0b37e18; main unchanged; no merge/deploy.
- **Qualifications:** browser/device/accessibility/live HTTP/Cloudflare/snapshot atomicity not verified; known notice slug collision and memo join retained.
- **Zero budget and privileged-action limits remain.**

## Current project checkpoint — Senior Session 211 (2026-12-03)

- **B2G-1:** SEALED WITH QUALIFICATIONS under D-B2G-006 / Session 201; independent-review waiver B2G-1-only; no independent GitHub review claimed.
- **B2G-2:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS. B2G-2.7 and 2.8 accepted with qualifications; B2G-2.9 owner-approved.
- **Exact application candidate:** `ca55c2920b526ee00169d4dfcadb90a8950bc311`, local-only/unpushed. Owner supplied exact-SHA evidence: snapshot 10/10 hashes, 23 Jobs + 189 Life tests pass, clean local worktree.
- **Qualifications:** snapshot atomicity NOT_PROVEN_NON_ATOMIC; browser Playwright/Chromium tests not run; Android/screen-reader/200% zoom remain outstanding.
- **Branch boundary:** Session 211 remote docs-only updates do not include the application commit. Local/remote refs diverge; inspect graph before any reconciliation. PR #15 OPEN / DRAFT / UNMERGED.
- **Next:** B2G-3 Jobs hub and search; read blueprint/roadmap and audit existing implementation before planning/code.
- **Preserved boundaries:** B2F G-11 DEFERRED / OPEN / NOT SEALED; B2F/M5 NOT ACCEPTED; zero paid resources; no production/DB/secrets/deploy/Actions/merge/app-push without separate approval.
- **Full handover:** `docs/project-control/session-reports/SESSION-2026-12-03-211-senior-B2G2-7-exact-candidate-validation-qualified-seal-and-full-handover.md`.

---

## Current project checkpoint — Senior Session 209 (2026-12-02)

- **B2G-1:** SEALED WITH QUALIFICATIONS under D-B2G-006 / Session 201; no independent GitHub review is claimed; waiver is B2G-1-only.
- **B2G-2:** IN PROGRESS. 2.1 complete; 2.2–2.6 complete with validation qualifications. 2.7 controlled Jobs + Life output integration remains IN PROGRESS / NOT ACCEPTED.
- **B2G-2.7 immediate next step:** preserve $HOME/apexia-b2g2-7-sandbox and run node app/jobs/life/_gen/build-life.mjs there. Jobs generator has already completed in that sandbox (688 pages, no dangling relation slugs); it clears public/jobs/**, so Life generator is required immediately afterwards. Then run manifest validator and full combined route/assets review.
- First run left 28 generated authority-page whitespace warnings to investigate at source; canonical public/data/jobs/** and docs/NUMBERS.json were unchanged.
- **Continuity:** latest report docs/project-control/session-reports/SESSION-2026-12-02-209-senior-B2G2-7-controlled-generator-investigation-and-handover.md; archive README indexes Session 209.
- **Preserved boundaries:** PR #15 OPEN / DRAFT / UNMERGED; B2F G-11 DEFERRED / OPEN / NOT SEALED; B2F/M5 NOT ACCEPTED; zero paid resources and no production writes.

---

## Current project checkpoint — Senior Session 208 (2026-12-02)

- **B2G-1:** SEALED WITH QUALIFICATIONS under D-B2G-006 / Session 201; no independent GitHub review is claimed; waiver limited to B2G-1.
- **B2G-2:** IN PROGRESS. 2.1 complete; 2.2–2.6 complete with validation qualifications. Next: B2G-2.7 controlled Jobs output integration.
- **B2G-2.5:** eight fixture-based domain tests committed; two-pass source/data checks 17 PASS / 0 FAIL; Node runtime pending 2.8.
- **B2G-2.6:** fixed category-chip target from 36px to 44px; nine accessibility/responsive tests; two-pass source checks 10 PASS / 0 FAIL. Browser/Android/screen-reader/zoom execution pending 2.8.
- **B2G-2.7:** generated public HTML/CSS is stale. Generator deletes/recreates `public/jobs`; run only in a clean/disposable checkout and verify frozen data byte identity. Never hand-edit generated output.
- **Continuity:** latest report `docs/project-control/session-reports/SESSION-2026-12-02-208-senior-B2G2-6-accessibility-responsive-hardening.md`.
- **Preserved boundaries:** PR #15 OPEN / DRAFT / UNMERGED; B2F G-11 DEFERRED / OPEN / NOT SEALED; B2F/M5 NOT ACCEPTED; zero paid resources and no production writes.

---

## Current project checkpoint — Senior Session 207 (2026-12-02)

- **B2G-1:** SEALED WITH QUALIFICATIONS under D-B2G-006 / Session 201. Independent-review waiver is B2G-1-only; no independent GitHub review is claimed.
- **B2G-2:** IN PROGRESS. 2.1 complete; 2.2–2.5 complete with validation qualifications. Current next action: B2G-2.6 accessibility/responsive hardening.
- **B2G-2.5:** existing domain components reused; eight Node fixture tests committed; two-pass source/data verification 17 PASS / 0 FAIL. Node execution remains pending for 2.8.
- **B2G-2.7:** generated public HTML/CSS is stale relative to current data/generator/layout source. Regenerate only in a clean/disposable checkout during 2.7; never hand-edit generated output.
- **Continuity:** latest report `docs/project-control/session-reports/SESSION-2026-12-02-207-senior-B2G2-5-domain-components-recovery-and-verification.md`; archive README is the report index.
- **Preserved boundaries:** PR #15 OPEN / DRAFT / UNMERGED; B2F G-11 DEFERRED / OPEN / NOT SEALED; B2F/M5 NOT ACCEPTED; no paid resources, production writes or snapshot refresh.

---

## Historical Session 200 — pre-Session-201 checkpoint (superseded)

> Session 200's independent-review blocker and B2G-2 blocked status were superseded by owner-approved D-B2G-006 / Session 201. B2G-1 is SEALED WITH QUALIFICATIONS; the waiver applies only to B2G-1 and no independent GitHub review occurred.

Owner-approved decision D-B2G-005 freezes B2G-1 as the integrity-pinned static Jobs snapshot. All ten manifest artifact hashes match the current branch; Session 195 offline validator passed 22 checks / 6 warnings / 0 failures with CSV parity/freshness/vacancy checks; F03/F07 closed; Sessions 169, 170 and 197 close their bounded preview, file-recovery and restricted-capture subgates. External consumers remain unknown, with public artifact paths/schema/bytes unchanged. Full generator, same-transaction capture, atomic publication/rollback and database restore move to B2G-2 as hard prerequisites before any future refresh.

**Only remaining B2G-1 seal gate: independent review of PR #15.** Current review count and thread count are both zero. Do not count the sole senior's self-review as independent. B2G-1 is not yet sealed; B2G-2 remains blocked pending that review and formal seal. See Session 200 report and D-B2G-005.

---

## Session 175 — source-bundle contract review and allowlist hardening (2026-12-02)

Starting HEAD `217d14111f8402585078e7143da10589e8920c5b`; branch `senior/b2g-1-data-foundation-2026-12-01`; PR #15 remains open/draft/unmerged.

Recovered and read the Library copy of `ApexJobMasterGPT.md`, the live project-control records, archive index, Sessions 171–174 evidence, the full Session 173 source-bundle contract proposal and current Session 174 validator/fixture/test code.

Independent senior code review found the validator did not enforce the contract's per-table source-column allowlist: arbitrary columns could be declared if the PK was present. Hardened the validator with explicit allowed-column sets for all 14 tables derived from the Session 173 proposal. Synthetic fixtures now use only declared PK columns. The deterministic snapshot ID now includes bundle `status`, preventing an unpinned fixture-only→captured status change. Added negative tests for an unapproved column and status tampering. New suite contains 26 cases.

Commits in this session:
- `c6bc9f27ef8f2bcd128f916829fdcc1d91448e72` — approved source-column allowlist.
- `c9129e7326184bdc5d7d7345f7b86941f7859e50` — schema-allowed synthetic fixture columns.
- `5d3f32716d564cea074b2d3e46889e53aad9484c` — allowlist/status regression cases.
- `2d6c7b346fc6e09057da7c73411d18a8322b8862` — canonicalization helper for the new negative fixture.

**Runtime validation status: PENDING.** This environment cannot resolve `raw.githubusercontent.com` (curl DNS failure), and no GitHub Actions workflow runs are associated with the new commit. The previous Session 174 24/24 PASS applies to the earlier validator version only; it must not be presented as a pass for this 26-case refinement. Syntax checks and the revised suite have not yet been executed. Exact owner-side command is `npm run test:b2g1-source-bundle` after fetching the latest branch.

Owner gave broad authority to proceed with engineering decisions and safe repository changes. This is recorded as approval for offline implementation/review/documentation, not as the specific capture approval required by the Session 173 contract. No Supabase/PostgreSQL connection, SQL, credentials, production data, schema, canonical data, Cloudflare, billing or Actions run occurred.

Final PR head at report preparation: `2d6c7b346fc6e09057da7c73411d18a8322b8862`; PR #15 OPEN / DRAFT / UNMERGED. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Do not capture or seal until runtime evidence, independent review and all substantive data/acceptance gates are addressed.

# Current B2G-1 checkpoint — Session 174 (2026-12-02)

Branch `senior/b2g-1-data-foundation-2026-12-01`; starting HEAD `f39b1e82cfb79b21980f6eb8237e4c5c394053c9`; PR #15 remains open/draft/unmerged. Session 174 added a separate fixture-only private source-bundle validator and synthetic 24-case suite (24/24 PASS locally), with `npm run test:b2g1-source-bundle`. This does not alter canonical Jobs data or NUMBERS, and is not a database capture. Sessions 171–173 are now indexed in the report archive. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.

# Current B2G-1 checkpoint — Session 147 (2026-12-01)

Branch `senior/b2g-1-data-foundation-2026-12-01`; F03 source consumer audit commit `286d9e464318579e5ade49252ae7d4176da16970`; PR #15 OPEN / DRAFT / UNMERGED. All 35 exam source_url values remain null. Static CSV carries the field, but Jobs HTML ignores `e.source_url` and hardcodes no official exam link; authority-homepage candidates are not exam evidence. Composite/multi-cycle records require family-vs-cycle source semantics. Proposed conditional HTML link and cycle-scoped evidence; no code/canonical changes or runtime tests. F03/F07 HIGH/OPEN; B2G-1 NOT ACCEPTED/NOT SEALED.

# Current B2G-1 checkpoint — Session 146 (2026-12-01)

Branch `senior/b2g-1-data-foundation-2026-12-01`; proposal commit `106f554afe3ca00e650f2240bf94997d4594a4fa`; PR #15 OPEN / DRAFT / UNMERGED. Exact 13-row WB-DA evidence_url patch proposal prepared (13 research-added member rows, null → official UDMA identity-list URL); exact-SHA checked, no canonical relation changed. Proposal AWAITING OWNER APPROVAL / NOT APPLIED. Source limitation: page last updated 2025-10-10, raw HTML not archived, and narrative/table denominator wording remains qualified. F07 ledger has 37/59 exact cycle/notice rows unbound. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; G-11 deferred/open/not sealed; M5 not accepted.

# Current B2G-1 checkpoint — Session 145 (2026-12-01)

Branch `senior/b2g-1-data-foundation-2026-12-01`; final F07 ledger SHA `0eaa2f6cbb35fd6f1d4047c3d7172b8ef9672e86`; PR #15 OPEN / DRAFT / UNMERGED. PSC Announcement 122/2024 now evidence-binds 12 legacy-domain rows as aliases, not separate conductors. WBSSC current/old host evidence now covers six rows: old host is an official notice publisher for 2nd SLST(AT) 2025, other old-host rows are identity-only, current host identity is confirmed but exact cycle roles remain open. Ledger: 59 rows, 22 bounded identity/cycle/alias dispositions, 22 first-party URLs, 37 still unbound to exact cycle/notice. No canonical/code changes or runtime tests. F07 HIGH/OPEN; B2G-1 NOT ACCEPTED/NOT SEALED; B2G-2 BLOCKED; G-11 deferred/open/not sealed; M5 not accepted. See Session 145 report.

# Current B2G-1 checkpoint — Session 144 (2026-12-01)

Branch `senior/b2g-1-data-foundation-2026-12-01`; final substantive ledger SHA `d448ebf34385d02ed307539881460130d0eacc7c`; PR #15 OPEN / DRAFT / UNMERGED. F07 59-edge cycle/evidence ledger created and reconciled: 59 rows, 15 columns, 59 unique keys, zero mismatches to canonical edges; 30 evidence pointers resolve. Four first-party URLs are attached to bounded edge evidence; edge 31 is alias-only; 54/59 rows remain unbound to exact cycle/notice. No canonical/code changes or runtime tests. F07 HIGH/OPEN; B2G-1 NOT ACCEPTED/NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED/OPEN/NOT SEALED; M5 NOT ACCEPTED. See Session 144 report.

# Current B2G-1 checkpoint — Session 143 (2026-12-01)

Branch `senior/b2g-1-data-foundation-2026-12-01`; substantive F07 audit commit `48aa21a0d0e54e9de18c630d79854c6b6500cf95`; PR #15 OPEN / DRAFT / UNMERGED. Session 143 confirms the 59-edge role problem is also a consumer problem: all `exam_authority` memberships are rendered as conducting bodies regardless of `role`; validator enforces legacy `exams.authority_slugs` parity. Role-aware consumers, cycle/notice schema and migration crosswalk must be approved and designed together. New audit: `docs/b2g/B2G-1_F07_CONSUMER_COMPATIBILITY_AUDIT_SESSION143_2026-12-01.md`. No canonical/code changes or tests. F07 HIGH/OPEN; B2G-1 NOT ACCEPTED/NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED/OPEN/NOT SEALED; M5 NOT ACCEPTED.

# Current B2G-1 checkpoint — Session 142 (2026-12-01)

Branch `senior/b2g-1-data-foundation-2026-12-01`; PR #15 OPEN / DRAFT / UNMERGED. Data candidate `54399477938b8fad95a826f5813cdffc1f35efaf` applies the owner-approved exact 12-row post source_url patch; only posts.json and regenerated posts.csv changed in that data commit. Owner-run exact-SHA Termux checks: three syntax checks PASS; all five static CSV projections byte-identical; enhanced validator 18 checks PASS, 6 warnings, 0 failures. Twelve of 348 posts now have approved source_url values; 336 remain null. Session 142 report is indexed in session-reports/README.md. Control-record commit `41ae23db837d9ba7ed07acfbea09d53145b7d0e9` records the approval, exact output and remaining blockers. Focused freshness regression was not rerun at the data candidate; Session 140's separate PASS remains evidence for unchanged code/test. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. No merge, deployment, production/DB, billing, Actions or secret change.

# Current B2G-1 checkpoint — Session 141 (2026-12-01)

Branch `senior/b2g-1-data-foundation-2026-12-01`; current live head must be rechecked before further writes; PR #15 OPEN / DRAFT / UNMERGED. Session 140 owner-run freshness validation PASS: four exact blobs matched at code/test SHA `f4d16562055e4e34af0650a0fe85818d1fb4a2de`, Node v24.22.3, four syntax checks and focused regression PASS. Session 141 revalidated the exact 12-row post source_url proposal against issuer sources; WBBPE direct PDF retrieval timed out although official indexed text confirms the post; Upper Primary source is statutory Rules 2025, not a current recruitment notice. No canonical data changed. The exact 12-field patch and v1 source_url semantics require explicit owner approval. Session 135's 18-check validator (six warnings, zero failures) and five CSV parity checks remain applicable only to the previously verified unchanged nine-file scope. Remaining blockers: F03, F07, 348 null post source URLs (12-row proposal only), vacancy/post candidates and unreadable attachments, 13 null WB-DA evidence URLs, 238 withheld/unreconciled post_department rows, external consumer inventory, atomic snapshot provenance, trust/rollback, independent review and Cloudflare preview. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN; M5 NOT ACCEPTED. Read Session 141, then Session 140/139 reports and current controls before continuing.

# Current B2G-1 checkpoint — Session 137 (2026-12-01)

Branch `senior/b2g-1-data-foundation-2026-12-01`, starting HEAD `2020ffe7d5af0d3c2cc77056191cf21f4a575448`; PR #15 is still in the open review set. Session 135 owner-run validation remains applicable: compare against its exact tested SHA shows documentation-only changes (55 paths; zero code/data paths). Session 136 exam dispositions are retained. Remaining independent blockers: F03 source/cycle completeness and null-preserving MVI Technical; 12-row post source_url patch and field semantics await approval; F07 59/59 roles remain `conducting`; vacancy_post 0 with 12 candidates / 7 new post identities; unreadable attachments, department conflicts, trust/consumer/rollback acceptance. No canonical mutation. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; G-11 DEFERRED / OPEN; M5 NOT ACCEPTED. Read Session 137 report and latest controls before continuing.

## Session 83 addendum — B2G-1 current status

Original WBSSC Special Education Teacher notice recovered; generic post remains REVIEW_REQUIRED due separate WBBPE primary stream. External ledger: 12 VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY, six no-source. Enhanced validator/static exporter pinned to exact candidate SHA; owner-run Termux pending. Post source_url, exam content and authority-role proposals remain NOT APPLIED. B2G-1 NOT ACCEPTED.
 
## Session 82 addendum — B2G-1 current status

Official WBBPE and WBCSSC evidence establishes separate Special Education Teacher recruitment streams; the original WBCSSC 09-09-2025 notice remains necessary for exact level mapping. The generic special-education row remains unverified for canonical provenance. Session 82 triage and report are indexed. B2G-1 remains IN PROGRESS / NOT ACCEPTED; enhanced validator and static exporter still require owner-run Termux checks.

## Session 81 addendum — B2G-1 current status

Six PSC exam content/cycle findings (F03 HIGH), co-op/KPS authority-role findings (F07 HIGH), 12 exact external post sources plus four identity-review records and 11 remaining no-source posts. Enhanced validator and static exporter require owner-run Termux checks. B2G-1 remains IN PROGRESS / NOT ACCEPTED.
 
## Session 80 addendum — external post source coverage update (2026-12-01)

The external ledger has 21 source records for 27 internally untraced posts: 12 exact VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY; six have no external source record. All 348 public source_url fields remain null. See `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`.
 
## Session 80 addendum — external post source evidence (2026-12-01)

Ten of 27 internally untraced posts now have official external source evidence; 17 remain without external evidence. All 348 public post source_url fields remain null. See `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`. No canonical post rows changed.
 
## Session 80 addendum — PSC exam content status (2026-12-01)

Six PSC-linked exam records need cycle/content correction; F03 HIGH / OPEN. The evidence-backed review is `docs/b2g/B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`. No canonical exam rows were changed. B2G-1 remains IN PROGRESS / NOT ACCEPTED.
 
## Session 80 addendum — vacancy/post status (2026-12-01)

The seven notices have been reviewed against official sources. A candidate 12-edge vacancy_post mapping and seven new post identities are documented but NOT applied. Two notice attachments remain unreadable; department context conflicts and stale notice-state findings remain open. See `docs/b2g/B2G-1_VACANCY_POST_RECONCILIATION_2026-12-01.md`. B2G-1 remains IN PROGRESS / NOT ACCEPTED; B2G-2 blocked.
 
# Project control — current operating status (2026-12-01)

**Current focus:** B2G-1 Jobs data foundation reconciliation. PR #15 remains draft/open/unmerged. Session 79's corrected validator version passed owner-run Termux (14 checks, 4 warnings, 0 failures); Session 80 added lineage and semantic checks that await owner runtime execution. B2G-1 is not accepted; B2G-2 cannot start until B2G-1 is accepted. B2F G-11 remains deferred/open/not sealed; B2F/M5 remain unaccepted.

Read next: `CURRENT_STATE.md`, `MASTER_ROADMAP.md`, `WORK_REGISTER.csv`, `BLOCKERS.md`, `ACCEPTANCE_GATES.md`, `EVIDENCE_INDEX.md`, `DECISIONS.md`, `SESSION_LOG.md`, and the Session 80 report.

## B2G Jobs blueprint track — 2026-12-01

The owner adopted `05_GRAND_BLUEPRINT_JOBS (1).pdf` as the Jobs product/UX north star and authorized B2G to proceed independently while B2F G-11 remains deferred. B2G-0 is SEALED for documentation/reconciliation only. Read `docs/b2g/B2G-0_BLUEPRINT_ADOPTION_AND_REPOSITORY_RECONCILIATION.md` and `docs/b2g/B2G-0_ACCEPTANCE.md` before starting B2G-1. B2G IDs are additive; they do not replace B0–B11/R0–R11 or M5 G-01…G-13. G-11 remains OPEN / DEFERRED / NOT SEALED; B2F/M5 are not accepted. $0 budget and no-Actions/no-production/no-merge/deploy constraints remain binding.

## Session 71 native Termux build research — 2026-12-01

Official Termux PostgreSQL package recipe explicitly rejects on-device builds and contains Android-specific configuration/patches; Termux build docs expect host build/NDK tooling. Do not run the package build system on-device. A direct upstream PG17 compile is unproven; next step is read-only dependency inventory only. See Session 71 report and D-B2F-G11-013 addendum.

## Senior Session 71 — Native Termux route resumed (2026-12-01)

The owner exited the existing Ubuntu PRoot shell with `exit` and returned to the original Termux F-Droid shell (`0.119.0-beta.3`, `aarch64`). Read-only checks confirm no PostgreSQL package or `pg_dump`/`pg_restore`/`psql` binaries are installed; the configured native Termux mirror offers PostgreSQL 18.7 and `libpq` 18.7, not PG17 in the inspected results. Do NOT install PG18: Supabase databases are PG17.11/17.12 and a newer-major dump is not a safe assumed restore path into an older major server. The native shell is a distinct route from Ubuntu/PRoot; this does NOT reverse D-B2F-G11-003 or authorize PRoot experiments. Investigate a native Android ARM64/Bionic PostgreSQL 17 client build from official sources first; no package update/install, source download, compile, database access or data transfer yet. Preserve all prior Colab/Cloud Shell/Codespaces/Actions/Supabase/Neon/Box constraints in Session 71 report. G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. Report: `session-reports/SESSION-2026-12-01-71-senior-B2F-G11-native-Termux-route-resumption.md`.

## G-11 Android/Termux continuity — Senior Session 62 (2026-11-30)

**IMPORTANT — DO NOT RESTART TERMUX SETUP OR PRoot PG17 EXPERIMENTS.** The owner already completed Termux F-Droid + Ubuntu 24.04.5 ARM64 PRoot setup and more than one day of related work (owner-reported). Sessions 49–52 document environment setup, PGDG configuration, APT simulations and package-script review. Session 52 explicitly decided not to install PG17 in this PRoot environment because the package helper still requests service start and the policy/rollback path could not be proven safe. Session 54 explicitly says not to repeat PRoot package experiments or Codespaces setup. Session 61's generic client-only APT simulation is withdrawn: the captured output proposes 4 upgrades / 71 new packages including PostgreSQL server, systemd, cron, DBus and core-library upgrades. Do not run it. See Session 62 and D-B2F-G11-003. Any reconsideration requires materially new evidence, complete prior-history review and explicit owner approval. Continue via repository-level alternative route analysis; no owner terminal action is currently required.

## B2F Android-only G-11 continuity — Senior Session 50 (2026-11-30)

Session 50 achieved a zero-upgrade PostgreSQL 17.12 package simulation (0 upgrades, 24 new packages, 0 removals) by explicitly pinning the four installed core-library versions. This is simulation only. The downloaded postgresql-common maintainer script was inspected; it creates createcluster.conf and contains guarded service-start paths. The existing policy-rc.d (exit 101) remains unchanged. The version-specific postgresql-17 package script must still be inspected for automatic cluster creation. Resume with download-only `apt-get download postgresql-17` inside the existing Ubuntu PRoot shell. No PostgreSQL installation, cluster, service, database export or restore has occurred. Production/validation remain untouched; G-11 OPEN; B2F not sealed.


## B2F Android-only G-11 continuity — Senior Session 49 (2026-11-30)

The owner is using Android/Termux only and requires zero cost. Session 49 established Ubuntu 24.04 PRoot and configured signed PGDG ARM64 package metadata for PostgreSQL 17.12. Termux's native repository exposes PostgreSQL 18.7 only, not PG17. Ubuntu installation simulations still require four core library upgrades and full systemd; no PostgreSQL install was run. The next agent must resume from the pending constrained simulation recorded in Session 49. Production and validation remain untouched; G-11 is still OPEN and B2F is not sealed.

# Apexia Jobs — Project Control Centre

**Control-centre status:** LIVE on `jobs/m5-primary-recovery` after merged PR #2  
**Bootstrap merge:** `a783d659443953086eeda0f5bfd82b35f5542788` (PR #2)  
**Last verified:** 2026-11-29 (Senior Session 34 — independent validation security-remediation review; no database changes)
## Purpose

This directory is the durable, working project memory for Apexia Jobs. It coordinates the job-source catalogue, competitive-examination inventory, syllabus research handoff, reader engine, evidence, risks, junior assignments and milestone acceptance.

It does not replace:
- the immutable independent M5 audit at `docs/audits/M5-independent-audit/`;
- the existing M5 execution history at `docs/m5/`;
- the canonical public data files at `public/data/jobs/`;
- owner-approved decisions or the master protocol.

## Read these files first in every new session

1. `CURRENT_STATE.md` — verified repository and work status.
2. `MASTER_ROADMAP.md` — milestone order and dependencies.
3. `WORK_REGISTER.csv` — canonical work-package status.
4. `BLOCKERS.md` — unresolved blockers and smallest next action.
5. `DECISIONS.md` — accepted decisions and their authority.
6. `JUNIOR_TASKS.md` — the only authoritative junior assignment queue.
7. `ACCEPTANCE_GATES.md` — what must be proven before M5 can be accepted.
8. `EVIDENCE_INDEX.md` and `FOUNDATION_AUDIT.md` — source evidence and the current engineering assessment.
9. `SESSION_LOG.md` — concise chronological operational handover.
10. `session-reports/README.md` — append-only archive index of detailed session/agent reports; read the latest reports for continuity.

## Source-of-truth order

Apply the user's current master protocol and the latest explicitly owner-approved decision first. Then use the live development branch and its approved project-control records. Preserve the independent audit as a historical finding record. Treat earlier documents, source lists, reconstructed assignments, search results and agent recommendations as evidence leads until verified.

A newer timestamp, filename or higher record count does not by itself make a document authoritative.

## Identity model — do not collapse these entities

Keep separate records for:
- **Authority / organisation:** the department, board, commission, district body, municipality, university, PSU or other public institution.
- **Official website / host:** the organisation's verified web presence; one organisation may have multiple sites and one host may serve multiple organisations.
- **Source route:** the exact official listing, recruitment, career, notice, result or application page.
- **Recruitment responsibility:** conducts an examination, directly recruits, publishes a recruitment notice, accepts applications, or has no verified recruitment role.
- **Examination / recruitment route:** a named process, post, cycle, stages and official scheme/notification.
- **Notice / document:** a specific advertisement, corrigendum, result, panel, admit card or other publication.
- **Syllabus structure:** stage, paper, subject, topic and subtopic. This belongs to the separate syllabus/learning workstream and must retain its official source.

An authority count, host count, source-route count, exam count, notice count and reader-profile count are different denominators.

## Evidence vocabulary

Use `VERIFIED`, `PARTIALLY VERIFIED`, `UNVERIFIED`, `CONTRADICTED`, `BLOCKED` and `NOT APPLICABLE`. Also distinguish implementation status from evidence status and owner acceptance.

For an important factual row preserve its official URL, exact route URL, source identity, observed date, publication date if available, evidence location/excerpt, capture hash where applicable, method, reviewer, confidence, conflicting evidence and next check.

Do not treat a search snippet, directory count, HTTP 200, page-one capture, inserted row or passing fixture as proof of complete recruitment coverage.

## Junior-agent control

The senior controls task selection, scope, allowlisted files, priority, branch/base SHA, review and acceptance. A task must exist in `JUNIOR_TASKS.md` before execution. The junior submits evidence; only the senior can accept or reject it. Separate tasks by non-overlapping output paths. The project-control centre is live after PR #2 merged. Continue to verify live branch HEAD and current record contents before each assignment or consequential action.

## Change control

- The canonical development branch is `jobs/m5-primary-recovery`, not the repository default branch `main`.
- The independent audit branch and PR #1 must remain unchanged unless the owner explicitly approves an action.
- Work on isolated branches and use pull requests for meaningful changes.
- Do not merge, deploy, write to production, alter Supabase, change security or rewrite canonical data without the approvals in the master protocol.
- PR #2 established the documentation-only control centre and was owner-merged. Further meaningful changes use isolated senior/junior branches and reviewed pull requests; small project-control bookkeeping updates may be committed directly by the senior only when non-destructive, scope-limited and protected by an exact expected-HEAD check.
- Never put secrets, credential values or token-bearing screenshots in this directory.

## Product and UX direction

Keep the owner-locked gold/yellow and warm-cream visual system. Prioritise plain language, mobile-first navigation, readable typography, meaningful grouping, accessible tap targets and clear evidence/status language. Avoid a visual redesign until the underlying authority, route and exam records have been audited; do not make an unreliable catalogue look complete through design.

## B2F continuity — Session 34

Session 34 supersedes Session 33's initial broad-revocation recommendation. The existing validation security migration chain is the primary design reference: old Jobs views are security_invoker and hidden; seven curated v2 views use column-limited grants; jobs.search and owner count functions are invoker; is_owner_admin remains authenticated-only; internal mail/push tables are service-only. One validation gap remains: resources_public_read still calls is_owner_admin from an anon policy while anon EXECUTE is revoked, and validation resources has zero rows. Split/test this before production. The latest owner-directed B2F work remains on draft PR #12 (`707e20525422adc0b75df7b55d0f0b462693b017` at the last pre-archive-index-sync check; open, unmerged, stacked on PR #11). Session 33 added `docs/project-control/B2F_PRODUCTION_SECURITY_COMPATIBILITY_REMEDIATION_PLAN.md`; Session 34 revised it to match the validation migration chain and documented the resources policy defect. Both reports are indexed. The review found exposure beyond the eight Jobs views: three Jobs base tables and three service-only public tables also have anon/auth grants. Static Jobs search uses generated JSON; no dependency on the legacy Jobs views/RPC was found in reviewed source, but external/legacy consumers still require inventory. Policy-aware `is_owner_admin()` restrictions, trigger preservation, service_role Edge Function access, backup/restore, real JWT/REST and exact-SHA tests remain open. Production and validation are unchanged; B2F NOT SEALED and B2G BLOCKED.

## Key files

- `session-reports/README.md` — indexed session archive and report requirements. Each meaningful agent session adds a separate dated report; this is distinct from task submissions and implementation files.

- `FOUNDATION_AUDIT.md` — current data and job-engine baseline findings.
- `MASTER_ROADMAP.md` — dependency-aware work plan.
- `JUNIOR_TASKS.md` — assignments and submission lifecycle.
- `evidence/source-discovery/README.md` — official directory discovery leads and limitations.


**Current B1 disposition:** B1.1–B1.6 are formally sealed as COMPLETE WITH QUALIFICATIONS under owner instruction. Global R1 completeness remains PARTIAL / OPEN under PC-B-001 and PC-B-005; G-01 is not passed. B2 is next but has not been started.

**B1 integration:** PR #9 merged into jobs/m5-primary-recovery at 01a1cc8ea54b5064a4029565c259e919faea8e07. B2 remains not started.


## B2F continuity update — 2026-11-29

The owner-directed B2F security/runtime/persistence track is active on the stacked draft PR #12. Its latest verified session-33 head is `fabbc50d32071003bdd7a1a1e6ce42c9229b1d24`; it is not yet integrated into the canonical development branch. Validation persistence is implemented and partially tested; production security, real JWT/REST integration, backup/restore and final-SHA regression remain open. Canonical B2 identity reconciliation remains a separate open work package; B3 is not started.



## Mandatory agent bootstrap — read before any work

For every senior-agent/session takeover, read these in order before making changes:
1. Repository copy of `ApexjobmasterGPT.md` (the user's governing operating manual; locate its current tracked path if not at repository root).
2. `docs/project-control/CURRENT_STATE.md`.
3. `docs/b2g/B2G-2_DESIGN_SYSTEM_ACCEPTANCE_PLAN.md` whenever B2G-2 is active.
4. `docs/project-control/MASTER_ROADMAP.md`.
5. `docs/project-control/ACCEPTANCE_GATES.md` and `docs/project-control/BLOCKERS.md`.
6. Latest session report in `docs/project-control/session-reports/README.md` and its linked report.
7. `docs/project-control/EVIDENCE_INDEX.md`, then relevant source/evidence artifacts.

Before action, verify actual branch, HEAD, PR state, worktree and current control-file contents. Treat the newest explicit owner decision as authoritative. Do not rely on chat summaries or stale status statements where repository evidence can be checked. Do not begin B2G-2 implementation before completing B2G-2.1's audit/reuse map. One senior owns all work; no junior delegation. Zero-cost and all existing approval gates remain binding.

## Relay update — Senior Session 203 (2026-12-02)

B2G-2.1 source/repository audit is complete and indexed in `session-reports/README.md`. Read `docs/b2g/B2G-2.1_EXISTING_JOBS_UI_REPOSITORY_AUDIT_SESSION203_2026-12-02.md` before B2G-2.2. Canonical Jobs is generated static HTML; reuse existing tokens, primitives and progressive enhancement. Preserve frozen B2G-1 data, no-JavaScript contract, zero-cost and owner-approval gates. Session 203 was source inspection only; no local worktree, browser or runtime test is claimed.

## Relay update — Senior Session 204 (2026-12-02)

B2G-2.2 design-token foundation is complete with a validation qualification. Read `docs/b2g/B2G-2.2_DESIGN_TOKENS_CONTRACT.md` and Session 204 report before B2G-2.3. Use `app/jobs/_shared/tokens.css` as the Jobs token source; component/page CSS now consumes semantic colour and font-weight tokens. Run `npm run check:b2g2-tokens` in the next available local checkout. The generated public Jobs CSS remains unchanged until B2G-2.7 integration. Preserve the locked brand palette, B2G-1 data freeze, zero-cost and production approval boundaries.

## Relay update — Senior Session 205 (2026-12-02)

B2G-2.3 core component contract is complete with a runtime-test qualification. Read `docs/b2g/B2G-2.3_CORE_COMPONENTS_CONTRACT.md` and Session 205 report before B2G-2.4. Existing Jobs primitives and pure HTML factories are reused; no framework/dependency added. Unknown/not-published status is neutral, not Closed. Run `npm run test:b2g2-components` in the next available local checkout. Public generated CSS remains unchanged until 2.7. Preserve static routes, frozen B2G-1 data and all safety boundaries.

## Relay update — Senior Session 206 (2026-12-02)

B2G-2.4 shared layout/navigation is complete with a runtime/device qualification. Read `docs/b2g/B2G-2.4_SHARED_LAYOUT_NAVIGATION_CONTRACT.md` and Session 206 report before B2G-2.5. The static Jobs footer now sits outside main; home/footer current states and mobile wrapping navigation are defined. Run `npm run test:b2g2-layout` in a local checkout and verify no overflow on real Android widths during 2.6/2.8. Generated output remains unchanged until 2.7. Preserve no-JS, route and B2G-1 data contracts.

## Relay update — Senior Session 207 (2026-12-02)

B2G-2.5 domain components are complete with runtime-test qualification. Read `docs/b2g/B2G-2.5_DOMAIN_COMPONENTS_CONTRACT.md` and Session 207 report before B2G-2.6. Run `npm run test:b2g2-domain` in a local checkout. Important: current generated output is stale vs current data/source (sites 28 conduct/240 publish vs 0 verified cycle edges; notices build 2026-11-23 still shows a 2026-11-26 deadline as Closing soon). Do not edit generated pages manually or promote legacy associations. Reconcile all output in B2G-2.7 using a clean candidate.


## B2G-5 sub-milestone delivery plan (Session 245)
B2G-5 has gates 5.1–5.8. Read [B2G-5_SUBMILESTONE_DELIVERY_PLAN.md](../b2g/B2G-5_SUBMILESTONE_DELIVERY_PLAN.md) for status/dependencies/exit criteria/handover and [Watchdog Tier 1 architecture review](../b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md) for design background. B2G-5 remains offline/design only; runtime gates unresolved.

## B2G-6 submilestone delivery plan — Session 262 (2026-12-06)

Read `../b2g/B2G-6_SUBMILESTONE_DELIVERY_PLAN.md` before starting B2G-6. It defines 6.1–6.8 and 7.0 B2G-7 readiness, dependencies, detailed work checklists, exit criteria and the hard design-only / $0 boundary. All gates NOT STARTED. Next action: 6.1 bootstrap/control reconciliation, then 6.2 read-only repository inventory. No runtime, Actions, network, DB, secrets, deployment, billing or M6 authority.

## Senior Session 263 — B2G-6.1 completed (2026-12-06)

B2G-6.1 bootstrap/scope/control reconciliation **COMPLETE** from live GitHub and governing controls. Exact bootstrap PR head: a678482ddafd2edcde0732f79337801f54e0340b; PR #15 OPEN/DRAFT/UNMERGED. B2G-5 owner-accepted qualified seal and offline-only boundary confirmed. Next is **6.2 read-only repository capability/evidence inventory**. No runtime, Actions, network, DB, secrets, deployment, billing or M6 authority. Full record: [Session 263](session-reports/SESSION-2026-12-06-263-senior-B2G6-1-bootstrap-scope-control-reconciliation.md).


## Senior Session 264 — B2G-6.2 repository inventory (2026-12-06)

B2G-6.2 **COMPLETE WITH QUALIFICATIONS — STATIC REPOSITORY INVENTORY ONLY**. Path-level inventory and capability matrix: docs/b2g/B2G-6.2_REPOSITORY_CAPABILITY_AND_EVIDENCE_INVENTORY_2026-12-06.md; report: docs/project-control/session-reports/SESSION-2026-12-06-264-senior-B2G6-2-repository-capability-inventory-and-qualified-closeout.md. Reusable Tier 1 readers, capture/provenance, offline diff/batch/review contracts and tests were mapped. Secure production transport, NIC reader coverage, independent corroboration/host policy, durable DB atomicity, authenticated review/publication and account-specific $0 headroom remain absent/unproven/unknown as detailed in the inventory. Six workflow definitions were inspected; none executed. No tests, network, DB, secrets, deployment, billing, production or canonical-data action. Next: B2G-6.3 walled-host admission/URL-scope policy. M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE.


## Current project checkpoint — Senior Session 265 (2026-12-06)

- **B2G-6.1:** COMPLETE. **B2G-6.2:** COMPLETE WITH QUALIFICATIONS (static inventory). **B2G-6.3:** COMPLETE WITH QUALIFICATIONS (documentary host admission/URL-scope policy only).
- **Next:** B2G-6.4 independent corroboration and evidence model; documentary/read-only only.
- **Policy:** `../b2g/B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md`. No live host admitted; no production allowlist or enforcement.
- **PR #15:** OPEN / DRAFT / UNMERGED. **M5:** NOT ACCEPTED. **B2F G-11:** DEFERRED / OPEN / NOT SEALED. **Separate M6:** CLOSED / NOT ELIGIBLE until explicit M5 owner acceptance.
- No Actions/network/runtime/DB/secrets/deployment/billing/paid-resource or merge action occurred.
- **Report:** [Session 265](session-reports/SESSION-2026-12-06-265-senior-B2G6-3-walled-host-admission-and-url-scope-policy.md).


## Current project checkpoint — Senior Session 265 (2026-12-06)

- **B2G-6.1:** COMPLETE. **B2G-6.2:** COMPLETE WITH QUALIFICATIONS (static inventory). **B2G-6.3:** COMPLETE WITH QUALIFICATIONS (documentary host admission/URL-scope policy only).
- **Next:** B2G-6.4 independent corroboration and evidence model; documentary/read-only only.
- **Policy:** `../b2g/B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md`. No live host admitted; no production allowlist or enforcement.
- **PR #15:** OPEN / DRAFT / UNMERGED. **M5:** NOT ACCEPTED. **B2F G-11:** DEFERRED / OPEN / NOT SEALED. **Separate M6:** CLOSED / NOT ELIGIBLE until explicit M5 owner acceptance.
- No Actions/network/runtime/DB/secrets/deployment/billing/paid-resource or merge action occurred.
- **Report:** [Session 265](session-reports/SESSION-2026-12-06-265-senior-B2G6-3-walled-host-admission-and-url-scope-policy.md).

## Current project checkpoint — Senior Session 345 (2026-12-08)

- **B2G-8.0:** COMPLETE WITH QUALIFICATIONS — source-level inventory; 37/37 route/page entry points classified.
- **B2G-8.1:** COMPLETE WITH QUALIFICATIONS — owner-authorised offline product contract/freshness baseline. Independent human review NOT PERFORMED; Bengali/Hindi copy requires native-language product review before release.
- **Next:** B2G-8.2 cache integrity/privacy/security/update design only. B2G-8.3 implementation remains separately gated and requires explicit owner approval.
- **PR #19:** OPEN / DRAFT / UNMERGED. No merge or deployment.
- **No:** application/service-worker/manifest/UI/server/DB/auth/RLS/push changes, build/tests/runtime/device/accessibility/Actions/deployment/billing.
- **M5:** NOT ACCEPTED. **B2-F G-11:** DEFERRED. **M6:** remains gated.
- **Report:** [Session 345](session-reports/SESSION-2026-12-08-345-senior-B2G8-1-contract-completion-and-qualified-seal.md).



### Session 348 path-level inventory addendum

Published `docs/b2g/B2G-8.3_PUBLIC_RESOURCE_INVENTORY_SESSION348_2026-12-08.csv`: all 762 public blobs are listed with path, Git size, blob SHA and provisional disposition. One blueprint excluded; 761 others not admitted. The CSV is an inventory only, not a cache allowlist or device budget. Follow-on documentation commit: `b2ac7214324c511ea488d7bcf5b0f5ff05e67c25`.

### Session 372 final automated result

B2G-8.5 Actions run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333) SUCCESS: 7/7 8.5 source checks, inherited 8.4 suites 28/28 and 16/16, TypeScript/build, 1,300 pages and repository assertions PASS at `7a57d672c09c653b485a71c394f6ea0590855c56`. Current PR head `1309fcff49bcd72f46238f25a7e59995488a464d` adds documentation only. Manual/device/browser gates remain NOT RUN; B2G-8.5 IN PROGRESS / NOT SEALED.



## Current project checkpoint — Senior Session 446 (2026-12-10)

- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Owner-approved IP-derived city/region collection removal is source-complete; optional user-selected district retained. Exact-source meta-check 20/20 PASS; repository Node/TS/build/Actions/runtime/manual checks NOT RUN.
- No historical profile values/schema columns deleted or inspected; no DB/schema/auth/RLS/production/deployment/billing/merge action. F9.3-002..007 remain open or unverified. PR #30 OPEN/DRAFT/UNMERGED.
- Report: `session-reports/SESSION-2026-12-10-446-senior-B2G9-3-ip-derived-location-removal-and-source-guard.md`.


## Current project checkpoint — Senior Session 447 (2026-12-10)

- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Admin PIN copy corrected to local convenience lock; current-browser push unsubscribe/re-register UX source implemented; privacy policy corrected to match inspected data flows and disclose absent data-rights/export/delete workflows.
- Exact-source meta-check 41/41 PASS (39 guard assertions + two harness/command checks); repository Node/TS/build/Actions/browser/device/live checks NOT RUN. No DB/schema/auth/RLS/Edge Function/retention/production/deployment/billing/merge change.
- F9.3-003 retention/account-wide cleanup and F9.3-004 operational data-rights process remain open; manual/deployed gates remain unverified. PR #30 OPEN/DRAFT/UNMERGED.
- Report: `session-reports/SESSION-2026-12-10-447-senior-B2G9-3-admin-pin-push-lifecycle-and-policy-corrections.md`.


## Current project checkpoint — Senior Session 460 (2026-12-10)

- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Instant/digest mail-lifeline now logs pending before provider send, finalizes sent/failed, and conditionally retries only failed rows. Added lifecycle helper/tests and npm test command; candidate source SHA 26b0d9d.
- Deno test command, Node/TS/build, Actions and deployed email delivery NOT RUN. Cross-invocation cap reservation, stale pending recovery, historical sent-row reconciliation, retention and data-rights remain open. No production/DB/ACL/RLS/deployment changes.
- Report: `session-reports/SESSION-2026-12-10-460-senior-B2G9-3-mail-lifeline-delivery-state-correction.md`.

## Session 463 addendum — migration-history blocker

The active production database has no supabase_migrations schema or schema_migrations table; list_migrations is empty. The repository contains 13 SQL files, but the B2F schema-only reconstruction is expressly not a historical migration chain and the B2F security remediation is explicitly validation-only/not approved for production. New P1 F9.3-010: establish an authoritative live schema/ACL/function baseline before any production DDL. No migration was applied.

## Session 463 addendum — mail_log ACL nuance

has_table_privilege confirms anon/auth have all seven privileges on public.mail_log, including TRUNCATE and REFERENCES. RLS does not protect those whole-table operations. No direct HTTP exploit path was demonstrated, but F9.3-011 is recorded as P1 least-privilege exposure. No production change was made.


## Current project checkpoint — Senior Session 507 (16 December 2026)

- Completed an offline structural review of the saved WBMSC recruitment route and classifier fixture. Exact row parity is 68/68 for serial, title, recruitment reference, displayed date and PDF href; 68 rows contain 67 distinct PDF targets, with one repeated target on rows 37/63.
- The saved page has no visible pager/terminal marker. This is not proof of a complete listing. WBMSC `M5-FA-051` remains `SOURCE_CAPTURED_REVIEW_PENDING`, profile NOT_ASSESSED, zero Stage 1 cards; PDFs uninspected. The previous date-span note is corrected by a dated report to 30-Jul-2014–13-Mar-2026.
- Existing M5 Python test job 294/294 passed at SHA `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`; overall integrated run failed on the separate read-only anonymous Data API job. No new CI dispatched or canonical/source data changed.
- Report: `session-reports/SESSION-2026-12-16-507-senior-M5-R7-WBMSC-capture-fixture-parity-review.md`. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. CF-M5-07 and CF-M5-12 remain open.

---

## Session534 final-tip CI status — latest PR #35 head (17 December 2026)

Current branch head `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`; PR #35 remains OPEN / DRAFT / UNMERGED on PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. Actions [49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349) completed FAILURE 4/6: API, web, M5 Python and mail jobs PASS; PostgreSQL 17 and B2G-7.3 jobs failed before tests due Docker Hub HTTP 429 pulling `postgres:17` and `node:22.23.5-bookworm-slim`. Treat those suites as NOT RUN on this head. Previous parent head ae35134 passed 6/6 with unchanged source/test/workflow paths; do not report current head as 6/6. O7 current-tip closeout infrastructure-incomplete; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See Session534 report final-tip addendum.
