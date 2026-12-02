# Senior Session 193 — schema public-view lineage and consumer contract

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Scope:** offline inspection of pinned schema-only migration and tracked page-generator consumers.

## 1. New evidence: pinned schema defines named public views

The pinned schema-only migration `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql` defines these Jobs views:

### `jobs.authority_public`
Selects `slug, name, name_bn, host, category, roles, public_label, status, origin, contact, notes, source_url` from `jobs.authority`, filtered by `status <> 'retired' OR host IS NOT NULL`.

Implications:
- Confirms the source-side public candidate columns for most authority scalar fields and confirms `contact` is a single JSONB object at the view boundary.
- Does **not** establish how the 14-field `authorities.json` projection expands contact into phone/email/address/contact_source, how roles array becomes a string, or how notes are omitted.
- The view's filter is relevant to exact row selection. Do not assume all 268 committed public authority rows came from this view without row-level parity evidence.

### `jobs.exam_public`
Selects `slug, name, name_bn, authority_slugs, stages, subjects, posts_covered, source_url` from `jobs.exam`.

Implications:
- Confirms the candidate source columns for exam JSON.
- Schema types remain text[] for authority_slugs and JSONB for stages/subjects/posts_covered.
- Public `exams.json` is seven fields and omits name_bn; its three JSONB source columns appear as strings. The exact serializer is not specified by the view.

### `jobs.post_public`
Selects `slug, name, name_bn, group_code, department_slug, source_url` from `jobs.post`.

Implications:
- Confirms source view has direct `department_slug`; it is not reconstructed from department relation data.
- Public posts JSON is a five-field subset omitting name_bn. Session 187 owner ruling to preserve department_slug is consistent with the source view.

### `jobs.register_public`
Selects `r.key, r.title, r.total, r.named` and `COALESCE(array_agg(m.authority_slug ORDER BY m.ordinal) FILTER (WHERE m.authority_slug IS NOT NULL), '{}'::text[]) AS members`, grouping by register scalar columns.

Implications:
- This is direct evidence of the historical schema view's member aggregation and empty-array behavior.
- It does **not** add a tie-breaker for duplicate ordinal values. Do not silently rewrite current public output; any future replacement generator should use an explicit stable secondary key and document that it makes ordering deterministic where the view itself does not.
- Snapshot check from Session 190: 4/4 arrays and 70/70 member edges align with ordering ordinal then authority_slug.

### Other relevant views

- `jobs.notice_public`: host, item_key, kind, title, memo, href, start_date, end_date, deadline, public_state, authority_slug from published job_notices.
- `jobs.vacancy_public`: slug, title, authority_slug, posts, notice_ref, posted_on, deadline, selection_method, source_url from vacancy.
- `jobs.source_public` and `jobs.watch_public`: operational source/watch configuration; internal to current public JSON projection and not approved for publication.

These are definitions from a pinned schema reconstruction, not proof that live DB currently has the same definitions or that any previous artifact was captured through these views.

## 2. Consumer contract from `app/jobs/_gen/build.mjs`

The generator reads only committed:
- `public/data/jobs/authorities.json`
- `public/data/jobs/exams.json`
- `public/data/jobs/posts.json`
- `public/data/jobs/registers.json`
- `public/data/jobs/relations.json`
- `docs/NUMBERS.json`

It performs count and relation-integrity checks before writing generated pages. Important field expectations confirmed in consumer:
- Authority `roles` is a comma-delimited string; page renderer splits on comma and trims.
- Authority contact rendering consumes `phone`, `email`, `address`, `contact_source`, plus contact_state from relations.
- Exam pages consume `authority_slugs` and exam content fields; cycle-scoped verified roles are sourced only from explicit `exam_cycles` / `exam_cycle_authority` relations.
- The generator explicitly treats legacy `exam_authority` links as compatibility-only and does not promote them to verified conduct claims.
- The build requires `vacancy_post` to remain empty for current post-page wording; any future nonempty change requires consumer wording and tests to change together.
- Departments are hard-coded withheld from public pages; current public arrays remain empty.
- `posts.json` is read directly; `department_slug` is retained as metadata but does not authorize publishing department entities/edges.

This gives a reliable consumer contract, but consumer expectations do not prove the original DB export transformation.

## 3. Revised evidence classification

| Projection | New status |
|---|---|
| Authority scalar source candidates | VIEW-DEFINED in pinned schema; row filter parity with committed snapshot unverified |
| Authority contact extraction | UNKNOWN; source view exposes JSONB contact object, consumer requires four split strings |
| Authority roles serialization | Consumer format confirmed (comma-delimited); source array join delimiter/order still not proven |
| Exam source columns | VIEW-DEFINED in pinned schema |
| Exam JSONB serializer | UNKNOWN |
| Posts source columns | VIEW-DEFINED in pinned schema; five-field subset and owner-approved department_slug |
| Registers members aggregation | VIEW-DEFINED: array_agg ordered ordinal, nulls filtered, empty array fallback; no tie-breaker |
| Relation exporter | Historical query source exists; safe capture not established |

## 4. Implementation boundary

A fixture-only generator can now be specified more precisely, but authority contact split, roles join, exam JSONB serialization, authority view row filter parity and output metadata still need explicit evidence or a separately owner-approved new contract.

No guessed transform should be promoted to historical truth. If the original capture lineage cannot be recovered, present the exact proposed replacement behavior to the owner as a new deterministic projection contract before implementing it.

## 5. Safety and disposition

No live DB, SQL execution, credentials, canonical JSON/CSV, deployment, Cloudflare, Actions, billing, merge or PR-close operation occurred. No runtime tests were run.

B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. PR #15 remains OPEN / DRAFT / UNMERGED.
