# Senior Session 538 — M5 custom-reader UNRECOGNISED negative controls and exact-head CI

**Date:** 17 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R7-O1-UNRECOGNISED-READER-NEGATIVE-CONTROLS-538`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / [PR #35](https://github.com/eduapexia-hub/apexia/pull/35) (OPEN / DRAFT / UNMERGED)  
**PR base:** PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Starting HEAD:** `8a8ef8747f62fa69d95cd77d308b0d41dc881c1c`  
**Exact tested candidate:** `214bdc8653a83ea7bbc5f0e0e0ab72cb54b95d80`  
**Integrated Actions:** [49909507698](https://github.com/eduapexia-hub/apexia/actions/runs/49909507698)

## Takeover and scope

The canonical repository manual was v3.19 at takeover; the Library mirror is v3.0 and is not authoritative. Current-state records and Session537 were read, and the live PR, branch, base and exact starting head were re-fetched.

Frozen scope: strengthen offline negative controls for the two already pinned custom ASP/JSP reader profiles. No reader logic, source data, fixture, canonical assignment, identity, route, workflow or production scope was changed. No new source acquisition or owner-scope decision was required.

## Change

Added one offline test to each existing test module:
- `app/jobs/_tests/m5/test_custom_wbcsc_reader.py`
- `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`

Each test supplies intentionally unrelated HTML on the profile's expected listing URL and asserts state `UNRECOGNISED` (not `EMPTY`), stop reason `UNRECOGNISED_LAYOUT`, no items, no complete pagination and no Stage 1 cards. The test-only commit adds 11 lines per file, with no other code or evidence paths changed. Commit `214bdc8653a83ea7bbc5f0e0e0ab72cb54b95d80` is a fast-forward child of `8a8ef8747f62fa69d95cd77d308b0d41dc881c1c`.

## Exact-head validation

Actions run `49909507698` is a completed `pull_request` event at exact `head_sha=214bdc8653a83ea7bbc5f0e0e0ab72cb54b95d80`, conclusion SUCCESS, all six integrated jobs successful:

| Job | Result |
|---|---|
| M5 Python readers and offline contracts | PASS |
| B2G-7.3 network-disabled synthetic adapter tests | PASS |
| web regression / TypeScript / production build / cross-package regressions | PASS |
| disposable PostgreSQL 17 migration/concurrency contract | PASS |
| read-only anonymous Data API probe | PASS |
| mail lifecycle | PASS |

Compare from starting HEAD to tested candidate: **1 ahead / 0 behind**, exactly the two named test modules. This is automated exact-candidate evidence, not production schema/API security certification, deployment verification or owner acceptance.

## M5 acceptance truth and blockers

- **O1 PARTIAL / OPEN.** These tests protect the UNRECOGNISED negative path only. They do not provide a recorded real EMPTY listing for either custom host or resolve the ITEMS/EMPTY requirement across reader families. WBCSC still has enabled ASP.NET Next/Last postback and partial first-page capture; WBMSC still has no positive terminal-pagination evidence. Both remain PARTIAL and emit zero Stage 1 cards. Synthetic terminal fixtures are not real source captures.
- **O2 PARTIAL / OPEN.** Source URL/null-field assertions remain bounded to existing 15 WBCSC and 68 WBMSC captured rows; pagination and the broader denominator remain unresolved.
- **O3 PARTIAL / OPEN.** Independent representative adjudicated holdout and per-class accuracy evidence remain absent.
- **O4 PASS only for frozen 145-row P4 state enumeration and 62/62 structural join.** Not live freshness, identity or reader acceptance.
- **O5 PARTIAL / BLOCKED.** Immutable persistence and authoritative production schema/migration/recovery evidence remain absent; F9.3-010 remains the production DDL/ACL/RPC/migration hard blocker.
- **O6 OPEN / NOT IMPLEMENTED.** WP-M5.7 host scope and historical-record contract remain undecided.
- **O7 automated exact-candidate CI PASS** on run 49909507698, 6/6. Manual/device/deployed/privacy closeout remains NOT RUN / UNVERIFIED.

CF-M5-07 G0 remains OPEN; do not invent the formal 13 family + 2 listing identities. F9.3-007 and F9.3-011 remain OPEN. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. Keep frozen P4 states distinct: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER; the 16 are not verified browser-only hosts.

## Non-actions and next step

No reader/runtime, fixture, source capture, canonical data, schema/SQL/RPC/grant/RLS/auth, credential/secret, provider setting, deployment, mail/push send, paid service, external source acquisition, production data or PR lifecycle action occurred. No workflow was manually dispatched; the pull_request workflow ran normally after the branch update.

Next: continue the frozen M5 R10 queue using existing source-bound evidence only. Do not count synthetic negative controls as missing real EMPTY examples, repeat completed holdout/fixture/archive sweeps absent a trigger, implement WP-M5.7 or adjudicate CF-M5-07 without prerequisites, or perform production persistence work while F9.3-010 remains open.

**Milestone truth:** M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE. Only the project owner can accept M5 and separately authorise M6.
