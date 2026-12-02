# Senior Session 192 — 19-table Jobs schema to public artifact coverage matrix

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Scope:** read-only mapping of the pinned schema-only migration's 19 `jobs` tables to current public artifacts and known exclusions.

## 1. Coverage matrix

| # | Schema table | Public artifact / projection | Disposition |
|---:|---|---|---|
| 1 | `jobs.authority` | `authorities.json`; `relations.authority_contact`; `relations.research_added_evidence` | Primary JSON field lineage partly UNKNOWN; relation SELECTs are HISTORIC QUERY |
| 2 | `jobs.authority_post` | `relations.authority_post` | HISTORIC QUERY; public-safe two-column edge |
| 3 | `jobs.department` | `relations.departments` | Explicitly WITHHELD / EMPTY by owner policy; DB count retained only in metadata |
| 4 | `jobs.exam` | `exams.json` | Primary JSON lineage/JSONB serialization UNKNOWN; 35 current records |
| 5 | `jobs.exam_authority` | `relations.exam_authority` | HISTORIC QUERY; 59 legacy compatibility edges, not verified cycle-specific authority proof |
| 6 | `jobs.exam_post` | `relations.exam_post` | HISTORIC QUERY; public-safe endpoint edge, evidence columns excluded |
| 7 | `jobs.job_notices` | `relations.notices` | HISTORIC QUERY; public projection excludes internal payload/signature/source/provenance; kind maps from `kind`, not `kind_family` |
| 8 | `jobs.job_sources` | None | INTERNAL / NOT PUBLIC; watcher configuration and operational source metadata not projected |
| 9 | `jobs.jobs_audit` | None | INTERNAL / NOT PUBLIC; audit trail not projected |
| 10 | `jobs.jobs_live_version` | None | INTERNAL / NOT PUBLIC; live version counter not projected |
| 11 | `jobs.notice_vacancy` | `relations.notice_vacancy` | HISTORIC QUERY for source pairs; public projection uses deterministic notice_key mapping validated against current committed snapshot |
| 12 | `jobs.post` | `posts.json`; `posts.csv` narrower projection | HISTORIC QUERY for five JSON fields; Session 187 approved department_slug retained while department datasets remain withheld |
| 13 | `jobs.post_department` | `relations.post_department` | Explicitly WITHHELD / EMPTY by owner policy |
| 14 | `jobs.register` | `registers.json` | Scalar candidate fields SCHEMA-COMPATIBLE; exact primary JSON exporter absent |
| 15 | `jobs.register_member` | `relations.register_member`; grouped into `registers.json.members` | Relation HISTORIC QUERY; grouped JSON members SNAPSHOT-CONSISTENT only (4/4 arrays, 70/70 edges) |
| 16 | `jobs.vacancy` | `relations.vacancy`; derived `vacancies.csv`, RSS | HISTORIC QUERY for source relation; feeds are deterministic consumers of committed relations, not DB exporters |
| 17 | `jobs.vacancy_post` | `relations.vacancy_post` | HISTORIC QUERY confirmed; current committed 2026-11-22 snapshot is empty; no current live-state claim |
| 18 | `jobs.vacancy_supersedes` | None | INTERNAL / NOT PUBLIC in current projection; do not silently infer supersession or add a new public edge |
| 19 | `jobs.watch_config` | None | INTERNAL / NOT PUBLIC; watcher configuration not projected |

## 2. Derived / synthetic arrays that are not schema tables

- `relations.authority_contact` is a projection of `jobs.authority(slug, contact_state)`.
- `relations.research_added_evidence` is a filtered projection of `jobs.authority(slug, evidence_url)` where origin is research-added.
- `relations.exam_cycles` and `relations.exam_cycle_authority` are explicit empty arrays; no corresponding tables exist in the pinned 19-table schema and no tracked historical exporter query or separately approved supplemental source is evidenced.
- `relations.notice_vacancy` uses a source edge table but adds a deterministic notice_key to disambiguate colliding notice slugs.
- `registers.json.members` is a denormalized grouped view of register_member edges; exact original JSON exporter is absent.

## 3. Boundary and exclusions

This matrix covers the 19 `jobs` tables in the pinned schema-only reconstruction, not every table in the wider Supabase project. No row data was accessed from the live DB. "INTERNAL / NOT PUBLIC" is the current projection boundary, not a statement that the source table is empty.

The matrix does not authorize adding `vacancy_supersedes`, `job_sources`, `jobs_audit`, `jobs_live_version` or `watch_config` to public output. Any future scope change requires separate policy review, consumer impact analysis, and explicit owner approval.

## 4. Acceptance implications

- Every one of the 19 tables now has a documented public, withheld or internal-only disposition.
- Public source field mappings for authorities, exams and registers remain incomplete and are not ready for generator implementation.
- Relation exporter SQL is historical evidence only; external untracked helper, transaction/read-only semantics, direct writes and machine-date metadata remain unresolved.
- Current cycle arrays remain empty; legacy exam_authority must not be repurposed as cycle authority.
- Department datasets remain withheld; post.department_slug remains approved direct metadata only.
- Atomic snapshot capture, provenance, deterministic ordering, rollback and exact-head runtime validation remain open.

## 5. Safety

No live DB, SQL execution, credentials, capture, canonical data mutation, generator, tests, production, Cloudflare, Actions, deployment, billing, merge or PR-close action occurred.

**Disposition:** schema-table coverage inventory complete for the pinned 19-table jobs schema; full export contract remains PARTIALLY MAPPED / NOT IMPLEMENTED / NOT CAPTURE-AUTHORISED. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.
