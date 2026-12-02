# B2G-1 Private Offline Source Snapshot Contract — Proposal

**Status:** DESIGN PROPOSAL ONLY / NOT OWNER-APPROVED / NOT EXECUTABLE  
**Date:** 2026-12-02  
**Scope:** Private, read-only input bundle for deterministic generation of the existing public Jobs snapshot and NUMBERS ledger.  
**No authority granted:** This document does not authorise database access, credentials, SQL execution, canonical data changes, publication, schema changes or production actions.

## 1. Why this contract is needed

Session 171 established that the tracked relations exporter depends on an unavailable external `q.py`, while the NUMBERS generator is absent. Session 172 mapped 90 DB-labelled metrics to 14 Jobs tables and found missing/partial public representations. A generator that reads only the current public JSON cannot reproduce the database-backed metrics or the omitted relation fields.

The objective is to define a reproducible boundary without making the public Cloudflare build database-dependent. A future owner-controlled, read-only capture creates a private input bundle once; deterministic offline transforms consume that bundle and produce the existing public artifacts.

## 2. Schema reference and limitation

The table/column inventory below is derived from tracked file:

- `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql`
- Git blob SHA-1: `b5cf29aae63cc21d15372d62198e318718a2d7b0`
- Header describes it as a schema-only reconstruction from live production catalogs captured 2026-11-28, with no rows, auth users, secrets, storage objects or provider data copied.
- It explicitly is not a reconstructed historical migration chain.

This is a structural reference only. It is **not proof** that the current live database schema still matches it. Before any future capture, a read-only schema fingerprint must be compared against this reference (or a newly owner-approved schema reference). A mismatch stops capture; no automatic migration or repair is permitted.

## 3. Required table inventory

The 14 tables referenced by the 90 DB-labelled NUMBERS queries are listed below. The full columns are included as a conservative source inventory for designing an allow-list; this is not an instruction to export every field. The eventual capture query must select only fields required by the approved transforms and validations.

### `jobs.authority`

**Primary key in schema reference:** id

- `id` — bigint DEFAULT nextval('jobs.authority_id_seq'::regclass) NOT NULL
- `slug` — text NOT NULL
- `corpus_id` — text NOT NULL
- `name` — text NOT NULL
- `name_bn` — text
- `host` — text
- `category` — text NOT NULL
- `roles` — text[] NOT NULL
- `public_label` — text DEFAULT 'Official'::text NOT NULL
- `status` — text DEFAULT 'active'::text NOT NULL
- `origin` — text NOT NULL
- `confidence` — text
- `contact` — jsonb DEFAULT '{}'::jsonb NOT NULL
- `notes` — text
- `source_file` — text[] DEFAULT '{}'::text[] NOT NULL
- `source_url` — text
- `snapshot_at` — timestamp with time zone DEFAULT now() NOT NULL
- `contact_state` — text
- `url_found_by` — text
- `evidence_url` — text
- `read_url` — text

### `jobs.authority_post`

**Primary key in schema reference:** authority_slug + post_slug

- `authority_slug` — text NOT NULL
- `post_slug` — text NOT NULL

### `jobs.department`

**Primary key in schema reference:** id

- `id` — bigint DEFAULT nextval('jobs.department_id_seq'::regclass) NOT NULL
- `slug` — text NOT NULL
- `corpus_id` — text NOT NULL
- `name` — text NOT NULL
- `name_bn` — text
- `parent_slug` — text
- `origin` — text DEFAULT 'corpus'::text NOT NULL
- `source_file` — text[] DEFAULT '{}'::text[] NOT NULL
- `source_url` — text
- `snapshot_at` — timestamp with time zone DEFAULT now() NOT NULL

### `jobs.exam`

**Primary key in schema reference:** id

- `id` — bigint DEFAULT nextval('jobs.exam_id_seq'::regclass) NOT NULL
- `slug` — text NOT NULL
- `corpus_id` — text NOT NULL
- `name` — text NOT NULL
- `name_bn` — text
- `authority_slugs` — text[] DEFAULT '{}'::text[] NOT NULL
- `stages` — jsonb DEFAULT '[]'::jsonb NOT NULL
- `subjects` — jsonb DEFAULT '[]'::jsonb NOT NULL
- `posts_covered` — jsonb DEFAULT '[]'::jsonb NOT NULL
- `origin` — text DEFAULT 'corpus'::text NOT NULL
- `source_file` — text[] DEFAULT '{}'::text[] NOT NULL
- `source_url` — text
- `snapshot_at` — timestamp with time zone DEFAULT now() NOT NULL
- `variants` — jsonb

### `jobs.exam_authority`

**Primary key in schema reference:** exam_slug + authority_slug + role

- `exam_slug` — text NOT NULL
- `authority_slug` — text NOT NULL
- `role` — text DEFAULT 'conducting'::text NOT NULL

### `jobs.exam_post`

**Primary key in schema reference:** exam_slug + post_slug

- `exam_slug` — text NOT NULL
- `post_slug` — text NOT NULL
- `evidence_file` — text
- `evidence_line` — integer
- `evidence_text` — text

### `jobs.job_notices`

**Primary key in schema reference:** id

- `id` — bigint DEFAULT nextval('jobs.job_notices_id_seq'::regclass) NOT NULL
- `host` — text NOT NULL
- `item_key` — text NOT NULL
- `kind` — text DEFAULT 'notice'::text NOT NULL
- `title` — text NOT NULL
- `memo` — text
- `href` — text
- `start_date` — date
- `end_date` — date
- `state` — text DEFAULT 'published'::text NOT NULL
- `stage` — integer DEFAULT 1 NOT NULL
- `payload` — jsonb DEFAULT '{}'::jsonb NOT NULL
- `signature` — text
- `first_seen` — timestamp with time zone DEFAULT now() NOT NULL
- `last_seen` — timestamp with time zone DEFAULT now() NOT NULL
- `kind_family` — text
- `deadline` — date
- `validity_end` — date
- `parent_key` — text
- `date_flags` — text[] DEFAULT '{}'::text[] NOT NULL
- `public_state` — text DEFAULT 'notice'::text NOT NULL
- `corpus_id` — text
- `slug` — text
- `origin` — text DEFAULT 'corpus'::text NOT NULL
- `source_file` — text[] DEFAULT '{}'::text[] NOT NULL
- `source_url` — text
- `snapshot_at` — timestamp with time zone DEFAULT now() NOT NULL
- `authority_slug` — text
- `parent_state` — text

### `jobs.notice_vacancy`

**Primary key in schema reference:** notice_slug + vacancy_slug

- `notice_slug` — text NOT NULL
- `vacancy_slug` — text NOT NULL

### `jobs.post`

**Primary key in schema reference:** id

- `id` — bigint DEFAULT nextval('jobs.post_id_seq'::regclass) NOT NULL
- `slug` — text NOT NULL
- `corpus_id` — text NOT NULL
- `name` — text NOT NULL
- `name_bn` — text
- `group_code` — text
- `department_slug` — text
- `origin` — text DEFAULT 'corpus'::text NOT NULL
- `source_file` — text[] DEFAULT '{}'::text[] NOT NULL
- `source_url` — text
- `snapshot_at` — timestamp with time zone DEFAULT now() NOT NULL
- `qualification` — text
- `selection` — text
- `exam_hint` — text
- `authority_label` — text
- `group_source` — text
- `exam_link_state` — text

### `jobs.post_department`

**Primary key in schema reference:** post_slug + department_slug

- `post_slug` — text NOT NULL
- `department_slug` — text NOT NULL

### `jobs.register`

**Primary key in schema reference:** key

- `key` — text NOT NULL
- `title` — text NOT NULL
- `total` — integer DEFAULT 0 NOT NULL
- `named` — integer DEFAULT 0 NOT NULL
- `source` — text DEFAULT 'corpus'::text NOT NULL

### `jobs.register_member`

**Primary key in schema reference:** register_key + authority_slug

- `register_key` — text NOT NULL
- `authority_slug` — text NOT NULL
- `ordinal` — integer DEFAULT 0 NOT NULL

### `jobs.vacancy`

**Primary key in schema reference:** id

- `id` — bigint DEFAULT nextval('jobs.vacancy_id_seq'::regclass) NOT NULL
- `slug` — text NOT NULL
- `corpus_id` — text NOT NULL
- `title` — text NOT NULL
- `authority_slug` — text NOT NULL
- `posts` — text[] DEFAULT '{}'::text[] NOT NULL
- `notice_ref` — text
- `posted_on` — date
- `deadline` — date
- `selection_method` — text
- `origin` — text DEFAULT 'corpus'::text NOT NULL
- `source_file` — text[] DEFAULT '{}'::text[] NOT NULL
- `source_url` — text
- `snapshot_at` — timestamp with time zone DEFAULT now() NOT NULL
- `kind` — text DEFAULT 'application-window'::text NOT NULL

### `jobs.watch_config`

**Primary key in schema reference:** authority_slug

- `authority_slug` — text NOT NULL
- `host` — text
- `cadence` — text DEFAULT 'WARM'::text NOT NULL
- `listing_url` — text
- `parser_family` — text DEFAULT 'unassigned'::text NOT NULL
- `methods` — jsonb DEFAULT '[]'::jsonb NOT NULL
- `tls_profile` — text
- `deep_links` — text[] DEFAULT '{}'::text[] NOT NULL
- `district_path` — text
- `requests_per_day` — integer DEFAULT 4 NOT NULL
- `enabled` — boolean DEFAULT true NOT NULL
- `verified_by` — text DEFAULT 'agent'::text NOT NULL
- `verified_at` — timestamp with time zone DEFAULT now() NOT NULL
- `route_note` — text

## 4. Bundle layout proposal

A private local bundle (never committed to the public repository) should use a versioned structure such as:

```text
b2g1-source-snapshot/
  manifest.json
  tables/
    jobs.authority.jsonl
    jobs.authority_post.jsonl
    jobs.department.jsonl
    jobs.exam.jsonl
    jobs.exam_authority.jsonl
    jobs.exam_post.jsonl
    jobs.job_notices.jsonl
    jobs.notice_vacancy.jsonl
    jobs.post.jsonl
    jobs.post_department.jsonl
    jobs.register.jsonl
    jobs.register_member.jsonl
    jobs.vacancy.jsonl
    jobs.watch_config.jsonl
```

The bundle must remain local/private and outside Git. In particular, department and post_department rows may be present as private transformation inputs while remaining withheld from public `relations.json` under the existing owner ruling. Never copy credentials, connection strings, access tokens, auth-user rows, provider objects or unrelated schemas into this bundle.

## 5. Manifest contract

The manifest should contain, at minimum:

- `contract_id`, `contract_version`, and an explicit `status`.
- `source_schema_reference`: repository path, commit/blob identity, and a separately measured live schema fingerprint.
- `source_repository_commit` and exporter version/commit.
- `capture_started_at` and `capture_transaction_timestamp` in UTC, supplied by the same database transaction.
- `transaction_isolation: "REPEATABLE READ"`, `read_only: true`, and a clear statement that every table query ran on one connection and one transaction snapshot.
- Non-secret database/project identifier; never include URL credentials or keys.
- For each table: exact allow-listed column list, stable primary-key ordering, row count, byte length and SHA-256 of the canonical JSONL bytes.
- A snapshot ID derived from immutable capture metadata and table content hashes; no wall-clock calls inside deterministic transformations.

The capture process must fail closed if it cannot prove one transaction/connection, if a table is missing, if the schema fingerprint differs, if a primary-key duplicate appears, or if any table hash/row count is inconsistent.

## 6. Capture and transformation rules

1. A future capture tool must use one explicit PostgreSQL read-only repeatable-read transaction and one connection for every source query. It must not use an opaque helper whose connection or transaction lifecycle cannot be inspected.
2. Query results must be ordered by the declared primary key. JSON serialization must be canonical (UTF-8, stable key ordering, fixed newline convention, no non-finite numbers).
3. Capture time comes from the transaction metadata and is passed as an explicit input. Transforms must not call `today()`, `now()` or environment-dependent paths.
4. All public transformations must be pure functions over the captured bundle plus pinned repository source files. No transform may query a database or fetch live websites.
5. Recompute the 90 DB-backed NUMBERS metrics from captured rows or explicitly mark a metric non-reproducible/legacy if its original definition cannot be supported. The constant query `authorities.duplicate_removed = select 1::int as v` must be reclassified as a documented historical/manual constant in a reviewed ledger change, not treated as a database count.
6. Historical metrics and missing external file inputs must not be silently fabricated. Each must be either backed by a committed, versioned input or explicitly retained as historical with its limitation.
7. Public outputs must retain current v1 paths, fields and compatibility behavior unless a separately approved data-contract change authorises otherwise.

## 7. Public/private boundary

- The raw input bundle is private and must not be committed or deployed.
- The public snapshot generator may emit only the currently approved public fields.
- Department and post_department rows remain withheld from public JSON. Their private presence may support count/relationship validation only; publication requires separate owner approval and row-level review.
- Authority contact and evidence fields must follow existing public-safe projections.
- Build-time Cloudflare jobs continue to run offline against committed outputs and manifests. No database credentials or network database access are allowed in the public build.
- The current 10-artifact Git-blob manifest remains a byte-integrity check. A future source bundle manifest is a separate artifact with separate semantics; do not conflate their hashes or claims.

## 8. Staging, atomic publication and rollback

Because public outputs span multiple repository paths, do not overwrite live tracked files one by one. Generate the entire candidate set under a fresh staging directory, then run all validators against that staged tree: schema/shape, uniqueness, FK/orphan, relation counts, NUMBERS identities, CSV projection parity, provenance, freshness and existing app/build gates.

Only after all gates pass should the candidate files be copied into a clean isolated worktree and committed together in **one Git commit** containing the complete snapshot, NUMBERS, source snapshot manifest (public-safe metadata only) and generator version. The Git ref update is the publication boundary; it makes the full artifact tree visible as one commit. Preserve the previous commit as the rollback target. A rollback is a new reviewed revert commit, never a destructive reset of shared history.

The generator must never run against the owner's ordinary working tree and must never delete/recreate arbitrary public directories. The current `build.mjs` destructive output boundary remains a separate concern and must stay isolated.

## 9. Required validation before implementation can be authorised

- Owner-approved read-only capture route and exact database/project scope.
- Verified live schema fingerprint against an approved reference.
- Explicit table/column allow-list and proof no unrelated/private data is exported.
- One-connection, one-transaction repeatable-read evidence.
- Offline deterministic generator tests from a supplied fixture bundle; byte-identical repeated outputs.
- Failure-injection tests for missing tables/columns, duplicate keys, bad references, hash mismatch and interrupted staging.
- Public withholding tests for departments and post_department.
- Full exact-candidate data-foundation, freshness, CSV, Jobs build, NUMBERS and Cloudflare preview validation.
- Independent reviewer and owner acceptance before any seal/merge.

## 10. Current decision

This proposal is **not approved or executable**. No database access is requested in this step. The next implementation decision must wait for owner approval of the source-capture boundary and a read-only snapshot route. The zero-budget constraint is preserved: use existing repository tooling and a local/offline bundle only; do not add paid infrastructure or require a payment method.


## Session 181 implementation addendum

The fixture-validator implementation now uses `scripts/b2g1-source-schema-contract.mjs`, a versioned descriptor for the 14 NUMBERS source tables. It includes column SQL definitions and primary keys derived from the pinned schema-only migration blob, with a canonical SHA-256 computed independently of manifest values. The validator requires both manifest fingerprint fields to match this pinned descriptor and checks descriptor identity/version. The descriptor scope explicitly excludes foreign keys, indexes, policies, triggers, functions and other database objects; it is not a complete schema fingerprint and does not prove live schema equality. Static parity against validator allow-lists is 14/14. New forged-equal-fingerprint and descriptor-parity tests are committed; runtime validation remains pending. The capture proposal remains NOT OWNER-APPROVED / NOT EXECUTABLE.


## Session 183 addendum — minimum NUMBERS source projection

The 90-entry DB-labelled NUMBERS inventory was converted into a table-level minimum metric projection. The validator now exports `NUMBERS_REQUIRED_COLUMNS` and rejects any bundle omitting a field needed by the inventoried SQL, even if JSONL hashes, row counts and snapshot ID are recomputed consistently. The synthetic fixture factory now supplies invented values for those required fields. A negative test removes `jobs.authority.confidence`, recomputes all dependent metadata and requires rejection; a parity assertion checks all 14 table keys and that every required field belongs to the table allow-list.

The mapping is documented in `docs/b2g/B2G-1_NUMBERS_MINIMUM_SOURCE_PROJECTION_2026-12-02.md`. It requires additional metric columns on authority, exam, exam_post, post, vacancy and watch_config; the other eight tables need only their declared PK columns for the currently inventoried row-count/key-existence metrics. This is strictly a NUMBERS-metric floor, not a complete relations/public-artifact generation projection. Runtime validation is pending. This does not authorise capture or database access; proposal remains NOT OWNER-APPROVED / NOT EXECUTABLE.
