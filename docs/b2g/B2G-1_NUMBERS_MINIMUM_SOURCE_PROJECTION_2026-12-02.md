# B2G-1 NUMBERS minimum source projection — 2026-12-02

**Status:** Static query-to-column contract; runtime validation of the enforcing fixture validator pending.  
**Source:** `docs/b2g/B2G-1_NUMBERS_DB_QUERY_INVENTORY_2026-12-02.csv` (90 DB-labelled metric entries; 89 SQL statements reference 14 `jobs.*` tables; one entry is the literal `select 1::int as v`).  
**Purpose:** Define the minimum per-table column projection needed to recompute the currently inventoried DB-backed NUMBERS metrics from private source rows.

## 1. Projection floor

The validator's `NUMBERS_REQUIRED_COLUMNS` map now requires these additional columns. Every table's declared primary-key columns remain mandatory independently through `TABLE_KEYS`.

| Source table | Additional required columns beyond primary key | Why required by the inventoried SQL |
|---|---|---|
| `jobs.authority` | `category, confidence, contact_state, host, origin, read_url, roles, slug, url_found_by` | Authority/category/origin counts; host distinctness; conducting-role and relationship joins; confidence; contact-state and URL-read metrics |
| `jobs.exam` | `variants` | Variant presence and `stages_by_row` array-length metrics |
| `jobs.exam_post` | `evidence_file` | Evidence-presence metric; PK also supplies `post_slug` for post joins |
| `jobs.post` | `exam_link_state, slug, source_file` | Link-state metrics, post-to-exam anti-joins, inserted/kept source-file metrics |
| `jobs.vacancy` | `kind` | Application-window, cancellation and panel counts |
| `jobs.watch_config` | `cadence, listing_url, methods` | Watch method-set, cadence and missing-listing metrics; PK supplies `authority_slug` for authority join |

The following tables currently need only their declared primary-key columns to recompute the inventoried metrics (which are row counts or key-based existence/distinct counts): `jobs.authority_post`, `jobs.department`, `jobs.exam_authority`, `jobs.job_notices`, `jobs.notice_vacancy`, `jobs.post_department`, `jobs.register`, and `jobs.register_member`.

`jobs.exam_authority.authority_slug`, `jobs.post_department.post_slug`, and relation-table join keys are already included in their declared composite primary keys. The single `authorities.duplicate_removed` metric has no source table and remains a historical/manual constant requiring a separately reviewed ledger classification.

## 2. Scope and limits

- This is a minimum **NUMBERS metric** projection only. It is not a complete capture projection for regenerating `relations.json`, public JSON/CSV, source lineage, provenance or every application artifact.
- It does not authorise exporting any additional columns, departments, post_department rows, contacts or private data. The capture contract's private/public separation and existing withholding rules remain in force.
- It does not prove the 90 metric values, source rows, live schema, transaction isolation, read-only behavior or a capture's authenticity.
- The map is derived from the exact SQL strings in the inventory CSV, not from live database execution. Any change to `docs/NUMBERS.json` SQL must trigger a reviewed update to this map and its tests.
- All 14 tables remain part of the 14-table bundle. For tables with no non-PK metric fields, the primary key is still required to establish row identity, uniqueness and deterministic order; it does not mean the table can be omitted.
- The separate source-generation contract must define further fields needed for deterministic relations/public-artifact regeneration before a complete capture can be designed.

## 3. Implementation

`scripts/assert-b2g1-source-bundle.mjs` exports `NUMBERS_REQUIRED_COLUMNS` and rejects a bundle that omits any required metric field, even if its manifest, row JSONL, byte counts, hashes and snapshot ID are internally self-consistent. The synthetic fixture factory supplies invented values for these fields. A negative regression removes `jobs.authority.confidence`, recomputes dependent hashes and the snapshot ID, and expects rejection.

This remains fixture-only mechanics. Owner-run Termux syntax checks and the complete source-bundle regression suite are required before this implementation is treated as runtime-validated.
