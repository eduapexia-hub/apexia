# Senior Session 436 — B2G-8.3 offline-cache implementation and validation

**Date:** 2026-12-09  
**Workstream:** M5 → B2 → B2G-8 → B2G-8.3  
**Branch:** `senior/b2g8-relay-recovery-2026-12-09`  
**Starting SHA:** `6bd9265b072ea9e754d46943b5655c0ac39405e2` (Session 435 final control checkpoint)  
**Tested code candidate:** `68f777ae3408251a1d2126993bf301fa3c16569e`  
**Ending SHA:** current PR #29 head at handoff; retrieve exact SHA from PR metadata. This report and later control-record commits are documentation-only descendants of the tested code candidate.  
**PR:** #29 — OPEN / DRAFT / UNMERGED.

## Owner authorization and scope

D-B2G-033 records the owner's explicit authorization to proceed with the full B2G-8.3 offline-cache implementation under the existing B2G-8.1 product contract and B2G-8.2 integrity/privacy/security/update design. D-B2G-027 remains the earlier safety-interlock acceptance only; it is not an offline-feature seal.

No production signing key, GitHub/Cloudflare secret, deployment, database/schema/auth/RLS, billing, PR merge or production-data change was authorized or performed. B2G-8.4, 8.5 and 8.6 implementation remains untouched; only regression-test expectations were updated to match the truthful B2G-8.3 offline disclosure. B2-F G-11 remains deferred; M5 is not accepted and M6 is not started.

## Implementation and hardening

- Built the deterministic offline release-manifest pipeline with Ed25519 signing when a signing key is supplied; absent a key, the production build is explicitly `UNSIGNED_NETWORK_ONLY`.
- Implemented the signed resource allowlist and service-worker verification path for public pages, immutable assets, question-bank manifest/shards and seed-test data.
- Enforced exact response digest/byte/MIME/schema checks, request-origin and resource-class boundaries, per-resource body-plus-marker commit, active/previous release manifest pointers, bounded namespace ownership, storage-estimate admission and graceful online fallback.
- Closed a bank-manifest integrity gap: an invalid or mismatched bank manifest now fails closed rather than falling through to an unverified network response.
- Closed additional bank-resource gaps: bank-shard and sampler membership mismatches return no-store errors; signed release-manifest validation requires exactly one sampler entry whose path/count/hash/bytes/version match the signed bank metadata.
- Added regression tests for bank-manifest membership mismatch, signed sampler metadata mismatch and the absence of unverified raw-network fallbacks after bank membership failure.
- Updated bank-client fetches to omit credentials and corrected the user-facing offline copy: only previously saved, integrity-checked public pages/lessons/seed mocks may be available; live services and unsaved content require a connection.
- Corrected the inherited B2G-8.4 network UX source-test regexes and B2G-8.5 offline-disclosure source assertion. No B2G-8.4/8.5 application implementation was reopened or changed.

## Exact CI evidence

Both the push and pull-request workflows passed on tested code candidate `68f777ae3408251a1d2126993bf301fa3c16569e`:

- Push run **48375001284** — SUCCESS.
- Pull-request run **48375020039** — SUCCESS.
- B2G-8.3 offline-cache integration: **17/17**.
- B2G-8.3 service-worker safety: **7/7**.
- B2G-8.4 network UX regression: **28/28**.
- B2G-8.4 AdminEditors regression: **16/16**.
- B2G-8.5 installability/accessibility source regression: **10/10**.
- TypeScript, production static build, route/question-bank assertions, client-bundle bounds and static artifact audit: PASS.
- Static artifact audit: **2,024 HTML routes; 0 missing local assets**. Sitemap: 732 URLs; Jobs route assertion: 728 pages.
- Offline release manifest: **1,327 allowlisted resources; 81,678,878 decoded bytes** (about 81.7 MB decimal). This is the eligible resource pool, not an automatic full-device download; resources are cached lazily as they are visited.
- Question bank: 31 subjects and 51,027 unique questions; integrity/route checks passed.

The CI production build had no signing secret and correctly emitted `UNSIGNED_NETWORK_ONLY`. The integration tests use ephemeral test keys; they do not create or publish production keys.

## Remaining B2G-8.2 / B2G-8.3 acceptance gates

Automated CI passing is not a sub-milestone seal. The following remain open and must not be silently waived:

1. **Production trust configuration:** no production private key or pinned public key has been configured; no Cloudflare secret or deployment action was performed.
2. **Device/runtime validation:** no physical Android browser install, standalone launch, online-to-offline transition, worker update/rollback, multi-tab lifecycle, push/deep-link or real-device quota test was performed.
3. **Storage budgets:** 81,678,878 decoded bytes are measured for the allowlist, but allowlist-specific compressed transfer size and supported-device storage/quota behavior are not measured.
4. **Atomicity scope:** body-plus-marker commit is per resource and the worker maintains current/previous release pointers. A complete release-wide snapshot marker/atomic switch is not proven; do not claim whole-site offline availability.
5. **Quota recovery:** browser storage-estimate admission and graceful online fallback exist, but bounded owned-cache eviction/retry under quota pressure is not implemented/proven.
6. **Read-back:** cache body/marker read-back verification after commit is not implemented/proven.
7. **Offline scope:** content is saved lazily per resource; there is no claim that every page or all 1,327 resources are available offline.

These are implementation/acceptance gates within B2G-8.3, not a request to create another milestone. Keep 8.4–8.6 sealed and do not restart their development cycles.

## Next actions

1. Complete the remaining B2G-8.2 lifecycle requirements inside B2G-8.3: read-back verification, bounded owned-cache eviction/retry, explicit snapshot/atomicity semantics and allowlist-specific compressed-size measurement.
2. Run one comprehensive exact-head validation after those changes.
3. Prepare production key custody and Cloudflare setup instructions, but obtain separate explicit approval before creating/storing secrets or deploying.
4. Complete physical Android/browser and supported-device storage validation before requesting a B2G-8.3 seal.

**Status:** B2G-8.3 implementation candidate with automated CI PASS; **IN PROGRESS / NOT SEALED**.
