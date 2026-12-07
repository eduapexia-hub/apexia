# Session 181 — canonical schema fingerprint design and fixture hardening (2026-12-02)

## Scope and starting point
Continued B2G-1 on the existing branch `senior/b2g-1-data-foundation-2026-12-01`. Starting head was the Session 180 documentation head `45ede5b7883ea1374e18fdf25ed1a9e4d4a6d208`. Work was limited to source inspection, a versioned structural descriptor, fixture-validator hardening, adversarial regression design and documentation. No live database or production access.

## Schema descriptor
Added `scripts/b2g1-source-schema-contract.mjs` with:
- Descriptor ID `apexia.b2g1.jobs-source-schema`, version 1.
- Exact schema-only migration path and pinned Git blob SHA-1 `b5cf29aae63cc21d15372d62198e318718a2d7b0`.
- Exactly 14 NUMBERS source tables.
- For every table, ordered column names with their SQL type/default/NOT NULL definitions from the pinned migration, plus the primary-key column list.
- A canonical JSON serialization and SHA-256 fingerprint computed from this independently committed descriptor.

The descriptor scope is deliberately limited: it excludes foreign keys, indexes, policies, triggers, functions, grants, sequences as independent objects, extensions and all other database objects. It is **not a complete database-schema fingerprint and is not evidence of the current live schema**. The migration itself is a schema-only reconstruction, not a live schema capture in this session.

## Validator and fixture changes
- Validator now imports the independently committed descriptor identity/version/fingerprint.
- It rejects manifest fingerprints unless BOTH reference and live fields equal the computed descriptor fingerprint. Matching arbitrary values in the manifest are no longer sufficient.
- Manifest descriptor ID/version are checked against the pinned contract.
- Synthetic fixture manifests now use the actual expected descriptor fingerprint, not a repeated placeholder character.
- Regression suite adds:
  1. descriptor identity/version, 14-table count, migration blob pin, table/column/primary-key parity with validator allow-lists;
  2. rejection of forged equal reference/live fingerprints even after recomputing snapshot_id.
- Existing schema fingerprint mismatch test remains.
- The suite now contains 28 tests by source inspection. **No runtime pass is claimed in this session.**

## Exact implementation commits
- Descriptor module: `64b7418ddbde67ef2e8c5a9cfb99445ac7b2fceb`
- Validator: `d2d784c2350d0e553e764468b88737c05ad9c468`
- Fixture: `5bb29ca1b2cb8ae169953802702d9512f830c8b3`
- Initial tests: `b95c09e94bfbe8de2bc513527896b025a3a20b76`
- Descriptor/allow-list parity strengthening: `d78c3cf25efc586f38961340f268ab0e4ceea9c0`

## Static review performed
- Parsed the pinned migration's CREATE TABLE definitions and primary-key ALTER TABLE statements for all 14 source tables.
- Confirmed descriptor contains 14/14 tables and 14/14 primary keys.
- Compared descriptor column inventories to validator `TABLE_COLUMNS`: all 14 match exactly; no missing or extra table/column names found.
- Descriptor column counts: authority 21; authority_post 2; department 10; exam 14; exam_authority 3; exam_post 5; job_notices 29; notice_vacancy 2; post 17; post_department 2; register 5; register_member 3; vacancy 15; watch_config 14.
- This is source/static parity only. It does not prove that the migration's reconstructed DDL equals the current database.

## Required owner runtime validation
At the current branch head, run both syntax checks and the complete `npm run test:b2g1-source-bundle` suite in Termux. Expected suite size is 28 tests; only report the actual result. If any failure occurs, stop and return the complete output before making unrelated changes. Verify clean worktree after execution.

## Remaining boundaries and disposition
- No database connection, SQL, credentials, production data, capture, deployment, Cloudflare, CI/Actions, billing, dependencies, canonical data or public app changes.
- No live schema fingerprint has been obtained. No capture verifier exists. Fixture validator still accepts only `fixture-only` status.
- The fingerprint detects manifest claims that diverge from the pinned descriptor; it does not authenticate a live capture or prove transaction semantics.
- B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED.
- PR #15 remains OPEN / DRAFT / UNMERGED. No merge/close action.
