# Session 484 — B2G-8.3 atomic release pointer, read-back integrity and bounded LRU eviction

**Date:** 12 December 2026  
**Work item:** `B2G8-3-CACHE-435`  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g8-relay-recovery-2026-12-09`  
**PR:** [#29](https://github.com/eduapexia-hub/apexia/pull/29), OPEN / DRAFT / UNMERGED.  
**Exact code candidate:** `e098ad2dd7d70ff6e03edf07d646ec84ea7b4a7a`  
**CI evidence:** Actions [48986272018](https://github.com/eduapexia-hub/apexia/actions/runs/48986272018) SUCCESS and [48986265778](https://github.com/eduapexia-hub/apexia/actions/runs/48986265778) SUCCESS on the exact candidate.

## 1. Purpose and frozen scope

Continue the owner-authorized B2G-8.3 implementation under D-B2G-033 and the existing B2G-8.1/8.2 contract. The bounded scope in this session was to close concrete gaps already identified in the implementation dossier: split release pointers, no persisted-body read-back before resource commit, and no owned-cache quota/eviction/retry path.

No redesign of sealed B2G-8.4/8.5/8.6, no production activation, no production signing key, no production secret modification, no database or application-auth change, and no paid resource was included.

## 2. Source changes

### 2.1 Atomic release-state pointer

The prior two metadata keys for active and previous releases have been retained as **legacy read-only migration inputs**. New writes use one `release-state-v1` metadata record containing active and previous signed-manifest records. The record is written via one Cache API entry, then fetched back and byte-checked before callers accept the new pointer. Pointer updates are serialized within the worker. Activation verifies that the read-back active build ID is the expected manifest before applying cache-retention policy.

This provides an atomic pointer commit for the active/previous release state. It does **not** mean all resources in a release are downloaded or admitted atomically.

### 2.2 Persisted-body integrity before per-resource commit

Resource content is now staged in its owned resource cache, read back from Cache Storage, and passed again through the signed-manifest response validator for URL/MIME/hash/byte checks. Only after successful persisted-body verification is the metadata commit marker written. The marker itself is also read back and verified. A failed body or marker verification causes the resource body/marker to be removed and the caller continues without claiming the resource was saved.

### 2.3 Bounded owned-cache quota and LRU eviction

The manifest now must declare a safe integer `maxOwnedCacheBytes` at least as large as its enumerated `totalBytes`; the builder already emits this bound from the measured resource set.

Admission requires a finite browser Storage estimate. Unknown quota fails closed. If storage or the manifest-owned byte budget is exceeded, the worker enumerates only validated Apexia resource markers under the owned metadata prefix, verifies matching resource bodies in an Apexia cache namespace, and evicts the previous-release namespace first, then least-recently-used owned resources. It never enumerates/deletes arbitrary origin caches or caches without a matching owned resource marker. It retries admission after eviction and remains network-only if the quota still cannot be met.

Successfully verified reads refresh the marker's `lastAccessedAt` on a bounded five-minute cadence without changing the original `checkedAt` freshness time.

## 3. Exact-candidate validation

Both the push-triggered and pull-request-triggered B2G-8.3 workflow runs completed SUCCESS on exact source `e098ad2dd7d70ff6e03edf07d646ec84ea7b4a7a`:

- Offline-cache/service-worker integration tests: **21/21 PASS** (includes four new regression tests).
- Worker safety/lifecycle tests: **7/7 PASS**.
- B2G-8.4 network UX: **28/28 PASS**.
- B2G-8.4 AdminEditors: **16/16 PASS**.
- B2G-8.5 installability/accessibility source contracts: **10/10 PASS**.
- TypeScript and production export build: PASS.
- Route, bank-artifact and build-output assertions: PASS.

The new regression cases cover one-record release pointer storage and read-back, pointer-write failure without a split active/previous state, persisted-body corruption rejected before commit-marker creation, and bounded LRU eviction that preserves a recently used resource and unrelated origin caches.

The build measured **1,327 eligible resources / 81,678,878 decoded bytes**. The output remains **UNSIGNED_NETWORK_ONLY** because no owner-controlled production signing key is present. That status is expected and fail-closed; it is not a signed-release or production offline-cache pass.

## 4. Remaining B2G-8.3 acceptance gates

B2G-8.3 remains **IN PROGRESS / NOT SEALED**. This session closes source-level portions of the trust/atomicity/quota/read-back design, but does not establish:
- the owner-controlled production signing key / signed release manifest or its secure key custody;
- real browser/Android Cache Storage quota, eviction and recovery behavior on supported devices;
- manual offline/update/multi-tab/rollback/read-back validation on actual devices;
- a release-wide transaction that downloads/adopts all eligible resources as one unit. The implementation commits the active/previous manifest pointer atomically, but each body and marker remain per-resource commits and lazy admission is deliberate;
- production cache activation or deployment.

Do not enable production cache writes, install a production signing key, modify GitHub/Cloudflare/Supabase secrets, or deploy as part of this branch work. Any such action requires the separate specific owner approval required by D-B2G-033.

## 5. Non-actions and next step

No production signing key or secret was created/read/written; no deployment or Cache Storage production activation; no provider call; no database/Auth/RLS/schema change; no paid resource; no PR merge/close; and no physical device test.

**Next:** owner-controlled signing-key custody and supported-device/storage validation remain gates. Continue R10 mapping with this exact B2G-8.3 evidence while preserving B2G-8.3 as OPEN until its manual, trust and release criteria are genuinely satisfied.
