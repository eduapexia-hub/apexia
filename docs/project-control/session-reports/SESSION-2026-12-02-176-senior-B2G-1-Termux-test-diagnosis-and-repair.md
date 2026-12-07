# Senior Session 176 — Termux source-bundle test failure diagnosis and repair

**Date:** 2026-12-02  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `6d0bd51c37e88373de9cbb05879c9d491d502750`  
**Ending HEAD:** `53333914da46bf4b3015ac98433400b9d033b0b7`  
**PR #15:** OPEN / DRAFT / UNMERGED (recheck metadata after this report update)  
**Disposition:** Termux checkout recovery succeeded; one faulty synthetic regression test was corrected. Revised suite must be rerun before claiming PASS.

## 1. Owner-supplied terminal evidence

The owner began from detached commit `1ce43c36`. The supplied safe recovery sequence:
- confirmed clean worktree;
- fetched origin successfully;
- switched to `senior/b2g-1-data-foundation-2026-12-01`;
- fast-forwarded from `e43ade77` to exact expected PR head `6d0bd51c37e88373de9cbb05879c9d491d502750`;
- verified Node v24.22.3;
- both `node --check` commands completed successfully.

The terminal's detached HEAD was a local Git checkout state, not evidence of OAuth disconnection, repository replacement, memory exhaustion or lost GitHub authentication. The previous `git reset --hard HEAD` left the checkout detached at its current commit; it did not change remote history. The later fetch/switch/fast-forward reconnected the intended branch without rewriting history.

## 2. Test failure and root cause

The source-bundle test suite reached the `rejects non-canonical JSONL` case after 15 earlier cases printed PASS. The failure was in the test fixture, not an observed production-data or database problem.

The original test selected the first manifest table, `jobs.authority`, whose synthetic fixture contains only its single primary-key column. Reversing a one-property JSON object cannot change property order, so the generated JSONL line remained canonical. The test also recomputed the table hash but left the manifest snapshot ID stale. The validator therefore correctly continued and rejected the altered snapshot ID, while the test incorrectly expected the canonical-JSON error.

## 3. Repair committed

Updated `scripts/test-b2g1-source-bundle.mjs`:
- imports the validator's exported `computeSnapshotId`;
- selects a fixture table with more than one declared column;
- reverses the two-property row to create genuinely non-canonical key order;
- recomputes byte count, SHA-256 and snapshot ID, ensuring validation reaches the canonical-JSON check.

Commit: `53333914da46bf4b3015ac98433400b9d033b0b7` — `test(b2g): exercise non-canonical multi-column JSONL`.

**Important:** this repair has been committed through GitHub, but it has NOT yet been executed in Termux. No 26/26 PASS is claimed. The previous run is a FAIL on the pre-repair commit `6d0bd51...`; its syntax checks passed and the first 15 tests passed before the 16th assertion failed.

## 4. Scope and safety

No application code, canonical Jobs data, schema, database, credentials, Cloudflare, deployment, billing, GitHub Actions, merge or PR closure was changed/performed. The source-bundle suite remains synthetic/offline only. No OAuth failure or memory issue is evidenced by the supplied output.

## 5. Exact next action

Owner should fetch the latest branch head `53333914da46bf4b3015ac98433400b9d033b0b7`, verify clean worktree and branch, run the two Node syntax checks and `npm run test:b2g1-source-bundle`, then provide complete output. If it passes, record the exact 26/26 result and proceed to the schema-fingerprint implementation review. Do not run live database capture.

**Milestone:** B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.
