# Senior Session 190 — current projection cross-check and exporter-history search

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Starting head:** `39f24f37dedcf6d5e0f6f2dad77e8d9ddad2d69f`  
**Scope:** read-only tracked-tree/history inspection and committed-snapshot structural comparisons only.

## 1. Search of tracked exporter history

Inspected recursive tracked trees at M1b initial public-data commit `dab028c1a04bbfcf51ca3ceec5be45cc7654ebaa`, M1 refresh `58b86a08e1336d82459f6042c228810762dbb987`, and later authority/register snapshot commit `85e2a7ec6d81576126cbf5ec7519b3ec4a90a2d0`.

The relevant trees contain public JSON/CSV artifacts but no tracked primary JSON exporter or original `m1c_exports.py`. Current path history confirms:
- `exams.json` first appears in M1b and has no later path-history exporter implementation.
- `authorities.json` path history includes M1/M1b/W2 data updates, but no exporter script path.
- `registers.json` appears in M1b/M2a/W2b snapshots; no primary JSON exporter appears in corresponding tracked trees.
- `app/jobs/_gen/build.mjs` consumes JSON as page-generation input; it is not a source DB exporter.

**Disposition:** tracked repository and relevant historical commit trees inspected so far contain no exact current DB-to-public JSON exporter for authorities, exams or registers. This is a bounded finding, not proof that no copy exists outside the tracked repository.

## 2. Current snapshot structural cross-checks

These compare committed JSON artifacts only. They do not establish original DB queries or capture process.

### Registers

- Public `registers.json`: 4 rows.
- `relations.json.register_member`: 70 rows.
- For WB-DA, WB-MUN, WB-REC and WB-UNI, relation rows ordered by `ordinal` then `authority_slug` produce a member slug array exactly equal, in order, to `registers.json.members`.
- Counts are 21, 7, 11 and 31 respectively; all four arrays match exactly.

Candidate deterministic transform: group by `register_key`, select `authority_slug`, order by ordinal ASC then authority_slug ASC. This is SNAPSHOT-CONSISTENT, not VERIFIED; original register JSON exporter/query is absent. Historical relation SQL orders only by register_key and ordinal, without a stable tie-breaker. Future generator contract should include authority_slug as final tie-breaker and fixture a duplicate-ordinal case.

### Exams

- Public `exams.json`: 35 rows.
- `relations.json.exam_authority`: 59 rows.
- For all 35 exam slugs, parsing public `authority_slugs` as comma-separated values, trimming, and comparing as a set to relation authority slugs gives exact equality (35/35).

This is snapshot consistency only, not proof of source query, string delimiter/whitespace policy or role-filter semantics. The 59 relation edges include role values; do not infer that every role is represented identically in the flattened public field.

Pinned schema stores `exam.authority_slugs` as text[] and `stages`, `subjects`, `posts_covered` as JSONB. Public output stores these four fields as strings. Exact JSONB rendering, text formatting, null/empty treatment and source order remain unproven.

### Authorities

- Public `authorities.json`: 268 rows / 14 fields.
- `relations.json.authority_contact`: 268 entries with `slug` and `contact_state`; state distribution: NOT-YET-READ 121, PUBLISHED 72, PAGE-READ-NONE-FOUND 25, NAMED-NO-URL 50.
- Public `phone`, `email`, `address`, `contact_source` are strings (empty when no value); `name_bn` is null in all current rows; `host` and `source_url` can be null.
- Pinned `jobs.authority` schema has `roles text[]`, `contact jsonb NOT NULL DEFAULT {}`, `contact_state text`, and no `contact_source` column.

No exact evidence establishes mapping from JSONB `contact` to phone/email/address, how `contact_source` is derived, whether `roles` is joined with comma-space, or how nulls are normalized to empty strings. One-to-one slug coverage in authority_contact is not a substitute.

## 3. Consumer/projection distinction

`app/jobs/_gen/build.mjs` reads entity JSON and relations JSON as structured input to build pages and integrity checks. CSVs are separate narrower download projections. CSV parity cannot establish the missing JSON source mapping.

## 4. Contract decision

The projection contract distinguishes:
- Observed source schema: pinned table/column types.
- Observed committed output: exact JSON keys/types/current snapshot values.
- Cross-artifact consistency: 4/4 register member arrays and 35/35 exam authority sets match relation projections.
- Unproven transformation: original SQL, extraction, serializer, null/empty rules, ordering and capture metadata for primary JSON outputs.

No inferred mapping is promoted to a verified export rule. No generator implementation is authorized on these comparisons alone.

## 5. Safety and disposition

No DB, SQL execution, credential, network capture, canonical data, CSV, JSON, page, deployment, Cloudflare, Actions, billing or merge operation occurred. No runtime tests were run. No external/untracked helper was accessed.

PR #15 remains OPEN / DRAFT / UNMERGED. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.

## 6. Next action

Finish a field-by-field candidate projection matrix from pinned schema + output + consumers, tagging each transform VERIFIED / SNAPSHOT-CONSISTENT / INFERRED / UNKNOWN. Present unresolved fields and proposed deterministic defaults in an owner-reviewable contract. Keep capture authorization separate. Then request owner-run exact-head Termux validation of Session 188's validator as a separate execution gate.
