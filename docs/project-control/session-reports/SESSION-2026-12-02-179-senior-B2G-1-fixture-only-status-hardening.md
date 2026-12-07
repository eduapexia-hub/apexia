# Senior Session 179 — fixture-only status hardening

**Date:** 2026-12-02  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `383b65dc43225954ecbf3782aa02ca7763eaed7c`  
**Code/test HEAD:** `9f06cdcf5770176ec20681b397e1ac7a59854e7f`  
**PR #15:** OPEN / DRAFT / UNMERGED at code checkpoint  
**Disposition:** Minimal offline hardening committed; runtime validation pending.

## 1. Reason for change

Session 178 found that the prototype validator accepted both `fixture-only` and `captured` status. Its snapshot ID is an unkeyed digest, so an editor could change the status and recompute the digest. That is not an authenticity or capture-approval mechanism. The repository has no approved capture implementation.

## 2. Changes committed

- `795c73e8dad82a11566351fb3749635ced1daf5e` — `scripts/assert-b2g1-source-bundle.mjs`: validator now accepts only `status: "fixture-only"`. A future captured bundle must use a separately designed and approved capture verifier.
- `9f06cdcf5770176ec20681b397e1ac7a59854e7f` — `scripts/test-b2g1-source-bundle.mjs`: strengthened the status regression test. It changes status to `captured`, recomputes the snapshot ID using the exported helper, and asserts the validator still rejects it.

The suite remains 26 cases; one existing status test was strengthened rather than adding a new case. No production/application data, schema, exporter capture path or database code was changed.

## 3. Runtime status

**PENDING.** No Node syntax check or test execution is claimed for these two new commits in this session. The earlier 26/26 owner-run result at `b5176c0` does not apply to this later code change. Owner-side Termux validation is required against exact HEAD `9f06cdcf5770176ec20681b397e1ac7a59854e7f`.

Required commands:
- `node --check scripts/assert-b2g1-source-bundle.mjs`
- `node --check scripts/test-b2g1-source-bundle.mjs`
- `npm run test:b2g1-source-bundle`

Expected scope remains synthetic/local mechanics only. No database, SQL, credentials, network or production data.

## 4. Remaining HIGH blocker

The schema fingerprint remains unresolved: the validator compares two manifest-supplied values and does not independently calculate a canonical schema fingerprint. Do not treat the pinned migration blob SHA as a live-schema fingerprint. The next safe design task is to define a versioned canonical structural representation and independently pinned expected fingerprint, including explicit scope (14-table contract vs broader schema) and required metadata. Add a forged-equal-pair negative test once the design is implemented.

No database capture, SQL, credentials, Cloudflare, billing, deployment, CI/Actions, merge or PR-close action occurred.

**Milestone:** B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.
