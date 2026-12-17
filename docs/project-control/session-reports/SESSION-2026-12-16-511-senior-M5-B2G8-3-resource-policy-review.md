# Apexia Jobs — Senior Session 511

**Date:** 16 December 2026  
**Task:** B2G-8.3 — exact-resource provenance, freshness and schema policy overlay  
**Role:** Sole Senior — project controller, architect, implementer and reviewer  
**Repository:** eduapexia-hub/apexia  
**Work ID:** B2G83-RESOURCE-POLICY-MAP-511

## 1. Continuity, source and authority

Continued from Session510 on PR #37 branch senior/m5-b2g83-release-inventory-2026-12-16. Starting head: 6135886fe2bdfcfdfcb6934c2ee89b146858955f. The source/test module commit is bbef53c16f87f219a794d5f40ffdf561773930b5; the integrated package/workflow commit is f9ebda4d84abb92f92a24d044a008c877d3b2119. PR #37 remains OPEN / DRAFT / UNMERGED and directly based on PR #32 head 0dcd939d3db6d1c286cfcd75b111690963c330db. PRs #32, #35 and #36 were not modified; stack relationships were preserved.

Read the repository-root ApexJobMasterGPT.md, current project-control records, exact B2G-8.1 and B2G-8.2 contracts, and Sessions348–351, 509 and 510. D-B2G-033 authorizes implementation under these controls; it does not authorize weakening trust requirements, cache activation, production deployment or signing-key custody.

## 2. Source findings

The exact current public/data/jobs directory contains 13 files:
- authorities.json/csv, exams.json/csv, posts.json/csv, registers.json/csv and relations.json — nine public-corpus candidates;
- notices.json/csv and vacancies.csv — three official notice/vacancy exports;
- search-index.json — one cross-dataset search index.

The application also fetches public/jobs/search.json and search-terms.json. The search index contains notice alongside authority, exam, post, department and register result types. public/jobs/life/data/catalogue.json is a separate payload with schema marker apexia.life.catalogue/1. Jobs asset URLs currently use unversioned names; the three brand asset paths are not content-addressed. Generated Jobs HTML is not admitted as a whole-route response under 8.2.

Session350 source/schema inspection remains the baseline for corpus row/field facts and disclosed nulls. No data-source mutation or unsupported correction was made.

## 3. Changes on PR #37

Added scripts/b2g83/resource-policy.mjs, a deterministic read-only per-resource policy overlay. It distinguishes network-only official notice/feed records; composite search indexes; JSON corpus and CSV projections; the Life catalogue; versioned brand assets; content-hashed code candidates; generated HTML route responses; control artefacts; the oversized blueprint; and unknown future public resources.

The policy verifier confirms the complete inventory digest, exact sourcePath/urlPath identity, 40-character release identity, unique paths, unsigned trust state, zero-admission posture and cacheEligible=false on every input. It rejects a recomputed but admitted/mutable inventory. The derived policy has its own digest but explicitly claims no origin authenticity.

Added tests/b2g83/resource-policy.test.mjs with ten focused negative/contract tests. Added npm run policy:b2g83 and an integrated CI step after inventory generation. The existing B2G-8.3 wildcard test command discovers the new tests automatically.

Added docs/b2g/B2G-8.3_RESOURCE_POLICY_REVIEW_SESSION511_2026-12-16.md and this session report. Manual and project-control continuation records were updated.

## 4. Validation

Local focused Node test run: **10/10 PASS**, 0 failed. This validates pure policy mapping and digest/deny-by-default behavior on deterministic fixtures.

The exact integrated GitHub Actions result for the workflow candidate f9ebda4d84abb92f92a24d044a008c877d3b2119 was pending at initial publication. No integrated-CI pass is claimed until the workflow completes and its exact run ID/SHA are recorded in the continuation addendum.

## 5. Non-actions and safety

No service-worker, manifest, app runtime, public data, source dataset, database, schema, Auth/RLS, push, production setting, secret/key, external service, paid infrastructure or deployment change was made. The policy module is not consumed by the worker and cannot activate Cache Storage. All candidate resources remain NOT_ADMITTED; the established oversized blueprint remains EXCLUDED.

No PR was merged, closed, retargeted or made ready for review. No change was made to PRs #32/#35/#36.

## 6. Remaining B2G-8.3 gates

- independently anchored release authenticity/trust decision;
- exact producer and source-input lineage plus generation identity across corpus/search/Life catalogue;
- schema, identity, row-count, duplicate/unknown-key and JSON/CSV parity validation;
- actual response origin/status/MIME/cache-control/Vary/Set-Cookie/redirect evidence;
- actual compressed HTTP transfer and supported-device storage budget;
- complete staging, commit marker, active pointer, rollback, interrupted-write, quota and concurrent-tab validation;
- browser/Android Cache Storage and offline/update lifecycle inspection; independent review and owner acceptance.

No signing-key custody or same-origin residual-risk exception is inferred from D-B2G-033. Separate approval is required for those owner-level decisions and for production activation/deployment.

## 7. Milestone truth and next action

B2G-8.3 remains IN PROGRESS / NOT SEALED. M5 remains NOT ACCEPTED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE.

**Next:** reconcile exact producer and source-input identities for the nine public corpus exports, composite search outputs and Life catalogue into a single generation-lineage matrix. Keep cache admission at zero pending every B2G-8.2 gate.

## Final integrated validation addendum — 16 December 2026

GitHub Actions run #377: https://github.com/eduapexia-hub/apexia/actions/runs/49768098124
Exact PR head tested: 11c97abd7abaeb383e575fbcc74f1a39e7f819fb
Result: SUCCESS — 6/6 jobs.

M5 Python readers/offline contracts: 294/294 PASS.
B2G-8.3 service-worker and resource-policy suite: 27/27 PASS.
Read-only CSV projection check: 5/5 byte-identical:
- authorities.csv: 44,915 bytes
- exams.csv: 13,298 bytes
- posts.csv: 19,938 bytes
- notices.csv: 2,614 bytes
- registers.csv: 2,469 bytes

The workflow also passed production build, TypeScript, bundle/static routes, accepted B2G-9.1, B2G-2, M2B role compatibility, M3 Life regressions, M4 feeds/vacancy, route/link reconciliation, protected canonical data, B2G-8.4, B2G-8.5 and B2G-8.6.

Inventory: 795 entries; 794 NOT_ADMITTED, 1 EXCLUDED, 0 admitted. Decoded bytes 44,057,110; synthetic gzip estimate 6,724,520 bytes. Real HTTP transfer and supported-device storage remain unmeasured.
Policy: 795 entries; 58 REVIEW_REQUIRED, 4 NETWORK_ONLY, 726 NETWORK_ONLY_ROUTE_RESPONSE, 6 CONTROL_ONLY, 1 EXCLUDED; 0 admitted; serviceWorkerMayConsume=false. Release authenticity and separate verifier approval remain false.
Inventory digest: 2cb7da8b0f93be770a3ef849d16dc6d3063eb4ec478276eb122b1e2c29ef7a89
Policy digest: 1074f5ab9b2806093f0c91aeddc170a9064a8a1efdfb5ebb5e552dd9285cfe2a

B2G-1 snapshot check validates 10 Git blob hashes but explicitly does not prove atomic-generation consistency. These are CI/source checks only, not deployed browser/Android lifecycle evidence, trust-root acceptance, cache authorization or M5 acceptance. PR #37 remains open/draft/unmerged; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
