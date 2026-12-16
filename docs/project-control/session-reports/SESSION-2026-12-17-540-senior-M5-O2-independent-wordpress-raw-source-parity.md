# Senior Session540 — M5 O2 independent WordPress raw-source parity

**Date:** 17 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R7-O2-WORDPRESS-INDEPENDENT-RAW-SOURCE-PARITY-540`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / [PR #35](https://github.com/eduapexia-hub/apexia/pull/35) (OPEN / DRAFT / UNMERGED)  
**PR base:** PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Starting PR HEAD:** `ee8d3987150e1b0592510b4bd633ceebcdf0b5e7`  
**Test-only commit / exact tested PR HEAD:** `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7`  
**Integrated Actions run:** [49914247503](https://github.com/eduapexia-hub/apexia/actions/runs/49914247503)

## Takeover and baseline

The repository-root `ApexJobMasterGPT.md` v3.21 was followed as canonical. The Library mirror is older and is not authoritative. Session539 and the current M5 control-centre records were read. PR #35 was re-fetched before the code change; its existing PR #32 base, draft status and unmerged state were preserved.

Session539 already added a 39-row WordPress regression, but its row-complete field comparison read the production parser's own `source_fields` sidecar. It was a parser/source-field consistency check, not an independent extraction from pinned HTML. This session adds that test-only independence layer. No new source acquisition was required.

## Frozen scope and change

Added 224 lines to exactly one file: `app/jobs/_tests/m5/test_wp_html.py`.

A test-only `HTMLParser` extractor reads pinned table cell content independently of the production reader's parsed item and `source_fields`. The separate Calcutta Tramways check independently extracts the containing `.col-md-12` div text from its pinned HTML. All 39 existing source records are covered:

| Existing verified profile | Records |
|---|---:|
| SCERTWB | 8 |
| WBTIDCL | 4 |
| West Bengal State Warehousing Corporation | 26 |
| Calcutta Tramways | 1 |
| **Total** | **39** |

For the three table profiles, raw HTML extraction supplies expected title and date labels, plus description where the source table has that field. For CTC, the expected containing-div description is independently extracted from the raw capture. The test additionally checks each parser result's source URL presence, listing URL, allowed origin and date-null rules. It preserves the distinction between publication labels and application-window dates; publication dates are not converted into start/end dates.

**Evidence boundary:** this is an independent second extraction from already-pinned HTML, not external live-source acquisition, a human-adjudicated classifier holdout, or proof for all 62 reconstructed assignments. Source URL assertions test presence/listing/origin; this regression does not independently re-derive every link target from HTML. O2 therefore remains PARTIAL / OPEN.

No production reader, parser, verified profile, fixture, capture, canonical host/family/authority assignment, application/runtime code, workflow, schema, migration or dependency changed. No source or attachment was fetched.

## Exact-candidate validation

The pull_request event Actions run [49914247503](https://github.com/eduapexia-hub/apexia/actions/runs/49914247503) is associated with exact `head_sha=21db5619f7a01a2af18bfdc5b3b8c596535dd4e7`, completed SUCCESS:

| Integrated job | Result |
|---|---|
| M5 Python readers and offline contracts | PASS — 308 tests, 0 failures/errors |
| Read-only anonymous Data API probe | PASS |
| Mail lifecycle | PASS |
| Disposable PostgreSQL 17 migration/concurrency contract | PASS |
| B2G-7.3 network-disabled synthetic adapter tests | PASS |
| Web regression / TypeScript / production build / repository assertions | PASS |

The M5 Python log explicitly records both `test_all_39_verified_items_match_independent_raw_html_extraction ... ok` and the Session539 consistency regression as PASS. Automated synthetic contracts do not certify production schema/security.

## O1–O7 acceptance truth

- **O1 — PARTIAL / OPEN.** No new real source-backed EMPTY case or full reader-family ITEMS/EMPTY denominator was added.
- **O2 — PARTIAL / OPEN.** The independent raw-HTML comparison strengthens 39 existing captured WordPress ITEMS across four profiles. Other reader families, the 62-assignment denominator, 50 NOT_ASSESSED source dispositions, broader source scope and adjudicated ground truth remain unresolved.
- **O3 — PARTIAL / OPEN.** Independent representative holdout and per-class accuracy evidence remain absent.
- **O4 — PASS only for frozen P4 state enumeration / structural join scope.** No live freshness, identity adjudication or reader acceptance is inferred.
- **O5 — PARTIAL / BLOCKED.** Persistence/database recovery evidence remains incomplete. F9.3-010 remains the hard blocker for production DDL/ACL/RPC/migration work.
- **O6 — OPEN / NOT IMPLEMENTED.** WP-M5.7 host scope and historical-record contract remain undecided.
- **O7 — AUTOMATED EXACT-CANDIDATE CI PASS.** Run 49914247503 completed 6/6 on the exact test commit. Manual/device/deployed/privacy closeout remains NOT RUN / UNVERIFIED.

Other controls are unchanged: CF-M5-07 G0 remains OPEN; historic 13 family + 2 listing identities are not recovered and must not be invented. F9.3-007 and F9.3-011 remain OPEN. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. Preserve frozen P4 states separately: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** The project owner remains the only person authorised to accept M5 and separately authorise M6.

## Non-actions and next action

No external source acquisition, source/attachment fetch, production DB/schema/SQL/ACL/RPC/migration/live-data operation, canonical-data or identity change, credential/secret/provider change, deployment, email/push send, paid resource, workflow dispatch/retry, PR merge/close/retarget/rebase/ready transition or branch history rewrite occurred.

Continue from this exact state and the current work register. Select only a bounded, approved M5 residual that can be advanced with existing evidence. Do not repeat completed source/fixture/holdout audits without a concrete new trigger. Keep CF-M5-07 adjudication/canonical mutation, WP-M5.7 implementation and production persistence gated by their prerequisites. If no task is actionable without new source authority or an owner decision, stop and report that prerequisite rather than manufacturing evidence.

**Disposition:** independent raw-HTML regression implemented; M5 Python suite PASS 308/308; integrated CI PASS 6/6 at `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7`; O2 remains PARTIAL / OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
