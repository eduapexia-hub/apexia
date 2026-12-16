# Apexia Jobs — Senior Session 513

Date: 16 December 2026
Task: B2G-8.3 unsigned source/output lineage manifest
Role: Sole Senior — project controller, architect, implementer and reviewer
Repository: eduapexia-hub/apexia
Work ID: B2G83-LINEAGE-MANIFEST-513

## 1. Continuity and branch safety

Continued PR #37 from Session512. Starting head 0b494c0dd2d1d344a3425456d86a2528a1aa8bdf; branch senior/m5-b2g83-release-inventory-2026-12-16; base PR #32 head 0dcd939d3db6d1c286cfcd75b111690963c330db. PR #37 remains OPEN / DRAFT / UNMERGED. PR #32, #35 and #36 and their stack relationships were not changed. No merge, retarget, ready-for-review transition or deployment.

## 2. Implementation

Added scripts/b2g83/lineage-manifest.mjs and tests/b2g83/lineage-manifest.test.mjs. Added package command lineage:b2g83 and an integrated web-regression step. The manifest binds six primary snapshots and four producer workstreams covering five CSV projections, feeds, active search and Life catalogue. It records byte lengths, Git blob SHA-1, SHA-256 and JSON shape details for 30 artifacts.

The legacy public/data/jobs/search-index.json remains listed as one unmapped artifact because no active consumer/producer was identified in the inspected chain. Source database snapshot and revision remain null. The manifest includes the unresolved RL1/R9 27-post owner decision observation.

This is a deterministic review-only manifest, not an allowlist or trust root. It is not imported by the service worker and always reports zero cache admission.

## 3. Exact-head validation

[Actions run #381](https://github.com/eduapexia-hub/apexia/actions/runs/49769810787), tested PR head 0b494c0dd2d1d344a3425456d86a2528a1aa8bdf: SUCCESS, 6/6 jobs.
- M5 Python suite: 294/294.
- B2G-8.3 worker + resource-policy + lineage tests: 31/31.
- Static CSV projection parity: 5/5 byte-identical.
- Inventory: 795; 794 NOT_ADMITTED, 1 EXCLUDED, 0 admitted.
- Policy: 795; 58 review-required, 4 network-only, 726 route responses network-only, 6 control-only, 1 excluded; zero admitted.
- Lineage: 30 artifacts, 6 source snapshots, 4 workstreams, 1 unmapped artifact, 1 owner disposition observation; digest abd7be3f98455510bc8019c9622093cbe37277a1f8bffecc32714469af2ffe10.

## 4. Owner and trust blockers

The 27 UNTRACED posts remain publicly present under an R9 AGENT DECISION that conflicts with historical RL1 and cites an approval artifact absent from repository/history. No data mutation or inferred owner approval. The legacy search-index lifecycle also remains unclear. Independent trust, HTTP/device measurements, atomic staging/recovery/rollback/quota and browser/Android lifecycle validation remain open.

## 5. Non-actions and status

No database/schema/Auth/RLS or canonical data changes; no signing keys, secrets, external trust service, paid infrastructure, Cache Storage writes or production deployment. No PR lifecycle action.

B2G-8.3 IN PROGRESS / NOT SEALED. M5 NOT ACCEPTED. B2-F G-11 DEFERRED / OPEN / NOT SEALED. M6 CLOSED / NOT ELIGIBLE.

## 6. Next step

Continue with a resource-by-resource HTTP and storage evidence design that can be validated in a controlled non-production environment without enabling cache writes; resolve the owner disposition for the 27 untraced posts and legacy search-index ownership; preserve zero admission until independent trust and runtime lifecycle gates are satisfied.
