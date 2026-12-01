# Senior Session 173 — B2G-1 private offline source snapshot contract proposal

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Schema reference:** `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql` (blob `b5cf29aae63cc21d15372d62198e318718a2d7b0`)  
**Disposition:** Design proposal drafted; NOT OWNER-APPROVED / NOT EXECUTABLE. No database access or canonical changes.

## 1. Work completed

Drafted `docs/b2g/B2G-1_OFFLINE_SOURCE_SNAPSHOT_CONTRACT_PROPOSAL_2026-12-02.md`. It defines:
- The 14 source tables used by the 90 DB-labelled NUMBERS queries, with their schema-reference columns and primary keys.
- A private local JSONL source-bundle layout and a manifest carrying table counts/hashes, exporter/source identity, transaction timestamp, schema fingerprint and explicit read-only repeatable-read claims.
- A strict separation between private source inputs and public projections.
- Preservation of the owner ruling that departments and post_department remain withheld from public outputs.
- Deterministic offline transformations, staging, full validation, one Git commit as the multi-file publication boundary, and reviewed revert as rollback.
- Required failure-injection, byte-reproducibility, schema and independent-review gates.

## 2. Schema reference caveat

The source migration identifies itself as a schema-only reconstruction from live production catalogs captured 2026-11-28, with no data copied and not a reconstructed historical migration chain. Its blob identity is pinned in the proposal. It is a structural reference only; it does not prove the current live schema is identical. Any future capture must compare a read-only live schema fingerprint and stop on mismatch.

## 3. Safety and approval boundary

This was a documentation-only design step. No SQL was run; no DB/Supabase or production connection was made; no credentials or secrets were read; no private snapshot bundle was created; no public JSON/CSV, application code, schema, build, deployment, billing, Actions, branch state or PR status was changed.

The proposal does not authorise capture or implementation. The source-capture boundary must be explicitly owner-approved before any database query. Zero-budget constraints remain: no paid service, billing setup, payment method or new hosted infrastructure.

## 4. Gate disposition and next step

- Query-to-table inventory: PASS / COMPLETE (Session 172).
- Private/offline source snapshot contract: DRAFTED / OWNER APPROVAL REQUIRED.
- Clean-checkout generation reproducibility: OPEN / NOT ACHIEVED.
- Atomic source snapshot: OPEN / NOT PROVEN.
- Public canonical snapshot regeneration: NOT RUN / NOT AUTHORISED.
- B2G-1: IN PROGRESS / NOT ACCEPTED / NOT SEALED.

Next, the owner should review the proposal's data-capture boundary and approve or amend it. Until then, do not connect to the database or attempt a live capture. If approved, the first implementation should be a fixture-only offline validator/generator prototype, with no DB connection, before any read-only capture is considered.
