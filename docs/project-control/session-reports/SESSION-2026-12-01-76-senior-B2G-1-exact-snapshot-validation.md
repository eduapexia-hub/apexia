# Senior Session 76 — B2G-1 exact-snapshot offline validation execution

**Date:** 2026-12-01  
**Timezone:** Asia/Kolkata (owner-run Termux session; exact wall-clock start/end not recorded)  
**Role:** Senior / sole developer  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**PR:** https://github.com/eduapexia-hub/apexia/pull/15 (OPEN / DRAFT / UNMERGED at last recorded state)  
**Validated snapshot SHA:** `d8cad70001b9a48d4de221022497d0d78c292a06`

## Request and scope

Continue B2G-1 validation by obtaining a local Node.js runtime on the owner's Android Termux environment, downloading the exact branch snapshot, and executing the committed read-only offline validator. Preserve the strict $0 budget and all production/data-change boundaries.

## Environment and snapshot verification

- Native Termux on Android ARM64; Node.js `v24.22.3`, npm `12.2.3`, Git `2.56.0`, unzip available.
- No global Git credential helper was configured; used the authenticated GitHub browser download route, not a token or password in Termux.
- Downloaded the archive pinned to commit `d8cad70001b9a48d4de221022497d0d78c292a06`; archive size reported as 125 MB.
- `unzip -t` completed with: `No errors detected in compressed data`.
- Extracted to `$HOME/apexia-b2g1-verify/apexia-d8cad70001b9a48d4de221022497d0d78c292a06`; original ZIP left untouched.
- Confirmed both validator and fixture files exist at the expected paths.

## Commands and observed results

1. `node --version` → `v24.22.3`.
2. `node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only` → `B2G-1 regression fixtures: PASS`.
3. `node app/jobs/_tests/assert-b2g1-data-foundation.mjs` → `Result: BLOCKED — 8 checks passed, 4 warnings, 16 failure(s)`.

The shell exit code was not separately captured by the owner. The validator source sets `process.exitCode = 1` when failures exist; given the observed failure count, exit code 1 is expected but is not recorded as independently captured.

### Snapshot populations

Authorities 268; exams 35; posts 348; registers 4; notices 7; vacancies 7.

### Passed checks

- Regression fixtures: RFC-4180 quoting, multiline cells, malformed quotes and strict calendar dates.
- Relation scans: authority_post 380; exam_post 145; exam_authority 59; register_member 70; notice_vacancy 7; vacancy_post 0.
- Departments remain withheld from public export.

### Warnings

- 35/35 exams have no `source_url`; remain unverified.
- 348/348 posts have no `source_url`; remain unverified.
- WB-DA: total=21, named=8, members=21; semantics unresolved.
- No vacancy has a linked post; the relation population is absent, not a resolved mapping.

### Failure classification

- Authorities JSON/CSV header mismatch. Independent read of the exact pinned snapshot confirms JSON fields include `name_bn` and `contact_source`, while the CSV header omits both.
- Posts JSON/CSV header mismatch. JSON includes `department_slug`, while the CSV header omits it.
- Exams JSON/CSV headers match, but strict parity fails with 41 substantive field differences: 25 `stages`, 12 `subjects`, 4 `posts_covered`. Independent parsing of the exact pinned snapshot confirmed the count and field distribution. Differences include preserved embedded newlines versus flattened/relocated text; the validator's diagnostic display truncates each value to 100 characters, so its console excerpt is not the complete underlying value.

The prior Session 74 audit had recorded posts as parity-matching and authorities as five whitespace-only differences. The executed validator has now exposed additional header/schema mismatches in the exact Session 76 snapshot. This discrepancy must be reconciled against the exact data/export history; do not silently replace the earlier record.

## Interpretation and disposition

The fixture tests pass and the validator runs successfully on the exact snapshot. Full B2G-1 validation is **BLOCKED / NOT ACCEPTED**. The result does not establish that the validator is defective; it shows that the current JSON/CSV projections do not satisfy its strict parity contract. Header omissions and exam text divergence need source/generator/consumer review before deciding which representation or versioned contract is authoritative.

## Safety and non-actions

- Read-only validation only; no network or database connection was made by the validator.
- No canonical JSON/CSV, relations, generated feeds/pages or application files were modified.
- Did not run `npm install`, package scripts, build, feed generator, Actions or Codespaces.
- No Supabase/production access, migration, secret, billing, paid resource, deployment, merge or publication change.
- Departments remain withheld. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; M5 remains NOT ACCEPTED.

## Next actions

1. Review the JSON/CSV field contracts and identify the authoritative source and generation path for each dataset.
2. Reconcile the Session 74 versus Session 76 authority/posts parity discrepancy from exact snapshot history.
3. Trace all 41 exam differences to source records and the exporter; do not auto-copy JSON into CSV or normalize text without evidence and owner-approved contract.
4. Decide whether CSV schemas should include the missing fields, or whether the contract explicitly excludes them; assess every consumer before any change.
5. Continue provenance, WB-DA denominator, vacancy-post and department reconciliation.
6. After reviewed, separately approved implementation, rerun this exact validator and capture runtime, complete output and shell exit code.

**Handover:** Keep PR #15 OPEN / DRAFT / UNMERGED. Do not modify canonical data to force a pass. B2G-1 remains IN PROGRESS / NOT ACCEPTED.
