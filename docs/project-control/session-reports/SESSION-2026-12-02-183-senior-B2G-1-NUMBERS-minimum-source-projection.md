# Senior Session 183 — NUMBERS minimum source projection hardening

Date: 2026-12-02  
Branch: `senior/b2g-1-data-foundation-2026-12-01`  
Implementation checkpoint: `764bb5393d0641fe62a02f31cb2e3febaba45e4e`  
PR #15 remains OPEN / DRAFT / UNMERGED.

## Objective

Advance the offline source bundle from merely requiring the 14 table names, PKs and arbitrary approved-column subsets to requiring the minimum fields necessary to recompute the currently inventoried DB-labelled NUMBERS SQL metrics.

## Source review and mapping

Reviewed all 90 entries in `docs/b2g/B2G-1_NUMBERS_DB_QUERY_INVENTORY_2026-12-02.csv`: 89 SQL statements reference 14 `jobs.*` tables; `authorities.duplicate_removed` is the literal `select 1::int as v` and has no source table.

Added `NUMBERS_REQUIRED_COLUMNS` to the fixture validator. Additional required fields are:
- `jobs.authority`: category, confidence, contact_state, host, origin, read_url, roles, slug, url_found_by
- `jobs.exam`: variants
- `jobs.exam_post`: evidence_file
- `jobs.post`: exam_link_state, slug, source_file
- `jobs.vacancy`: kind
- `jobs.watch_config`: cadence, listing_url, methods

The other eight tables currently need only their declared primary-key columns for the inventoried row-count/key-existence metrics. PK columns remain mandatory for all 14 tables. The field-by-field rationale and limits are recorded in `docs/b2g/B2G-1_NUMBERS_MINIMUM_SOURCE_PROJECTION_2026-12-02.md`.

## Implementation

- Validator rejects a bundle missing any metric-required field, even if its manifest and JSONL hashes/snapshot ID are recomputed self-consistently.
- Synthetic fixture factory includes invented values for required fields.
- Added adversarial regression: remove `jobs.authority.confidence`, recompute JSONL bytes/hash and snapshot ID, then require validator rejection.
- Added parity assertion that the projection map has exactly the same 14 table keys as the allow-list and every required field is allowed by that table.
- Updated the source-snapshot proposal with the projection floor and its limitations.

Implementation commits:
- `ee8ce9f4cdb66e67cf49383e1743fd70260ff11b` — validator minimum-column enforcement
- `60221d46d1beb65be0148afa461b614c952fa61c` — synthetic fixture fields
- `232189b5866950bfe6d4d540ebf7d8236387e591` — negative regression
- `61b7b4a0b661294dd1b16e9c190be64b70cfcde8` — JSONL newline test correction
- `764bb5393d0641fe62a02f31cb2e3febaba45e4e` — projection map parity assertion
- Projection contract documentation and proposal addendum added.

## Validation and evidence boundary

**Runtime validation PENDING.** No Termux output has yet been supplied for this checkpoint. Do not claim syntax checks or the expected 29-test suite passed. Required next owner run: fast-forward the same branch to the exact final implementation/documentation head, run Node syntax checks on the three changed modules, then `npm run test:b2g1-source-bundle`, and confirm a clean worktree.

This is a static mapping of the committed SQL inventory and synthetic validator mechanics. It does not execute SQL or prove live data, metric values, live schema, capture transaction behavior, full relations generation, source completeness, reproducibility, atomicity or capture authenticity. The minimum NUMBERS projection is not the complete transform projection. No database/SQL/credentials/production data/Cloudflare/Actions/deployment/billing action was performed. No owner approval for capture was requested or inferred.

## Disposition

The minimum NUMBERS source-column requirement is implemented but runtime pending. The capture proposal remains NOT OWNER-APPROVED / NOT EXECUTABLE. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. PR #15 must remain OPEN / DRAFT / UNMERGED.

## Documentation synchronization

Session 183 report, projection matrix, source-snapshot proposal addendum, roadmap and project-control records were committed after implementation checkpoint `764bb5393d0641fe62a02f31cb2e3febaba45e4e`. The work register rows for Sessions 180–183 were normalized to the 11-column header and blank separator lines removed. Final metadata recheck confirmed PR #15 OPEN / DRAFT / UNMERGED at head `b52b990461300eec7d14984601fa8b713cd9cda0`. This report correction itself is documentation-only; no source/test code changed after the implementation checkpoint.


## Session 184 validation addendum — 2026-12-02

The owner subsequently supplied Termux output for exact HEAD `93c76136fe04c1dd52b6bd22f24baa11fc612d45`. All four Node syntax checks passed; `npm run test:b2g1-source-bundle` returned **29/29 PASS**, including the required-column omission attack with recomputed hashes/snapshot ID and 14-table projection-map parity. Final worktree was clean and aligned with origin. Session 183's runtime status is therefore **PASS for synthetic local fixture mechanics**; this does not establish live schema/capture, full artifact generation, atomicity, or B2G-1 acceptance. See Session 184 report.
