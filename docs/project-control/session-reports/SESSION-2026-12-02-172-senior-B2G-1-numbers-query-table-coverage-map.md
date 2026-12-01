# Senior Session 172 — B2G-1 NUMBERS query-to-table and snapshot coverage map

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Scope:** Source-only mapping of every DB-labelled metric query in `docs/NUMBERS.json` to referenced Jobs tables and committed artifact coverage.  
**Disposition:** Query inventory completed; generation remains OPEN / NOT ACHIEVED. No canonical data or application changes.

## 1. Method

Parsed the current `docs/NUMBERS.json` and extracted schema-qualified table names from each of the 90 entries labelled `source: "db"` using their `FROM` and `JOIN` clauses. Each query and its table references were retained in `docs/b2g/B2G-1_NUMBERS_DB_QUERY_INVENTORY_2026-12-02.csv` (90 metric rows plus header). Compared those references with the tracked relations exporter, current public JSON artifacts and the relation export metadata.

This is a source-only inventory, not query execution or an independent database snapshot. No credentials, database, Supabase, production or network data access was used.

## 2. Results

- 90 metrics are labelled DB-sourced.
- 89 of those queries reference one or more tables; one (`authorities.duplicate_removed`) is the literal constant `select 1::int as v` and has no source table despite its DB label.
- The 89 table-referencing queries touch **14 distinct Jobs tables**:
  `jobs.authority`, `jobs.authority_post`, `jobs.department`, `jobs.exam`, `jobs.exam_authority`, `jobs.exam_post`, `jobs.job_notices`, `jobs.notice_vacancy`, `jobs.post`, `jobs.post_department`, `jobs.register`, `jobs.register_member`, `jobs.vacancy`, and `jobs.watch_config`.
- The exact 90 metric IDs, unchanged SQL text, extracted table list, committed-artifact coverage and limitations are in the CSV inventory.

## 3. Table-to-artifact coverage

| Source table | Current committed representation | Reproducibility assessment |
|---|---|---|
| `jobs.authority` | `authorities.json` plus narrow `relations.authority_contact` and `relations.research_added_evidence` projections | Partial: fields used by some metrics (`url_found_by`, `confidence`, `read_url`) are not present as a complete source row set. |
| `jobs.watch_config` | None | Missing: no committed snapshot of the table; 20 watch metrics cannot be independently re-derived from current public artifacts. |
| `jobs.post` | `posts.json` | Partial: `source_file` and `exam_link_state` fields used by metrics are not exported. |
| `jobs.exam` | `exams.json` | Partial: `variants` used by metrics are not exported. |
| `jobs.department` | `relations.departments=[]`; metadata count 50 | Rows withheld; only a count is committed, not the source rows. |
| `jobs.post_department` | `relations.post_department=[]`; metadata count 238 | Edges withheld; only a count is committed, not the source edges. |
| `jobs.authority_post` | `relations.authority_post` (380 rows) | Relation rows represented. |
| `jobs.exam_post` | `relations.exam_post` (145 rows) | Partial: public projection omits `evidence_file`, used by one metric. |
| `jobs.exam_authority` | `relations.exam_authority` (59 rows) | Legacy relation rows and role values represented; their semantic limitations remain. |
| `jobs.job_notices` | `notices.json` and `relations.notices` (7 rows) | Public notice projection represented; relations adds `notice_key`. |
| `jobs.vacancy` | `relations.vacancy` (7 rows) | Rows represented. |
| `jobs.notice_vacancy` | `relations.notice_vacancy` (7 rows) | Rows represented. |
| `jobs.register` | `registers.json` (4 rows) | Register rows represented. |
| `jobs.register_member` | `relations.register_member` (70 rows) and register member arrays | Relation rows represented. |

The relation export metadata's `db_counts` does preserve the current row counts for withheld departments and post_department, but those scalar counts are not enough to regenerate row-level relations, verify identities, or independently recompute every dependent metric.

## 4. Consequences

1. The existing public snapshot is not a complete export of the database inputs needed by the 90 DB-labelled metrics.
2. Restoring only `q.py` and `gen_numbers.py` would not solve the issue: a source bundle is also missing for watch_config and for several omitted columns/relations.
3. The existing relations exporter queries multiple tables through an unavailable helper. Its transaction boundary cannot be verified; a single atomic source snapshot remains unproven.
4. The public build must remain offline and must not be given database credentials. A future read-only snapshot capture must create a private, versioned input bundle from one explicit read-only repeatable-read transaction; deterministic transformations should consume that bundle offline.
5. Do not expose withheld department/post_department rows merely to make the generator complete. If they are required as generator inputs, keep them in a controlled non-public export bundle and preserve the existing public withholding rule.

## 5. Next bounded step

Draft a versioned **private/offline source snapshot input contract** describing the exact columns needed from all 14 tables, the transaction and snapshot metadata, redaction/publication boundary, deterministic transformation inputs, and staged atomic publication/rollback. Keep public exports unchanged. Do not run any query or access the database until an owner-controlled read-only capture path is explicitly authorised.

## 6. Change-control

This session added only the 90-row query inventory CSV and this audit report/project-control documentation. No app code, canonical JSON/CSV, database, schema, production, credentials, deployment, billing, Actions, PR state, merge or close operation was changed.
