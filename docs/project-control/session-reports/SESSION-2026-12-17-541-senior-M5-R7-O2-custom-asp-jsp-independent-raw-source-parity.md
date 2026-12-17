# Senior Session541 — M5 O2 independent custom ASP/JSP raw-source parity

**Date:** 17 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R7-O2-CUSTOM-ASP-JSP-INDEPENDENT-RAW-SOURCE-PARITY-541`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / [PR #35](https://github.com/eduapexia-hub/apexia/pull/35) (OPEN / DRAFT / UNMERGED)  
**PR base:** PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Starting PR HEAD:** `e5b13f1dd7b84ad11ddfafe6482112e7f0087dad`  
**Test-only commit / exact tested PR HEAD:** `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`  
**Integrated Actions run:** [50016061962](https://github.com/eduapexia-hub/apexia/actions/runs/50016061962)

## 1. Takeover, baseline and frozen scope

The canonical repository manual was `ApexJobMasterGPT.md` v3.22. Live PR #35, its branch ref, draft/unmerged state and exact PR #32 base were re-fetched before writing. Sessions539–540, the current O1–O7 evidence map, M5 work register, and Session530/531 scope records were reused. No earlier WordPress parity, classifier holdout, fixture-family, WBMSC reader or CF-M5-07 recovery audit was repeated.

The task was a bounded, test-only extension of O2 using two already-pinned custom ASP/JSP captures in the repository. It did not require external acquisition, source refresh or attachment downloads.

## 2. Change and independent expected-value extraction

Exactly two existing test modules changed:

- `app/jobs/_tests/m5/test_custom_wbcsc_reader.py`
- `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`

The WBCSC test adds a test-side standard-library `HTMLParser` extractor for the captured ASP.NET ListView controls. It independently reads all 15 page-one rows' serial, displayed-date label, title, raw attachment href and normalized attachment URL, then compares those values with the production reader's output.

The WBMSC test adds a separate test-side table extractor for the saved `table.tender-tabl` HTML. It independently reads all 68 table rows' serial, linked title, raw attachment href, recruitment number and displayed-date text, then compares each value and normalized attachment URL with the production reader's output.

Pinned raw sources and provenance:

| Capture | Repository path | Git blob SHA | Capture SHA-256 | Records checked |
|---|---|---|---|---:|
| WBCSC | `docs/m5/evidence/custom_host_captures/run-45569485098/wbcsc-org-in/route-01.html` | `8d12244ab5bc16024179d524b9b19b02246769cb` | `8d2b0d9de0d6a0f24cc40b294053157e0386568b1febfc096d7d5121f7e36f26` | 15 |
| WBMSC | `docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html` | `43b9ebd917821a26622f9b91b080d4496b16915b` | `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449` | 68 |

The test-side extractors are separate from the production reader parsers and do not import or call their parser helpers. These tests establish agreement between the pinned raw HTML and parsed source fields; they do not establish the correctness of a live source today, adjudicate recruitment-family identity, inspect linked PDFs, or prove pagination terminality.

Both existing reader guards are explicitly retained: WBCSC remains PARTIAL because enabled ASP.NET Next/Last postback controls are present; WBMSC remains PARTIAL because terminal pagination evidence is absent. Both still emit **zero Stage 1 cards**. No reader/profile, capture/fixture, family/host/authority assignment, application/runtime, workflow, schema or dependency changed.

## 3. Exact-candidate automated validation

GitHub Actions pull_request run [50016061962](https://github.com/eduapexia-hub/apexia/actions/runs/50016061962) completed **SUCCESS, 6/6 jobs** on exact event head `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`.

| Integrated job | Result |
|---|---|
| M5 Python readers and offline contracts | PASS — **310/310 tests**, 0 failures/errors |
| Read-only anonymous Data API | PASS |
| Mail lifecycle | PASS |
| Disposable PostgreSQL 17 migration/concurrency contract | PASS |
| Web regression / TypeScript / production build / cross-package assertions | PASS |
| B2G-7.3 network-disabled synthetic adapter tests | PASS |

The exact M5 Python log names both new tests and records them as `ok`: `test_all_fifteen_items_match_independent_raw_html_extraction` and `test_all_sixty_eight_items_match_independent_raw_html_table_extraction`.

PostgreSQL evidence is the disposable PG17 synthetic migration/concurrency contract, not production schema or rollout evidence. The anonymous API probe is row-free reachability evidence, not API/security acceptance. This is exact-candidate automated CI only.

## 4. O1–O7 and cross-package acceptance truth

- **O1 / CF-M5-11 — PARTIAL / OPEN.** The custom source records still have incomplete pagination and zero Stage 1. No real WordPress EMPTY record, verified custom HTML reader or NIC reader/capture was added. Family ITEMS/EMPTY coverage remains incomplete.
- **O2 — PARTIAL / OPEN.** Independent raw-source parity now covers 122 existing item observations across the four previously tested WordPress profiles (39), WBCSC (15) and WBMSC (68). This is item-level evidence over pinned captures, not full 62-host assignment coverage. The 50 `NOT_ASSESSED` source dispositions, other families and current/live-source verification remain open.
- **O3 / CF-M5-12 — PARTIAL / OPEN.** The existing 139-row labelled fixture remains fixed-sample regression evidence, not an independent representative holdout. Session530 found no defensible unused holdout in the bounded existing capture inventory. Per-class precision/recall and independent adjudication remain absent.
- **O4 — PASS only for the frozen P4 readiness-state enumeration and 62/62 structural join.** This does not prove freshness, identity, reader completeness or resolve the 50 unassessed dispositions.
- **O5 / CF-M5-15 — PARTIAL / BLOCKED.** The immutable persistence contract and authoritative production schema/migration/recovery evidence remain incomplete. F9.3-010 remains a hard blocker for production DDL/ACL/RPC/migration work.
- **O6 / WP-M5.7 — OPEN / NOT IMPLEMENTED.** Exact archive/browser-only host scope and historical-record contract remain unresolved.
- **O7 — AUTOMATED EXACT-CANDIDATE CI PASS.** Run 50016061962, 6/6, exact SHA `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`. Final manual/device/deployed/privacy QA remains NOT RUN / UNVERIFIED.

CF-M5-07 G0 remains OPEN: the formal 13 family + two listing identities/adjudications were not changed or inferred. Keep these distinct from the 19 parser/family classifications, seven public-label comparisons, M5-FA-002/-013 candidates and M5-FA-023 / Conflict001. F9.3-007 and F9.3-011 remain OPEN; F9.3-010 remains the production-change HARD BLOCKER; B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** Only the project owner may accept M5 and separately authorise M6.

## 5. Changes and explicit non-actions

The code/test commit changes exactly the two named test files. There was no new source request, live network acquisition, PDF/attachment fetch, reader/profile promotion, source capture or fixture mutation, canonical authority/family/assignment mutation, database/schema/SQL/ACL/RPC/migration/live-data operation, secret/provider/credential change, deployment, mail/push send, paid operation, workflow dispatch/retry, PR merge/close/retarget/rebase/ready transition or history rewrite.

## 6. Next action and stop condition

Reuse this exact CI evidence for the two-test candidate. Continue only a bounded M5 item that can be advanced from existing approved evidence and does not repeat Sessions530/531/539/540. The remaining O1/O2/O3/O5/O6 tasks require, as applicable, new source-authorised evidence, an independently adjudicated classifier holdout, a settled WP-M5.7 scope or authoritative persistence/production prerequisites. Do not invent those inputs or promote the 62-row reconstructed assignment.

**Disposition:** two independent custom-source parity tests implemented; M5 Python 310/310 PASS; integrated Actions 6/6 PASS at exact SHA `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`; O2 remains PARTIAL / OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
