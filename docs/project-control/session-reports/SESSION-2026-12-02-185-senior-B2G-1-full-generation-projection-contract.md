# Senior Session 185 — full Jobs generation projection contract investigation

**Date:** 2026-12-02  
**Starting branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `61e6d06b2eea12b87f0c90db8e90152e0aa82dea`  
**Session design-document commit:** `d6a1cf1d464dbb17b2370657cfad1ccb7dfd5655`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Role:** Sole Senior Developer  
**Scope:** Offline, read-only source/consumer/schema investigation and project-control documentation.

## 1. Instructions and continuity recovered

Read the Library operating document `ApexJobMasterGPT.md` in full. Reconciled the owner's current operating arrangement: sole senior developer; no junior delegation. Owner's general authority supports safe offline engineering and documentation, but does not override the specific approval gates for database capture, live writes, schema changes, deployment, Cloudflare, CI/Actions, merge/closure or billing-dependent operations.

Read the Session 184 handover and repository control records, including current state, blockers, acceptance gates, roadmap, session log, work register and session archive index. Read Sessions 182–184. Session 184's owner-run 29/29 result applies to synthetic fixture mechanics at code checkpoint `93c76136fe04c1dd52b6bd22f24baa11fc612d45`; it does not establish live schema/capture or full generation reproducibility.

## 2. Live repository / PR verification

- Repository: `eduapexia-hub/apexia`.
- Branch: `senior/b2g-1-data-foundation-2026-12-01`.
- Starting HEAD: `61e6d06b2eea12b87f0c90db8e90152e0aa82dea`.
- PR #15 base: `senior/b2g-0-blueprint-reconciliation-2026-12-01`.
- PR #15 head branch: `senior/b2g-1-data-foundation-2026-12-01`.
- PR #15 state: OPEN, DRAFT, UNMERGED.
- Existing PR retained; no branch/PR replacement.
- Added the full projection design document in commit `d6a1cf1d464dbb17b2370657cfad1ccb7dfd5655`.

## 3. Investigation performed

Inspected the pinned schema-only migration `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql` (blob SHA-1 `b5cf29aae63cc21d15372d62198e318718a2d7b0`), tracked Jobs consumers `app/jobs/_gen/build.mjs`, `composites.mjs`, `exam-contract.mjs`, `static-csv.mjs`, `feeds.mjs`, and checked-in public JSON inputs.

The migration contains 19 `jobs.*` tables. This is not the same scope as the 14-table NUMBERS descriptor. Classified each of the 19 tables as REQUIRED, CONDITIONALLY REQUIRED, NOT REQUIRED or WITHHELD / PRIVATE with rationale in the new contract.

Verified current artifact shapes/populations:
- authorities: 268 rows / 14 fields; blob `49b08381ec2af26409c3714860d9a094c4295b2d`
- exams: 35 / 7; blob `5bf9c33877578fe0a68d1574d2ffad488296071b`
- posts: 348 / 5; blob `bd99acaf4fae5c03b448df3c0c6951c5c90119df`
- registers: 4 / 5; blob `895fffc3e082649ad4153d1741be93e64d83cac3`
- notices: 7 / 8; blob `406ce92b9b746565e20d445059361c0389318651`
- relations: 14 arrays plus metadata; blob `15126f62c5949d16818bf230d8bd8d9212abd0c1`

Mapped each public artifact field to candidate source table/column or deterministic derivation, all 14 relation arrays, the downstream CSV/feed/search/build consumers, null/empty behavior and public/private boundaries. The exact historical relation-export query helper is absent from the tracked repository and the NUMBERS generator is also absent. Therefore, artifact shape and consumer usage are verified, but most DB-column-to-output mappings remain INFERRED rather than proven against the original exporter SQL. The contract explicitly preserves that uncertainty.

## 4. Material findings

1. **19-table classification:** the additional tables are `jobs.job_sources`, `jobs.jobs_audit`, `jobs.jobs_live_version`, `jobs.vacancy_post` and `jobs.vacancy_supersedes`. They were individually classified; no mechanical expansion of the 14-table NUMBERS allow-list was made.
2. **Exam-cycle source gap:** no `exam_cycles` or `exam_cycle_authority` table exists in the pinned 19-table schema. The current renderer defaults absent arrays to `[]` and consumes them for verified cycle-scoped authority presentation. Any non-empty rows need a separately versioned, evidence-backed supplemental source and must not be invented or bulk-derived from the 59 legacy edges.
3. **Department leakage concern:** `posts.json` contains a non-null `department_slug` on 215 of 348 records even though `relations.departments` and `relations.post_department` are deliberately empty and `DEPTS_PUBLISHED=false`. This is a potential indirect publication of withheld department relationships. No canonical data was changed. An explicit owner ruling is needed before regenerated data can be accepted.
4. **Relation semantics:** `vacancy_post` is a required source relation even though its current public array is empty; it is consumed by the exam-to-notice path. `notice_vacancy` source columns do not contain the public `notice_key`; a unique deterministic notice lookup is required and slug collisions must fail closed.
5. **Derived arrays:** `authority_contact` and `research_added_evidence` appear derivable from `jobs.authority`; there are no separate tables of those names in the pinned migration.
6. **NUMBERS distinction:** `watch_config` is conditionally required for the separate 90-query NUMBERS metric projection, not a current source for the six public JSON inputs. The existing 14-table NUMBERS required-column validation remains unchanged.
7. **Private fields:** department/post_department, audit, notice payload/signature and source/evidence internals must not leak through direct fields, joins, nested objects, CSVs, search or derived pages.

## 5. Repository changes

Created:
- `docs/b2g/B2G-1_FULL_GENERATION_PROJECTION_CONTRACT_SESSION185_2026-12-02.md`

The document includes:
- all 19 table classifications;
- all six JSON artifact field maps;
- all 14 relation arrays;
- field-level source candidates, transformations and null rules;
- verified/inferred/unresolved distinctions;
- privacy and withheld-data rules;
- downstream consumer dependencies;
- open questions and a gated implementation sequence.

Updated project-control records and this session archive in the same documentation-only change set.

## 6. Validation and limitations

- Repository/API source inspection only; no Node tests or Termux command was run in this session.
- No generator implementation was started because source lineage and semantic questions remain unresolved.
- No database connection, SQL execution, credentials, capture, production access/write, canonical JSON/CSV mutation, Supabase operation, Cloudflare change, deployment, CI/Actions run, billing action, merge or PR closure occurred.
- No claim is made that the 19-table migration equals the current live schema.
- No claim is made that the source-to-output query mapping is fully verified.

## 7. Acceptance and next action

B2G-1 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. B2G-2 remains **BLOCKED**. B2F G-11 remains **DEFERRED / OPEN / NOT SEALED**. M5 remains **NOT ACCEPTED**.

Next session should:
1. Review the recovered tracked relation exporter SQL against the pinned schema; replace its external q.py dependency with a separately reviewed offline fixture interface, and fix the existing vacancy_post query and its output parity without running the credential-dependent script.
2. Resolve `posts.department_slug` against the explicit withheld-department ruling.
3. Establish the supplemental-source policy for exam cycles and cycle-authority edges.
4. Resolve notice `kind`, `notice_key`, `notice_slug` and duplicate-slug handling.
5. Complete deterministic ordering, tie, deduplication and null semantics for every array.
6. Conduct an independent review of the full projection contract.
7. Only then begin a fixture-only generator and adversarial tests.

**Owner communication:** no new owner decision was required to perform this safe offline investigation. The full generation contract remains a design gate; no database capture approval is inferred.

## Final repository checkpoint

The Session 185 contract and project-control/archive updates were committed at `777f7a68cbb438a129d429dcd7f82f9790554519` on `senior/b2g-1-data-foundation-2026-12-01`. This is the session's latest substantive source-recovery checkpoint. A subsequent documentation-only correction updates the report wording/checkpoint. PR #15 was rechecked at this SHA and remained OPEN / DRAFT / UNMERGED. No application code, canonical data or runtime behavior changed.


## Session 185 follow-up — historical exporter recovered (2026-12-02)

A recursive search of the tracked Git tree located `docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py` (blob SHA-1 `40bdb46b93f9c536c012fc140768993ff9d66ed2`). This supersedes the initial statement that the relation exporter script itself was absent. The script is tracked, but imports `q.q` from the external, untracked absolute path `/home/user/apexia_kit/tools`; the helper is not in the repository. No attempt was made to execute it or access its credentials/database.

The historical script contains explicit SQL for departments (then withheld), post_department (then withheld), authority_post, exam_post, exam_authority, register_member, vacancy, notices, notice_vacancy, authority_contact and research_added_evidence. It confirms notice kind comes from `jobs.job_notices.kind`, not `kind_family`. It also confirms authority_contact and research_added_evidence are selected from `jobs.authority`.

**Notice identity is now historically mapped:** unique notice slug becomes notice_key; a colliding slug gets `slug + '-' + first 8 SHA-1 hex characters of normalized memo or title`. Vacancy-to-notice matching uses normalized non-empty memo against vacancy.notice_ref; title matching is used only if the notice memo is empty. Ambiguity aborts; derived pairs must exactly equal the database notice_vacancy pair set. Output is sorted by notice_key then vacancy_slug.

**Exporter defects/omissions:** the script does query jobs.vacancy_post(vacancy_slug, post_slug); it omits exam_cycles/exam_cycle_authority; it computes exported_on with `datetime.date.today()`; q.py connection/transaction/read-only semantics cannot be inspected; and it writes directly to the destination. Therefore the script is historical SQL evidence, not a safe executable capture path or proof of atomicity. The historical exporter query and its emitted snapshot both report zero vacancy_post rows; this is evidence for the 2026-11-22 snapshot only, not current live state.

Tracked `docs/m4/evidence/reconciliation/regen_public_posts.py` (blob SHA-1 `29ef20e0bf3f6ecb7b90019b5e262f0db1eaa037`) explicitly selects all 348 post rows using `slug,name,group_code,department_slug,source_url` from `jobs.post`. This confirms the 215 populated department_slug values are direct post-table fields, not rows derived from withheld post_department. Its credential path is external and the script was not run. M5 `build_register.py` builds family assignments, not public registers.json.

The contract and project-control records are amended to reflect this recovery. Relation SELECT lineage is historically verified for the queries present in the script, but runtime/live-currentness/transaction proof, vacancy_post, cycle sources, authority/exam/register primary JSON export lineage and the department withholding decision remain open. No generator, test, DB/SQL/capture, canonical mutation, Cloudflare, Actions, deployment, billing, merge or PR-close action occurred.

## Session 186 — offline relation projection reconciliation (2026-12-02)

**Evidence reviewed:** tracked exporter docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py (blob 40bdb46b93f9c536c012fc140768993ff9d66ed2), pinned schema-only migration (blob b5cf29aae63cc21d15372d62198e318718a2d7b0), and committed public/data/jobs/relations.json (export metadata date 2026-11-22). No script execution, DB connection, credentials, network capture or canonical data mutation.

### Corrected exporter finding
The historical exporter DOES initialize vacancy_post with q("select vacancy_slug, post_slug from jobs.vacancy_post order by 1,2"). The earlier Session 185 statements that it omitted this query / would raise a KeyError are incorrect and superseded. The pinned schema confirms exactly these two non-null columns. The committed snapshot has vacancy_post=[], db_counts.vacancy_post=0 and public_counts.vacancy_post=0; this is a coherent historical 2026-11-22 observation, not proof of current live state. build.mjs requires the array to remain present and empty for its current zero-edge page wording.

The exporter still omits exam_cycles and exam_cycle_authority; no such tables exist in the pinned 19-table schema. It still relies on external /home/user/apexia_kit/tools/q.py, whose connection/read-only/transaction behavior is not reviewable here; uses datetime.date.today() rather than a snapshot-bound timestamp; and writes directly to its output path. It is historical query evidence, not an executable safe capture workflow or atomic generator.

### Offline notice reconciliation
A pure offline check against committed JSON found 7 notices and 7 vacancies; one duplicated notice slug (the two Purulia CMOH records) is correctly distinguished by unique 8-hex SHA-1 suffixes in notice_key; all 7 derived vacancy-to-notice matches are unique; derived (notice_slug, vacancy_slug) pairs exactly equal the 7 committed notice_vacancy source-pair projections; no duplicate notice keys or ambiguous matches; notice_vacancy is ordered by (notice_key, vacancy_slug).

This validates the current committed snapshot against the historical deterministic rule; it does not re-run SQL or prove live currentness. The normalization rule is whitespace-collapse, trim, lowercase; match non-empty notice memo to vacancy notice_ref, falling back to title only for notices with empty memo; fail closed on ambiguity or set mismatch.

### Offline ordering observations
Current committed arrays are sorted by the historical query keys for authority_post, exam_post, exam_authority, vacancy, vacancy_post, authority_contact and research_added_evidence. notices is ordered by slug; the duplicate-slug pair is present, but the SQL only orders by slug, so its relative order is not guaranteed by SQL. register_member is ordered by (register_key, ordinal); current 70 rows have no ordinal ties, but the query does not specify a tertiary key. A safe replacement should add stable tie-breakers (notice_key for notices after deriving keys; authority_slug for register members) and include tie fixtures.

### Remaining source/owner gates
- posts.department_slug is directly selected from jobs.post; 215 current post records carry non-null values while departments and post_department remain withheld. Do not choose a public treatment without explicit owner ruling.
- The 19-table schema has no cycle tables; cycle arrays remain explicit empty arrays unless a separately governed, evidence-backed supplemental file is approved.
- Primary JSON lineage for authorities, exams and registers remains incomplete; the public post SELECT is separately recovered but depends on external secrets and was not executed.
- Contact JSON path/contact_source, exam JSONB-to-text/array serialization, snapshot-bound metadata, and deterministic all-array sort/tie policy remain to be completed.

**Disposition:** relation SQL coverage is now confirmed for vacancy_post as well as the previously documented SELECTs. The 2026-11-22 notice and vacancy_post snapshots pass offline consistency checks. The full generation contract is still not accepted; no generator or runtime test was implemented in this audit. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.
