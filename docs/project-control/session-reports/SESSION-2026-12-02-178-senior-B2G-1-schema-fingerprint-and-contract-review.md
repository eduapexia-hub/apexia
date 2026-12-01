# Senior Session 178 — schema fingerprint and 14-table contract review

**Date:** 2026-12-02  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `b5176c0e4c3f6f504204ab2fb03b8efed8fe8cc8`  
**PR #15:** OPEN / DRAFT / UNMERGED at review start  
**Scope:** Read-only code/contract/schema review; project-control documentation only. No application, canonical data, database or infrastructure changes.

## 1. Sources inspected

- `scripts/assert-b2g1-source-bundle.mjs` (blob `dfacd12b3d5d5a36b79bc982af9ab7098a7752d7`)
- `scripts/fixtures/b2g1-source-bundle/fixture.mjs` (blob `f5742b6e28f891a289910f153af5e2ddae865a9c`)
- `scripts/test-b2g1-source-bundle.mjs` (blob `19c29fd8582200172428c33552e644faf45692b4`)
- `docs/b2g/B2G-1_OFFLINE_SOURCE_SNAPSHOT_CONTRACT_PROPOSAL_2026-12-02.md` (blob `c2a44593e2479e5098e9459aa9b83f605c49be8b`)
- `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql` (blob `b5cf29aae63cc21d15372d62198e318718a2d7b0`)

## 2. Confirmed correct behavior

### 14-table inventory, columns and primary keys

The validator explicitly enumerates 14 Jobs tables in `TABLE_KEYS` and an allow-list in `TABLE_COLUMNS`. A programmatic comparison of the declared columns against the SQL `CREATE TABLE` definitions found an exact column-name match for all 14 tables (no missing or extra columns). The 14 declared primary-key arrays also match the corresponding `ALTER TABLE ... ADD CONSTRAINT ... PRIMARY KEY` definitions, including composite-key order.

The 14-table scope is the NUMBERS query-source contract, not the entire Jobs schema: the pinned migration contains 19 `jobs.*` tables. Five other Jobs tables are intentionally outside this 14-table extraction contract; do not describe the contract as a complete export of every Jobs table.

The validator requires exactly the expected 14 manifest entries, rejects unknown/duplicate/missing table entries and unexpected/missing JSONL files, constrains file paths, rejects columns outside each table allow-list, pins declared primary-key columns, and checks non-null/missing, duplicate and non-increasing primary keys.

### Serialization and integrity

For each table it verifies byte count, SHA-256, row count, terminal newline, JSON parseability, canonical JSON representation, exact row keys against declared columns, primary-key uniqueness and strict order. Snapshot identity includes contract metadata, status, table inventory and table content hashes. The synthetic fixture generator emits deterministic, two-row-per-table test bundles. The owner-reported 26/26 run at the starting HEAD is valid evidence for these synthetic mechanics.

### Safety boundary

The validator reads a local directory and has no database, SQL, network or production-capture path. Its source comments explicitly disclaim proof of transaction claims. No live capture or sensitive-data handling was performed in this review.

## 3. Defects and gaps

### A. HIGH — schema fingerprint is self-asserted, not independently computed

In `validateBundle()`, the code checks that `reference_schema_fingerprint` and `live_schema_fingerprint` are 64-character hex strings and that they equal one another. It does not derive either value from a canonical schema representation, compare against a separately pinned expected fingerprint, read/parse the pinned migration, or validate a live catalog representation.

The migration blob SHA is pinned, but the two fingerprint strings are supplied by the same manifest being validated. Any arbitrary equal pair can satisfy the check if the snapshot ID is recomputed. The current mismatch test changes only one value and therefore does not test a self-consistent forged pair.

**Impact:** the current validator does not prove that a live schema matches the schema-only migration. This is the principal review finding and blocks any claim that schema verification is implemented.

### B. HIGH — manifest hashes provide integrity, not authenticity

`computeSnapshotId()` is an unkeyed SHA-256 over manifest fields and table hashes. It detects accidental inconsistency, but it is not a signature or trusted approval. A party able to edit the manifest can change `status` (including to `captured`) and recompute the snapshot ID. The existing status-tampering test changes status without recomputing the ID, so it proves only stale-digest detection.

**Impact:** `status: "captured"` must not be treated as evidence of an approved or authentic database capture. The fixture-only validator contains no capture implementation and no provenance/authentication authority.

### C. MEDIUM — schema type and constraint validation is incomplete

The 14-table column-name and primary-key definitions match the migration, but the validator does not validate PostgreSQL column types, nullability, defaults, unique/check/foreign-key constraints, or indexes. It also does not enforce primary-key value types from the schema: synthetic fixtures use strings even for integer/bigint primary keys, and `cmp()` only requires adjacent values to have compatible primitive types. Non-PK nullability is not checked.

**Impact:** current validation is a JSONL bundle-shape and declared-key check, not full schema conformance. A later canonical schema contract must define which structural elements are in scope and validate them explicitly.

### D. MEDIUM — metadata claims are syntax-checked, not behaviorally verified

Required fields, UTC timestamp syntax, exporter commit format, isolation string, read-only flag and same-connection/single-transaction booleans are checked. They remain declarations. The validator cannot prove the transaction used those settings, that the commit exists, or that the database identifier corresponds to the intended source. Timestamp ordering/transaction-time consistency is not enforced.

### E. LOW/MEDIUM — serialization edge/type coverage

The suite covers canonical key ordering, newline, digest/count integrity and primary-key ordering. Missing focused tests include invalid UTF-8, duplicate JSON object keys, mixed or schema-invalid PK types, a self-consistently recomputed arbitrary fingerprint pair, and status promotion with a recomputed snapshot ID. These should be added when the corresponding contract semantics are fixed.

## 4. Risks not resolvable from repository evidence

- The migration is explicitly a schema-only reconstruction captured 2026-11-28, not a historical migration chain or proof of today's live schema.
- No actual live schema fingerprint or read-only catalog evidence was available.
- No capture transaction, exporter runtime, production row completeness or repeatable-read behavior was observed.
- The manifest's metadata cannot independently establish the source database identity or capture approval.

## 5. Smallest safe next engineering changes

1. Define and document a versioned canonical schema representation and exact fingerprint algorithm, with a trusted expected fingerprint pinned independently of the incoming manifest. Define whether it covers only the 14-table contract or all relevant Jobs structural objects (types, nullability, defaults, constraints, indexes and foreign keys).
2. Make validation derive/check the reference fingerprint against that pinned representation; accept a live fingerprint only when supplied from an independently measured catalog representation using the same algorithm. Until then, fail closed or label the field as an unverified declaration rather than claiming schema verification.
3. Add negative tests for a forged equal fingerprint pair and status promotion with a recomputed snapshot ID. Clarify that hashes provide integrity, not authenticity; any capture approval/authenticity mechanism must be separate.
4. Add schema-aware PK type and required-column/nullability validation only after the canonical schema descriptor is defined.
5. Keep the implementation fixture-only. No database connection, SQL capture, production data, schema migration or canonical data change is justified by this review.

No code changes were made because a safe fingerprint fix requires a defined, independently pinned schema representation; adding another self-derived hash would conceal rather than solve the gap.

## 6. Acceptance and next step

The owner-reported 26/26 synthetic runtime gate is closed at `b5176c0e4c3f6f504204ab2fb03b8efed8fe8cc8`. The schema-fingerprint gate is NOT PASS; live schema identity remains UNVERIFIED. The source bundle remains a fixture-only prototype.

Next: record the review, then define the canonical schema representation and regression tests on the existing branch. Re-run the full fixture suite after any implementation. Do not begin database capture until a specific owner-approved scope and safe zero-cost read-only procedure exist.

**Milestone status:** B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.
