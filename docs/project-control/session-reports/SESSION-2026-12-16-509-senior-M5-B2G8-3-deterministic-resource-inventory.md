# Senior Session 509 — B2G-8.3 deterministic public-resource inventory

**Date:** 16 December 2026  
**Role:** Senior developer / project controller  
**Work ID:** `B2G83-RESOURCE-INVENTORY-509`  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2g83-release-inventory-2026-12-16`  
**Starting HEAD:** `0dcd939d3db6d1c286cfcd75b111690963c330db` (PR #32 exact code head)  
**Tested candidate:** `dd435620281bdb52e48d4a4f7740a3ddf4b81c1a`  
**PR #37:** OPEN / DRAFT / UNMERGED, based on PR #32 branch at `0dcd939d3db6d1c286cfcd75b111690963c330db`.

## 1. Authority and scope

D-B2G-033 authorises the senior developer to continue B2G-8.3 implementation under existing B2G-8.1 and B2G-8.2 constraints. This session completes the next Session351 gate: deterministic build-pinned public-resource inventory and size/hash summary.

Scope is offline and read-only: inventory the exact `public/` tree, compute content identity and raw/compressed estimates, and report a summary through the existing CI workflow. No cache admission, service-worker runtime change, signing key, secret, production cache activation or deployment.

## 2. Repository changes

Added `scripts/b2g83/resource-inventory.mjs`, `tests/b2g83/resource-inventory.test.mjs`, package command `inventory:b2g83`, expanded `test:b2g83-sw` to all B2G-8.3 test files, and added an integrated CI summary step.

The generator rejects symlinks/non-regular files, requires a full release commit SHA, sorts paths deterministically, computes SHA-256/raw bytes/media types/synthetic gzip estimates, classifies resources conservatively, and generates a deterministic inventory digest. It prints only a summary in CI and writes no file under `public/`.

All entries remain `NOT_ADMITTED` or `EXCLUDED`; every entry has `cacheEligible=false` and freshness `NOT_ASSIGNED`. The purpose label is `REVIEW_ONLY_NOT_A_CACHE_ALLOWLIST`.

## 3. Exact CI and inventory result

Actions run [49658748160](https://github.com/eduapexia-hub/apexia/actions/runs/49658748160) completed **SUCCESS, 6/6 jobs** on candidate `dd435620281bdb52e48d4a4f7740a3ddf4b81c1a`.

The inventory was generated for the workflow checkout/release SHA `0776457af7a36176b7ed9b2c7673d25265c561cc`:

- **795** public resource entries.
- **44,058,197 bytes** raw/decoded file total.
- **6,724,728 bytes** synthetic gzip estimate (zlib level 9).
- **794** `NOT_ADMITTED`; **1** `EXCLUDED`; **0** cache eligible.
- Class counts: control/navigation 4; generated Jobs pages 726; other public files 39; oversized blueprint 1; public datasets 16; static asset candidates 9.
- Inventory SHA-256: `06d3e9498bb4f5bdc14c42a938be5c0013e28c0e80e2c95212fd632e638d18b3`.

The B2G-8.3 command ran **14/14 tests, zero failures**. Other integrated jobs also passed: anonymous Data API, PostgreSQL 17 contract, mail lifecycle, B2G-7.3 synthetic adapter, M5 Python (294 tests), and web regression.

## 4. Limitations preserved

Gzip is a local estimate, not real HTTP/CDN transfer or device storage. SHA-256 is byte identity, not publisher authenticity. The workflow SHA identifies the tested build, not a runtime trust root. No supported Android/browser Cache Storage lifecycle, freshness or rollback test occurred.

The inventory does not resolve the B2G-8.2 trust-root question, admit resources or create a cache allowlist. The service worker remains network-only.

## 5. Acceptance truth and non-actions

**B2G-8.3 implementation slice complete with qualifications; B2G-8.3 overall remains IN PROGRESS / NOT SEALED.** M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

No signing key/secret, network acquisition, HTTP retrieval, Cache Storage write, service-worker activation, production deployment, DB/schema/Auth/RLS, production data, billing, merge/close/retarget/rebase/ready transition occurred. No resource was admitted.

## 6. Next action

Define exact candidate resource eligibility, version/freshness/schema checks and permanent exclusions from this measurement baseline. Prepare explicit trust-root options without creating keys or weakening B2G-8.2. Keep every resource unadmitted and the worker network-only until authenticity, atomicity, device and owner acceptance gates pass.

## 7. Parallel M5 relay

PR #35 remains the documentation/control child of PR #32; PR #36 remains the WBMSC offline parser candidate stacked on PR #35 (Sessions507/508). PR #37 is this separate B2G-8.3 resource-inventory workstream based directly on PR #32. All these PRs remain OPEN / DRAFT / UNMERGED; no merge or retarget was performed.
