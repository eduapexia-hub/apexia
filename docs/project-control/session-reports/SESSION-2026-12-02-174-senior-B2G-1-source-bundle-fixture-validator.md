# Senior Session 174 — B2G-1 fixture-only private source-bundle validator prototype

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `f39b1e82cfb79b21980f6eb8237e4c5c394053c9`  
**PR #15:** Open, draft and unmerged; no merge/close action  
**Scope:** Isolated offline mechanics prototype for the proposed private JSONL source-bundle contract  
**Disposition:** Prototype implemented; local fixture suite 24/24 PASS. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## 1. Repository reconciliation

Read the governing project instructions and inspected the project-control records, the Session 171/172/173 reports, the NUMBERS query inventory, the Session 173 proposal, the schema-only migration, the existing B2G-1 data validator and offline validation notes.

The verified branch start matched the handover at `f39b1e82cfb79b21980f6eb8237e4c5c394053c9`. The existing public Jobs data validator is a separate concern: it audits committed public JSON/CSV snapshots. The Session 174 prototype validates a proposed private source bundle and does not replace or modify that validator.

A documentation gap was found: CURRENT_STATE, BLOCKERS, ACCEPTANCE_GATES, EVIDENCE_INDEX, SESSION_LOG and the session-report README had not been advanced beyond Session 169/168 even though the Session 171–173 reports and source evidence existed. This session synchronizes those records and indexes the three prior reports.

## 2. Implementation

Added:
- `scripts/assert-b2g1-source-bundle.mjs` — standalone, offline validator.
- `scripts/test-b2g1-source-bundle.mjs` — positive/negative fixture test suite.
- `scripts/fixtures/b2g1-source-bundle/fixture.mjs` — synthetic fixture factory.
- `package.json` — local command `npm run test:b2g1-source-bundle`.

The expected 14-table inventory and primary keys were cross-checked against the pinned schema-only migration's primary-key constraints:
`authority`, `authority_post`, `department`, `exam`, `exam_authority`, `exam_post`, `job_notices`, `notice_vacancy`, `post`, `post_department`, `register`, `register_member`, `vacancy`, and `watch_config`.

The validator checks required metadata, exporter name/version/commit, the exact schema-reference path and Git blob SHA-1 pin, equality of reference/live schema fingerprint declarations, a snapshot ID derived from immutable metadata and sorted table hashes, table inventory, declared columns and primary keys, per-table SHA-256, byte and row counts, canonical JSONL, null/duplicate primary keys, strict primary-key ordering, safe/expected paths, missing files and unexpected JSONL files. Capture isolation/read-only/same-connection/single-transaction fields are checked only as declarations in the manifest; the fingerprints are synthetic placeholders.

## 3. Test evidence

Runtime: Node.js v22.16.0; npm 10.9.2.  
Command executed in the isolated working copy:

```sh
node --check scripts/assert-b2g1-source-bundle.mjs
node --check scripts/test-b2g1-source-bundle.mjs
node scripts/test-b2g1-source-bundle.mjs
npm run test:b2g1-source-bundle
```

Result: **24/24 PASS** — one valid 14-table bundle, deterministic byte-identical fixture generation, and negative tests for missing/malformed manifests, incomplete/duplicate table inventory, missing/unexpected files, schema pin/fingerprint mismatches, SHA-256/byte/row count mismatches, duplicate/null primary keys, unsorted keys, non-canonical JSONL, invalid capture declarations, missing metadata, invalid exporter commit, snapshot-ID mismatch, credential-like database identifiers, invalid PK declarations and truncated JSONL.

The fixture suite writes only to a temporary local directory and removes it afterward. The repository fixture factory contains synthetic test tokens only. No production records were copied.

## 4. Strict safety boundary and limitations

No Supabase/PostgreSQL connection, SQL execution, credential/secret access, live data capture, private production bundle, network request, canonical Jobs data edit, NUMBERS edit, Cloudflare integration, build configuration change, paid service, billing setup, schema change or production write occurred.

The schema-only migration is used only as a pinned structural reference. The synthetic schema fingerprint and transaction metadata values are placeholders. Passing these tests proves validator mechanics against synthetic fixtures only. It does **not** prove that a real database schema matches, that any live capture was read-only, that a transaction was repeatable-read or atomic, or that source data is reproducible.

## 5. Acceptance disposition

Closed: Session 174 fixture-only validator implementation subtask.

Still OPEN / NOT PROVEN:
- atomic source snapshot and demonstrable transaction consistency;
- clean-checkout generation reproducibility;
- owner-approved source capture (not approved);
- watch_config and missing source-field coverage;
- department/post_department withholding and complete private-source representation;
- historical/file-derived NUMBERS provenance;
- exam/post first-party provenance and F03/F07 semantics;
- vacancy-to-post relationships;
- external consumer inventory;
- rollback/recovery beyond the limited manifest tamper/restore rehearsal;
- independent review and explicit owner acceptance.

No acceptance gate is waived by this prototype. B2G-2 remains blocked; B2F G-11 remains deferred/open/not sealed; M5 remains not accepted.

## 6. Next step

Before any database capture, the owner must explicitly approve the exact environment, 14-table scope, read-only capture route, single-transaction repeatable-read semantics, local private storage/retention, no-write/no-schema-change guarantees and zero-cost execution. If the available route cannot demonstrate those semantics, do not improvise.

The next safe engineering step is to review the prototype against the full contract, verify exact branch-head test execution, and prepare the owner decision packet. Do not seal B2G-1.

## 7. Change record

Implementation commits: `733eac761b8021cc50fa50c26ac7dddd70cbcb84`, `e8de2c82727f5a2f865ed892f3e080ca3a8678f8`, `2def965197d6068fe39a73cb6a9cbf497c69de15`, `52caafe85f7a5aa3ef6a24e3172efc0d4a5f7165`, `18f61f9ffce45519c2f630097222063212d40981`, `cc85a862c89ac36834264bababe317eab1b2d2ad`, `5178c83db2cb069dca961f742c91bbc4665d76f2`, `5ab7e4fe37f88e5014feaccb93b12ef55cfa9a63`.  
No merge or PR closure. No Cloudflare build was required because the change is isolated test tooling and package script only; it is not integrated into the build pipeline.

## 8. Final PR metadata recheck

Immediately before this report addendum, GitHub PR #15 metadata reported state OPEN, draft=true, merged=false, base `senior/b2g-0-blueprint-reconciliation-2026-12-01`, head branch `senior/b2g-1-data-foundation-2026-12-01`, and head SHA `70237db9dbc3ed4428e7f3d405db0c08eafe6742`. No merge, close or deployment action was taken. The subsequent control-record commits advance the branch head while preserving the same PR state.


## 9. Session 174 refinement recheck

The prototype was tightened to require an exporter commit identity, compare the synthetic live/reference schema fingerprints, and derive/verify the snapshot ID from immutable manifest metadata plus sorted table content hashes. Two additional negative tests were added. Final local Node v22.16.0 test run: **24/24 PASS** using `npm run test:b2g1-source-bundle`. These checks remain fixture mechanics only; no live schema fingerprint or transaction property was observed.
