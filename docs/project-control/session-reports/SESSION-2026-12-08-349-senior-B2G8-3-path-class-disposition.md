# Apexia Jobs — Senior Session 349

**Date:** 2026-12-08  
**Task:** B2G-8.3 continuation — path-level resource disposition and implementation gate reconciliation  
**Role:** Sole Senior — project controller, architect, implementer and reviewer  
**Repository:** eduapexia-hub/apexia

## 1. Authority and relay

Continued under owner approval to proceed independently with B2G-8.3. Recovered Library `ApexJobMasterGPT.md`, PR #20, current branch state, Session 347/348 reports, 8.1 product/freshness contract, 8.2 cache integrity/privacy/security/update design, and the exact-head 762-row public-resource inventory. Session 349 followed the relay loop: recover records, verify live PR/source, reconcile acceptance gates, do safe scoped work, publish records, and hand off the next blocked/authorized action.

## 2. Live repository state verified

- Repository: `eduapexia-hub/apexia`, private, connected access includes push/admin.
- PR #20: OPEN / DRAFT / UNMERGED; title “B2G-8.3: fail-closed service-worker cache-safety transition”.
- Branch: `senior/b2g83-cache-safety-baseline-2026-12-08`.
- Live head at session start: `886671a499c8520de6c43704eb3c0a14ec92a20c`.
- Base: PR #19 branch `senior/b2g80-close-b2g81-entry-2026-12-08`, SHA `5c51313f01bb171d8435246ab37f6020aab267e6`.
- No submitted review or inline review comments were listed in PR metadata.
- The full instruction file is in Library; its root-repository path was not present at the queried PR head, so the Library copy is the governing prompt. Historical project-control chronology and PR-head docs were read, not overwritten.

## 3. Exact resource-inventory QA

Fetched and parsed `docs/b2g/B2G-8.3_PUBLIC_RESOURCE_INVENTORY_SESSION348_2026-12-08.csv` at the verified source SHA.

- Header plus 762 unique inventory rows parsed: PASS.
- 762 total public files, 22,218,709 Git blob bytes (uncompressed repository bytes only).
- 733 generated Jobs HTML pages.
- 13 public Jobs data files.
- 9 static asset candidates.
- 6 control/navigation files.
- 1 oversized syllabus blueprint JSON (17,365,709 Git bytes).
- Disposition: 761 NOT_ADMITTED; 1 EXCLUDED (blueprint).
- Extension count reconciliation: 727 HTML, 14 JSON, 6 CSV, 5 JS, 1 MJS, 3 PNG, 2 CSS, 2 XML, 1 TXT, 1 extensionless = 762.
- Parsed inventory byte sum reconciles to 22,218,709.

This is inventory integrity and path-class grouping, not semantic allowlist approval, compressed transfer measurement, decoded-memory measurement, or supported-device quota proof.

## 4. Path-level disposition

### Generated Jobs HTML (733)
**NOT ADMITTED.** The pages are generated public routes but that alone does not establish exact resource identity, freshness class, whether a page embeds official notices/current/live status, or whether client-side data adds user-specific/live content. The 8.2 design says route classification does not make page responses cacheable; mixed routes may cache only a separately identified public payload. No generated page response is admitted.

### Public Jobs data (13)
**NOT ADMITTED pending per-dataset semantic/freshness contract.** Authorities, exams, notices, posts, registers, relations, search index and vacancies are not interchangeable. Notice/deadline/status and live/current semantics require explicit treatment. Must map exact dataset identity, schema, publication/check timestamps, version, digest, response headers and 8.1 freshness class before any entry can be considered. No dataset is approved by this session.

### Static assets (9)
**CANDIDATE CLASS ONLY; NOT ADMITTED.** Existing public URLs are not automatically immutable or content-addressed. The exact trusted build-manifest mapping, SHA-256, expected length, response headers, compressed transfer size, decoded size and current/previous build retention plan remain unproven. The 8.2 design requires exact manifest admission; filename/path pattern alone is insufficient.

### Control/navigation files (6)
**NOT ADMITTED.** Worker, manifest, headers, skeleton and navigation/control artifacts must not become content-cache entries through broad matching. Their release/update behavior requires separate handling and exact deployment semantics.

### Oversized blueprint (1)
**EXCLUDED.** 17,365,709 Git bytes. No precache or offline claim.

## 5. Trust gate reconciliation

The 8.2 threat model and Session 348 assessment agree: a digest bundled with a manifest from the same compromised origin cannot authenticate that manifest. A public key embedded only in a replaceable same-origin worker does not anchor verification against compromised origin/deployment replacement. A standalone PWA has no independently pinned native verifier in the inspected architecture.

No free, simple worker-only patch solves this trust-root issue. The safe implementation path remains:
- maintain network-only worker and no Cache Storage writes;
- do not claim compromised-origin authenticity;
- hashes may verify consistency only against an independently trusted/pinned manifest input;
- document the actual origin/deployment trust boundary and any owner-approved residual risk;
- only design a verifier/signing architecture after the trust boundary and key custody are separately reviewed;
- do not create signing keys, secrets, paid services, or remote infrastructure.

## 6. What changed / test evidence

Session 349 performed exact-head inventory parsing, category reconciliation, policy mapping and documentation. No application code, worker, manifest, allowlist, cache write, key, secret, database, auth/RLS, production, deployment or billing configuration changed. No test/build/Actions/browser/Android/offline/accessibility/performance test was run. Session 347's 5/5 Node VM safety suite remains prior-session evidence, not a Session 349 rerun.

## 7. Disposition

**B2G-8.3 remains IN PROGRESS / NOT SEALED.** The inventory is structurally reconciled and path classes are dispositioned, but no resource has been admitted to Cache Storage. Trust boundary, manifest authenticity, measured budgets, complete content validators, staging/commit/rollback/quota recovery and runtime validation remain open.

B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED. M6 remains ineligible. PR #20 remains OPEN / DRAFT / UNMERGED. No production adoption.

## 8. Next safe action

Continue with a dataset-by-dataset contract mapping (13 resources) and exact build-asset mapping (9 candidates) using repository sources only, without admitting cache writes. For each candidate record: exact request path, identity/class, source/build provenance, public/private determination, 8.1 freshness class, schema/version, headers, manifest pinning, size evidence, exclusion tests and unresolved owner/security decision. Keep all entries NOT_ADMITTED until trust and runtime gates are satisfied.
