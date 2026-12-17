## Session546 — WP-M5.7 P4-to-catalogue metadata crosswalk (17 December 2026)

- Report: `session-reports/SESSION-2026-12-17-546-senior-M5-WP-M5-7-catalogue-crosswalk.md`.
- Addendum: `../m5/WP_M5_7_SCOPE_CATALOGUE_CROSSWALK_SESSION546.md`.
- P4 blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`; current catalogue blob `49b08381ec2af26409c3714860d9a094c4295b2d`.
- All 16 P4 NEEDS-BROWSER host rows join exactly by host string to the current authority catalogue (16/16); all have zero P4 sample_items. Catalogue role/status are review flags, not identity/family/recruitment-route adjudication.
- O6 remains OPEN / NOT IMPLEMENTED. No live fetch or implementation. B2-F G-11 deferred; M5 not accepted; M6 closed/ineligible.

---

## Session545 — WP-M5.7 / O6 host-scope proposal (17 December 2026)

- Report: `session-reports/SESSION-2026-12-17-545-senior-M5-WP-M5-7-host-scope-assessment.md`.
- Proposal: `../m5/WP_M5_7_SCOPE_ASSESSMENT_SESSION545.md`.
- Reconciled frozen P4 blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`: 62 LIST-PARSEABLE, 16 NEEDS-BROWSER, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND; total 145.
- The 16 NEEDS-BROWSER rows are review candidates only (all P4 sample_items = 0); the other 67 non-parseable rows are outside implementation pending evidence. No host is adjudicated browser-only.
- O6 remains OPEN / NOT IMPLEMENTED; exact host scope and capture mode are proposed for owner disposition. No live source acquisition or implementation.
- Session544 exact test SHA `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6` / Actions `50044910308` remains inherited; five later commits are documentation/control-only.
- B2-F G-11 remains deferred. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session544 — WBMSC strict captured-reader hardening (17 December 2026)

- Report: session-reports/SESSION-2026-12-17-544-senior-M5-R7-WBMSC-strict-captured-reader-hardening.md.
- Exact tested PR #35 head: 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6; Actions run 50044910308 COMPLETED / SUCCESS 6/6; M5 Python readers/offline contracts 313 tests / 0 failures / 0 errors.
- Source capture: docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html; SHA-256 1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449.
- Reader blob a60776cdc99d9a976caa2e731519348c81d231fe; test blob d12d62ec9c5828000973aa6159c60c355f4c0541.
- Strict exact-route/table/header, row, same-origin PDF, fixed 68-row, date, pagination fail-closed and shared publication-gate assertions pass. Existing independent raw HTML parity for 68 captured items remains passing.
- WBMSC remains PARTIAL / terminal pagination unproven / zero Stage 1; profile not admitted; M5-FA-051 SOURCE_CAPTURED_REVIEW_PENDING / NOT_ASSESSED. No canonical/production change.
- First attempt badf04b83f89a9a0569129027db1c075ef705d1f failed one stale test assertion only; final corrected head and run are authoritative.

---

## Session543 — exact M5 head and B2G-8.3 cross-stream evidence (17 December 2026)

- **M5 exact current PR head:** `b34223bffd1298fd0b24f8f20595aa869e60ff86`; PR #35 pull_request Actions [50019414277](https://github.com/eduapexia-hub/apexia/actions/runs/50019414277) SUCCESS 6/6; M5 Python readers/offline contracts 310/310. Compare from Session542 tested head `f56ca821...`: 2 commits / 13 paths, documentation/control only. O7 automated exact-head CI pass; manual/deployed/privacy QA remains NOT RUN / UNVERIFIED.
- **B2G-8.3 safety decision:** Session353 / D-B2G-027 accepts only the fail-closed safety interlock; it does not accept offline-cache delivery.
- **B2G-8.3 implementation:** PR #29 head `dce3809140a7c990ffa41402282fbc29d9b529a1`; Actions [48986698214](https://github.com/eduapexia-hub/apexia/actions/runs/48986698214) exact-head SUCCESS. Session484 code candidate `e098ad2dd7d70ff6e03edf07d646ec84ea7b4a7a`, runs 48986265778/48986272018: 21/21 offline integration, 7/7 worker safety; atomic release-state pointer and body/marker read-back; bounded owned-cache LRU/eviction. Production signing, device/browser quota/lifecycle, compressed-size/storage and full release transaction gates remain open. Status OPEN / NOT SEALED.
- **B2-F G-11:** DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session541 — O2 independent custom-source parity and exact automated evidence (17 December 2026)

- Exact test commit / pull_request head: `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`; exactly two changed paths: `app/jobs/_tests/m5/test_custom_wbcsc_reader.py` and `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`.
- Actions [50016061962](https://github.com/eduapexia-hub/apexia/actions/runs/50016061962): COMPLETED / SUCCESS 6/6 on exact `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`. M5 Python readers/offline contracts PASS **310/310**; `test_all_fifteen_items_match_independent_raw_html_extraction` and `test_all_sixty_eight_items_match_independent_raw_html_table_extraction` explicitly PASS. All five other integrated jobs PASS.
- WBCSC test independently extracts 15 pinned ASP.NET ListView records; WBMSC test independently extracts 68 pinned recruitment-table records. Raw captures and SHA-256 provenance were reused; no source acquisition, reader, capture, fixture, canonical assignment, workflow or runtime change.
- O2 gains 83 custom captured-item observations; combined with Session540's 39 WordPress observations, there are 122 item-level pinned parity observations across these scoped sources. O2 remains PARTIAL / OPEN; not 62-host coverage, live-currentness or adjudicated classifier accuracy. WBCSC/WBMSC pagination remains partial and Stage1 output remains zero.
- Session report: `session-reports/SESSION-2026-12-17-541-senior-M5-R7-O2-custom-asp-jsp-independent-raw-source-parity.md`.

---


---

## Session540 — O2 independent raw-source parity and exact automated evidence (17 December 2026)

- Exact test commit / pull_request head: `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7`; single changed code/test path `app/jobs/_tests/m5/test_wp_html.py` (224 additions, 0 deletions relative to the Session539 docs tip).
- Actions [49914247503](https://github.com/eduapexia-hub/apexia/actions/runs/49914247503): COMPLETED / SUCCESS 6/6 on exact `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7`. M5 Python readers/offline contracts PASS 308/308; new `test_all_39_verified_items_match_independent_raw_html_extraction` explicitly PASS; all five other integrated jobs PASS.
- Independent test-side raw HTML extraction compares 39 existing records: SCERTWB 8, WBTIDCL 4, Warehousing Corporation 26, Calcutta Tramways 1. It independently extracts title/description/date display values from captured markup and retains separate URL/listing/origin assertions. No new capture/source or profile/fixture/reader change.
- O2 PARTIAL / OPEN; not a holdout, live-source validation or complete 62-assignment result. O1/O3 PARTIAL; O4 frozen snapshot/join scope only; O5 PARTIAL/BLOCKED; O6 OPEN/NOT IMPLEMENTED. O7 exact-candidate automated CI PASS; manual/device/deployed/privacy NOT RUN / UNVERIFIED.
- Report: [Session540](session-reports/SESSION-2026-12-17-540-senior-M5-O2-independent-wordpress-raw-source-parity.md).

## Session539 — M5 O2 WordPress row-source regression (17 December 2026)

- Test commit / exact pull_request head: `dc56035406227201e4eef6f051dcff9f25e2267e`; single changed file `app/jobs/_tests/m5/test_wp_html.py`.
- Actions [49911766397](https://github.com/eduapexia-hub/apexia/actions/runs/49911766397): COMPLETED / SUCCESS, 6/6. M5 Python readers/offline contracts PASS, 307 tests, 0 failures/errors; the new `test_all_verified_wordpress_profiles_preserve_each_items_source_fields_and_url` explicitly PASS. Anonymous Data API, mail lifecycle, PostgreSQL17 contract, B2G-7.3 and web regression/build PASS.
- Incremental O2 check covers four pinned WordPress profile fixtures: 8 + 4 + 26 + 1 = 39 items. It checks URL/origin and retained source-field consistency, not an independent oracle or whole-source denominator.
- O2 PARTIAL / OPEN; O1/O3 PARTIAL; O4 frozen P4 snapshot only; O5 PARTIAL/BLOCKED; O6 OPEN/NOT IMPLEMENTED. O7 automated exact-candidate CI PASS; manual/device/deployed/privacy NOT RUN / UNVERIFIED.
- Report: [Session539](session-reports/SESSION-2026-12-17-539-senior-M5-O2-wordpress-row-source-provenance.md).

## Session538 — exact-head automated evidence (17 December 2026)

- Actions [49909507698](https://github.com/eduapexia-hub/apexia/actions/runs/49909507698), pull_request event, exact `head_sha=214bdc8653a83ea7bbc5f0e0e0ab72cb54b95d80`, COMPLETED / SUCCESS, 6/6.
- M5 Python readers/offline contracts PASS (includes the two new custom-reader negative controls); web regression/build PASS; disposable PostgreSQL 17 migration/concurrency PASS; B2G-7.3 isolated adapters PASS; row-free anonymous Data API PASS; mail lifecycle PASS.
- Compare from `8a8ef8747f62fa69d95cd77d308b0d41dc881c1c` to tested candidate: 1 ahead / 0 behind, exactly the WBCSC/WBMSC test modules. No application reader, fixture, workflow or runtime path changed.
- Negative-control scope: unrelated page markup remains UNRECOGNISED, not EMPTY, and emits no items/cards. This is not real source-backed EMPTY evidence. O1 remains PARTIAL / OPEN; deployed/privacy and owner acceptance remain open.
- Full report: [Session538](session-reports/SESSION-2026-12-17-538-senior-M5-unrecognised-reader-negative-controls-and-exact-head-CI.md).

## Session537 — exact current PR-head integrated CI evidence (17 December 2026)

- Workflow: [Actions run 49906038175](https://github.com/eduapexia-hub/apexia/actions/runs/49906038175), pull_request event, exact `head_sha=f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63`, COMPLETED / SUCCESS, 6/6 jobs.
- Jobs: web regression/build; disposable PostgreSQL 17 migration/concurrency synthetic contract; M5 Python readers/offline contracts; B2G-7.3 network-disabled synthetic adapters; anonymous row-free Data API probe; mail lifecycle.
- Compare: `4b99b0d108deb4836885f88d9b038ca63e82b472` → `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63` = 1 commit ahead / 0 behind; 13 changed paths, all docs/control only. No app/reader/test/fixture/workflow/runtime paths changed.
- O7 automated current-head CI evidence PASS only. Production schema/migration approval, security acceptance, manual/device/deployed/privacy verification and M5 acceptance remain open/unverified.
- Full report: [Session537](session-reports/SESSION-2026-12-17-537-senior-M5-exact-current-head-CI-and-control-reconciliation.md).

---

## Session536 — exact-head integrated CI success (17 December 2026)

- Tested source/test/workflow HEAD: `4b99b0d108deb4836885f88d9b038ca63e82b472`.
- Integrated PR run [49905292385](https://github.com/eduapexia-hub/apexia/actions/runs/49905292385) — COMPLETED / SUCCESS, all 6/6 jobs: PostgreSQL17 migration/concurrency; M5 Python readers/offline contracts; B2G-7.3 network-disabled synthetic adapters; web regression; anonymous Data API; mail lifecycle.
- PostgreSQL job confirms synthetic exact B2G-9.3 candidate SQL and ACL, UTC reservation, throttle rollover, concurrent-cap contracts passed on disposable PostgreSQL 17.12. The log explicitly excludes authoritative production schema baseline/rollout approval.
- Runner-native fix: official PGDG package installation + `17/main` cluster creation/start + dynamically discovered cluster port; B2G-7.3 exact host Node22.23.5 in isolated network namespace with no default routes and read-only repo mount.
- O7 adopted automated current-candidate CI evidence PASS. Manual/device/deployed/privacy QA remains NOT RUN / UNVERIFIED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Session536 — runner-native CI implementation and validation evidence (17 December 2026)

- Source/workflow commit [09d16d5](https://github.com/eduapexia-hub/apexia/commit/09d16d5b9c6330540d0d13ae585848da6afacfed) modifies only `.github/workflows/b2g93-mail-lifecycle.yml` and `scripts/security/b2g93-postgres-migration-contract.sh`; current prompt-correction commit [58be503](https://github.com/eduapexia-hub/apexia/commit/58be50394edee97f4cd64fbe961bd3b6c70603d8) changes the PGDG helper invocation.
- Actions [49903503423](https://github.com/eduapexia-hub/apexia/actions/runs/49903503423) on candidate 09d16d5: B2G-7.3, Data API, mail lifecycle and M5 Python passed; PG setup failed at interactive Enter prompt, SQL contract skipped; web regression cancelled after branch moved.
- No Actions run was returned for exact candidate 58be503 at final check. Prompt correction is not verified; O7 remains open.
- Earlier exact-head 055de73 run [49902146466](https://github.com/eduapexia-hub/apexia/actions/runs/49902146466) failed 4/6 due Docker Hub rate limiting before the two container-dependent suites.
- No production/database/credential change. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
## Session534 — current PR-head evidence
- PR #35 event head: `ae35134b490a7e2e80350632edbebac55e4855c9`; base PR #32: `0dcd939d3db6d1c286cfcd75b111690963c330db`; merge ref checked by workflow jobs: `a1eef10472d7fee2000a4a8f7c7a4af1da147c46`.
- Integrated Actions run [49890196999](https://github.com/eduapexia-hub/apexia/actions/runs/49890196999) — COMPLETED / SUCCESS, six of six jobs.
- Data API log job ID `153749004633`: masked `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` environment entries present; nine anonymous routes/projections HTTP 200 with no relation rows; negative control HTTP 401. Reachability only.
- Compare `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` → `ae35134b490a7e2e80350632edbebac55e4855c9`: 22 ahead / 0 behind / 16 control/documentation-only paths. Reuse Session533 O4 pinned artifacts `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f` and `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`; do not infer freshness or reader correctness.
- `M5-SUPABASE-CONFIG-483` PARTIAL only. F9.3-007/011 OPEN; F9.3-010 HARD BLOCKER. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. Report: `docs/project-control/session-reports/SESSION-2026-12-17-534-senior-M5-live-head-ci-and-configuration-reconciliation.md`.

---

## Session533 — exact CI and O4 frozen readiness-state evidence (17 December 2026)

- Report: `docs/project-control/session-reports/SESSION-2026-12-17-533-senior-M5-exact-ci-and-O4-state-coverage-reconciliation.md`.
- Exact tested source/test/workflow candidate: `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`; integrated Actions run 49887746048 SUCCESS, all 6/6 jobs, including the M5 Python readers/offline-contract suite.
- WBCSC test blob `e57e399e47df752591fa08271c8ab8038b757910`; WBMSC test blob `fd71e56e3095252bccf22af710b803ae76432086`; source readers/captures remain separate and source states remain PARTIAL / zero Stage 1.
- O4 evidence: P4 readiness blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f` (145/145 unique hosts with explicit states); assignment overlay blob `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7` (62/62 unique parseable hosts joined, zero unmatched). O4 PASS applies only to frozen P4 snapshot state enumeration; it does not prove freshness, source assessment, reader readiness or family identity.
- O2 remains PARTIAL / OPEN; O1 PARTIAL; O3 PARTIAL; O5 blocked; O6 open; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session532 — O2 source URL and null source-field assertions (17 December 2026)

- Report: `docs/project-control/session-reports/SESSION-2026-12-17-532-senior-M5-O2-source-url-and-verbatim-field-assertions.md`.
- WBCSC test target: `app/jobs/_tests/m5/test_custom_wbcsc_reader.py`; source reader unchanged at blob `1cf44e2d2020fc3ac99057399de8d69ab95efad0`; capture `run-45569485098/wbcsc-org-in/route-01.html`, raw SHA-256 `8d2b0d9de0d6a0f24cc40b294053157e0386568b1febfc096d7d5121f7e36f26`; tests now assert source/listing URL and null non-source fields for all 15 partial results.
- WBMSC test target: `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`; source reader unchanged at blob `e4783a9fbbe1c4da98c32ec39d06ed49272dfd2f`; capture `run-45691273691/wbmsc-gov-in/route-01.html`, raw SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`; existing 68-row fixture parity loop retained and now checks source/listing URL plus null description/start/end raw/parsed fields for every row.
- O2 remains PARTIAL / OPEN. CI status is pending for the exact test-change candidate; do not infer a pass.

---

## Session531 — CF-M5-11 fixture-family coverage reconciliation (17 December 2026)

- Report: `docs/project-control/session-reports/SESSION-2026-12-17-531-senior-M5-CF-M5-11-fixture-family-coverage-reconciliation.md`.
- 62-row reconstructed P4 assignment overlay: `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`, blob SHA `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`; P4-derived family counts 25 S3WaaS, 7 WordPress, 14 custom-ASP/JSP, 14 custom-HTML, 2 NIC. Not canonical family adjudication; CF-M5-07 open.
- WordPress dispositions blob SHA `5e8c39527785f2b15ad83e55f8cff33dd2b3a6fd`; four VERIFIED_HTML_PROFILE outcomes and three explicit non-profile dispositions. Profiles source `app/jobs/_watch/wp_profiles.py` blob `8989a91c040ad89de092a2421ca54be64da4bf60`; tests `app/jobs/_tests/m5/test_wp_html.py` blob `a5efa18e4fa5457b0a2ce309146b2aa1af01d289`.
- Custom disposition ledger blob SHA `82f8827a7f0bc165fbc1feb0f3240300df6ea791`. WBCSC reader/test blobs `1cf44e2d2020fc3ac99057399de8d69ab95efad0` / `20684f42105b520d37726080dde8549d027a33f2`; source route hash `8d2b0d9de0d6a0f24cc40b294053157e0386568b1febfc096d7d5121f7e36f26`; source state PARTIAL / 15 page-one items / no Stage 1 due Next/Last postback pagination.
- WBMSC reader/test blobs `e4783a9fbbe1c4da98c32ec39d06ed49272dfd2f` / `001e3637840cbdecd7d22f94e9ea8454d1d6192f`; source route raw SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`; 68 rows / PARTIAL / no terminal-page proof / zero Stage 1.
- Custom HTML: SHG M5-FA-033 historical-only capture, 2015–2020; 13 other reconstructed rows NOT_ASSESSED. NIC: two rows NOT_ASSESSED; no reader/source capture. S3WaaS fixture README and WordPress fixture list pinned in `app/jobs/_tests/m5/fixtures/README.md`.
- CF-M5-11 remains PARTIAL / OPEN; O1 PARTIAL. No test or CI was run.

---

## Session530 — M5 O3 / CF-M5-12 existing-capture scope review (17 December 2026)

- Report: `docs/project-control/session-reports/SESSION-2026-12-17-530-senior-M5-O3-existing-capture-holdout-scope-review.md`.
- Current 139-row captured-title fixture blob SHA: `a400a12a1470f942ce10c6d523678757e1caad0e`; current test blob SHA: `e8de1949ad7df979a74de647f8d7332bec300cb6`; classifier contract blob SHA: `64e9695fc91efbb36269e90930e556b5fb38a000`.
- Fixture host totals: bankura.gov.in 4; warehousingwb.com 26; wbtidcl.com 4; scertwb.org 8; wbcsc.org.in 15; shg.wbscl.in 14; wbmsc.gov.in 68. Current fixed labels: Application 54, Cancellation 3, Corrigendum 4, Panel 2, Admit card 9, Result 28, Unclassified 39.
- WBMSC's nine call-letter/admit-card examples were incorporated during subsequent rule development; not an independent holdout. The 139-row test is regression evidence only.
- 114 route-HTML capture files inventoried; no defensible independent holdout found among recorded candidate dispositions.
- O3 / CF-M5-12 stays PARTIAL / OPEN. No source acquisition or test/CI run.

---

## Session528 — WBMSC offline reader proposal (17 December 2026)

- Report: `docs/project-control/session-reports/SESSION-2026-12-17-528-senior-M5-R7-WBMSC-offline-reader-proposal.md`.
- Pinned capture: `docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html`; SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`.
- Session507's 68/68 five-field capture/fixture parity meta-check reused; no re-audit.
- Added offline reader and source-bound tests. Actions run 49879783744, exact candidate b1e1123b0dc7b398027d8ebe99f1a14052d45c80: M5 Python readers and offline contracts job PASS; compile PASS; 304 tests, 0 failures/errors. Overall integrated workflow 49879783744 ended CANCELLED: five jobs SUCCESS; web-regression cancelled during production-build step; no full-workflow pass claimed.
- Duplicate href observations at rows 37/63 retained; pagination unproven; PARTIAL; zero Stage 1 cards.
- M5-FA-051 SOURCE_CAPTURED_REVIEW_PENDING; R7 PARTIAL/OPEN; M5 NOT ACCEPTED.

---

## Session527 — owner-delegated CF-M5-07 reconstruction boundary (17 December 2026)

- Report: `docs/project-control/session-reports/SESSION-2026-12-17-527-senior-M5-owner-delegated-CF-M5-07-reconstruction-boundary.md`.
- Decision: `D-M5-R2-CF-M5-07-OWNER-DELEGATED-RECONSTRUCTION-527` in DECISIONS.md.
- Owner delegates senior-led evidence assessment and preparation of a separately labelled proposal where evidence supports it; this is not the missing historical register or an exact approved 15-row list.
- Session526 archive inventory, Session522 method/intake and nine pinned source hashes are reused. No re-audit or exhausted search repeated.
- G0 remains OPEN; no formal IDs or row decisions invented. Next: offline WBMSC parser/test proposal against pinned M5-FA-051 capture only.

---

## Session526 — private Termux recovery archive inspection (16 December 2026)

- Report: `session-reports/SESSION-2026-12-16-526-senior-M5-R2-CF-M5-07-Termux-recovery-archive-inspection.md`.
- Library archive SHA-256 independently recomputed and exact-matched to GitHub: `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`; size 340,708,326 bytes.
- Tar inventory: 13,688 entries / 610,976,032 uncompressed regular-file bytes. Embedded Git history, nested recovery ZIPs and 576 M5/project-control text files inspected.
- Historical 214-authority recovery source is present; no modern CF-M5-07 formal crosswalk/adjudication register or exact 13+2 issue list found. G0 remains OPEN; no IDs inferred and no canonical change.

---

## Session525 — supplementary GitHub/Supabase recovery-source sweep (16 December 2026)

- Report: `session-reports/SESSION-2026-12-16-525-senior-M5-R2-CF-M5-07-GitHub-Supabase-backup-recovery-audit.md`.
- Supabase: read-only schema search found no formal crosswalk/adjudication/dispute table/column in the scanned app schemas; filename-filtered Storage search returned no matching object.
- GitHub Actions: all 84 retained artifacts reviewed by metadata; none identified as the missing source-bearing register.
- GitHub release metadata: draft `B2G-4.1 Recovery Archive`, asset `apexia-termux-recovery.tar.gz`, 340,708,326 bytes, digest `sha256:58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`. Metadata only; archive contents not accessible/inspected. Candidate only, not recovery evidence.
- No application, canonical-data or production changes. G0 remains OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session524 — CF-M5-07 formal identity recovery sweep (16 December 2026)

- Report: `session-reports/SESSION-2026-12-16-524-senior-M5-R2-CF-M5-07-formal-identity-recovery-sweep.md`.
- Six exact/near GitHub issue searches returned zero matches; repository code search returned no matching formal list; crosswalk branch search returned none; commit and Library searches did not surface a source-bearing original register. Current recursive tree contains only known plans, intake and reconstruction evidence.
- G0 remains OPEN. Exact 13 family + two listing formal IDs must come from original source-bearing artifact or exact owner-approved row list. No inference from separate comparison populations/candidates/reconstruction. No external acquisition or CI.

---

## Session523 — CF-M5-07 G0 and PR-stack revalidation (16 December 2026)

- Report: `session-reports/SESSION-2026-12-16-523-senior-M5-R2-CF-M5-07-G0-and-stack-revalidation.md`.
- Session522 intake revalidated: 15 unique proposal-local slots (13 family / 2 listing), all formal IDs/old/proposed values null; all held. Nine pinned source blobs match 9/9.
- G0 remains OPEN; no row adjudication or formal crosswalk. PR #36 is 25 commits behind current PR #35 and diverged 8 ahead / 25 behind; no stack operation. PR #36 and #37 exact-head Actions runs passed; they do not confer M5 acceptance.
- PR #35 remains documentation/control-only relative to tested application/workflow SHA `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; no new CI. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session522 — owner-approved CF-M5-07 sidecar method and intake shell (16 December 2026)

- Report: `session-reports/SESSION-2026-12-16-522-senior-M5-R2-CF-M5-07-method-approval-and-intake-shell.md`.
- Owner decision: `D-M5-R2-CF-M5-07-SIDECAR-METHOD-522` in `DECISIONS.md`; authorises adoption of the Session521 method and non-adjudicative intake preparation only.
- Intake shell: `evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_INTAKE_SHELL_SESSION522.json`; 15 unique proposal-local placeholders, 13 family + 2 listing. Formal dispute IDs, old values and proposed values remain null.
- Source manifest: all nine pinned Session521 input blobs re-fetched and exact SHA matched 9/9. The manifest does not supply missing original row IDs.
- G0 remains OPEN; no row adjudication, canonical mapping, source acquisition, production change, tests or CI. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session521 — CF-M5-07 reversible replacement-crosswalk plan (16 December 2026)

- Report: session-reports/SESSION-2026-12-16-521-senior-M5-R2-CF-M5-07-replacement-crosswalk-plan.md.
- Proposed plan: evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_PLAN_SESSION521.md; DRAFT / OWNER REVIEW REQUIRED / NOT APPROVED FOR ADJUDICATION OR CANONICAL USE.
- Frozen source blobs re-fetched on PR #35: historical 214 authorities 91f5f60ccd178c09152a90f330538e9d2006ce29; P4 parse metadata 9ac89ce78bbbecbc86c27119bf9a2319eb2f67e7; P4 readiness 779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f; current 268 authority catalogue 49b08381ec2af26409c3714860d9a094c4295b2d; reconstructed 62 M5 assignments 2aaeb9702e14429ed59f6ecdbd9350867e99b9f7; reader/evidence overlay a0113ddaa52de15caf28c667dbf02627b753634c; M5 decisions a5412e4afbd2c0b4a14536d5a586c2b41de77818; B0 recovery audit 22f12044f209a8afe41382b3464183a15cd9ab32.
- Exact 13 family dispute IDs were not present in evidence inspected; no inference from the separate 19-row Session517 set. M5-FA-002 and -013 are listing URL truncation candidates only; their full P4 source strings are preserved and effective listing URLs remain blank.
- No tests/build/CI, source acquisition, canonical data change or production change. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session520 — original crosswalk and adjudication readiness (16 December 2026)

- Report: `session-reports/SESSION-2026-12-16-520-senior-M5-R2-R10-original-crosswalk-adjudication-readiness.md`.
- Exact starting source blobs: historical authorities `91f5f60ccd178c09152a90f330538e9d2006ce29`; historical P4 parse `9ac89ce78bbbecbc86c27119bf9a2319eb2f67e7`; P4 readiness `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`; M5 reconstructed assignment overlay `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`; current authorities `49b08381ec2af26409c3714860d9a094c4295b2d`.
- Structural result: 62/62 reconstructed assignment host keys join syntactically to historical authority/P4 records; P4 `family` ↔ assignment `family_p4` 62/62. Not identity, reader or listing adjudication.
- Two literal P4 listing URL differences at M5-FA-002 and M5-FA-013 reflect 90-character raw-field truncation in the reconstructed assignment; effective listing URL remains blank. Formal two listing adjudications remain OPEN.
- Original P4-to-M5 source crosswalk and provenance-bearing adjudication register not found in repo/Library; 62-row overlay remains reconstructed. The historical 214-row recovery is present with qualifications.
- Reuse Session517 19 parser/family classifications and Session518 seven public-label classifications. These are distinct from formal 13 family + 2 listing decisions. M5-FA-023 remains separate OPEN identity conflict.
- No tests, build, CI or canonical changes. Existing integrated Actions 49611328100 6/6 and standalone 49611328116 PASS remain bound only to `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session517 — 19-row legacy parser / current family evidence classification (16 December 2026)

- Report: `docs/project-control/session-reports/SESSION-2026-12-16-517-senior-M5-R2-R10-legacy-parser-family-row-reconciliation.md`.
- Existing-evidence classification accounts for all 19 differences: four verified per-host WordPress HTML fallback profiles (M5-FA-006/032/037/060), three capture-backed non-profiles/exclusions (041/049/051), one ROBOTS_UNAVAILABLE with no route body (002), and eleven P4-only NOT_ASSESSED rows (008/011/014/015/021/022/028/047/048/055/061).
- Exact source/control blobs reviewed: historical authority `91f5f60ccd178c09152a90f330538e9d2006ce29`; assignments `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`; WordPress dispositions `5e8c39527785f2b15ad83e55f8cff33dd2b3a6fd`; custom dispositions `82f8827a7f0bc165fbc1feb0f3240300df6ea791`; WordPress profiles `8989a91c040ad89de092a2421ca54be64da4bf60`; dispatcher `33991e5e79f0c8e6cb96d8e784e1952837e581a9`.
- P4-to-implementation family map remains 62/62. Historical parser and current family are differently named fields; no semantic family/identity adjudication. Eleven P4-only rows remain NOT_ASSESSED. No fetch/retry/canonical change/test/CI.
- Seven historical/current public-label differences remain separate. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session516 — M5 R2 / R10 authority and reader-family structural reconciliation (16 December 2026)

- Source meta-check only. Exact repository blobs: historical authorities `91f5f60ccd178c09152a90f330538e9d2006ce29`; current authorities `49b08381ec2af26409c3714860d9a094c4295b2d`; P4 readiness `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`; M5 assignments `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`.
- Results: 214/214 historical slugs exist in current 268; seven public-label differences; P4 62 parseable hosts join 62/62 M5 assignments and current authority slug/host/name; 19 historic parser/current implementation-family differences retained, with existing capture status breakdown.
- No source/canonical data mutation, network fetch, test, workflow dispatch or PR lifecycle change. See [Session516 report](session-reports/SESSION-2026-12-16-516-senior-M5-R2-R10-authority-family-structural-reconciliation.md).

---

## Session505 — takeover/control reconciliation and current source recheck (16 December 2026)

- Exact PR/branch checkpoint, candidate comparison and existing Actions evidence reverified; compare remains docs/control-only and no new CI was run.
- Owner adoption of O1–O7 under D-M5-R10-OWNER-CRITERIA-502 is reconciled into current R10/roadmap summaries. Adoption is not a criterion pass or M5 acceptance.
- Current official sources: [Kolkata Gazette Act VI of 2026](https://ccmshed.wb.gov.in/act_download_pdf?actName=MURSHIDABAD_UNIVERSITY_AMENDMENT_2026.pdf), [DHE university directory](https://banglaruchchashiksha.wb.gov.in/university_campuses), [WBSCHE universities](https://wbsche.wb.gov.in/universities), [Results Notice](https://msduniv.ac.in/Results-notice.aspx) and [General Notice](https://msduniv.ac.in/General-notice.aspx).
- SOURCE REVIEWED only. Fresh robots.txt-only preflight still fails DNS before HTTP for both domains; no raw capture, redirects, robots policy or hash. Domain relationship remains unproven. See [Session505 report](session-reports/SESSION-2026-12-16-505-senior-M5-R10-B2-control-state-reconciliation.md).

---

## Session 504 — B2 / CF-M5-07 M5-FA-023 route corroboration (16 December 2026)

- SOURCE REVIEWED: exact P4 Results Notice rendered page contains results/review/marksheet items; separate General Notice includes Guest Teacher selection and interview notices. Its linked Registrar selection notification is dated 15-Dec-2026.
- Institutional continuity: a 04-Sep-2024 Registrar notice hosted on msduniv.ac.in identifies Murshidabad University and that domain; the statutory rename and current DHE listing are established. WBSCHE still lists murshidabaduniversity.ac.in. No alias/redirect/transfer proof.
- Raw robots.txt preflight for both domains failed DNS before HTTP (curl exit 6); no status, headers, body, robots policy, redirect chain or SHA-256. No reader/route verification.
- M5-FA-023 unchanged (NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN); no canonical authority, assignment or profile change. Conflict001 / B2 / CF-M5-07 OPEN.
- See [Session504 report](session-reports/SESSION-2026-12-16-504-senior-M5-B2-MSDUNIV-current-route-corroboration-and-capture-boundary.md) and Conflict001 §6.8.

---

## Session 503 — B2 / CF-M5-07 exact route and statutory identity evidence (16 December 2026)

- New official legal source: West Bengal Act VI of 2026, published 01 April 2026, renames Murshidabad University as Murshidabad Maharaja Krishnanath University and comes into force at once: https://ccmshed.wb.gov.in/act_download_pdf?actName=MURSHIDABAD_UNIVERSITY_AMENDMENT_2026.pdf
- Department of Higher Education current directory lists the renamed institution at https://msduniv.ac.in/ ; WBSCHE's directory still lists “Murshidabad University” at https://www.murshidabaduniversity.ac.in/ and MAKAUT at https://www.makautwb.ac.in/. Formal relationship between the two Murshidabad domains remains open.
- SOURCE REVIEWED: exact https://msduniv.ac.in/Results-notice.aspx is a results/marksheet route, not a recruitment-listing route. Separate https://msduniv.ac.in/General-notice.aspx is a mixed stream with Guest Teacher engagement notices and is a candidate recruitment surface.
- No raw HTML/status/header/redirect/SHA-256 capture or pagination test; no verified reader disposition. No canonical authority/assignment/profile/app changes; Conflict001 and B2 remain OPEN. See Conflict001 §6.7 and Session503 report.

---

## Session 502 — B2 / CF-M5-07 identity conflict evidence recheck (16 December 2026)

- Updated evidence record: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md` (Session502 addendum). WBSCHE lists MAKAUT at `makautwb.ac.in` and Murshidabad University separately at `murshidabaduniversity.ac.in`; Government Higher Education listing and Murshidabad Registrar evidence associate `msduniv.ac.in` with Murshidabad University's institution.
- MAKAUT first-party Careers page: https://www.makautwb.ac.in/page.php?id=211. Murshidabad Registrar source PDFs: 2024 https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf and 19 November 2026 https://www.msduniv.ac.in/Notice/b16d99fa83ea42968f193cb2479a6efc.pdf.
- Finding: high-confidence identity mismatch for M5-FA-023's current MAKAUT-named host row; exact relationship between `msduniv.ac.in` and WBSCHE's `murshidabaduniversity.ac.in` domain remains unresolved. P4 `/Results-notice.aspx` is indexed as Results Notice (exam results / marksheets), not recruitment; `/General-notice.aspx` has indexed Guest Teacher notices. Direct captures and reader validation remain pending.
- The 268 authority / 145 P4 host / 62 parseable assignment denominators remain separate. 62 assignment register counts: 50 NOT_ASSESSED source dispositions, 58 UNRESOLVED profile IDs, 4 profile-verified rows (identity/assignment reconciliation still open). P4 platform family and implementation family labels are distinct.
- No authority JSON, family-assignment register, host profile or app code changed. Conflict001 and B2 remain OPEN; no global CF-M5-07 closure inferred.

---

## Session 502 — O1–O7 adoption and current R9/O7 evidence (16 December 2026)

- Owner decision: D-M5-R10-OWNER-CRITERIA-502 adopts the exact O1–O7 wording in M5_BASELINE.md §O. CF-M5-13 decision dependency CLOSED; adopted criteria are not thereby passed.
- Current app/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS 6/6; standalone row-free probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS.
- Six successful jobs: web regression; clean synthetic PostgreSQL 17 migration contract; read-only anonymous Data API; B2G-7.3 network-disabled synthetic adapters; M5 Python readers/offline contracts; mail lifecycle. This automated evidence does not certify production security or M5 acceptance.
- GitHub compare `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` → `896175b723e61fa4153e7c1d80ac582f59071b7b`: 25 commits, docs-only. Session502 is documentation/control-only; no application test rerun claimed.
- O1 PARTIAL; O2 PARTIAL; O3 implementation/automated contract evidence present but accuracy open; O4 bounded source meta-check; O5 PARTIAL/real DB unverified; O6 OPEN/not implemented; O7 automated current-candidate 6/6 evidence only, manual/device/deployed/privacy tests remain NOT RUN / UNVERIFIED when unavailable.
- F9.3-007/010/011 remain OPEN; F9.3-010 continues to block production DDL/ACL/RPC/migration. R10 53 joins remain traceability only. M5 NOT ACCEPTED; M6 CLOSED; G-11 deferred/open/not sealed.

---



---

## Session 501 — R10/current candidate evidence (16 December 2026)

- Report: [Session501](session-reports/SESSION-2026-12-16-501-senior-M5-R10-current-head-reconciliation.md).
- Candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS 6/6; standalone read-only probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS.
- Nine anonymous Jobs routes/projections HTTP 200; negative control 401; HEAD/`limit=0`, no relation rows, no-match RPC empty. Reachability only; 3/8 flagged views and 1/7 functions HTTP-tested.
- Compare to Session501 start `0dcd939d3db6d1c286cfcd75b111690963c330db`: 24 commits, documentation-only; Session501 did not rerun application tests.
- R10 joins: A–P 16/16; R0–R9 10/10; B0–B8 9/9; B2G-5…9 5/5 parent rows; G-01…G-13 13/13. Traceability only.
- O1–O7 remain [ENG] pending CF-M5-13. F9.3-007/010/011 open. M5 NOT ACCEPTED; M6 CLOSED; G-11 deferred/open/not sealed. No production change.

---
## Session 500 — exact-head Actions configuration and Jobs API reachability evidence (15 December 2026)

- Report: [Session500](session-reports/SESSION-2026-12-15-500-senior-b2g93-probe-config-and-exposure-reconciliation.md).
- Code/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; integrated PR Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS, 6/6; standalone read-only probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS.
- Variables-first / Repository Secrets fallback wired into both probe workflows; masked logs show both env inputs populated; no secret values read/changed.
- Nine anonymous Jobs routes/projections HTTP 200, negative control HTTP 401; relation checks HEAD/`limit=0`, RPC unique-no-match returned an empty array. Reachability only; no security pass. Probe coverage directly includes three of eight flagged SECURITY DEFINER views and one of seven flagged SECURITY DEFINER functions; five views and six functions remain untested over HTTP. Fresh Security Issues recheck reproduces the Session499 findings; project ACTIVE_HEALTHY / PG17.11; migrations empty.
- F9.3-007/F9.3-010/F9.3-011 remain OPEN; no production change. M5 NOT ACCEPTED; M6 CLOSED.
- Exact per-object view projections, function definitions, effective privileges, trigger dependencies and candidate dispositions are recorded in `JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md` (Session500 addendum); design evidence only, not production approval.

---
## Session 499 — current Data API configuration and least-privilege evidence (15 December 2026)

- Report: [Session499](session-reports/SESSION-2026-12-15-499-senior-b2g93-data-api-config-and-security-reconciliation.md).
- PR #32 tested workflow candidate `357a3c690d4ec9d83b0b6e997b63e5ea635693ae`; integrated run [49608276870](https://github.com/eduapexia-hub/apexia/actions/runs/49608276870) 5/6 PASS; standalone row-free probe [49608276835](https://github.com/eduapexia-hub/apexia/actions/runs/49608276835) preflight blocked; isolated B2G-7.3 [49608276774](https://github.com/eduapexia-hub/apexia/actions/runs/49608276774) PASS. Both Supabase variables were empty in the fresh Actions environment; no HTTP request was sent.
- Owner Dashboard evidence: Data API enabled (owner-reported); schemas `graphql_public`, `jobs`, `public`; 25/54 tables and 7/9 functions exposed; automatic exposure of new tables ON; `net`/`extensions` not in exposed schema list. Owner confirms no external RPC consumers.
- Read-only PG17 production metadata and Advisor: eight postgres-owned SECURITY DEFINER Jobs views with anon/auth SELECT; seven SECURITY DEFINER functions with anon/auth EXECUTE (including two trigger-return functions attached to enabled triggers); see Session499 report for exact objects/projections. No row contents were read.
- F9.3-007/010/011 OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; G-11 deferred. No production changes.
---

## Session 498 — live-head/configuration/relay reconciliation (15 December 2026)

- Report: [Session498](session-reports/SESSION-2026-12-15-498-senior-b2g93-live-head-config-and-relay-integrity.md).
- PR #32 current start HEAD `dc98d79328f63893b3a3d12065ee6fde1f03cce9`; exact integrated Actions [49592702433](https://github.com/eduapexia-hub/apexia/actions/runs/49592702433) 5/6 PASS; anonymous API preflight sent no request. Standalone [49592702407](https://github.com/eduapexia-hub/apexia/actions/runs/49592702407) same; isolated B2G-7.3 [49592702384](https://github.com/eduapexia-hub/apexia/actions/runs/49592702384) PASS.
- Supabase project ACTIVE_HEALTHY / PG17.11; legacy anon key exists, no modern `sb_publishable_` returned; production migration list empty. Session468 owner evidence confirms `jobs` exposed; `net`/`extensions` settings/per-function toggles and external callers unresolved.
- Secondary validation project is INACTIVE; no restore/dump. F9.3-011/010/007 remain open in their recorded scopes; M5 NOT ACCEPTED.

---
## Session 497 — PostgreSQL extension function-level EXECUTE matrix (15 December 2026)

- Report: [Session497](../docs/project-control/session-reports/SESSION-2026-12-15-497-senior-b2g93-extension-function-execute-matrix.md); [full 76-routine matrix](../docs/project-control/POSTGRES_EXTENSION_FUNCTION_EXECUTE_MATRIX_SESSION497_2026-12-15.md).
- Effective EXECUTE anon68, authenticated68, service_role71, read-only68, dashboard69, postgres74; inherited/PUBLIC grants included.
- Anon/auth have schema USAGE on net/extensions; 12/12 pg_net and 48/49 postgres-owned extensions routines executable. Conditional API risk only; managed settings unknown.
- Supabase project ACTIVE_HEALTHY; no active modern sb_publishable_ key returned. [Integrated run 49587657460](https://github.com/eduapexia-hub/apexia/actions/runs/49587657460) 5/6; [standalone 49587657592](https://github.com/eduapexia-hub/apexia/actions/runs/49587657592) preflight blocked.
- Reused Sessions494–496 evidence, no repeated R10 joins. F9.3-011/F9.3-010/F9.3-007 open; M5 not accepted; no production change.

---
## Session 496 — PostgreSQL extension schema and execution-consumer cross-check (15 December 2026)

- Report: [Session 496 — extension schema and execution-consumer cross-check](session-reports/SESSION-2026-12-15-496-senior-b2g93-extension-schema-and-execution-consumer-crosscheck.md).
- Read-only PostgreSQL 17.11 catalogue: 76 extension-member routines across pg_cron (7), pg_net (12), pg_stat_statements (3), pgcrypto (36), plpgsql (3), supabase_vault (5), uuid-ossp (10).
- Anon/authenticated have schema USAGE on net and extensions; pg_net routines and many pgcrypto/uuid routines have broad EXECUTE. API reachability is conditional on managed Data API schema/per-function exposure, not established by grants alone. cron and vault deny anon/authenticated schema USAGE.
- Five active pg_cron jobs run as postgres; metadata-only review found their stored commands reference net.http_post. Command bodies were not retrieved. Normalized statistics show net.http_post (5,125 + 1) and cron.schedule (6) under postgres.
- No PostgREST database/role override or PostgREST log source was found. Managed Exposed Schemas and external clients remain UNKNOWN.
- Exact starting source/test head 97560c9c7a41a6fa8c79fa64e59c4f080fa4a88a: Actions 49580588858 5/6; API probe failed before HTTP due missing GitHub Variables; no request sent. No production changes. F9.3-011/F9.3-010/F9.3-007 OPEN; M5 NOT ACCEPTED; M6 CLOSED.

## Session 495 — Phase-15 extension execution role cross-check (15 December 2026)

- Report: [Session 495 — Phase-15 extension execution-role cross-check](session-reports/SESSION-2026-12-15-495-senior-b2g93-extension-execution-role-crosscheck.md).
- Read-only pg_stat_statements evidence: normalized extensions.digest INSERT/CTE statement families under postgres; verification SELECT families under supabase_read_only_user. Aggregated counters/statistics, not per-file complete audit trail.
- Both digest(text,text) and digest(bytea,text) currently allow EXECUTE for anon/authenticated/service_role/supabase_read_only_user/dashboard_user/postgres.
- Existing ACLs are not retroactively changed by default privilege changes. Exact per-file run attribution, external consumers and managed PostgREST exposed-schema value remain open.
- No production change; F9.3-011/F9.3-010/F9.3-007 OPEN; M5 NOT ACCEPTED.

## Session 494 — extension SQL caller inventory (15 December 2026)

- Report: [Session 494 — PostgreSQL extension SQL caller inventory](session-reports/SESSION-2026-12-15-494-senior-b2g93-extension-consumer-source-inventory.md).
- Caller map: [PostgreSQL extension SQL callers](POSTGRES_EXTENSION_SQL_CALLERS_SESSION494_2026-12-15.md).
- PR tree contains four explicit `extensions.digest(...,'sha256')` callsites in Phase‑15 SQL publish/verify files; exact paths and blob SHAs in the caller map.
- Live PG17.11 confirms digest(text,text) and digest(bytea,text) are postgres-owned pgcrypto members with current EXECUTE for anon/auth/service_role. Unqualified gen_random_uuid resolves to pg_catalog under effective current search_path.
- No checked-in PostgREST schema allowlist; managed exposed-schema configuration unknown. Script execution role/history and external consumers remain unresolved.
- No code or production changes. F9.3-011/F9.3-010/F9.3-007 remain OPEN; M5 NOT ACCEPTED.

## Session 493 — postgres global function creator boundary (15 December 2026)

- Report: [Session 493 — PostgreSQL global function-default creator boundary](session-reports/SESSION-2026-12-15-493-senior-b2g93-global-function-creator-boundary.md).
- Catalogue map: [PostgreSQL function creator boundary](POSTGRES_FUNCTION_CREATOR_BOUNDARY_SESSION493_2026-12-15.md).
- Candidate `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`; Actions [49574474560](https://github.com/eduapexia-hub/apexia/actions/runs/49574474560) **5/6 PASS**: PG17, web, M5 Python294, B2G-7.3, mail32 and push4 passed. API probe failed before HTTP; no request sent.
- Live catalogue: 49 postgres-owned extension-member functions (48 anon/auth EXECUTE). API exposure and external callers remain unknown. Synthetic regression verifies global-default and provider creator separation.
- F9.3-011/F9.3-010/F9.3-007 remain OPEN; no production mutation. M5 NOT ACCEPTED.

## Session 492 — PostgreSQL 17 least-privilege/default-ACL contract (15 December 2026)

- Report: [Session 492 PG17 least-privilege contract](session-reports/SESSION-2026-12-15-492-senior-b2g93-least-privilege-pg17-contract.md).
- Exact tested source/workflow SHA `767022839f8fbf2c2af9e26d233a837d9c571ec4`; Actions [49562541296](https://github.com/eduapexia-hub/apexia/actions/runs/49562541296) overall 5/6 PASS, FAILURE due the anonymous Jobs API job failing closed before HTTP (no request sent). PostgreSQL17 contract, web regression, mail lifecycle 32/32 + push 4/4, M5 Python 294 tests and B2G-7.3 isolated job passed.
- New synthetic PG17 contract tests MAINTAIN-only revoke on the Session491 25-table set, preserves remaining seven direct table privileges and service_role maintenance, verifies future default table/sequence/function grants, demonstrates global PUBLIC EXECUTE inheritance/cross-schema effect, runs inverse and rolls back.
- F9.3-011 remains OPEN; F9.3-010 remains HARD BLOCKER; F9.3-007 remains OPEN; no production mutation.

## Session 491 — live production catalogue and least-privilege evidence (15 December 2026)

| Evidence | Exact result | Limitation / disposition |
|---|---|---|
| Current source/test SHA | `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`; PR #32 OPEN/DRAFT/UNMERGED | Later Session491 control-doc commits are docs-only; keep source SHA distinct |
| M5 Python readers/offline contracts | 294 tests PASS in Actions 49541201476 | Fixed repository regression suite, not population accuracy or M5 acceptance |
| Integrated CI | 5/6 jobs PASS; web, PG17 contract, mail lifecycle, M5 Python, B2G-7.3 pass | Only anonymous API probe failed before HTTP due missing Variables |
| API probe | Actions 49541201542 blocked before HTTP; log says no request sent | Not a route reachability/security pass |
| Production PostgreSQL | ACTIVE_HEALTHY, version 17.11 | Read-only metadata/catalogue only |
| Application migration registry | Supabase list empty; `supabase_migrations.schema_migrations` absent | `auth.schema_migrations` 85 rows are internal Auth migrations, not app history |
| Relation inventory | Jobs 19 base + 8 views + 7 sequences; public 27 base tables | 46/46 base tables RLS enabled; none FORCE RLS |
| Effective SELECT | Jobs anon/auth: 3 base tables + 8 views; public anon/auth: 26/27 tables | No row values requested; RLS and view security remain separate |
| SECURITY DEFINER views/functions | 8 Jobs views; 7 SECURITY DEFINER functions executable anon/auth | Definitions/ACLs and dependencies recorded in Session491 manifest |
| MAINTAIN ACLs | 104 non-owner tuples: 27 Jobs service_role, 27 public service_role, 25 public anon, 25 public authenticated | Database ACL fact only; no maintenance SQL/API operation attempted |
| Default ACLs | postgres owner: jobs 11, public 48; provider-owned defaults separately catalogued | Do not alter supabase_admin/supabase_auth_admin defaults |
| Triggers/search_path | Four application triggers; two mutable-search_path trigger routines | Preserve triggers; no function/trigger changes |
| Separate Security Advisor warnings | leaked-password protection disabled; pg_net in public | Separate provider/configuration and dependency decisions |

- Detailed baseline and proposed object-level remediation/rollback boundaries: `PRODUCTION_CATALOGUE_LEAST_PRIVILEGE_BASELINE_SESSION491_2026-12-15.md`.
- Session report: `session-reports/SESSION-2026-12-15-491-senior-production-catalogue-and-least-privilege-reconciliation.md`.
- No SQL, ACL, default ACL, RLS, schema, API setting, secret, deployment, provider or PR lifecycle mutation.

## Session 490 — WBMSC review-pending generator correction (15 December 2026)

- Commit `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`; modified generator and focused test.
- WBMSC evidence remains 68 captured HTML table rows, 68 relative PDF hrefs not fetched, profile/pagination NOT_ASSESSED, no Stage-1 cards, P4 identity reconstructed/open.
- Exact-head M5 Python suite 294 tests PASS; current Actions integrated suite 5/6 with only API probe blocked before HTTP.

---

## Session 489 verified test and CI evidence

- Implementation SHA: `d10399b925d945111ac7536a4794c29f3b57ba99`; Actions push run [48996545912](https://github.com/eduapexia-hub/apexia/actions/runs/48996545912) completed 5/6 jobs (overall FAILURE).
- M5 Python readers/offline suite **292/292 PASS**; web regression, mail lifecycle, disposable PostgreSQL 17 contract and B2G-7.3 isolated synthetic tests PASS.
- Anonymous Jobs API probe **BLOCKED before HTTP** because current public Supabase URL and publishable-key GitHub Variables were absent. Raw job log explicitly states **no request sent**. This is not an HTTP reachability pass.
- Final PR #32 branch HEAD after Session489 report/control-centre fetch-back: `af0c6f9a8cf1ddaa6ea192ce6d716a5568fc3f48`. R7/CF-M5-12 remains PARTIAL / OPEN; M5 NOT ACCEPTED.

---

## Session 489 evidence — M5 R7 captured-title classifier calibration

- Evidence note: `docs/m5/M5_R7_CAPTURED_TITLE_CLASSIFIER_CALIBRATION_SESSION489.md`
- Provisional manual-label CSV: `app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv` (71 rows / six hosts / four reconstructed P4 labels).
- Offline test: `app/jobs/_tests/m5/test_classifier_ground_truth.py`; classifier: `app/jobs/_watch/contract.py`.
- Session report: `session-reports/SESSION-2026-12-12-489-senior-M5-R7-captured-title-classifier-calibration.md`.
- Implementation SHA `d10399b925d945111ac7536a4794c29f3b57ba99`; fixed sample regression 71/71. Zero real Admit card examples; not representative/inter-rater evidence. R7 remains PARTIAL / OPEN.

# Session 488 — M5 R8 production persistence catalogue evidence (12 December 2026)

| Evidence | Exact result | Limitation / disposition |
|---|---|---|
| Production project | ACTIVE_HEALTHY; PostgreSQL 17.11.0.018; project grpljrehqhauydoxvgwx | Read-only project metadata. |
| Production migration list | Supabase list_migrations returned an empty list | Does not prove no manually created/applied objects; live catalog queried separately. |
| M5 target tables | Neither public.m5_stage1_cards nor public.m5_stage2_enrichments found in any non-system schema | Confirms R8 production persistence schema mismatch; no production write made. |
| Existing tables | public.notifications_posts, public.sources, public.feed_items, jobs.job_notices present | Distinct legacy/Jobs contracts; not approved M5 Stage 1/Stage 2 substitutes. |
| Jobs table ACL/RLS metadata | jobs.job_notices: RLS enabled, FORCE RLS false, anon/auth SELECT true; no row contents fetched | Remains separately covered by F9.3-007/F9.3-011. |
| Validation migration | 20261129125309_m5_stage1_stage2_persistence.sql; blob fcb513e5ca4c039d5091a82a0fd04db031dbedaf | Header says validation project only; Session31 is historical evidence, not production approval. |
| Validation project current state | Read-only connector returned “Database is possibly not accessible at the moment” | No retry; current live validation schema NOT RECHECKED. |
| R8 gate | BLOCKED / NOT ACCEPTED | Production contract approval, migration baseline, backup/restore/rollback, trusted writer and actual DB read-back remain open. |
| Session 488 report | [Session 488 report](session-reports/SESSION-2026-12-12-488-senior-M5-R8-production-persistence-catalogue-recheck.md) | No DDL/DML, migration, grant, deployment or credential changes. |

---

## Session 487 — M5 R10 O1–O7 proposed-criteria evidence map (12 December 2026)

| Evidence | Exact result | Limitation / disposition |
|---|---|---|
| O1–O7 evidence map | M5_R10_O1_O7_PROPOSED_CRITERIA_EVIDENCE_MAP_SESSION487.md; blob 39011f414c0bb8c8f9281232d583935f15c02c78 | O1/O2/O5 partial; O3 bounded rule/test evidence, no representative real ground truth; O4 bounded host-state metadata; O6 no archive reader; O7 open. |
| M5 exact test evidence | Actions 48984222318 at source SHA 8722e9f050851005c2b1db7ea7c75d58338e0393; M5 Python 287/287 | Overall run 5/6; anonymous API job blocked before HTTP because required GitHub Variables were absent. |
| Owner decision | CF-M5-13 | O1–O7 remain [ENG] proposals; no owner confirmation or amendment inferred. |
| Session 487 report | [Session 487 report](session-reports/SESSION-2026-12-12-487-senior-M5-R10-O1-O7-proposed-criteria-evidence-map.md) | Documentation/evidence map only; no tests or application changes. |

---

# Senior Session 486 — M5 R10 row-level evidence joins (12 December 2026)

- R0 hygiene: repaired two historical WORK_REGISTER.csv quote-boundary defects; a structural parse now confirms 11 columns for every populated row.
- Created M5_R10_ROW_LEVEL_JOIN_LEDGER_SESSION486.md; first-pass joins: R0–R9 10/10, B0–B8 9/9, B2G-5…9 5/5 parent rows (substages disclosed), G-01…G-13 13/13.
- Matrix revision 0.4 links the ledger. Session485 A–P 16/16 remains unchanged. All counts are traceability only, not criteria passes or acceptance.
- Exact artifact/blob SHAs, prior CI runs and residuals are in the ledger. Inherited run evidence is not relabelled as Session486 testing.
- O1–O7 remain [ENG] proposals pending owner confirmation under CF-M5-13. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED.
- Session report: session-reports/SESSION-2026-12-12-486-senior-M5-R10-R-B2G-G-row-level-evidence-joins.md.

---

# Senior Session 485 — M5 R10 A–P first-pass evidence joins and latest B2G-8.3 reconciliation (12 December 2026)

- Created `M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md` with first-pass exact artifact/blob-SHA/validation/residual joins for all 16 A–P categories; updated R10 working matrix to v0.3.
- A–P join count 16/16 is **traceability only**, not pass/acceptance. R0–R9, B0–B8, B2G-5…9 and G-01…G-13 row-level joins remain open. O1–O7 remain [ENG] proposals pending owner confirmation under CF-M5-13.
- Preserved P4 and M5 source denominators: 145 hosts checked = 62 LIST-PARSEABLE + 83 non-parseable. Current 62-row assignment CSV has 58 PROFILE_OPEN, four verified reader profiles but assignment reconciliation open, and 50 NOT_ASSESSED.
- Refreshed separate PR #29: live B2G-8.3 head `dce3809140a7c990ffa41402282fbc29d9b529a1`; Actions `48986698214` SUCCESS on exact head. Session 484 adds read-back-verifiable release pointer, per-resource body/marker integrity and bounded owned-cache LRU. B2G-8.3 remains OPEN/NOT SEALED; UNSIGNED_NETWORK_ONLY and snapshot NOT_PROVEN_NON_ATOMIC; no production key, device validation or deployment.
- PR #32 bootstrap docs head for Session 485 `afc22b9178674cff190d099964c5794a5bee8a0e`; grouped evidence/control update commit `b011e1e25023c298186f6f8f916e7f09e9499c27`; latest tested source candidate `8722e9f050851005c2b1db7ea7c75d58338e0393`. Actions `48984222318` 5/6 pass; M5 Python suite 287/287. Anonymous API probe failed closed before HTTP because repository Variables were absent; no request was sent.
- 9.5 owner-accepted with explicit qualifications (D-B2G-038); 9.6 technical complete with qualifications; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- No application source, canonical data, tests, database/schema/ACL/RPC, secrets/variables, provider, mail/push send, deployment, paid resource, PR lifecycle or Git history was changed. No production request or migration.
- Next: continue R10 row-level joins for R0–R9, B0–B8, B2G-5…9 and G-01…G-13 using existing work-register items, decisions and reports. Do not repeat source research without a concrete reopen trigger.## Session 483 — 12 December 2026

- R10 matrix v0.2: `M5_R10_CROSS_PACKAGE_ACCEPTANCE_MATRIX_SESSION482.md`; maps R0–R11, B0–B8, B2G-5…9, all legacy G-01…G-13 definitions/statuses and carry-forwards. The original A–P per-letter definition source and row-level evidence joins remain incomplete; matrix not complete.
- Current PR #32 candidate `8722e9f050851005c2b1db7ea7c75d58338e0393`: Actions [48984222318](https://github.com/eduapexia-hub/apexia/actions/runs/48984222318) 5/6 jobs PASS; API job failed closed before HTTP due missing GitHub Variables. Mail, web/build, Python, B2G-7.3 and synthetic PG17 passed.
- Actions [48984222267](https://github.com/eduapexia-hub/apexia/actions/runs/48984222267) isolated B2G-7.3 SUCCESS. Current API job failure is config BLOCKED, not route result.
- `lib/supabase.ts` source fallback removed; modern publishable key and HTTPS project URL required. Login state tied to `supabaseConfigured()`. Local study profile remains local.
- Supabase owner reports old keys deleted/revoked. PR #34 .env placeholder cleanup fetched back; no `sb_secret_` format remains in latest file; historical git objects remain.
- Email source: Brevo, 275/day, gold/yellow; production mail v4/push v3 unchanged; real provider/Outlook tests not run.
- M5 remains NOT ACCEPTED; B2G-8.3 OPEN; B2-F G-11 deferred; M6 CLOSED / NOT ELIGIBLE.

---

## Session 482 — 12 December 2026

- D-B2G-038: owner accepts B2G-9.5 with explicit qualifications; sole-owner review, not independent peer review.
- B2G-9.6 technical product-track disposition complete with qualifications: `reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md`; Session 482 report.
- Email source facts: Brevo SMTP API, `BREVO_API_KEY`, `APEXIA_FEED_KEY`, owner cap 275/day and Apexia yellow/gold template. Production mail v4 remains active; candidate atomic reservation not deployed. No real provider send or Outlook render test.
- Public `.env.example` placeholder correction in draft PR #34; owner reports exposed Supabase key deleted/revoked; history not rewritten.
- Exact 9.4 source remains `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions 48974218163 SUCCESS, 6/6. Current source comment descendant requires new CI.
- M5 remains NOT ACCEPTED; R10 cross-package matrix IN PROGRESS; B2G-8.3 OPEN; B2-F G-11 DEFERRED; M6 CLOSED / NOT ELIGIBLE.

---

## Session 481 — 12 December 2026

- Owner decision D-B2G-037: project owner alone is the final reviewer/acceptance authority; do not request/add a second reviewer. Owner review is not independent peer review.
- B2G-9.5 re-scoped to OWNER-ONLY TECHNICAL REVIEW AND FINDING DISPOSITION; READY FOR OWNER REVIEW / NOT STARTED / NOT PASSED. Review packet: `docs/project-control/reviews/B2G-9.5_OWNER_REVIEW_PACKET_2026-12-12.md`.
- Exact tested source SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) SUCCESS all 6 jobs; see Session 480 report. D-B2G-036 qualified 9.3 progression seal remains unchanged.
- D-B2G-037 waives reviewer multiplicity only, not tests, manual/deployed/privacy/security evidence or F9.3-010 production DDL protection. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Session 480 — 12 December 2026

- [Session 480 — B2G-9.4 exact-SHA integrated regression completed](session-reports/SESSION-2026-12-12-480-senior-B2G9-4-integrated-regression-completion.md).
- Exact candidate `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) SUCCESS, all 6 jobs passed. Mail 32/32; push 4/4; M5 Python 287; B2G-7.3 74/74; M3 189; M4 31; B2G-2 12/6/8/9; B2G-8.3–8.6 6/28/16/10/2; 688/688/688 route/sitemap parity. PostgreSQL17 synthetic contract and row-free Jobs API probe passed.
- Fixed only two stale pre-9.1 test assertions: B2G-7.3 legacy-array compatibility plus additive cycle layer; B2G-2 family versus cycle-scoped authority assertions. No runtime/canonical data change.
- D-B2G-036 qualified 9.3 development seal remains in force. Manual/deployed/security/production residuals remain final-audit/release gates; F9.3-010 blocks production DDL only. M5 not accepted; M6 not eligible.
- Active PR workflow path: `.github/workflows/b2g93-mail-lifecycle.yml` (display name B2G-9.4 integrated M5 regression); temporary separate file removed.

## Session 479 — 12 December 2026

- Owner decision D-B2G-036 (DECISIONS.md): B2G-9.3 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS for development progression only; B2G-9.4 START AUTHORIZED. Manual/owner checks deferred to final M5 audit, not marked pass; independent review remains 9.5.
- Session 479 report: session-reports/SESSION-2026-12-12-479-senior-B2G9-3-owner-approved-qualified-seal-and-b2g9-4-start.md.
- Reused exact Session 478 evidence: source 9e1039e11c04a2d5aa34d840398f995df5101828; Actions [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926) SUCCESS all four jobs; mail 32/32; push 4/4; full web regression; row-free API and synthetic PostgreSQL 17 candidate SQL/concurrency contract.
- Added read-only exact-SHA B2G-9.4 integration workflow .github/workflows/b2g94-integrated-regression.yml. Run pending at Session 479 creation. It covers Node/Python/Deno, B2G-1/2/7/8/9, M2B/M3/M4, build, routes/links, static and SQL fixture checks; no production credentials/actions.
- Production release gates remain open; F9.3-010 blocks production DDL only and no longer blocks 9.4 source regression. M5 not accepted; M6 closed/not eligible.

## Session 478 — 12 December 2026

- [Session 478 PostgreSQL 17 candidate migration-contract report](session-reports/SESSION-2026-12-12-478-senior-B2G9-3-postgresql-17-migration-contract.md) — new disposable PostgreSQL 17 fixture applies the exact mail/push candidates; DDL, ACL/RPC, UTC reservation, throttle rollover and concurrency assertions pass. Synthetic fixture only; not production baseline.
- Exact candidate `9e1039e11c04a2d5aa34d840398f995df5101828`; Actions [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926) SUCCESS, all four jobs passed. Mail tests 32/32; push tests 4/4; full web regression and row-free Jobs API probe passed. Standalone probe [48971269923](https://github.com/eduapexia-hub/apexia/actions/runs/48971269923) also SUCCESS.
- PR #32 OPEN/DRAFT/UNMERGED; PR #33 untouched. Production migration list remains empty; deployed mail v4/push v3 unchanged; no production operation.
- F9.3-003/009 gained synthetic PG17 execution/concurrency evidence; F9.3-011 narrow ACL contract passed; F9.3-007 reachability confirmed/security open; F9.3-010 remains hard production-baseline blocker. B2G-9.3 not accepted/sealed.

## Session 477 — 12 December 2026

- [Session 477 frozen F9.3-001…011 finding matrix and mail-content safety integration](session-reports/SESSION-2026-12-12-477-senior-B2G9-3-frozen-finding-matrix-and-mail-content-integration.md) — consolidated scope, evidence, classification and remaining acceptance criteria for all eleven 9.3 findings; current PR #32 mail-content source integration; hard baseline and owner/manual/deployed gates.
- Exact candidate source `9e69680e12ca2aba62f20d63b5ceb2c417de7155`; Actions [48960394976](https://github.com/eduapexia-hub/apexia/actions/runs/48960394976) SUCCESS (web-regression, mail-lifecycle, read-only anonymous Jobs API probe); standalone probe [48960399356](https://github.com/eduapexia-hub/apexia/actions/runs/48960399356) SUCCESS.
- PR #32 remains OPEN/DRAFT/UNMERGED. PR #33 remains OPEN/DRAFT/non-mergeable on stale base; source content-safety changes were reapplied to #32, with no PR lifecycle action.
- B2G-9.3 remains not accepted/not sealed; 9.4 not started; M5 not accepted; M6 closed/not eligible.

# Session 476 — exact-head Jobs Data API reachability evidence

| Evidence | Exact observation | Limitation |
|---|---|---|
| PR #32 exact-head workflow | Actions 48956124042 SUCCESS at `c94a2bd72fea91879faa2845c549384d12e493fc`; probe, web-regression and mail-lifecycle jobs passed. | CI/source verification, not production security acceptance. |
| Anonymous Jobs API routes | Nine named relation/projection/RPC requests returned HTTP 200; `jobs.watch_config` negative control returned HTTP 401. | Relation requests used HEAD/limit=0 and search RPC a unique no-match query; no row content was read. Confirms route reachability only. |
| Probe implementation | Blob `fcc3f37e1b43a1dd73c426ae65c08a317806a256`; output withholds values and fails closed on blocked/unexpected results. | No MAINTAIN/maintenance HTTP operation attempted. |
| PR #33 exact-head workflow | Actions 48591652171 SUCCESS at `738d500dd2c900205d1e7b150b57208a5aa8316d`; mail-lifecycle and web-regression passed. | Source candidate only; PR #33 remains non-mergeable/unmerged and production mail v4 unchanged. |
| Mail content safety | Dynamic HTML fields escaped; HTTPS link and subject guards/tests present; `email_alerts` opt-out preserved in parent and child branches. | SOURCE REVIEWED/AUTOMATED PASS only; not deployed/provider verification. |
| Production migration registry | Current Supabase migration list returned empty; project remains PostgreSQL 17.11 ACTIVE_HEALTHY. | CLI schema-only baseline/clean PostgreSQL 17 tests remain unavailable. |

See [Session 476 report](session-reports/SESSION-2026-12-12-476-senior-B2G9-3-jobs-api-live-reachability-and-relay-verification.md).

---

# Session 475 — object-level ACL/default-privilege evidence

| Evidence | Exact observation | Limitation |
|---|---|---|
| Direct MAINTAIN ACLs | 104 non-owner tuples: service_role on 27 Jobs +27 public relations; anon/authenticated each on the same 25 public tables; owner/grantor postgres, no grant option. | Catalogue ACL evidence only; no direct MAINTAIN SQL or HTTP operation. |
| Public anon/authenticated list | attempts, audit_logs, chapters, current_affairs, email_jobs, exam_families, exams, feed_items, follows, lesson_progress, lessons, mail_log, notifications_posts, plans, profiles, push_log, push_subscriptions, questions, resources, site_settings, sources, subjects, syllabus_map, test_questions, tests. | RLS enabled on all 25; RLS does not remove object-level privileges. |
| Postgres-owned defaults | 47 snapshot tuples remain; live has 59 in public/jobs, with 12 additional postgres self-grantee defaults in public (function 1, sequence 3, table 8). | Origin/timing of extra self-grants unresolved. |
| Future public-object client defaults | postgres owner defaults give anon/authenticated eight table privileges, three sequence privileges and function EXECUTE. | Existing policy, not part of 12-tuple delta; needs consumer review and future-object tests. |
| Provider defaults | 48 supabase_admin default tuples in public; additional provider-managed schemas excluded from application package. | Preserve; no provider ACL changes. |
| Tool boundary | Supabase migration list returned empty; CLI and local repository checkout unavailable in this runtime. | No CLI schema-only dump or clean-PostgreSQL validation. |

See [Session 475 report](session-reports/SESSION-2026-12-12-475-senior-B2G9-3-object-level-least-privilege-disposition.md) and [Jobs Data API least-privilege design](JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md).

---

# Session 474 — ACL/default-privilege evidence

| Evidence | Exact observation | Limitation |
|---|---|---|
| Direct relation ACLs | Snapshot expands to 777 table/sequence privilege tuples; all are present live. Live adds 104 MAINTAIN tuples: service_role on 27 Jobs relations and 27 public relations; anon/authenticated each on 25 public tables. | Database-level ACL evidence; no direct SQL maintenance or HTTP operation was attempted. |
| Public MAINTAIN scope | The 25 anon/auth public tables are RLS-enabled and include mail_log, push_log and push_subscriptions. | MAINTAIN is separate from row visibility; HTTP callability is unverified. |
| Schema/function ACLs | Seven schema privilege tuples and 29 function EXECUTE tuples match the 28-Nov snapshot. | Does not prove every role-membership/inheritance path outside this comparison. |
| Default privileges | All 47 snapshot Postgres-owned default-privilege tuples exist live. Live additionally has 12 Postgres-grantee tuples and 48 supabase_admin tuples. | Snapshot expressly excludes provider-managed supabase_admin defaults; exact provenance requires fresh CLI/catalogue review. |
| PostgreSQL privilege semantics | PostgreSQL 17 MAINTAIN includes VACUUM, ANALYZE, CLUSTER, REFRESH MATERIALIZED VIEW, REINDEX and LOCK TABLE. | No operation attempted; this is not evidence of public HTTP exploitability. |

See [Session 474 report](session-reports/SESSION-2026-12-12-474-senior-B2G9-3-acl-and-default-privilege-reconciliation.md), [Session 473 baseline manifest](PRODUCTION_MIGRATION_BASELINE_RECOVERY_MANIFEST_SESSION473_2026-12-12.md) and [PostgreSQL 17 privilege documentation](https://www.postgresql.org/docs/17/ddl-priv.html).

---

# Session 473 — production migration-baseline structural evidence

| Evidence | Exact observation | Limitation |
|---|---|---|
| 28-Nov schema snapshot | Blob `b5cf29aae63cc21d15372d62198e318718a2d7b0`; declares 46 tables, 8 views, 7 sequences, 9 functions, 45 policies, 4 triggers, 17 explicit indexes, 161 constraints; 220 GRANT statements and 2 REVOKEs. | Snapshot header says current state, not historical migration chain; excludes provider-managed extension objects and `supabase_admin` default ACLs. |
| Live public/Jobs relation parity | 61 identities/types match: 46 tables, 8 views, 7 sequences. | Names/schema/type set only; not full definitions or provider-managed schemas. |
| Column names | All 46 tables have matching column-name sets and counts. | Types, defaults, nullability, collation, identity/generated expressions, comments and order not compared. |
| Functions and policies | Nine function identity signatures and 45 schema/table/policy-name identities match. | Function bodies/ACLs and policy expressions/roles were not compared in this manifest pass. |
| Constraints / indexes | 161 constraint names match; 17 explicit snapshot index names present live. | Constraint relation/definition and index definitions not compared; live has 87 total indexes including constraint-backed indexes. |
| RLS / triggers | RLS-enabled set matches across 46 tables; all four application triggers in snapshot observed live. | Live has 13 additional non-internal triggers in cron/realtime/storage provider schemas. No trigger tests run. |
| Production migration history | Migration listing empty; `to_regclass('supabase_migrations.schema_migrations')` false. | No migration-history record created or stamped; full baseline remains open. |

See [Session 473 baseline recovery manifest](PRODUCTION_MIGRATION_BASELINE_RECOVERY_MANIFEST_SESSION473_2026-12-12.md) and [Session 473 report](session-reports/SESSION-2026-12-12-473-senior-B2G9-3-production-baseline-structural-reconciliation.md).

---

# Session 472 — Jobs API consumer and migration-baseline evidence

| Evidence | Exact observation | Limitation |
|---|---|---|
| Actions `48949985733` | SUCCESS at source SHA `57337afe570dbbb036b3dd84ecc20cf457a06170`; nine anonymous Jobs routes/projections HTTP 200; `jobs.watch_config` negative control HTTP 401. | HEAD + `limit=0` relations and unique no-match RPC; no relation rows returned; not a security pass or breach proof. |
| PR #32 source-to-head compare | Seven commits ahead from tested source SHA to the fetched Session 472 relay checkpoint `9181133e96bb27ed1cb1ccbca8e0c8ad35c06ca5`; all changed paths are documentation/report files only. Main Session 472 grouped control/report commit `1ef2034357a5a6d6fba87369f3aa9a55bc9c7f07`; subsequent relay-alignment commits `79e732bc851fdb7d616e7bfd3e6deaac368eec28` and `9181133e96bb27ed1cb1ccbca8e0c8ad35c06ca5` are also documentation-only. Re-fetch the live branch pointer before any new write. | Reuses the existing exact-SHA probe; no rerun was needed. |
| First-party search files | `app/jobs/pages/search.js` loads static `/jobs/search.json` and `/jobs/search-terms.json`; `app/jobs/_gen/build.mjs` generates them from committed static data. | Bounded first-party source review only; no external-consumer absence claim. |
| Organisation repositories | Two visible repositories: `apexia` and developer-tooling `agent-toolkit`; the latter README describes a tooling environment, not a Jobs REST client. | GitHub code-search index reports false for both private repositories. External/partner consumers remain UNKNOWN. |
| Production catalogue | 54 public/jobs relations, 9 application functions, 45 policies; Jobs = 19 base tables + 8 views; client SELECT on 3 base tables + 8 views. | Catalogue metadata only; no application row contents retrieved. |
| Function/trigger catalogue | `jobs.search` is SECURITY DEFINER and anon/auth executable; six public SECURITY DEFINER functions also anon/auth executable; trigger mappings and two invoker trigger functions with mutable search_path recorded in Session 472 report. | No function invocation except the row-free unique no-match search probe; no trigger test or ACL change. |
| Production migration registry | `list_migrations` returned []; `to_regclass('supabase_migrations.schema_migrations')` false. | No migration registry was created or stamped. |
| Candidate migration absence | `last_attempt_at`, `reserve_mail_daily_slot`, `push_rate_limits`, `consume_push_rate_limit` absent by current catalog-name/presence checks. | The exact production schema remains unreconciled with the archived snapshot/CLI migration chain. |

See [Session 472 report](session-reports/SESSION-2026-12-12-472-senior-B2G9-3-jobs-api-consumer-and-migration-baseline-reconciliation.md), [B2F migration recovery archive](../../supabase/migrations/README-B2F-RECOVERY.md), [B2F production security compatibility plan](B2F_PRODUCTION_SECURITY_COMPATIBILITY_REMEDIATION_PLAN.md) and [Jobs Data API least-privilege design](JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md).

---

# Session 471 — Jobs API HTTP confirmation evidence

| Evidence | Exact result | Limitation |
|---|---|---|
| PR #32 | OPEN/DRAFT/UNMERGED; tested source candidate `57337afe570dbbb036b3dd84ecc20cf457a06170` | Later descendants contain project-control documentation only; no merge/deploy. |
| Earlier HTTP result | Actions `48646292140` SUCCESS at `9a95980...`; Jobs base relations/views/RPC HTTP 200; negative control 401 | Three base relation Range 0-0 checks returned one projected sample row each to runner. |
| Corrected HTTP result | Actions `48949985733` SUCCESS at exact source `57337afe570dbbb036b3dd84ecc20cf457a06170`; nine anonymous relation/field/RPC routes HTTP 200; negative control HTTP 401 | Relations use HEAD + limit=0; no rows returned. Reachability only, not security pass. |
| Supabase metadata | ACTIVE_HEALTHY PostgreSQL 17.11; migration list empty; eight Jobs SECURITY DEFINER views and seven public/jobs SECURITY DEFINER function warnings | Read-only metadata; migration baseline unreconciled. |
| PR #33 | OPEN/DRAFT/UNMERGED at `738d500dd2c900205d1e7b150b57208a5aa8316d` | Base SHA `3ed71f8...` stale; leave unchanged pending stack reconciliation. |
| Production boundary | No DDL/DML/grants/RLS/Exposed Schemas/deploy/Cron/provider/data/secrets changes | Baseline and explicit owner approval required. |
---

## Preserved historical records

# Session 470 — Jobs API anonymous access and probe evidence

| Evidence | Exact result | Limitation |
|---|---|---|
| PR #32 | OPEN / DRAFT / UNMERGED; candidate `42b0f3a663f63349aeb0e65bb105b0c14786da70` | Based on PR #31 head `b4f50c6...`; no merge or deploy. |
| Prior CI | Run 48635611405 SUCCESS on `915dc2839a0a2182490aec9127b4057df9e0b887` | Predates new probe; cannot be carried forward to 42b0f3a. |
| Current CI query | No Actions runs and no combined statuses on `42b0f3a...` | New probe has not been executed by Actions. |
| Anon role simulation | `job_sources` 215 rows; `job_notices` 7 rows; `jobs_live_version` 1 row | Aggregate counts only; no row values fetched. Not HTTP proof. |
| RLS/policies | All three tables RLS enabled; source and live-version policies `USING(true)`; notice policy `state='published'` | FORCE RLS false; grants and policies allow the simulated anon role to select. |
| Column privilege | Anon can SELECT source watch/parser/egress/diagnostic columns and notice memo/payload/signature/source-file/stage columns | Metadata only; no values fetched. |
| Source population | 215/215 source rows currently enabled; 0 disabled | No disabled-row overexposure at this snapshot; broad column visibility remains. |
| First-party search | Static `/jobs/search.json` generated by Jobs build; checked Jobs page/build uses no Jobs view/RPC caller | Bounded source review; external/partner consumers UNKNOWN. |
| B2F candidate | Enabled-only source policy, column grants and curated security-invoker projections exist in validation-only migration | Not production authority; do not replay. |
| HTTP probe | Script committed; HEAD/zero-row field checks, no-match RPC, negative control | Local DNS blocked; Actions run absent; HTTP NOT RUN. |
| Production boundary | No SQL/ACL/RLS/schema/function/data mutation | Migration registry empty; baseline and specific owner approval required. |

---

| Evidence | Exact result | Limitation |
|---|---|---|
| PR #32 | Starting head 83859da0965493a20e924cbc4a11af2e7669e268; OPEN/DRAFT/UNMERGED | Re-fetched before design write. |
| Actions | 48632752034 SUCCESS; web-regression and mail-lifecycle passed | Source suites only; no SQL/HTTP/device/provider proof. |
| Security Advisor | Eight Jobs SECURITY DEFINER views; jobs.search anon-executable at /rest/v1/rpc/search | Advisor route mapping, not captured HTTP response. |
| Live definitions | Eight view projections and both Jobs functions re-read | No individual contact/user/endpoint values queried. |
| Migration registry | Empty | No authoritative migration ledger; production DDL/ACL blocked pending baseline recovery. |
| Consumer search | Static /jobs/search.json first-party path; GitHub indexed searches returned zero matches | No consumer found in checked paths/index; external consumers UNKNOWN. |
| Design | Private operational Jobs schema + static first-party artifacts recommended | Candidate only; consumer inventory and owner approval required. |

---

## Session 468 historical evidence

| Evidence | Exact result | What it proves / limitation |
|---|---|---|
| PR stack at takeover | PR #30 OPEN/DRAFT at `d79ce579bff0ead40410d89149adca146bc1c472`; PR #31 OPEN/DRAFT at `b4f50c6ab5716a1365645298347e6cc46e63145b`; PR #32 OPEN/DRAFT at starting HEAD `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`, based on PR #31 | Three-PR stack was re-fetched; all unmerged. Session 468 changes control docs only. |
| Owner Data API setting | Owner confirms `jobs` is in Exposed schemas; screen reported 25/54 tables and 7/9 functions selected | Confirms the Jobs schema configuration. The screen-wide counts do not match the Jobs-only catalogue denominator and are not yet reconciled. |
| Jobs catalogue | 19 base tables, 8 views, 2 functions; all eight views owned by postgres and `security_invoker=false` | Live production catalogue; no data writes. |
| Eight view grants | anon/authenticated effective SELECT on all eight views; owner-role SQL simulation reads all eight | Permission-layer public read path. No HTTP/PostgREST request was run. |
| View payload scope | authority view includes `contact` and `notes`; source view includes watch URLs/parser; watch view includes parser/transport configuration | Column definitions and aggregate counts only; no field values or individual contacts inspected. |
| Anonymous search | `jobs.search(text)` SECURITY DEFINER with anon/auth EXECUTE; `jobs.search('')` as anon returns 40 rows | Function is executable under database role simulation; no authenticated HTTP/RPC route test. |
| Underlying tables | Client SELECT only on job_notices, job_sources, jobs_live_version; all three have RLS/public SELECT policies. Other 16 Jobs base tables deny direct SELECT. | View owner privileges bypass the underlying client-table grants/RLS boundary; no direct DML on 27 audited relations was found. |
| Function edge | `bump_live_version()` SECURITY INVOKER trigger routine, default/PUBLIC EXECUTE metadata, no explicit search_path | No direct invocation/HTTP trigger path demonstrated; separate cleanup review only. |
| First-party consumer check | Jobs search uses static `/jobs/search.json`; checked Jobs page/build files did not call the eight views or `jobs.search` | Targeted first-party source review; does not exclude external/partner consumers. |
| Historical SQL artifact | `20261128184501_b2f_staging_security_remediation_20261128.sql` declares isolated validation only / not production-approved | Do not replay or treat as production baseline. |
| Production migration registry | Supabase migration listing remains empty | Reconstruct authoritative live baseline before DDL/ACL/RPC work. |
| Non-actions | No DDL/DML, grants, revokes, RLS/policies, function deployment, HTTP test, app build/CI or production mutation | This report is a read-only catalogue/source review; F9.3-007/011 stay open. |

---

## Historical evidence — Session 467



| Evidence | Exact result | What it proves / limitation |
|---|---|---|
| PR stack | PR #30/#31 OPEN/DRAFT/UNMERGED; PR #32 OPEN/DRAFT/UNMERGED, base PR #31, with subsequent documentation-only descendants; last code-changing/CI-tested SHA `2032052718d0a5e3503beadf8e74b1b731bf36d0` | Preserves #30 → #31 → #32; no merge/branch rewrite. |
| Final exact-head CI | [Actions 48547797519](https://github.com/eduapexia-hub/apexia/actions/runs/48547797519) SUCCESS at `2032052718d0a5e3503beadf8e74b1b731bf36d0` | Both jobs/all steps passed: Node guard; mail Deno tests; mail/push function checks; push validation tests; TS/build; B2G-8.3–8.6. No SQL execution, real DB concurrency, provider or manual testing. |
| F9.3-005 | Alert disclosure correction in PR #32 | False disabled/inactive and unconditional unsubscribe claims removed; individual delivery remains unverified/not guaranteed. |
| F9.3-009 | `last_attempt_at`, advisory-locked UTC daily `reserve_mail_daily_slot`, mocked RPC tests | Source candidate only. Production lacks column/RPC; CI does not prove real PostgreSQL concurrency. |
| F9.3-003 | Endpoint/key-matched unsubscribe and `push_rate_limits`/`consume_push_rate_limit` candidate | Push type-check/tests pass; production v3 lacks endpoint/RPC/table; news/reengage/test modes remain disabled. |
| F9.3-011 | Candidate revocations of browser-role mail/push registry grants and client `mail_sent_today()` execution | Read-only broad grants found; revocations unapplied. Broader jobs SECURITY DEFINER/API review open. |
| Mail migration | `20261210113000_b2g9_mail_atomic_daily_cap_20261210.sql` | Hand-authored via GitHub API; not CLI-generated, clean-DB parsed/executed, concurrency tested or independently reviewed. |
| Push migration | `20261210124000_b2g93_push_rate_limit_production_candidate_20261210.sql` | Hashed bucket throttle table/RPC; 24h TTL only for rate-limit buckets, not subscription/log retention. Hand-authored/not DB-validated. |
| Production state | mail v4, push v3 active; proposed mail column/RPC and push rate-limit table/RPC absent; migration listing empty | No migration/deploy applied; reconstruct authoritative baseline before DDL. |
| Least privilege/API | mail_log/push_subscriptions/push_log RLS/no policies; broad anon/auth grants; mail_sent_today client-executable; eight SECURITY DEFINER jobs views | Catalog metadata only; PostgREST exposure unverified; no direct HTTP exploit shown. |

---reshed production metadata

| Evidence | Exact result | What it proves / limitation |
|---|---|---|
| PR stack | PR #30 OPEN/DRAFT at d79ce579bff0ead40410d89149adca146bc1c472; PR #31 OPEN/DRAFT at b4f50c6ab5716a1365645298347e6cc46e63145b; PR #32 OPEN/DRAFT on new branch | PR #32 is stacked on PR #31; no merge or branch rewrite. |
| Source correction | Commit 9c8095050d27d6d96f625aefaa037a3a4751ca0c; seven intended source paths | Five UI surfaces, onboarding metadata and truthfulness guard changed; source-only. |
| Guard fix | Commit bd91d8cd0f67e124cd6df85adc3cd7166b7e74e5 | Relaxes one over-specific phrase assertion; no application behavior change. |
| Exact-PR Actions | Run 48543867615 FAILED in Node truthfulness guard; web-regression passed. Follow-up 48544455783 IN_PROGRESS at record time. | Do not claim CI passed until follow-up completes on exact source SHA. |
| Production functions | mail-lifeline ACTIVE v4; push-lifeline ACTIVE v3 | Read-only metadata; functions unchanged. |
| Migration listing | Empty | No production migration applied; missing ledger remains a DDL prerequisite. |
| Security advisor | Eight SECURITY DEFINER jobs views; seven anon and seven authenticated function warnings; 20 RLS-enabled/no-policy tables | Advisor evidence is a review input, not proof of exploit. |
| jobs role access | anon/auth have schema USAGE and SELECT on all eight jobs views; pgrst.db_schemas returned NULL | PostgREST exposed-schema reachability unverified; no HTTP exploit demonstrated. |
| Source static review | 13 targeted source-copy invariants checked | Static review only, not Node guard/full CI. |

---

## Historical evidence baseline — Session 466


| Evidence | Exact result | What it proves / limitation |
|---|---|---|
| PR stack | PR #30 OPEN/DRAFT/UNMERGED at `d79ce579bff0ead40410d89149adca146bc1c472`; PR #31 OPEN/DRAFT/UNMERGED at `05a54c3e1596042d1f3324fe18e61609b2b46a95` | Starting state before this control-document update; refresh live metadata after commit. |
| Exact source CI | SHA `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5`; Actions [48504464082](https://github.com/eduapexia-hub/apexia/actions/runs/48504464082) SUCCESS | Node/Deno, Edge Function type-check, TypeScript/build and B2G-8.3–8.6 tests pass at exact SHA; not deployed/manual proof. |
| Production Edge Functions | mail-lifeline ACTIVE v4 digest `ffb778e4dd6eb587d5f1d00d1d32a444d460ed49244d5a7bafe4d7d92b094669`; push-lifeline ACTIVE v3 digest `bec4218d315565d24a2be9a1af9f75249356a3ba949e9e7b27d50665df827a0c` | Production remains on older implementations; no deployment occurred. |
| Active mail schedules | `apexia-mail-digest` `30 2 * * *` (30/30 retained scheduler runs succeeded); `apexia-mail-instant` `15,45 * * * *` (1,436/1,436) | Scheduler executions are active/successful; does not itself prove provider delivery. |
| Active push schedules | `apexia-push-news` `5,35 * * * *` (1,435/1,435); `apexia-push-reengage` `30 3 * * *` (30/30) | Scheduler executions are active/successful; no payload/secret retrieved. |
| Recent response counts | 12 matched retained instant-mail and 12 push-news responses: HTTP 200, `sent=0` | Sampled retained response records only; not all historical digest/reengagement/provider logs. |
| Live data counts | profiles=1; checked alert_email/signup_city/signup_region/dob/district values=0; push_subscriptions=0; mail_log=1; pending=0; failed=0 | Aggregate-only query; no individual profile/recipient/endpoint/body/auth row read. |
| Push runtime dependency | Deployed push v3 lacks unsubscribe; branch push source calls `consume_push_rate_limit`; production catalog has no such function or rate-limit backing relations | Branch push function cannot be deployed unchanged; R-018 migration is validation-only. |
| RLS and owner checks | RLS enabled on checked app tables; own-user policies on profile/attempt/follow/progress; owner-only write paths; `is_owner_admin()` checks signed-in profile role | Read-only catalog/source evidence, not hostile-user UI or HTTP test. |
| Table grants | anon/auth broad grants incl. TRUNCATE/REFERENCES; no row policies on mail_log/push_subscriptions/push_log | Normal row access is RLS-denied; TRUNCATE/REFERENCES are outside RLS. No direct HTTP path proven. |
| SECURITY DEFINER views | Eight `jobs` views flagged; anon/auth have schema USAGE + SELECT; `jobs.search(text)` executable | API exposed-schema configuration and anonymous HTTP reachability not verified. No exploit/breach asserted. |
| Migration history | Supabase migration list empty; no `supabase_migrations.schema_migrations` visible | Does not prove no SQL was applied; means historical migration chain cannot be assumed. No DDL applied. |
| Manual/operational gates | Responsive/a11y/device, mailbox/case handling, retention, export/delete and provider delivery tests not executed | Explicit 9.3 gates remain open. |

---

# Session 465 — manual mirror and identifier-integrity evidence

| Evidence | Exact reference | What it proves / limitation |
|---|---|---|
| Library senior manual | `/ApexJobMasterGPT.md` v3.0; modified 2026-12-10 | Full fetched-back text exactly matches repository-root manual blob `b2afdcf75b3af0fd6be382e27774552fd902edce` (148 lines). This is a Library mirror, not evidence that PR #31 has merged. |
| PR #31 branch | `senior/control-centre-m5-m6-reset-2026-12-10`; starting HEAD `1a9c5b8d5dbd8c5266bfa1497fea55334c6ae1d2`; base PR #30 head `d79ce579bff0ead40410d89149adca146bc1c472` | OPEN / DRAFT / UNMERGED at start of Session 465. Refresh live PR metadata and resulting branch HEAD before further edits. |
| Cloudflare Pages integration | Check run `149075839389` for commit `e1c866d`; `IN_PROGRESS — Building` | External Pages check is running. Preview vs production target is not established; no deployed verification is claimed. GitHub Actions push/pull_request run query returned none. |
| Decision identifier correction | `DECISIONS.md#D-PC-027` | Session 464 reset decision now has a unique ID; historical 2026-11-25 D-PC-001 remains unchanged. |
| Legacy identifier audit | `IDENTIFIER_COLLISIONS.md` | Lists remaining duplicated historical decision/work IDs and the compound-reference rule; no historical entries deleted or silently renumbered. |
| Session 465 | `session-reports/SESSION-2026-12-10-465-senior-control-centre-mirror-and-identifier-audit.md` | Scope, verification, limitations, protected milestones and next action. |

---

# Session 464 — control-reset evidence anchors

| Evidence | Exact reference | What it proves / limitation |
|---|---|---|
| PR #30 | `senior/b2g92-truthfulness-audit-2026-12-10`, observed head `d79ce579bff0ead40410d89149adca146bc1c472`, base `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09` | OPEN / DRAFT / UNMERGED at reset; refresh before further work. |
| Tested application/workflow candidate | `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5`; Actions [48504464082](https://github.com/eduapexia-hub/apexia/actions/runs/48504464082) | SUCCESS at that exact candidate. Does not claim CI ran on the later documentation head. |
| Session 463 report | `session-reports/SESSION-2026-12-10-463-senior-B2G9-3-production-mail-and-retry-cap-reconciliation.md` | Cross-day retry defect, empty migration listing, broad table ACL and deployed mail-lifeline v4; read-only, no production mutation. |
| D-B2G-035 | `DECISIONS.md#D-B2G-035` | 9.2 qualified owner seal and release of 9.3; preserve its scope/qualifications. |
| Canonical senior manual | `/ApexJobMasterGPT.md` v3.0 | Mandatory incoming senior operating instructions. |
| M5/M6 execution plan | `M5_M6_MASTER_EXECUTION_PLAN.md` v1.0 | R0–R11/B2G-7/8/9 WBS, F9.3 classification, M5 R10 and proposed M6 stages. |
| Session 464 | `session-reports/SESSION-2026-12-10-464-senior-control-centre-reset-m5-m6-relay-system.md` | Control changes, evidence reused, safety boundary and next task. |

---

## Session 462 exact builder and production schema evidence

- Full exact CI run [48502085319](https://github.com/eduapexia-hub/apexia/actions/runs/48502085319) SUCCESS at candidate `3d5a97846c29b759a33e50bef0651214552b766b`: Node 61 assertions, Deno 19/19 (includes real Supabase JS 2.109.0 query-builder mock), npm ci, TypeScript, production build/static export, adjacent B2G regression suites.
- Production catalog query: `mail_log` RLS enabled/no policies; unique ref_key; status default sent; anon/auth all table privileges. `mail_sent_today()` SECURITY DEFINER, search_path public, anon/auth/service_role execute.
- Supabase Edge Function retrieval: deployed `mail-lifeline` ACTIVE v4; source is old pre-send insert/default-sent/failure-not-transition implementation. Current branch source not deployed.
- Active production migration listing returned []; separate B2F validation project inactive. Staging-only migration file is not production evidence/authorization.
- No production mutation. Full production and operational blockers remain.

---

## Session 462 full automated validation evidence

- Actions run [48500854617](https://github.com/eduapexia-hub/apexia/actions/runs/48500854617) SUCCESS at exact source/workflow SHA `aead21fd1a34138f0ba5926e7025ba307936638a`.
- Mail job: Node truthfulness guard 61 assertions PASS; Deno lifecycle/mail-log fake-client 16/16 PASS.
- Web job: npm ci + `npx tsc --noEmit` + `npm run build` PASS; Next compile 26.9s; 1,300/1,300 static pages, 2/2 export; repository snapshot, numeric/perf, R18, gallery exclusion and editable reasoning export checks PASS.
- Adjacent suites: B2G-8.3 service worker 6/6; B2G-8.4 network UX 28/28, admin editors 16/16; B2G-8.5 installability 10/10; B2G-8.6 static audit 2/2.
- Not evidence for deployed Supabase/RLS/ACL, Brevo, mailbox, cap concurrency, pending recovery, retention, data rights, export/delete, real browser/device/AT.

---

## Session 462 final-head CI evidence

- Final PR #30 head `165f021175556d2840549bbc3714fa20cd5849b6` verified by Actions run [48500453846](https://github.com/eduapexia-hub/apexia/actions/runs/48500453846): SUCCESS; Node 22 repository truthfulness guard and Deno 2 lifecycle/mail-log fake-client tests passed.
- GitHub compare from source/workflow-tested SHA `5eb86c6` confirms later commits are documentation/report-only. This is final-branch focused CI evidence, not full build or deployed/manual acceptance.

---

## Senior Session 462 — B2G-9.3 mail-log orchestration and CI evidence

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-462-senior-B2G9-3-mail-log-adapter-tests-and-expanded-ci.md`.
- Exact GitHub Actions run [48500203820](https://github.com/eduapexia-hub/apexia/actions/runs/48500203820): SUCCESS at candidate `5eb86c61488821dfecafe3b869a7a1e1c32cfd5f`; Node 22 repository truthfulness guard reported 61 assertions PASS; Deno 2 lifecycle and mail-log fake-client suites PASS.
- Source files: `supabase/functions/mail-lifeline/mail-log.ts`, `mail-log.test.ts`, updated `index.ts`, `package.json`, `.github/workflows/b2g93-mail-lifecycle.yml`.
- Fake-client tests cover orchestration only; not deployed Supabase query/unique index/RLS semantics. Full typecheck/build/regression and all deployed/manual/privacy/retention/data-rights gates remain open.

---

## Session 461 exact CI evidence

- GitHub Actions run **48499107776**: SUCCESS at exact candidate `acdd1501f239435e774f5bb074c5f6f3ad11ebca`; Deno 2 setup and `deno test supabase/functions/mail-lifeline/lifecycle.test.ts` passed. https://github.com/eduapexia-hub/apexia/actions/runs/48499107776
- Test scope is pure helper functions only. No Supabase adapter, deployed Edge Function, Brevo, DB/ACL/RLS, global concurrency, retention or data-rights validation.

---

## Session 461 focused workflow trigger follow-up

- Workflow path: `.github/workflows/b2g93-mail-lifecycle.yml`; final workflow source includes push to active PR branch, pull_request path filter and manual dispatch.
- Workflow commit: `eb30c5f309142b403598abfa9ca569bb23587935`. Exact push/pull_request run queries returned zero; status pending/no records. This is not a pass or failure result; execution unverified.

---

## Senior Session 461 — B2G-9.3 mail-cap fail-closed correction and focused CI

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-461-senior-B2G9-3-fail-closed-mail-cap-and-focused-ci.md`.
- Commits: helper `72b07d7c17c2c2d92ec7193ccde43894938e908e`; tests `71ee59df26c839c179bf293615318db97ce5bf07`; mail-lifeline integration `44304c84e9cdb05e5eeeba5bd8d57471b7c95d01`; Deno workflow `c16505313484996e34d3709b0dff92651add4ef7`.
- `parseSentCount` rejects null/string/negative/fraction/NaN/unsafe integer. Focused Deno tests cover invalid values. Workflow is read-only and runs only Deno lifecycle tests.
- Exact SHA `44304c8`: pull_request/push runs zero; commit status empty. Workflow commit run not yet verified. No Deno/Node/TS/build/regression/runtime/deployed/mailbox/provider/retention/export-delete evidence.
- No DB/schema/RLS/ACL/secrets/data/production/deployment/merge changes. Cross-invocation cap, stale pending recovery, provider finalization reconciliation and retention/data-rights remain open.

---

## Session 459 ACL provenance clarification

- `supabase/migrations/20261128184501_b2f_staging_security_remediation_20261128.sql` explicitly labels itself isolated validation-project-only and not approved for production. Its mail_log revokes/owner-only policy and SECURITY INVOKER RPC are not the production baseline.
- Live production `mail_sent_today()` exact catalog definition: SECURITY DEFINER, owner postgres, search_path public, public EXECUTE; returns count of rows with status='sent' since current day. Aggregate only; no recipient rows queried.
- Live `mail_log`: RLS enabled/no policies and broad anon/auth table grants. No direct row access/exposure claim. Do not apply staging-only ACL migration to production.

---

## Senior Session 459 — live mail-log ACL and delivery lifecycle

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-459-senior-B2G9-3-live-mail-log-ACL-and-delivery-lifecycle-reconciliation.md`.
- Addendum: `docs/b2g/B2G-9.3_SESSION459_LIVE_MAIL_LOG_ACL_AND_DELIVERY_RECONCILIATION_2026-12-10.md`.
- Live Supabase project metadata: apexia Project ACTIVE_HEALTHY, PostgreSQL 17.11. Catalog-only evidence: public.mail_log RLS enabled; pg_policies returned no policies; has_table_privilege true for anon/authenticated SELECT/INSERT/UPDATE/DELETE; no personal rows read.
- mail_sent_today(): SECURITY DEFINER, postgres owner, EXECUTE to PUBLIC/anon/authenticated/service_role; inspected aggregate count only. Supabase migration-list operation returned empty; migration provenance remains unavailable, not proof no migrations ran.
- Deployed Edge Function mail-lifeline v4 ACTIVE, verify_jwt=false with custom x-apexia-key guard. No secret read or invocation. Instant/digest pre-send insert + default sent + no failure-state update confirms send-state/retry defect; test mode inserts after success.
- New F9.3-008 open. No database/function/ACL/data/production mutation. Exact PR-head Actions/status results empty; repository Node/TS/build/tests/browser/device/a11y/mailbox/provider/export-delete NOT RUN.

---

## Session 455 — B2G-9.3 source lifecycle reconciliation

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-455-senior-B2G9-3-source-lifecycle-reconciliation.md`.
- Addendum: `docs/b2g/B2G-9.3_SESSION455_SOURCE_LIFECYCLE_RECONCILIATION_2026-12-10.md`.
- Inspected exact starting candidate `d78ebb47a910d3a0e774ef83993866e84e5240ff`: `lib/student.ts` blob `dcd464b6e90b006a7afca2126e9b28c011d94f31`; `lib/learnProgress.ts` `706ffcfba52bcc5395a917203b7ac83836156852`; `components/TestPlayer.tsx` `93aa0776b2a9a713f9df4555396d165c9b1ec71d`; `components/OnboardingWizard.tsx` `6a1b7581425e84aa8f7ad9399567b4a7b53d79f8`; `supabase/schema.sql` `2fdc4405d71883deed9e5a00f4abe2d8167258f3`; B2F schema-only reconstruction `b5cf29aae63cc21d15372d62198e318718a2d7b0`.
- Additional findings: lesson-progress legacy backup key family; bounded writer caps vs read/display slicing; profile schema artifact mismatch and historical location columns remain unverified for deployment.
- Source correction commit `b9243f86fd663f7d3c1e45f1ab9cc6402703d124`; guard update commit `73e49f9a8807b0e49f2f101d3c95f9864cd9666a`. Three new guard assertions; guard script NOT RUN.
- Exact PR-head Actions run/status queries returned zero records; no workflow dispatched. No Node/TS/build/tests/browser/device/a11y/deployed DB/RLS/Auth/function/provider/mailbox tests.
- No SQL/schema/RLS/Auth/Edge Function/secret/production/deployment/data deletion/merge/PR-close action.

---
## Session 453 — comprehensive B2G-9.3 truthfulness remediation and lifecycle reconciliation

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-453-senior-B2G9-3-comprehensive-truthfulness-remediation-and-lifecycle-reconciliation.md`.
- Source changes: login account-sync/service overclaim removal and local profile vs sign-in distinction; dashboard target/alert messaging correction; contact page no-verified-channel disclosure; expanded `scripts/assert-b2g92-truthfulness.mjs` guards. Exact fetched source meta-check 25/25 PASS. Repository Node script itself, TS/build/test/CI and runtime NOT RUN.
- Exact tree/source confirms Step 531 subscription/log schemas; R-018 migration is explicitly validation-project-only. Its 24h cleanup applies rate-limit buckets, not push retention and not proof of deployed production behavior.
- SOP Session 452 remains draft. Owner-confirmed inbox monitor + associate coverage; mailbox test, named backup, secure case system, identity verification, SLA/escalation and fulfilment remain open. Full account export/delete unsupported/unverified.
- No SQL/schema/RLS/Auth/Edge Function/secrets/production/deployment/data deletion/merge/PR-close changes. PR #30 remains OPEN/DRAFT/UNMERGED; B2G-9.3 not sealed.

---
## Session 452 — B2G-9.3 data-rights SOP draft and current-head reconciliation

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-452-senior-B2G9-3-data-rights-SOP-draft-and-current-head-reconciliation.md`.
- Draft SOP: `docs/b2g/B2G-9.3_DATA_RIGHTS_REQUEST_HANDLING_SOP_DRAFT_SESSION452_2026-12-10.md` (DRAFT FOR OWNER REVIEW; NOT APPROVED/OPERATIONAL).
- PR #30 re-fetched OPEN/DRAFT/UNMERGED at starting head `b84077e9a5d8d716a48402b5da0ad343680c73e2`; Cloudflare bot comment reports preview deployment successful for commit prefix `b84077e`, which is not runtime/privacy/accessibility/production acceptance evidence.
- Owner-confirmed inbox coverage preserved with delivery test, named backup, SLA, restricted case handling and fulfilment still open. No full account export/delete capability claimed.
- Documentation-only; no app/DB/schema/RLS/Auth/Edge Function/secrets/production/deployment/data deletion or runtime validation.

---
## Senior Session 448 — B2G-9.3 retention and data-rights proposal

- Live PR #30 exact head: `58b061bf34a73c2030801bb02c755a6bf44b24a9`; branch `senior/b2g92-truthfulness-audit-2026-12-10`; PR OPEN/DRAFT/UNMERGED.
- New proposal: `docs/b2g/B2G-9.3_PUSH_RETENTION_AND_DATA_RIGHTS_WORKFLOW_PROPOSAL_SESSION448_2026-12-10.md`.
- Source blobs inspected: `supabase/step531_push.sql` `d662c791112d56485e5d2f3f09debd702c93dd6a`; `supabase/functions/push-lifeline/index.ts` `f993a97c81a1eae2534744da4b26915f03d1dc5d`; `components/PushSetup.tsx` `156f3a7299ea11ab9b41df9c9da49143831f5c21`; `app/contact/page.tsx` `194a7e6b457b5ea54538743490db8c2284cbc6ed`; `app/privacy/page.tsx` `86e9da8d4296a97354b81a1d984de9643e2221cc`.
- Findings are source-only: no auth-user ownership column in inspected push migration; no retention/pruning in inspected migration/function; contact route describes future channel; push delivery remains disabled. Deployed schema/function and complete write/delete inventory remain unverified.
- PR #30 exact-head workflow run query returned zero runs; combined status returned zero statuses. No Actions dispatch or runtime claim.
- No data deletion, SQL/DB/schema/auth/RLS/Edge Function/production/deployment/billing/merge change. Session 448 report records qualifications.

---

## Session 445 — B2G-9.3 account-data and push-lifecycle inventory

- Exact candidate source head inspected: `1eb2493c2daff3c2dfe4e77e88d78d91c3dec3a5` on PR #30 branch `senior/b2g92-truthfulness-audit-2026-12-10`.
- New source inventory: `docs/b2g/B2G-9.3_ACCOUNT_DATA_AND_PRIVACY_LIFECYCLE_INVENTORY_SESSION445_2026-12-10.md`.
- Source blobs and observed data flows are enumerated in that inventory; status remains source-only. No deployed DB/RLS/provider/runtime claim is made.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-10-445-senior-B2G9-3-account-data-and-push-lifecycle-inventory.md`.
- F9.3-005 prior exact-source meta-check 17/17 is Session 444 evidence; repository Node guard/TS/build/runtime remain NOT RUN.

---
## Session 444 — B2G-9.3 push-delivery truthfulness remediation

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-444-senior-B2G9-3-push-delivery-truthfulness-remediation.md`.
- PushSetup copy updated in commit `746e4b7c0f9cdfbca0d07262703480bf2e397fee`; five assertions added to `scripts/assert-b2g92-truthfulness.mjs` in `f12a618919a36812abccde9c6d32c74ef5ac4c39`.
- Correctly distinguishes subscription registration from actual alert delivery; Edge Function remains unchanged/disabled for news delivery.
- Exact-source content meta-check 17/17 PASS across TestPlayer, OnboardingWizard, Tests page and PushSetup. Repository Node script, TS/build/browser/device/live push NOT RUN. No Actions dispatch or production/DB/security configuration change.
- F9.3-005 source copy remediated, runtime open. Other P1/P2 findings remain. B2G-9.3 NOT SEALED.

---
## Session 443 — B2G-9.3 source-level privacy/security/accessibility audit

- Report: docs/project-control/session-reports/SESSION-2026-12-10-443-senior-B2G9-3-privacy-security-accessibility-source-audit.md.
- Live PR #30 at session start: OPEN/DRAFT/UNMERGED; branch senior/b2g92-truthfulness-audit-2026-12-10; base senior/b2g91-identity-cycle-route-reconciliation-2026-12-09; head b259c5e5f6a2ba1d78162504561f534370268219.
- Source blobs inspected: OnboardingWizard d1274210; privacy page bdef3d31; OwnerGate d98e2430; Admin page 171c4174; PushSetup 56776b9a; push Edge Function f993a97c; validation 9ee242ba; push SQL d662c791; student storage dcd464b6; sw f3884875; headers 7cdd926d; bridge policy SQL 2c50ba5d. See report for exact SHA-1 blob IDs and finding details.
- P1 F9.3-001..005: geolocation disclosure/retention; local plaintext Admin PIN; push subscription deletion/retention; privacy policy sync/export/delete promises; alert copy vs disabled Edge delivery. P2 F9.3-006/007: accessibility/responsive tests and deployed security config not verified.
- Evidence is source review only. No runtime, accessibility, live DB/RLS, external or device testing. B2G-9.3 NOT SEALED.

---
## Session 442 — B2G-9.2 qualified seal and B2G-9.3 release

- Session report: docs/project-control/session-reports/SESSION-2026-12-10-442-senior-B2G9-2-owner-approved-qualified-seal-and-B2G9-3-release.md.
- Owner decision D-B2G-035: bounded qualified seal for 9.2; next 9.3 privacy/security/responsive/accessibility review released.
- PR #30: OPEN/DRAFT/UNMERGED; exact head at disposition c4cd52a53b4273546fd211cc2a8089cf4ed453af; no PR workflow runs for that exact head and no Actions dispatch.
- Sessions 440–441 copy correction sources: components/TestPlayer.tsx, app/tests/page.tsx, components/OnboardingWizard.tsx; guard scripts/assert-b2g92-truthfulness.mjs; package command check:b2g92-truthfulness.
- Evidence qualification: exact-source meta-check 10/10 and package parse/registration PASS; repository script/full build/regression/runtime NOT RUN. Privacy issues remain 9.3 entry gates.

---
## Session 440 — B2G-9.2 truthfulness audit evidence (2026-12-10)

- Session report: `docs/project-control/session-reports/SESSION-2026-12-10-440-senior-B2G9-2-truthfulness-audit-and-copy-corrections.md`.
- Draft PR #30 OPEN / DRAFT / UNMERGED: https://github.com/eduapexia-hub/apexia/pull/30; branch `senior/b2g92-truthfulness-audit-2026-12-10`, stacked on B2G-9.1.
- Truthfulness corrections: `components/TestPlayer.tsx` (answers not auto-saved/device-persisted); `app/tests/page.tsx` (timed mock caveat and local-only test history); `components/OnboardingWizard.tsx` (target coverage and email alert delivery limitations).
- Source assertions: `scripts/assert-b2g92-truthfulness.mjs`; package command `check:b2g92-truthfulness`. 10 assertions checked against fetched exact-branch file contents via V8: PASS. Repository script, TypeScript, build, browser/device and service runtime remain NOT RUN.
- Privacy escalation: signed-in onboarding IPAPI city/region lookup and Supabase profile storage; review deferred to B2G-9.3. No privacy clearance.

---

## Session 438 evidence index — 2026-12-10

- Session report: `docs/project-control/session-reports/SESSION-2026-12-10-438-senior-B2G9-1-closeout-review-and-B2G83-cache-recovery.md`.
- B2G-9.1 exit matrix: `docs/b2g/B2G-9.1_SESSION438_EXIT_GATE_MATRIX.md`.
- Updated 37-row disposition: `docs/b2g/B2G-9.1_CURRENT_CYCLE_GAP_DISPOSITION_SESSION438_2026-12-10.csv` (16/9/9/3).
- PSC JE identity proposal: `docs/b2g/B2G-9.1_SAE_PSC_IDENTITY_RECONCILIATION_SESSION438_2026-12-10.csv`; owner packet `docs/b2g/B2G-9.1_SESSION438_SAE_PSC_OWNER_DECISION_PACKET.md`.
- PSC official notification index: https://psc.wb.gov.in/notification_announcement.jsp
- PSC official JE Electrical recommendation: https://psc.wb.gov.in/Download?param1=20241004125722_JEELEC.pdf&param2=advertisement
- PSC official JE Civil recommendation: https://psc.wb.gov.in/Download?param1=20250625170445_Jr_Engineer%28civil%29-2022.pdf&param2=advertisement
- WBBPE official site-change notice 1082/WBBPE/2025: https://wbbpe.wb.gov.in/file/Notice_change_website_23052025.pdf; this confirms `wbbpe.org` and `wbbprimaryeducation.org`, not the distinct `wbbeprimary.org`.
- PR #28 exact push run 48378119192 PASS: https://github.com/eduapexia-hub/apexia/actions/runs/48378119192
- PR #28 exact PR run 48378135847 PASS: https://github.com/eduapexia-hub/apexia/actions/runs/48378135847
- PR #29 B2G-8.3 successful code-candidate runs 48375001284 and 48375020039; exact tested code candidate `68f777ae3408251a1d2126993bf301fa3c16569e`.
- Secondary WBMSC mirrors for FSO/Junior Assistant/Paribesh Bandhu and WBHRB host leads are discovery-only; they were not used to assert canonical identity/role.

---

## Cross-stream B2G-8.3 evidence — Session 436 (separate PR #29 branch)

- Branch: `senior/b2g8-relay-recovery-2026-12-09`; PR #29 OPEN / DRAFT / UNMERGED.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-09-436-senior-B2G8-3-offline-cache-implementation-and-validation.md`.
- Implementation dossier: `docs/b2g/B2G-8.3_SIGNED_OFFLINE_CACHE_IMPLEMENTATION_2026-12-09.md`.
- Owner authorization D-B2G-033; push run 48375001284 and PR run 48375020039 SUCCESS at code candidate `68f777ae3408251a1d2126993bf301fa3c16569e`.
- Offline integration 17/17; worker safety 7/7; inherited 8.4 network UX 28/28, AdminEditors 16/16 and 8.5 source regression 10/10. TypeScript/build/route-bank/bundle/artifact PASS.
- 1,327 eligible resources / 81,678,878 decoded bytes; production build remains unsigned/network-only. B2G-8.3 is not sealed; production key, device/storage, release-wide atomicity, quota eviction/retry and read-back gates remain open. 8.4–8.6 implementation remains sealed.

---

## Senior Session 437 — WBMSC source recovery and F07 disposition

- Session report: `docs/project-control/session-reports/SESSION-2026-12-09-437-senior-B2G9-1-WBMSC-primary-source-recovery-and-disposition.md`.
- Source capture: `docs/b2g/B2G-9.1_WBMSC_SOURCE_CAPTURE_SESSION437_2026-12-09.csv` (16 rows / 27 columns).
- Owner decision packet: `docs/b2g/B2G-9.1_SESSION437_WBMSC_CYCLE_OWNER_DECISION_PACKET.md`.
- New current disposition: `docs/b2g/B2G-9.1_CURRENT_CYCLE_GAP_DISPOSITION_SESSION437_2026-12-09.csv` (37 rows; 16 cycle-bound, 10 evidence-open, 8 source-ready held, 3 contradicted).
- WBMSC Advertisement 12/2025 exact application-portal PDF: https://mscwbonline.applythrunet.co.in/ApplicationDoc/12of2025.pdf. Issuer text identifies AE Civil, SAE Civil and Draftsman under Changrabandha Development Authority; application 03-12-2025 to 24-12-2025; SAE Civil written MCQ 200 + Personality Test 40.
- WBMSC Advertisement 02/2026 exact application-portal PDF: https://mscwbonline.applythrunet.co.in/ApplicationDoc/02of2026.pdf. Issuer text identifies Computer Assistant under 13 Development Authorities, one vacancy each; application 16-03-2026 to 17-04-2026; method/syllabus to be notified later.
- UDMA first-party Development Authority Information page: https://udma.wb.gov.in/Main/development_authorites ; UDMA EODB LUDCP authority list: https://udma.wb.gov.in/page/eodbcms/eodb_ludcp . These list the canonical Development Authorities and confirm the alternate first-party spellings for Changra Bandha/Changrabandha, Tarkeshwar/Tarakeswar and Gazoldoba/Gazaldoba.
- All 13 named requiring bodies map to existing authority records (10 exact, 3 spelling-variant candidates). No new authority entities or alias records were added.
- Custody qualification: PDF text was retrieved through exact portal URLs, but raw bytes were not retained locally; SHA-256 and Git blob fields remain blank. No binary-custody claim.
- Exact push run 48372783709 and PR run 48372803193 PASS at tested code candidate `7863a83c7b58534da9ce717670a6834883187c72`; focused contract PASS, B2G-1 24 checks / 6 warnings / 0 failures, B2G-9.1 validator PASS, Jobs build 688 pages / 732 sitemap URLs. Later descendants are documentation-only through head `current PR #28 head at handoff (retrieve exact SHA from PR metadata; all descendants after tested code candidate are project-control/report-only)`. B2G-9.1 remains IN PROGRESS / NOT SEALED.

---

## Senior Session 434 — Bankura DCPU original notices and panel attachments

- Session report: `docs/project-control/session-reports/SESSION-2026-12-09-434-senior-B2G9-1-bankura-original-notice-and-house-father-source-recovery.md`.
- Source register: `docs/b2g/B2G-9.1_BANKURA_DCPU_NOTICE_AND_PANEL_SOURCE_CAPTURE_SESSION434_2026-12-09.csv` (six rows: two original recruitment notices and four panel PDFs).
- Official original DCPU notice 1342/DCPS/BNK: https://bankura.gov.in/notice/district-child-protection-unit-bankura/ ; PDF https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2025/12/17654547834851.pdf
- Official original Sumangalam Home notice 1343/DCPS/BNK: https://bankura.gov.in/past-notices/recruitment/page/3/ ; PDF https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2025/12/17654545567515.pdf
- Official Protection Officer panel page and PDF: https://bankura.gov.in/notice/panel-i-c-w-recruitment-for-the-post-of-protection-officer-non-institutional-care-at-district-child-protection-unit-bankura/ ; https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2026/02/17714091447656.pdf
- Official Counsellor/House Father panel page lists three separate attachments: https://bankura.gov.in/notice/pannel-i-c-w-recruitment-for-the-post-of-counsellor-and-house-father-at-sumangalam-home-for-boys-bishnupur-bankura/ . PDFs: Counsellor https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2026/02/17714090726774.pdf ; House Father UR https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2026/02/17714090912243.pdf ; House Father ST https://cdn.s3waas.gov.in/s38e82ab7243b7c66d768f1b8ce1c967eb/uploads/2026/02/17714091096772.pdf
- Memo-prefix correction: 1342/DCPS/BNK and 1343/DCPS/BNK are printed on the official original notices and corroborated by the official district listings; earlier DPCS transcriptions were corrected in the Session 420 lineage and Session 432 custody manifest.
- Four additional official PDFs (two originals, two House Father attachments) were visually reviewed but not locally downloaded; their SHA-256/Git blob values remain blank. Do not claim binary custody.
- Exact validation: push [48353732766](https://github.com/eduapexia-hub/apexia/actions/runs/48353732766) and PR [48353746532](https://github.com/eduapexia-hub/apexia/actions/runs/48353746532) SUCCESS at code candidate `7848f824276ec4548c8ef3ae3ead074dbb039588`; 24 B2G-1 checks/6 warnings/0 failures; B2G-9.1 validator PASS; Jobs build 688 pages/732 sitemap URLs.
- Latest audit-only lineage annotation `a5b63c59c57843e506c3d69c883a2f7cf0a28b0a`: push [48354724231](https://github.com/eduapexia-hub/apexia/actions/runs/48354724231) SUCCESS; PR recheck 48354739183 pending at Session 434 closeout.

---

## Senior Session 433 — KPS owner clarification and exact CI evidence

- Owner clarification: repository `kps` is Krishi Prayukti Sahayak, distinct from WBPRB KPS; WBPRB evidence does not apply to this row. The existing first-party evidence is indexed in `docs/b2g/B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`: West Bengal Act XXIII of 2017 (WBSSC repeal/succession), WBAT O.A. 536/2018 judgment, and PSC final result A-131-P.S.C.(A) for KPS Recruitment Examination 2016.
- Validator source: `scripts/assert-b2g91-reconciliation.mjs` now checks the Session 432 42-column / seven-row PDF-body lineage and its custody hashes/discrepancy dispositions.
- Exact push run [48351230910](https://github.com/eduapexia-hub/apexia/actions/runs/48351230910) and PR run [48351249358](https://github.com/eduapexia-hub/apexia/actions/runs/48351249358) SUCCESS at `ab880bb35e514f372343d69b55ac7d10dc21032e`.
- F07 held KPS rows #30/#31 are documented in `docs/b2g/B2G-9.1_F07_59_CANONICAL_ROLE_EDGE_PROPOSAL_SESSION425_2026-12-09.csv` and `docs/b2g/B2G-9.1_F07_OWNER_APPROVAL_PACKET_SESSION425_2026-12-09.md`; owner clarification resolves acronym identity but does not authorize the historical WBSSC entity/role or PSC alias mutation.
- B2G-1 validator: 24 checks / 6 warnings / 0 failures. Jobs build: 688 pages / 732 sitemap URLs.
- Session 433 report: `docs/project-control/session-reports/SESSION-2026-12-09-433-senior-B2G9-1-KPS-clarification-and-lineage-validator-repair.md`.

---

## Senior Session 432 — owner review and notice PDF evidence

- Owner upload branch: owner-review-b2g91-documents-2026-12-09 at 3b48ab7b83bb35c24d3a276860658ea7b8a1bb0d; branch contains all 13 PDFs. The branch is not a separate PR; active PR #28 remains open/draft/unmerged.
- Library archive: apexiaReview.zip, 6,426,586 bytes, SHA-256 2dc8e28c73dfd1938370720d98548ac3ee2751a71431685a6e68081e17520e93.
- 13-PDF custody manifest: docs/b2g/B2G-9.1_OWNER_REVIEW_PACKET_CUSTODY_SESSION432_2026-12-09.csv; all 13 Git blob SHA-1 values match the upload branch tree.
- Original seven-row notice lineage: docs/b2g/B2G-9.1_NOTICE_VACANCY_LINEAGE_RECONCILIATION_SESSION420_2026-12-09.csv now has Session 432 PDF-body annotations appended. It preserves original source-listing memo values while capturing PDF body memos 3158/1342/1343, application windows, page-publication dates, filename mismatch and House Father scope gap.
- Seven notice source URLs are the district-government PDF URLs in docs/b2g/B2G-9.1_NOTICE_VACANCY_LINEAGE_RECONCILIATION_SESSION420_2026-12-09.csv. The custody manifest records source-body memo, application dates, source-page publication dates, page counts, SHA-256 and file-name/body mismatch. See docs/b2g/B2G-9.1_NOTICE_PDF_BODY_CORRECTION_SESSION432_2026-12-09.md for the correction separating PDF application start from page publication date.
- Official Calcutta High Court LDA 2024 Notification 6785-RG: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994 — the signed notification names https://chc.formflix.org/ for online application (page 9); Notification 8310-R(R&M), 13-09-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12338 confirms the same host for e-admit-card download.
- WBBPE Notice 1082/WBBPE/2025, 23-05-2025: https://wbbpe.wb.gov.in/file/Notice_change_website_23052025.pdf — explicitly names wbbpe.org and wbbprimaryeducation.org as old Board sites, discontinued 26-05-2025 and replaced by wbbpe.wb.gov.in.
- ICDS direct recruitment 08/2019 scheme/syllabus: https://pscwbapplication.in/pdf19/2707006_2019.pdf and PSC official syllabus listing: https://psc.wb.gov.in/notification_announcement.jsp. Separate AWW/Case Worker promotion scheme: https://pscwbapplication.in/pdf20/SCHEME_06mar.pdf.
- KPS official PSC recommendation PDF: https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf — states 2016 exam was conducted by erstwhile WBSSC and finalized by WBPSC, under Department of Agriculture.
- Miscellaneous Services detailed Advt. 13/2024: https://psc.wb.gov.in/Download?param1=Ad_20260425125928_Detailed_Advt_13_2024.pdf&param2=advertisement — lists 19 post titles and states vacancies will be announced later.
- WBFS/WBSFS combined PSC advertisement 14/2018: https://psc.wb.gov.in/Download?param1=20191212101332_2728026.pdf&param2=advertisement. Distinct service/post mapping still needs final rule-by-rule source capture.
- WBHRB .org site currently self-asserts “Only Official Website”: https://www.wbhealthprotal.org/ and https://www.wbhealthprotal.org/about-us. This self-assertion is not a government cross-link; classify as unverified pending issuer/government linkage. hrb.wb.gov.in issuer-owned historical host evidence is owner-supplied and exact PDF URL still needs capture.
- WBMSC 2025 direct URLs supplied by owner: https://mscwbonline.applythrunet.co.in/ApplicationDoc/09of2025.pdf and https://mscwbonline.applythrunet.co.in/ApplicationDoc/12of2025.pdf. Web binary fetch was unavailable; 12/2025 issuer-authored text is corroborated by a third-party-hosted copy. Do not claim upstream hashes.
- MVI official notice index: https://psc.wb.gov.in/notification_announcement.jsp — 17/2024 Non-Technical and 18/2024 Technical are distinct indicative announcements; 2025 calendar dates remain tentative.

---

## Senior Session 425 — final evidence and approval registers (2026-12-09)

- F07 exact-cycle gap candidate disposition: `docs/b2g/B2G-9.1_F07_37_EXACT_CYCLE_GAP_CANDIDATE_DISPOSITION_SESSION425_2026-12-09.csv` (37x12).
- F07 canonical role proposal: `docs/b2g/B2G-9.1_F07_59_CANONICAL_ROLE_EDGE_PROPOSAL_SESSION425_2026-12-09.csv` (59x18, zero-based JSON pointers; 35 owner-decision-ready, 24 held; all PROPOSED_NOT_APPLIED).
- Owner approval packet: `docs/b2g/B2G-9.1_F07_OWNER_APPROVAL_PACKET_SESSION425_2026-12-09.md`.
- Semantic 525x28; 147/147 LOW-confidence and 95/95 lexical-only rows reviewed/dispositioned; F07 41/59 unique rows annotated; 37 exact-cycle gaps remain.
- Read ApexJobMasterGPT.md v2.0, archive README, current controls and D-B2G-031; J-SOURCE-003 READY without junior assignee.
- Latest validator update adds 18-column, zero-based pointer and 35/24 readiness assertions; exact-head run pending.
- Report: `session-reports/SESSION-2026-12-09-425-senior-B2G9-1-low-confidence-and-cycle-gap-disposition.md`.

---

## Senior Session 424 — primary-source evidence (2026-12-09)

- WBPRB mandate: https://prb.wb.gov.in/about-us — Board's published remit includes WBP/KP constable/SI/sergeant and uniformed staff in Excise, Correctional Administration, Forest, Disaster Management and Civil Defence.
- WBPRB exact cycles: Excise Constable 2019 https://prb.wb.gov.in/recruitments/651f1b18125e52cc; Warders 2023 https://prb.wb.gov.in/recruitments/cc1e1084b87b1143; WBP Constable 2024 https://prb.wb.gov.in/recruitments/12bf94a84e003c37; KP Constable 2024 https://prb.wb.gov.in/recruitments/6e50c07d61e0194f; WBP SI 2024 https://prb.wb.gov.in/recruitments/9b380303ea68fda3; KP SI/Sergeant 2023 https://prb.wb.gov.in/recruitments/1ccd26097f52ee30.
- WBBPE primary recruitment: https://wbbpe.wb.gov.in/pages/notice.aspx and https://wbbpe.wb.gov.in/file/d5d7c9af-8475-4ec2-9448-1ca3b99dace6.pdf. WBSSC secondary/NTS/upper-primary scope: https://www.westbengalssc.com/otr/recruitment/ and https://old.westbengalssc.com/sscorg/wbssc/download/notice/WAITING_PANEL_SLST1_UPLEVEL_EMARKSHEET__26_September_2024.pdf.
- PSC Clerkship 2023: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement; Food SI 2018: https://psc.wb.gov.in/Download?param1=20240429161906_SIFood18NJ.pdf&param2=advertisement; ICDS 2019: https://psc.wb.gov.in/Download?param1=An_20240821144114_ICDS_19.pdf&param2=advertisement; Misc Services 2023: https://psc.wb.gov.in/Download?param1=An_20231009112256_DetailedAdvtMisc2023Updated.pdf&param2=advertisement; MVI 2018: https://psc.wb.gov.in/Download?param1=20240823203924_MVI.pdf&param2=advertisement; Fire Operator 2018: https://psc.wb.gov.in/Download?param1=20240304170706_NonJoinFire.pdf&param2=advertisement; Forest Service 2018: https://psc.wb.gov.in/Download?param1=20191212101332_2728026.pdf&param2=advertisement.
- WBCSC SET: https://www.wbcsc.org.in/wbcsc/Default.aspx. HRB current official site/archive: https://wbhealthprotal.org/ and https://wbhealthprotal.org/archive.
- High Court LDA 2024: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994; Formflix e-admit-card link: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12338; PA/Stenographer: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/10771; City Civil Court Employment Notification 01-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11587.
- UDMA Order 127(Law), 03-03-2025: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf. WBSEDCL Office Executive MPP/2017/04: https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Office_Executive.pdf. WBSETCL REC/2026/04: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf.
- Updated audit artifacts: semantic 525x24, F07 59x128; report `session-reports/SESSION-2026-12-09-424-senior-B2G9-1-primary-source-cycle-and-authority-reconciliation.md`.
- Exact-head CI push run 48258423163 and PR run 48258434055 PASS at `1af433b3e179e231cd02147022a7ef8315bf98a2`.

---

## Senior Session 423 — co-operative statutory rules and audit integrity (2026-12-09)

- Official Government of West Bengal Co-operation Department *West Bengal Co-operative Societies Rules, 2011*: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf — Rules 104A–106 (PDF pp. 39–41) distinguish society post creation/direct recruitment and vacancies reported to the Co-operative Service Commission; Rule 152 (pp. 65–67) records Commission recruitment-guideline and appointment-related functions. Supports distinct statutory remit; does not bind a specific co-operative bank/post/cycle.
- F07 append-only Session 423 evidence: `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv` — 59 rows / 124 columns; #5 updated, 37 exact-cycle/notice-unbound unchanged.
- Proposal-only 525-edge register: `docs/b2g/B2G-9.1_LEGACY_RELATION_REMEDIATION_CANDIDATES_SESSION423_2026-12-09.csv` — one proposal per semantic row; all PROPOSED_NOT_APPLIED.
- Validator: `scripts/assert-b2g91-reconciliation.mjs`; workflow: `.github/workflows/b2g91-reconciliation.yml`. Exact head `bb2b562970a8e106c682e71c064c4c54dbe2f5ca`; push run 48257054400 and PR run 48257067941 PASS. Scope is source snapshot/audit artifact integrity only.
- Report: `session-reports/SESSION-2026-12-09-423-senior-B2G9-1-cooperative-rules-and-reconciliation-integrity.md`.

---

- Acronym boundary: https://www.wbmsc.gov.in/recruitment-notice.php identifies West Bengal Medical Services Corporation Ltd.; it is not the West Bengal Municipal Service Commission. Preserve the Session 414 identity distinction and do not alias this domain to the municipal commission.
## Senior Session 422 — cooperative commission and health-board evidence (2026-12-09)

- UDMA Order 127(Law), 03-03-2025: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf — defines WBMSC remit for ULBs, Industrial Township Authorities, Development Authorities and UDMA organisations.
- WEBCSC issuer-authored Advt. 02/2025 copy: https://www.westbengalcareers.com/wp-content/uploads/2025/02/WEBCSC-Recruitment-2025-Apply-Online-for-92-Assistant-Field-Supervisor-Posts-Notification.pdf ; Advt. 01/2025 copy: https://thesarkarinaukri.com/wp-content/uploads/2025/02/WBCSC.pdf. Both are third-party hosted; notices name WEBCSC and direct applications to webcsc.org. Official-hosted originals remain outstanding.
- Current WBHRB site: https://www.wbhealthprotal.org/ ; official advertisement archive: https://www.wbhealthprotal.org/archive. Archive lists Homoeopathic Medical Officer 5/2024, GDMO 43/2022, MO Specialist 44/2022, Pharmacist Grade III 10/2023, Physiotherapist 03/2021 and Staff Nurse Grade-II 45/2022/46/2022.
- F07 crosswalk append-only Session 422 columns: `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv` (59 rows / 120 columns; #5/#23/#24 annotated, 56 not reverified).
- Six current-HRB post-family support annotations added to `docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_SEMANTIC_RECONCILIATION_SESSION421_2026-12-09.csv`; old host alias unresolved.

---

## Senior Session 421 — legacy relation semantic reconciliation (2026-12-09)

- Semantic triage: `docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_SEMANTIC_RECONCILIATION_SESSION421_2026-12-09.csv` — 525 data rows / 20 columns (380 authority-post, 145 exam-post); source snapshot `relations.json` blob `15126f62c5949d16818bf230d8bd8d9212abd0c1`; authority/post/exam blobs `49b08381ec2af26409c3714860d9a094c4295b2d`, `bd99acaf4fae5c03b448df3c0c6951c5c90119df`, `5bf9c33877578fe0a68d1574d2ffad488296071b`.
- Structural inventory predecessor: `docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_STRUCTURAL_RECONCILIATION_SESSION419_2026-12-09.csv`.
- Official Panchayat DLSC framework: P&RD Order 5198 (28-08-2023), https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf ; Notification I/488949/2024 (27-02-2024), https://pnrdblob.blob.core.windows.net/public/PNRD_HRMS_PROD/BULLETINBOARD_IMG/f71af53b-09f1-4906-b5c8-357c96565feb-Order%20Copy.pdf.
- Official Bankura Judgeship recruitment: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11482 ; https://bankura.dcourts.gov.in/.
- Official PSC migration notice 122/2024: https://psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement.
- WBHRB official host declaration: https://wbhealthprotal.org/ ; WBSSC current portal/old-host pointer: https://www.westbengalssc.com/otrgrpcd/recruitment/ ; WBCSC official role page: https://www.wbcsc.org.in/wbcsc/Default.aspx.
- WBERC/WBSETCL/WBSEDCL exact role/cycle evidence: Session 417 report. Formflix bounded portal scope and district judiciary boundary: Session 395 report. WBSSC/WBCSC role boundaries: Session 402 report. Panchayat DLSC/portal boundary: Session 403 report.

---

## Session 420 — notice-vacancy lineage

- Follow-up contract evidence: `app/jobs/_gen/build.mjs` blob `f7640db43626c4dceeb2bd8e3501889b3d02832e` defines vacancy-kind counts, `KIND_LABEL`, `sectionFor(kind)` and application-window status using `vacancy.kind`; `REL.notices.kind` is a distinct notice-document category. The four recruitment-to-application-window mappings are intentional; no taxonomy blocker remains. `app/jobs/_gen/feeds.mjs` blob `164fd24d22645c6a3c65b11075786570d59eaa8d` exports vacancy.kind and description_kind for the vacancy feed.


- Bankura official recruitment category listing (two panel notices): https://bankura.gov.in/notice_category/recruitment/; individual notice pages: https://bankura.gov.in/notice/pannel-i-c-w-recruitment-for-the-post-of-counsellor-and-house-father-at-sumangalam-home-for-boys-bishnupur-bankura/ and https://bankura.gov.in/notice/panel-i-c-w-recruitment-for-the-post-of-protection-officer-non-institutional-care-at-district-child-protection-unit-bankura/.
- Bankura AYUSH cancellation: https://bankura.gov.in/notice/notice-for-cancellation-of-ayush-recruitment-under-national-ayush-mission-memo-no-5863-dated-03-12-2025/; Bankura Additional Inspector: https://bankura.gov.in/notice/advertisement-for-recruitment-of-additional-inspectorpurely-on-contractual-basis-bcw-td-bankura-district-2026/.
- Purulia BCW & TD notice: https://purulia.gov.in/notice/notice-inviting-application-for-various-posts-under-backward-classes-welfare-tribal-development-section-office-of-the-district-magistrate-purulia/.
- Purulia CMOH/Samiti/1039: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia-2/; CMOH/Samiti/990: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/.
- Exact source snapshot: `public/data/jobs/relations.json` `15126f62c5949d16818bf230d8bd8d9212abd0c1`; `public/data/jobs/notices.json` `406ce92b9b746565e20d445059361c0389318651`.
- Added `docs/b2g/B2G-9.1_NOTICE_VACANCY_LINEAGE_RECONCILIATION_SESSION420_2026-12-09.csv` (7 rows / 24 columns). All seven notice keys/slugs, vacancy IDs, titles, source URLs, start dates and memo references match exactly. Two Purulia CMOH rows reuse one notice slug but distinct notice_key values correctly disambiguate their source URLs and vacancy IDs.
- Four classification differences remain: `notices.kind=recruitment` vs `vacancy.kind=application-window` for Additional Inspector, Purulia BCW & TD and both CMOH notices. Keep taxonomy axes distinct pending contract review. Cancellation/panel end dates are not application deadlines.
- PDF bodies were not independently opened or hashed; official district listing pages were located and the committed CDN URLs/metadata match. No canonical relation mutation; `vacancy_post` remains empty.

---

## Session 419 — SAE, municipal and legacy relation structural evidence

- UDMA, Government of West Bengal, *Development Authority (Recruitment and Promotion) Rules, 2019*, Kolkata Gazette 02-09-2019: https://udma.wb.gov.in/public/uploads/act_rules_pdf/recruitment_and_promotional_rules_2019.pdf — rules 2(i), 3(1), 3(5)–(6), 12(9)–(11): defines Municipal Service Commission; Development Authority Group A/B/C direct recruitment through MSC; CEO/Executive Officer appointing authority; specifically lists SAE Civil/Electrical/Mechanical. Applies to Development Authorities, not automatically KMC or every ULB. Web evidence: turn439198view0, lines 24–31, 56–81, 233–295.
- WBMSC issuer-authored Advertisement 17/2025 reproduction: https://getinfo.in/wp-content/uploads/2025/12/notification-of-WBMSC-MKDA-Recruitment-2025-26.pdf — identifies one SAE Electrical under MKDA, MSC recruitment, UDMA approval references, written test and personality test; third-party host, not an official-host copy. Web evidence: turn118829view0, lines 1–35, 48–78, 546–587.
- PSC detailed Advertisement 09/2022: https://psc.wb.gov.in/Download?param1=Cur_20221115120312_Advertisement_PDF_compressed.pdf&param2=advertisement — names Junior Engineers (Civil/Mechanical/Electrical), not SAE; negative identity match only. PSC current notice index: https://psc.wb.gov.in/notification_announcement.jsp. No exact first-party PSC SAE notice recovered; absence of a search hit is not proof no such cycle ever existed.
- New row-level structural artifact: `docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_STRUCTURAL_RECONCILIATION_SESSION419_2026-12-09.csv` — 525 rows; 380 authority-post + 145 exam-post; zero duplicate pairs and zero unresolved endpoints. This is not semantic/cycle approval.
- F07 #37/#48 annotated in the 59-row crosswalk; other 57 rows not reverified; 37 exact-cycle/notice-unbound remain. No canonical IDs or relations changed.

---

## Session 418 — Primary TET cycle and domain identity boundary

- WBBPE official event/about page: https://wbbpe.wb.gov.in/pages/event_details.html — WBBPE is autonomous body under School Education Department; confirms TET-2022 held 11-12-2022 and links Board/Institute login to wbbprimaryeducation.org. Web evidence: turn365742view2, lines 2–3, 14–22.
- WBBPE issuer TET-2023 notice 1945/WBBPE/2023, 13-09-2023: https://wbbpe.wb.gov.in/file/notification%20for%20conducting%20TET-2023%20-%20website_0001.pdf — Board conducts TET-2023; TET pass does not confer appointment right; identifies wbbprimaryeducation.org as Board site/application portal. Web evidence: turn365742view0, lines 0–10, 32–38, 50–55.
- WBBPE issuer TET-2023 rescheduling notice 2259/WBBPE/2023, 04-12-2023: https://wbbpe.wb.gov.in/file/Notification_Re-scheduling_TET-2023.pdf — same cycle rescheduled to 24-12-2023. Web evidence: turn926252search7.
- WBBPE TET-2022 certificate notice 977/WBBPE/2023, 29-04-2023: https://wbbpe.wb.gov.in/file/Notification-Pertaining_issuance_TET-2022EligibilityCert_29042023.pdf — certificate issuance on Board-named websites including wbbprimaryeducation.org. Web evidence: turn278070search3.
- WBBPE current notice index: https://wbbpe.wb.gov.in/notice.html — distinct TET-2022, TET-2023 and primary teacher recruitment notices. Web evidence: turn365742view3, lines 14–20 and dated notice entries.
- Observed separate domain: https://wbbeprimary.org/public/home — presents WBBPE-labelled portal content, but not named in reviewed issuer notices; ownership/equivalence to wbbprimaryeducation.org unproven. Web evidence: turn365742view4, lines 4–31 and 35–58.
- F07 #47 confirmed for Primary TET conducting role, cycle/test-type bounded; #46 remains alternate-host identity unresolved. No alias merge or cycle IDs.
- Report: [Session 418](session-reports/SESSION-2026-12-09-418-senior-B2G9-1-primary-TET-cycle-and-domain-identity-boundary.md).

## Session 417 — Power utility, regulator and employer boundaries

- Department of Power: https://power.wb.gov.in/ — describes WBERC as State Regulatory Commission, WBSETCL as transmission company, WBSEDCL as distribution company and WBPDCL as generation entity. Web evidence: turn586091search3.
- WBERC careers archive: https://wberc.gov.in/archive-careers — regulator career archive includes consultant, regulatory affairs and project engineer engagements. Web evidence: turn290586view1, lines 20–21 and 90–111.
- WBSETCL career index: https://www.wbsetcl.in/career.php — company identity and Employment Notification REC/2026/04. Web evidence: turn290586view2, lines 17–20 and 73–80.
- WBSETCL REC/2026/04: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf — direct recruitment for WBSETCL's offices; JE Electrical Gr-II and Office Executive. Web evidence: turn290586view3, lines 0–34, 55–61, 71–76.
- WBSEDCL Office Executive MPP/2017/04: https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Office_Executive.pdf — issuer circular dated 02-05-2017, advertisement 21-04-2017, 247 posts. Web evidence: turn290586view5, lines 0–10 and 21–26.
- WBSEDCL career index: https://portal.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html — includes MPP/2018/05(ii) and MPP/2017/04 OE lifecycle. Web evidence: turn586091search5 and turn212619search7.
- WBSEDCL JE Electrical MPP/2025/04: https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Website%20Notice%20-%20Revised%20Distribution%20of%20Vacancy_02_12.pdf — issuer notice 01-12-2026; JE Gr-II under notification 24-11-2025; revised vacancy total 401. Web evidence: turn290586view4, lines 0–10, 26–37.
- F07 #40/#42 contradicted for reviewed utility recruitment cycles; #43 bounded to WBSEDCL OE cycle(s). No canonical replacement relation or cycle IDs. 59 rows / 108 columns; 37 exact-cycle/notice-unbound remain.
- Report: [Session 417](session-reports/SESSION-2026-12-09-417-senior-B2G9-1-power-utility-regulator-and-employer-boundaries.md).

## Session 416 — Municipal FSO, Mazdoor and SAE employer scope

- UDMA Order 127(Law), 03-03-2025: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf — WBMSC conducts recruitment for ULB/Development Authority establishments; requisition paths differ by employer type. Web evidence: turn453645view3, lines 8–19 and 28–36.
- WBMSC Advertisement 03/2022, FSO under Kolkata Municipal Corporation (issuer-authored copy, third-party host): https://blogmedia.testbook.com/blog/wp-content/uploads/2022/03/emp_notice_wbmsc_web_5_direct-i_dated-17032022-1-d7f88b0b.pdf — Recruitment Examination 2022; KMC named employer; written test/personality test. Web evidence: turn453645view0, lines 0–8, 25–42, 78–89.
- WBMSC Advertisement 04/2025, Conservancy Mazdoor under KMC (issuer-authored copy, third-party host): https://www.indiaexamalert.com/wp-content/uploads/2025/08/indiaexamalert-WBMSC-Mazdoor-under-KMC-Notification-2025-1.pdf — Recruitment Examination 2025; KMC named employer; 675 vacancies. Web evidence: turn453645view1, lines 0–14 and 20–40.
- WBMSC Advertisement 17/2025, SAE Electrical under Midnapore Kharagpur Development Authority (issuer-authored copy, third-party host): https://gyanspot.in/storage/uploads/job_attachments/1766560240_emp_notice_emp_notice_advt_no_17_wbmsc_web_46_direct_dated_20122025.pdf — one SAE Electrical post under MKDA; WBMSC named as recruitment commission. Web evidence: turn453645view2, lines 0–11 and 21–27.
- F07 #34/#36/#37 annotated as candidate notice evidence; canonical promotion deferred pending official-host copies. #35 not changed. No cycle IDs or graph changes.
- Report: [Session 416](session-reports/SESSION-2026-12-09-416-senior-B2G9-1-municipal-FSO-mazdoor-and-SAE-employer-scope.md).

## Session 415 — WBPRB Excise and police service cycle separation

- WBPRB About: https://prb.wb.gov.in/about-us — Board states its mandate includes WBP Constable/SI, Kolkata Police Constable/SI/Sergeant, and recruitment for uniformed services including Excise. Web evidence: turn795798view0, lines 19–22.
- Current recruitment index: https://prb.wb.gov.in/recruitments — separately lists WBP Constable 2024, WBP SI 2024, Kolkata Police Constable/Lady Constable 2024, Kolkata Police SI/Sub-Inspectress/Sergeant 2023, plus other drives. Web evidence: turn795798view1, lines 16–45.
- WBP Constable 2024 drive: https://prb.wb.gov.in/recruitments/12bf94a84e003c37 — separate drive page and notice/result history. Web evidence: turn795798view3, lines 16–20, 28–51.
- Excise Constable 2019 drive: https://prb.wb.gov.in/recruitments/651f1b18125e52cc — post is in Subordinate Excise Service under Finance Department; 2019–2022 lifecycle notices. Web evidence: turn795798view5, lines 16–20, 21–59.
- Issuer-authored Excise Constable 2019 notice: https://prb.wb.gov.in/uploads/recruitment/1655501651-1640166115_5bf563506a7b83ec266d.pdf — explicitly identifies WBPRB selection process and Finance Department service. Web evidence: turn795798view6, lines 5–13, 36–43.
- F07 #6/#44/#45 annotated; WBP/KP and Excise boundaries preserved; no cycle IDs or canonical relation mutations. 59 rows / 100 columns; 37 exact-cycle/notice-unbound remain.
- Report: [Session 415](session-reports/SESSION-2026-12-09-415-senior-B2G9-1-WBPRB-excise-and-police-service-cycle-separation.md).

## Session 414 — WBMSC 2026 advertisement and employer boundary

- WBMSC Advertisement 02/2026: https://mscwbonline.applythrunet.co.in/ApplicationDoc/02of2026.pdf — issuer-named West Bengal Municipal Service Commission; Recruitment Examination 2026 for Computer Assistant under 13 Development Authorities; applications through mscwb.org; one vacancy at each authority; method/scheme to be notified later. Web evidence: turn134270view2, lines 0–12, 21–34, 69–80.
- UDMA Recruitment & Promotional Rules 2019: https://udma.wb.gov.in/public/uploads/act_rules_pdf/recruitment_and_promotional_rules_2019.pdf — Computer Assistant direct recruitment by Municipal Service Commission. Web evidence: turn546543search7.
- UDMA Order 127(Law), 03-03-2025: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf — ULB and Development Authority recruitment routed through WBMSC; requisition paths vary by employer type. Web evidence: turn546543search8.
- Acronym collision: https://wbmsc.gov.in/recruitment-notice.php identifies West Bengal Medical Services Corporation Ltd., not Municipal Service Commission. Web evidence: turn464243view0, lines 0–3 and 15–22.
- F07 #57 annotated; 59 rows / 96 columns; 37 exact-cycle/notice-unbound remain. No umbrella cycle binding or employer merge.
- Report: [Session 414](session-reports/SESSION-2026-12-09-414-senior-B2G9-1-WBMSC-2026-advertisement-and-employer-boundary.md).

## Session 413 — WBHRB current-host and domain-boundary reverification

- Current WBHRB homepage: https://www.wbhealthprotal.org/ — self-identifies as the Board's "Only Official Website"; provides Online Application, interview call-letter and Notices sections; current notices include post-specific advertisements and HRB SEC / Department of H&FW follow-ups. Web evidence: turn134270view0, lines 2–16, 21–30 and 33–52.
- Department of Health & Family Welfare ApplicantLogin: https://hr.wbhealth.gov.in/ApplicantLogin/ — labels itself Department of H&FW, Government of West Bengal, and lists multiple district/programme application streams. The inspected page does not establish WBHRB ownership or any redirect/alias to hrb.wb.gov.in or wbhrb.in. Web evidence: turn134270view1, lines 4–15, 28–43 and 56–74.
- F07 #23/#24 annotated with bounded host/role findings; candidate alternate-domain ownership/history remains unresolved. 59 rows / 92 columns; 37 exact-cycle/notice-unbound remain. No canonical identities, aliases, cycle IDs or graph changes.
- Report: [Session 413](session-reports/SESSION-2026-12-09-413-senior-B2G9-1-WBHRB-current-host-and-domain-boundary-reverification.md).

## Session 408 — ICDS Supervisor and Miscellaneous Services cycles

- PSC detailed Advertisement 8/2019: https://psc.wb.gov.in/Download?param1=Ad_20190904171139_8-2019.pdf&param2=advertisement — direct recruitment to ICDS Supervisor (Female only) under WCD&SW Department; PSC selection stages; 2,954 vacancies.
- PSC scheme/announcement for ICDS 8/2019: https://psc.wb.gov.in/Download?param1=syl_20190905130058_2707006_2019.pdf&param2=advertisement — same 2019 examination and prelim/mains/viva structure.
- PSC detailed Miscellaneous Services Examination 2023 Advt. 11/2023: https://www.psc.wb.gov.in/Download?param1=An_20231009112256_DetailedAdvtMisc2023Updated.pdf&param2=advertisement — multi-department post list and three examination stages.
- PSC detailed Miscellaneous Services Examination 2024 Advt. 13/2024: https://psc.wb.gov.in/Download?param1=Cur_20260425130515_DetailedAdvt132024.pdf&param2=advertisement — distinct 2024 cycle, same broad multi-department family.
- PSC indicative 2024 notice: https://psc.wb.gov.in/Download?param1=An_20241223111338_Indicative_Misc.pdf&param2=advertisement.
- F07 #25/#32 annotated in Session 408; family-level cycle bindings remain unbound; no canonical graph mutation. Report: `session-reports/SESSION-2026-12-09-408-senior-B2G9-1-ICDS-and-Miscellaneous-cycle-reconciliation.md`.

## Session 407 — Fire Operator Advertisement 15/2018

- PSC detailed issuer-authored advertisement (legacy application host): https://pscwbapplication.in/pdf18/ADVT-FIRE-OPERATOR.pdf — Fire Operator in West Bengal Fire Services under Fire & Emergency Services Department; direct recruitment and PSC-run written/PMT/endurance/personality stages; 1,452 permanent posts.
- PSC 2021 recommendation list: https://www.psc.wb.gov.in/Download?param1=20210211182044_FireOperator_15-2018.pdf&param2=advertisement.
- PSC 2023 provisional merit list: https://www.psc.wb.gov.in/Download?param1=An_20230303182450_FIREUpload.pdf&param2=advertisement — expressly under same Advt. 15/2018 and in compliance with High Court order.
- PSC 2023 objection announcement: https://www.psc.wb.gov.in/Download?param1=An_20230406174019_Fireobjection.pdf&param2=advertisement.
- PSC recommendation index: https://psc.wb.gov.in/recommendation.jsp — later 2024 non-joining vacancy recommendations remain under 15/2018.
- PSC announcement index: https://www.psc.wb.gov.in/notification_announcement.jsp — entries for 167 and 9 non-joining vacancies under 15/2018.
- F07 #7 annotated; no canonical cycle IDs. Report: `session-reports/SESSION-2026-12-09-407-senior-B2G9-1-fire-operator-2018-cycle-and-lifecycle.md`.

## Session 406 — Forest Service and engineering identity distinctions

- PSC detailed Advertisement 14/2018 (legacy PSC application domain, issuer-authored): https://pscwbapplication.in/pdf18/ad-Recruit-WB-FOREST-SERVICE%26WB-SUB-ORDINATE-FOREST-SERVICE-EXAM18.pdf — combined WBFS/WBSFS 2018 examination; prelim/main/personality test; services remain distinct.
- PSC indicative Advertisement 14/2018: https://pscwbapplication.in/pdf18/WB-FOREST-SERVICE%26WB-SUB-ORDINATE-FOREST-SERVICE-EXAM18.pdf.
- PSC current recommendation index: https://psc.wb.gov.in/recommendation.jsp — 14/2018 recommendation for WBFS/WBSFS.
- PSC current-host personality-test schedule: https://psc.wb.gov.in/Download?param1=20191212101332_2728026.pdf&param2=advertisement.
- PSC detailed Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination 2022, Advt. 09/2022: https://psc.wb.gov.in/Download?param1=Cur_20221115120312_Advertisement_PDF_compressed.pdf&param2=advertisement — this is JE, not SAE; do not bind it to F07 #48.
- PSC indicative Advt. 09/2022: https://psc.wb.gov.in/Download?param1=An_20221105110212_indicative_9-22_compressed.pdf&param2=advertisement.
- PSC 18-04-2023 postponement: https://www.psc.wb.gov.in/Download?param1=An_20230419164906_ANJRENG.pdf&param2=advertisement; 13-06-2024 announcement: https://psc.wb.gov.in/Download?param1=An_20240613163038_ANJE.pdf&param2=advertisement.
- F07 #11/#48 annotated; both remain cycle-unbound. SAE first-party cycle notice, later Forest Service cycle coverage, detailed service rules and appointing-authority chain remain open.
- Report: `session-reports/SESSION-2026-12-09-406-senior-B2G9-1-forest-service-and-sae-identity-review.md`.

## Session 405 — Audit & Accounts recruitment / departmental examination distinction

- PSC detailed open recruitment Advertisement 13/2022: https://psc.wb.gov.in/Download?param1=Cur_20221203122429_Advt13-2022.pdf&param2=advertisement — PSC holds the 2022 exam; West Bengal Audit and Accounts Service cadre; Finance Department named; prelim/main/personality test.
- PSC scheme and syllabus 13/2022: https://psc.wb.gov.in/Download?param1=20221203125847_Scheme.pdf&param2=advertisement.
- PSC annual calendar: https://www.psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement — distinct 2023 recruitment cycle Advt. 18/2023; preliminary 29-06-2025, main 17–22 Aug 2025.
- PSC indicative Advertisement 10/2024 (07-12-2024): https://psc.wb.gov.in/Download?param1=An_20241207150313_IndicativeAdvertisementNo.10_2024.pdf&param2=advertisement.
- PSC departmental-exam index: https://psc.wb.gov.in/departmental_exam.jsp — LDE 10/2022 and LDE for 2024 service-year Advt. 01/2025 are separate promotion examinations for serving Government employees.
- Detailed LDE Advt. 01/2025: https://www.psc.wb.gov.in/Download?param1=Ad_20250224110457_Advertisement_2024.pdf&param2=advertisement.
- F07 edge #1 annotated; original detailed 18/2023 and 10/2024 open-recruitment advertisements, LDE 10/2022 detailed rules and post-specific appointing authority evidence remain open.
- Report: `session-reports/SESSION-2026-12-09-405-senior-B2G9-1-audit-accounts-recruitment-and-promotion-cycle-separation.md`.

---

## Session 391 — B2G-9.0 complete product-surface traceability inventory (2026-12-09)

- Complete route traceability (732 rows): `docs/b2g/B2G-9.0_COMPLETE_SITEMAP_ROUTE_TRACEABILITY_SESSION391_2026-12-09.csv` — 688 Jobs generated routes exact-set match; 44 app URLs exact-match allowlist.
- App source/test-owner matrix (38 rows): `docs/b2g/B2G-9.0_APP_ROUTE_SOURCE_AND_TEST_OWNER_MATRIX_SESSION391_2026-12-09.csv`.
- Life Engine separate non-sitemap route inventory (38 rows): `docs/b2g/B2G-9.0_LIFE_ENGINE_NON_SITEMAP_ROUTE_INVENTORY_SESSION391_2026-12-09.csv`.
- Shared component consumer/test-owner matrix (40 rows): `docs/b2g/B2G-9.0_SHARED_COMPONENT_CONSUMER_AND_TEST_OWNER_SESSION391_2026-12-09.csv`.
- Complete client state/persistence inventory (22 rows): `docs/b2g/B2G-9.0_COMPLETE_CLIENT_STATE_PERSISTENCE_INVENTORY_SESSION391_2026-12-09.csv`.
- Findings/orphan/follow-up register (16 rows): `docs/b2g/B2G-9.0_FINDINGS_ORPHANS_AND_FOLLOWUP_DISPOSITION_SESSION391_2026-12-09.csv`.
- Report: `session-reports/SESSION-2026-12-09-391-senior-B2G9-0-complete-product-surface-traceability-inventory.md`.
- Checks: 732 sitemap URLs / 0 duplicates; 688 Jobs URLs ↔ 688 committed generated Jobs targets exact-set match; 44 non-Jobs URLs ↔ 44 allowlist entries exact match; 662 search rows / 659 distinct URL strings / 0 missing targets. No 9.0 tests run; source/tree checks only.

---

## Session 390 — B2G-9.0 client state and persistence inventory (2026-12-09)

- 12-row inventory: `docs/b2g/B2G-9.0_CLIENT_STATE_AND_PERSISTENCE_INVENTORY_SESSION390_2026-12-09.csv`.
- Evidence includes `lib/student.ts`, `lib/learnProgress.ts`, `lib/lang.ts`, `components/TestPlayer.tsx`, `components/OnboardingWizard.tsx`, `components/PushSetup.tsx`, `components/LiveBoard.tsx`.
- Candidate TestPlayer “answers auto-save” copy/persistence mismatch referred to B2G-9.2; optional IP city/region lookup in onboarding flagged for privacy review. No code changes or runtime verification.
- Report: `session-reports/SESSION-2026-12-09-390-senior-B2G9-0-client-state-and-persistence-inventory.md`.

---

## Session 389 — B2G-9.0 search-index and sitemap target audit (2026-12-09)

- `public/jobs/search.json`: 662 rows; kinds authority 268 / exam 35 / post 348 / register 4 / notice 7; 659 distinct URL strings; all targets present in exact generated Git tree. Four register rows share `/jobs/registers/`; seven notice fragments map via M4 D6 to vacancy details.
- `public/sitemap.xml`: 732 URLs / 688 Jobs URLs; zero duplicates; all 688 Jobs target files present. 44 non-Jobs Next routes require separate build-output mapping.
- Full row-level evidence: `docs/b2g/B2G-9.0_SEARCH_INDEX_TARGET_AUDIT_SESSION389_2026-12-09.csv`.
- Report: `session-reports/SESSION-2026-12-09-389-senior-B2G9-0-search-index-and-sitemap-target-audit.md`.

---

## Session 388 — B2G-9.0 route and Jobs index inventory (2026-12-09)

- Exact Git tree: 37 app page entry files and one route handler; full list in `docs/b2g/B2G-9.0_PRODUCT_SURFACE_ROUTE_INVENTORY_SESSION388_2026-12-09.csv` (38 rows).
- Committed `public/sitemap.xml`: 732 URLs, 688 Jobs URLs. Committed `public/jobs/search.json`: 662 rows (268 authority, 35 exam, 348 post, 4 register, 7 notice); 659 unique URL strings; seven notice fragments; three repeated URL occurrences.
- `docs/m4/sitemap_audit/route_classification.json`: historical 133 pre-policy app entries / 44 include / 89 exclude; source-level only, rendered HTML unavailable due build memory limit. `route_decisions_m4.json` D6 maps notice fragments to vacancy routes.
- Report: `session-reports/SESSION-2026-12-09-388-senior-B2G9-0-route-and-generated-jobs-inventory-reconciliation.md`.

---

## Session 387 — B2G-9.0 product surface inventory kickoff (2026-12-09)

- Branch `senior/b2g90-product-surface-inventory-2026-12-09`; draft PR #27 stacked on PR #26.
- Read-only first-pass source inspection: `app/page.tsx`; `app/jobs/_gen/build.mjs`; `app/jobs/pages/jobs.js`; `app/jobs/pages/search.js`; detail helpers for authority/exam/state/vacancy-notice; M4 route/search reconciliation tests; exam/test/learning/practice/daily quiz/resources/syllabus routes; `components/PwaSetup.tsx` and worker boundary.
- Key evidence: Jobs generator recreates `public/jobs/**`; static output must not be hand-edited. Search index is lazy-loaded; generated detail pages use committed data. Notice fragments map to vacancy detail routes. Current service worker is network-only and does not provide offline content caching.
- Full route/sitemap/consumer matrix and saved-state storage ownership remain NOT COMPLETE. No runtime/browser proof or gate pass claimed.
- Report: `session-reports/SESSION-2026-12-09-387-senior-B2G9-0-product-surface-inventory-kickoff.md`.

---

## Session 386 — B2G-8.6 owner acceptance and B2G-9.0 authorization (2026-12-09)

- Owner decision: D-B2G-030 — B2G-8.6 SEALED WITH QUALIFICATIONS; B2G-9.0 START AUTHORIZED.
- Exact tested candidate: `7b0470bccd369ee39c94a87cedd1973391d5e787`; [Actions run 48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428) SUCCESS, all 14 steps and 62/62 explicit tests.
- Static artifact audit: 2,024 generated HTML, 67 JS chunks, 1 CSS, zero missing local JS/CSS references. Admin chunk warning: 1,911,989 raw / 773,993 gzip / 692,283 Brotli.
- Qualifications remain NOT RUN: no-JS, fresh CWV/HTTP/network, Android/browser install, rendered accessibility/zoom/keyboard/screen-reader/contrast, offline/API retry/storage/worker lifecycle/push/deep-link. Network-only worker; Cache Storage content reads/writes disabled.
- B2G-9.0 scope: Jobs surface/route inventory and traceability per `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`.
- Report: `session-reports/SESSION-2026-12-09-386-senior-B2G8-6-owner-qualified-seal-and-B2G9-0-kickoff.md`.

---

## Session 385 — B2G-8.6 exact-CI completion evidence (2026-12-09)

- Exact candidate `7b0470bccd369ee39c94a87cedd1973391d5e787`; [run 48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428) SUCCESS, all steps 1–14 pass.
- Explicit test suites: audit fixture 2/2, B2G-8.3 SW 6/6, B2G-8.4 network UX 28/28, AdminEditors 16/16, B2G-8.5 installability/accessibility source 10/10; 62/62 total.
- Static audit PASS: 2,024 HTML routes, 67 JS chunks, 1 CSS, 0 missing refs. HTML raw/gzip/Brotli5 63,122,800/14,094,242/12,415,470; JS 3,485,886/1,257,027/1,147,221; CSS 53,946/9,949/9,218.
- Warning: admin JS 1,911,989 raw / 773,993 gzip / 692,283 Brotli; admin.html referenced gzip sum 1,021,798. Existing bundle gate passes but emits WARN(admin).
- No-JS browser, fresh CWV/HTTP/network and B2G-8.5 manual device/browser/accessibility/storage/worker/push/deep-link evidence NOT RUN.
- Report: `session-reports/SESSION-2026-12-09-385-senior-B2G8-6-exact-ci-completion-qualified-handoff.md`.

---

## Session 384 addendum — exact audit evidence

- Run 48237067468: build, route/bank, bundle, fixture and audit PASS; 2,024 generated HTML files; 67 JS chunks; 1 CSS; 0 missing local JS/CSS refs. Aggregate raw/gzip/Brotli-5: HTML 63,122,800/14,093,953/12,414,415; JS 3,485,886/1,257,027/1,147,221; CSS 53,946/9,949/9,218 bytes.
- Largest admin chunk 1,911,989 raw / 773,993 gzip / 692,283 Brotli; admin.html 1,021,796 gzip referenced estimate.
- B2G-8.3 suite 5/6; stale offline copy assertion failed, not runtime worker. Updated test at commit `7b0470bccd369ee39c94a87cedd1973391d5e787`; inherited steps 12–14 skipped, awaiting rerun.

---

## Session 384 — audit correction and replacement CI (2026-12-09)

- Candidate `e6ff51bbeee51e9c06da8d260a5c58a5664c2e19`; [run 48237067468](https://github.com/eduapexia-hub/apexia/actions/runs/48237067468): setup, locked dependencies and TypeScript PASS; build IN_PROGRESS; later gates pending.
- Audit v2: per-file memoized asset compression/hash; inline JS not double-counted; Brotli quality 5/gzip level 9; full generated HTML path inventory.
- Fixture tests added for accounting and missing local JS/CSS references. Intermediate run 48236783051 passed the fixture step, but was cancelled during audit after quality optimization; no full audit or inherited regression pass.
- Prior run 48234137643 cancelled during audit; steps 1–8 PASS; later steps skipped.
- Report: `session-reports/SESSION-2026-12-09-384-senior-B2G8-6-audit-correction-and-exact-ci-replacement.md`.

---

## Session 383 — static audit accounting qualification

- Audit source finding: per-route combined totals double-count inline JS because it is already included in HTML and is added again to JS. Combined per-route figures are provisional pending a code correction and fixture regression after current run 48234137643 terminates. Global HTML and external JS/CSS inventory totals are not affected by this specific double count.

---

## Session 383 — B2G-8.6 route and policy review (2026-12-09)

- **Exact candidate/CI:** `517d005d00f5dacc8e47de481e8becddf1b9fe97`; [run 48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643) still IN_PROGRESS. Steps 1–8 PASS; static audit IN_PROGRESS; steps 10–13 PENDING. No terminal output or metrics.
- **Route denominator:** Session 344/355 source inventory 37/37; current `check:routes` checks 13 named export paths plus bank integrity. Full generated-export denominator remains OPEN.
- **Policy/source:** approved 8.1 contract defines network-required default, privacy exclusions, checkedAt vs publishedAt; current `sw.js` remains network-only, no Cache Storage content reads/writes. Offline asset-cache completeness N/A.
- **NOT RUN:** no-JS browser execution, fresh CWV/HTTP waterfall/live third-party requests, and carried 8.5 manual device/accessibility/network/storage/worker/push/deep-link checks.
- **Report:** `session-reports/SESSION-2026-12-09-383-senior-B2G8-6-route-freshness-offline-boundary-review.md`.

---

## Session 382 — B2G-8.6 exact-run evidence update (2026-12-09)

- **PRs:** #26 OPEN/DRAFT/UNMERGED; #25 OPEN/DRAFT/UNMERGED. B2G-8.6 branch `senior/b2g86-performance-regression-2026-12-09`; tested candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`.
- **Actions:** [Run 48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643), exact candidate; steps 1–8 PASS; step 9 static artifact audit IN_PROGRESS; steps 10–13 inherited regressions PENDING. No terminal result/metrics.
- **Independent diff:** 10 commits from candidate to PR head are documentation-only; no application/test/package/workflow source changed after candidate.
- **Source:** current `public/sw.js` remains network-only; no fetch handler or Cache Storage content reads/writes; activation deletes only the exact legacy namespace. No cache resource allowlist or offline content cache admitted.
- **Limitations:** static audit covers HTML/JS/CSS sizes and local JS/CSS references, not HTTP transfer/browser metrics/images/fonts/device memory. Both performance baselines dated 2026-11-20; no fresh Core Web Vitals or network waterfall.
- **Report:** `session-reports/SESSION-2026-12-09-382-senior-B2G8-6-exact-run-follow-up-and-source-boundary-review.md`.

---

## Session 381 — B2G-8.6 initial exact-build evidence (2026-12-09)

- **Base:** 8.5 branch head `badd9691833b36ccfe4c27ba1604201e906150b7`; isolated branch `senior/b2g86-performance-regression-2026-12-09`; draft PR #26.
- **Candidate:** `517d005d00f5dacc8e47de481e8becddf1b9fe97`.
- **Actions:** [Run 48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643), exact candidate; at checkpoint locked install PASS and TypeScript running; final result pending.
- **New checks:** `scripts/b2g86-static-artifact-audit.mjs` / `npm run audit:b2g86-static`; `.github/workflows/b2g86-performance.yml`; fail-closed legacy-cache deletion rejection test in `tests/b2g83/service-worker-safety.test.mjs`.
- **Current worker:** `public/sw.js` blob `f3884875244cd4ba56a4869c7f59fe63d2e0bab3`, no fetch handler or Cache Storage content reads/writes; exact legacy namespace cleanup only. Manifest blob `9a63db483080c9d694cb0fab09864cd8628d803f`.
- **Perf evidence limitation:** `docs/PERF_BASELINE.json` measured 2026-11-20; `docs/m2b/PERF_M2B_LOCAL.json` measured 2026-11-20. Existing assert-perf consumes committed metrics and supplies empty third-party route lists; it is not a fresh browser/network capture.
- **Historical resource inventory:** Session 348 records 762 public files / 22,218,709 Git blob bytes; these are not HTTP transfer or device-budget measurements. No cache paths admitted.

---

## Session 380 — B2G-8.5 qualified seal evidence (2026-12-09)

- **Exact source/test candidate:** `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`.
- **GitHub Actions:** [Run 48232456888](https://github.com/eduapexia-hub/apexia/actions/runs/48232456888) — terminal SUCCESS; 10/10 B2G-8.5 source tests, inherited network UX/AdminEditors suites, TypeScript, production build and repository assertions PASS.
- **Branch preview:** Cloudflare PR comment reports successful preview for commit `6ea9fb089cd348f18bc32de6e4a4fc8709b4030b`; preview-only, not production or device/browser validation.
- **Source-to-preview comparison:** `fc3ebf9` to `6ea9fb0`, 20 commits ahead; changed-file list contains only project-control/report documentation. No application/test/workflow delta after exact tested source/test SHA.
- **Residual evidence gaps:** physical Android/browser installability/standalone launch; rendered layout/reflow/zoom/safe-area; keyboard/focus and screen readers; computed contrast; offline/API retry; storage; service-worker lifecycle; push/deep links; no-JS routes — all NOT RUN.
- **Disposition:** D-B2G-029 owner-approved qualified seal; Session 380 report. PR #25 remains open/draft/unmerged.

---

## Session 372 final exact-head evidence

- [Actions run 48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333) SUCCESS at exact tested SHA `7a57d672c09c653b485a71c394f6ea0590855c56`.
- B2G-8.5 7/7; inherited B2G-8.4 network UX 28/28; AdminEditors 16/16; TypeScript PASS.
- Production build PASS; Next.js compile PASS; static pages 1,300/1,300; R18, gallery, editable reasoning 88/88 and snapshot manifest 10/10 PASS.
- Snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. Current PR #25 head `1309fcff49bcd72f46238f25a7e59995488a464d` differs by 11 docs-only commits; compare confirmed no application/test/workflow files changed.
- Manual/device/browser/installability/accessibility/network/storage/push/no-JS checks remain NOT RUN. See Session 372 report.

## Session 372 — B2G-8.5 exact-head evidence (2026-12-09)

- Exact candidate `7a57d672c09c653b485a71c394f6ea0590855c56`; branch `senior/b2g85-device-accessibility-validation-2026-12-09`; PR #25 OPEN/DRAFT/UNMERGED.
- Workflow `.github/workflows/b2g85-installability.yml` active; run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333).
- Exact-run steps PASS at checkpoint: locked npm ci; seven B2G-8.5 source assertions; inherited B2G-8.4 network UX and AdminEditors suites; TypeScript. Production build/repository assertions still IN PROGRESS; final conclusion pending.
- Install button foreground `#654000`; calculated contrast ≈5.12:1 on `#FFB300`; old `#6D4C00` was ≈4.36:1. Browser-rendered contrast NOT RUN.
- Source blob `components/PwaSetup.tsx`: `4320ba5631537996a847f00533da8191e28a1eba`; test blob `tests/b2g85/installability-accessibility-source.test.mjs`: `0c546baabefb4909efad61824dba730dbdcf7460`.
- Full manual/device/browser/installability/accessibility/network/storage/push/no-JS matrix remains NOT RUN. See Session 372 report.
 
## Session 361 — B2G-8.4 exact-head evidence

- Exact HEAD `649f168ae98c02821116170ffd955817afe3c5e2`; branch `senior/b2g84-network-status-live-region-2026-12-08`; PR #23 OPEN/DRAFT/UNMERGED.
- Push Actions run [48125440377](https://github.com/eduapexia-hub/apexia/actions/runs/48125440377) and PR run [48125455507](https://github.com/eduapexia-hub/apexia/actions/runs/48125455507): focused-and-build jobs SUCCESS at exact SHA.
- 28/28 `test:b2g84-network-ux`; TypeScript no-emit PASS; production build PASS; 1,300/1,300 static pages; NUMBERS, performance, learning-topic, R18, gallery, editable-reasoning and snapshot-manifest assertions PASS.
- 10 committed snapshot artifacts match Git blob hashes; atomicity remains `NOT_PROVEN_NON_ATOMIC`.
- `npm ci`: 8 vulnerabilities (1 moderate, 7 high); not remediated.
- See Session 361 report for implementation detail and unclosed manual/runtime gates.

## Session 360 — B2G-8.4 exact-head implementation and validation

- Exact tested source HEAD: `fbf0e5cd33e1db0a7a61884c2f98c155db44e9aa`; branch `senior/b2g84-network-status-live-region-2026-12-08`; PR #23 OPEN/DRAFT/UNMERGED.
- GitHub Actions run [48118871169](https://github.com/eduapexia-hub/apexia/actions/runs/48118871169), run 56, event push, head SHA matched exactly: 17/17 `test:b2g84-network-ux`; TypeScript no-emit PASS; `npm run build` PASS; 1,300/1,300 static pages generated; repository assertions PASS.
- Key commits: `d80ef64dc0980259f7e87988a34b905fa93bcf31` (escaped apostrophe assertion); `ddfb030ec12d261b4ae2d55e0f7a4c717a9751ea` (DbExamExtras null guard); `0c3b04813c4db32a0bb3daabf3b1a1376a8056ab` (daily date pin + onboarding sync outcome); `fbf0e5cd33e1db0a7a61884c2f98c155db44e9aa` (date/onboarding assertions and exact-head test run).
- Snapshot manifest: 10 exact Git blob hashes PASS; snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`.
- Dependency install reports 8 vulnerabilities (1 moderate, 7 high); not remediated in this task.
- No browser/Android/a11y/offline/reconnect/performance runtime validation. See Session 360 report.

## Session 348 — B2G-8.3 resource inventory and trust assessment

- Exact head `9595bdc445f60925d534dccf501c02a3e966cb0a`; tree `truncated=false`; 762 public blobs / 22,218,709 Git bytes. `public/jobs/` 739 / 3,816,241; `public/data/` 14 / 17,803,753; blueprint 17,365,709 bytes excluded. Git bytes are not transfer/device measurements.
- Exact source blobs: worker `f3884875244cd4ba56a4869c7f59fe63d2e0bab3`; manifest `9a63db483080c9d694cb0fab09864cd8628d803f`; PWA setup `e04fa127e780cb94740d0310e5c07cb5284d2ecd`; package `46d733feb88e5d53158d88c97611aca9ea877d91`.
- PR #20 0 reviews / 0 inline comments; exact-head Cloudflare check IN_PROGRESS at query time.
- Assessment `docs/b2g/B2G-8.3_RESOURCE_INVENTORY_AND_TRUST_ROOT_ASSESSMENT_SESSION348_2026-12-08.md`; report Session 348.

## Session 347 — B2G-8.3 fail-closed cache-safety implementation

- Governing design: `docs/b2g/B2G-8.2_CACHE_INTEGRITY_PRIVACY_SECURITY_AND_UPDATE_DESIGN_2026-12-08.md`.
- Implementation record: `docs/b2g/B2G-8.3_FAIL_CLOSED_SERVICE_WORKER_CACHE_SAFETY_IMPLEMENTATION_2026-12-08.md`.
- Session report: `session-reports/SESSION-2026-12-08-347-senior-B2G8-3-fail-closed-cache-safety-implementation.md`.
- Predecessor source blobs: worker `3cb1ad81d0d096dae32c0517cd534795de415e02`; PWA setup `d1407166aa4feeddf8cc57a06402a350d3714dcb`; manifest `9a63db483080c9d694cb0fab09864cd8628d803f`; push setup `dac74674d8a0d0910fe33e5bc0f873223297124e`; layout `77a6e23d120d02ec8321f5b8c2543401775948d6`; blueprint JSON `174ad6bc7339ab73001d64a56fab9315f1d2d39b`.
- Implementation blobs: worker `f3884875244cd4ba56a4869c7f59fe63d2e0bab3`; PWA setup `e04fa127e780cb94740d0310e5c07cb5284d2ecd`; package `46d733feb88e5d53158d88c97611aca9ea877d91`; test `e8f3b4f8d85dc097f6de023af3779dcf3768aed6`.
- Test command `node --test tests/b2g83/service-worker-safety.test.mjs`: 5/5 PASS in isolated Node VM workspace; mocks only, not browser/Android runtime.
- No full build, Actions, browser/device/offline, DB/Supabase, deployment, secrets or billing action.

## Session 340 — final independent-review handoff

- Review packet: `docs/b2g/B2G-7.3_FINAL_INDEPENDENT_HUMAN_REVIEW_REQUEST_SESSION339_2026-12-08.md`.
- Handoff report: `session-reports/SESSION-2026-12-08-340-senior-B2G7-3-final-human-review-handoff.md`.
- Exact tested SHA `5ce88423cd35964f0c323ad9073dbddec7c410d2`; Actions run `48022165810`; 74/74 tests, 5/5 CSV parity, 97/97 per-case, 12/12 global, H0–H6 PASS with scope qualification.
- PR #18 independent review endpoints currently return zero submitted reviews and zero threads; review remains outstanding.

## Session 339 — B2G-7.3 H0–H6 and H4 legacy parity evidence (2026-12-08)

- Preflight: `tests/b2g73/pinned-preflight.test.mjs`; Node v22.23.5 and pinned fixture/oracle blob SHA-1 PASS.
- Legacy compatibility: `tests/b2g73/legacy-compatibility.test.mjs`; six legacy JSON input blobs and five CSV output blobs pinned; 35 exam families, 268 authorities, 348 posts; exact adapter pass-through.
- Static CSV: workflow runs `node app/jobs/_gen/static-csv.mjs --check`; authorities/exams/posts/notices/registers 5/5 byte-identical; `git diff --exit-code -- public/data/jobs` PASS.
- Rollback: `tests/b2g73/disposable-harness.mjs`, `tests/b2g73/harness-safety.test.mjs`; pre/post-commit injected failure and rollback PASS.
- Disposable root/network isolation: temp root, symlink/traversal rejection, SHA-256 attestation, sentinel cleanup; Docker `--network=none`, read-only root/workspace, tmpfs /tmp; namespace check only loopback and zero routes.
- Exact tested SHA `5ce88423cd35964f0c323ad9073dbddec7c410d2`; Actions run `48022165810`, 74/74 tests, final SUCCESS.
- Session report: `session-reports/SESSION-2026-12-08-339-senior-B2G7-3-h0-h6-and-legacy-parity.md`.
- Remaining: independent human review of exact final HEAD and owner acceptance; no seal.

## Session 338 — B2G-7.3 12 global invariant execution (2026-12-08)

- Global invariant suite: `tests/b2g73/global-invariants.test.mjs`; all 12 canonical oracle `globalAssertions` execute and pass.
- Test-only adapter: `tests/b2g73/evaluate-b2g73-fixture.mjs`; typed-reference validation diagnostics and stricter evidence-backed denominator.
- Coverage matrix: `docs/b2g/B2G-7.3_EXECUTABLE_ORACLE_COVERAGE_MATRIX_SESSION329_2026-12-08.json`; 97/97 per-case and 12/12 global assertions recorded PASS with exact test refs/evidence.
- GitHub Actions run `48020178519`, exact SHA `c9d7b004427a924a86e64daedf4ace819e6225fb`, final job SUCCESS; TAP 61/61.
- Session 326 is canonical source for 12 global assertion definitions; Session 337 initial lookup discrepancy was corrected in its report.
- Session report: `session-reports/SESSION-2026-12-08-338-senior-B2G7-3-global-invariants-execution.md`.
- Limit: H4–H6, H0/H1 full hash/attestation qualification, independent human review and owner acceptance remain open.

## Session 337 — B2G-7.3 A25–A30 semantic oracle completion (2026-12-08)

- Semantic predicate suite: `tests/b2g73/semantic-oracle-a25-a30.test.mjs`; 21/21 A25–A30 assertion IDs execute and pass.
- Test-only adapter: `tests/b2g73/evaluate-b2g73-fixture.mjs`; route, scope, custody-only unlocated claims, original-script/editorial translation separation and no-collapse identity semantics.
- Coverage matrix: `docs/b2g/B2G-7.3_EXECUTABLE_ORACLE_COVERAGE_MATRIX_SESSION329_2026-12-08.json`; all 97/97 per-case requirements A01–A30 recorded as implemented/executed PASS.
- GitHub Actions run `48019192596`, exact SHA `8c945f41022da0ad22ea70cdf356841a14386651`, final job SUCCESS.
- Global invariant discrepancy: matrix globalInvariants array empty; governing contract §8 contains ten validation targets; source for earlier claimed twelve not located. Gate remains unresolved.
- Session report: `session-reports/SESSION-2026-12-08-337-senior-B2G7-3-semantic-oracle-a25-a30.md`.
- Limit: H3–H6, independent human review, owner acceptance and B2G-7.3 seal remain open.

## Session 336 — B2G-7.3 A18–A24 semantic oracle execution (2026-12-08)

- Semantic predicate suite: `tests/b2g73/semantic-oracle-a18-a24.test.mjs`; 21/21 A18–A24 assertion IDs execute and pass.
- Test-only adapter: `tests/b2g73/evaluate-b2g73-fixture.mjs`; source coverage summary, study requirement non-official claim flags, editorial mapping and role capacity projection.
- Coverage matrix: `docs/b2g/B2G-7.3_EXECUTABLE_ORACLE_COVERAGE_MATRIX_SESSION329_2026-12-08.json`; 76/97 per-case requirements (A01–A24) recorded as implemented/executed PASS; 21 remain incomplete.
- GitHub Actions run `48018764642`, exact SHA `d5e6212d83d7ff3bc28635f4c03469924ff07d06`, final job SUCCESS.
- Session report: `session-reports/SESSION-2026-12-08-336-senior-B2G7-3-semantic-oracle-a18-a24.md`.
- Limit: no claim for 12 global invariants, H3–H6, independent human review or B2G-7.3 acceptance.

## Session 335 — B2G-7.3 A09–A17 semantic oracle execution (2026-12-08)

- Semantic predicate suite: `tests/b2g73/semantic-oracle-a09-a17.test.mjs`; 31/31 A09–A17 assertion IDs execute and pass.
- Test-only adapter: `tests/b2g73/evaluate-b2g73-fixture.mjs`; namespace projections, explicit lifecycle/legacy preservation, unresolved official-item source and scheme conflict diagnostics.
- Coverage matrix: `docs/b2g/B2G-7.3_EXECUTABLE_ORACLE_COVERAGE_MATRIX_SESSION329_2026-12-08.json`; 55/97 per-case requirements (A01–A17) recorded as implemented/executed PASS; 42 remain incomplete.
- GitHub Actions run `48018308706`, exact SHA `a7e7656ba9387c14a1fb0e2a630b534f6268c1ae`, final job SUCCESS.
- Session report: `session-reports/SESSION-2026-12-08-335-senior-B2G7-3-semantic-oracle-a09-a17.md`.
- Limit: no claim for 12 global invariants, H3–H6, independent human review or B2G-7.3 acceptance.

## Session 334 — B2G-7.3 A01–A08 semantic oracle execution (2026-12-08)

- Semantic predicate suite: `tests/b2g73/semantic-oracle-a01-a08.test.mjs`; 24/24 A01–A08 assertion IDs execute and pass.
- Test-only adapter: `tests/b2g73/evaluate-b2g73-fixture.mjs`; explicit route/post/authority output preservation and A07 unresolved-route diagnostic.
- Workflow: `.github/workflows/b2g73-synthetic-tests.yml`; now runs all `tests/b2g73/*.test.mjs`.
- Coverage matrix: `docs/b2g/B2G-7.3_EXECUTABLE_ORACLE_COVERAGE_MATRIX_SESSION329_2026-12-08.json`; 24/97 per-case requirements recorded as implemented/executed PASS; 73 remain incomplete.
- GitHub Actions run `48015140692`, exact SHA `433c1209d2455e51afc8fe4bca813fdd95866161`, final job SUCCESS.
- Session report: `session-reports/SESSION-2026-12-08-334-senior-B2G7-3-semantic-oracle-a01-a08.md`.
- Limit: no claim for 12 global invariants, H3–H6, independent human review or B2G-7.3 acceptance.

## Session 333 — B2G-7.3 oracle/fixture reconciliation and CI (2026-12-08)

- Expected-output oracle: `docs/b2g/B2G-7.3_MACHINE_READABLE_EXPECTED_OUTPUT_ORACLE_SESSION325_2026-12-08.json`; A05-E01 and A24-E01 wording clarified; original 97 assertion IDs retained.
- Coverage matrix: `docs/b2g/B2G-7.3_EXECUTABLE_ORACLE_COVERAGE_MATRIX_SESSION329_2026-12-08.json`; matching descriptions synchronized; semantic execution status not upgraded.
- Test suite: `tests/b2g73/evaluate-b2g73-fixture.test.mjs`; two new A05/A24 fixture/oracle guards.
- GitHub Actions: run `48014535889`, exact SHA `5335adb169270a68671b4bd24c311e413955c584`, final job SUCCESS; 14 authored test cases.
- Session report: `session-reports/SESSION-2026-12-08-333-senior-B2G7-3-oracle-fixture-reconciliation.md`.
- Qualification: this evidence establishes fixture/oracle count consistency and isolated harness success only, not the 97 semantic predicates, 12 global invariants, H3–H6 or milestone acceptance.

## Session 316 — B2G-7.3 fixture structure evidence (2026-12-07)

- Artifact: `docs/b2g/B2G-7.3_ADVERSARIAL_FIXTURES_SESSION314_2026-12-07.json` at PR #18 validation head `23db2f2b839de08eb4fa474f5b0b1a310063264d`; blob SHA `b70add6f14976e66707c86d77db13a26b46dae44`.
- Validation: 10 structural assertions PASS (schema/status, exactly 30 sequential unique A01–A30 IDs, synthetic flags, required fields, invariant arrays and prohibited-inference list). Connector-side JS parse/assertion; not a local CLI run.
- Limitation: semantic cases, candidate validator and adapter remain NOT EXECUTED.
- Report: `session-reports/SESSION-2026-12-07-316-senior-B2G7-3-fixture-structure-and-relay-recovery.md`.


## Session 295 — B2G-7.1 residual and acceptance package (2026-12-07)

- [Consolidated residual and acceptance review](../b2g/B2G-7.1_RESIDUAL_AND_ACCEPTANCE_REVIEW_2026-12-07.md): 88-row source/custody package, 146-link lineage, 69 candidate IDs, 35 family outcomes, explicit seven no-overlay residuals, custody qualifications and retained PDF hash verification.
- [Session 295 report](session-reports/SESSION-2026-12-07-295-senior-B2G7-1-residual-and-acceptance-assessment.md): recommends technical package complete with qualifications; independent review/owner acceptance pending; NOT SEALED.

## Session 293 — B2G-7.1 provenance, lineage and retained-byte verification (2026-12-07)

- [Session 293 report](session-reports/SESSION-2026-12-07-293-senior-B2G7-1-provenance-lineage-and-retained-hash-review.md): zero role/provenance/custody mapping mismatches; all 69 candidates and 35 family slugs mapped; both retained PDFs independently re-hashed and matched manifest.
- [Candidate/overlay/family lineage crosswalk](../b2g/B2G-7.1_CANDIDATE_OVERLAY_AND_FAMILY_LINEAGE_RECONCILIATION_2026-12-07.csv): 146 links; exact overlay row/adjudication and family review references; seven no-overlay candidate IDs explicitly left unadjudicated.
- [Normalized source register](../b2g/B2G-7.1_NORMALIZED_SOURCE_REGISTER_2026-12-07.csv): 88 unique records; two retained-asset hashes verified in Session 293.
- [Custody manifest](../b2g/B2G-7.1_SOURCE_CUSTODY_MANIFEST_2026-12-07.csv): 88 unique records; two retained-asset hash statuses updated to independently verified.

## Session 292 — B2G-7.1 duplicate source-ID reconciliation (2026-12-07)

- [Session 292 report](session-reports/SESSION-2026-12-07-292-senior-B2G7-1-duplicate-source-id-reconciliation.md): three duplicate original source IDs identified; both source observations retained; unique derived occurrence keys and matching custody keys published and fetch-back verified.
- Corrected 88-row normalized register: `docs/b2g/B2G-7.1_NORMALIZED_SOURCE_REGISTER_2026-12-07.csv` (25 columns; 88 unique IDs; blob SHA `0cf30ca03cd37dfb1b2247af6bfd87cab78ddb6e`).
- Corrected 88-row custody manifest: `docs/b2g/B2G-7.1_SOURCE_CUSTODY_MANIFEST_2026-12-07.csv` (17 columns; 88 unique IDs; exact key parity; blob SHA `4ec83db556a21a860a6b0f506b40a10f64628d4d`).
- Original ledger remains unchanged; no source bytes/hash independently verified in this session.

## Senior Session 291 — B2G-7.1 normalized source register and custody manifest (2026-12-07)

- `docs/b2g/B2G-7.1_NORMALIZED_SOURCE_REGISTER_2026-12-07.csv` — 88 normalized source observations/assets: 51 nonblank rows from the existing evidence ledger (50 valid + one derived-view structural repair), 35 family-index observations and two retained repository issuer-document assets. Candidate IDs map to the existing 35 family slugs. No source content was externally fetched.
- `docs/b2g/B2G-7.1_SOURCE_CUSTODY_MANIFEST_2026-12-07.csv` — corresponding 88 custody records; differentiates custody attempts, index-only observations, third-party discovery, no-byte states and repository-retained files. Existing PDF hashes are copied from the tracked checksum manifest and explicitly marked not re-hashed in Session 291.
- Structural finding: original `B2G-7.0_SESSION277_PRIMARY_SOURCE_EVIDENCE_LEDGER_2026-12-06.csv` has 51 nonblank rows, 50 matching its 14-column header, one malformed P&RD Gazette row due to an unquoted comma in the title, plus six blank lines. The 35-row official-index matrix is structurally valid (12 columns throughout). Original sources remain unchanged.
- Report: `docs/project-control/session-reports/SESSION-2026-12-07-291-senior-B2G7-1-source-register-normalization-pass1.md`.

## Session 290 — B2G-7.0 qualified closure and 7.1 start (2026-12-07)

- Decision: `docs/project-control/DECISIONS.md` — D-B2G-022, owner-directed qualified close of B2G-7.0 and start of B2G-7.1 source-register/custody work.
- Report: `docs/project-control/session-reports/SESSION-2026-12-07-290-senior-B2G7-0-qualified-close-and-7-1-start.md`.
- Existing evidence baseline: `docs/b2g/B2G-7.0_35_FAMILY_OFFICIAL_INDEX_COMPLETENESS_REVIEW_2026-12-07.csv` (35 rows; 21 match, 9 partial, 5 blocked); 69-row B4C candidate inventory; append-only source adjudication overlay; existing syllabus evidence inventory.
- Qualification: no recruitment-cycle or stage/paper/subject/topic denominator frozen; B4/R4 PARTIAL; B5/R5 OPEN; source custody incomplete; independent review outstanding.

## Senior Session 289 — 35-family official-index review matrix (2026-12-07)

- Matrix: `docs/b2g/B2G-7.0_35_FAMILY_OFFICIAL_INDEX_COMPLETENESS_REVIEW_2026-12-07.csv` — exactly 35 rows, one for each existing family slug, with issuer/index URL, access status, visible official index findings, family leads/gaps and denominator caution.
- Summary: 21 REVIEWED_MATCHES_FOUND; 9 REVIEWED_PARTIAL; 5 BLOCKED_ISSUER_INDEX (WBMSC municipal-mazdoor, municipal-fso, municipal-ja, wbmsc-services, municipal-sae).
- Official indexes inspected include WBPSC notifications, WBPRB current/archive recruitment, WBSSC current portal, WBBPE notices, WBCSC index, P&RD notifications, Co-operation Department acts/rules/orders, WBHRB notices, WBSEDCL careers, WBSETCL career search/index, High Court and district-court recruitment/documents indexes.
- Notable family-level leads: TET-2023; SET 25th/26th/28th; WBPSC Miscellaneous 2023, Audit & Accounts 2025 and Judicial Service 2025 indicative; separate HRB GDMO/Homoeopathic MO/Pharmacist/Medical Technologist routes; City Civil Court 01-2025 and additional district judgeship entries.
- No individual source documents downloaded in this index-only pass; no original bytes/hash claimed. Leads not yet candidate-adjudicated or added to the 69-row B4C inventory/crosswalk.
- Full report: `docs/project-control/session-reports/SESSION-2026-12-07-289-senior-B2G7-0-35-family-official-index-review.md`.

## Senior Session 288 — KPS, co-operative route and P&RD portal lineage (2026-12-07)

- B4C-065: bounded exact searches scoped to official WBPSC and Agriculture Department domains did not return an issuer-hosted Krishi Prayukti Sahayak recruitment advertisement/scheme/syllabus. This is not proof that no such recruitment exists; candidate remains UNVERIFIED.
- B4C-068: official West Bengal Co-operative Societies Rules, 2011, Rules 105/105A/106 and Appendix: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf. Rules prescribe society-specific vacancy notification/selection committees and permit varying tests/interviews; not a universal examination or exact employer/post cycle. Candidate remains UNVERIFIED.
- B4C-033/069: legacy official P&RD portal https://wbprd.wb.gov.in/ identifies itself as the official Department site and links to its new official website https://prd.wb.gov.in/. Evidence ledger S288-PNRD-PORTAL-001. This establishes portal lineage only; no target Secretary GP 2024–25 bulletin found and no issuer control established for `pnrdblob.blob.core.windows.net`.
- Full report: `docs/project-control/session-reports/SESSION-2026-12-07-288-senior-B2G7-0-KPS-cooperative-PNRD-portal.md`.

## Senior Session 287 — WBSSC downstream primary evidence and P&RD index check (2026-12-07)

- B4C-057: Commission-hosted “List of Tainted Candidates in c/w 3rd RLST NT (Non Teaching Staff), 2016 Exam”, dated 28.01.2026, 114 pages. It identifies the 2016 examination and post labels including Clerk, Group-D Peon and Group-D Lab Attendant: https://old.westbengalssc.com/sscorg/wbssc/download/notice/TOAL_TAINTED_LIST_NT_REMARKS_28_January_2026.pdf. Downstream candidate-status evidence only; original Advertisement 01/NT/2016, Notification Memo 666/6855/CSSC/ESTT/2016, scheme and syllabus remain unresolved. Evidence ledger S287-WBSSC-057-DOWNSTREAM-001; append-only overlay B4C-057; candidate remains REVIEW_REQUIRED; no raw bytes/hash claimed.
- B4C-028: Commission-hosted Memo 1956/L-11110/CSSC/ESTT/2026 dated 30.10.2026 cites originating Special Educator 1st SLST 2025 Notification Memo 1702/7002/CSSC/ESTT/2025 dated 09.09.2025 and applicable Rule 156-SE(S)/4A-40/2022 dated 21.01.2025: https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_Special_Education_Teacher_2_November_2026.pdf. Original notice and scheme remain open.
- B4C-029: Commission-hosted Clerk Memo 2037/7052/CSSC/ESTT/2026 and Group-D Memo 2036/7053/CSSC/ESTT/2026, both dated 05.11.2026, cite originating 1st SLST(NTS) 2025 Notification 1803/7014/CSSC/ESTT/2025 dated 09.10.2025: https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_PriliminaryInterviewList_CLERK_1stSLSTNTS2025_05_Nov_2026merged.pdf ; https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_PriliminaryInterviewList_GroupD_1stSLSTNTS2025_05_Nov_2026merged.pdf. Original notification and post-specific schemes remain open.
- P&RD: official notification index page 226 https://prd.wb.gov.in/notifications?page=226 includes a 31.01.2012 contractual retired-employee GP Secretary/Nirman Sahayak entry, not the target 2024–25 recruitment bulletin. Exact official-site search did not locate the target; Azure Blob issuer control remains unverified and was not opened.
- Full report: `docs/project-control/session-reports/SESSION-2026-12-07-287-senior-B2G7-0-WBSSC-PNRD-source-followup.md`.

## Senior Session 286 — WBMSC source-retrieval limitation (2026-12-07)

- Bounded exact candidate scope: B4C-036–048 only, under Session 276 approval.
- `https://www.mscwb.org/`, `https://mscwb.org/` and the frozen B4C-040 official download locator were inaccessible to the available reader. Exact-identifier searches scoped to `mscwb.org` and `mscwbonline.applythrunet.co.in/ApplicationDoc` returned no matching issuer-hosted originals.
- Third-party mirrors surfaced by discovery searches remain non-primary; no new evidence ledger row or candidate adjudication was added because no new primary evidence was obtained and duplicate secondary discovery would not improve provenance.
- No raw source bytes, SHA-256, MIME, byte size or page count claimed. No candidate status, denominator or canonical application data changed.
- Full report: `docs/project-control/session-reports/SESSION-2026-12-07-286-senior-B2G7-0-WBMSC-primary-source-recovery-attempt.md`.

## Senior Session 285 — WBHRB primary portal and GNM downstream verification (2026-12-07)

- Official issuer portal: https://www.hrb.wb.gov.in/ — identifies the West Bengal Health Recruitment Board and states “Only Official Website”. Do not confuse with `wbhrb.in` (redirects to a general information site) or rely on `wbhealthprotal.org` as issuer-hosted evidence without independent authentication.
- B4C-062: official Memo 278/HFW-53024/8/2025-SECY(HRB)(HFW)-Dept. of H&FW-Part (2), 16.02.2026, confirms Advertisement R/Staff Nurses, Gr. II/GNM/7/2025 dated 07.08.2025, CBT on 31.12.2025 and 01.01.2026, and scorecard fields: https://www.hrb.wb.gov.in/uploads/notices/notice_6992bf38772f5.pdf. Downstream evidence only; original ad/full scheme/syllabus remain open. B4C-062 stays REVIEW_REQUIRED.
- B4C-064: official HRB portal index shows multiple post-specific medical/health routes; does not resolve all family leads. Remains unresolved.
- B4C-063: Pharmacist Grade III 10/2023 original and scheme not recovered from verified issuer portal. Session 279's `wbhealthprotal.org` archive attribution is corrected as unsubstantiated; see append-only S285-WBHRB-003 and overlay correction. B4C-063 remains REVIEW_REQUIRED.
- Evidence ledger: S285-WBHRB-001/002/003. Candidate overlay: B4C-062 downstream corroboration and B4C-063 issuer-domain attribution correction. No raw bytes/hash/custody manifest claimed.
- Full report: `docs/project-control/session-reports/SESSION-2026-12-07-285-senior-B2G7-0-WBHRB-primary-portal-and-GNM-downstream-verification.md`.

## Senior Session 283 — WBSSC Special Educator downstream evidence (2026-12-07)

- Official WBSSC Memo 1956/L-11110/CSSC/ESTT/2026 dated 30.10.2026, page 1, cites originating 1st SLST(SPL EDU) 2025 Notification Memo 1702/7002/CSSC/ESTT/2025 dated 09.09.2025 and applicable Rule 156-SE(S)/4A-40/2022 dated 21.01.2025: https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_Special_Education_Teacher_2_November_2026.pdf
- Official WBSSC candidate portal lists Special Educator and NTS as distinct tracks: https://www.westbengalssc.com/otrgrpcd/recruitment/
- Official WBPSC MVI Technical Indicative Advertisement 18/2024, dated 31.12.2024, confirms post/department identity and explicitly defers detailed information: https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement
- Official Co-operative Societies Rules 2011, Rule 105 (PDF p.40), supports society-specific recruitment and selection processes: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf
- Evidence ledger appended S283-WBSSC-SPL-EDU-DOWNSTREAM-001; overlay appended B4C-028. No raw bytes/hash claimed; original notice/scheme remain open.

## Senior Session 280 — B2G-7.0 WBSSC official cross-reference (2026-12-07)

- SESSION-2026-12-07-280-senior-B2G7-0-WBSSC-NTS-official-cross-reference.md — Commission-hosted WBSSC NTS Clerk preliminary interview notice, Memo 2037/7052/CSSC/ESTT/2026 dated 05.11.2026, explicitly cites originating Notification 1803/7014/CSSC/ESTT/2025 dated 09.10.2025: https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_PriliminaryInterviewList_CLERK_1stSLSTNTS2025_05_Nov_2026merged.pdf
- Commission-hosted WBSSC NTS Group-D preliminary interview notice, Memo 2036/7053/CSSC/ESTT/2026 dated 05.11.2026, cites the same originating notification: https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_PriliminaryInterviewList_GroupD_1stSLSTNTS2025_05_Nov_2026merged.pdf
- Official candidate portal lists 1st SLST(SPL EDU) 2025 Special Educator separately from 1st SLST(NTS) 2025: https://www.westbengalssc.com/otrgrpcd/recruitment/
- Evidence ledger appended S280-WBSSC-NTS-CLERK-001, S280-WBSSC-NTS-GROUPD-001 and S280-WBSSC-PORTAL-001; adjudication overlay appended B4C-029 and B4C-028. Raw bytes/hash not claimed; original notice and detailed schemes remain open.
- No base B4C inventory, family crosswalk or canonical data changed. No tests/runtime/Actions/DB/deployment/billing/merge/PR closure. B2G-7.0 entry gate remains NOT MET.

## Senior Session 279 — B2G-7.0 source follow-up (2026-12-07)

- SESSION-2026-12-07-279-senior-B2G7-0-issuer-source-followup.md — official WBHRB archive entry confirms Pharmacist Grade III Advertisement R/Pharmacist Grade III/10/2023 dated 24.03.2023; official homepage notice list confirms follow-up Memo 1027/HFW-53099/22/2023-HRB dated 21.06.2024. Linked PDFs inaccessible; cycle identity only, no scheme/byte/hash claim.
- WBHRB GNM 7/2025 bounded official archive review did not surface exact ad; third-party copies remain discovery-only. WBSSC 3rd RLST NT 2016 original-notice copy found on secondary host only; not primary. WBMSC B4C-040 official direct locator inaccessible.
- Evidence ledger: appended S279-HRB-001/002/003, S279-WBSSC-DISCOVERY-001, S279-WBMSC-001 and three custody attempts.
- Append-only adjudication overlay: appended B4C-062/063/057/040 findings. No base B4C inventory, family crosswalk or canonical data changed.
- Official HRB archive: https://www.wbhealthprotal.org/archive ; official HRB homepage: https://wbhealthprotal.org/ ; WBSSC secondary discovery: https://examfinder.in/wp-content/uploads/2016/08/notification-for-wbssc-recruitment-2016.pdf ; WBMSC official locator remains as frozen in B4C-040.
- No original bytes/hash, tests/build/Actions/runtime/DB/canonical mutation/secrets/deployment/billing/paid service/merge/PR closure. B2G-7.0 entry gate remains NOT MET.

## Senior Session 278 — B2G-7.0 source acquisition continuation (2026-12-07)

- `docs/b2g/B2G-7.0_SESSION277_PRIMARY_SOURCE_EVIDENCE_LEDGER_2026-12-06.csv` — appended S278-COURT-001/002 (Bankura 2024 and Purba Medinipur 2025), S278-WBSSC-001 (official 3rd RLST NT 2016 downstream notice), and S278-COOP-001 (official Co-operative Societies Rules framework). All new rows retain raw_bytes_retained=false; no SHA-256 is claimed.
- `docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv` — appended B4C-066/067 bounded district-judgeship cycle finding, pending independent review; broad family denominator remains open.
- Official sources inspected: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11482 ; https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/13334 ; https://old.westbengalssc.com/sscorg/wbssc/download/notice/TOAL_TAINTED_LIST_NT_REMARKS_28_January_2026.pdf ; https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf
- Full session report: `docs/project-control/session-reports/SESSION-2026-12-07-278-senior-B2G7-0-primary-source-acquisition-continuation.md`. No base inventory or canonical data changes.


## Senior Session 277 — approved B2G-7.0 primary-source acquisition (2026-12-06)

- docs/b2g/B2G-7.0_SOURCE_ACQUISITION_APPROVAL_2026-12-06.md — explicit owner approval for exact Session 276 one-time/manual/read-only scope.
- docs/b2g/B2G-7.0_SESSION277_PRIMARY_SOURCE_EVIDENCE_LEDGER_2026-12-06.csv — per-artifact candidate IDs, issuer, title, URL, date, role, inspection result, raw-byte/hash custody state, finding and limitation.
- docs/project-control/session-reports/SESSION-2026-12-06-277-senior-B2G7-0-approved-primary-source-acquisition.md — Session 277 execution report and gate disposition.
- Primary official sources inspected: WBPSC indicatives 10/2024, 18/2024 and 17/2024; WBSSC 1st SLST portal, NTS brochure and Clerk/Group-D notices; City Civil Court Employment Notification 01-2024 and exam notice; P&RD Gazette Rules 2004.
- Source-custody caveat: original bytes were not retained; no SHA-256, MIME, byte size or page count is claimed. Azure Blob host ownership for the specific GP bulletin is unresolved; no download performed.
- Append-only overlay updated for B4C-008/011/012, B4C-028/029 and B4C-056; base 69-row candidate CSV unchanged.

## Senior Session 276 — B2G-7.0 source-acquisition scope preparation (2026-12-06)

- docs/b2g/B2G-7.0_SOURCE_ACQUISITION_APPROVAL_REQUEST_2026-12-06.md — exact one-time manual/read-only public issuer-source scope for B4C-008, 011, 012, 028, 029, 033, 036–048, 056, 057, 062–068 and 069; includes exclusions, evidence-custody protocol and post-approval completeness review. **Request only; not approval or acquired evidence.**
- docs/project-control/session-reports/SESSION-2026-12-06-276-senior-B2G7-0-source-acquisition-scope-preparation.md — Session 276 recovery, findings, files, non-actions and next owner decision.
- Session 276 source basis: Session 275 diagnostic, Session 273 existing syllabus evidence inventory, Session 272 B4C candidate inventory and nine-row adjudication overlay, Session 274 B2G-7/8/9 + M5 R0 blueprint. No new primary source was acquired.

## Session 275 — B2G-7.0 route-population and denominator diagnostic

- `docs/b2g/B2G-7.0_ROUTE_POPULATION_AND_DENOMINATOR_DIAGNOSTIC_2026-12-06.md` — independently parsed 69-row B4C candidate/status distribution, separates recruitment, eligibility, promotion, limited departmental, framework, lineage, draft and unresolved populations; confirms no denominator freeze.
- Inputs: B4C inventory `a930e19297bed18e3f0f00793241df70b8e9ed17`; source adjudication overlay `b6af260b67df3b2739bde0dbcf46107bcca6c758`; family crosswalk `cf4933ac9e8ca7a934cb06a5e54b00704ac155ad`.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-275-senior-B2G7-0-route-population-denominator-diagnostic.md`. No source retrieval or technical tests.

## Session 274 — B2G-7/8/9 and M5 R0 roadmap

- `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md` — detailed planning artifact for B2G-7.0–7.7, B2G-8.0–8.6, B2G-9.0–9.6 and M5 R0.1–R0.7. Documentary plan only; no implementation or acceptance evidence.
- `docs/project-control/session-reports/SESSION-2026-12-06-274-senior-B2G7-B2G9-M5R0-roadmap.md` — session rationale, reconciled state, publication and non-actions.
- Inputs: Session 273 existing syllabus evidence inventory, candidate source adjudication overlay, 69-row candidate inventory, 35-family crosswalk, B2G-6.8 handoff and M5 completion blueprint.
- Verification class: GitHub repository file reads/writes; no tests, source fetch, runtime, Actions or independent review.

## B2G-7.0 — Session 273 candidate source adjudication overlay

- `docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv` — append-only nine-group locator/lineage adjudication: B4C-006 WBCS 2025 cancelled scheme, B4C-016 separate scheme PDF, KMC SAE three-branch shared PDF, shared WBSSC/P&RD/co-operative/WBMSC/court portals, framework vs cycle and unresolved lead distinctions. No base candidate row rewritten.
- GitHub publication commit: `8b30271bc2a221daf22f95a0bba46084eb86ca44`.

## B2G-7.0 — Session 273 existing syllabus/scheme evidence inventory

- `docs/b2g/B2G-7.0_EXISTING_SYLLABUS_EVIDENCE_INVENTORY_2026-12-06.md` — repository-only inventory of source bytes/extracted text, report-only historical primary-source inspections, provenance-qualified third-party copies, frameworks/deferred-syllabus notices, academic B5 leads and editorial learning assets. Includes candidate/family population counts, WBCS 2025 cancelled-source discrepancy and denominator decision.
- Retained source files: `docs/m3/notices/set-27-advt-2025.pdf` + extracted text (WBCSC eligibility test); `docs/m3/notices/wbssc-rules-2025-appointment.pdf` + extracted text (selection framework). SHA-256 manifest: `docs/m3/notices/SHA256SUMS.txt`.
- Report-only inspected scheme evidence: Session 95 Misc Services 13/2024; Session 104 Forest Service 2018 and Junior Engineers 09/2022; Session 108 Fire Operator 15/2018; Sessions 100–120 and 132/136/196 for other cycle-specific scheme/route distinctions. Raw source bytes not retained for most.
- Key finding: B4C-006's April 2025 WBCS two-paper PDF is superseded/cancelled by PSC Notice 1; Gazette 695 + PSC Notice 2 govern WBCS 2025. Append-only adjudication still required.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-273-senior-B2G7-0-existing-syllabus-evidence-inventory.md`.
- No external source retrieval/download, SHA re-hash, tests/runtime, Actions, DB, canonical mutation, secrets, deployment, billing or paid resource.


## B2G-7.0 — Session 272 family crosswalk

- `docs/b2g/B2G-7.0_FAMILY_TO_CYCLE_CANDIDATE_CROSSWALK_2026-12-06.csv` — exact 35 family slugs from `public/data/jobs/exams.json` cross-referenced to B4C candidate IDs. 35/35 have at least one historical candidate/lead row; 24 have a bounded verified cycle claim, 9 review-required-only, 2 unresolved-family-lead-only. This is not proof of full family-cycle completeness or a frozen denominator. All 35 family-level `source_url` values remain null in the fetched snapshot.

## B2G-7.0 — Session 272 B4/R4 cycle-candidate consolidation (2026-12-06)

- `docs/b2g/B2G-7.0_CYCLE_CANDIDATE_INVENTORY_SESSIONS100-120_2026-12-06.csv` — 69 stable-ID candidates B4C-001…B4C-069 synthesized from repository reports Sessions 100–120 plus Session 95 citation. Rows preserve family, candidate type, employer/post scope, reported body, historical source locator, evidence grade/status, bounded finding, gap and session provenance. Not a frozen denominator.
- `docs/b2g/B2G-7.0_CYCLE_CANDIDATE_RECONCILIATION_SESSIONS100-120_2026-12-06.md` — methodology, de-duplication rules, dispositions, known splits, limitations and next work.
- Structural generation evidence: 69 rows; 69 unique IDs; 12 columns; allowed evidence-grade/status enums. No source retrieval, file download, SHA-256 re-computation or external currentness check. Third-party mirrors retain secondary/review-required status.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-272-senior-B2G7-0-cycle-candidate-consolidation.md`.

## Session 270 — B2G-6.8 strategy consistency and B2G-7 handoff

- Documentary artifact: `docs/b2g/B2G-6.8_STRATEGY_ACCEPTANCE_AND_B2G7_HANDOFF_2026-12-06.md`.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-270-senior-B2G6-8-strategy-acceptance-and-B2G7-handoff.md`.
- Evidence type: internal cross-document consistency and dependency audit; not independent review or owner acceptance.
- B2G-6 overall ready for owner design review only; runtime readiness not established.
- B2G-7 7.0 blocked pending M5 B5/R5 source/denominator, exact 21-lead register, syllabus denominator/schema, detailed plan and separate acquisition approval.

## Session 269 — B2G-6.7 operating model and decision package

- Documentary artifact: `docs/b2g/B2G-6.7_OPERATING_MODEL_AND_DECISION_PACKAGE_2026-12-06.md`.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-269-senior-B2G6-7-operating-model-and-decision-package.md`.
- Evidence type: options analysis and proposed operating model; no option implemented or activated.
- Recommendation: manual owner-reviewed evidence intake with static versioned evidence packages; source acquisition separately permissioned; no scheduled polling/Actions/Worker/Cron/automatic publication.
- Owner design acceptance pending; runtime authorization not requested or inferred.

## Session 268 — B2G-6.6 workload and $0 feasibility model

- Documentary artifact: `docs/b2g/B2G-6.6_ZERO_COST_FEASIBILITY_AND_WORKLOAD_ENVELOPE_2026-12-06.md`.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-268-senior-B2G6-6-zero-cost-feasibility-and-workload-envelope.md`.
- Baseline reused: `docs/b2g/B2G-5.7_ZERO_COST_CAPACITY_AND_WORKLOAD_MATRIX_2026-12-06.md` (official quota references last checked 2026-12-06; not re-fetched in Session 268).
- Evidence type: offline formula/sensitivity model; all numerical examples are explicitly hypothetical, not forecasts.
- Actual approved source denominator, request fan-out, response bytes, CPU, storage growth, reviewer load and owner account headroom remain UNKNOWN. No account or runtime checks performed.

## Session 267 — B2G-6.5 threat model

- Documentary artifact: `docs/b2g/B2G-6.5_THREAT_MODEL_AND_ABUSE_CASE_REVIEW_2026-12-06.md`.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-267-senior-B2G6-5-threat-model-and-abuse-case-review.md`.
- Inputs reconciled: B2G-5.3 source transport threat model; B2G-6.2 inventory; B2G-6.3 host admission policy; B2G-6.4 evidence model.
- Evidence type: authored threat register and proof requirements; no penetration/security tests, source fetch, network/DNS/HTTP/archive request or runtime evidence.
- P0 residuals remain: production-safe transport, actual source identity/admission and durable authenticated review/publication.

## Session 266 — B2G-6.4 evidence model

- Documentary artifact: `docs/b2g/B2G-6.4_INDEPENDENT_CORROBORATION_AND_EVIDENCE_MODEL_2026-12-06.md`.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-266-senior-B2G6-4-independent-corroboration-and-evidence-model.md`.
- Evidence type: authored policy/model; no external sources fetched and no source bytes/hash records created in this session.
- Defines claim-level source classes, issuer authority, publisher ownership and syndication groups, time/hash/version distinctions, archive/withdrawal/staleness states, conflict outcomes and human adjudication history.
- Verification: repository documents read; no tests run; no source independence adjudicated. Proposed adversarial cases are not test evidence.

## Session 260 — Owner approval and B2G-5 qualified seal (2026-12-06)

- Owner approved Option A; decision D-B2G-019 recorded.
- B2G-5: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS for offline-only scope.
- B2G-5.1 closed with offline-only boundary; 5.2/5.4 PASS offline; 5.3/5.5/5.6/5.7 qualifications retained; 5.8 owner-accepted qualified seal.
- Exact tested candidate 21ec9003344850449e4404916c446fd9609caae4; Actions run 47633450799 / run 112 SUCCESS; 77/77 Python tests and configured full acceptance PASS.
- Generated output e392d16c78b32fd992b85df31c332db44a3fb42c; artifact 15981016179; SHA-256 f10cd0662ba537e243bd3188051fd86ab6559f5a22547c3aed83bc96ca14bb0a.
- Fourteen commits after tested candidate reviewed; only control/docs and three expected generated Life outputs changed; no application source/canonical/frozen inputs changed.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-260-owner-approval-b2g5-offline-qualified-seal-and-b2g6-handover.md`.
- Next: B2G-6 walled-host/corroboration strategy, read-only only; Actions prohibited absent separate owner approval. B2G-6 is distinct from M6. M5 not accepted; M6 closed; B2F G-11 deferred.

## Session 259 — correction-review state-preservation test (2026-12-06)

- Exact candidate: `21ec9003344850449e4404916c446fd9609caae4`.
- Test-only follow-up: reject same-as-published correction hash; assert malformed/no-op correction attempts leave pending revision state unset.
- Actions run 47633450799 / run 112: SUCCESS; 77/77 Python tests; configured full acceptance workflow PASS.
- Generated-output commit: `e392d16c78b32fd992b85df31c332db44a3fb42c`.
- Artifact 15981016179; SHA-256 `f10cd0662ba537e243bd3188051fd86ab6559f5a22547c3aed83bc96ca14bb0a`.
- Route parity: 688 expected/generated/sitemap; seven notice fragments; 13,843 links; zero broken/missing; ten frozen snapshot artifacts matched exact Git blob hashes.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-259-senior-B2G5-correction-review-state-preservation-exact-head-validation.md`.
- Qualification: offline CI only; not live transport, production security, DB atomicity, durable audit or authenticated publication.

## Session 258 — B2G-5.6 canonical revision hash hardening (2026-12-06)

- Exact source/test candidate: `212b94f206c07c0e47534ce5e5444388c596819f`; implementation commit `a2c16ce67d68f75828afdd208080887404c591fa`.
- GitHub Actions run 47632844948 / run 111: SUCCESS; 77/77 Python B2G-5 tests; configured regression, syntax, route, sitemap, link and frozen-input checks passed.
- Generated-output commit: `b31858bf1ad1d1eb514a2d45fc6f238169889cd5`.
- Artifact 15980696126; SHA-256 `a0085866cdc036e105e98f7e2f401bcbbafc73e0a51f1bdf79e608d86b467e1a`.
- Route evidence: 688 expected/generated/sitemap routes; seven notice fragments; 13,843 internal links; zero broken links/missing fragments; ten frozen snapshot artifacts match exact Git blob hashes.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-258-senior-B2G5-review-revision-hash-hardening-and-exact-head-validation.md`.
- Qualification: all of the above is offline CI and generated static output evidence. It is not real transport, production security, database atomicity, durable audit, authenticated review or runtime approval.

## Session 241 — exact-source fetch security and lifecycle design (2026-12-06)

- Exact reviewed SHA: `1abaaca91114347efa98ec366846281831b83490` (PR #15 head at session start).
- Source files: `app/jobs/_watch/{discovery,wp_capture_probe,wp_rest,custom_host_capture_probe,source_capture,persistence,contract,family_reader}.py`; tests inspected: `app/jobs/_tests/m5/test_persistence.py`, `test_family_reader.py`.
- Static review only; no tests or network/database calls run. Detailed confirmed strengths and gaps in Session 241 report.
- Architecture update: shared SSRF/DNS-rebinding-safe transport, stable identity, safe complete-snapshot diff, append-only observation/review/publication, batch commit/recovery contract in `docs/b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md`.
- Report: `docs/project-control/session-reports/SESSION-2026-12-06-241-senior-B2G5-fetch-security-diff-and-review-contract.md`.

## Session 240 — B2G-5 Watchdog Tier 1 source/security/cost evidence (2026-12-06)

- Architecture review: `docs/b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md`.
- Reviewed 14 `app/jobs/_watch/` modules, key `app/jobs/_tests/m5/` suites, `docs/m5/M5_BASELINE.md`, M5 persistence proposal/schema reconciliation/decisions, validation-only migration `20261129125309_m5_stage1_stage2_persistence.sql`, and B2G-0 blueprint.
- Key finding: `family_reader.py` in-memory complete-batch rejection is not DB atomicity; `persistence.py` sequential REST Stage1/Stage2 requests allow partial batch persistence after later failure.
- Key scope conflict: B2G-0 Tier1 Worker/Cron proposal vs M5 v2 boundary placing scheduling/Worker/Cron in M6/M7.
- Official free-tier references checked 2026-12-06: Cloudflare limits https://developers.cloudflare.com/workers/platform/limits/ ; Cron UTC https://developers.cloudflare.com/workers/configuration/cron-triggers/ ; Supabase pricing https://supabase.com/pricing ; free project pause https://supabase.com/docs/guides/platform/free-project-pausing ; egress restriction https://supabase.com/kb/faqs/platform/exceed-egress-quota . Account-specific quota not inspected; feasibility NOT ESTABLISHED.
- No tests/runtime/Actions/live Supabase/resource/deployment/billing changes. Full report: `docs/project-control/session-reports/SESSION-2026-12-06-240-senior-B2G5-watchdog-tier1-source-and-cost-review.md`.

## Session 239 — owner acceptance and B2G-5 architecture bootstrap

- Owner decision: overall B2G-4 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; five limitations enumerated in D-B2G-018 and Session 239 report.
- B2G-4.6 inherited technical evidence: Session 238, Actions run 47562112030, artifact 15950122459, SHA-256 `48fb5c86743c7f60aba6a071d5ce77f20c9b4629ea4c85de229333bc9250b85a`; 7,727 assertions, 688 route parity, 13,843 links zero broken, ten frozen hashes unchanged. Not rerun this session.
- B2G-5 source review: `docs/b2g/B2G-0_BLUEPRINT_ADOPTION_AND_REPOSITORY_RECONCILIATION.md`; `app/jobs/_watch/contract.py`, `family_reader.py`, `source_capture.py`, `persistence.py`, `reader_table.py`, `discovery.py`, `reader_table.py`; `app/jobs/_tests/m5/test_source_capture.py`. Source inspection only; no runtime/production proof.
- Report: `docs/project-control/session-reports/SESSION-2026-12-06-239-senior-B2G4-owner-acceptance-and-B2G5-watchdog-tier1-bootstrap.md`.

## Session 238 — B2G-4.6 cross-route integration evidence (2026-12-06)

- Report: `docs/project-control/session-reports/SESSION-2026-12-06-238-senior-B2G4-6-cross-route-integration-technical-pass-and-owner-acceptance.md`.
- Exact source candidate: `4fd62816115788a4e20cbd353144bf002e9b3916`; generated-output/current branch HEAD: `71008b781c8cf5ff33c050db32268fd39a07b303`.
- GitHub Actions run 47562112030 (run #35) SUCCESS; workflow `.github/workflows/b2g42-acceptance.yml`.
- Artifact `b2g46-cross-route-integration-acceptance`, ID 15950122459, 1,489,755 bytes, SHA-256 `48fb5c86743c7f60aba6a071d5ce77f20c9b4629ea4c85de229333bc9250b85a`, expires 2026-12-19.
- B2G-4.6: 7,727 assertions / 658 detail routes / 662 search results / 732 sitemap paths. Route reconcile 688 expected/generated/sitemap, seven notice fragments; 13,843 internal links zero broken/missing.
- Existing gates: B2G-4.2 10 fixtures; B2G-4.3 2,419; B2G-4.4 6,531; B2G-4.5 4,640; 124 Node tests + 33 M2B; token 65/10/min contrast 8.45:1; Life 58 tests; Jobs 688 pages; Life 38 pages/30 rules/8 windows.
- Ten frozen snapshot artifact hashes match before and after generation; protected canonical inputs unchanged; `git diff --check` PASS.
- Qualifications: manual browser/device/accessibility/live HTTP/Cloudflare checks not run; snapshot atomicity `NOT_PROVEN_NON_ATOMIC`. Owner acceptance pending.

## Session 237 — B2G-4.5 shared detail-state technical pass (2026-12-06)

- Report: docs/project-control/session-reports/SESSION-2026-12-06-237-senior-B2G4-5-shared-detail-states-technical-pass-and-B2G4-6-handover.md.
- Actions run 47560950846 (run #32) SUCCESS on source candidate `5db72a31ae19b700d1a991e4f90c381f154a909f`; generated-output head `b68e6161f9a5644575e17182abc6cb6795d1f6ca`.
- Artifact `b2g45-shared-detail-state-acceptance` ID 15948604932, 1,489,758 bytes.
- B2G-4.5: 4,640 assertions across 658 canonical detail routes; seven state renderers; unknown-state rejection and escaped text; shared snapshot freshness disclosure with export/NUMBERS/build dates distinct; labelled breadcrumbs and return shelves; no fake saved-item persistence or offline claim; site not-found includes Jobs link.
- Regressions: 124 Node tests + 33 M2B + 10 B2G-4.2 fixtures; B2G-4.3 2,419; B2G-4.4 6,531; design-token contract 65/10/min contrast 8.45:1; Life 58/58; domain 8/8; accessibility source contract 9/9; vacancy 8/8; feeds 23/23.
- Jobs 688 pages; Life 38 pages/30 rules/8 windows; 13,843 links zero broken/missing; 688 expected/generated/sitemap; seven notice fragments. Ten frozen snapshot artifacts matched before/after; protected inputs unchanged; diff-check PASS.
- Manual device/browser/keyboard/screen-reader/200% zoom/live HTTP/unknown-route and Cloudflare preview remain unrun; snapshot atomicity NOT_PROVEN_NON_ATOMIC. B2G-4.6 next; overall B2G-4 not closed.

## Session 236 — B2G-4.4 Exam/Post Detail technical pass (2026-12-06)

- Report: docs/project-control/session-reports/SESSION-2026-12-06-236-senior-B2G4-4-exam-post-detail-technical-pass-and-B2G4-5-handover.md.
- B2G-4.4 TECHNICAL PASS. Actions run 47559031311 SUCCESS on source candidate aaef783f772295e2b1c301867fae5015756ab8f8; generated output head at acceptance f82d3c9d31e7b40f01bf2435ed69bb0a3dea144f. PR #15 OPEN/DRAFT/UNMERGED. B2G-4.4 suite: 6,531 assertions across 35 exam-family and 348 post routes; B2G-4.3 regression 2,419 assertions; 124 Node tests + 33 M2B + 10 B2G-4.2 fixtures; token contract 65 tokens/10 status pairs/min contrast 8.45:1; Jobs 688 pages; Life 38 pages/30 rules/8 windows; 13,843 links zero broken/missing; 688 expected/generated/sitemap routes; seven notice fragments; ten frozen snapshot artifacts exact before/after; protected canonical inputs unchanged; diff-check PASS. Artifact 15948774199, SHA-256 206e2a5b526f3279e44fa4548ea854dcc589b2e30a05fda998459a327fbd4afb. Full report: docs/project-control/session-reports/SESSION-2026-12-06-236-senior-B2G4-4-exam-post-detail-technical-pass-and-B2G4-5-handover.md.
- Snapshot data: 35 exams/348 posts; 0 exam family source URLs; 12 post source refs/336 missing; Group D 1; 27 Life coverage rows with empty rule_ids; 30 rules/8 windows; 0 topic-level syllabus; 145 exam-post/380 authority-post/59 legacy exam-authority; zero cycle-authority, vacancy-post and public post-department rows; 238 DB department/post edges withheld.
- No canonical data or Life rules changed. B2G-4.5 next; overall B2G-4 not closed.

## Session 235 — B2G-4.3 Authority Profiles technical pass (2026-12-06)

- Report: `docs/project-control/session-reports/SESSION-2026-12-06-235-senior-B2G4-3-authority-profiles-technical-pass-and-B2G4-4-handover.md`.
- Exact Actions run 47556941873 SUCCESS on source candidate `6159ff6f85ddf1abf49a73e833bb6976b6877eb5`; final generated-output head at acceptance `938cfb432a37c0977dac341443a36e18d65904ad`.
- Artifact `b2g43-authority-profile-acceptance` ID 15948107816; SHA-256 `f966dd1606b4ea13ed79f580b57a7dea4dfc737ab6044f9b72cfe18af2699252`; expires 2026-12-19.
- B2G-4.3: 2,419 assertions across all 268 authority routes; all 72 published contact sources, 14 research-added identities, legacy authority profiles, 380 authority-post edges, 70 register memberships and seven vacancy records checked.
- Regressions: 124 Node tests, 33 M2B assertions, ten B2G-4.2 fixture assertions (regression only); token contract 65 tokens / 10 status pairs / minimum contrast 8.45:1.
- Jobs 688 pages; Life 38 pages / 30 rules / 8 windows. Internal links 13,843, zero broken/missing; 688 expected/generated/sitemap routes; seven notice fragments.
- Frozen snapshot manifest: ten committed artifacts match exact Git blob hashes before and after generation; protected canonical inputs unchanged; `git diff --check` PASS.
- No canonical data, database, main, production, secrets, billing, paid resource, deployment, merge or visibility mutation. B2G-4.3 technical pass; B2G-4.4 next; overall B2G-4 not closed.


## Session 234 — B2G-4.2 owner-accepted qualified closure (2026-12-06)

- Owner explicitly accepted the Session 233 technical pass; B2G-4.2 is **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS**.
- Evidence: Actions run 47552213792 SUCCESS; 124 Node tests + 33 M2B assertions + 10 B2G-4.2 fixtures; 13,843 internal links zero broken/missing fragments; 688 expected/generated/sitemap routes; seven notice fragments; frozen snapshot before/after; protected inputs unchanged; diff-check PASS.
- Qualifications retained: physical Android/browser/keyboard/screen-reader/200% zoom/reflow and live HTTP/unknown-route checks not run; snapshot atomicity NOT_PROVEN_NON_ATOMIC.
- PR #15 remains OPEN/DRAFT/UNMERGED. Scope is B2G-4.2 only; B2G-4.3 is deferred to the next session/agent.
- Full report: docs/project-control/session-reports/SESSION-2026-12-06-234-senior-B2G4-2-owner-accepted-qualified-closure.md.

## Session 233 — B2G-4.2 GitHub-hosted acceptance and generated output (2026-12-05)

- Full report: docs/project-control/session-reports/SESSION-2026-12-05-233-senior-B2G4-2-GitHub-Actions-acceptance-and-generated-output.md.
- Workflow .github/workflows/b2g42-acceptance.yml; final successful run 47552213792; source candidate 428fb4da5daa911955c3baafae6b2853f24a5936; final PR head after generated-output publication f47f5267702384ff6f11c21b4faf26d9928b8271.
- Artifact b2g42-acceptance ID 15945768125; 14-day retention through 2026-12-19.
- Evidence: 124 Node tests + 33 M2B break-it assertions + 10 B2G-4.2 fixtures; token contract 65/10/min contrast 8.45:1; 13,843 internal links zero broken; 688 expected/generated/sitemap routes; seven notice fragments; frozen snapshot before/after; protected inputs unchanged; diff-check PASS.
- Generated Jobs/Life pages committed only after all workflow gates passed. PR #15 remains OPEN/DRAFT/UNMERGED.
- Qualifications: no physical Android/browser/keyboard/screen-reader/200% zoom or live HTTP checks; snapshot atomicity remains NOT_PROVEN_NON_ATOMIC. B2G-4.2 technical pass awaits owner acceptance.

## Session 222 focused runtime addendum

- Exact remote helper and fixture test contents copied to isolated temporary validation directory; Node v22.16.0; helper/test syntax checks PASS; focused fixture suite 10 assertions PASS.
- Limitation: not a full repository checkout; generator integration, build.mjs syntax, full regressions, Jobs/Life generation, output routes/sitemap/links and frozen artifact checks remain NOT RUN. See Session 222 report addendum.

## Session 222 — B2G-4.2 vacancy/notice detail first implementation (2026-12-04)

- Report and next validation commands: `docs/project-control/session-reports/SESSION-2026-12-04-222-senior-B2G4-2-vacancy-notice-detail-first-implementation.md`.
- Helper `app/jobs/_gen/vacancy-notice-detail.mjs`: valid HTTPS source projection, deduplication, credential/unsafe URL rejection, raw notice public_state accessor.
- Generator integration `app/jobs/_gen/build.mjs`: both vacancy and paired notice source links, recorded notice state separated from derived window status, committed snapshot/non-live disclosure.
- Fixture `app/jobs/_tests/assert-b2g42-vacancy-notice-details.mjs`: ten assertions, authored but NOT RUN.
- Exact commits: `6a637a14b578afecf90729cb4f881643aade40cd`, `f58ac14dc23bbfc8d8d9dc6c08668df0dcb219fa`, `74f5f3715f059dd9274abf51e64cd8eae60469be`, `423d831830d34dc740a90d46c8fabb66f37639b6`.
- Validation remains pending: syntax, fixture runtime, full regressions, Jobs/Life generation, route/sitemap/link output, browser/device/accessibility/live deployment.

## Session 221 — B2G-4.1 qualified closure and B2G-4.2 authorization (2026-12-04)

- Session report / detailed route contract, tests, qualifications, recovery archive identity, live GitHub reconciliation and next actions: `docs/project-control/session-reports/SESSION-2026-12-04-221-senior-B2G4-1-qualified-closure-and-B2G4-2-continuation.md`.
- Route inventory evidence: 268 authority, 35 exam, 348 post, 7 vacancy detail routes (658 total); 7 notice-fragment aliases.
- Reported validation: 59/59 focused tests; Jobs 688; Life 38; 14,637 Jobs links zero broken; 478 Life targets zero missing; 688 route reconciliation; 7/7 fragments; frozen canonical data/NUMBERS unchanged; diff-check PASS.
- Qualifications: no browser/Playwright, screenshots, Android, accessibility, live HTTP/unknown-route, live Cloudflare or snapshot atomicity proof. Memo-based notice join and slug collision retained.
- Recovery archive SHA256 `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`; embedded HEAD `beb2ccece9317144f545821bbe1872333f8aabe2`; dirty candidate must be preserved and selectively reconciled.
- Live remote PR #15 head at bootstrap `0b37e1875dae3db7f472d18a196b7264a9e73fdd`; OPEN/DRAFT/UNMERGED. Session 221 documentation-only reconciliation commit `a04f85d5a54347749742cbdf849c2d8d53f85721`.

## Session 211 — B2G-2.7/2.8 exact candidate and qualified seal (2026-12-03)

- Full relay/acceptance record: `docs/project-control/session-reports/SESSION-2026-12-03-211-senior-B2G2-7-exact-candidate-validation-qualified-seal-and-full-handover.md`.
- Owner local application commit: `ca55c2920b526ee00169d4dfcadb90a8950bc311`; 696 files, 3,727 insertions / 3,436 deletions; author Apexia <edu.apexia@gmail.com>; local-only/unpushed.
- Pre-commit diff fingerprint: SHA-256 `47e04c33e071915391ffdcb72858e93d62f357d2dc45dd8c92350c327db00438`, relative to `92eda0e043daac9a286b38313cccb19229172495`; fingerprint is not a commit SHA.
- Owner-supplied exact-candidate run: clean working tree; `git diff HEAD^ HEAD --check` PASS; snapshot manifest PASS, 10/10 exact Git blob hashes; limitation NOT_PROVEN_NON_ATOMIC.
- Owner-supplied tests: Jobs feed/sitemap 23/23 PASS; Life 189/189 PASS; total 212 PASS / 0 FAIL.
- Owner-supplied combined generation: Jobs 688 pages; Life 38 pages / 30 rules / 8 windows; sitemap 732 URLs; seven vacancy feed rows; no dangling relation slugs; frozen canonical data and NUMBERS unchanged. Jobs must run before Life because Jobs clears `public/jobs/**`.
- Generator optional Website/Conducts-exams indentation correction removed earlier 28 generated authority-page whitespace warnings; diff check passed.
- Browser Playwright/Chromium checks NOT RUN (a11y tree, keyboard, responsive overflow, offline, axe/performance); Playwright import failed and no dependency install due zero budget. Physical Android, screen-reader and 200% zoom remain outstanding.
- Owner approved B2G-2.7 and 2.8 qualified acceptance and B2G-2.9 seal. B2G-2 overall SEALED WITH QUALIFICATIONS.
- PR #15 verified OPEN / DRAFT / UNMERGED. Remote branch before docs publication `92eda0e043daac9a286b38313cccb19229172495`; application commit remains local and excluded from docs-only publication.
- Next planned workstream B2G-3 Jobs hub/search. Preserve qualifications and reopen only for defined triggers.

## Session 209 — B2G-2.7 controlled generator investigation

- docs/project-control/session-reports/SESSION-2026-12-02-209-senior-B2G2-7-controlled-generator-investigation-and-handover.md — full session report, source investigation, exact sandbox/base SHA, manifest protected set, findings and next-session instructions.
- Owner-supplied terminal transcript turn59file0 — Jobs generator run in detached disposable worktree: exit 0, 688 pages, no dangling relation slugs, counts matched NUMBERS; canonical public/data/jobs/** and docs/NUMBERS.json unchanged; 734 files changed / 3,427 insertions / 6,724 deletions; git diff --check whitespace warnings in 28 generated authority pages.
- app/jobs/_gen/build.mjs line 89 recursively removes public/jobs/**; app/jobs/life/_gen/build-life.mjs explicitly documents it runs after Jobs generator and rebuilds public/jobs/life/** and public/jobs/assets/life*.{js,mjs,css}. Separate Life source/engine/client/styles and test suite confirmed; 80 generated Life files tracked.
- docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json — exact ten protected artifacts enumerated in Session 209 report; manifest consistency remains NOT_PROVEN_NON_ATOMIC.
- Next evidence required: Life generator output in same sandbox; npm run check:b2g1-snapshot; individual manifest hash check; full combined route/assets/feed/sitemap diff; whitespace source investigation; two-pass review.
- No code/data/DB/production/deployment/PR changes in Session 209. Branch start/end SHA e821b999efd825ac90ac65908fd5cf27367e3012.

## Session 208 — B2G-2.6 accessibility and responsive hardening (2026-12-02)

- `docs/project-control/session-reports/SESSION-2026-12-02-208-senior-B2G2-6-accessibility-responsive-hardening.md` — source audit, touch-target correction, nine tests, two-pass evidence and validation qualifications.
- `docs/b2g/B2G-2.6_ACCESSIBILITY_RESPONSIVE_CONTRACT.md` — accessible layout, focus, target sizing, reduced motion, Bengali wrapping, responsive breakpoints, search states and runtime qualifications.
- `app/jobs/pages/jobs.css` — `.jb-chips a.chip` now uses `min-height: var(--tap)` (44px); prior blob `a911aa32dc1a79f139601e8fef68c1e835e51cd7`, updated blob `54f1edb578737ee25e46e6459537638604138409`.
- `app/jobs/_tests/b2g2/accessibility-responsive.test.mjs` — nine dependency-free source-contract tests; `npm run test:b2g2-accessibility`.
- `package.json` — opt-in accessibility test command; main build chain unchanged.
- Session 208 tool-runtime cross-check: 10 PASS / 0 FAIL. Historical M4 axe baseline: 22 samples / 11 paths / widths 360 and 1280 / zero recorded violations; no-JS baseline: 661 pages / zero recorded failures. Historical evidence only, not a current B2G-2.6 browser run.
- No generated output or canonical data changed. Runtime Node/browser/Android/screen-reader/zoom checks remain for B2G-2.8.

## Session 207 — B2G-2.5 domain components and two-pass verification (2026-12-02)

- `docs/project-control/session-reports/SESSION-2026-12-02-207-senior-B2G2-5-domain-components-recovery-and-verification.md` — recovery, two-pass verification, exact findings, qualifications and next action.
- `docs/b2g/B2G-2.5_DOMAIN_COMPONENTS_CONTRACT.md` — existing domain factory reuse, field semantics, vacancy/notice join rule, date-derived status, contact contract, search/count/load-more mapping and B2G-2.7 generated-output drift.
- `app/jobs/_tests/b2g2/domain-components.test.mjs` — eight fixture-based Node tests; `npm run test:b2g2-domain`; runtime pending for B2G-2.8.
- `app/jobs/_gen/composites.mjs`, `app/jobs/_gen/build.mjs`, `app/jobs/pages/search.js`, frozen `public/data/jobs/*.json` and representative `public/jobs/**` pages — source/data inputs inspected in two passes.
- Session 207 independent tool-runtime source/data cross-check: 17 PASS / 0 FAIL; seven unique vacancy/notice joins and URL parity; 2/2/1/2 fixed-clock status distribution; X7 contact states; 226/268 authority source URLs populated, all HTTP(S).
- No canonical data, generated output, database, production, deployment or dependency changes. Current generated output remains stale; controlled regeneration belongs to 2.7.

## Session 200 — frozen-snapshot acceptance evidence (2026-12-02)

- `docs/project-control/session-reports/SESSION-2026-12-02-200-senior-B2G1-frozen-snapshot-acceptance-review.md` — owner-approved D-B2G-005, ten-file integrity check, frozen-snapshot acceptance and single remaining independent-review gate.
- `docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json` — manifest identity `apexia-b2g1-snapshot-2026-12-02`; all ten listed artifact Git blob SHAs independently match current branch.
- `scripts/assert-b2g1-snapshot-manifest.mjs` — pre/post build integrity guard; explicitly preserves `NOT_PROVEN_NON_ATOMIC`.
- Session 195 report — owner-run exact-head validator 22 PASS / 6 WARN / 0 FAIL, five static CSV projections byte-identical, freshness and vacancy projection parity.
- Session 169 report and PR #15 Cloudflare bot — exact tested preview `2accc2c` deployed successfully; current `a57beb9` differs by project-control documentation only.
- Session 170 report — isolated artifact corruption rejection and tracked-file restoration PASS.
- Session 197 report — one-statement restricted 15-table capture, canonical parity and complete temporary access cleanup.
- PR #15 review query at Session 200: zero submitted reviews and zero review threads; independent review remains the only B2G-1 seal gate.
- D-B2G-005 in `docs/project-control/DECISIONS.md` — owner-approved frozen snapshot scope split; B2G-2 prerequisites listed before any future refresh.

## Session 199 — F03/F07 closure and exact-head preview evidence (2026-12-02)

- `docs/project-control/session-reports/SESSION-2026-12-02-199-senior-B2G1-F03-F07-closure-and-gate-reset.md` — closure decision and remaining B2G-1 gate separation.
- `docs/b2g/B2G-1_EXAM_SOURCE_AND_CYCLE_AUTHORITY_CONTRACT_SESSION150_2026-12-01.md` — owner-approved F03/F07 contract: family-only exam source pointer, additive cycle/authority schema, 11 roles, exact-primary public assertion threshold and legacy compatibility behavior.
- `app/jobs/_gen/exam-contract.mjs` (current blob `53863cf78cda16d79158d3929c10476f2271aa8a`) and `app/jobs/_gen/build.mjs` (current blob `9a3754cff7f6d02178dced5c8b88cb0888d22c44`) — current F03/F07 source implementation.
- Session 151 owner-run exact candidate `1ce43c36d8c7b52f312878b82c28c1714cb535ab`: focused F03/F07 contract, 5 static CSV parity, freshness, data validator 20 PASS / 6 WARN / 0 FAIL, 688-page static build and 5 HTML assertions PASS.
- Session 169 exact Cloudflare SHA `2e694e281915941b1afcb5e1fda5f452c238538c` includes same `build.mjs` and `exam-contract.mjs` as later Session 195 candidate `8b086f63574873249a3ed8b23dfd503e7dc371ee`; compare shows no changes to these F03/F07 application files.
- Session 195 exact-head validator `8b086f6...`: 22 checks PASS / 6 WARN / 0 FAIL; 5 CSV projections byte-identical; freshness PASS.
- Current PR #15 Cloudflare bot comment: deployment successful for exact current head `2accc2c`, preview `https://9766dbe2.apexiawb.pages.dev`.
- GitHub compare `8b086f6...` → `2accc2c...`: 22 commits, documentation/control paths only; no application/test/canonical data changes.
- Current PR #15 review list and review-thread list are empty; independent review remains open.
- Session 197 restricted capture and Session 170 file restoration close only their bounded subgates; they do not prove full generator, cross-artifact atomicity or DB restore.

## Session 175 — validator contract-review changes (2026-12-02)

- `scripts/assert-b2g1-source-bundle.mjs` — explicit per-table allowlisted source columns added for all 14 tables; deterministic snapshot identity now includes bundle status.
- `scripts/fixtures/b2g1-source-bundle/fixture.mjs` — synthetic PK-only rows use declared schema columns.
- `scripts/test-b2g1-source-bundle.mjs` — 26 total cases, including unapproved-column and status-tampering rejection.
- Commits: `c6bc9f27ef8f2bcd128f916829fdcc1d91448e72`, `c9129e7326184bdc5d7d7345f7b86941f7859e50`, `5d3f32716d564cea074b2d3e46889e53aad9484c`, `2d6c7b346fc6e09057da7c73411d18a8322b8862`.
- Revised 26-case runtime: NOT RUN. No workflow runs found for the latest PR commit; network retrieval failed in this runtime. Previous 24/24 result only applies to the prior version.
- No database/SQL/secrets/live capture or canonical data changes.

## Sessions 171–173 — generation and source contract evidence (2026-12-02)

- `SESSION-2026-12-02-171-senior-B2G-1-generation-reproducibility-audit.md` — missing untracked query helper and NUMBERS generator; direct-write exporter; transaction semantics unknown; 90 DB / 14 historical / 33 file-derived NUMBERS provenance breakdown.
- `SESSION-2026-12-02-172-senior-B2G-1-numbers-query-table-coverage-map.md` and `docs/b2g/B2G-1_NUMBERS_DB_QUERY_INVENTORY_2026-12-02.csv` — all 90 query texts and table/representation limitations; 89 queries touch 14 Jobs tables; watch_config absent.
- `docs/b2g/B2G-1_OFFLINE_SOURCE_SNAPSHOT_CONTRACT_PROPOSAL_2026-12-02.md` and `SESSION-2026-12-02-173-senior-B2G-1-offline-source-snapshot-contract-proposal.md` — design-only private JSONL bundle proposal; not owner-approved.
- These investigations do not establish a live database snapshot or authorize capture.

## Session 174 — offline source-bundle fixture validator evidence (2026-12-02)

- `scripts/assert-b2g1-source-bundle.mjs` — isolated JSONL bundle validator; exact 14-table inventory and PK contract; schema-reference pin; per-table SHA-256, byte/row counts, canonical serialization, PK uniqueness/order, required metadata and fail-closed path/inventory checks.
- `scripts/fixtures/b2g1-source-bundle/fixture.mjs` — synthetic-only fixture factory; no production records.
- `scripts/test-b2g1-source-bundle.mjs` — 24 positive/negative tests; all fixtures created in and removed from a temporary directory.
- `package.json` — `test:b2g1-source-bundle` local script.
- Local execution: Node v22.16.0; 24/24 PASS. No DB, SQL, secrets, network, canonical data or Cloudflare build.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-02-174-senior-B2G-1-source-bundle-fixture-validator.md`.
- Limitation: synthetic declarations do not establish live schema, atomicity, read-only capture or repeatable-read transaction behavior.

## Session 169 — exact-head Cloudflare snapshot guard validation (2026-12-02)

- Owner-supplied Cloudflare log cloned exact SHA `2e694e281915941b1afcb5e1fda5f452c238538c`.
- Both pre-build and post-build `check:b2g1-snapshot` invocations passed: all ten committed artifacts match exact Git blob hashes. Both retain `NOT_PROVEN_NON_ATOMIC`.
- Next.js 15.5.29 compile/lint/types, 1,300-page static generation/export, R18, gallery, editable reasoning 88/88, Cloudflare validation and publication passed. 2,593 files uploaded; 863 already present.
- npm audit: 8 advisories (1 moderate, 7 high); no forced fix or dependency change.
- Detailed validation and precise limitations: `docs/project-control/session-reports/SESSION-2026-12-02-169-senior-B2G-1-snapshot-guard-cloudflare-validation.md`.

## Session 168 — snapshot integrity implementation (2026-12-02)

- `docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json` — exact Git blob SHA-1 baseline for ten committed public Jobs data artifacts; explicitly labels non-atomic consistency and non-reproducible historical generation.
- `scripts/assert-b2g1-snapshot-manifest.mjs` — read-only local validator with known Git-object fixture, exact path inventory, path-traversal rejection and raw-byte hash checks.
- `package.json` — `check:b2g1-snapshot` runs before and after `npm run build`.
- Implementation checkpoint: `29adb73df30886555cc1fba5c58b7d43612f851f`; runtime validation pending. Detailed scope and limitations: `docs/project-control/session-reports/SESSION-2026-12-02-168-senior-B2G-1-snapshot-integrity-guard.md`.

## Session 167 — current data warning source reconciliation (2026-12-02)

Exact-head GitHub repository evidence at `83b12ee77b2e6be957282a993c81984a500bfe47` (read-only; no runtime test):
- `public/data/jobs/authorities.json` — 268 rows.
- `public/data/jobs/exams.json` — 35 rows; 0 HTTPS family-level `source_url`.
- `public/data/jobs/posts.json` — 348 rows; 12 HTTPS `source_url`, 336 null.
- `public/data/jobs/relations.json` — metadata export date 2026-11-22; 59 legacy exam_authority, 0 exam_cycles, 0 exam_cycle_authority, 7 vacancies, 0 vacancy_post; DB counts record 50 departments and 238 post_department, both intentionally withheld from public arrays.
- `docs/NUMBERS.json` — generated 2026-11-21T06:45:56Z, source commit f6844f1, database unknown; no shared atomic manifest with relations snapshot.
- `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv` — 21 rows for 27 internally untraced posts: 12 VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY; six untraced posts lack an external-source row.
- `docs/w2/post_provenance.csv` / `docs/w2/untraced_posts.csv` — 321/348 internally traced, 27 explicitly untraced.
- `docs/b2g/evidence/wbda-udma-source-2026-12-01.json` and relation `research_added_evidence` — 13/13 WB-DA research-added pointers populated; separate ceowestbengal-wb-gov-in evidence row has null URL.
- `docs/b2g/B2G-1_F03_SIX_PSC_EXAM_RECORDS_BOUNDED_DISPOSITION_SESSION136_2026-12-01.md` — six PSC-linked exam dispositions; five correction proposals, MVI Technical 18/2024 null-preserving.
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs` — current validator rules inspected; no execution performed.

Detailed denominators, limitations and next actions: `docs/project-control/session-reports/SESSION-2026-12-02-167-senior-B2G-1-current-data-warning-reconciliation.md`.

Correction to Session 154 interpretation: commit 58a2eaf439ae357683350ba45bae23c3ee7c91ec changes only a validator comment; it does not change validator logic or emitted warning text. The exact-candidate output already correctly reports the UDMA source qualification. The earlier Session 154 wording that called this a validator-output/logic correction was inaccurate and is superseded. The 13/13 evidence_url pointers are present; the warning remains due solely to source qualification.

## Session 154 — owner-run exact-candidate evidence and current preview (2026-12-01)

- Exact candidate `58a2eaf439ae357683350ba45bae23c3ee7c91ec` owner Termux run: 7 syntax checks PASS; exam-source/cycle-authority contract PASS; data validator 20 PASS / 6 WARN / 0 FAIL; freshness PASS; five CSV projections byte-identical; isolated build PASS (688 pages, counts match NUMBERS, no dangling relation slugs); About disclosure assertion PASS.
- Current PR head `550ced9fffa5b2ddcc8b2e0dd14b110fe05c6fe9`; compare from tested candidate: 8 commits / 8 paths, all documentation/project-control. Application/test/canonical data tree unchanged since tested candidate.
- Cloudflare preview exact-head bot comment: Build failed. No combined status checks, workflow runs or PR reviews returned. Preview/independent-review gates remain open.
- WB-DA 13/13 canonical evidence pointers present; qualification warning retained. Six validator warning classes remain substantive/unwaived.

## Session 154 — WB-DA evidence warning and latest candidate (2026-12-01)

- Session 153 owner-run Termux evidence at 05658d01: contract, 20-check/6-warning validator, freshness, five CSV parity, isolated 688-page build and About assertion PASS.
- Follow-on candidate 58a2eaf439ae357683350ba45bae23c3ee7c91ec changes only the validator test file to clarify WB-DA warning wording; exact-SHA runtime validation pending.
- WB-DA canonical evidence pointers: 13/13 present. Source qualification remains: 21-name table vs narrative wording that may imply 22 including KMDA; source capture footer 2025-10-10; identity/listing only, no statewide denominator/current-operational proof.
- PR #15 OPEN/DRAFT/UNMERGED; no current-head status checks, PR workflow runs or submitted reviews; current-head Cloudflare preview unverified.

## Session 153 owner-run exact-candidate validation evidence

- Owner supplied Termux transcript; exact detached worktree SHA: `05658d01e058571797aa2343cf4b06d5f3fb9fab`.
- Exam/cycle contract PASS; data foundation 20 PASS / 6 WARN / 0 FAIL; freshness PASS; static CSV --check all five byte-identical; Jobs build PASS 688 pages, NUMBERS counts match and no dangling relation slugs; generated About-page assertion PASS.
- Evidence class: owner-run local execution, not GitHub Actions CI or independent review. Six warnings remain open; see Session 153 report.
- Current PR #15 HEAD observed `c2d576465b22d62287fec77e54337a80f81a6a66`; later commits are project-control/documentation-only, not a later application validation.
## Session 153 — generator, consumer and trust-boundary evidence

- Report: `docs/project-control/session-reports/SESSION-2026-12-01-153-senior-B2G-1-rollback-snapshot-consumer-disclosure.md`.
- Branch application/test candidate: `05658d01e058571797aa2343cf4b06d5f3fb9fab`; later Data Contract v1 count-only documentation commit: `06f1a96eb54caf6ae0779b7cf71b298261311d3e`.
- Source files reviewed: `app/jobs/_gen/build.mjs` blob `9a3754cff7f6d02178dced5c8b88cb0888d22c44`; `exam-contract.mjs` blob `53863cf78cda16d79158d3929c10476f2271aa8a`; `feeds.mjs` blob `164fd24d22645c6a3c65b11075786570d59eaa8d`; focused contract test blob `fa1520bb765493a64102b81977efeb8f13671e43`; generated About assertion blob `40a9ac931761f1cd43387e23eb3f84bb2558c316`.
- Current snapshot files: `relations.json` blob `15126f62c5949d16818bf230d8bd8d9212abd0c1`; `docs/NUMBERS.json` blob `c4611c9ce4e35dd5e24383f62a30dd05f35aaebb`. Counts recomputed: 35 exams / 0 family HTTPS sources; 348 posts / 12 HTTPS sources; 59 legacy authority edges / 0 verified cycle roles; 7 vacancies / 0 vacancy_post; 238 withheld post_department.
- Source-reviewed generator scope: build deletes/recreates `public/jobs/`; feeds writes vacancies CSV/RSS/sitemap and removes retired Jobs sitemap; static-csv write guard remains dual-flag and five-file scoped. No generator/rollback execution in Session 153.
- No runtime test or generated output assertion has yet passed on the new candidate. Session 151 runtime evidence remains scoped to `1ce43c3...`.

## Session 152 — F15 exporter safety evidence

- Report: `docs/project-control/session-reports/SESSION-2026-12-01-152-senior-B2G-1-F15-exporter-safety-review.md`.
- Exact-candidate `static-csv.mjs --check`: all five CSV projections byte-identical.
- Source-reviewed safeguards: dual-flag write authorization, check/write mutual exclusion, confirmation-only and unknown-argument rejection, five-file write scope, and no feed-generation side effect from importing `csvText`.
- Write mode and rollback were not executed. Rollback/recovery remains open.

## Session 151 — exact-head F03/F07 validation evidence

- Report: `docs/project-control/session-reports/SESSION-2026-12-01-151-senior-B2G-1-F03-F07-exact-head-validation.md`.
- Candidate application/data SHA: `1ce43c36d8c7b52f312878b82c28c1714cb535ab`; later branch head at review: `532963fba8a7952658130e26e37f77b7bb81aece` (control/docs only after candidate).
- Owner-run exact-SHA Termux: four Node syntax checks PASS; focused F03/F07 contract regression PASS; five static CSV projections byte-identical; freshness regression PASS; full data-foundation validator 20 checks PASS / 6 warnings / 0 failures; static build 688 pages PASS; five HTML assertions PASS.
- Warnings and exact limits: see Session 151 report. No Actions CI result inferred.
- Current PR #15 has no returned status checks, workflow runs or independent reviews. Cloudflare failure comment is for older commit `55ff70b`; no current-head preview success evidence.

## Session 150 — F03/F07 implementation evidence

- Contract: `docs/b2g/B2G-1_EXAM_SOURCE_AND_CYCLE_AUTHORITY_CONTRACT_SESSION150_2026-12-01.md`.
- Implementation report and exact detached-SHA validation command: `docs/project-control/session-reports/SESSION-2026-12-01-150-senior-B2G-1-F03-F07-implementation.md`.
- Code candidate: `1ce43c36d8c7b52f312878b82c28c1714cb535ab`.
- Runtime evidence: pending owner-run Termux validation; do not treat implementation source review as a test pass.

## Session 147 — F03 exam source_url consumer compatibility

- 35/35 exam records currently have `source_url: null`.
- `static-csv.mjs` includes source_url in exams.csv; enhanced validator requires field and checks JSON/CSV parity.
- `app/jobs/_gen/build.mjs` does not read `e.source_url`; exam detail pages hardcode “The database holds no official link for the examination itself.”
- Authority-homepage route candidates are explicitly `AUTHORITY_LEVEL_CANDIDATE_ONLY_NOT_EXAM_EVIDENCE`.
- Family-vs-cycle source semantics and conditional HTML link proposal: `docs/b2g/B2G-1_F03_EXAM_SOURCE_URL_CONSUMER_COMPATIBILITY_SESSION147_2026-12-01.md`.
- No code/canonical changes or tests.

## Session 146 — WB-DA 13-row evidence_url proposal

- Proposal CSV/MD: `docs/b2g/B2G-1_WBDA_13_EVIDENCE_URL_PATCH_PROPOSAL_SESSION146_2026-12-01.csv` and companion.
- Exact scope: 13 WB-DA research-added slugs, current null → `https://udma.wb.gov.in/bengali/history`; 8 original-source members and CEO West Bengal excluded.
- Source: `B2G1-EV-WBDA-001`, UDMA official page, captured 2026-12-01, page footer last updated 2025-10-10; exact normalized names in table lines 246–269.
- Source limitations: raw HTML not archived; “21 other” narrative vs 21-row table keeps statewide denominator qualified.
- Exact proposal check: 13 rows/9 columns; all 13 current canonical values null; only proposal documents changed. AWAITING OWNER APPROVAL / NOT APPLIED.
- Report: `docs/project-control/session-reports/SESSION-2026-12-01-146-senior-B2G-1-WBDA-evidence-url-patch-proposal.md`.

## Session 145 — F07 legacy-domain evidence binding

- PSC legacy-domain edges: #2, #4, #8, #10, #12, #26, #29, #31, #33, #39, #49, #56. First-party PSC Important Announcement 122/2024 confirms migration to psc.wb.gov.in; classify wbpsc.gov.in as alias/legacy-host provenance, not a separate authority.
- WBSSC edges #51–54, #58–59: current portal and old site establish same Commission identity and official legacy notice-host use. #51 binds to 2nd SLST(AT) 2025 notice-host scope; #53/#58 remain cycle-unbound; #52/#54/#59 current identity only.
- Ledger final SHA `0eaa2f6cbb35fd6f1d4047c3d7172b8ef9672e86`: 59 rows, 22 bounded identity/cycle/alias dispositions, 22 source URLs, 37 unbound.
- No canonical/code changes. Report: `docs/project-control/session-reports/SESSION-2026-12-01-145-senior-B2G-1-F07-legacy-domain-evidence-binding.md`.

## Session 144 — F07 59-edge cycle/evidence ledger

- Artifact: `docs/b2g/B2G-1_F07_59_EDGE_CYCLE_EVIDENCE_LEDGER_SESSION144_2026-12-01.csv` and companion README.
- 59 rows / 15 columns; 59 unique edge keys; exact one-to-one match to canonical relation membership and roles; zero mismatches.
- 30 evidence artifact pointers verified to exist.
- Four exact first-party source URLs populated for edges 13, 14, 30 and 41; edge 31 marked alias-only without a relationship URL.
- Five bounded rows total; 54 remain `UNBOUND_TO_EXACT_CYCLE_OR_NOTICE`.
- No canonical/code mutation or runtime tests. F07 remains HIGH/OPEN.

## Session 143 — F07 consumer compatibility audit

- Starting SHA: `13fc5903c37ceb70c04b1d57df3cf54b5568c6df`; substantive audit commit: `48aa21a0d0e54e9de18c630d79854c6b6500cf95`.
- `build.mjs` treats every `exam_authority` edge as a conductor for the conduct directory, authority profiles and exam detail pages; relation.role is ignored.
- Validator checks only the legacy relation triple/endpoints and exact parity with `exams.authority_slugs`; no enum, cycle/notice, source or scope validation.
- 59 edges / 35 exam families / 17 distinct linked authority identities; all 59 roles remain `conducting`.
- New audit: `docs/b2g/B2G-1_F07_CONSUMER_COMPATIBILITY_AUDIT_SESSION143_2026-12-01.md`; existing 59-edge matrix and Sessions 123–130 remain source basis.
- Documentation only; no canonical/code mutation or tests. F07 HIGH/OPEN.

## Session 142 — owner-approved 12-row post source_url patch and exact-SHA validation (2026-12-01)

Owner approved the exact 12-row patch and Session 141 field semantics. Data commit `54399477938b8fad95a826f5813cdffc1f35efaf` changes only posts.json/posts.csv, 12 additions/12 deletions each; only the 12 approved JSON source_url fields changed. Exact-SHA owner Termux validation (Node v24.22.3): three syntax checks PASS; all five static CSV projections byte-identical; enhanced validator 18 checks PASS, 6 warnings, 0 failures. Twelve URLs applied; 336/348 remain null. Focused freshness regression not rerun at this SHA; Session 140 PASS remains separate evidence for unchanged code/test. Report: docs/project-control/session-reports/SESSION-2026-12-01-142-senior-B2G-1-approved-post-source-patch-validation.md. No merge/deploy/production/DB/Actions/billing/secret action.

### Session 141 — project-control register integrity

- WORK_REGISTER.csv: corrected four malformed legacy rows' CSV quoting only; no field values/statuses changed. RFC4180-aware parse: 28 data rows, 11 columns, zero malformed rows.
- Report: docs/project-control/session-reports/SESSION-2026-12-01-141-senior-B2G-1-post-source-proposal-revalidation.md.

## Session 141 — post source_url proposal revalidation (2026-12-01)

- Revalidated exact 12 rows in docs/b2g/B2G-1_POST_SOURCE_URL_PATCH_PROPOSAL_2026-12-01.csv against first-party DCRT Memo 1273/CRT, WBBPE Memo 2141/WBBPE/2025/59R-09/2024, WBSSC 2nd SLST(AT) 2025 page / Rules 2025, WBCSC Ads 1/2026, 2/2024, 1/2024, WBSETCL REC/2026/04 and WBHIDCO Memo 2396/HIDCO/Admn-4185/2023.
- WBBPE direct PDF retrieval timed out; official indexed PDF text confirms the post and 13,421 sanctioned posts. Upper Primary's source is statutory Rules, not a live recruitment notice.
- No canonical source_url populated; 12-row patch and source_url semantics remain awaiting owner approval.
- Report: docs/project-control/session-reports/SESSION-2026-12-01-141-senior-B2G-1-post-source-proposal-revalidation.md.

## Session 140 — owner-run freshness runtime evidence (2026-12-01)

- Exact tested commit: `f4d16562055e4e34af0650a0fe85818d1fb4a2de`; branch `senior/b2g-1-data-foundation-2026-12-01`.
- Exact verified blobs: build.mjs `d302eca586d3046525ccf601c8bf87ea0f47729f`; composites.mjs `00b762e531c92c011e52c42245b46d7018e05850`; freshness.mjs `62ed144fe11710c880f1ea69a4d9797941f689da`; focused test `a5ef62bc9a80af86c699c2584736e175f7104147`.
- Owner Termux Node v24.22.3: four syntax checks passed; `node app/jobs/_tests/assert-b2g1-freshness.mjs` => `B2G-1 freshness semantics: PASS`.
- Isolated archive extraction `~/apexia-b2g1-verify-f4d1656`; original stale checkout preserved.
- Report: `docs/project-control/session-reports/SESSION-2026-12-01-140-senior-B2G-1-owner-run-freshness-runtime-validation.md`. This is runtime evidence, not CI/Actions evidence; no Actions run initiated.

## Session 139 — freshness implementation evidence (2026-12-01)

- Current PR branch head at Session 139 documentation completion: `8efc316d87f7e55cb8e21cbb0ff81508aab80a93`; PR #15 OPEN / DRAFT / UNMERGED.
- `app/jobs/_gen/build.mjs` blob `d302eca586d3046525ccf601c8bf87ea0f47729f`.
- `app/jobs/_gen/composites.mjs` blob `00b762e531c92c011e52c42245b46d7018e05850`.
- `app/jobs/_gen/freshness.mjs` blob `62ed144fe11710c880f1ea69a4d9797941f689da`.
- `app/jobs/_tests/assert-b2g1-freshness.mjs` blob `a5ef62bc9a80af86c699c2584736e175f7104147`.
- Implementation distinguishes relations export date, NUMBERS generated timestamp and site build date; explicitly discloses static committed snapshots/no live DB or site monitoring and no snapshot refresh on rebuild; application-window status remains build-date-derived.
- Source-level review only. Exact-current-HEAD Node syntax/regression execution remains NOT RUN; no workflow run or commit status checks found. See `docs/project-control/session-reports/SESSION-2026-12-01-139-senior-B2G-1-freshness-implementation-verification.md`.

## Session 120 — court stenographer evidence (2026-12-01)

- High Court at Calcutta Appellate Side PA/Stenographer Grade-C Employment Notice 2026-RG, 22-02-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/10771. Two shorthand phases; 120wpm, 5m dictation + 45m handwritten transcription; Phase II 120wpm + computer transcription30wpm. Follow-up Notification 10774-R(R&M), 27-11-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12813 confirms Phase-I full marks600 and 01-12-2024 exam.
- City Civil Court Calcutta English Stenographer Group-B Employment Notification 01-2024, 18-06-2024: https://cdnbbsr.s3waas.gov.in/s3ec05882735cbdfd9f810814d17892ae5/uploads/2024/06/2024062176.pdf. English MCQ100 qualifying + dictation/transcription400 + typing100 + PT + computer operation.
- Jhargram Judgeship Employment Notification 01/RC-24, 22-11-2024: https://cdnbbsr.s3waas.gov.in/s3ec05943aa0fcda4ee2901a7de9321663/uploads/2024/11/2024112224.pdf. Grade-II dictation200/typing100/PT30, speeds100/40; Grade-III same marks, speeds80/30.
- Jhargram follow-up Notification 03/RC-24, 11-09-2025: https://cdnbbsr.s3waas.gov.in/s3ec05943aa0fcda4ee2901a7de9321663/uploads/2025/09/2025091221.pdf confirms exam 02-11-2025. Official archive: https://jhargram.dcourts.gov.in/notice-category/recruitments/.

Report: `docs/project-control/session-reports/SESSION-2026-12-01-120-senior-B2G-1-court-stenographer-cycle-audit.md`.

## Session 119 — WBSSC SLST evidence (2026-12-01)

- Official WBSSC recruitment FAQ / 2nd SLST (AT) 2025: https://www.westbengalssc.com/otr/recruitment/ . OMR 60 MCQ, 60 marks, 90 minutes, no negative; academic10 + experience10 + oral interview10 + lecture demonstration10; IX-X and XI-XII only; syllabus/equivalence separately forthcoming.
- Official Gazette Rules 2025, Notification 764-SE/S/10M-03/2025, 29-05-2025: https://www.westbengalssc.com/otr/downloads/notice/RULES_2025_FOR_APPOINTMENT_29_May_2025.pdf . Supersedes 2019 Rules; Upper Primary route distinct (academic10 + TET40 + written25 + oral15 + lecture demo5 + experience5); IX-X and XI-XII 60+10+10+10+10.
- Official WBSSC answer key page: https://www.westbengalssc.com/otr/answerkey/ . Lists preliminary model keys for 11 IX-X and 36 XI-XII subjects.
- Official WBSSC portal separately lists 1st SLST (SPL EDU) 2025 and 1st SLST (NTS) 2025, distinct from 2nd SLST (AT) 2025.

Report: `docs/project-control/session-reports/SESSION-2026-12-01-119-senior-B2G-1-SLST-cycle-and-authority-audit.md`.

## Session 118 — WBMSC first-party advertisement evidence (2026-12-01)

- WBMSC Ad 09/2025, NKDA, 22-09-2025: https://mscwbonline.applythrunet.co.in/ApplicationDoc/09of2025.pdf. 11 post categories; written objective MCQ + Personality Test; combined merit; syllabus expressly to be notified later; no marks/duration/subjects in the advertisement.
- WBMSC Ad 12/2025, Changrabandha Development Authority, 24-11-2025: https://mscwbonline.applythrunet.co.in/ApplicationDoc/12of2025.pdf. AE Civil, SAE Civil, Draftsman; OMR 200 (100 MCQ ×2, −1 wrong, 90m) + Personality Test 40; post-specific syllabus (AICTE degree Civil, AICTE diploma Civil, Draftsman with Madhyamik GK/English/Current Affairs/Maths + AICTE Draftsmanship course).
- WBMSC Draft Ad 14/2025, KMC AE Mechanical: https://mscwbonline.applythrunet.co.in/ApplicationDoc/14of2025.pdf. Explicitly draft and undated; 200+40 and AICTE degree-level Mechanical content are draft only, not final recruitment evidence.

Authority roles: NKDA and Changrabandha Development Authority are employer records; WBMSC conducts; ApplyThruNet is application portal; UDMA is requisition/approval context. Report: `docs/project-control/session-reports/SESSION-2026-12-01-118-senior-B2G-1-WBMSC-authority-advertisement-cycle-audit.md`.

## Session 117 — WBMSC municipal evidence (2026-12-01)

- First-party UDMA Order 127(Law), 03-03-2025: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf. States ULB recruitments are through WBMSC; municipalities/NAAs route requisitions via Director of Local Bodies; municipal corporations/development authorities via UDMA.
- WBMSC Conservancy Mazdoor Advt. 04/2025 official download locator (linked from secondary notice page): https://www.mscwb.org/home/download/Y0Fvd1N6NHRWYk51M3lFeDh3MFRhaGVqTmlCZ1hjekliWitqSmZTK1dTYWtXdU1SZ2F3MzdHdUNMZ3lLR0svcWtScXBKNmZiblYwbTMzdGdaV2d0WjJhYlplOUZGRk9mNHo0NG4wVkJMQkJtQ2pyc2trWU04dlE0dUFucnl0Skk%3D . Browser fetch returned cache miss; URL locator only.
- WBMSC Ad 04/2025 addendum official locator: https://www.mscwb.org/home/download/ZmtRbWdsY1k1UFVWcWxsbWxlWFY1Y2hsbnp1SG9ZaHhsYWduMVoxU2cvenlMaGJhcUs0YmhCK0p1c3BETGYrWVBJYS9pK082eldkRG9vNWZpOWVkZTZCOG00aXVWNzFTcjQ5cko2QjV5T28rZUJVcGpxWDZsVzQ1MzJtUmdCUW0%3D . Browser fetch returned cache miss; URL locator only.
- One-page issuer-authored Ad 04/2025 copy (third-party mirror): https://www.scribd.com/document/905697537/A. Confirms KMC, 675 Conservancy Mazdoor posts, Read and Write qualification, age 18–40, Level 1 ROPA 2019 and duties; no selection stages/marks/syllabus.
- Link index exposing official notice and addendum links: https://www.schools360.in/wbmsc-conservancy-mazdoor-recruitment/.

Secondary closing-date/stage summaries conflict; no final deadline or selection scheme accepted. Report: `docs/project-control/session-reports/SESSION-2026-12-01-117-senior-B2G-1-municipal-2025-source-and-authority-reconciliation.md`.

## Session 116 — WBHRB evidence (2026-12-01)

- WBHRB Staff Nurse Grade-II GNM Advt. R/Staff Nurses, Gr. II/GNM/7/2025 (07-08-2025), issuer-authored notice copy: https://examfinder.in/wp-content/uploads/2025/08/download-wbhrb-5018-staff-nurse-grade-ii-gnm-recruitment-2025-notification.pdf.
- WBHRB Memo 26 (06-01-2026) CBT answer key/shift notice: https://www.scribd.com/document/983516896/notice-695cc3e3ba413-1.
- WBHRB Memo 179 (30-01-2026), CBT scorecard normalized/pro-rated marks out of 85: https://cdn.testbook.com/1769841346977-notice_697cc3e9844bb.pdf/1769841349.pdf.
- WBHRB Memo 278 (16-02-2026), scorecard/interview shortlist follow-up: https://www.scribd.com/document/1005944080/notice-6992bf38772f5.
- WBHRB Pharmacist Grade III Advt. R/Pharmacist Grade III/10/2023 (24-03-2023), academic/experience/interview scheme and conditional preliminary test: https://pharmastuff.org.in/wp-content/uploads/2023/03/WPHRB-Pharmacist-Grade-III-recruitment-Notification.pdf.
- WBHRB official site identifies its own website and notice archive: https://wbhealthprotal.org/ (archive endpoint timed out during retrieval).

All recovered notice PDFs are third-party hosted; first-party archive files remain to be recovered. No canonical source_url assigned. Report: `docs/project-control/session-reports/SESSION-2026-12-01-116-senior-B2G-1-WBHRB-cycle-audit.md`.

## Session 115 — power utility evidence (2026-12-01)

- WBSETCL Employment Notification REC/2026/04, dated 23-11-2026, JE Electrical Gr-II and Office Executive schemes: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf ; official career index https://www.wbsetcl.in/career.php.
- WBSEDCL Notification MPP/2025/04, dated 24-11-2025, JE Electrical Gr-II CBT/PI scheme: https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Website%20Notification%20w.r.t%20Notification%20No.%20MPP-2025-04%20Dt.%2024.11.2025_27_11.pdf.
- WBSEDCL Notification MPP/2017/04, dated 26-04-2017, Office Executive written/CPT/viva scheme: https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Website%20Advertisement.Office%20Executive.Notification%20No.-MPP-2017-04...dt...26.04.2017.pdf.

All three sources are first-party utility domains. Report: `docs/project-control/session-reports/SESSION-2026-12-01-115-senior-B2G-1-power-utility-cycle-and-authority-audit.md`.

## Session 114 — WBSSC non-teaching evidence (2026-12-01)

- 3rd RLST (NT) 2016, Advertisement 01/NT/2016 (third-party-hosted issuer notice): https://www.adda247.com/jobs/wp-content/uploads/sites/7/2021/06/19101126/Notification-NTRLST-2016_final_revised.pdf.
- Kolkata Gazette Notification 727-SE(S), 02-06-2016 amendment to 2009 Non-Teaching Staff Rules (third-party hosted): https://www.wbsschelpdesk.com/info/downloads/rulesNT/NT_Rules_Amendments.pdf.
- Supreme Court of India judgment 2025 INSC 437 corroborating historical Group C/D recruitment and stages: https://www.sci.gov.in/sci-get-pdf/?diary_no=188222024&from=latest_judgements_order&order_date=2025-04-03&type=j.
- Kolkata Gazette Notification 1127-SL/5S/241/2025, 04-08-2025, new Non-Teaching Staff Rules (third-party-hosted Gazette copy): https://govtexamupdate.com/wp-content/uploads/2025/08/WBSSC-Group-C-and-D-Official-Gazette-2025-PDF.pdf. First-party Gazette URL not recovered.

No canonical source_url assigned from mirrors. Report: `docs/project-control/session-reports/SESSION-2026-12-01-114-senior-B2G-1-WBSSC-non-teaching-rules-audit.md`.

## Session 113 — High Court / district judiciary evidence (2026-12-01)

- High Court at Calcutta Notification 6785-RG (01-08-2024), 291 Appellate/Original Side LDA posts, three-phase scheme: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994.
- Notification 8310-R(R&M) (13-09-2024), Phase-I date 29-09-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12338.
- Provisional answer key and confirmation Phase-I held: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12578.
- Notification 306-R(R&M) (15-01-2025) final answer key/results: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/13199.
- Notification 422-R(R&M) (18-01-2025), 2,947 candidates eligible for Phase-II: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/13237.
- City Civil Court Calcutta Employment Notification 02-2025, LDA and Summon Bailiff: https://cdnbbs.s3waas.gov.in/s3ec056915849303a3fe93657587cb9c46/uploads/2025/01/2025012984.pdf.
- City Civil Court Employment Notification 01-2024 Stenographer/Group-D exam date notice: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12397.

Report: `docs/project-control/session-reports/SESSION-2026-12-01-113-senior-B2G-1-high-court-LDA-cycle-audit.md`.

## Session 112 — municipal SAE 2023 evidence (2026-12-01)

WBMSC issuer-authored signed notice copy dated 18-03-2023, Ads 01/2023 SAE Civil (67 KMC posts), 02/2023 SAE Electrical (10) and 05/2023 SAE Mechanical (10): OMR written 200 (100 MCQs × 2, 2h, −1 wrong) + Personality Test 40; final merit combined; AICTE-approved diploma-level branch-specific syllabus; no GK. Third-party mirror: https://blogmedia.testbook.com/blog/wp-content/uploads/2023/04/wbmsc-recruitment-8de961a0.pdf. First-party source URL not recovered; do not set canonical source_url from mirror.

Report: `docs/project-control/session-reports/SESSION-2026-12-01-112-senior-B2G-1-municipal-SAE-2023-scheme-audit.md`.

## Session 111 — municipal Junior Assistant evidence (2026-12-01)

- WBMSC Advt. 1/2022, KMC Junior Assistant (21 posts), issuer-authored notice copy dated 14-03-2022. Notice explicitly defers method/syllabus to later WBMSC website notice. Third-party copy: https://fr.scribd.com/document/567674692/emp-notice-wbmsc-web-03-direct-i-dated-14032022.
- WBMSC Advt. 15/2024, KMC Junior Assistant (200 posts): secondary report identifies offline MCQ written tests on 03/02, 17/02 and 24/02/2024; no verified typing stage/full syllabus. https://jobsandhan.com/mscwb-junior-assistant-answer-key/.

First-party original notice/scheme not recovered. No canonical source_url assigned. Report: `docs/project-control/session-reports/SESSION-2026-12-01-111-senior-B2G-1-municipal-junior-assistant-cycle-audit.md`.

## Session 110 — municipal cycle evidence index (2026-12-01)

- WBMSC Advt. 21/2018, Food Safety Officer (Food Inspector) under KMC: notice says method and syllabus to be notified later; references applicants to Advt. 12/2018 as not needing to reapply. Third-party copy: https://examfinder.in/wp-content/uploads/2016/06/Notification-Municipal-Service-Commission-WB-Food-Safety-Officer-Food-Inspector-Posts.pdf.
- WBMSC Advt. 3/2022, Food Safety Officer under KMC: signed three-page issuer-authored notice copy, 300 OMR + 60 Personality Test. Third-party mirror: https://blogmedia.testbook.com/blog/wp-content/uploads/2022/03/emp_notice_wbmsc_web_5_direct-i_dated-17032022-1-d7f88b0b.pdf.
- WBMSC Advt. 4/2022, Conservancy Mazdoor under KMC: 104 posts; Read & Write ability + time-based Field Test. Third-party aggregator copy: https://www.mysarkarinaukri.com/find/municipal-service-commission-jobs/109176.
- WBMSC Advt. 04/2025, Conservancy Mazdoor under KMC: 675 posts; first-page copy only; selection/syllabus unresolved. https://www.scribd.com/document/905697537/A.
- WBMSC Advt. 05/2025, Paribesh Bandhu under KMC: 64 posts; separate role/duties. 12-page issuer-authored notice copy: https://www.scribd.com/document/1044803165/emp-notice-paribesh-bandhu-advt-no-05-of-2025.
- WBMSC Advt. 11/2020 Mazdoor evidence remains as recorded in Sessions 107/109; separate from 2022 and 2025.

All Session 110 copies are third-party hosted. WBMSC first-party URL not recovered (HTTP 406). Do not populate canonical source_url with mirror URLs. Report: `docs/project-control/session-reports/SESSION-2026-12-01-110-senior-B2G-1-municipal-cycle-separation.md`.

## Session 109 — municipal Food Safety Officer / Conservancy Mazdoor evidence (2026-12-01)

- WBMSC Advertisement No. 3 of 2022, Food Safety Officer under KMC, dated 17-03-2022. Complete signed issuer-authored three-page copy inspected via third-party mirror. Evidence: https://blogmedia.testbook.com/blog/wp-content/uploads/2022/03/emp_notice_wbmsc_web_5_direct-i_dated-17032022-1-d7f88b0b.pdf. First-party original URL not recovered; do not use mirror as canonical source_url.
- WBMSC Advertisement No. 04 of 2025, Conservancy Mazdoor under KMC, dated 14-08-2025. One-page third-party copy only; selection/syllabus pages absent. Evidence: https://www.scribd.com/document/905697537/A. Scheme remains unverified; distinct from 2020.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-01-109-senior-B2G-1-municipal-FSO-cycle-audit.md`.

## Senior Session 93 — ICDS Supervisor 2019 first-party sources

| Evidence | Location / URL | Supports |
|---|---|---|
| PSC Important Announcement No. 95 P.S.C./Con. (12-04-2023) | https://psc.wb.gov.in/Download?param1=An_20230413121946_AnnICDSAWW.pdf&param2=advertisement | Female-only AWW/CW 2019 cycle; written examination results qualify candidates for viva-voce |
| PSC Viva-Voce schedule (03-03-2023) | https://psc.wb.gov.in/Download?param1=20230303124048_SCHEDULE.pdf&param2=advertisement | Exact title and viva-voce stage |
| PSC Notice A-108-P.S.C.(A) (21-08-2024) | https://psc.wb.gov.in/Download?param1=An_20240821144114_ICDS_19.pdf&param2=advertisement | Advt. 08/2019 cycle identity |
| Session 93 ICDS source recheck | docs/b2g/B2G-1_F03_ICDS_SUPERVISOR_2019_SOURCE_RECHECK_SESSION93_2026-12-01.md | Proposed title/scope/stage correction; subject-syllabus limitation |

## Senior Session 93 — Forest Service 2018 first-party source

| Evidence | Location / URL | Supports |
|---|---|---|
| PSC detailed Advertisement 14/2018 — WBFS and WBSFS | https://pscwbapplication.in/pdf18/ad-Recruit-WB-FOREST-SERVICE%26WB-SUB-ORDINATE-FOREST-SERVICE-EXAM18.pdf | Exact combined title, service scope, Preliminary/Main/Personality Test stages, 10 WBFS + 172 WBSFS vacancies |
| Session 93 Forest Service source recheck | docs/b2g/B2G-1_F03_FOREST_SERVICE_2018_SOURCE_RECHECK_SESSION93_2026-12-01.md | Canonical row assessment, exact proposed correction and remaining subject-syllabus limitation |

## Senior Session 93 — KPS authority succession evidence (2026-12-01)

| Evidence | Location / URL | Supports |
|---|---|---|
| West Bengal Act XXIII of 2017, Repealing Act and 01-09-2017 commencement notification | https://wbpar.gov.in/writereaddata/WB%20SC-247_b.pdf | Section 3 statutory transfer of WBSSC processes to PSC West Bengal and PSC execution of remaining process |
| WBAT O.A. 536/2018 judgment (07-09-2018) | https://www.wbat.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf | Advertisement 04/WBSSC/2016; 150-mark written scheme; 18-12-2016 exam; PSC takeover |
| PSC KPS final result (06-10-2018) | https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf | Explicitly says conducted by erstwhile WBSSC and finalized by WBPSC |
| Original KPS detailed advertisement reproduction (secondary) | https://jobslab.in/wp-content/uploads/2016/02/wbssc-KPS16_detailed_adv.pdf | Corroborates Part I subject split, DV and interview; not first-party evidence |
| Session 93 KPS authority succession proposal | docs/b2g/B2G-1_KPS_2016_AUTHORITY_SUCCESSION_SESSION93_2026-12-01.md | Current state, exact candidate edge diff, identity guard and source limitations |

## Senior Session 92 — F07 first-party source recheck (2026-12-01)

| Evidence | Location / URL | Supports |
|---|---|---|
| PSC website migration announcement (01-02-2024) | https://www.psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement | One PSC identity; wbpsc.gov.in is legacy host history |
| P&RD Order 5198-PN/O/III/2E-12/2012 (28-08-2023) | https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf | District-level DLSC framework for GP/PS/ZP recruitment; exact cycle mapping still needed |
| WBSETCL REC/2026/04 career listing and detailed notice | https://www.wbsetcl.in/career.php ; https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf | WBSETCL recruitment/selection for JE Electrical Grade-II and Office Executive |
| WBERC section 86 functions | https://www.wberc.gov.in/objectives_and_functions | Regulatory functions; no recruitment evidence |
| Session 92 evidence addendum | docs/b2g/B2G-1_F07_PRIMARY_SOURCE_RECHECK_SESSION92_2026-12-01.md | Findings, source inspection detail, limitations and next actions |

## Session 91 — F07 role vocabulary and 59-edge inventory (2026-12-01)

| Evidence | Location / URL | Supports |
|---|---|---|
| F07 role vocabulary and edge disposition proposal | `docs/b2g/B2G-1_AUTHORITY_ROLE_VOCABULARY_AND_EDGE_DIFF_PROPOSAL_2026-12-01.md` | Controlled role definitions, cycle/notice-scoped relation contract requirements, complete 35-exam / 59-edge inventory and conservative dispositions; proposal only, no canonical changes. |
| PSC official migration announcement (01-02-2024) | https://psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement | PSC official site migration to `psc.wb.gov.in`; `wbpsc.gov.in` no longer exists. Supports alias/legacy-domain treatment, not two distinct conducting bodies. |
| PSC official Roles and Functions | https://psc.wb.gov.in/Roles_and_Functions.jsp | Describes constitutional and statutory PSC functions, including conducting examinations and recruitment advice; general remit does not prove a specific exam-cycle edge. |
| Session 91 report | `docs/project-control/session-reports/SESSION-2026-12-01-91-senior-B2G-1-F07-role-vocabulary-and-edge-triage.md` | Read-only parse, 59/59 finding, changes/non-changes and next steps. |

## Session 90 — official PSC evidence rechecks (2026-12-01)

| Source | Evidence captured | Limitation |
|---|---|---|
| PSC detailed Advertisement 09/2022: https://psc.wb.gov.in/Download?param1=Cur_20221115120312_Advertisement_PDF_compressed.pdf&param2=advertisement | Exact Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination, 2022 title and service/cadre scope. | Supports the specific 2022 cycle; does not by itself define every generic SAE-like recruitment. |
| PSC detailed Advertisement 13/2024: https://psc.wb.gov.in/Download?param1=Cur_20260425130515_DetailedAdvt132024.pdf&param2=advertisement | 19 post categories and Preliminary Objective → Final Conventional Written → Personality Test stages. | Keep this 2024 cycle distinct from older Miscellaneous cycles. |
| PSC recommendation page: https://psc.wb.gov.in/recommendation.jsp | Confirms combined West Bengal Forest Service and West Bengal Sub-Ordinate Forest Service Examination, 2018 title (Advt. 14/2018). | Original detailed advertisement still needed for exact post coverage. |
| Purulia official notice: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/ | Memo 990 date window and separate Corrigendum Order attachment. | Corrigendum attachment bytes still not retrieved; secondary correction claim not primary evidence. |
| Session 90 report | F03/F07/F16 follow-up, PR state and limitations. | Documentation-only; no runtime/canonical changes.

## Session 89 — official notice and MVI source follow-up (2026-12-01)

| Source | Evidence captured | Limitation |
|---|---|---|
| West Bengal Health & Family Welfare Department, original Memo CMOH/Samiti/990 PDF: https://hr.wbhealth.gov.in/Files/Recruitment%20Notice%20AYUSH%201%202026.pdf | Original memo dated 02-11-2026; applications 05-11-2026–19-11-2026; registration deadline 18-11-2026; BHMS qualification vs BAMS selection-score wording inconsistency. | Does not itself contain the later corrigendum. |
| Purulia District official recruitment index: https://purulia.gov.in/notice_category/recruitment/ | Continues to list Memo 990 dates and a separate CORRIGENDUM ORDER attachment; Memo 1039 is a distinct notice. | Actual linked corrigendum PDF still not retrieved; no conclusion about amendment contents. |
| Secondary Memo 1018 references | Discovery lead that corrigendum dated 06-11-2026 corrects BAMS to BHMS. | Secondary-only; do not treat as primary evidence or canonical approval. |
| PSC official indicative MVI Technical Advt. 18/2024 and 2025 calendar | Confirms Technical and Non-Technical are separate cycles. | Detailed Technical eligibility/scheme still not recovered. |
| Session 89 report | Captures source recovery, limitations, PR status and next actions. | No runtime or canonical-data changes.

## Session 88 — new primary-source evidence (2026-12-01)

| Source | Evidence captured | Limitation |
|---|---|---|
| Purulia District official recruitment index: https://purulia.gov.in/notice_category/recruitment/ | Memo CMOH/Samiti/990 dates 05-11-2026 to 19-11-2026; separate Corrigendum Order attachment; Memo 1039 separately listed 19-11-2026 to 03-12-2026. | Indexed page content available; original PDF/corrigendum bytes not retrieved in browser. Do not infer full corrigendum content. |
| Purulia official notice page: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/ | Memo 990 notice identity. | Direct page fetch failed during this session. |
| PSC official Indicative Advertisement 18/2024: https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement | Explicit direct recruitment to Motor Vehicle Inspector (Technical), Transport Department, date 31-12-2024. | Indicative ad only; detailed eligibility/scheme not established. |
| PSC official 2025 recruitment calendar: https://www.psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement | Separately lists MVI Non-Technical Advt 17/2024 and MVI Technical Advt 18/2024 with different screening dates. | Calendar does not replace detailed advertisement/scheme. |
| Session 88 report and F16 disposition | Record exact review, consumer impact and un-applied correction proposal. | F16 remains open; no canonical mutation. |

## Session 87 — F16, F03, F07 and WB-DA evidence additions

| Evidence | What it establishes | Limitation |
|---|---|---|
| Official Purulia recruitment category: https://purulia.gov.in/notice_category/recruitment/ | Memo CMOH/Samiti/990 runs 05-11-2026 to 19-11-2026; separate Memo 1039 runs 19-11-2026 to 03-12-2026. | Original PDF and linked corrigendum timed out; public_state semantics still require contract decision. |
| Official UDMA Development Authority Information: https://udma.wb.gov.in/Main/development_authorites | Lists 21 Development Authorities; all 13 research-added WB-DA authority names match entries. | Evidence URLs remain null in canonical relations until approved patch. |
| PSC official SAE Advertisement 09/2022 and scheme: https://psc.wb.gov.in/Download?param1=Cur_20221115120312_Advertisement_PDF_compressed.pdf&param2=advertisement and https://psc.wb.gov.in/Download?param1=20221205164746_09_2022SYBwithAdden.pdf&param2=advertisement | Junior Engineer exam title and written/interview scheme. | Does not itself authorise a canonical cycle split. |
| PSC official MVI Non-Technical syllabus and 2024 Technical advertisement index: https://psc.wb.gov.in/Download?param1=20200306164417_MVI-Syllabus.pdf&param2=advertisement and https://psc.wb.gov.in/notification_announcement.jsp | Separate 2019 Non-Technical and 2024 Technical cycles. | Detailed 2024 Technical notice still needs capture. |
| PSC ICDS recommendation: https://psc.wb.gov.in/Download?param1=20240412162452_ICDSpromo2.pdf&param2=advertisement | Female Only examination for AWWs/CWs, 2019. | Full scheme/stage mapping still requires review. |
| PSC KPS result: https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf | KPS Recruitment Examination 2016 conducted by erstwhile WBSSC and finalized by WBPSC. | Original WBSSC advertisement/scheme and Tribunal judgment capture still required. |
| PSC Miscellaneous Services detailed Advertisement 13/2024: https://psc.wb.gov.in/Download?param1=Ad_20260425125928_Detailed_Advt_13_2024.pdf&param2=advertisement | 19 post categories and three examination stages. | Current generic exam record requires cycle-specific correction proposal. |
| PSC Forest Service official material: https://psc.wb.gov.in/Download?param1=20191212101332_2728026.pdf&param2=advertisement | Official title includes WB Forest Service and WB Sub-Ordinate Forest Service. | Exact post mapping still needs original advertisement review. |
| Co-operation Department, P&RD, WBERC, WBSETCL, WBSEDCL and Calcutta High Court official sources listed in Session 87 report | Support F07 role distinctions: statutory Commission scope, district selection committees, regulator vs employer, separate power-company recruitment cycles and application portal. | Controlled role vocabulary/cycle scoping not yet owner-approved; no relation edits. |
| Session 86/87 reports | Preserve runtime handover and read-only review. | Session 86 is explicitly reconstructed from owner-provided handover. |

## Session 85 — co-operative recruitment statutory scope

| Evidence | What it establishes | Limitation |
|---|---|---|
| WBCS Act, 2006, official consolidated PDF: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Act%202006.pdf | Sections 4, 94, 134A–134C and Fifth Schedule: Commission scope; named CCE categories; Chapter XIIIA overriding effect. | Does not identify the employer behind five generic post rows. |
| WBCS Rules, 2011, official consolidated PDF: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf | Rules 104A/105/106 and Appendix groupings/selection procedures. | Does not prove a specific post's cadre or employer. |
| *Sk. Rajibul Islam & Ors. v. State of West Bengal & Others*, WPA 2023/2026, 09-07-2026: https://indiankanoon.org/doc/123413187/ | Calcutta High Court's fact-specific holding that Chapter XIIIA overrides Section 94 for respondent CCE recruitment. | Must verify each employer's CCE status; do not generalize without legal review. |
| Session 85 report: `session-reports/SESSION-2026-12-01-85-senior-B2G-1-cooperative-recruitment-statutory-scope.md` | Detailed findings and no-mutation disposition. | Six post rows remain UNTRACED. |

## Session 84 evidence additions

| Evidence | Purpose / status |
|---|---|
| Original M1b commit `dab028c1a04bbfcf51ca3ceec5be45cc7654ebaa` — committed `registers.csv` | Confirms legacy members arrays use JSON spacing after commas; four rows and member ordering match current source. |
| `docs/m4/evidence/reconciliation/regen_public_posts.py` | Documents legacy `m1c_exports.cell()` using Python `json.dumps(..., ensure_ascii=False)`; original source file is absent from current tree. |
| Exporter and validator at code SHA `695eda0cca629964ad060b9a8d5fad247f004c83` | Corrected legacy JSON spacing and exact serializer regression assertion; runtime verification pending. |
| `docs/project-control/session-reports/SESSION-2026-12-01-84-senior-B2G-1-legacy-register-csv-serializer.md` | Full findings, commit list, limitations and next action. |

## Session 83 evidence additions

| Evidence | Purpose / status |
|---|---|
| Original WBSSC Special Education Teacher notice, Memo 1702/7002/CSSC/ESTT/2025, 09-09-2025 | First-party source for Upper Primary/Secondary/Higher Secondary (Classes V-X or V-XII); generic post remains REVIEW_REQUIRED due separate WBBPE primary stream. |
| `docs/project-control/session-reports/SESSION-2026-12-01-83-senior-B2G-1-original-special-education-source-and-pinned-validation.md` | Session 83 evidence, exact overlay pin and next actions. |

## Session 81 authority-role patch proposal

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_AUTHORITY_ROLE_PATCH_PROPOSAL_2026-12-01.md` | Candidate controlled role vocabulary and exact high-risk relation dispositions for coop-bank, KPS, GP/PS, power JE/OE and High Court portal edges; NOT APPLIED pending owner approval. |

## Session 81 exam content patch proposal

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_EXAM_CONTENT_PATCH_PROPOSAL_2026-12-01.md` | Exact evidence-backed proposal for six PSC exam content/cycle corrections (F03 HIGH); NOT APPLIED pending owner approval, cycle model and authority-role vocabulary. |

## Session 81 post source_url proposal

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_POST_SOURCE_URL_PATCH_PROPOSAL_2026-12-01.md` and `docs/b2g/B2G-1_POST_SOURCE_URL_PATCH_PROPOSAL_2026-12-01.csv` | Exact 12-row proposed source_url patch from VERIFIED sources; owner approval and v1 source_url contract approval required; NOT APPLIED. |

## Session 82 evidence additions

| Evidence | Purpose / status |
|---|---|
| Official WBBPE notice index — https://wbbpe.wb.gov.in/pages/notice.aspx | Primary-school Special Education Teacher recruitment notices (15-09-2025 and subsequent 12-03-2026 verification/interview notice). |
| Official WBCSSC follow-up — https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_Special_Education_Teacher_2_November_2026.pdf | Confirms separate 1st SLST 2025 Special Education Teachers recruitment and cites original 09-09-2025 notice; exact level mapping remains pending. |
| `docs/b2g/B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md` | Updated special-education row with first-party stream evidence and unresolved canonical mapping. |
| `docs/project-control/session-reports/SESSION-2026-12-01-82-senior-B2G-1-special-education-source-adjudication.md` | Session 82 findings, limits and next action. |

## Session 81 evidence additions

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md` | Six PSC-linked exam content/cycle discrepancies with first-party evidence. |
| `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv` | 16 external source records for internal-untraced posts: 12 VERIFIED, four REVIEW_REQUIRED. |
| `docs/b2g/B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md` | Eleven remaining internal-untraced posts with no external source record, triaged. |
| `docs/project-control/session-reports/SESSION-2026-12-01-81-senior-B2G-1-external-source-and-content-audit.md` | Session 81 full handover and open actions. |

## Session 80 remaining post provenance triage

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md` | Explicit triage of the 11 remaining internal-untraced posts: six co-operative roles, four composite/alias/scope issues, and one unverified ML Engineer role. All remain unresolved; no canonical changes. |

## Session 80 external post-source additions — 2026-12-01

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv` | Ten official external sources for posts still untraced in the historical corpus: three Child Helpline, four school-teaching and three college-service roles; 17/27 internal-untraced remain without external evidence. |

## Session 80 PSC exam content evidence additions — 2026-12-01

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md` | Primary-source review of 12 PSC-linked exam records; six cycle/title/stage/subject/post mismatches or omissions identified; no canonical edits. |

## Session 80 vacancy/post evidence additions — 2026-12-01

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_VACANCY_POST_RECONCILIATION_2026-12-01.md` | All seven official notice pages; 12 candidate vacancy_post edges across five vacancies; seven possible new post identities; two unreadable attachments; post-department conflicts; stale public_state analysis. |
| Official CMOH/Samiti/1039 PDF | Four Purulia Health posts and District Level Selection Committee: `https://hr.wbhealth.gov.in/Files/Recruitment%20Notification_2_RBSK.pdf`. |
| Official CMOH/Samiti/990 PDF | Eight Purulia AYUSH posts and District Level Selection Committee: `https://hr.wbhealth.gov.in/Files/Recruitment%20Notice%20AYUSH%201%202026.pdf`. |
| Official Bankura/Purulia recruitment pages | Notice titles and date windows; see vacancy reconciliation report. |

## Session 80 evidence additions — 2026-12-01

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_SOURCE_LINEAGE_AUDIT_2026-12-01.md` | 35 exam internal source-row references; 321 traced / 27 untraced post provenance; WB-DA semantics; department population distinctions; F15 status. |
| `docs/b2g/B2G-1_EXAM_SOURCE_ROUTE_CANDIDATES_2026-12-01.csv` | 59 exam-authority edges with authority-level URL candidates; not exam-specific verification. |
| `docs/b2g/B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md` | Primary-source review of coop-bank, gp-ps, power and High Court portal role misassignments; no canonical edge changes. |
| `docs/b2g/evidence/wbda-udma-source-2026-12-01.json` | Official UDMA enumerated 21-name source extraction; all current WB-DA names match; count/currentness qualification preserved. |
| `app/jobs/_gen/static-csv.mjs` | Guarded five-static-CSV exporter; read-only --check by default; owner runtime check pending. |
| `app/jobs/_tests/assert-b2g1-data-foundation.mjs` | Enhanced internal lineage, WB-DA and all-conducting role warnings; owner runtime check pending. |
| `docs/b2g/B2G-1_SESSION80_TERMUX_HANDOVER.md` | Minimal three-file overlay and copyable read-only Termux validation command. |

## Session 80 evidence additions — 2026-12-01

| Evidence | Purpose / status |
|---|---|
| `docs/b2g/B2G-1_SOURCE_LINEAGE_AUDIT_2026-12-01.md` | 35 exam internal source-row references; 321 traced / 27 untraced post provenance; WB-DA semantics; department population distinctions; F15 status. |
| `docs/b2g/B2G-1_EXAM_SOURCE_ROUTE_CANDIDATES_2026-12-01.csv` | 59 exam-authority edges with authority-level URL candidates; not exam-specific verification. |
| `docs/b2g/B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md` | Primary-source review of coop-bank, gp-ps, power and High Court portal role misassignments; no canonical edge changes. |
| `docs/b2g/evidence/wbda-udma-source-2026-12-01.json` | Official UDMA enumerated 21-name source extraction; all current WB-DA names match; count/currentness qualification preserved. |
| `app/jobs/_gen/static-csv.mjs` | Guarded five-static-CSV exporter; read-only --check by default; owner runtime check pending. |
| `app/jobs/_tests/assert-b2g1-data-foundation.mjs` | Enhanced internal lineage, WB-DA and all-conducting role warnings; owner runtime check pending. |
| `docs/b2g/B2G-1_SESSION80_TERMUX_HANDOVER.md` | Minimal three-file overlay and copyable read-only Termux validation command. |

## B2G-1 Session 78 — six-download export audit (2026-12-01)

| Evidence | Location | Supports |
|---|---|---|
| Six-download inventory | `app/jobs/_gen/build.mjs` | Authorities, exams, posts, notices, registers and vacancies are the public CSV downloads |
| Notices/registers projections | `public/data/jobs/notices.json`, `notices.csv`, `registers.json`, `registers.csv` | 7 notices match in row order (no public stable ID); 4 register rows match, including parsed members arrays |
| Vacancy generator | `app/jobs/_gen/feeds.mjs` pure `vacancyRows()` / `buildVacanciesCsv()` | Reconstructed output matches committed vacancies.csv byte-for-byte; write/delete `generate()` not called |
| Expanded validator | `app/jobs/_tests/assert-b2g1-data-foundation.mjs` | Checks all six downloads without writing outputs |
| Expanded fixtures | `app/jobs/_tests/fixtures/b2g1-data-foundation.json` | Projection omissions, newline normalization, JSON array cells and positional notice parity |
| Session 78 report | `session-reports/SESSION-2026-12-01-78-senior-B2G-1-six-download-audit-and-validator-expansion.md` | Exact counts, safety boundary, F15 and required runtime rerun |

## B2G-1 Session 77 — export-contract audit and validator correction (2026-12-01)

| Evidence | Location | Supports |
|---|---|---|
| Exact source snapshot | `d8cad70001b9a48d4de221022497d0d78c292a06` | Data/CSV snapshot audited without writes |
| Historical M1b export commit | `dab028c1a04bbfcf51ca3ceec5be45cc7654ebaa` | JSON and CSV files first committed together; 41 raw exam differences already present |
| Legacy serializer / post projection | `docs/m4/evidence/reconciliation/regen_public_posts.py` | Explicit four-column posts CSV projection and legacy `cell()` line-joining behavior |
| Consumer map | `app/jobs/_gen/build.mjs`; `app/jobs/pages/search.js`; `app/jobs/_gen/feeds.mjs` | Pages/search read JSON-derived data; CSVs are download artifacts; feeds generator only creates vacancies.csv/RSS/sitemap |
| Independent parity audit | Session 77 report | 268/268 authorities, 35/35 exams, 348/348 posts; zero residual differences under projection + cell() |
| Corrected validator and fixtures | `app/jobs/_tests/assert-b2g1-data-foundation.mjs`; `app/jobs/_tests/fixtures/b2g1-data-foundation.json` | Explicit ordered projections and legacy cell() checks; corrected runtime rerun pending |
| Session 77 report | `session-reports/SESSION-2026-12-01-77-senior-B2G-1-export-contract-audit-and-validator-correction.md` | Full source lineage, historical reconciliation, safety boundary and next action |

## B2G-1 Session 76 — exact-snapshot execution evidence (2026-12-01)

| Evidence | Location | Supports |
|---|---|---|
| Pinned repository snapshot | `d8cad70001b9a48d4de221022497d0d78c292a06` | Exact ZIP archive downloaded and integrity-tested; local Termux execution target |
| Fixture-only execution | `node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only` | PASS on Node.js v24.22.3 |
| Full offline execution | `node app/jobs/_tests/assert-b2g1-data-foundation.mjs` | BLOCKED — 8 passed, 4 warnings, 16 failures; complete interpretation in Session 76 report |
| Session 76 report | `docs/project-control/session-reports/SESSION-2026-12-01-76-senior-B2G-1-exact-snapshot-validation.md` | Runtime, exact results, independent header/difference inspection, safety and next actions |

## B2G-1 Session 75 — validator and contract design (2026-12-01)

| Evidence | Location | Supports |
|---|---|---|
| Offline validator | `app/jobs/_tests/assert-b2g1-data-foundation.mjs` | Read-only identity, edge, endpoint, date, notice join, register membership and JSON/CSV parity checks; execution not yet verified |
| Regression fixtures | `app/jobs/_tests/fixtures/b2g1-data-foundation.json` | Synthetic CSV quoting/multiline, malformed quote and calendar-date cases |
| Validator runbook | `docs/b2g/B2G-1_OFFLINE_VALIDATION.md` | Command, safety, coverage and evidence requirements |
| Proposed v1 data contract | `docs/b2g/B2G-1_DATA_CONTRACT_V1.md` | Current entity/CSV inventory, compatibility/versioning and provenance rules; design only, not approved |
| Session 75 report | `docs/project-control/session-reports/SESSION-2026-12-01-75-senior-B2G-1-offline-validator-implementation.md` | Implementation scope, exact execution limitation and disposition |

## B2G-1 Session 74 row-level audit — 2026-12-01

| Evidence | Location | Supports |
|---|---|---|
| B2G-1 row-level audit | docs/b2g/B2G-1_ROW_LEVEL_AUDIT_2026-12-01.md | Exact ID/edge checks, notice-key joins, CSV/JSON parity results, post lineage qualifications, register and department discrepancies |
| B2G-1 updated reconciliation | docs/b2g/B2G-1_DATA_FOUNDATION_RECONCILIATION.md | Full audit addendum and current B2G-1 disposition |
| B2G-1 updated findings | docs/b2g/B2G-1_DATA_FOUNDATION_FINDINGS.csv | F-11 exam CSV parity and F-12 register denominator blockers |
| Session 74 report | docs/project-control/session-reports/SESSION-2026-12-01-74-senior-B2G-1-row-level-audit.md | Work performed, exact results and safety boundary |

## B2G-1 data foundation evidence — 2026-12-01

| Evidence | Location | Supports |
|---|---|---|
| B2G-1 data foundation reconciliation | `docs/b2g/B2G-1_DATA_FOUNDATION_RECONCILIATION.md` | Observed data contracts, relationship counts, row-level integrity scan and unresolved data-model gaps |
| B2G-1 finding register | `docs/b2g/B2G-1_DATA_FOUNDATION_FINDINGS.csv` | Ten actionable data foundation findings |
| B2G-1 acceptance plan | `docs/b2g/B2G-1_ACCEPTANCE_PLAN.md` | Objective deliverables and exit gates |
| Exact source datasets | `public/data/jobs/{authorities,exams,posts,registers,relations,notices}.json` at B2G-0 base SHA | Read-only data population and relation endpoints |
| B2G-1 session report | `docs/project-control/session-reports/SESSION-2026-12-01-73-senior-B2G-1-data-foundation-inventory.md` | Source recovery, findings, scan results, scope and next actions |

## B2G-0 blueprint and reconciliation evidence — 2026-12-01

| Evidence | Location | Supports |
|---|---|---|
| Owner-supplied Jobs Grand Blueprint | Conversation upload: `05_GRAND_BLUEPRINT_JOBS (1).pdf` (13 pages) | Product IA, source universe summary, trust model, UX, watchdog proposal, data model, performance targets and M1–M9 plan |
| B2G-0 reconciliation | `docs/b2g/B2G-0_BLUEPRINT_ADOPTION_AND_REPOSITORY_RECONCILIATION.md` | Full blueprint-to-repository mapping, unresolved denominators and architecture/safety discrepancies |
| B2G-0 acceptance | `docs/b2g/B2G-0_ACCEPTANCE.md` | Documentation-only acceptance decision and scope limits |
| Repository base | `senior/m5-b2f-acceptance-2026-11-29` @ `6caed65ead9599740e3024f808a75fb2370aae56` | Exact source tree reviewed for B2G-0 |
| B2G-0 session report | `docs/project-control/session-reports/SESSION-2026-12-01-72-senior-B2G-0-blueprint-adoption-and-reconciliation.md` | Session actions, evidence, limitations and next action |

# Evidence Index

This index is a navigation aid. Historical findings remain in their immutable source documents; new source records must point to the exact evidence and date.

## Repository and audit records

| Evidence | Location / URL | Supports |
|---|---|---|
| Live M5 development branch | https://github.com/eduapexia-hub/apexia/tree/jobs/m5-primary-recovery | Development files and exact current branch |
| Current M5 HEAD | https://github.com/eduapexia-hub/apexia/commit/ddfc33119c7bf4c5dc5d22316a4944a926067172 | Verified development HEAD at the J-SOURCE-002 merge checkpoint (2026-11-26); later Session 10 control updates are recorded in the session archive |
| Independent M5 audit PR | https://github.com/eduapexia-hub/apexia/pull/1 | Immutable audit dossier; open/unmerged at bootstrap |
| Audit README | `docs/audits/M5-independent-audit/README.md` at `55924701ece555411c59841dba9770cd59bc0558` | Population distinction and overall verdict |
| Audit detailed findings | `docs/audits/M5-independent-audit/03_DETAILED_TECHNICAL_FINDINGS.md` | 23 findings including source-universe and exam provenance gaps |
| Audit source coverage | `docs/audits/M5-independent-audit/05_SOURCE_COVERAGE_AND_AUTHORITY_AUDIT.md` | 268 /145 /62 populations, reader dispositions |
| Audit pagination | `docs/audits/M5-independent-audit/06_PAGINATION_AND_DISCOVERY_AUDIT.md` | S3WaaS, WP, WBCSC completeness |
| Audit classifier | `docs/audits/M5-independent-audit/07_CLASSIFICATION_AND_DATA_QUALITY_AUDIT.md` | Ground-truth and metrics gap |
| Audit persistence | `docs/audits/M5-independent-audit/08_PERSISTENCE_AND_INTEGRATION_AUDIT.md` | In-memory contract; deployed schema not inspected |
| Audit acceptance | `docs/audits/M5-independent-audit/09_TESTING_AND_ACCEPTANCE_EVIDENCE.md` | 211 tests on exact earlier SHA and bounded proof |
| Audit roadmap | `docs/audits/M5-independent-audit/11_REMEDIATION_AND_RECOMMENDED_ROADMAP.md` | Dependency-ordered remediation plan |

## Existing canonical project data

| Path | Current observation | Use |
|---|---|---|
| `public/data/jobs/authorities.json` | 268 identity rows, no parser field; null host/source_url counts in CURRENT_STATE | Identity corpus to reconcile, not final complete source map |
| `public/data/jobs/authorities.csv` | CSV export of authority records | Cross-check only |
| `docs/f1/conducts_only.csv` | 28 role-labelled authorities | Existing exam-conducting candidate list |
| `docs/f1/publishes_only.csv` | 240 role-labelled authorities | Existing residual authority list |
| `public/data/jobs/exams.json` | 35 rows; all source_url null | Exam research leads, not officially verified catalogue |
| `docs/f1/syllabus_completeness.csv` | 35 rows, recorded topic gaps | Syllabus backlog input |
| `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` | 62 reconstructed assignment rows | M5 engineering worklist only |
| `docs/m5/evidence/register_source/P4_PARSE_READINESS.md` | 145 historical hosts | Historical reader readiness snapshot |

## Official directory discovery leads (checked 2026-11-25)

| Directory | URL | What it reports | Limitation / use |
|---|---|---:|---|
| IGOD — West Bengal Departments | https://igod.gov.in/sg/WB/E003/organizations | 53 results | Official national directory discovery index; each link still needs first-party verification |
| IGOD — West Bengal Districts | https://igod.gov.in/sg/WB/E042/organizations | 23 results | Cross-check against WB State Portal and actual district sites |
| IGOD — Boards / Undertakings | https://igod.gov.in/sg/WB/E011/organizations | 21 results | Discovery lead; individual entity and recruitment roles require proof |
| IGOD — Statutory / Autonomous Bodies | https://igod.gov.in/sg/WB/E051/organizations | 18 results | Discovery lead; categories can overlap with departments/boards |
| WB Government — Departments | https://wb.gov.in/government-departments.aspx | Listed department names | State portal index differs in structure from IGOD |
| WB Government — alternate department index | https://wb.gov.in/government-departments-page.aspx | Separate list/labels | Reconcile differences; do not select by apparent freshness alone |
| WB Government — Districts and Local Government | https://wb.gov.in/government-district-and-localgovt.aspx | District links | Page freshness and destination links must be checked |
| WBSCHE — Universities | https://wbsche.wb.gov.in/universities | State, private, deemed and departmental-purview university lists | Category/purview counts need reconciliation with other official higher-education pages |
| Banglar Uchchashiksha — Statistics | https://banglaruchchashiksha.wb.gov.in/statistics | Reports 57 universities across stated categories | Category basis differs; do not simply add or assume equivalence |

Directory counts are dated discovery evidence, not a complete source universe. IGOD pages were returned by search with counts but some direct page opens timed out during this session. A junior must reproduce page counts and capture rows before treating them as verified source evidence.

## Test evidence

| Test record | Evidence |
|---|---|
| M5 full suite | Workflow 45579528522, commit `5a63b1ec60efd0ba5731af57358a314fe0cf5a8`, 211 tests; do not attribute to 362ca593 |
| FA-005 capture | Workflow 45579037204; confirms the captured P4 Bidhannagar route was a civic notice article, not a recruitment route |
| Latest candidate gate | Not run on exact current HEAD in the reviewed evidence |

## Fresh evidence rules

- Store every new task's row-level data in its own folder under `docs/project-control/evidence/<TASK-ID>/`.
- Include capture date, official URL, excerpt/page/selector and hash for saved raw captures.
- Never keep only screenshots where a URL and source text can be retained safely.
- Avoid storing sensitive data, tokens or unnecessary personal information.


## Official department-index preflight — 2026-11-25

These are current discovery links for the bounded J-SOURCE-001 assignment. The search-indexed content surfaced the IGOD page with **53 results** and surfaced both WB Government department indexes. This preflight is not the junior's row-level capture and must not be treated as a verified reconciliation.

| Source | Official URL | Preflight observation | Required next step |
|---|---|---|---|
| IGOD — West Bengal departments | https://igod.gov.in/sg/WB/E003/organizations | 53 results surfaced on 2026-11-25 | Reopen the actual page; extract all entries and link destinations with dated evidence |
| WB Government department index A | https://wb.gov.in/government-departments.aspx | Page surfaced with department names; labels/order differ from index B | Capture every row and reconcile names/combined portfolios |
| WB Government department index B | https://wb.gov.in/government-departments-page.aspx | Page surfaced with a separately structured department list | Capture every row and reconcile names/combined portfolios |

No counts from the two WB pages are asserted here. No role, recruitment route, identity match or official-site destination is adjudicated by this preflight.

## 2026-11-26 — Latest verified repository and evidence additions

### Latest development branch / Cloudflare
- Development branch at start of Session 08: 8943cfb4f375066f7242d681bbcf06dee228958b.
- Cloudflare Pages check on that exact commit: completed successfully, title “Deployed successfully”: https://github.com/eduapexia-hub/apexia/commit/8943cfb4f375066f7242d681bbcf06dee228958b/checks
- Commit preview: https://513bfe61.apexiawb.pages.dev
- Branch preview: https://jobs-m5-primary-recovery.apexiawb.pages.dev
- Scope: branch preview only; production status is not established.

### New direct public GET capture evidence
| Commit / run | Evidence path | Session 08 observation |
|---|---|---|
| 31b756d697f177649cda2f92e04b21a0a748569d / run 45691273613 | docs/m5/evidence/custom_host_captures/run-45691273613-fa005/ | Bidhannagar P4 route is a civic/property-tax notice page; separate Notice navigation route remains unverified |
| 2f77228c4f647cf16b56bfe9b9afc61a2b02763c / run 45691273691 | docs/m5/evidence/custom_host_captures/run-45691273691/ | WBCSC and WBMSC pages captured; SHG historical archive; Siliguri robots cross-origin redirect blocked |
| c9ae801533360a35e7af7c514c67ab5137b71501 / run 45691273663 | docs/m5/evidence/wordpress_host_captures/run-45691273663/ | Seven WordPress assignments probed; includes robots, route, and public REST index/type captures where permitted |

Capture manifests:
- docs/m5/evidence/custom_host_captures/run-45691273613-fa005/manifest.json
- docs/m5/evidence/custom_host_captures/run-45691273691/manifest.json
- docs/m5/evidence/wordpress_host_captures/run-45691273663/manifest.json

These commits contain evidence only; they do not certify reader profiles, family assignments, complete pagination or Stage 1 publication.

### Further official directory discovery leads (checked 2026-11-26)
| Directory | URL | Surfaced result / role | Limitation |
|---|---|---|---|
| IGOD — West Bengal Boards / Undertakings | https://igod.gov.in/sg/WB/E011/organizations | 21 results surfaced | Junior must reproduce live count, capture every row and verify first-party destinations |
| WB Government — Government Directories | https://wb.gov.in/government-directories.aspx | Includes Corporations/Boards section | Category and entry overlap with IGOD must be reconciled; not a complete authority count |

J-SOURCE-002 is the bounded follow-up discovery task and must not modify the canonical 268-row identity file.


## J-SOURCE-002 — Boards / Undertakings (reviewed 2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| Merged junior evidence PR | https://github.com/eduapexia-hub/apexia/pull/4 | 21-entry bounded IGOD Boards / Undertakings submission; merged at `ddfc33119c7bf4c5dc5d22316a4944a926067172` |
| Junior evidence README | `docs/project-control/evidence/J-SOURCE-002/README.md` | Method, denominator, destination outcomes, route findings and limitations |
| Junior CSV | `docs/project-control/evidence/J-SOURCE-002/BOARD_UNDERTAKING_DISCOVERY.csv` | 21 direct IGOD entries; original submission snapshot; senior WBIIDC adjudication is in the separate review addendum |
| Capture manifest | `docs/project-control/evidence/J-SOURCE-002/captures/manifest.json` | 15 retained capture records, request outcomes, timestamps and hashes |
| Senior review | `docs/project-control/evidence/J-SOURCE-002/SENIOR_REVIEW.md` | Acceptance boundary, WBIIDC/WBIDC adjudication, WBTC distinction, date caveat and residuals |
| WBIIDC official profile | https://wbiidc.wb.gov.in/profile | Statutory WBIIDC identity; checked 2026-11-26, page last updated 2026-04-18 |
| Government of WB Silpa Sathi Help Desk | https://trainingss.wb.gov.in/helpdesk | Separate WBIDC and WBIIDC service entries and different officers; checked 2026-11-26 |
| WBIDC first-party memorandum | https://www.wbidc.com/assets/doing_business/Memorandum.pdf | Identifies `www.wbidc.com` as West Bengal Industrial Development Corporation Ltd.; document dated 2017-08-17 |
| WBTC official portal | https://wbtconline.in/home | Portal page identifies West Bengal Transport Corporation as a Government of West Bengal undertaking; checked 2026-11-26 |

The official sources above support the senior identity distinction only. They do not authorize canonical data changes or source-family assignments.


## J-SOURCE-003 — Statutory / Autonomous Bodies (READY 2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| IGOD Statutory / Autonomous Bodies discovery lead | https://igod.gov.in/sg/WB/E051/organizations | Surfaced 18 results in the 2026-11-26 discovery index; junior must reproduce the live count and capture the exact current set |
| Task packet | `docs/project-control/JUNIOR_TASKS.md` — J-SOURCE-003 | Bounded scope, exact starting SHA, allowlist, schema, evidence and acceptance rules |
| Junior working branch | `work/junior-m5-J-SOURCE-003` at `6278e65f4ea61181cd89db4b814994b060aa8af4` | Isolated execution base; no canonical or shared-contract changes permitted |

This batch is independent of B0 and does not close the official-source universe. It must compare with J-SOURCE-001, J-SOURCE-002 and the 268-row corpus without re-auditing or editing those accepted submissions.


## J-SOURCE-003 — Statutory / Autonomous Bodies (reviewed and merged 2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| Merged junior evidence PR | https://github.com/eduapexia-hub/apexia/pull/5 | Bounded 18-entry IGOD E051 submission; merged at `56d85cd127a41dfea307d94be6c065db01cd7056` |
| Junior evidence README | `docs/project-control/evidence/J-SOURCE-003/README.md` | Original method, denominator, destination outcomes, route findings and limitations |
| Junior CSV | `docs/project-control/evidence/J-SOURCE-003/STATUTORY_AUTONOMOUS_DISCOVERY.csv` | Immutable 18-row submission snapshot; no canonical changes |
| Capture manifest | `docs/project-control/evidence/J-SOURCE-003/captures/manifest.json` | 23 records; 5 fetch successes, 12 tool errors, 1 unlinked card; date/time limitation |
| Senior review | `docs/project-control/evidence/J-SOURCE-003/SENIOR_REVIEW.md` | Independent schema/hash checks, NKDA identity adjudication, supplemental first-party route evidence and unresolved limitations |
| IGOD E051 directory | https://igod.gov.in/sg/WB/E051/organizations | 18 direct Statutory / Autonomous Bodies entries checked 2026-11-26 |
| ADDA recruitment notice | https://addaonline.in/memo-no-addadgpestt1102199302025495-dated-13-04-2025/ | Historical direct contractual recruitment for two Junior Assistant Planners |
| IPGME&R notice route | https://ipgmer.gov.in/notice_tender | First-party advertisements, applications and interview results |
| M. R. Bangur notice route | https://mrbangurhospital.org/notice.php | First-party Recruitment category and Senior Resident advertisement |
| Jalpaiguri Police | https://jalpaiguripolice.wb.gov.in/ | Contractual employment notice dated 19.11.2026; linked PDF not retrieved by senior browser |
| Barasat Police District | https://barasatpolice.wb.gov.in/Notices | Recruitment-publication entry dated 07-01-2026; linked PDF not retrieved |
| Bidhannagar Police | https://bidhannagarcitypolice.gov.in/orders.php | Indexed employment/publication entry for five Senior Legal Consultants; direct open returned 502 |
| Murshidabad Police | https://murshidabadpolice.wb.gov.in/ | Indexed engagement notice for three Senior Legal Consultants; direct open timed out |
| KMDA | https://kmda.wb.gov.in/ | Indexed recruitment notices for SMCG/WBSPMG; publisher/employer distinction required |
| West Bengal Police recruitment | https://wbpolice.gov.in/wbp/common/WBP_RecruitmentNew.aspx | Recruitment listing; direct page open timed out |
| Kolkata Police RTI | https://kolkatapolice.gov.in/wp-content/uploads/2024/04/RTI_22042024.pdf | Official statement that recruitment information is available on the site |
| Purba Medinipur Karmabandhu notice | https://purbamedinipurpolice.ams3.digitaloceanspaces.com/2026/06/Memo-No.-3348-2.pdf | District Police contractual engagement notice; off-origin DigitalOcean hosting |
| NKDA | https://nkdamar.org/ | First-party authority name supports corpus identity adjudication |
| WBSCHE notifications | https://wbsche.wb.gov.in/notification | Inspected notification page; no recruitment role established |
| Kolkata Traffic Police | https://kolkatatrafficpolice.gov.in/ | Inspected homepage; no recruitment route established in reviewed content |

Senior follow-up sources are browser/search observations, not byte-for-byte raw captures and are not retroactively added to the junior manifest. Original fetch failures remain preserved.


## B0 — original 214-authority crosswalk recovery (2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| B0 recovery audit | `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md` | Branch-tree scan, path-history checks, current source populations, missing artifacts and B0 blocker decision |
| Current canonical authority data | `public/data/jobs/authorities.json` | 268 identities; no parser field; current source_url/host null counts |
| P4 readiness snapshot | `docs/m5/evidence/register_source/P4_PARSE_READINESS.md` | Historical 145-host population: 62 parseable, 46 no-answer, 21 list-not-found, 16 needs-browser |
| Reconstructed assignment register | `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` | 62 P4-derived assignments; unique slugs/hosts; no authority_id/corpus_id |
| Reconstruction builder and overlay | `docs/m5/evidence/register_source/build_register.py`; `M5_ASSIGNMENT_OVERLAYS.json` | Deterministic P4+268 reconstruction; overlay limited to reader/evidence fields |
| M5 baseline and carry-forward | `docs/m5/M5_BASELINE.md`; `docs/m5/M5_CARRY_FORWARD.md` CF-M5-07 | Historical 214 parser population and unresolved family/listing disagreement |
| Historical M5 progress report | Library file `M5_PROGRESS_REPORT.pdf`, report date 2026-11-23 | Separate local/unpushed `jobs/m5-readers@54ea50b` recovery chain; original .git/bundle absence reported |
| Independent audit finding | `docs/audits/M5-independent-audit/03_DETAILED_TECHNICAL_FINDINGS.md` F-002; `10_RISK_AND_BLOCKER_REGISTER.md` R-002; `11_REMEDIATION_AND_RECOMMENDED_ROADMAP.md` B0 | Critical missing 214-authority crosswalk and owner approval requirement for replacement |

B0 remains BLOCKED. No replacement crosswalk was created and no canonical data was changed.


## B1 — WBSCHE State University source discovery, Batch 01 (2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| WBSCHE official university directory | https://wbsche.wb.gov.in/universities | Statutory Council list of 31 State Universities, 11 private, 1 deemed and 6 universities under departmental purview |
| B1 batch report | `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md` | 31-record name/link cross-check; 28 missing source_url candidates; current URL exceptions; source-integrity and domain warnings; recruitment route status |
| Cooch Behar recruitment | https://www.cbpbu.ac.in/recruitment.php | First-party recruitment table; 2026 project staff and JRF posts |
| Hindi University recruitment | https://www.hindiuniv.ac.in/category/recruitment/ | First-party recruitment/announcement list; 2026 Office Executive, Registrar/OSD and Finance Officer notices |
| Bankura University recruitment | https://www.bankurauniv.ac.in/view-details-announcement-pages/11 | Official-domain recruitment archive; 2026 special-lecturer walk-in notices |
| Jadavpur University recruitment candidate | https://jadavpuruniversity.in/type-notifications/recruitment/ | Current recruitment archive; domain relationship to WBSCHE's `jaduniv.ac.in` link remains unverified |
| Darjeeling Hills University candidate | https://dhu.edu.in/notices/ | 2026 Research Assistant/Intern, Visiting Lecturer and Controller of Examinations engagement notices; WBSCHE-listed `dhuniv.in` relationship unresolved |
| Rani Rashmoni Green University current site | https://ranirashmonigreenuniversity.ac.in/ | Current university identity, Career link and employment/re-employment notices; WBSCHE `rrgu.org` link is unsafe/repurposed |
| Alipurduar University | https://alipurduaruniversity.ac.in/ | Existing canonical URL; homepage exposes Job Openings menu, detailed route not fetched |
| Dakshin Dinajpur University | https://dduniv.ac.in/ | Homepage menu exposes Notices & Circulars → Recruitment; detailed route not inspected |
| Baba Saheb Ambedkar Education University | https://bsaeu.in/ | First-party current notices; no recruitment route established in reviewed content |

All B1 observations are discovery evidence only. Do not promote candidate URLs into canonical data until B0/B2 identity and source-population reconciliation permits it.


## B1 Batch 02 / B2 Conflict 001 — departmental universities and MAKAUT/Murshidabad (2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| WBSCHE university directory | https://wbsche.wb.gov.in/universities | Six universities under departmental purview, separate from 31 State Universities |
| B1 Batch 02 report | `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md` | Six absent authority candidates, first-party routes, host discrepancies and MAKAUT/Murshidabad mismatch |
| BCKV recruitment | https://www.bckv.edu.in/index.php/en/notice-board-en/recruitment | Official-domain recruitment index; direct open returned 403 |
| WBUAFS employment | https://wbuafscl.ac.in/category/employment/ | First-party employment list; 2026 project/JRF/Field Worker notices; third-party AMUL notice distinguished |
| WBNUJS careers | https://www.nujs.edu/home/careers/ | Official Careers/Internships index; direct open timed out |
| UBKV recruitment | https://www.ubkv.ac.in/recruitment/ | First-party recruitment page with 2026 research/project/guest lecturer posts |
| WBUHS current notices | https://wbuhs.ac.in/notice-and-circular/page/2/ | Current `.ac.in` site and 2026 recruitment/selection notices; WBSCHE `.org` link under construction |
| Aliah recruitment | https://aliah.ac.in/recruitment-new | First-party recruitment page with 2026 visiting faculty/project/clinical tutor notices |
| MAKAUT first-party site | https://www.makautwb.ac.in/ | Official MAKAUT identity and 2026 recruitment notices |
| Murshidabad University PDF | https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf | First-party 2024 notice identifies Murshidabad University and `msduniv.ac.in` as its website |
| B2 Conflict 001 | `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md` | High-confidence identity/host mismatch candidate affecting M5-FA-023; no canonical change |


## Senior Session 18 — recovered B0 historical baseline and B1/B5 evidence (2026-11-27)

| Evidence | Location / URL | Supports |
|---|---|---|
| Junior recovery submission | `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621` | 214-row recovered historical parser register, generator/seeds/source manifest, separate 54-row non-corpus audit, AB0/BB0 review, 25 official site candidates and 21 syllabus source rows |
| Senior B0 decision | `docs/project-control/evidence/B0-RECOVERED-HISTORICAL-BASELINE/SENIOR_REVIEW.md` | B0 historical source-recovery deliverable accepted with qualifications; exact 214/214 current corpus comparison, core file hashes, 7 label differences, 19 modern-family literal differences and residual CF-M5-07 decisions |
| B1 judiciary / WBKVIB discovery | `docs/project-control/evidence/B1-SOURCE-UNIVERSE-ADDITIONS/JUDICIARY-WBKVIB-2026-11-24.md` | 24 new court hosts plus 1 Board host; official source population and no-canonical-write boundaries |
| B5 syllabus starter review | `docs/project-control/evidence/B5-SYLLABUS-SOURCE-STARTER/2026-11-24-public-source-starter.md` | 21 official-source leads; currentness and hierarchy extraction requirements |
| Senior Session 18 report | `docs/project-control/session-reports/SESSION-2026-11-27-18-senior-B0-recovery-acceptance-and-B1-B5-review.md` | Findings, status decisions, provenance limits, non-changes and next sequence |
| Senior review branch | https://github.com/eduapexia-hub/apexia/tree/senior/m5-b0-recovered-baseline-review | Evidence-only senior review/control update, based on development SHA `dc34a04ebebd4bb651974a77edcc022ad2509623` |

**Decision boundary:** B0 is completed with qualifications for historical source recovery only. G-02/CF-M5-07, B2 and B6 remain open for detailed identity/host/route/family reconciliation. The 54 audit is not 54 verified sites; the 25 B1 leads are not 25 confirmed active recruiters; the 21 syllabus records are not a complete syllabus corpus. No canonical catalogue, app, reader, database or deployment change was made.


### Post-merge preservation verification — 2026-11-27

| Evidence | Location / URL | Supports |
|---|---|---|
| Original uploaded recovery archive | `docs/project-control/evidence/research-recovery-20261124.zip` | Exact 5,585,596-byte Git blob copied from junior source commit `9405dd946a91817b1274475d127448eba754c621`; blob SHA-256 is not claimed here (Git blob SHA is `ece4e3319d260a6042824e47d23b0df22887d893`) |
| Unpacked recovery snapshot | `docs/project-control/evidence/research-recovery-20261124/` | 120 preserved files / 9,684,508 bytes; exact Git blobs retained; contains recovered historical 214 register, generator/seeds, separate 54 audit, AB0/BB0 and B1/B5 lead files |
| Senior PR #6 | https://github.com/eduapexia-hub/apexia/pull/6 | Merged into `jobs/m5-primary-recovery` at `d566cc0e131516f15b9daa64260b0355e2167b5a`; senior historical B0 decision and B1/B5 evidence integration |
| Senior PR #7 | https://github.com/eduapexia-hub/apexia/pull/7 | Merged into `jobs/m5-primary-recovery` at `e353c70107c4ac6c09a49a9698e434b992dad515`; adds original outer ZIP alongside unpacked handoff |

The recursive development tree after PR #7 was complete (not truncated), with the outer ZIP, all 120 unpacked recovery files and senior review overlays present. The merged commits returned no combined CI status entries and no PR-triggered workflow runs; no Cloudflare/production deployment or app test is inferred.


## Senior Session 19 — independent B0 recovery verification and B1 transition (2026-11-27)

| Evidence | Location / URL | Supports |
|---|---|---|
| Live development starting HEAD | https://github.com/eduapexia-hub/apexia/commit/e57f0e9febc27aba69b74f7e1823795984926ec0 | Exact branch state inspected at the start of Session 19 |
| PR #6 — senior B0/B1/B5 review and integration | https://github.com/eduapexia-hub/apexia/pull/6 | Merged senior decision and evidence/control integration; merge `d566cc0e131516f15b9daa64260b0355e2167b5a` |
| PR #7 — original outer recovery ZIP | https://github.com/eduapexia-hub/apexia/pull/7 | Merged exact original ZIP blob `ece4e3319d260a6042824e47d23b0df22887d893`; merge `e353c70107c4ac6c09a49a9698e434b992dad515` |
| Recovered historical authority register | `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/authorities.json` | 214 unique historical authority/host rows with complete legacy parser values; exact 214/214 field comparisons against current corpus subset |
| Current authority catalogue | `public/data/jobs/authorities.json` | 268 rows partitioned 214 corpus / 40 named-no-URL / 14 research-added |
| Historical CSV export | `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/historical_214_parser_register.csv` | 214 data rows × 28 columns |
| Recovery source manifest | `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovery_source_manifest.json` | 14 core extracted-file SHA-256 values independently recomputed and matched in Session 19; original 443 MB archive checksum/CRC remain manifest-reported |
| Senior B0 review | `docs/project-control/evidence/B0-RECOVERED-HISTORICAL-BASELINE/SENIOR_REVIEW.md` | Formal B0 historical-source recovery acceptance with qualifications and the explicit residual identity/family/route limitations |
| Session 19 report | `docs/project-control/session-reports/SESSION-2026-11-27-19-senior-B0-recovery-verification-and-B1-transition.md` | Repository/merge verification, independent row/hash results, catalogue population interpretation, no-changes and B1 handover |

**Decision boundary:** B0 historical-source recovery is COMPLETED WITH QUALIFICATIONS. This does not close CF-M5-07, B2, B6 or G-02. B1/R1 remains PARTIAL / OPEN under PC-B-001 and PC-B-005. Do not treat 268 catalogue records, 25 discovery candidates, or their arithmetic sum as a verified unique-website/recruiter total.


## B1 source-universe evidence — Senior Session 21 (2026-11-27)

- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.6_MASTER_SOURCE_UNIVERSE_LEDGER.csv` — 495-row consolidated source-observation ledger; source IDs and source-evidence filenames point to the full source CSVs.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.6_KNOWN_GAPS_AND_SCOPE_DISPOSITIONS.csv` — open source-index, route, identity and scope gaps.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.6_MASTER_SOURCE_UNIVERSE_LEDGER_README.md` — counts, crosswalk, stage status and acceptance boundary.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.5_CANDIDATE_IDENTITY_CROSSWALK.csv` and `B1.5_SHARED_HOST_ALIAS_AND_ENTITY_REGISTER.csv` — exact/alias matches, shared hosts, duplicates and non-merges.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1_SHARED_RECRUITMENT_ROUTE_MAP.csv` and `B1.4_PSU_AND_SPSE_ROUTE_VERIFICATION.csv` — official shared routes and PSU/SPSE route status.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.3_IGOD_SECONDARY_DIRECTORY_TRIAGE.csv` — 105 secondary directory observations and crosswalk dispositions.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.4_PEIR_JOINT_VENTURE_SCOPE_SUPPLEMENT.csv` — four minority-share JVs held outside the State-owned PSU count.


## B1 formal closeout — Senior Session 23 (2026-11-27)

- B1 evidence package: docs/project-control/evidence/B1-SOURCE-UNIVERSE-LEDGER/README.md
- B1.1 consolidated observations: docs/project-control/evidence/B1-SOURCE-UNIVERSE-LEDGER/B1_SOURCE_UNIVERSE_LEDGER.csv
- J-SOURCE-001 raw source: docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv (preserved); normalized working copy: docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY_NORMALIZED.csv
- B1.2 official source coverage matrix: docs/project-control/evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.2_OFFICIAL_SOURCE_COVERAGE_MATRIX.md and B1_OFFICIAL_SOURCE_COVERAGE_MATRIX.csv
- B1.3 primary candidates and secondary IGOD triage: B1.3_NEW_OFFICIAL_INDEX_CANDIDATES.csv; B1.3_IGOD_SECONDARY_DIRECTORY_TRIAGE.csv and associated READMEs
- B1.4 shared recruitment route map and PSU/SPSE route matrix: B1_SHARED_RECRUITMENT_ROUTE_MAP.csv; B1.4_PSU_AND_SPSE_ROUTE_VERIFICATION.csv; B1.4_SHARED_RECRUITMENT_ROUTE_VERIFICATION.md
- B1.5 identity crosswalk and alias/shared-host/non-merge register: B1.5_CANDIDATE_IDENTITY_CROSSWALK.csv; B1.5_SHARED_HOST_ALIAS_AND_ENTITY_REGISTER.csv; B1.5_IDENTITY_DEDUP_AND_ALIAS_RECONCILIATION.md
- B1.6 master ledger and known gaps: B1.6_MASTER_SOURCE_UNIVERSE_LEDGER.csv; B1.6_KNOWN_GAPS_AND_SCOPE_DISPOSITIONS.csv; B1.6_MASTER_SOURCE_UNIVERSE_LEDGER_README.md
- Session 23 report: docs/project-control/session-reports/SESSION-2026-11-27-23-senior-B1-formal-closeout.md

**Disposition:** B1 phase COMPLETE WITH QUALIFICATIONS; PC-B-001/PC-B-005 remain open; G-01 remains not passed; B2 not started.


**B1 integration:** PR #9 merged into jobs/m5-primary-recovery at 01a1cc8ea54b5064a4029565c259e919faea8e07 (reviewed PR head 874c0e6d0d4d897c3da769c9d2e791cc2dfa858b). B1 remains COMPLETE WITH QUALIFICATIONS; PC-B-001/005 remain open; G-01 remains not passed; B2 not started.

## Session 94 — F16 and PSC syllabus source recovery

| Evidence | Location / URL | Supports | Limitation |
|---|---|---|---|
| Purulia Memo 990 notice page | https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/ | Official row lists Memo 990, dates 05/11/2026–19/11/2026 and separate CORRIGENDUM ORDER link. | Link target timed out on two attempts; PDF contents not inspected. |
| Purulia corrigendum attachment (exact linked URL) | https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17945590181881.pdf | Exact official first-party attachment location for the Memo 990 corrigendum. | Bytes not retrieved; do not infer Memo 1018 content or deadline impact. |
| PSC syllabus index | https://psc.wb.gov.in/syllabus.jsp | Lists Miscellaneous Services Recruitment Examination 2024 (Advt. 13/2024) scheme/syllabus, uploaded 25-04-2026. | Listing is not a substitute for inspecting the linked PDF. |
| PSC Miscellaneous 13/2024 scheme PDF | https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement | Exact first-party scheme/syllabus URL. | Link-follow timed out; contents not inspected. |
| Session 94 evidence note | docs/b2g/B2G-1_F16_AND_MISC_SERVICES_SOURCE_RECOVERY_SESSION94_2026-12-01.md | Exact findings, retrieval attempts, limits and next actions. | Evidence-only; no canonical change. |
| Session 94 report | docs/project-control/session-reports/SESSION-2026-12-01-94-senior-B2G-1-F16-and-Misc-Services-source-recovery.md | Session scope, inventory counts, non-changes and next actions. | No runtime validation in this session. |


## Session 95 — official PSC Miscellaneous Services 13/2024 scheme

- Evidence note: docs/b2g/B2G-1_F03_MISC_SERVICES_13_2024_SYLLABUS_INSPECTION_SESSION95_2026-12-01.md
- Official index: https://psc.wb.gov.in/syllabus.jsp (Advt. 13/2024, uploaded 25-04-2026)
- Official full PDF (2 pages inspected): https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement
- Supports: exact cycle identity, Preliminary/Final/Personality Test stages, marks, papers and syllabus detail. Does not by itself close F03 or authorize canonical cycle changes.
- F16 official corrigendum route: https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17945590181881.pdf — repeated timeout; contents NOT INSPECTED.


## Session 96 — Purulia Memo 1018 corrigendum

- Evidence note: `docs/b2g/B2G-1_F16_PURULIA_CORRIGENDUM_INSPECTION_SESSION96_2026-12-01.md`
- Owner-uploaded five-page PDF: page 1 corrigendum Memo CMOH/Samiti/1018 (06.11.2026); pages 2–5 original Memo CMOH/Samiti/990 (02.11.2026).
- Uploaded artifact SHA-256: `d5f877d3a3a7854b475c3e2cfad883cff76e6c2ef32fd87ef1a4c0229dc9c3b4`.
- Supports BAMS→BHMS selection wording correction for Ayush Doctor Sl. Nos. 2 and 5; original BHMS eligibility; all other terms unchanged; original application and registration dates unchanged.
- F16 stale public_state contract/owner approval and runtime parity remain open. No canonical mutation.


## Session 122 — F07 59-edge inventory (2026-12-01)

- Exact source snapshot: `public/data/jobs/relations.json`, `exams.json`, `authorities.json` on branch `senior/b2g-1-data-foundation-2026-12-01` at starting HEAD `e6c488162f2772574a7af41894667ef44e60886d`.
- Reconciled denominator: 59 `exam_authority` edges / 35 exam rows / 268 authority identities; all 59 current role values are `conducting`.
- New numbered edge inventory and preliminary dispositions: `docs/b2g/B2G-1_F07_59_EDGE_REVIEW_SESSION122_2026-12-01.md`.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-01-122-senior-B2G-1-takeover-and-F07-59-edge-audit.md`.
- Qualification: source-route CSV URLs are authority-level discovery candidates, not exam/edge evidence. No canonical mutation or runtime validation.

## Session 122 — first-party legacy-domain recheck (2026-12-01)

- PSC Important Announcement No. 122/2024, 01-02-2024: https://www.psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement. Official migration to psc.wb.gov.in; wbpsc.gov.in no longer exists as the Commission website.
- WBBPE Notice 1082/WBBPE/2025, 23-05-2025: https://wbbpe.wb.gov.in/file/Notice_change_website_23052025.pdf. Discontinues wbbpe.org and wbbprimaryeducation.org; new official host wbbpe.wb.gov.in. Do not conflate these with canonical alternate host wbbeprimary.org.
- Current WBSSC recruitment portal: https://westbengalssc.com/otr/recruitment/; explicitly directs 2nd SLST(AT) 2025 notice seekers to old site. Old official notice host: https://old.westbengalssc.com/sscorg/wbssc/home/; carries active 2026 notices. Same Commission, not second conductor.
- WBHRB current site: https://wbhealthprotal.org/ and About page https://wbhealthprotal.org/about-us; identifies itself as only official site and describes the Board's selection/recommendation role. Direct retrieval of hrb.wb.gov.in timed out; wbhrb.in failed. Third-party Memo 1902 copy is a lead only, not first-party proof.
- Updated F07 matrix: docs/b2g/B2G-1_F07_59_EDGE_REVIEW_SESSION122_2026-12-01.md. Domain status remains qualified; no canonical mutation.

## Session 123 — co-operative authority statutory scope

- Primary source: Co-operation Department consolidated West Bengal Co-operative Societies Rules, 2011: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf
- Inspected Rules 104A–106 and Appendix clauses 1, 6 and 7 (printed pp. 39–44); distinguishes Commission-reportable vacancies, society-run recruitment, CCE autonomy, selection committee composition and Group-D Board selection.
- Evidence note: `docs/b2g/B2G-1_F07_COOPERATIVE_AUTHORITY_SCOPE_SESSION123_2026-12-01.md`.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-01-123-senior-B2G-1-F07-cooperative-authority-scope-audit.md`.
- Qualification: statutory scope only; no exact employer/cycle notice binding; no universal WEBCSC mapping; no canonical mutation or runtime validation.

## Session 124 — Panchayat DLSC authority framework

- P&RD Order 5198-PN/O/III/2E-12/2012, 28-08-2023: https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf — district DLSCs for three-tier Panchayat recruitment; direct PDF open timed out, official indexed text inspected.
- P&RD Notification I/488949/2024-PRD-30011/85/2023-PRI, 27-02-2024: https://pnrdblob.blob.core.windows.net/public/PNRD_HRMS_PROD/BULLETINBOARD_IMG/f71af53b-09f1-4906-b5c8-357c96565feb-Order%20Copy.pdf — directs DLSCs to recruit 6,652 identified Panchayat vacancies.
- Purulia District Government Panchayat & RD page: https://purulia.gov.in/panchayat-and-rd/ — DPRO supervises appointment matters and is DLSC Member Secretary.
- Evidence note: `docs/b2g/B2G-1_F07_PANCHAYAT_DLSC_AUTHORITY_SCOPE_SESSION124_2026-12-01.md`; report: `docs/project-control/session-reports/SESSION-2026-12-01-124-senior-B2G-1-F07-Panchayat-DLSC-authority-audit.md`.
- Qualification: framework evidence, not exact cycle/notice mapping; no canonical mutation or runtime validation.

## Session 125 — KPS 2016 original authority and PSC succession

- WBAT O.A. 536/2018 judgment, 07-09-2018: https://wbat.wb.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf — identifies West Bengal Staff Selection Commission Advt. 04/WBSSC/2016, 16-06-2017 repeal and PSC takeover (judgment pp. 2–3).
- PSC KPS 2016 recommendation result, 06-10-2018: https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf — expressly says “conducted by erstwhile WBSSC & finalized by WBPSC”.
- Evidence note: `docs/b2g/B2G-1_F07_KPS_WBSSC_PSC_SUCCESSION_SESSION125_2026-12-01.md`; report: `docs/project-control/session-reports/SESSION-2026-12-01-125-senior-B2G-1-F07-KPS-WBSSC-PSC-succession-audit.md`.
- Distinction: former West Bengal Staff Selection Commission is not the current West Bengal Central School Service Commission. No canonical mutation or runtime validation.

## Session 126 — court and district judiciary authority scope

- Bankura Judgeship Employment Notification 01-2024, 22-05-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11482 — posts, exam scheme, DRC discretion and District Judge-cum-Chairman signatory.
- Bankura continuation 01/A-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12568; exam schedule 01/C-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/13395.
- City Civil Court 2024 notice: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12343; Registrar-issued follow-up: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12397.
- Dakshin Dinajpur DRC notice: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/16454.
- High Court Formflix instructions (Notification 6785-RG, 01-08-2024): https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994; admit-card notice 8310-R(R&M), 13-09-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12338.
- Evidence note: `docs/b2g/B2G-1_F07_COURT_DISTRICT_JUDICIARY_AUTHORITY_SCOPE_SESSION126_2026-12-01.md`; report: `docs/project-control/session-reports/SESSION-2026-12-01-126-senior-B2G-1-F07-court-district-judiciary-audit.md`.
- Qualification: proves selected cycles/roles; exhaustive district cycle decomposition remains open. No canonical mutation or runtime validation.

## Session 127 — power utility recruitment authority

- WBSEDCL Notification MPP/2025/04, 24-11-2025: https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Website%20Notification%20w.r.t%20Notification%20No.%20MPP-2025-04%20Dt.%2024.11.2025_27_11.pdf — direct recruitment under WBSEDCL, including JE Electrical Grade-II.
- WBSETCL Employment Notification REC/2026/04, 25-11-2026: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf — direct recruitment by WBSETCL, including JE Electrical Grade-II and Office Executive.
- WBSETCL career page: https://www.wbsetcl.in/career.php — identifies REC/2026/04 and company career notices.
- WBERC Functions of the Commission: https://wberc.gov.in/objectives_and_functions — Electricity Act section 86 regulatory functions. WBERC RTI: https://www.wberc.gov.in/rti — State Commission statutory identity.
- Evidence note: `docs/b2g/B2G-1_F07_POWER_UTILITY_AUTHORITY_SCOPE_SESSION127_2026-12-01.md`; report: `docs/project-control/session-reports/SESSION-2026-12-01-127-senior-B2G-1-F07-power-utility-authority-audit.md`.
- Qualification: exact cycles only; no canonical mutation or runtime validation.

## Session 128 — WBHRB domain and health-cycle scope

- WBHRB current homepage: https://www.wbhealthprotal.org/ — self-labelled “Only Official Website”; current notice hub includes GDMO and HMO follow-ups.
- WBHRB About Us: https://www.wbhealthprotal.org/about-us — Board selects/recommends for direct recruitment under H&FW appointing authorities.
- WBHRB first-party archive: https://www.wbhealthprotal.org/archive — distinct HMO R/HMO/5/2024, Physiotherapist R/Physio/03/2021, GDMO R/GDMO/43/2022, MO Specialist R/MO(Specialist)/44/2022, Pharmacist and Staff Nurse cycles.
- HMO/Physio original advertisement links from archive returned 404; no selection scheme inferred.
- Evidence note: `docs/b2g/B2G-1_F07_WBHRB_DOMAIN_AND_CYCLE_SCOPE_SESSION128_2026-12-01.md`; report: `docs/project-control/session-reports/SESSION-2026-12-01-128-senior-B2G-1-F07-WBHRB-domain-cycle-audit.md`.
- Qualification: current host supported; alternate domains historically unresolved; no canonical mutation or runtime validation.

## Session 129 — WBBPE domain and portal

- WBBPE Notice 1082/WBBPE/2025, 23-05-2025: https://wbbpe.wb.gov.in/file/Notice_change_website_23052025.pdf — discontinues wbbpe.org and wbbprimaryeducation.org from 26-05-2025; replacement wbbpe.wb.gov.in.
- Current official WBBPE site: https://wbbpe.wb.gov.in/.
- WBBPE Notification 121/WBBPE/2026, 19-01-2026: https://wbbpe.wb.gov.in/file/6663e309-f2ff-4347-af91-b4b537c57f9e.pdf — Primary Teacher Recruitment 2025 call-letter portal wbbpeonline.com/dashboard.
- Disputed host: https://wbbeprimary.org/ — Board-branded archive observed, but no first-party WBBPE link/redirect recovered; retain unverified.
- Evidence note: `docs/b2g/B2G-1_F07_WBBPE_DOMAIN_AND_PORTAL_SCOPE_SESSION129_2026-12-01.md`; report: `docs/project-control/session-reports/SESSION-2026-12-01-129-senior-B2G-1-F07-WBBPE-domain-portal-audit.md`.
- Qualification: WBBPE 2025 recruitment portal is distinct from TET 2022; no canonical mutation or runtime validation.


## Session 130 — WBMSC employer/cycle boundary

- UDMA Order 127(Law)/UDMA-15011(16)/191/2024-LS-MA, 03-03-2025: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf — WBMSC remit and separate DLB/UDMA requisition routes; lines 8–19 and 23–36.
- WBMSC Advertisement 09/2025 (NKDA): https://www.westbengalcareers.com/wp-content/uploads/2025/09/WBMSC-Recruitment-2025-Apply-for-15-Engineer-Accountant-Posts.pdf — issuer-authored copy on secondary mirror; 11 post categories under NKDA; source-host qualification retained.
- WBMSC Advertisement 12/2025 (Changrabandha DA): https://mscwbonline.applythrunet.co.in/ApplicationDoc/12of2025.pdf — issuer-authored application-portal copy; OMR 200 + Personality Test 40, post-specific syllabus.
- WBMSC Advertisement 02/2026 (13 Development Authorities): https://mscwbonline.applythrunet.co.in/ApplicationDoc/02of2026.pdf — issuer-authored portal copy; Computer Assistant recruitment across 13 named DAs.
- Entity disambiguation: https://www.wbmsc.gov.in/recruitment-notice.php — identifies West Bengal Medical Services Corporation Ltd. (WBMSCL), not Municipal Service Commission.
- Evidence note: `docs/b2g/B2G-1_F07_WBMSC_EMPLOYER_CYCLE_BOUNDARY_SESSION130_2026-12-01.md`; report: `docs/project-control/session-reports/SESSION-2026-12-01-130-senior-B2G-1-F07-WBMSC-employer-cycle-boundary-audit.md`.
- Qualification: no canonical mutation or runtime validation; first-party mscwb.org source recovery remains open.


## Session 131 — MVI Technical 18/2024

- WBPSC Indicative Advertisement 18/2024, 31-12-2024: https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement — direct recruitment to MVI Technical under Transport Department; detailed terms deferred.
- WBPSC Annual Calendar updated 16-01-2025: https://psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement — separate MVI Technical 18/2024 and Non-Technical 17/2024 tentative test slots; calendar lines 104–107 qualify all dates as tentative.
- WBPSC syllabus index: https://psc.wb.gov.in/syllabus.jsp — no 18/2024 technical entry surfaced in search result; direct open timed out, so not conclusive.
- WBPSC results index: https://psc.wb.gov.in/results.jsp — no 18/2024 technical result surfaced in search result; direct open timed out, so not conclusive.
- Historical Non-Technical MVI 32/2019 scheme: https://psc.wb.gov.in/Download?param1=20200306164417_MVI-Syllabus.pdf&param2=advertisement — explicitly Non-Technical; must not be applied to Technical 18/2024.
- Evidence note: `docs/b2g/B2G-1_F03_MVI_TECHNICAL_18_2024_SOURCE_STATUS_SESSION131_2026-12-01.md`; report: `docs/project-control/session-reports/SESSION-2026-12-01-131-senior-B2G-1-F03-MVI-technical-source-status-audit.md`.


## Session 132 — WBCS scheme reconciliation

- PSC Notice 1, 14-08-2025 (cancellation of prior two-paper scheme): https://www.psc.wb.gov.in/Download?param1=An_20250816135235_WBCS_NOTICE_1.pdf&param2=advertisement.
- PSC Notice 2, 14-08-2025 (WBCS 2024 under 2014; Notification 695 applies from 2025): https://psc.wb.gov.in/Download?param1=An_20250816135627_WBCS_NOTICE_2.pdf&param2=advertisement.
- P&AR Gazette Notification 695, 17-06-2025: https://par.wb.gov.in/writereaddata/WBCSdirectory/WBCS%20Gazette%20notification.pdf — one-paper 200-mark prelim; six compulsory main papers; group-specific optional and PT.
- Cancelled prior two-paper PDF, retained only for cancellation provenance: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement.
- WBCS 2024 Advt. 08/2024 scheme: https://psc.wb.gov.in/Download?param1=20251114121546_SCHEME_SYLLABUS-2024_Final.pdf&param2=advertisement.
- Evidence note: `docs/b2g/B2G-1_F03_WBCS_SCHEME_CANCELLATION_EFFECTIVE_DATE_SESSION132_2026-12-01.md`; report: `docs/project-control/session-reports/SESSION-2026-12-01-132-senior-B2G-1-F03-WBCS-scheme-cancellation-audit.md`.


## Senior Session 134 — B2G-1 takeover and validation evidence (2026-12-01)

- Session report: `docs/project-control/session-reports/SESSION-2026-12-01-134-senior-B2G-1-takeover-and-validation-recovery.md` — live PR/branch reconciliation, F03 Misc Services prior closure, MVI Technical 18/2024 source status, no-run verification and stale-snapshot finding.
- Corrected owner-run validation packet: `docs/b2g/B2G-1_SESSION134_TERMUX_VALIDATION_OVERLAY.md` — exact seven-file manifest and authenticated GitHub CLI retrieval pinned to candidate SHA `75790f4cd816aaa147bdb4c3ebcff076e489e424`; local snapshot refresh and blob verification required before tests.
- First-party MVI Technical sources: PSC indicative Advertisement 18/2024 (31-12-2024) and 2025 annual calendar (tentative 16-11-2025 slot). Actual examination occurrence, detailed advertisement, scheme and syllabus remain unverified. Do not infer from the tentative calendar.
- Miscellaneous Services 13/2024 first-party scheme evidence remains recorded in Session 95; no repeat research or canonical change.


## Session 135 — owner-run exact-head validation

- Owner-run Termux checkout fast-forwarded cleanly to branch commit `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8`; expected/actual SHA matched.
- Full offline validator: 18 checks passed, 6 warnings, 0 failures; syntax checks and regression fixtures passed.
- Static CSV read-only parity: all five projections byte-identical (authorities 44,915; exams 13,298; posts 19,155; notices 2,614; registers 2,469 bytes).
- Snapshot: 268 authorities, 35 exams, 348 posts, 4 registers, 7 notices, 7 vacancies. Six warning classes and their exact scope are preserved in the Session 135 report; no waiver or canonical change.
- Evidence report: `docs/project-control/session-reports/SESSION-2026-12-01-135-senior-B2G-1-owner-run-final-head-validation.md`.


## Session 136 — six PSC-linked exam records bounded disposition

- Official PSC Junior Engineers 09/2022 scheme identifies branch-specific 200-mark engineering MCQ (2h) + interview 100; no generic GK/English paper. https://psc.wb.gov.in/Download?param1=20221205164746_09_2022SYBwithAdden.pdf&param2=advertisement
- Official ICDS Supervisor 08/2019 ad: female-only; prelim 100 MCQ, written 400, viva 50; final merit written + viva; detailed ad says syllabus announcement later. https://psc.wb.gov.in/Download?param1=Ad_20190904171139_8-2019.pdf&param2=advertisement
- WBAT O.A. 536/2018 confirms KPS 2016 WBSSC Advt. 04/WBSSC/2016, written 150 (120 MCQ + 30 précis) and PSC takeover after repeal. https://wbat.wb.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf
- Miscellaneous Services 13/2024 detailed advertisement and scheme establish a distinct 19-post cycle and prelim 200 / final written 450 / PT 100. https://psc.wb.gov.in/Download?param1=Ad_20260425125928_Detailed_Advt_13_2024.pdf&param2=advertisement ; https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement
- WBFS/WBSFS 2018 PSC-hosted scheme distinguishes optional-subject count and PT marks by service. https://pscwbapplication.in/pdf18/SCHEME-SYLLABUS-WBFS-WBSFS.pdf
- MVI Technical 18/2024 official indicative ad confirms post/cycle only; 2025 calendar slot tentative; scheme/actual occurrence remain unverified. https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement ; https://psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement
- Consolidated evidence note: docs/b2g/B2G-1_F03_SIX_PSC_EXAM_RECORDS_BOUNDED_DISPOSITION_SESSION136_2026-12-01.md. No canonical data edits; broad research on these six is closed unless new first-party evidence is supplied.


## Session 137 — bounded cross-gate review

- Current branch HEAD `2020ffe7d5af0d3c2cc77056191cf21f4a575448`; compare with owner-run SHA `24f15e7...` returns 55 documentation-only changed paths and zero code/data paths. Session 135 owner-run validation therefore remains applicable to the unchanged implementation/data tree.
- Official PSC MVI Technical 18/2024 indicative ad: https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement. Official 2025 calendar is tentative: https://psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement. Official notification and syllabus indexes: https://psc.wb.gov.in/notification_announcement.jsp ; https://psc.wb.gov.in/syllabus.jsp. No detailed Technical scheme or actual occurrence is established; preserve nulls.
- External post-source ledger: 12 VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY, 6 no-source among 27 internally untraced; exact 12-row source_url proposal is not owner-approved.
- Vacancy/post reconciliation: 7 notices/vacancies, 0 canonical vacancy_post edges, 12 candidate edges, 7 candidate new post identities; two attachments unreadable.
- Evidence report: `docs/project-control/session-reports/SESSION-2026-12-01-137-senior-B2G-1-bounded-cross-gate-review.md`.


- Session 135 applicability recheck: exporter, validator, authorities, exams, posts, notices, registers, relations and NUMBERS blobs are all unchanged from tested SHA `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8`; Session 135's 18-check/six-warning validator and five-projection parity results remain applicable to those inputs. The new freshness test remains unexecuted. Full comparison is in Session 139 report.

## Session 138 — freshness and consumer compatibility evidence

- Data Contract v1 proposal: `docs/b2g/B2G-1_DATA_CONTRACT_V1.md` remains not owner-approved/enforced.
- `relations.json` snapshot metadata: `exported_on=2026-11-22`; blob `0c331758a5a079ee294236c1e0b404a16c56d2b1`.
- `docs/NUMBERS.json` metadata: `generated_at=2026-11-21T06:45:56Z`, `database=unknown`; blob `c4611c9ce4e35dd5e24383f62a30dd05f35aaebb`.
- Build reads committed JSON/NUMBERS snapshots and derives window status from Asia/Kolkata build date. `freshness.mjs` stale helper is passed build date, not export date; helper comments imply DB read not present in observed build source.
- Internal consumer map and narrow correction proposal: `docs/project-control/session-reports/SESSION-2026-12-01-138-senior-B2G-1-freshness-consumer-compatibility.md`.

- Session 138 refinement: no shared snapshot manifest/transaction ID ties the 2026-11-22 relations export to the 2026-11-21 NUMBERS count snapshot; count parity is not proof of atomic export provenance. Preserve as open.

## Latest observed PR and preview status

PR #15 current observed head at time of this evidence-index update: `5b258de46d713e5484a25cb8aa538af2a5b8196e`, OPEN / DRAFT / UNMERGED. The latest Cloudflare bot comment available identifies `b124791` and reports Build in progress; it does not establish successful preview for current head. Combined status, PR-triggered workflow runs and review submissions returned empty results.


## Session 170 — isolated recovery rehearsal

Owner-run Termux evidence at exact SHA `2e694e281915941b1afcb5e1fda5f452c238538c`: ten-artifact manifest PASS on clean checkout; deliberate corruption of `public/data/jobs/authorities.json` rejected (expected blob `49b08381ec2af26409c3714860d9a094c4295b2d`, actual `150dbce5b5959b384b5d632b62a5bfd2695c18d0`); tracked-file restoration followed by manifest PASS; final disposable clone clean. Evidence proves the manifest guard detects byte changes and tracked-file restoration works. It is not atomicity or database-recovery proof. Full transcript and limits: `docs/project-control/session-reports/SESSION-2026-12-02-170-senior-B2G-1-isolated-recovery-rehearsal.md`.


## Session 171 — generation reproducibility source audit

- Exact tracked relations exporter inspected: missing external `q.q` dependency at `/home/user/apexia_kit/tools`; external default output path; separate SQL reads; unavailable transaction semantics; wall-clock export date; direct final-file write.
- `apexia_kit/tools/gen_numbers.py` and `q.py` absent from current branch tree.
- Parsed `docs/NUMBERS.json`: 138 entries, 11 identities; 90 DB-sourced SQL metrics, 14 historical entries, 33 file-sourced/derived entries. Multiple historical/absolute file references are absent from the current repository.
- `app/jobs/_tests/assert-numbers.mjs` verifies identities and selected artifact counts only; it does not execute SQL or regenerate NUMBERS.
- Historical recovered snapshot contains selected old tools but not the missing query helper or NUMBERS generator and cannot be treated as a current B2G-1 snapshot source.
- No runtime, DB, production or canonical-file changes. Detailed source audit and proposed safe sequence: `docs/project-control/session-reports/SESSION-2026-12-02-171-senior-B2G-1-generation-reproducibility-audit.md`.


## Session 172 — NUMBERS query-to-table inventory

- `docs/b2g/B2G-1_NUMBERS_DB_QUERY_INVENTORY_2026-12-02.csv`: 90 DB-labelled metric rows with exact SQL, referenced tables and source-artifact coverage notes.
- 89 queries reference 14 distinct Jobs tables; `authorities.duplicate_removed` is a constant `select 1::int as v` and has no table.
- Missing/partial inputs identified: no `watch_config` snapshot (20 metrics); authority/post/exam omitted query columns; `exam_post.evidence_file`; department and post_department rows intentionally withheld (counts only).
- Detailed report: `docs/project-control/session-reports/SESSION-2026-12-02-172-senior-B2G-1-numbers-query-table-coverage-map.md`. This closes inventory only; no DB query or canonical data write.


## Session 173 — private offline source snapshot contract proposal

- Proposal: `docs/b2g/B2G-1_OFFLINE_SOURCE_SNAPSHOT_CONTRACT_PROPOSAL_2026-12-02.md`.
- Pins structural schema reference `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql`, blob `b5cf29aae63cc21d15372d62198e318718a2d7b0`; reference is schema-only, captured 2026-11-28, no data and not a historical migration chain.
- Specifies 14 source tables, private local JSONL bundle, read-only repeatable-read capture metadata, deterministic transforms, withheld department/post_department public boundary, staging and single-commit publication/rollback.
- Status: NOT OWNER-APPROVED / NOT EXECUTABLE. No database/production access or canonical changes. Session report: `docs/project-control/session-reports/SESSION-2026-12-02-173-senior-B2G-1-offline-source-snapshot-contract-proposal.md`.


## Session 197 — restricted live Jobs source capture and canonical parity

- Report: `docs/project-control/session-reports/SESSION-2026-12-02-197-senior-restricted-source-capture-and-canonical-parity.md`.
- One-statement read-only capture: 15 allowlisted Jobs tables; 590,243-byte payload; capture timestamp 2026-12-02 10:54:43.317824+00; comparison fingerprint `b1fed77ed2b9df3f15194dbd99047998` (MD5 comparison fingerprint only, not an authenticity/security proof).
- Table populations: authority 268; department 50; exam 35; post 348; vacancy 7; exam_authority 59; exam_post 145; post_department 238; authority_post 380; vacancy_post 0; notice_vacancy 7; vacancy_supersedes 0; register 4; register_member 70; job_notices 7.
- Audit notebooks are linked in the Session 197 report: restricted role/policy/function validation, three bounded table-capture batches, and final single-statement reconciliation.
- Temporary `b2g1_capture_reader` role, schema/function, table policies/grants and memberships were removed and metadata-verified absent. No source rows or canonical JSON/CSV were changed.
- Live/canonical differences: preserve 12 researched Session 141 post source_url enrichments absent from DB; public departments and post_department remain withheld; live exam cycle tables are empty in the captured snapshot.

## Session 196 — bounded six-record PSC exam triage

- Report: `docs/project-control/session-reports/SESSION-2026-12-02-196-senior-F03-six-PSC-record-bounded-disposition-reconciliation.md`.
- Reconciles existing source evidence for sae-psc, mvi, icds-supervisor, kps, misc-services and forest-service. Bounded triage is complete; MVI Technical scheme/result, ICDS syllabus, Forest Service subject/post facts and cycle/consumer representation remain unresolved. No canonical mutation or new source retrieval.

## Session 195 — exact-head offline validation

- Report: `docs/project-control/session-reports/SESSION-2026-12-02-195-senior-B2G-1-exact-head-validation-and-closure-decision.md`.
- Owner-run exact SHA `8b086f63574873249a3ed8b23dfd503e7dc371ee`: three Node syntax checks; five static CSV projections byte-identical; freshness regression PASS; data-foundation validator 22 checks PASS / 6 warnings / 0 failures; clean worktree. Six warnings remain unwaived; this is not B2G-1 acceptance.

## Session 198 — bootstrap and continuity audit

- Report: `docs/project-control/session-reports/SESSION-2026-12-02-198-senior-bootstrap-continuity-audit-and-B2G1-next-step-plan.md`.
- Verified current PR #15 head `221efe12c25b5b0f5aae0ab2ae7fd734bc04186f`, archive-index omission of Sessions 195–197, and corrected the stale Session 197 WB-DA residual: current relations.json has 13/13 WB-DA evidence_url pointers populated; one separate null belongs to ceowestbengal-wb-gov-in. B2G-1 remains open.


## Session 201 — qualified B2G-1 seal evidence (2026-12-02)

- `docs/project-control/session-reports/SESSION-2026-12-02-200-senior-B2G1-frozen-snapshot-acceptance-review.md` — frozen snapshot scope, 10/10 manifest blob-hash match, prior runtime/CSV/freshness/vacancy/Cloudflare/file-restore/restricted-capture evidence and external-consumer qualification.
- `docs/project-control/session-reports/SESSION-2026-12-02-201-senior-B2G1-qualified-seal-and-B2G2-release.md` — owner-approved independent-review waiver, qualified seal, honest assurance gap, bounded review-loop policy and B2G-2 release.
- Independent review: waived by D-B2G-006; PR #15 review count was zero at seal. Do not cite prior senior sessions as independent reviewers.



## Session 202 — B2G-2 owner-approved plan

- Canonical plan: `docs/b2g/B2G-2_DESIGN_SYSTEM_ACCEPTANCE_PLAN.md` — nine small acceptance gates, cross-cutting safety/governance rules, later B2G sequence, future snapshot-refresh prerequisites and overall B2/M5 closure conditions.
- Decision: D-B2G-013 in `docs/project-control/DECISIONS.md`.
- Owner approval: explicit approval in ChatGPT on 2026-12-02. Approval covers the plan/governance, not blanket authorization for production, database, paid, security-sensitive, deployment or merge actions.
- Next execution evidence to add: B2G-2.1 audit report and repository inventory.

## Session 203 — B2G-2.1 existing Jobs UI/repository audit

- `docs/b2g/B2G-2.1_EXISTING_JOBS_UI_REPOSITORY_AUDIT_SESSION203_2026-12-02.md` — exact-head source inventory, route counts, static generator/CSS/token/component map, build/test workflow, historical M4 evidence, gap map and reuse-first plan.
- Source anchors at `1627a30a94e3e5072d78b35653ba086cfb28fa2d`: `app/jobs/_gen/build.mjs` 9a3754c; `app/jobs/_shared/tokens.css` 191e03d; `primitives.css` df9581e; `app/jobs/pages/jobs.css` bcd539a; `jobs.js` b6c891d; `search.js` 28e6b6a; `package.json` c0c2ebe; `public/jobs/build-report.json` 4a4c9bc.
- Historical M4 evidence: `NOJS_AUDIT.json` (661 pages / 0 failures), `AXE_JOBS.json` (22 route/viewport checks / 0 recorded violations), `M4_EXIT_REPORT.md` (13,111 internal links / 0 broken / 0 missing fragments in earlier run).
- Evidence class: source inspection and historical reports only; no Session 203 runtime validation.

## Session 204 — B2G-2.2 design token foundation

- `docs/b2g/B2G-2.2_DESIGN_TOKENS_CONTRACT.md` — semantic Jobs token roles, typography/weights, spacing, radii, borders, elevation, motion, focus, layout and breakpoint usage.
- `scripts/assert-b2g2-design-tokens.mjs` and `npm run check:b2g2-tokens` — dependency-free focused source validator (committed; not executed via Node in local checkout).
- Source validation at candidate SHA `ad06935e98f6f7e13815924a5da1db75d28b9448`: 65 required tokens, 10 status pairs, minimum contrast 8.45:1, ink/cream 14.71:1, ink/gold 9.38:1, no raw colour literals/numeric font weights in component CSS; motion/print/focus/breakpoints present.
- Updated `docs/COLOUR_PROVENANCE.md`; normalized `tokens.css`, `primitives.css`, `jobs.css`; package check added without changing the main build command.
- Generated `public/jobs/assets/jobs.css` unchanged by design; integration is B2G-2.7. No frozen data/public artifact mutation.

## Session 205 — B2G-2.3 core reusable components

- `docs/b2g/B2G-2.3_CORE_COMPONENTS_CONTRACT.md` — 29 HTML factory exports, CSS primitive variants/states, null/zero semantics, trusted HTML slots, X7 contact contract and component usage boundaries.
- `app/jobs/_tests/b2g2/core-components.test.mjs` — 12 Node built-in component contract tests.
- `app/jobs/_tests/m2b/composites.mjs` — 33 break-it cases; static check confirms 33/33 mutation anchors exist in current `composites.mjs`; obsolete `staleState` reference aligned to `snapshotState`.
- `npm run test:b2g2-components` — opt-in command for both test sets; committed, not executed in this remote-only session.
- Neutral unknown/not-published pill mapping and dashed-ring CSS source added. Public generated CSS intentionally unchanged until B2G-2.7.

## Session 206 — B2G-2.4 shared layout/navigation

- `docs/b2g/B2G-2.4_SHARED_LAYOUT_NAVIGATION_CONTRACT.md` — shared shell, landmarks, header/footer current-page semantics, breadcrumbs, mobile wrapping and 44px target contract.
- `app/jobs/_gen/build.mjs` — footer moved outside main; brand/footer `aria-current`; Downloads/About current routes.
- `app/jobs/pages/jobs.css` — full-width mobile wrapping nav below 560px, active home/footer styles.
- `app/jobs/_tests/b2g2/shared-layout.test.mjs` — six Node tests; `npm run test:b2g2-layout`.
- Source/sample validation at candidate SHA `ae171d7c3bfb4d10648f50d662ea5dbc78fd7552`: footer sibling order, six nav destinations, active routes, sample generated pages, 44px targets and no-sticky rules pass. Node/browser tests not run; public output intentionally unchanged until 2.7.

## Session 207 — B2G-2.5 Jobs-domain component evidence

- `docs/b2g/B2G-2.5_DOMAIN_COMPONENTS_CONTRACT.md` — authority/exam/post/notice/contact/search/filter/count/load-more contracts and stale-output reconciliation.
- `app/jobs/_gen/composites.mjs` — exam row now labels its count “Verified conducting bodies: N”; no legacy exam associations are counted as verified.
- `app/jobs/_tests/b2g2/domain-components.test.mjs` — eight fixture-based Node tests; `npm run test:b2g2-domain`.
- Frozen fixture checks: 268 authorities (226 with source URL, 42 without); 35 exams (0 exam-level source URLs; 0 verified cycle edges; 59 legacy edges); 348 posts; 7/7 notice/vacancy joins unique with source URL equality; all four X7 contact states; fixed-clock status counts 2 panel / 2 closing soon / 1 cancellation / 2 closed.
- **2.7 drift evidence:** current generated sites output says 28 conduct examinations/240 publish jobs vs 0 verified cycle edges in current relations; notices output built 2026-11-23 still shows 2026-11-26 as Closing soon, although 2026-12-02 build clock derives Closed. Generated output remains unchanged and stale pending 2.7.


### B2G-4.2 Session 223 live data evidence (2026-12-04)
- Live branch file: public/data/jobs/relations.json, Git blob 15126f62c5949d16818bf230d8bd8d9212abd0c1.
- Read-only in-memory inspection: 7/7 vacancy→notice matches unique under current memo/reference join; 7/7 paired notice source hrefs and vacancy source_url values present and HTTPS; each pair points to same PDF, yielding one deduped source link. Two notice records share a truncated slug but remain distinct by memo and href. No PDF content inspection.
- Scope is data-pairing/source presence only; does not prove generated page HTML, route/sitemap, accessibility or source-content accuracy. See Session 222 report addendum. B2G-4.2 not accepted/sealed.


## Session 224 — B2G-4.2 isolated helper runtime and template review

- Report: `docs/project-control/session-reports/SESSION-2026-12-04-224-senior-B2G4-2-isolated-runtime-and-template-review.md`.
- Exact helper/test source copied from recorded candidate `79be8ac22d2d3a67b57bdd90f2cd071aab16c09d` into temporary isolated runtime; Node v22.16.0, both syntax checks PASS, 10 fixture assertions PASS.
- Generator source inspection confirms safe escaped HTTPS source links, dedupe, separate recorded notice state/date-derived status and committed-snapshot/non-live disclosure.
- Evidence is bounded: full repository, Jobs/Life generation, generated route/output, frozen-data parity and browser/device/preview remain NOT RUN/NOT VERIFIED.

## Session 225 — acceptance-path audit

- Report: `docs/project-control/session-reports/SESSION-2026-12-04-225-senior-B2G4-2-acceptance-path-and-live-head.md`.
- Live PR #15 head `c49623ac62904566b8f89c4ab64c516147b5cd5a`, OPEN/DRAFT/UNMERGED; aggregate PR stats are not this session's diff. No workflow runs returned for latest head.
- Standard npm build does not invoke standalone Jobs or Life Engine generators; explicit Jobs→Life generation and output/data parity remain required.
- Full exact candidate runtime/generation remains NOT RUN; Session 224 isolated helper/test syntax and 10 assertions PASS only.

## Session 245 — B2G-5 sub-milestone plan and Actions evidence
- `docs/b2g/B2G-5_SUBMILESTONE_DELIVERY_PLAN.md`: canonical 5.1–5.8 sequence, dependencies, status, exit criteria and next-senior handover. Planning, not runtime acceptance.
- Actions run 47567825180: Python 3.12 transport-policy/snapshot-diff offline unittest PASS; validation through regressions, Jobs→Life generation, route/link/frozen-input/diff checks passed; overall workflow failed only final non-fast-forward generated-output push. Artifact 15953091620; three Life generated files differ in runner; remote unchanged. Reconcile before push.
- Sessions 242–243 modules remain offline prototypes. No network client, DNS pinning, persistence atomicity, Worker/Cron or publication runtime proof.


## Session 246 — B2G-5.1/5.2 offline scope and identity evidence (2026-12-06)

- Scope authority comparison: `docs/b2g/B2G-5.1_SCOPE_HIERARCHY_RECONCILIATION_2026-12-06.md`; source M5 v2 baseline, B2G-0 adoption, M5 Stage 1/2 proposal, Stage 2 schema reconciliation and B2G-5 architecture review. Decision unresolved; runtime remains blocked.
- Offline implementation: `app/jobs/_watch/identity_contract.py`; tests: `app/jobs/_tests/m5/test_identity_contract.py` (seven cases: source/item determinism, conservative URL handling, provisional fallback, revision/capture hashes, complete/incomplete state validation).
- Workflow: `.github/workflows/b2g42-acceptance.yml` Python unittest step now includes identity alongside transport-policy and snapshot-diff. Actions run `47570362874` / commit `f8609902b8a68af2c56fcd67ae545345ac712430` queued at last lookup; PASS pending.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-246-senior-B2G5-1-scope-hierarchy-reconciliation.md`. No runtime/network/live DB/resource evidence.


## Senior Session 247 — B2G-5 offline contract integration (2026-12-06)

PR #15 remains OPEN/DRAFT/UNMERGED. Tested code/workflow candidate `55f535642b3e2f1a36b3d07e8b1d96417a91d220`; final verified branch head after Actions-generated output commit: `7a84a2a12c317e074977495ec3c86be061c2669f`.

B2G-5.2 identity/provenance/completeness and B2G-5.4 snapshot diff are hardened offline contracts. Added B2G-5.5 deterministic batch manifest/idempotency/prepared-commit/recovery in-memory simulation and B2G-5.6 explicit human-review/correction/supersession/withdrawal lifecycle model. Five Python suites ran **37/37 PASS** in Actions run `47571371947`; the complete B2G-4.6 acceptance workflow also passed all steps. Generated-output push succeeded as commit `7a84a2a...`; artifact `15953593006`. The previous non-fast-forward output-push blocker is resolved for this candidate; cross-run reproducibility is still not independently proven.

Limitations: 5.5 is an in-memory simulation, not DB atomicity proof; 5.6 has no auth/durable audit/publication integration. 5.1 owner scope direction remains unresolved; 5.3 real transport security is not implemented; 5.7 account-specific zero-cost headroom NOT ESTABLISHED; 5.8 not started. No network fetch, Worker/Cron, live DB/schema/write, secret, deployment, paid resource or billing action. B2G-4 remains accepted sealed with qualifications; B2F G-11 deferred/open/not sealed; M5 not accepted; G6/M6 not started. See Session 247 report.


### Session 247 — B2G-5.7 published limits reviewed

Official Cloudflare, Supabase and GitHub free-tier documentation has been summarized in `docs/b2g/B2G-5.7_ZERO_COST_CAPACITY_AND_WORKLOAD_MATRIX_2026-12-06.md`. Published ceilings are documented, including Workers 100,000 requests/day, 10 ms CPU, 50 subrequests/request and five Cron triggers/account; Supabase Free two active projects, 500 MB DB/project, 1 GB storage, 500,000 Edge Function invocations and inactivity pausing; and GitHub Actions public/private allowance distinctions.

**B2G-5.7 remains BLOCKED / NOT ESTABLISHED.** These are published limits, not the user's account usage/headroom. Source polling frequency, pagination, retries, capture bytes, retention, actual project usage, shared quotas and applicable Supabase egress meter remain unverified. No account access, usage query, billing/setting change, provisioning, network poll or runtime action.


## Senior Session 248 — B2G-5 offline transport, recovery and vertical-slice hardening (2026-12-06)

- Tested code/test SHA: `30747f7ecdb753b28ff7d0a393a1c6a6fea4b120`; PR #15 latest verified head after generated output: `b583a8c6a5e20ba7c35223ad2a2dad555f170d88`.
- Actions run `47572825137` / run 69: SUCCESS; 50/50 Python tests; full B2G-4.6 acceptance workflow PASS; generated output fast-forward push successful.
- Artifact `15954822626` (1.49 MB), SHA-256 `5e8516681bc25db518ac245cc2ffe66fe54f6a898ebd1161c6990cb787bab34d`.
- New offline vertical-slice test: `app/jobs/_tests/m5/test_offline_pipeline.py`; transport-policy adversarial fixtures expanded; batch manifest tamper/recovery and review timestamp/evidence validation tests expanded.
- Transport threat model: `docs/b2g/B2G-5.3_SOURCE_TRANSPORT_THREAT_MODEL_2026-12-06.md`.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-248-senior-B2G5-offline-transport-recovery-hardening.md`.
- No network/DNS/socket/HTTP, Worker/Cron, live DB/schema/write, secrets, deployment, billing or paid resources. 5.1/5.7 remain blocked; 5.3 policy-only; 5.5/5.6 simulations; 5.8 broader integration open.


### Session 248 addendum — recovery replay vertical slice

- Candidate SHA `656a1a0eda6a5bfb8f35d49150cad5d596974f63`; Actions run `47573230257` / run 70 **SUCCESS**.
- **50/50 Python tests**, full B2G-4.6 acceptance workflow PASS; generated output push `785a632d10f74b4f75aa9b75e1af5066405f96d4`.
- Artifact `15953914632`, SHA-256 `b49e1f43a370cca83cc10f2f16f24956600fcb92fa74010c6bfca7825b8dacb4`.
- Offline vertical slice now includes injected pre-visibility crash, PREPARED invisibility, recovery, idempotent prepare/commit, then human review/publication.
- No network/DNS/socket/HTTP, Worker/Cron, live DB/schema/write, secrets, deployment, billing or paid resources.


### Session 248 addendum — capture provenance integration
- Exact candidate `bb6b9e8b157adfeb1e19a43fe1272a6886c3560c`; Actions run `47573556142` / run 71 SUCCESS.
- 50/50 Python tests; full B2G-4.6 workflow PASS; generated output `e185fbc946b15e3c19ebc19649c72fd98a29b82d`.
- Artifact `15954968070`, SHA-256 `6379549d6d46881c7a6d29b33120972c1f99c6a0ce3e55a105cb7ab029b89118`.
- Offline pipeline now includes deterministic capture identity and poll-state validation; incomplete FETCH_ERROR with item count is rejected.


### Session 248 addendum — capture-linked review audit
- Exact candidate `61e6bbaf704e2a02206dceac791e574476c26263`; Actions run `47573804016` / run 72 SUCCESS.
- 50/50 Python tests; full B2G-4.6 workflow PASS; generated output `397c5e2607f7ca5900ed7fbc68d18bbf088af6e9`.
- Artifact `15955028291`, SHA-256 `437f471dd55f8de03d74893b9727748c4f6233803ea79434e88e65d759eb6614`.
- Review approval and correction-approval audit events now retain evidence references linked to deterministic capture identities. These remain in-memory references, not durable evidence objects.


### Session 248 addendum — reuse existing M5 source capture and Stage 1/2
- Exact candidate `2a8a9102b11c5487e8b3c9dcaa0133410e756105`; Actions run `47574165059` / run 76 SUCCESS.
- 58/58 Python tests, including existing source_capture suite; full B2G-4.6 workflow PASS; generated output `8dc0a816cee3807a6032c1314fe3d9f30891956d`.
- Artifact `15954994251`, SHA-256 `18e403f782791a7e76c2057fbecf90b6216d1c7ba0946f503881bd18fda10161`.
- Offline vertical slice adapts M5 source_capture record, builds/verifies Stage 1, derives Stage 2, and uses the Stage 1 revision hash for snapshot/batch identity.


### Session 248 addendum — existing M5 family-reader gate reuse
- Exact candidate `1a81b4507cf524015fb9d85248b63d22ae34f941`; Actions run `47574501264` / run 78 SUCCESS.
- 68/68 Python tests including existing source_capture and family_reader suites; full B2G-4.6 workflow PASS; generated output `a67066350231f79dd71fd87a6be5814c872c3fcd`.
- Artifact `15955079694`, SHA-256 `a002496fcb0507c4bc44e6046d9ce3d608972b445d8148c3fff7d8c90adca6fc`.
- Offline vertical slice invokes family_reader.build_cards; complete pagination emits verified Stage 1/Stage 2, incomplete pagination emits no cards.


### Session 248 addendum — in-memory same-process batch concurrency
- Exact candidate `21550c7bba8f33f6f34f15b39afe77f56828eab8`; Actions run `47574816241` / run 80 SUCCESS.
- 69/69 Python tests; full B2G-4.6 workflow PASS; generated output `2e0eaf5003c706de0ec9993dee89c314702ee41d`.
- Artifact `15955298730`, SHA-256 `06a6029b2a0a79a39ff249e4d36da34538e9305ed5431d242d5d98333b1cea7a`.
- In-memory ledger serializes operations under RLock; 32-worker same-process prepare/commit replay converges to one committed batch. Not a distributed lock or DB concurrency proof.


### Session 248 addendum — complete-empty reader/batch path
- Exact candidate `93f7bbc18a6b8b8ad7777ef496a71bb91b0414c4`; Actions run `47575104888` / run 81 SUCCESS.
- 70/70 Python tests; full B2G-4.6 workflow PASS; generated output `45975b7a9a23e85790b32a057e119db218ff76c1`.
- Artifact `15955183555`, SHA-256 `2510de783cb942ed0bcfb7ab7c9aeec11ec9d19141682c9a9bf433bb1cd7326f`.
- Existing family_reader COMPLETE_EMPTY_LISTING now passes through explicit COMPLETE_EMPTY poll validation and an empty committed manifest with no item rows; incomplete polls remain distinct and cannot infer withdrawal.


### Session 248 addendum — family-reader poll-state adapter
- Exact candidate `83073c2edb2c0ac3f232d8fff245c4eb31d699f7`; Actions run `47575522035` / run 86 SUCCESS.
- 70/70 Python tests; full B2G-4.6 workflow PASS; generated output `8d4ed98476423b016ad5b467e5fe315d211b9e6d`.
- Artifact `15955278342`, SHA-256 `b055a64cf992cde03c7acfce343f4631c53b149ac62c426ad54709a1197b6510`.
- family_reader terminal-state adapter maps only validated ITEMS and EMPTY results to complete poll states; PARTIAL stays partial; unknown/inconsistent results and bool counts become MALFORMED.


### Session 248 addendum — existing M5 persistence partial-write risk
- Exact candidate `e632c808bde641c1e61bf0665cb7aa883ddc3294`; Actions run `47575898265` / run 88 SUCCESS.
- 73/73 Python tests; full B2G-4.6 workflow PASS; generated output `d6cf8c68e28c52abba916a1cbddc505a4af3c5dd`.
- Artifact `15955618233`, SHA-256 `2cdf1e956a2130be56c60eb98c412b822e8c6a72ffa41616ed7053ec5c7e19b7`.
- Offline fake-REST failure injection against M5SupabasePersister proves sequential Stage 1/Stage 2 writes can leave a partial logical batch; retry resumes idempotently. COMPLETE_EMPTY is a no-op without a durable poll manifest.
- Analysis: `docs/b2g/B2G-5.5_EXISTING_PERSISTENCE_FAILURE_ANALYSIS_2026-12-06.md`. No live Supabase/network/schema/write.


### Session 248 addendum — canonical correction revision hash
- Exact candidate `bd2a5daca723a70e2de4769fa7441b53412c8e31`; Actions run `47576342976` / run 90 SUCCESS.
- 74/74 Python tests; full B2G-4.6 workflow PASS; generated output `c54a75d2e24695ee2259aa27ac07db66407e5fcb`.
- Artifact `15956323104`, SHA-256 `70eef3a7a5e1bdbf90875549301b549cc94d6801f5058d52a895fa8e0a2e3505`.
- Correction revision hash with surrounding whitespace is rejected before state mutation.


### Session 248 addendum — exact revision-bound review audit
- Exact candidate `71990f4227372f33162af0111cc81643931798d8`; Actions run `47576704621` / run 93 SUCCESS.
- 75/75 Python tests; full B2G-4.6 workflow PASS; generated output `02bba010d17fa3087e9bf9f7e3925e8a67db76e1`.
- Artifact `15956239275`, SHA-256 `ccafb9297a345cff3b07f3eb46a21b398cf56f4454d27756185114f6c3a8878d`.
- Approval, correction approval and publication events bind to exact revision hashes; correction rejection records the rejected proposed revision.

## Session 262 — B2G-6 submilestone plan artifact

- Plan: `docs/b2g/B2G-6_SUBMILESTONE_DELIVERY_PLAN.md`
- Scope: B2G-6 gates 6.1–6.8 plus B2G-7 readiness 7.0; dependencies, deliverables, checklist, acceptance boundaries and handover.
- Status: plan recorded; gates NOT STARTED. Documentation only; no implementation or runtime evidence.
- Companion: `docs/project-control/session-reports/SESSION-2026-12-06-262-senior-B2G6-submilestones-through-B2G7-readiness.md`.

## Session 263 — B2G-6.1 bootstrap/scope reconciliation

- Live GitHub PR metadata: PR #15 OPEN/DRAFT/UNMERGED; branch senior/b2g-1-data-foundation-2026-12-01; bootstrap head a678482ddafd2edcde0732f79337801f54e0340b0.
- Reconciled Library operating manual, Session 260/D-B2G-019 B2G-5 qualified seal, Session 261 M5→M6 blueprint, Session 262 B2G-6 decomposition and current controls.
- 6.1 COMPLETE for control/scope reconciliation only; no test/runtime/implementation proof. Session report: docs/project-control/session-reports/SESSION-2026-12-06-263-senior-B2G6-1-bootstrap-scope-control-reconciliation.md.
- Next: 6.2 read-only repository capability/evidence inventory. No prohibited runtime or infrastructure actions.


## Session 264 — B2G-6.2 repository capability inventory

- Inventory: docs/b2g/B2G-6.2_REPOSITORY_CAPABILITY_AND_EVIDENCE_INVENTORY_2026-12-06.md — path-level source/host registry, reader/capture, provenance, tests, workflow, archive fixture, persistence/review and capability matrix.
- Session report: docs/project-control/session-reports/SESSION-2026-12-06-264-senior-B2G6-2-repository-capability-inventory-and-qualified-closeout.md.
- Inspected branch HEAD: cd78647f3d2cbfa24b59541c5b6eb4de4432192e; PR #15 OPEN/DRAFT/UNMERGED.
- Disposition: B2G-6.2 COMPLETE WITH QUALIFICATIONS — static inventory only. No test, workflow, network, DB or runtime execution. Next 6.3.


## Session 265 — B2G-6.3 host admission and URL-scope policy (2026-12-06)

- Policy: `docs/b2g/B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md`.
- Defines future admission evidence, host classes, exact-host/subdomain and shared-tenant boundaries, URL normalization, path/query/fragment scope, redirects, expiry/review/revocation and fail-closed outcomes.
- No real host was admitted; no production allowlist or enforcement created.
- No tests, DNS/HTTP/network, browser, archive, Actions, runtime, DB, deployment or billing action performed.
- Qualification: documentary policy only; B2G5-B03 transport and B2G5-B04 account capacity remain open/unknown.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-265-senior-B2G6-3-walled-host-admission-and-url-scope-policy.md`.
- Next: B2G-6.4 independent corroboration/evidence model.


## Session 265 — B2G-6.3 host admission and URL-scope policy (2026-12-06)

- Policy: `docs/b2g/B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md`.
- Defines future admission evidence, host classes, exact-host/subdomain and shared-tenant boundaries, URL normalization, path/query/fragment scope, redirects, expiry/review/revocation and fail-closed outcomes.
- No real host was admitted; no production allowlist or enforcement created.
- No tests, DNS/HTTP/network, browser, archive, Actions, runtime, DB, deployment or billing action performed.
- Qualification: documentary policy only; B2G5-B03 transport and B2G5-B04 account capacity remain open/unknown.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-06-265-senior-B2G6-3-walled-host-admission-and-url-scope-policy.md`.
- Next: B2G-6.4 independent corroboration/evidence model.

## Senior Session 271 — B2G-7.0 readiness and source-lead scope triage (2026-12-06)

- `docs/project-control/evidence/research-recovery-20261124/03_official_additions_and_syllabus/public_syllabus_sources_2026-11-24.csv` — original 21-row B5 discovery lead CSV; blob SHA-1 `10fa57a99d4c848bc3882f5931a0036947b1cc12`. No linked source page/PDF fetched in Session 271.
- `public/data/jobs/exams.json` — 35 family-level exam records; blob SHA-1 `5bf9c33877578fe0a68d1574d2ffad488296071b`; not a cycle denominator.
- `docs/b2g/B2G-7.0_SOURCE_LEAD_SCOPE_DISPOSITION_2026-12-06.csv` — derived 21-row metadata-only triage with stable B5L IDs; no currentness or cycle mapping claim.
- `docs/b2g/B2G-7.0_READINESS_AND_SCOPE_RECONCILIATION_2026-12-06.md` — denominator, lead-scope and 7.0 blocker analysis.
- `docs/project-control/session-reports/SESSION-2026-12-06-271-senior-B2G7-0-readiness-scope-reconciliation.md` — full session record.

- `docs/b2g/B2G-1_EXAM_SOURCE_AND_CYCLE_AUTHORITY_CONTRACT_SESSION150_2026-12-01.md` — blob SHA-1 `184819297a385b7dd04e6f43f46d0094483eeddb`; defines cycle-aware collections but records `exam_cycles[]` and `exam_cycle_authority[]` as empty; 35 family source_url fields null; legacy edges compatibility-only.
- Sessions 100–120 in `docs/project-control/session-reports/` — cycle-specific evidence reports for multiple exam families; not yet reconciled into a unique, complete cycle denominator.

## Senior Session 281 — B2G-7.0 source discovery

- `docs/b2g/B2G-7.0_SESSION277_PRIMARY_SOURCE_EVIDENCE_LEDGER_2026-12-06.csv` — appended S281-WBMSC-040-SECONDARY-001, S281-WBMSC-047-SECONDARY-001 and S281-WBMSC-048-SECONDARY-001. All are third-party-hosted issuer-authored copies and explicitly discovery-only; no raw bytes/hash.
- `docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv` — appended B4C-040/047/048 source qualification and denominator treatment. No base inventory or canonical data changed.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-07-281-senior-B2G7-0-WBMSC-secondary-discovery-and-PSC-index-followup.md`.
- Next: continue primary-source recovery in the exact approved scope; complete the bounded 35-family index review and independent cycle denominator only after source triage.

## Senior Session 281 — B2G-7.0 source discovery

- `docs/b2g/B2G-7.0_SESSION277_PRIMARY_SOURCE_EVIDENCE_LEDGER_2026-12-06.csv` — appended S281-WBMSC-040-SECONDARY-001, S281-WBMSC-047-SECONDARY-001 and S281-WBMSC-048-SECONDARY-001. All are third-party-hosted issuer-authored copies and explicitly discovery-only; no raw bytes/hash.
- `docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv` — appended B4C-040/047/048 source qualification and denominator treatment. No base inventory or canonical data changed.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-07-281-senior-B2G7-0-WBMSC-secondary-discovery-and-PSC-index-followup.md`.
- Next: continue primary-source recovery in the exact approved scope; complete the bounded 35-family index review and independent cycle denominator only after source triage.


## Senior Session 282 — B2G-7.0 WBHRB GNM official downstream evidence

- Official WBHRB homepage https://www.hrb.wb.gov.in/ — notice index identifies Staff Nurses Grade-II (GNM Male & Female), Advertisement R/Staff Nurses, Gr. II/GNM/7/2025 dated 07.08.2025 and lists Memo 278 scorecard, Memo 279 panel-list and Memo 288 panel-list corrigendum for the same advertisement.
- Official issuer-hosted PDF https://www.hrb.wb.gov.in/uploads/notices/notice_6992bf38772f5.pdf — Memo 278 dated 16.02.2026 confirms the CBT was held 31.12.2025 and 01.01.2026 and describes raw /100, pro-rated /85, normalized marks and category-wise interview shortlist threshold. Downstream-cycle evidence only; complete scheme/syllabus remains open; raw bytes/hash not retained.
- Evidence ledger row: S282-WBHRB-062-OFFICIAL-DOWNSTREAM-001; candidate overlay: B4C-062 remains REVIEW_REQUIRED pending original advertisement and full scheme.
- Session report: docs/project-control/session-reports/SESSION-2026-12-07-282-senior-B2G7-0-WBHRB-GNM-official-cycle-cross-reference.md.


## Session 296 — B2G-7.1 qualified seal and B2G-7.2 contract

- Owner decision D-B2G-023: accepts documented 7.1 qualifications and independent-review exception; seals 7.1 and authorizes 7.2 continuation.
- B2G-7.1 residual review: `docs/b2g/B2G-7.1_RESIDUAL_AND_ACCEPTANCE_REVIEW_2026-12-07.md`; 88-row register and custody manifest, 146-link crosswalk, 69 candidate IDs, 35 family slugs, 51 role/provenance/custody mappings, retained PDF hash checks; seven no-overlay candidates and 14 partial/blocked family outcomes remain.
- B2G-7.2 contract: `docs/b2g/B2G-7.2_OFFICIAL_SYLLABUS_SOURCE_INVENTORY_AND_EXTRACTION_CONTRACT_2026-12-07.md`; contract/inventory design only; no source acquisition or bulk extraction.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-07-296-senior-B2G7-1-qualified-seal-and-7-2-controlled-start.md`.


## Session 297 — B2G-7.2 inventory, extraction contract and acquisition proposal

- Read-only gap inventory: docs/b2g/B2G-7.2-A_REPOSITORY_SOURCE_CYCLE_SYLLABUS_GAP_INVENTORY_2026-12-07.md (88 register, 88 custody, 146 lineage, 69 candidate IDs, 51 ledger rows, 35 family outcomes, 21 B5 leads).
- Candidate matrix: docs/b2g/B2G-7.2_SOURCE_CYCLE_SYLLABUS_GAP_MATRIX_2026-12-07.csv (69 rows; inherited candidate population only, not cycle denominator).
- Extraction contract/rubric/fixtures: docs/b2g/B2G-7.2-B_EXTRACTION_REGISTER_EVIDENCE_RUBRIC_AND_FIXTURE_MATRIX_2026-12-07.md (provisional fields, E0–E5 evidence grades, separate statuses, 20 synthetic adversarial cases; no real extraction/runtime).
- Finite acquisition proposal: docs/b2g/B2G-7.2-C_FINITE_OFFICIAL_SOURCE_RETRIEVAL_PROPOSAL_2026-12-07.md (17 official-source target groups; owner approval required before retrieval).
- Contract progress addendum: docs/b2g/B2G-7.2_OFFICIAL_SYLLABUS_SOURCE_INVENTORY_AND_EXTRACTION_CONTRACT_2026-12-07.md; Session 297 report: docs/project-control/session-reports/SESSION-2026-12-07-297-senior-B2G7-2-source-inventory-contract-and-acquisition-proposal.md.


## Session 298 — approved B2G-7.2-D 17-group source inspection

- 17-group result register: docs/b2g/B2G-7.2-D_APPROVED_17_GROUP_SOURCE_CHECK_REGISTER_2026-12-07.csv — ACQ-01..17 outcomes, exact locator checks, explicit raw-byte/hash/page unknowns, and extraction status.
- B2G-7.2-D acquisition attempt report: docs/b2g/B2G-7.2-D_APPROVED_SOURCE_ACQUISITION_AND_EXTRACTION_ATTEMPT_2026-12-07.md — source index checks, source/cycle/post distinctions, stop-rule compliance, custody/extraction limitations and gates.
- Official sources inspected: WBPSC notice/syllabus indexes; WBSSC SLST candidate portal; WBHRB official homepage; WBMSC issuer root (blocked); PRD notification index; Bankura and Purba Medinipur district court indexes; City Civil Court official examination notice 12397. See acquisition report for exact URLs.
- Session 298 report: docs/project-control/session-reports/SESSION-2026-12-07-298-senior-B2G7-2-approved-17-group-source-inspection.md.
- No new source-byte retention or SHA/page/MIME claims. Search/mirror results remain discovery-only; no page-level syllabus extraction. Next: 7.2-E QA/residual review.


## Session 299 — B2G-7.2-E source register QA

- QA/residual review: docs/b2g/B2G-7.2-E_SENIOR_QA_AND_SOURCE_PASS_RESIDUAL_REVIEW_2026-12-07.md — CSV-aware structural checks and cross-artifact reconciliation; 17 unique ordered ACQ rows, no raw-byte/hash/extraction overclaims, seven residual candidate IDs preserved; source-byte custody and page-level syllabus extraction remain open.
- Session report: docs/project-control/session-reports/SESSION-2026-12-07-299-senior-B2G7-2-register-QA-and-source-residual-review.md.
- Next: owner-facing residual/scope decision packet; any further source acquisition requires new exact approval.


## Session 300 — official HRB GNM syllabus extract

- Official HRB CBT syllabus PDF (Ad 7/2025; Memo 941 dated 03.11.2025): https://www.hrb.wb.gov.in/uploads/notices/notice_69089e8ecf76c.pdf — opened from the issuer's official notices index, page 1 text-inspected; 12 source-verbatim headings extracted; original bytes not retained/no hash.
- Extraction register: docs/b2g/B2G-7.2-D_HRB_GNM_7-2025_OFFICIAL_CBT_SYLLABUS_EXTRACT_2026-12-07.csv (12 ordered headings, source artifact ID, exact issuer URL, page 1 locator, custody qualification).
- Updated 17-group register: docs/b2g/B2G-7.2-D_APPROVED_17_GROUP_SOURCE_CHECK_REGISTER_2026-12-07.csv; ACQ-09 now extracted; all 17 rows still raw-byte false/SHA blank.
- Updated 7.2-D attempt report and 7.2-E QA residual review include Session 300 follow-through. Session report: docs/project-control/session-reports/SESSION-2026-12-07-300-senior-B2G7-2-official-HRB-GNM-syllabus-extraction-and-register-revalidation.md.


## Session 301 — next source follow-up approval proposal

- Exact 12-group next pass proposal: docs/b2g/B2G-7.2_NEXT_BOUNDED_OFFICIAL_SOURCE_FOLLOWUP_PROPOSAL_OWNER_APPROVAL_2026-12-07.md — prepared from existing source/cycle/syllabus gaps; NP-01..12 known official locators, manual/read-only/$0 one-pass scope and stop rules; NO external retrieval performed; OWNER APPROVAL REQUIRED.
- Session report: docs/project-control/session-reports/SESSION-2026-12-07-301-senior-B2G7-2-next-bounded-source-scope-proposal.md. Next owner decision is approve exact NP-01..12 or decline and keep repository-only work.
## Sessions 313–315 evidence additions (2026-12-07)

- `docs/b2g/B2G-7.3_ADVERSARIAL_HIERARCHY_AND_PHASE15_MODEL_REVIEW_SESSION313_2026-12-07.md` — exact Phase 1.5 registry/validator review, A01–A30 and route/event/provenance recommendations.
- `docs/b2g/B2G-7.3_OWNER_APPROVED_IDENTITY_AND_PROVENANCE_CONTRACT_SESSION314_2026-12-07.md` — owner-approved working architecture and detailed identity/provenance/normalization contract.
- `docs/b2g/B2G-7.3_ADVERSARIAL_FIXTURES_SESSION314_2026-12-07.json` — 30 synthetic A01–A30 vectors; not executed.
- `docs/b2g/B2G-7.3_CONSUMER_COMPATIBILITY_AND_REVERSIBLE_ADAPTER_MATRIX_SESSION315_2026-12-07.md` — bounded consumer read/write matrix and reversible adapter/rollback design.
- Session reports 313, 314 and 315 are indexed in `docs/project-control/session-reports/README.md`.


## Session 348 — path-level public resource inventory

- `docs/b2g/B2G-8.3_PUBLIC_RESOURCE_INVENTORY_SESSION348_2026-12-08.csv`: 762 public blobs, exact path + Git blob size + blob SHA + provisional bucket/disposition/reason. One blueprint excluded; 761 resources not admitted pending semantic review. This is not a cache allowlist and Git blob sizes are not transfer/device measurements.
- Inventory generated from recursive Git tree at Session 348 source head `9595bdc445f60925d534dccf501c02a3e966cb0a`; follow-on documentation commit `b2ac7214324c511ea488d7bcf5b0f5ff05e67c25`.

- Session 348 publication commits: `b899cad7d11be8f275e655088c38280a165f4667` (report/control); `b2ac7214324c511ea488d7bcf5b0f5ff05e67c25` (762-row resource CSV); `6d625f2a256be1ee2697342fee76946ebe15ebed` (report/assessment/evidence/current-state addendum). Exact-head Cloudflare check in progress at last retrieval.

## B2G-8.3 Sessions 349–351 — path, dataset and asset disposition (2026-12-08)

- `docs/b2g/B2G-8.3_SESSION349_PATH_CLASS_DISPOSITION_2026-12-08.md`: 762-row inventory arithmetic and path-class disposition; 761 NOT_ADMITTED, 1 EXCLUDED.
- `docs/project-control/session-reports/SESSION-2026-12-08-349-senior-B2G8-3-path-class-disposition.md`: Session 349 exact repo/PR reconciliation, inventory QA, trust and next gate.
- `docs/b2g/B2G-8.3_SESSION350_DATASET_CACHE_ELIGIBILITY_REVIEW_2026-12-08.md`: all 13 public Jobs data files; schema/null/row counts; notices/vacancies network-only; no cache admission.
- `docs/project-control/session-reports/SESSION-2026-12-08-350-senior-B2G8-3-dataset-cache-eligibility-review.md`: Session 350 dataset source review.
- `docs/b2g/B2G-8.3_SESSION351_ASSET_AND_PRODUCER_CHAIN_MAPPING_2026-12-08.md`: nine static assets, search payloads, Life catalogue, localStorage boundary and Jobs generator; all candidates NOT_ADMITTED.
- `docs/project-control/session-reports/SESSION-2026-12-08-351-senior-B2G8-3-asset-and-producer-chain-mapping.md`: Session 351 asset/producer-chain review.

Sessions 349–351 are read-only source/metadata investigations and project-control records. No resource allowlist or cache writes, no trust key/secret, no app/DB/auth/production/deployment/billing change, and no browser/Android/runtime test. B2G-8.3 remains IN PROGRESS / NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED.


## Session 358 — B2G-8.4 exact-head source audit (2026-12-08)

- Primary: GitHub PR #23 https://github.com/eduapexia-hub/apexia/pull/23 and branch `senior/b2g84-network-status-live-region-2026-12-08`, exact reviewed HEAD `61901c3f4fbc3c1142cd8a2e7df59560c4bf342f`.
- PR metadata: OPEN/DRAFT/UNMERGED, 28 commits, 16 files, 340 additions / 30 deletions.
- Cloudflare PR comment for commit `61901c3`: BUILD IN PROGRESS only. Exact-head combined status empty; Actions workflow-run query empty.
- Reviewed source: `components/PwaSetup.tsx`, `app/practice/page.tsx`, `app/daily-quiz/page.tsx`, `components/DbPublic.tsx`, `components/LiveStrips.tsx`, `app/exams/live/page.tsx`, `app/tests/live/page.tsx`, `app/syllabus-prototype/page.tsx`, `components/BlueprintInspector.tsx`, `lib/livepool.ts`, `components/LearnJourney.tsx`, `components/PushSetup.tsx`.
- Nine static source-contract tests authored but not executed. Session 358 report records residual silent-failure consumers and required next validation. Source review is not runtime evidence.
- Report: `docs/project-control/session-reports/SESSION-2026-12-08-358-senior-B2G8-4-remaining-request-state-and-recovery-audit.md` (commit `6b6c2d0e3a326ee2879acdf05c7270b06d78fe5d`).


## Session 359 — B2G-8.4 exact-revision CI validation (2026-12-08)

- Workflow: `.github/workflows/b2g84-network-ux.yml` (read-only contents permission; npm ci; focused tests; TypeScript; production build).
- Exact tested SHA: `3178e68ad9be74158419083d721540b61eec22b2`.
- GitHub Actions PR run: [48114157476](https://github.com/eduapexia-hub/apexia/actions/runs/48114157476). npm ci PASS; `npm run test:b2g84-network-ux` PASS (9/9); `npx tsc --noEmit` PASS; `npm run build` IN PROGRESS at last query; no build result may be inferred.
- Initial run at SHA `78b4345d819fc7d80d42cb6c4e236862711fede8` failed due an invalid source-test expectation. Fixed assertion to verify actual state declarations and no state reset in retry effect; corrected run passes.
- Report: `docs/project-control/session-reports/SESSION-2026-12-08-359-senior-B2G8-4-exact-revision-validation-and-closeout-gate.md` (report commit `58b0db54e77cb9823db720fbc2bf248278fa5a35`).
- Remaining 8.4 implementation and manual gates are recorded in the report; milestone NOT SEALED.


### Session 359 final CI result

- Workflow run [48114157476](https://github.com/eduapexia-hub/apexia/actions/runs/48114157476) completed SUCCESS on exact code SHA `3178e68ad9be74158419083d721540b61eec22b2`.
- npm ci PASS; `npm run test:b2g84-network-ux` PASS (9/9); `npx tsc --noEmit` PASS; `npm run build` PASS.
- Current branch HEAD at comparison time `c19d0a160ec763a86cfa06e839f07b8512361398` is six commits ahead and zero behind; all six commits are documentation-only. The tested app/test/workflow source is unchanged since the passing SHA.
- Cloudflare PR preview on latest docs HEAD was BUILD IN PROGRESS at last query; do not claim preview completion.
\n\n### Session 362 — AdminEditors nested mutation audit\n\n- Exact source HEAD: `f6ad095a19396a3f63ed73349eabd44ca0f087fc`; AdminEditors blob SHA: `2c50a9e1cafa775d336af82bf4236c2f2a394121`.\n- PR #23 remains OPEN/DRAFT/UNMERGED.\n- Read-only source inventory found unguarded CRUD/deletes/nested creates/import/generate/attach/detach, unsafe partial CSV retry/input clearing, possible published test orphans on link failure, untracked storage cleanup failure and admin list error/empty ambiguity.\n- No tests/build/Actions/runtime/DB/deployment run in Session 362. See `session-reports/SESSION-2026-12-08-362-senior-B2G8-4-admineditors-nested-mutation-audit.md`.\n

### Session 363 — AdminEditors remediation and exact-candidate validation

- Branch `senior/b2g84-admineditors-audit-2026-12-08`; final tested code SHA `1ba01b96dfef24ad6b95c46edae0d1b0f221e5e9`.
- GitHub Actions run [48135043358](https://github.com/eduapexia-hub/apexia/actions/runs/48135043358) SUCCESS: B2G-8.4 network UX 28/28; AdminEditors safety 12/12; `npx tsc --noEmit` PASS; `npm run build` PASS; 1,300/1,300 static pages; repository build assertions PASS.
- AdminEditors tests cover guards, failed-row CSV retry, generation compensation, question-link serialization, resource cleanup, all-seven-editor load error/empty states and accessible status semantics. These are source-contract tests, not live API/browser interaction evidence.
- Dependency install still reports 8 vulnerabilities (1 moderate, 7 high); no upgrades applied. See `session-reports/SESSION-2026-12-08-363-senior-B2G8-4-admineditors-mutation-hardening.md`.


### Session 374 — B2G-8.5 exact-head CI and PR source continuity

- Exact tested application candidate: `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`; Actions run [48158453887](https://github.com/eduapexia-hub/apexia/actions/runs/48158453887) SUCCESS.
- Eight B2G-8.5 source tests; inherited B2G-8.4 network UX/AdminEditors suites; locked dependency install; TypeScript; production build and repository assertions all PASS.
- PR #25 current head `b4b39d701b7df2daaf3e37b0e8250cb78aeb6c5d`; compare from tested candidate: 12 commits ahead, zero behind, changed paths only project-control docs, session report archive and work register. No app/test/package/workflow changes after exact CI.
- Cloudflare preview success bot comment for b4b39d7 is preview-only evidence; not production or rendered accessibility proof.
- Session 356 manual/device matrix remains NOT RUN; see Session 374 report. B2G-8.5 not sealed.


### Session 376 — current source delta and layout risk

- PR #25 current head `8d287971f694c69c2e5bd529d8ee0e2ab8f76aca`; compare from exact tested candidate `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`: 25 commits ahead, 0 behind, changed paths only docs/control/session-report/work-register. Source/test/package/workflow unchanged after Actions run 48158453887 SUCCESS.
- Run 48158471966 CANCELLED; do not count it as evidence.
- Session 376 source review identifies a potential fixed top-notice overlap risk at narrow/200% zoom when multiple variable-height status states coexist. Not confirmed without rendered browser/device execution. Manual matrix remains NOT RUN; see Session 376 report.


### Session 377 — responsive PWA status stack source change

- App commit `e78a8a5480cbf2d26e546c9653ed102e014e8368`: consolidates PWA status notices in responsive measured stack; replaces fixed top offsets; moves install prompt beneath stack. Test commit `dffc36bab1f71d913bfae869a93b2036da72b440` adds ninth source contract; workflow PR base corrected in commit `e8823288a5c6e2ba7fa4a2a913d2dc940251d6a3`.
- Exact Actions run 48231321251 at test SHA dffc36bab1f71d913bfae869a93b2036da72b440 PENDING at report checkpoint; not PASS. Earlier successful run 48158453887 is old-source evidence only.
- Manual rendered/device/assistive-tech/network/storage/worker/push/no-JS gates remain NOT RUN. See Session 377 report.


### Session 378 — bounded install prompt follow-up

- App source commit `0a868c984ccf29607fd8c74ee12b82e295d06239`: content-sized/max-height bounded install prompt with internal vertical overflow when shifted beneath measured status stack. Test follow-up/latest PR head `a76d588648c43c80849f8ea5f5d27226301ef4fe`.
- Actions run 48231321251 still PENDING with empty job list for earlier SHA dffc36bab1f71d913bfae869a93b2036da72b440; no exact latest-head run surfaced. New source/build gate NOT VERIFIED. Manual browser/device acceptance NOT RUN. See Session 378 report.


### Session 402 — WBSSC and WBCSC identity/cycle evidence (2026-12-09)

- WBSSC current portal: https://www.westbengalssc.com/otrgrpcd/recruitment/ — lists 2nd SLST(AT) 2025, 1st SLST(SPL EDU) 2025 and 1st SLST(NTS) 2025; directs AT 2025 notice readers to the old site. NTS brochure: https://www.westbengalssc.com/otr/downloads/nts/How%20to%20apply%20NTS_latest.pdf.
- Old-host NTS Group-D 2025 notice (05-11-2026): https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_PriliminaryInterviewList_GroupD_1stSLSTNTS2025_05_Nov_2026merged.pdf. Old-host Upper Primary 1st SLST(AT) 2016 counselling notice (05-11-2026): https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_Counselling_Upper_79_Petitioners_1stSLSTAT2016_05_Nov_2026.pdf.
- WBCSC mandate: https://www.wbcsc.org.in/wbcsc/Default.aspx. Online SET/recruitment portal: https://www.wbcsconline.in/. 27th SET Advt. 27/SET: https://www.wbcsconline.in/UploadDocument/Notice/728/27%20SET.pdf; extension: https://www.wbcsconline.in/UploadDocument/Notice/734/27TH%20WB%20SET.pdf.
- Evidence is cycle/role-scoped; SET is eligibility, not appointment. College recruitment recommendations are distinct from employer appointment. Session 402 report contains the detailed claims and limitations.


### Session 403 — Panchayat and Upper Primary evidence (2026-12-09)

- P&RD Notification I/488949/2024 dated 27-02-2024, 6,652-post direct recruitment; district DLSCs and separate GTA hill-area DLSC: https://pnrdblob.blob.core.windows.net/public/PNRD_HRMS_PROD/BULLETINBOARD_IMG/f71af53b-09f1-4906-b5c8-357c96565feb-Order%20Copy.pdf
- P&RD Order 5198-PN/O/III/2E-12/2012 dated 28-08-2023, district DLSC framework: https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf
- Official P&RD Panchayat Recruitment Management System: https://wbprms.in/
- WBSSC issuer-authored 1st SLST(AT) Upper Primary 2016 notification copy (third-party host; source-host limitation retained): https://www.wbsschelpdesk.com/info/downloads/TET2015/Notification-UPPER_PRIMARY-2016_web.pdf
- WBSSC old-host Upper Primary 2016 counselling notice: https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_Counselling_Upper_79_Petitioners_1stSLSTAT2016_05_Nov_2026.pdf
- WBBPE official notice index identifies TET-2022 and TET-2023 as Classes I-V Primary: https://wbbpe.wb.gov.in/pages/notice.aspx
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-403-senior-B2G9-1-panchayat-and-upper-primary-evidence-reconciliation.md`. Session 403 CSV annotations: F07 rows #13, #14, #53, #54; no canonical cycle/relationship binding.



### Session 404 — PSC Clerkship annual cycle separation (2026-12-09)

- PSC official notification/announcement index: https://psc.wb.gov.in/notification_announcement.jsp — Clerkship Examination 2024 indicative announcement, Advt. 12/2024, uploaded 23-12-2024.
- PSC official detailed advertisement for Clerkship Examination 2023, Advt. 13/2023: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement
- PSC official indicative advertisement for Clerkship Examination 2023, Advt. 13/2023: https://psc.wb.gov.in/Download?param1=An_20231013153904_INDICATIVECLERKSHIP.pdf&param2=advertisement
- Session 404 report: `docs/project-control/session-reports/SESSION-2026-12-09-404-senior-B2G9-1-PSC-clerkship-cycle-separation.md`. F07 edge #3 annotated; 2023/2024 are separate cycles; 2024 detailed advertisement/post list not recovered; no canonical cycle join.



### Session 404 extension — PSC Food SI 2018 cycle

- PSC official result/recommendation, Sub-Inspector in Subordinate Food & Supplies Service, Grade-III, 2018, Advt. 26/2018: https://psc.wb.gov.in/Download?param1=20210305114504_MeritList_26-2018.pdf&param2=advertisement
- PSC official annual report 2020-21, records 27-01-2019 examination date for Advt. 26/2018: https://psc.wb.gov.in/Download?param1=202412091642_AR20-21.pdf&param2=annual_report
- Scope limitation: original detailed advertisement/rules not recovered; do not generalise beyond that cycle. F07 edge #9 annotated; no canonical cycle ID.



### Session 409 — court recruitment authority and portal boundaries

- High Court Appellate Side Notification 6785-RG (01-08-2024), 291 LDA posts and Formflix application portal: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994
- High Court Appellate Side Employment Notice 2026-RG (22-02-2024), 25 P.A./Stenographer Grade-C posts: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/10771
- City Civil Court Employment Notification 01-2024, English Stenographer and Group-D, separate Judgeship and application portal: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11587
- City Civil Court follow-up notice signed by Registrar, City Civil Court: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12343
- F07 rows #15–22 annotated in `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`; no canonical cycle or relation binding. Report: `docs/project-control/session-reports/SESSION-2026-12-09-409-senior-B2G9-1-court-recruitment-authority-and-portal-boundaries.md`.


### Session 410 — Warder recruitment cycle reconciliation

- WBPRB official 2023 Warder/Female Warder recruitment page: https://prb.wb.gov.in/recruitments/cc1e1084b87b1143
- Issuer-authored 2023 Information to Applicants: https://prb.wb.gov.in/uploads/recruitment/169095868831738.pdf — WBPRB selection stages and merit list; appointing authority deferred to Schedule-I of West Bengal Services (CCA) Rules 1971.
- WBPRB 2020 interview notice for Warders/Female Warders under Directorate of Correctional Services, 2019: https://prb.wb.gov.in/uploads/recruitment/1655498863--1640249541_ff2c9a998b97e5d30b50.pdf
- F07 edge #27 annotated; 2019 and 2023 are distinct cycles; no canonical cycle ID. Report: `docs/project-control/session-reports/SESSION-2026-12-09-410-senior-B2G9-1-warder-recruitment-cycle-reconciliation.md`.


### Session 411 — PSC exam-family cycle separation

- Audit & Accounts: PSC Advt 17/2020 and separate 2019/2023/2024 cycle evidence: https://psc.wb.gov.in/Download?param1=Cur_20201209114222_ADVT172020schemesyllabus.pdf&param2=advertisement ; https://psc.wb.gov.in/Download?param1=An_20200122174110_2735246.pdf&param2=advertisement ; https://psc.wb.gov.in/Download?param1=An_20241207150313_IndicativeAdvertisementNo.10_2024.pdf&param2=advertisement
- Clerkship 2019 and 2023 separate PSC notices: https://psc.wb.gov.in/Download?param1=20210930183411_5-2019.pdf&param2=advertisement ; https://psc.wb.gov.in/Download?param1=An_20241026141833_Announcement.pdf&param2=advertisement ; https://www.psc.wb.gov.in/Download?param1=An_20251104115312_Clerkship_13_23.pdf&param2=advertisement
- Judicial Service 2022 and 2024 separate PSC notices: https://psc.wb.gov.in/Download?param1=An_20221230114718_Indicative.pdf&param2=advertisement ; https://psc.wb.gov.in/Download?param1=An_20250813164604_Advt_WBJS_2024.pdf&param2=advertisement
- WBCS 2023 and 2024 separate PSC notices: https://psc.wb.gov.in/Download?param1=An_20230222163540_INDICATIVEADVERTISEMENT_2023.pdf&param2=advertisement ; https://psc.wb.gov.in/Download?param1=Ad_20251114122448_Advertisement_2024_Final.pdf&param2=advertisement
- F07 edges #1, #3, #28, #55 annotated; no canonical cycle bindings. Report: `docs/project-control/session-reports/SESSION-2026-12-09-411-senior-B2G9-1-PSC-exam-family-cycle-separation.md`.


### Session 412 — MVI technical/non-technical cycle separation

- PSC MVI (Non-Technical) Advt 21/2018 court-compliance recommendation: https://psc.wb.gov.in/Download?param1=20240823203924_MVI.pdf&param2=advertisement ; additional recommendation: https://psc.wb.gov.in/Download?param1=20240718205853_No410.pdf&param2=advertisement
- PSC MVI (Non-Technical) Advt 32/2019 scheme/syllabus: https://psc.wb.gov.in/Download?param1=20200306164417_MVI-Syllabus.pdf&param2=advertisement
- PSC MVI (Non-Technical) Advt 17/2024: https://psc.wb.gov.in/Download?param1=An_20241227154903_Ind17-2024.pdf&param2=advertisement
- PSC MVI (Technical) Advt 18/2024: https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement
- F07 edge #38 annotated; no canonical cycle binding. Report: `docs/project-control/session-reports/SESSION-2026-12-09-412-senior-B2G9-1-MVI-technical-nontechnical-cycle-separation.md`.


## B2G-9.1 Session 429–430 evidence addendum (2026-12-09)

- Session 429 report: `docs/project-control/session-reports/SESSION-2026-12-09-429-senior-B2G9-1-held-row-source-recovery-and-owner-decision.md`; source-recovery matrix: `docs/b2g/B2G-9.1_HELD_ROW_SOURCE_RECOVERY_CANDIDATES_SESSION429_2026-12-09.csv`; owner packet: `docs/b2g/B2G-9.1_HELD_ROW_OWNER_DECISION_PACKET_SESSION429_2026-12-09.md`.
- Session 430 report: `docs/project-control/session-reports/SESSION-2026-12-09-430-senior-B2G9-1-exact-head-closeout-readiness-and-owner-review.md`.
- Exact PR Actions run: [48267282430](https://github.com/eduapexia-hub/apexia/actions/runs/48267282430), SUCCESS; tested PR source revision `9af5298033739fd747d5eaca9ea9bc96f89e4732`, merge ref `de8174a1dcbcc1efae665313a800e5324c1329ce`.
- Current branch HEAD `524d310dc349da1c8b9a035061283729aa43393c`; compare confirms only documentation changes after the tested source revision.
- Seven notice PDF body/hash custody remains unverified; see `B2G-9.1_NOTICE_VACANCY_LINEAGE_RECONCILIATION_SESSION420_2026-12-09.csv` and Session 420 report. No PDF bytes or SHA-256 values were obtained in Session 430.


### Session 431 — latest branch and owner-decision handover

- Session report: `docs/project-control/session-reports/SESSION-2026-12-09-431-senior-B2G9-1-latest-branch-and-owner-decision-handover.md`.
- Applied 35-row migration review packet: `docs/b2g/B2G-9.1_SESSION428_INDEPENDENT_REVIEW_PACKET.md`.
- Additional held-row source recovery: `docs/b2g/B2G-9.1_HELD_ROW_SOURCE_RECOVERY_CANDIDATES_SESSION429_2026-12-09.csv`.
- Additional held-row owner decision packet: `docs/b2g/B2G-9.1_HELD_ROW_OWNER_DECISION_PACKET_SESSION429_2026-12-09.md`.
- Current 37-edge gap disposition: `docs/b2g/B2G-9.1_CURRENT_CYCLE_GAP_DISPOSITION_SESSION428_2026-12-09.csv`.
- Exact PR workflow run 48267282430 SUCCESS at tested source revision 9af5298033739fd747d5eaca9ea9bc96f89e4732; PR #28 remains open/draft/unmerged. Later branch commits are documentation-only.
- Additional held-row approval remains pending; no canonical data changes were made for the seven source-recovered held edges.



## B2G-9.3 Session 446 — location minimization

- Session report: `docs/project-control/session-reports/SESSION-2026-12-10-446-senior-B2G9-3-ip-derived-location-removal-and-source-guard.md`.
- Onboarding IPAPI request and `signup_city` / `signup_region` profile writes removed; optional user-selected district retained. Exact-branch source meta-check 20/20 PASS; three location assertions added to the registered truthfulness guard.
- Source blobs: onboarding `6a1b7581425e84aa8f7ad9399567b4a7b53d79f8`; guard `3294ddde16fece9d7aec5321b83e1d7fff7fa227`; package `e8ef1a879cced3340cc4f6c181d51e150ede008b`.
- No historical DB values/columns deleted or inspected; no schema/auth/RLS/production changes. Repository Node/TS/build/Actions/browser/device/live checks NOT RUN.


## B2G-9.3 Session 447 — PIN, push removal and policy

- Session report: `docs/project-control/session-reports/SESSION-2026-12-10-447-senior-B2G9-3-admin-pin-push-lifecycle-and-policy-corrections.md`.
- Admin PIN UI now states convenience-only/local-browser status; no auth/RLS mechanism changed.
- PushSetup exposes current-browser manage/remove/re-register control. Existing endpoint+key-verified unsubscribe API called before browser subscription unsubscribe; no retention/account-wide cleanup.
- Privacy policy corrected for local-only study activity, limited onboarding profile sync, disabled push delivery and absent complete export/delete/data-rights workflows.
- Exact-source meta-check 41/41 PASS (39 guard assertions + two harness/command checks); repository Node/TS/build/Actions/browser/device/live DB/RLS/function validation NOT RUN.
- Key source blobs: PushSetup `156f3a7299ea11ab9b41df9c9da49143831f5c21`; Admin `e4d1e8fd4cb350e9de317f978e8dcda428fc9f63`; privacy policy `86e9da8d4296a97354b81a1d984de9643e2221cc`; guard `ecee1592eca9062c6e7700595f16aba6191ee3e2`.


## Session 449 — owner-supplied data-rights contact and push lifecycle recheck

- Owner-provided destination: `edu.apexia@gmail.com`; owner explicitly confirmed they will monitor it. Status: owner-supplied / owner-confirmed, not independently mailbox-tested.
- Operational gaps: mailbox delivery/access test, backup monitor, response targets/escalation, identity-verification and restricted case-record procedure, complete data map and tested export/deletion fulfilment.
- Push source recheck: `supabase/step531_push.sql` and `supabase/functions/push-lifeline/index.ts`; endpoint+key-matched unsubscribe; no account owner field in inspected migration; delivery disabled; push_log retention absent from inspected migration; rate-limit RPC/backing state not inspected. Indexed code search no-result is not a full-repository absence proof.
- Report: `docs/project-control/session-reports/SESSION-2026-12-10-449-senior-B2G9-3-owner-contact-confirmation-and-workflow-continuation.md`. No live DB/mailbox/production/test/Actions validation.


## Session 450 — R-018 rate-limit migration trace

- Source: `supabase/migrations/20261129161814_r018_push_rate_limits_validation_20261129.sql` (PR #30 branch at `dcae2d58e46bfdb1106e3d404d707c8da83cfb0a`). It defines `push_rate_limits` and SECURITY DEFINER `consume_push_rate_limit`, callable by service_role only; function purges rows older than 24h by `window_started_at` during invocation.
- Migration header: **VALIDATION PROJECT ONLY**; do not replay on validation DB or deploy to production. This is repository provenance only, not deployed-state evidence.
- Related sources: `supabase/step531_push.sql`, `supabase/functions/push-lifeline/index.ts`, `supabase/schema.sql`, `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql`, `supabase/step530_autopublish.sql`, `lib/push.ts`.
- Push-lifeline uses rate-limit RPC and has no push_log writer/pruner in inspected file; Step 530 has no push logic. Complete writer/deleter inventory remains open.
- Report: `docs/project-control/session-reports/SESSION-2026-12-10-450-senior-B2G9-3-rate-limit-retention-source-trace.md`. No deployed DB or test validation.


## Session 451 — data-rights inbox coverage and push source inventory

- Owner-supplied `edu.apexia@gmail.com`; owner-confirmed primary monitor and associates regularly check in owner's absence (collective backup, no individual named).
- Mailbox access/delivery test and response targets/escalation/SOP remain open. Privacy policy still truthfully states no verified operational channel or full export/delete controls; keep unchanged until gates pass.
- Source paths: account-data inventory Session 445; push-lifeline; shared validation and Deno test; PushSetup; Contact/Privacy; Step 531; R-018 validation-only rate-limit migration; recursive exact-branch tree. No other tracked push/cleanup/cron path names found in bounded search; not deployed absence proof. Tests inspected only.
- Current-browser unsubscribe only; no auto-pruning, stale registry/log or account-wide cleanup. Report: `docs/project-control/session-reports/SESSION-2026-12-10-451-senior-B2G9-3-inbox-coverage-and-push-lifecycle-inventory.md`.


## Session 454 — extended data lifecycle map and closure ledger

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-454-senior-B2G9-3-extended-data-lifecycle-map-and-closure-ledger.md`.
- New inventory/acceptance ledger: `docs/b2g/B2G-9.3_EXTENDED_DATA_LIFECYCLE_MAP_AND_CLOSURE_LEDGER_SESSION454_2026-12-10.md`.
- Source map expands browser-local current/legacy keys, Auth/profile/schema progress lifecycle, minimized IP-location source with historical/deployed state caveat, push registry/log/rate-limit, provider/hosting logs/backups and device/browser deletion scope.
- No retention period, complete export/delete claim or production deletion selected. Owner email coverage does not equal mailbox-tested operational intake.
- GitHub source inspection only. Node/TS/build/tests/CI, browser/device/a11y, deployed DB/RLS/function/Auth, mailbox and export/delete tests NOT RUN. PR #30 remains OPEN/DRAFT/UNMERGED.


## Session 456 — additional data lifecycle and admin export inventory

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-456-senior-B2G9-3-additional-data-lifecycle-and-admin-export-inventory.md`.
- Addendum: `docs/b2g/B2G-9.3_SESSION456_ADDITIONAL_DATA_LIFECYCLE_AND_ADMIN_EXPORT_INVENTORY_2026-12-10.md`.
- Exact-head source refs include `lib/rankingEvidence.ts`, `lib/rankingTransfer.ts`, RankingEvidence/RankingTransfer components, SinceVisit, LiveBoard, AdminStudents, Admin page, PWA/Push setup, SiteChrome, mail-lifeline and feed-fetcher.
- Newly mapped local answer/timestamp stores, usage/admin/preference state, privileged subset profile CSV and `mail_log.to_email` writer. Admin CSV includes historical location columns although current onboarding no longer writes them; no live rows inspected.
- Source-only; no runtime, test, build, CI, browser/device/a11y, live provider/mailbox or deployed DB/RLS validation. No data/production/security changes. B2G-9.3 remains open.


## Session 457 — Auth and mail-log lifecycle reconciliation

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-457-senior-B2G9-3-auth-and-mail-log-lifecycle-reconciliation.md`.
- Addendum: `docs/b2g/B2G-9.3_SESSION457_AUTH_AND_MAIL_LOG_LIFECYCLE_RECONCILIATION_2026-12-10.md`.
- Source refs: `lib/supabase.ts`, `components/OwnerGate.tsx`, `lib/bridge.ts`, `supabase/step527_mail.sql`, mail-lifeline Edge Function, B2F schema-only reconstruction migration.
- Auth sign-out exists; no account deletion orchestration evidenced in inspected paths. Client factory has no explicit auth storage config. mail_log stores recipient data; Step 527 documents RLS/no policies/service_role-only while schema-only reconstruction contains broad anon/authenticated table grants with RLS enabled. Treat as source artifact discrepancy; deployed ACL/RLS unverified.
- No live tokens/rows/secrets/provider/deployed query or runtime test. No SQL/schema/Auth/RLS/production change. B2G-9.3 remains open.


## Session 458 — Admin Students historical-location minimization

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-458-senior-B2G9-3-admin-students-location-minimization.md`.
- Addendum: `docs/b2g/B2G-9.3_SESSION458_ADMIN_STUDENTS_HISTORICAL_LOCATION_MINIMIZATION_2026-12-10.md`.
- Changes: `components/AdminStudents.tsx` removes historical signup_city/signup_region from select/search/display/CSV; `scripts/assert-b2g92-truthfulness.mjs` adds four assertions and reports 61.
- Fetched-source meta-check 8/8 PASS; Node guard/TS/build/tests/Actions/browser/admin export runtime NOT RUN. Historical data/columns untouched; no live DB/provider query. B2G-9.3 remains open.


## Session 460 — mail-lifeline delivery-state correction

- Report: `docs/project-control/session-reports/SESSION-2026-12-10-460-senior-B2G9-3-mail-lifeline-delivery-state-correction.md`.
- Source: `supabase/functions/mail-lifeline/index.ts`; new `lifecycle.ts` and `lifecycle.test.ts`; `package.json` test command.
- Candidate SHA: `26b0d9d6cc267240a71e39693b1235f36688704a`. Pending-before-send, sent/failed finalization, failed-only conditional retry and per-invocation cap helper committed. Deno test command registered but not run; exact-head Actions zero; Node/TS/build/deployed delivery NOT RUN. Cross-invocation cap reservation, stale pending recovery, historical row reconciliation, retention and data-rights remain open.

## Senior Session 463 — current-head mail lifecycle and production catalog evidence

- Report: docs/project-control/session-reports/SESSION-2026-12-10-463-senior-B2G9-3-production-mail-and-retry-cap-reconciliation.md.
- Current PR #30 head at review: 7e21aa8f0d0a158e3362b6c34c8252f67544c8b5; PR remains OPEN/DRAFT/UNMERGED.
- Exact current-head Actions run 48504464082 completed SUCCESS: mail-lifecycle and web-regression jobs both passed, including repository guard, Deno lifecycle/mail-log/Supabase JS builder tests, Edge Function type-check, TypeScript, production build and B2G-8.3–8.6 regression steps.
- Earlier full CI run 48502085319 also passed at 3d5a97846c29b759a33e50bef0651214552b766b; current-head run now provides the exact-candidate validation.
- Read-only Supabase project metadata: apexia Project / grpljrehqhauydoxvgwx ACTIVE_HEALTHY; mail-lifeline ACTIVE v4 with old deployed source; production migration list empty; validation project inactive.
- Read-only SQL catalog snapshot: mail_log RLS enabled, no policies, unique ref_key, kind check, status default sent/no status check, only created_at timestamp; anon/auth have all seven listed table privileges; mail_sent_today SECURITY DEFINER/search_path public and EXECUTE true for anon/auth/service_role.
- New source finding F9.3-009: failed retry preserves old created_at while daily count filters by current-day created_at, so later same-day invocations omit a prior-day retry accepted today. Global quota remains non-atomic. No production rows/secrets queried and no mutation.

## Session 463 addendum — migration-history and staging-only security evidence

- Read-only catalog query: to_regclass('supabase_migrations.schema_migrations') returned NULL; supabase_migrations schema does not exist; information_schema contained no migration tables. Supabase list_migrations returned an empty array.
- Repository recursive tree at source/test candidate 7e21aa8... contains 13 SQL files under supabase/migrations.
- 2026-11-28 B2F schema-only reconstruction header states it is a current schema snapshot, NOT a reconstructed historical migration chain. Its mail_log definition has status default 'sent'; it enables RLS and grants all table privileges to anon/authenticated/service_role.
- 2026-11-28 B2F staging security remediation header explicitly says isolated validation only and NOT approved for production. It revokes anon/auth mail_log privileges, grants narrow owner-only status/created_at read, creates an owner-only policy and changes mail_sent_today to SECURITY INVOKER/revokes anon execute. Do not replay it to production.
- New P1 F9.3-010: absent production migration registry prevents determining which repository migrations, if any, were applied. Build an authoritative live schema/ACL/function baseline before any production DDL.

## Session 463 addendum — mail_log ACL capability check

- Read-only has_table_privilege query for anon and authenticated returned true for SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES and TRIGGER on public.mail_log.
- RLS is enabled and pg_policies has zero rows for mail_log. This default-denies normal row operations but does not protect TRUNCATE or REFERENCES; see PostgreSQL Row Security Policies and Privileges documentation: https://www.postgresql.org/docs/16/ddl-rowsecurity.html and https://www.postgresql.org/docs/16/ddl-priv.html.
- A direct PostgREST/HTTP TRUNCATE path was not demonstrated. Treat this as excessive table-level ACL exposure, not proof of a successful remote exploit. Revoke anon/auth privileges in a reviewed migration; no production change made.




- Session 483 addendum: A–P definitions recovered from `docs/m5/M5_BASELINE.md` and mapped in R10 v0.2; exact evidence joins remain open. CF-M5-13 keeps O1–O7 owner confirmation pending.


## Session 506 — M5-FA-023 five-URL bounded acquisition

- Owner approval and exact five-URL scope, one-shot raw attempt results, rendered route observations and evidence limitations: `docs/project-control/session-reports/SESSION-2026-12-16-506-senior-M5-FA-023-five-URL-read-only-acquisition-attempt.md`.
- Raw HTTP: all five exact URLs failed DNS resolution before HTTP from this runtime; no response metadata, body, redirect chain, robots decision or hash.
- Rendered: Results Notice and General Notice pages retrieved and inspected; robots files and legacy-domain root inaccessible. Evidence class SOURCE REVIEWED only; raw custody BLOCKED.
- Conflict001 remains OPEN; no canonical data change.


## Session 507 — WBMSC source-capture / classifier-fixture parity review

- Exact saved capture: `run-45691273691/wbmsc-gov-in/route-01.html`, SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`; 30,474 bytes; captured 2026-11-25. Robots HTTP 404 was already recorded as `ROBOTS_NOT_FOUND_NO_RULES`; no new request.
- Source table contains 68 sequential rows and 68 PDF hrefs (67 distinct targets); rows 37 and 63 reuse `./recruitment/wbmsc-recruitment-6307.pdf`. Saved page has no visible pagination control, but terminal completeness is unproven.
- Existing 68 WBMSC classifier fixture rows exactly match source serial/title/recruitment reference/displayed date/attachment href: 68/68, zero mismatches. Source meta-check only, no new automated test.
- Correction: the previous disposition's earliest date `2014-08-06` omits source row 68; captured row 68 is 30-Jul-2014. Correct observed span 30-Jul-2014–13-Mar-2026. Earlier artifact preserved; correction is in Session507 report.
- Existing M5 Python job 152530557715 from Actions run 49541201476 passed 294 tests at `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`; overall integrated run failed separately on read-only anonymous Data API. No new CI run. M5 test code/fixtures were not modified in descendants checked.
- WBMSC `M5-FA-051` remains `SOURCE_CAPTURED_REVIEW_PENDING`; profile null / NOT_ASSESSED, pagination terminality unproven, no attachments fetched, zero Stage 1 cards. Family identity remains reconstructed under CF-M5-07. No register/overlay/canonical/app/production changes.
- Report: `docs/project-control/session-reports/SESSION-2026-12-16-507-senior-M5-R7-WBMSC-capture-fixture-parity-review.md`.


## Session 516 — authority / host / family structural source meta-check

- Report: `docs/project-control/session-reports/SESSION-2026-12-16-516-senior-M5-R2-R10-authority-family-structural-reconciliation.md`.
- Historical authority snapshot blob `91f5f60ccd178c09152a90f330538e9d2006ce29`; current authority snapshot blob `49b08381ec2af26409c3714860d9a094c4295b2d`. Structural joins: 214/214 historic slugs, 54 current-only; P4/assignment/current-catalogue joins 62/62; seven public-label differences and 19 family differences retained.

## Session 517 — legacy parser / current reader-family evidence classification

- Report: `docs/project-control/session-reports/SESSION-2026-12-16-517-senior-M5-R2-R10-legacy-parser-family-row-reconciliation.md`.
- All 19 historical parser/current implementation-family differences were classified against existing source captures and dispositions: four verified HTML profiles, three captured exclusions/review-pending, one robots-blocked, eleven P4-only NOT_ASSESSED. No canonical changes or new source capture.

## Session 518 — historical/current public-label semantic reconciliation

- Report: `docs/project-control/session-reports/SESSION-2026-12-16-518-senior-M5-R2-R10-public-label-semantic-reconciliation.md`.
- Historical authority snapshot blob: `91f5f60ccd178c09152a90f330538e9d2006ce29`; current `public/data/jobs/authorities.json` blob: `49b08381ec2af26409c3714860d9a094c4295b2d`.
- Historical generator `gen_authorities.py` blob: `6319ee01cbdcc5083c66a5f644957b1299aaa662`; historical `PUBLIC_LABEL` is derived from `status`. Current profile helper blob `e3a2cfc2a36b13b5be8720414c80522b72fedca7` renders `public_label` as “Corpus designation” and lifecycle `status` separately; current authority profile contract blob `5b5b8dafcfa4702031423c39ad9d6f82a13a5c05` prohibits treating a URL alone as proof of current domain ownership/activity.
- Existing row evidence: WBBPE domain/portal audit Session129 blob `f44c880b9a751d2e9ae833cfa9cfc5ba459fe01e`; PSC primary-source recheck Session92 blob `a9f2be9ae996fb6dbfe9825a59e251bc8d585a8d`; WBSSC identity/cycle reconciliation Session402 blob `7d398ceb86abd92e6c38e22589b309b695885155`. These references are existing repository evidence; no source was newly fetched.
- Seven field differences classified; six legacy and one merger-pending states remain represented. `wbbeprimary-org` remains an explicit unsupported-Official evidence hold. No canonical change or test/CI claim.


## Session518 post-publication qualifications

- PR #35 final branch and PR head: `6f636662338799d94d1237b532c7564976de045c`; PR #32 base unchanged.
- PR #36 remains open/draft/unmerged and untouched; its recorded base SHA `f5a6f6798116539b9b554a17dbf44d255c71cc95` is four documentation-only commits behind current PR #35 head. See Session518 report §7; do not rebase/retarget without explicit owner decision.
- No explicit owner/architecture decision authorising the Session518 semantic field migration was found; classification is evidence-only and no canonical field change is approved.


## Session518 final PR-stack fetch-back

- PR #35 final branch/metadata head `b7ea91f8706f30dd20c1291d45d51094879659a0`, unchanged base PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- PR #36 base SHA `f5a6f6798116539b9b554a17dbf44d255c71cc95` is five documentation-only commits behind final PR #35. PR #36 remains open/draft/unmerged and untouched; do not rebase or retarget without owner decision.
- No explicit owner/architecture decision authorising semantic migration was located; Session518 is classification only and no canonical field change is approved.


## Session518 PR-stack re-fetch requirement

PR #36 remains untouched and reports base SHA `f5a6f6798116539b9b554a17f44d255c71cc95` against a base ref naming the PR #35 branch. As PR #35 received sequential documentation-only relay commits, the numerical compare distance is snapshot-sensitive. Always re-fetch the PRs, branch ref and compare immediately before any stack operation; no rebase/retarget was approved.


## Session529 — exact-head integrated CI rerun (17 December 2026)

- Actions run [49879783744](https://github.com/eduapexia-hub/apexia/actions/runs/49879783744), attempt 2, exact tested code SHA `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`: workflow conclusion SUCCESS; six of six jobs PASS.
- Previously cancelled `web-regression` rerun job `153714456272` passed. Other jobs: mail-lifecycle `153714458507`; clean PostgreSQL 17 migration contract `153714533832`; M5 Python readers/offline contracts `153714550718`; read-only anonymous Data API `153714553949`; B2G-7.3 network-disabled synthetic adapter `153714566046`.
- M5 Python compile step PASS; 304 tests, zero failures/errors. This is exact-candidate automated evidence only, not milestone acceptance.
- Session528 reader/capture invariants unchanged: 68 source rows; duplicate attachment observation retained; no PDF/network fetch; displayed dates remain metadata; pagination unproven; PARTIAL; zero Stage 1 cards.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-17-529-senior-M5-exact-head-CI-rerun-and-handoff.md`.

## Session542 — O7 exact final PR-head integrated CI

- Final pre-publication PR #35 HEAD: `f56ca82112c4f7c7d02ee3d0baea86b9d7d8d2a5`; unchanged PR #32 base: `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Pull-request Actions [50017133002](https://github.com/eduapexia-hub/apexia/actions/runs/50017133002): COMPLETED / SUCCESS, exact event head `f56ca821...`, all 6 jobs passed. Job IDs: M5 Python 154181102051; mail lifecycle 154181102500; B2G-7.3 isolated synthetic adapters 154181102545; clean PostgreSQL17 contract 154181102598; web regression 154181102742; read-only anonymous Data API 154181102774.
- M5 Python job log: `Ran 310 tests`, `OK`; Session541 independent tests `test_all_fifteen_items_match_independent_raw_html_extraction` and `test_all_sixty_eight_items_match_independent_raw_html_table_extraction` both explicitly `ok`.
- Session541 test/code candidate `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`; Actions 50016061962 completed SUCCESS 6/6 at that exact SHA. Compare to final PR head `f56ca821...`: 3 commits ahead / 0 behind / 11 changed paths, all manual/project-control/session documentation.
- O7 automated exact-current-PR-head CI PASS; manual/device/deployed/privacy closeout remains NOT RUN / UNVERIFIED. This is not production schema, security, deployment or M5 acceptance evidence.
- PR-stack note: PR #36 remains OPEN / DRAFT / UNMERGED and untouched; GitHub reports mergeable=false. Its stored base SHA `f5a6f6798116539b9b554a17dbf44d255c71cc95` compares 102 commits behind current PR #35 head and the compare includes app/test/workflow paths. Do not retarget/rebase/merge without owner decision.
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-542-senior-M5-O7-final-tip-CI-and-pr-stack-reconciliation.md`.
