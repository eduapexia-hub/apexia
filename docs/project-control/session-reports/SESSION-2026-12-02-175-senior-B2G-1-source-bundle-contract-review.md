# Senior Session 175 — B2G-1 source-bundle contract review and validator hardening

**Date:** 2026-12-02  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `217d14111f8402585078e7143da10589e8920c5b`  
**Ending code HEAD before control-record commits:** `2d6c7b346fc6e09057da7c73411d18a8322b8862`  
**PR #15:** OPEN / DRAFT / UNMERGED  
**Disposition:** Contract review found and fixed a column-allowlist gap. Revised 26-case runtime remains PENDING. B2G-1 NOT ACCEPTED / NOT SEALED.

## 1. Recovery and scope

Read the Library copy of `ApexJobMasterGPT.md`, archive README, current project-control records, Session 171–174 reports/evidence and the complete Session 173 proposal. Verified live PR #15 metadata: head branch `senior/b2g-1-data-foundation-2026-12-01`, base `senior/b2g-0-blueprint-reconciliation-2026-12-01`, open/draft/unmerged. Starting HEAD matched Session 174's final state.

## 2. Independent code-review finding and remediation

The Session 174 validator checked that declared columns were strings, unique and included the primary key, but did not restrict the declared columns to the source schema/allowlist in the contract. Consequently, an unintended column could be included in a bundle and still pass the structural checks if the manifest and file hashes were recomputed.

Changes:
- Added `TABLE_COLUMNS` explicit allowlists for all 14 tables, based on the complete column inventory in the Session 173 proposal.
- Validator now rejects any declared column not in the corresponding table's allowlist.
- Synthetic fixture rows now use only the allowed primary-key columns; no generic invented `fixture_value` column.
- Snapshot-ID canonical payload now includes the manifest `status`, preventing a fixture-only bundle from being relabelled captured without invalidating the ID.
- Added negative tests for an unapproved source column and a tampered status.

Commits:
- `c6bc9f27ef8f2bcd128f916829fdcc1d91448e72` — enforce source-column allowlist.
- `c9129e7326184bdc5d7d7345f7b86941f7859e50` — use schema-allowed synthetic columns.
- `5d3f32716d564cea074b2d3e46889e53aad9484c` — add allowlist/status regression tests.
- `2d6c7b346fc6e09057da7c73411d18a8322b8862` — add canonicalization helper used by negative fixture.

## 3. Validation status — important limitation

The suite now contains 26 tests. **The revised suite has NOT been executed.** A local attempt to retrieve the current branch source into the execution container failed because DNS could not resolve `raw.githubusercontent.com`. GitHub Actions workflow-run lookup for commit `2d6c7b346fc6e09057da7c73411d18a8322b8862` returned no workflow runs. No syntax check or test result is claimed for the new revision.

The previous Session 174 result of 24/24 PASS belongs to the previous validator/test revision only. It must not be used as evidence for this 26-case revision.

Required owner-side exact-branch command after fetching latest branch:
```sh
node --check scripts/assert-b2g1-source-bundle.mjs
node --check scripts/test-b2g1-source-bundle.mjs
npm run test:b2g1-source-bundle
```
Expected output is not pre-claimed. Record the actual output before proceeding.

## 4. Owner authorization interpretation

The owner authorized the senior to make necessary engineering decisions/actions and proceed towards B2G-1 closure. This is recorded in `DECISIONS.md` as approval for safe offline engineering, code review, repository updates, testing and milestone preparation.

It does not specify the exact production database/project, capture connection route, exact approved 14-table/column export scope, proof of read-only access and one-connection repeatable-read transaction semantics, private storage/retention or no-write/no-schema-change guarantees. The Session 173 proposal explicitly requires those details before capture. Therefore this session did not connect to Supabase/PostgreSQL, execute SQL, inspect credentials, capture data or create a private production bundle.

## 5. No other consequential changes

No canonical Jobs data, NUMBERS, public output, schema/migration, application build configuration, Cloudflare deployment, billing, paid service, GitHub Actions execution, production write, PR merge or PR closure occurred.

## 6. Remaining B2G-1 work

- Run revised 26-case suite on exact branch head; inspect and fix any failures.
- Complete source-bundle schema fingerprint implementation so the live catalog fingerprint is computed by a documented, deterministic algorithm and compared to the pinned reference (current fixture only compares two synthetic declarations).
- Establish an inspectable, zero-cost, read-only one-connection repeatable-read capture method only after exact approval and route proof.
- Build deterministic offline transforms and reproduce/reclassify the 90 DB-labelled NUMBERS metrics.
- Resolve watch_config/missing columns, withheld department data, provenance, F03/F07, vacancy_post, external consumers and rollback.
- Obtain independent review and explicit B2G-1 acceptance.

B2G-2 remains blocked. B2F G-11 remains deferred/open/not sealed. M5 remains not accepted.

## 7. Exact next action

Owner should fetch the latest branch and run the three commands in §3, then provide the unedited terminal output. Continue only from the resulting verified HEAD. Do not start live database capture based on generic approval; first establish the exact project/environment and the approved safe capture route.
