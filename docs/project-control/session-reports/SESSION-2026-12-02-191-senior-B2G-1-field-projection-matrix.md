# Senior Session 191 — field-by-field primary projection matrix

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Scope:** read-only contract design from pinned schema, current committed JSON, relation snapshots and consumers.

## 1. Status vocabulary

- **SCHEMA-COMPATIBLE:** source column/type plausibly corresponds by name/type; no exact exporter evidence.
- **SNAPSHOT-CONSISTENT:** independent committed artifacts agree on values/ordering; no proof of original extraction.
- **HISTORIC QUERY:** a tracked historical script contains a query for this projection; not current capture authorization.
- **UNKNOWN:** exact mapping/serialization not evidenced.
- **WITHHELD / EMPTY:** explicit current public policy, not a missing field to infer.

No status grants permission to access DB or regenerate canonical artifacts.

## 2. Primary JSON candidate mapping matrix

### authorities.json (268 rows, 14 output fields)

| Output field | Candidate source | Evidence/status | Open detail |
|---|---|---|---|
| slug | jobs.authority.slug | SCHEMA-COMPATIBLE | Exact exporter not found |
| name | jobs.authority.name | SCHEMA-COMPATIBLE | Exact exporter not found |
| name_bn | jobs.authority.name_bn | SCHEMA-COMPATIBLE | Output null in 268/268; serializer not proven |
| host | jobs.authority.host | SCHEMA-COMPATIBLE | 50 nulls; normalization unknown |
| category | jobs.authority.category | SCHEMA-COMPATIBLE | Exact exporter not found |
| roles | jobs.authority.roles text[] | SCHEMA-COMPATIBLE | Public comma-space string; exact join/order not proven |
| public_label | jobs.authority.public_label | SCHEMA-COMPATIBLE | Exact exporter not found |
| status | jobs.authority.status | SCHEMA-COMPATIBLE | Exact exporter not found |
| origin | jobs.authority.origin | SCHEMA-COMPATIBLE | Exact exporter not found |
| source_url | jobs.authority.source_url | SCHEMA-COMPATIBLE | 42 nulls; null vs empty conversion unknown |
| phone | jobs.authority.contact JSONB | UNKNOWN | JSON key/path and fallback not proven |
| email | jobs.authority.contact JSONB | UNKNOWN | JSON key/path and fallback not proven |
| address | jobs.authority.contact JSONB | UNKNOWN | JSON key/path and fallback not proven |
| contact_source | No same-named jobs.authority column | UNKNOWN | Derived/renamed contact property; do not infer from contact_state |

Snapshot facts: phone nonempty 47, email 46, address 30, contact_source 97. Relation authority_contact carries only slug/contact_state (268 rows; state counts 121 NOT-YET-READ, 72 PUBLISHED, 25 PAGE-READ-NONE-FOUND, 50 NAMED-NO-URL). It cannot alone prove contact field provenance.

### exams.json (35 rows, 7 output fields)

| Output field | Candidate source | Evidence/status | Open detail |
|---|---|---|---|
| slug | jobs.exam.slug | SCHEMA-COMPATIBLE | Exact exporter not found |
| name | jobs.exam.name | SCHEMA-COMPATIBLE | Exact exporter not found |
| authority_slugs | jobs.exam.authority_slugs text[] | SNAPSHOT-CONSISTENT | All 35 parsed output sets match exam_authority endpoint sets; join delimiter/order and edge-role policy unknown |
| stages | jobs.exam.stages JSONB | UNKNOWN | JSONB-to-string rule, formatting, order, empty/null handling unknown |
| subjects | jobs.exam.subjects JSONB | UNKNOWN | JSONB-to-string rule, formatting, order, empty/null handling unknown |
| posts_covered | jobs.exam.posts_covered JSONB | UNKNOWN | JSONB-to-string rule, formatting, order, empty/null handling unknown |
| source_url | jobs.exam.source_url | SCHEMA-COMPATIBLE | Null in 35/35; serializer not proven |

All 35 output authority sets match the 59 relation exam_authority edges by exam group as sets. This does not prove exact string serialization or imply every edge role is semantically interchangeable.

### posts.json (348 rows)

| Output field | Candidate source | Evidence/status | Open detail |
|---|---|---|---|
| slug | jobs.post.slug | HISTORIC QUERY | Tracked regen_public_posts.py exact select |
| name | jobs.post.name | HISTORIC QUERY | Same |
| group_code | jobs.post.group_code | HISTORIC QUERY | Same |
| department_slug | jobs.post.department_slug | HISTORIC QUERY | Same; Session 187 owner ruling: preserve direct metadata |
| source_url | jobs.post.source_url | HISTORIC QUERY | Same |

Tracked historical query selects these five fields ordered by name ASC. The script depends on external secret/helper environment and has direct write mode; do not execute. Current output carries department_slug for all 348 posts: 215 non-null, 133 null. Session 187 policy keeps departments/post_department collections withheld.

### registers.json (4 rows)

| Output field | Candidate source | Evidence/status | Open detail |
|---|---|---|---|
| key | jobs.register.key | SCHEMA-COMPATIBLE | Exact JSON exporter absent |
| title | jobs.register.title | SCHEMA-COMPATIBLE | Exact JSON exporter absent |
| total | jobs.register.total | SCHEMA-COMPATIBLE | Exact JSON exporter absent |
| named | jobs.register.named | SCHEMA-COMPATIBLE | Exact JSON exporter absent |
| members | jobs.register_member grouped by register_key | SNAPSHOT-CONSISTENT | 4/4 arrays and 70/70 edges match ordinal then authority_slug; exact historical grouping script absent |

Candidate members transform: group by register_key; select authority_slug; order ordinal ASC, authority_slug ASC. Add authority_slug stable tie-breaker to any future generator. Do not overwrite current arrays.

## 3. Other relations and metadata

- Tracked historical relation exporter supplies SQL for relation/classification arrays, including vacancy_post. It depends on external untracked q.py, direct output writes and machine-local date. It is historical query evidence, not a safe capture pipeline.
- departments and post_department: WITHHELD / EMPTY by owner ruling and current public policy; do not repopulate.
- exam_cycles and exam_cycle_authority: explicit empty arrays; no tables in pinned 19-table jobs schema and no historical query found. Keep empty unless separately governed supplemental source is evidenced.
- Current relation counts: authority_post 380, exam_post 145, exam_authority 59, register_member 70, vacancy 7, notices 7, notice_vacancy 7, vacancy_post 0, authority_contact 268, research_added_evidence 14; withheld departments/post_department empty; exam cycle arrays empty.
- Historical notice key generation is documented in Session 186 and contract; committed notice_vacancy pairs were reconciled to memo/title matching. Stable sort tie-breakers and source-snapshot binding remain required.

## 4. Deterministic contract requirements before implementation

1. Every output field must have an exact source column/path or explicit derived rule.
2. Every transform must specify null, missing, empty string, empty array/object and Unicode behavior.
3. Every array must have explicit stable ordering with unique tie-breakers.
4. JSONB formatting must specify whether values are preserved as JSON strings, flattened text, joined scalar arrays or legacy corpus prose; do not assume one rule across fields.
5. One repeatable-read source snapshot must supply rows, counts and exported_on metadata.
6. Capture must be read-only, least-privilege, fail closed on count/parity errors, write to temporary files, validate, then atomically replace outputs with rollback.
7. Provenance/evidence fields remain private unless explicitly in approved public projection.
8. Fixtures must test empty/null/Unicode/multiline/duplicate ordinal/collision cases and exact output bytes.
9. Any unresolved field remains a blocker; no silent defaults or guessed mappings.

## 5. Session disposition

This is a proposed field-level review matrix, not owner approval of unknown transforms. No generator, runtime test, DB query, credential, capture, canonical data write, deployment, Actions, Cloudflare, billing or merge operation occurred.

B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. PR #15 remains OPEN / DRAFT / UNMERGED.
