# Apexia Jobs — Current State

**As of:** 2026-11-25  
**State:** M5 IN PROGRESS — NOT ACCEPTED  
**Control-centre bootstrap:** Proposed in PR; not yet merged into the development branch.

## Repository truth verified in this session

| Item | Verified state |
|---|---|
| Repository | `eduapexia-hub/apexia` (private) |
| Connected GitHub permission | Admin / maintain / push / pull confirmed |
| Default branch | `main` |
| Current development branch | `jobs/m5-primary-recovery` |
| Current development HEAD | `362ca5939d7d1e3e086837abc5cf0c3972450c0c` |
| Accepted M4 baseline / current main reference | `39f0929b5b389dfee6036e9c20e69b67d5449327` |
| Audit branch | `audit/m5-independent-dossier` |
| Audit PR | [PR #1](https://github.com/eduapexia-hub/apexia/pull/1), OPEN, UNMERGED |
| Audit PR head SHA | `55924701ece555411c59841dba9770cd59bc0558` |
| Audit PR base SHA | `362ca5939d7d1e3e086837abc5cf0c3972450c0c` |
| Audit dossier | `docs/audits/M5-independent-audit/` (17 files; documentation-only) |
| Project-control directory before bootstrap | `docs/project-control/` absent on development branch |
| Local working tree | NOT OBSERVABLE through remote GitHub inspection |

The PR metadata confirms the audit branch is based on the current development HEAD. The PR body contains a stale dossier SHA in its description; use the actual PR `head_sha` above. No action was taken on the audit branch or PR #1.

## Current catalogue snapshot

| Dataset | Current verified shape | What it does not prove |
|---|---:|---|
| `public/data/jobs/authorities.json` | 268 authority identity rows; 268 unique slugs; 218 unique non-null hosts; 50 null hosts; 42 null `source_url` values | Exhaustive official recruitment source universe, current recruitment route or reader family |
| Historical P4 readiness | 145 host rows: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER | Current site health or full authority universe |
| `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` | 62 reconstructed P4-derived assignment rows | Authoritative crosswalk or 62 complete readers |
| `docs/f1/conducts_only.csv` / `publishes_only.csv` | 28 / 240 = 268 authority-role split | Complete exam inventory or proof that all publishes-only bodies publish recruitment notices |
| `public/data/jobs/exams.json` | 35 unique examination records; all 35 have `source_url: null` | Official exam provenance, exhaustive route list or verified syllabus |
| `docs/f1/syllabus_completeness.csv` | 35 exam rows; topics missing in the recorded corpus for 35/35; 17 PASS and 18 PARTIAL stage/subject checks | Official syllabus completeness |

Counts above were recomputed from the committed files at the verified HEAD or preserved from the audited P4 source record. Do not add unlike populations together.

## Engineering baseline

- Reader modules exist under `app/jobs/_watch/` and have deterministic offline tests under `app/jobs/_tests/m5/`.
- Four WordPress HTML profiles have evidence; three WordPress assignments remain non-reader/open dispositions.
- Five of 28 reconstructed custom assignments have source dispositions; no custom reader is verified end-to-end.
- WBCSC has a 15-item first-page parser but incomplete ASP.NET DataPager traversal; it remains PARTIAL and must not publish Stage 1 cards.
- Two NIC assignments have no demonstrated NIC-specific reader.
- Alipurduar sample count and Bankura declared-page-count evidence remain unresolved.
- The classifier is fail-safe but lacks an independently labelled representative real-notice sample and measured false-positive/false-negative performance.
- Stage 1/Stage 2 contracts are in memory. Deployed Supabase schema and migration state were not inspected. No approved M5 persistence contract is established.
- The latest recorded full offline test run is 211 tests on `5a63b1ec60efd0ba5731af57358a314fe0cf5a8`, not this branch HEAD. The later `362ca593...` commit is documentation-only, but a final acceptance run must use the final candidate SHA.
- Do not start M6.

## Work underway

1. Establish the project-control centre via this documentation-only PR.
2. Start independent official-source discovery and reconcile it with, not overwrite, the current 268 identity rows.
3. Recover or formally adjudicate the missing historical 214-authority parser/family crosswalk.
4. Build a separate source-linked competitive-examination inventory; preserve existing subject/stage strings as unverified research leads for the syllabus engine.
5. Continue reader-family, pagination, classifier and persistence blockers in dependency order.

## Immediate stop conditions

No canonical authority/exam data changes, public UI count changes, reader-family reassignment, DB schema changes, live writes, deployment or production merge from this bootstrap. The owner must review and merge the project-control PR for these records to become the authoritative development-branch control centre.
