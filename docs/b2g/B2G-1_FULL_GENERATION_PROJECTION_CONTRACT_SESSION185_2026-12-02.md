# B2G-1 Full Deterministic Generation Projection Contract — Session 185

**Date:** 2026-12-02  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Design status:** SOURCE-REVIEWED / PARTIALLY MAPPED / NOT IMPLEMENTED / NOT CAPTURE-AUTHORISED  
**Evidence boundary:** committed source, schema-only migration, public JSON snapshots and tracked consumers only. No database, SQL, credentials, network capture, canonical-data mutation or deployment.

## 1. Purpose and evidence standard

This contract maps the current public Jobs data shape and its tracked consumers to candidate source fields. It is the prerequisite design for a future fixture-only generator; it is not a generator, capture specification approval, proof of live data, or acceptance of the B2G-1 data foundation.

The repository evidence establishes:
- The six checked-in JSON inputs and their exact current shapes.
- The pinned schema-only migration contains 19 `jobs.*` tables.
- `app/jobs/_gen/build.mjs`, `exam-contract.mjs`, `static-csv.mjs` and `feeds.mjs` consume the checked-in data.
- A tracked historical relation exporter exists at docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py and contains SQL for most relation arrays. Its imported q.py helper is external/untracked; its vacancy_post capture is present; deterministic snapshot semantics still require review and it omits cycle arrays. The NUMBERS generator remains absent. The recovered script improves relation lineage evidence but does not establish safe executable capture or transaction semantics.

Accordingly, **artifact shape and consumer use are VERIFIED; most DB lineage/transform mappings are INFERRED from the pinned schema and matching fields, not verified against the missing exporter query**. Any unresolved mapping must remain unresolved in a future implementation until the original query or equivalent approved derivation is recovered and independently checked.

### Current checked-in populations

| Input | Rows | Output fields |
|---|---:|---:|
| `authorities.json` | 268 | 14 |
| `exams.json` | 35 | 7 |
| `posts.json` | 348 | 5 |
| `notices.json` | 7 | 8 |
| `registers.json` | 4 | 5 |
| `relations.json` | varies | metadata + 14 arrays |

These are committed snapshot counts, not live database counts. The current relation arrays are inventoried in §4.

## 2. Classification of all 19 schema tables

The schema reference is `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql`, blob SHA-1 `b5cf29aae63cc21d15372d62198e318718a2d7b0`. It is a 2026-11-28 schema-only reconstruction, not a current live-schema check or historical migration chain.

| Table | Classification | Current use / rationale |
|---|---|---|
| `jobs.authority` | **REQUIRED** | Candidate source for authority records and the derived `authority_contact` / `research_added_evidence` projections. Contains identity, contact and provenance columns; only approved output fields may be emitted. |
| `jobs.authority_post` | **REQUIRED** | Direct source candidate for the `authority_post` relation (380 checked-in edges). |
| `jobs.department` | **WITHHELD / PRIVATE** | 50 rows are recorded in relation metadata, but the public `departments` array is deliberately empty. Private-only use may be needed for count/reconciliation; never emit rows, names, labels, joined data or derived department artifacts without a separate owner ruling. |
| `jobs.exam` | **REQUIRED** | Candidate source for the 35 exam-family records and their descriptive fields. Cycle-level semantics are not supplied by this table alone. |
| `jobs.exam_authority` | **REQUIRED** | Direct compatibility source candidate for `exam_authority` (59 edges). Its current `conducting` role values are compatibility-only, not verified cycle-scoped conducting proof. |
| `jobs.exam_post` | **REQUIRED** | Direct source candidate for `exam_post` (145 public edges). Evidence columns exist but are not included in the current public relation projection; retain privately for provenance/review. |
| `jobs.job_notices` | **REQUIRED** | Candidate source for notice records and the `notices` relation array. Only approved public notice fields may be emitted; internal payload/signature/first-seen/last-seen fields are not public. |
| `jobs.job_sources` | **NOT REQUIRED** | No current tracked Jobs JSON or build consumer reads it. It is a source/monitoring registry-like table, not evidence that an authority or notice field can be inferred. Reclassify only if a concrete artifact/consumer dependency is added. |
| `jobs.jobs_audit` | **WITHHELD / PRIVATE** | Operational audit log; no current public artifact/consumer. Actor/detail and event history must never be exported as public Jobs content. |
| `jobs.jobs_live_version` | **CONDITIONALLY REQUIRED** | Not a current artifact source. May be considered only as a capture/concurrency fence if a future, reviewed capture protocol proves its semantics. It is not a substitute for a repeatable-read transaction or snapshot authenticity. |
| `jobs.notice_vacancy` | **REQUIRED** | Candidate source for `notice_vacancy` relation edges. The current public relation also contains a `notice_key` field not present in this table; its lookup/derivation needs explicit deterministic proof. |
| `jobs.post` | **REQUIRED** | Candidate source for the 348 post records. The existing `department_slug` field is populated on 215 public post rows; see the withheld-department conflict in §6. |
| `jobs.post_department` | **WITHHELD / PRIVATE** | 238 DB edges are recorded in metadata while the public array is deliberately empty. Private-only reconciliation/count use may be needed. No public join, nested field, secondary artifact or derived page may disclose these edges or department identities without separate owner approval. |
| `jobs.register` | **REQUIRED** | Candidate source for register identity/title/total/named fields. |
| `jobs.register_member` | **REQUIRED** | Candidate source for the 70 `register_member` edges and ordered `registers[].members` projection. |
| `jobs.vacancy` | **REQUIRED** | Candidate source for the seven notice/window/panel/cancellation records. |
| `jobs.vacancy_post` | **REQUIRED** | Required to reproduce the explicit `vacancy_post` relation array (currently zero rows) and the exam-to-notice consumer path in `build.mjs`. An empty array is a data result, not proof that the source table can be omitted. |
| `jobs.vacancy_supersedes` | **NOT REQUIRED** | No current public artifact or tracked Jobs build consumer reads supersession edges. Do not infer cancellation/successor semantics from title/date similarity. Reclassify if a future approved consumer is introduced. |
| `jobs.watch_config` | **CONDITIONALLY REQUIRED** | Required for the separate 90-query NUMBERS metric projection (including 20 watch-config metrics), but not currently used to populate the six public Jobs JSON inputs. Keep the NUMBERS metric projection distinct from this public-artifact contract. |

**Classification notes**
- “Required” means needed to reproduce a current public artifact/relation or its deterministic consumer behavior, not permission to capture every column.
- “Withheld / private” is an output restriction, not a statement that the source table is irrelevant. A future private bundle may need narrowly selected fields for reconciliation, but the public projection must remain empty for these arrays.
- The 14-table NUMBERS validator scope remains unchanged. It is not expanded mechanically to 19 tables by this document.
- No table classification establishes that the live database still matches this migration.

## 3. Public JSON field projection

In the mappings below, **schema candidate** identifies the plausible source column. Unless otherwise stated, mapping status is **INFERRED — exporter SQL is unavailable**. Output field presence and current consumer use are verified from committed artifacts and code. No value is verified as current/live.

### 3.1 `authorities.json` — 268 rows

| Output field | Candidate source | Transform / null behavior | Public status |
|---|---|---|---|
| `slug` | `authority.slug` | Direct identity; required/non-empty. | Public |
| `name` | `authority.name` | Direct; required/non-empty. | Public |
| `name_bn` | `authority.name_bn` | Preserve null. | Public |
| `host` | `authority.host` | Preserve null; do not synthesize from URL. | Public |
| `category` | `authority.category` | Direct; required. | Public |
| `roles` | `authority.roles` | DB is `text[]`, JSON currently stores comma-delimited text; exact join/escaping/order rule must be verified. | Public; semantics remain corpus/compatibility, not verified recruitment role |
| `public_label` | `authority.public_label` | Direct. | Public |
| `status` | `authority.status` | Direct. | Public |
| `origin` | `authority.origin` | Direct. | Public |
| `source_url` | `authority.source_url` | Direct; a URL does not validate unrelated record fields or prove currentness. | Public |
| `phone` | `authority.contact` JSON | Candidate nested key `phone`; missing/null/empty normalization unverified. | Public field in current snapshot; source extraction unresolved |
| `email` | `authority.contact` JSON | Candidate nested key `email`; normalization unverified. | Public field in current snapshot; source extraction unresolved |
| `address` | `authority.contact` JSON | Candidate nested key `address`; normalization unverified. | Public field in current snapshot; source extraction unresolved |
| `contact_source` | `authority.contact` JSON or other source field | Exact key/path is not established by the schema or current artifact shape. | **UNRESOLVED** |

The separate `authority_contact` relation appears to project `authority.slug` + `authority.contact_state`; see §4. Contact provenance must not be silently merged into contact values.

### 3.2 `exams.json` — 35 rows

| Output field | Candidate source | Transform / null behavior | Public status |
|---|---|---|---|
| `slug` | `exam.slug` | Direct identity. | Public |
| `name` | `exam.name` | Direct. | Public |
| `authority_slugs` | `exam.authority_slugs` | DB is `text[]`, public output is comma-delimited text; exact order/escaping and relationship parity rule unverified. | Public; does not prove authority roles |
| `stages` | `exam.stages` | DB JSONB, output text; exact legacy serialization/normalization is unresolved. | Public corpus description |
| `subjects` | `exam.subjects` | DB JSONB, output text; exact legacy serialization/normalization is unresolved. | Public corpus description, not verified official syllabus |
| `posts_covered` | `exam.posts_covered` | DB JSONB, output text; exact legacy serialization/normalization is unresolved. | Public corpus description |
| `source_url` | `exam.source_url` | Direct; current checked-in population is 0/35 non-null. | Public; do not fill from authority homepages or unverified cycle sources |

The 59-row `exam_authority` relation remains a separate legacy compatibility graph. It must not be used to upgrade the `authority_slugs` list into cycle-scoped role evidence.

### 3.3 `posts.json` — 348 rows

| Output field | Candidate source | Transform / null behavior | Public status |
|---|---|---|---|
| `slug` | `post.slug` | Direct identity. | Public |
| `name` | `post.name` | Direct. | Public |
| `group_code` | `post.group_code` | Preserve null. | Public |
| `department_slug` | `post.department_slug` | Direct candidate; 215/348 current rows are non-null. | **WITHHELD-DEPARTMENT CONFLICT — unresolved; do not expand or derive this field** |
| `source_url` | `post.source_url` | Direct; current checked-in population is 12/348 non-null. | Public; provenance status remains separately governed |

The current JSON's `department_slug` values are a potential indirect publication of withheld department relationships even though `relations.departments` and `relations.post_department` are empty and `DEPTS_PUBLISHED=false` in the renderer. This contract does not remove or rewrite the existing canonical field. Before any regenerated snapshot is approved, the owner ruling must explicitly determine whether these 215 references are permitted, must be nulled, or require another approved treatment. Until then, this field is **not cleared as public-safe**.

### 3.4 `registers.json` — 4 rows

| Output field | Candidate source | Transform / null behavior | Public status |
|---|---|---|---|
| `key` | `register.key` | Direct identity. | Public |
| `title` | `register.title` | Direct. | Public |
| `total` | `register.total` | Direct integer. | Public |
| `named` | `register.named` | Direct integer. | Public |
| `members` | `register_member.register_key`, `authority_slug`, `ordinal` | Group by register key; project authority slugs; deterministic order by ordinal, with tie handling still to be specified. | Public; relation join must be referentially validated |

The standalone `register_member` relation is also emitted separately. The duplicated member list must match it exactly after the approved ordering rule.

### 3.5 `notices.json` — 7 rows

| Output field | Candidate source | Transform / null behavior | Public status |
|---|---|---|---|
| `host` | `job_notices.host` | Direct. | Public |
| `kind` | `job_notices.kind` | Direct SQL projection in the recovered relation exporter; do not substitute `kind_family`. | Public; historical source mapping verified |
| `title` | `job_notices.title` | Direct. | Public |
| `memo` | `job_notices.memo` | Preserve null. | Public |
| `href` | `job_notices.href` | Direct. | Public URL |
| `start_date` | `job_notices.start_date` | Preserve date/null; no inferred date. | Public |
| `end_date` | `job_notices.end_date` | Preserve date/null; no inferred date. | Public |
| `public_state` | `job_notices.public_state` | Direct candidate; F16 state semantics/freshness remain separately governed. | Public with open semantic gate |

### 3.6 `relations.json` metadata

| Field | Candidate derivation | Status / rule |
|---|---|---|
| `meta.source` | Static contract label | Keep truthful; do not imply current live read unless actually captured. |
| `meta.exported_on` | Explicit capture/export date | Must be tied to the source bundle, not machine-local date. |
| `meta.note` | Static contract text | Must describe the actual output and limitations. |
| `meta.withheld_from_public` | Static owner ruling | Must include `departments` and `post_department`. |
| `meta.db_counts` | Counts from the same source snapshot | Must include source row counts; never copy stale counts as current. |
| `meta.public_counts` | Counts in emitted arrays | Departments and post_department remain zero. |
| `meta.internal_only_posts_excluded` | Explicitly defined filtering result | Current value 0; do not assume it remains 0 without a defined source/filter. |
| `meta.rule` | Static contract text | Preserve the current distinction between corpus listing and provenance. |

## 4. All relation arrays and source mapping

All 14 arrays must be present in the output, including empty arrays. Sorting must be deterministic and specified by stable keys before implementation. The current checked-in row counts below are regression observations only.

| Array | Current rows | Candidate source / derivation | Mapping and semantic status |
|---|---:|---|---|
| `authority_post` | 380 | `jobs.authority_post(authority_slug, post_slug)` | Direct edge projection; validate both endpoints. |
| `exam_post` | 145 | `jobs.exam_post(exam_slug, post_slug)` | Public projection contains endpoints only. Evidence file/line/text remain private provenance inputs unless separately approved. |
| `exam_authority` | 59 | `jobs.exam_authority(exam_slug, authority_slug, role)` | Direct compatibility projection. All current `conducting` values remain legacy/compatibility-only; no cycle role may be inferred. |
| `register_member` | 70 | `jobs.register_member(register_key, authority_slug, ordinal)` | Direct edge projection; validate endpoints and deterministic ordinal/key ordering. |
| `vacancy` | 7 | `jobs.vacancy` | Candidate direct projection of slug/title/authority_slug/posts/notice_ref/posted_on/deadline/kind/source_url/selection_method. Validate field allow-list and authority endpoint. |
| `notices` | 7 | `jobs.job_notices` | Historical exporter explicitly selects slug, kind, title, memo, href, start_date, end_date, deadline and public_state; notice_key is derived by the collision rule in §9. |
| `notice_vacancy` | 7 | `jobs.notice_vacancy(notice_slug, vacancy_slug)` plus notice lookup | Source table has no `notice_key`; the historical exporter derives notice_key from unique/colliding notice slugs, derives memo-based pairs, and requires exact equality with DB notice_vacancy pairs. |
| `vacancy_post` | 0 | `jobs.vacancy_post(vacancy_slug, post_slug)` | Required source table even when output is empty. The recovered exporter explicitly queries `jobs.vacancy_post(vacancy_slug, post_slug)`; the committed 2026-11-22 snapshot records zero source/public rows. This is historical snapshot evidence, not current live-state proof. `build.mjs` consumes this relation. |
| `departments` | 0 | `jobs.department` | **WITHHELD**. Always emit `[]`; private source may be used only for separately approved validation. |
| `post_department` | 0 | `jobs.post_department(post_slug, department_slug)` | **WITHHELD**. Always emit `[]`; do not expose through joins, post fields, pages, CSV, search or nested objects without separate approval. |
| `authority_contact` | 268 | `jobs.authority.slug` + `jobs.authority.contact_state` | Derived projection; no separate `authority_contact` table exists in the pinned schema. |
| `research_added_evidence` | 14 | `jobs.authority.slug` + `jobs.authority.evidence_url` | Derived projection; no separate table exists. Keep evidence URL distinct from authority homepage `source_url`. |
| `exam_cycles` | 0 | **No corresponding table** in the 19-table migration | Current build treats missing property as `[]`. No source table is established. Populate only from a separately versioned, evidence-backed supplemental input after semantic approval; otherwise emit explicit `[]`. |
| `exam_cycle_authority` | 0 | **No corresponding table** in the 19-table migration | Current build treats missing property as `[]`. Evidence-ledger files are review evidence, not an approved canonical row source. Populate only from a separately versioned, evidence-backed supplemental input with exact cycle/role/source scope; never convert the 59 legacy edges wholesale. |

### Empty versus absent

- The tracked build normalizes absent `exam_cycles` and `exam_cycle_authority` properties to empty arrays.
- For a canonical generated `relations.json`, emit both keys explicitly as arrays even when no approved supplemental rows exist. This keeps the public shape stable.
- An empty array means “zero rows are included in this committed projection”; it does **not** prove that the source concept has no real-world records or that the source inventory is complete.
- A missing property is tolerated by the current renderer, but must be rejected or normalized explicitly by the future generator with a recorded warning/status. Do not silently treat absence as evidence of completeness.

## 5. Deterministic transform and safety requirements

Before implementation, the contract must specify and test:
1. Exact source allow-list per table; no `SELECT *` and no accidental private-column export.
2. Stable sort keys: PK order for source capture; explicit output keys for every array; `ordinal` then stable authority key for register members; deterministic tie rejection or handling.
3. Duplicate identity/edge rejection, including duplicate composite keys and slug collisions.
4. FK/orphan validation for every relationship.
5. Canonical JSON/JSONL serialization, UTF-8, newline convention, null handling and byte-identical repeated generation.
6. Exact legacy string transforms for `roles`, `authority_slugs`, `stages`, `subjects`, `posts_covered`, contact fields and register members. These are currently inferred, not proven.
7. Strict allow-listed output fields and private-field denial tests.
8. `departments` and `post_department` arrays permanently empty unless separately approved; also resolve `posts.department_slug` before any regeneration.
9. Cycle arrays always explicit; no fabricated cycle/authority data.
10. Staged output only. Never run the current destructive `build.mjs` against the owner's normal worktree; it recursively removes `public/jobs`.
11. Full candidate validation before a single reviewed publication commit. Preserve previous commit as rollback target; rollback is a new reviewed revert, not reset/force-push.
12. The fixture generator must have no database, network, credentials, environment-specific path or wall-clock dependency.

## 6. Cross-artifact and consumer dependencies

The six JSON files are not the whole public output surface.

- `static-csv.mjs` derives five downloadable CSVs from the five corresponding JSON inputs using fixed header projections. Preserve its exact `STATIC_CSV_PROJECTIONS` and legacy cell/newline behavior; byte parity is a separate regression gate.
- `build.mjs` consumes all six JSON inputs plus `docs/NUMBERS.json`, `app/jobs/_data/x8-search-aliases.json`, CSS, and other tracked presentation inputs. It checks population counts, relation endpoints, notice-key uniqueness and memo-based vacancy-to-notice matching.
- `feeds.mjs` derives `vacancies.csv`, `rss.xml` and the application sitemap from relations, authorities and generated HTML. The vacancy-to-notice join is by normalized memo, or by title only when memo is absent; it must yield exactly one match.
- The Jobs renderer uses `vacancy_post` for exam-to-notice paths, `exam_cycles` / `exam_cycle_authority` for verified cycle-scoped roles, and keeps legacy `exam_authority` associations visibly compatibility-only.
- The build explicitly sets `DEPTS_PUBLISHED = false`; the existing public JSON `posts.department_slug` field is nevertheless populated on 215 rows and is an unresolved indirect-publication concern (§3.3).
- `docs/NUMBERS.json` is a separate 138-entry ledger. Its 90 DB-labelled entries (89 SQL statements over 14 tables plus one literal constant) have a minimum projection documented in `B2G-1_NUMBERS_MINIMUM_SOURCE_PROJECTION_2026-12-02.md`. That minimum metric projection must not be conflated with this artifact/relations contract.

## 7. Open questions / blockers (not resolved by this contract)

1. The tracked relation exporter contains most historical SQL, but q.py is external/untracked and vacancy_post is queried. Verify its SQL against the pinned schema and define a safe offline replacement without using the external credential path.
2. Resolve authority contact JSON paths and `contact_source` origin.
3. Resolve exam JSONB-to-text serialization and array-to-string rules, including ordering.
4. Verify that current committed notice_key/notice_vacancy rows conform to the historical collision and memo-join algorithm; retain fail-closed duplicate handling.
5. Resolve the explicit owner ruling for 215 populated `posts.department_slug` values while departments and post_department remain withheld.
6. Determine the authoritative supplemental input format and acceptance lifecycle for `exam_cycles` and `exam_cycle_authority`; current schema has no matching tables.
7. Define whether private department rows and watch_config rows are needed in a future capture bundle and exactly which columns are necessary; do not expand allow-lists by assumption.
8. Confirm whether `jobs_live_version` has a safe, documented role in a capture consistency protocol; it is not a substitute for transaction isolation.
9. Define exact deterministic sorting/deduplication for every relation and tie cases.
10. Keep the 14-table NUMBERS validator and its required-column checks unchanged pending separate reviewed updates.

## 8. Disposition and next implementation gate

**This is a source-reviewed design checkpoint, not a completed or accepted generation contract.** Relation lineage is historically verified for the SELECTs present in the tracked exporter; authority/exam/register JSON lineage and runtime/live-currentness remain partly inferred or unresolved. The generator must not be started until the unresolved mappings above are either evidenced or explicitly marked as preserved legacy behavior with an approved decision.

Next:
1. Inspect the exact historic export/query artifacts and evidence archive for recoverable source query definitions.
2. Complete relation-level key/ordering and notice-key mapping.
3. Resolve the department_slug withholding conflict and cycle supplemental-source policy.
4. Independently review this contract against every consumer and all 19 schema tables.
5. Only then implement a fixture-only generator and adversarial tests; no database capture or production action is part of that work.

B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 remains BLOCKED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED.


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

## Owner ruling — post.department_slug (2026-12-02)

**APPROVED:** Preserve the existing `posts.department_slug` field as direct post metadata in the public post projection. Keep the `departments` and `post_department` datasets/arrays withheld exactly as previously ruled. This is an explicit scope distinction: a nullable scalar field carried by each post row is permitted; publishing department records, labels/details, or the withheld 238-edge relationship dataset is not. Do not derive, enrich, validate against, or materialize department entities from this field. Preserve nulls where the source field is null; preserve non-null values exactly as supplied by the post source, subject to ordinary schema/type validation. Do not claim the value establishes a verified FK/relationship while the department catalogue and relation set remain withheld. Add regression assertions that the public post projection retains the field and that no department/post_department arrays or records are emitted. This approval does not authorize any live DB access or canonical data mutation; the current committed posts.json already contains the field. Owner approval recorded from explicit instruction in the 2026-12-02 conversation.


## Session 189 addendum — primary JSON source lineage (2026-12-02)

The tracked recovery tree contains three relevant historical source artifacts, but none closes the current DB-to-public JSON export lineage for authorities, exams or registers:

- `apexia_kit/tools/gen_authorities.py` (blob `6319ee01cbdcc5083c66a5f644957b1299aaa662`) generated the historic 214-row corpus authority snapshot from universe + curated seed files + name resolutions/overrides. Its output schema is materially different from the current 268-row, 14-field public authority projection. It is corpus lineage evidence, not the current public DB exporter. Its historical contact object does not prove the current `authority.contact` JSON path or `contact_source` transform.
- Recovered `apexia_synthesis/data/exams.json` is generated by historical `exams.py`, with 35 canonical exams and 56 source-row references. This proves research-corpus lineage, not the current DB exporter or exact JSONB/text/array serializer used by current seven-field `exams.json`.
- Recovered `registers_m1.json` and `M1A_REGISTERS.md` document the four historic corpus registers and membership. Session 80/84 establish artifact/CSV serializer evidence. The tracked M5 `build_register.py` writes `M5_FAMILY_ASSIGNMENTS.csv`, not public `registers.json`; it is not the missing exporter.

Updated lineage status:

| Artifact | Current evidence status |
|---|---|
| `posts.json` | Historical query recovered: tracked `regen_public_posts.py` explicitly selects five fields from `jobs.post`; external secret dependency; not executed; safe capture unproven. |
| `relations.json` | Historical SQL recovered for listed relation arrays, including `vacancy_post`; external untracked `q.py`, direct writes and machine-date metadata prevent safe capture approval. |
| `authorities.json` | Current 268-row DB-to-public mapping unresolved; 214-row historical corpus generator is not equivalent. |
| `exams.json` | Current DB-to-public mapping and JSONB/text/array serialization unresolved; historical 35-row research corpus is not equivalent. |
| `registers.json` | Current DB query/grouping and member ordinal serialization unresolved; historic M1 register sources are not equivalent. |
| `notices.json` | Historical field query and deterministic notice-key mapping recovered; safe capture/currentness still unproven. |

**Implementation hold:** do not implement a generator that guesses authority contact/roles, exam serialization or register grouping. First search for exact current exporters/commits; if absent, specify a new owner-reviewable deterministic contract with all unresolved transforms explicitly labelled and reviewed. No database access or capture approval is implied.

The Session 187 owner ruling and Session 188 regression implementation remain unchanged: preserve nullable `posts.department_slug` as direct post metadata; keep `departments` and `post_department` public collections empty. Session 188 exact-head runtime remains pending.

**Session 189 disposition:** full generation contract remains PARTIALLY MAPPED / NOT IMPLEMENTED / NOT CAPTURE-AUTHORISED. No generator, test, database, SQL, credential, canonical-data, deployment, Actions, billing, merge or PR-close action occurred. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## Session 190 addendum — current snapshot cross-check and historical exporter search (2026-12-02)

### History search result

Recursive tracked trees at M1b initial data commit `dab028c1a04bbfcf51ca3ceec5be45cc7654ebaa`, M1 refresh `58b86a08e1336d82459f6042c228810762dbb987`, and later authority/register snapshot `85e2a7ec6d81576126cbf5ec7519b3ec4a90a2d0` contain the public JSON/CSV files but no tracked primary JSON exporter or original `m1c_exports.py`. Current path history likewise shows no exporter for exams.json, authorities.json or registers.json. The tracked `app/jobs/_gen/build.mjs` consumes JSON as page-generation input; it is not a DB exporter. This is a bounded tracked-repository finding, not proof no copy exists outside Git.

### Snapshot cross-checks (not source lineage)

- **Registers:** all four public register member arrays (WB-DA 21, WB-MUN 7, WB-REC 11, WB-UNI 31) exactly equal their `relations.register_member` groups ordered by `ordinal ASC, authority_slug ASC` (70/70 edges). Candidate transform: group by `register_key`, select `authority_slug`, order by ordinal then authority slug. The original register exporter is absent; this remains SNAPSHOT-CONSISTENT, not VERIFIED. Future contract must add authority_slug tie-breaker; historical relation SQL only ordered by register_key and ordinal.
- **Exams:** all 35 public `authority_slugs` string values, parsed by comma and trimmed, match the authority-slug sets in 59 `exam_authority` relation rows grouped by exam. SNAPSHOT-CONSISTENT only; exact string serializer, role semantics and source order remain unknown. Pinned schema stores `authority_slugs text[]` and `stages/subjects/posts_covered jsonb`, while public output stores those four fields as strings; JSONB formatting and null/empty behavior remain UNKNOWN.
- **Authorities:** 268 public rows; 268 `authority_contact` relation entries with contact_state counts NOT-YET-READ 121, PUBLISHED 72, PAGE-READ-NONE-FOUND 25, NAMED-NO-URL 50. Public `phone/email/address/contact_source` are strings; `name_bn` is null throughout; host/source_url nullable. Pinned schema has `contact jsonb`, `roles text[]`, `contact_state text`, but no `contact_source` column. Exact JSONB extraction, contact_source derivation, role delimiter and null normalization remain UNKNOWN.

CSV is a narrower public download projection; it is not the structured JSON source. Do not infer the JSON transformation from CSV parity.

**Disposition:** register and exam cross-representation checks are snapshot-consistent only; authority contact and all primary JSON serialization remain partly/fully unknown. No inferred mapping promoted to VERIFIED. No generator or capture authorized. See Session 190 report.


## Session 191 addendum — field-by-field primary projection matrix (2026-12-02)

The Session 191 report provides a full field matrix with explicit status vocabulary: SCHEMA-COMPATIBLE, SNAPSHOT-CONSISTENT, HISTORIC QUERY, UNKNOWN, WITHHELD/EMPTY. Schema-compatible candidates are not promoted to verified lineage.

Key dispositions:
- **Authorities:** scalar fields are only SCHEMA-COMPATIBLE; `roles text[]` to comma-space string serialization is unproven. Public phone/email/address appear to come from `contact jsonb`, but exact paths/fallbacks are UNKNOWN. `contact_source` has no same-named column and remains UNKNOWN; do not derive it from `contact_state`. Current nonempty counts: phone 47, email 46, address 30, contact_source 97; `name_bn` null 268/268; host null 50; source_url null 42.
- **Exams:** `authority_slugs` sets are SNAPSHOT-CONSISTENT with all 35 exam groups in `exam_authority` (59 edges), but join delimiter/order and role semantics remain unknown. `stages`, `subjects`, `posts_covered` are JSONB in schema and strings in public JSON; exact JSONB-to-string rule is UNKNOWN. source_url null 35/35.
- **Posts:** all five output fields have HISTORIC QUERY evidence from `regen_public_posts.py`; Session 187 direct `department_slug` preservation policy remains controlling. Current department_slug: 215 non-null / 133 null; withheld department arrays remain empty.
- **Registers:** key/title/total/named are SCHEMA-COMPATIBLE. Members are SNAPSHOT-CONSISTENT: all 4 arrays / 70 edges align when grouped by register_key and ordered ordinal then authority_slug. Original JSON exporter absent; future stable transform must add authority_slug tie-breaker.

No guessed generator. One source snapshot must bind rows/counts/exported_on; null/empty/Unicode/JSONB rules and atomic write/rollback must be specified before implementation. See Session 191 report.


## Session 192 addendum — pinned 19-table Jobs coverage matrix (2026-12-02)

Session 192 report maps every pinned `jobs` table to a public artifact or explicit withheld/internal disposition:

- Public entity/edge projections: authority → authorities.json plus authority_contact/research_added_evidence; authority_post; exam → exams.json; exam_authority; exam_post; job_notices → relations.notices; notice_vacancy; post → posts.json; post_department withheld; register → registers.json; register_member → relation plus grouped members; vacancy → relation plus derived feeds; vacancy_post.
- Explicitly withheld: department and post_department.
- Internal/not public: job_sources, jobs_audit, jobs_live_version, vacancy_supersedes, watch_config.
- Derived arrays, not tables: authority_contact and research_added_evidence are projections from jobs.authority; exam_cycles and exam_cycle_authority remain explicit empty because no corresponding table exists in the pinned schema and no supplemental source is evidenced; notice_key is derived to disambiguate collisions; registers.members is grouped from register_member but only snapshot-consistent.

This closes the inventory of all 19 schema tables, not the export lineage or acceptance gates. Internal/not-public does not mean source table empty. No scope expansion to internal tables is approved. Primary JSON field mappings for authorities/exams/registers remain unresolved; relation SQL remains historical evidence only and no capture is authorized. See Session 192 report.


## Session 193 addendum — pinned schema public views and consumer contract (2026-12-02)

The pinned schema-only migration defines explicit Jobs public views; these materially strengthen source-column lineage but do not prove live schema identity or that committed JSON was captured from the views:

- `jobs.authority_public`: slug, name, name_bn, host, category, roles, public_label, status, origin, contact, notes, source_url; filter `status <> 'retired' OR host IS NOT NULL`. The view exposes one JSONB `contact`, not split public phone/email/address/contact_source fields. Row filter parity and contact expansion remain open.
- `jobs.exam_public`: slug, name, name_bn, authority_slugs, stages, subjects, posts_covered, source_url. JSONB fields still require a documented serializer; output omits name_bn and renders stages/subjects/posts_covered as strings.
- `jobs.post_public`: slug, name, name_bn, group_code, department_slug, source_url. Confirms direct department_slug metadata source; output omits name_bn; Session 187 ruling remains controlling.
- `jobs.register_public`: key/title/total/named and members from array_agg(authority_slug ORDER BY ordinal), filter non-null, COALESCE empty text array. This is explicit aggregation evidence, but has no secondary tie-breaker for duplicate ordinals.
- `jobs.notice_public` and `jobs.vacancy_public` expose public-safe candidate fields; `source_public` and `watch_public` remain internal operational configuration and are not approved for publication.

Tracked consumer `app/jobs/_gen/build.mjs` confirms roles are consumed as comma-delimited strings; authority contact renderer consumes phone/email/address/contact_source plus contact_state from relations; legacy exam_authority remains compatibility-only; cycle-scoped verified roles require explicit cycle arrays; vacancy_post must remain empty for current post-page wording; departments remain withheld. Consumer expectations are not proof of original DB serializer.

Evidence status updated: authority scalar/exam/post source columns and register aggregation are VIEW-DEFINED in pinned schema; authority contact expansion, roles join exactness, exam JSONB serializer and authority row-filter parity remain UNKNOWN. No guessed generator. See Session 193 report.


## Session 194 addendum — capture security boundary (2026-12-02)

Historical validation-only security SQL `20261128184501_b2f_staging_security_remediation_20261128.sql` revokes anon/authenticated access to jobs tables, applies security_invoker to legacy views, creates reduced `*_public_v2` views, and omits authority contact JSONB/notes from client column grants. The validation v2 authority view therefore cannot alone reproduce public phone/email/address/contact_source fields.

The B2F recovery README records historical production findings: eight legacy Jobs public views were SECURITY DEFINER and SELECT-granted to anon/authenticated; several include internal fields. This is a dated archive finding, not a current live assertion, but it prohibits assuming the legacy views are an approved secure capture interface. Do not capture through anon/authenticated; do not use service_role as default exporter identity. A future capture requires separate owner approval, live ACL/RLS/view review, a least-privilege SELECT-only principal, consistent snapshot, deterministic serializers, provenance, private staging, atomic publish/rollback and independent review. Contact JSONB must remain inside the controlled boundary unless exact approved fields are proven. No live access or capture was performed. See Session 194 report.
