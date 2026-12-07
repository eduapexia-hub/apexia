# Senior Session 171 — B2G-1 clean-checkout data-generation reproducibility audit

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting branch HEAD:** `a5f0024ff5fb1d18461ce4e64e43f7f3e78cf440`  
**PR #15:** Existing B2G-1 draft PR; no merge, close, or deployment action.  
**Scope:** Read-only repository audit of the exact tracked generation sources, their dependencies, and the current NUMBERS provenance.  
**Disposition:** Reproducibility remains OPEN / NOT ACHIEVED. No code or canonical data changed.

## 1. Method and safety

Inspected the branch tree and exact files:
- `docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py`
- `docs/NUMBERS.json`
- `app/jobs/_tests/assert-numbers.mjs`
- `package.json`
- `docs/b2g/B2G-1_DATA_CONTRACT_V1.md`
- `docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json`
- `scripts/assert-b2g1-snapshot-manifest.mjs`
- Session 153 rollback/snapshot/consumer audit and the recovered historical workspace inventory.

This was source/tree inspection only. No Node/Python generator was run; no database, Supabase, production endpoint, credentials, environment files, or secrets were accessed. No package installation, file write, canonical JSON/CSV change, Actions run, Cloudflare action, billing action, branch update, merge, or PR closure occurred during the audit.

## 2. Exact reproducibility findings

### A. Relations exporter is not clean-checkout runnable

The tracked exporter `docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py` imports `q.q` from the absolute, external path `/home/user/apexia_kit/tools`. That helper is not tracked anywhere in the branch tree. The script's default output is also an absolute path outside the repository (`/home/user/work/apexia/public/data/jobs/relations.json`).

It issues separate SQL reads for departments, post_department, authority_post, exam_post, exam_authority, register_member, vacancy, notices, notice_vacancy, authority_contact and research_added_evidence. The connection helper and transaction semantics are unavailable, so a common transaction/snapshot cannot be established. The script uses `datetime.date.today()` in output metadata and writes the final JSON path directly with `open(OUT, 'w')`; it does not stage and atomically publish a complete artifact set.

The script also applies transformations/owner rules (withheld departments and post_department, empty untraced exclusion set, memo-based notice-vacancy reconciliation). These are visible and inspectable, but the complete source-query runtime and transaction boundary are not.

### B. NUMBERS generator and its historical input environment are absent

`docs/NUMBERS.json` records:
- `generated_at=2026-11-21T06:45:56Z`
- `generated_by=apexia_kit/tools/gen_numbers.py`
- `repo_commit=f6844f1`
- `database=unknown`

Neither `apexia_kit/tools/gen_numbers.py` nor `q.py` exists in the current tracked tree. The recovered historical workspace archive contains selected old tools and source snapshots, but not those missing generator/query-helper files. The historical source bundle is not a substitute for the current B2G-1 Jobs database snapshot.

### C. NUMBERS is a mixed-provenance ledger, not a reproducible build output

Exact parsed inventory of the current `docs/NUMBERS.json`:
- 138 numeric entries and 11 arithmetic identities.
- 90 entries have `source: "db"` and contain SQL query text; these require a defined, captured database source state to reproduce.
- 14 entries are explicitly `historical`, including hand tallies and values marked “never reproducible”.
- 33 entries are file-sourced or derived. Several refer to historical paths absent from the current repository, including `apexia_synthesis/data/diagnosis_worker.json`, `data/egress_actions.json`, `apexia_synthesis/data/archive_cover.json`, `apexia_synthesis/w1/dept_gap.json`, and absolute exports under `/home/user/apexia_synthesis/exports/`.
- The current tracked `assert-numbers.mjs` verifies query/source fields, arithmetic identities and six selected built-file counts. It does not execute the 90 SQL queries, regenerate the 138 entries, or prove the recorded database values came from the current committed files.

Thus build-time count agreement is a useful consistency check, but it is not a reproducible NUMBERS generation pipeline.

### D. Current snapshot timestamps are not bound

The committed relations export says `exported_on=2026-11-22`; NUMBERS says it was generated on 2026-11-21 and database is unknown. The Session 168 manifest correctly pins bytes while declaring `NOT_PROVEN_NON_ATOMIC` and `NOT_REPRODUCIBLE_FROM_CLEAN_REPOSITORY`. No evidence found in this audit changes either declaration.

## 3. Recovered historical sources — what they do and do not solve

The repository does contain a recovered historical snapshot subtree under `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/`, including selected corpus files and older tools such as `gen_authorities.py`, parsers and seed scripts. The tree does not contain `gen_numbers.py` or `q.py`. Those recovered artifacts belong to an earlier historical workspace and do not establish a current, complete, transaction-consistent B2G-1 export pipeline. Do not wire these old seed scripts into a new exporter or run them against any database.

## 4. Reproducibility gate disposition

- Clean-checkout relations export: **FAIL / NOT AVAILABLE** (missing query helper and external absolute-path dependency).
- Clean-checkout NUMBERS regeneration: **FAIL / NOT AVAILABLE** (generator absent; required historical inputs absent).
- Single-transaction consistency across source queries: **NOT PROVEN**.
- Deterministic output: **NOT PROVEN** (date-dependent metadata; unknown query helper behavior).
- Atomic publication of the full snapshot: **FAIL / NOT IMPLEMENTED** (direct destination write; no complete-set staging/commit protocol).
- Build-time consistency checks: **PASS historically**, but insufficient to establish generation reproducibility.
- Session 168 manifest integrity and Session 170 tamper/restore rehearsal: **PASS**, limited to committed artifact byte integrity.
- B2G-1 overall: **IN PROGRESS / NOT ACCEPTED / NOT SEALED**.

## 5. Safe implementation path — proposal only, not yet applied

A valid future generator must start from a deliberately captured, read-only source snapshot, not infer database facts from public JSON. Proposed sequence:

1. Define a versioned, allow-listed export input contract for every source table/query used by relations and all 90 DB-sourced NUMBERS entries. Record schema fingerprint, database/project identity in non-secret form, snapshot/export ID, transaction timestamp and source commit.
2. Use one read-only repeatable-read transaction for all database queries, with a single connection and explicit transaction semantics. Capture raw result sets into a private staging directory; do not place credentials or raw sensitive connection data in Git.
3. Make all transformations pure and deterministic over those captured inputs. Inject the snapshot timestamp as an explicit input; never call the wall clock inside the transformation.
4. Generate relations and DB-sourced NUMBERS from the same captured snapshot. Derive file-sourced metrics only from versioned repository inputs; mark irrecoverable historical metrics as historical rather than pretending to regenerate them.
5. Write the complete candidate artifact set to a fresh staging directory; run schema, count, relationship, provenance, CSV parity and manifest checks there. Publish the whole set only after every gate passes, with an explicit rollback path to the previous committed artifact set.
6. Keep Cloudflare's public build fully offline: it should validate committed artifacts only and must never require DB credentials or connect to Supabase.

This is an engineering proposal, not an approval to access a database, create credentials, alter canonical files, or change production. A true end-to-end implementation still needs a permitted source snapshot/export artifact and an approved query inventory. No paid service is required, but the source capture must remain owner-controlled and read-only.

## 6. Next bounded action

Do not repeat Session 170. Do not fabricate missing generator code by guessing at `q.py` or reconstructing historical counts. Next, prepare a table mapping the 90 DB-backed NUMBERS IDs to their exact SQL query and required source table(s), then map each query to the relations export fields and identify any DB tables not represented in the current public snapshot. This is a source-only contract exercise; it can proceed without credentials. Only after that mapping is reviewed should a deterministic offline input schema be drafted.

## 7. Change-control statement

This session is audit-only. No source, test, package, public JSON/CSV, manifest, schema, database, production, deployment, secrets, billing, Actions, PR status, or branch reference was changed.
