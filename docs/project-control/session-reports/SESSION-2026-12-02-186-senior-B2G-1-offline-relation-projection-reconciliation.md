# Senior Session 186 — offline relation projection reconciliation

**Date:** 2026-12-02  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**Starting HEAD:** 9dd922be176cd8875e5efb984a06edc4a205197a  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Role:** Sole Senior Developer  
**Scope:** Offline source review and committed JSON consistency checks only.

## Outcome

Corrected a material error in the Session 185 exporter review. The tracked historical relation exporter DOES query jobs.vacancy_post(vacancy_slug, post_slug) and includes the result in data. The earlier note that it referenced an uninitialized key / would raise KeyError was false. The pinned migration confirms the table has exactly vacancy_slug and post_slug, both NOT NULL. The committed 2026-11-22 relation snapshot reports vacancy_post DB count 0 and public count 0 with an explicit empty array. This supports the historical snapshot only, not present live state.

## Notice identity consistency

Offline parsing of committed relations.json verified 7 notices, 7 vacancies and 7 notice_vacancy rows. One notice slug is duplicated by two Purulia CMOH notices. The committed notice keys correctly distinguish them with unique 8-character SHA-1 suffixes derived from normalized memo text. Applying the historical normalization and match rule to committed vacancy/notice rows produced seven unique matches; the resulting (notice_slug, vacancy_slug) set exactly equals the committed notice_vacancy source-pair set. No ambiguous matches or duplicate notice keys were found. The current notice_vacancy array is ordered by (notice_key, vacancy_slug).

This is an offline check of committed files, not a fresh SQL run or currentness claim.

## Sorting findings

Current relation arrays pass observed sort checks for authority_post, exam_post, exam_authority, register_member, vacancy, vacancy_post, authority_contact and research_added_evidence. Current register_member rows have no duplicate (register_key, ordinal) pairs, but historical SQL orders only by register_key and ordinal, leaving ties undefined for future data. The notice query orders by slug only; duplicate-slug records are not deterministically ordered by SQL. A replacement must add stable tie-breakers and fixture tests.

## Other findings and blockers

- The exporter still depends on external /home/user/apexia_kit/tools/q.py; its connection, read-only and transaction semantics are not inspectable. It uses datetime.date.today() and writes directly to the destination. No safe atomic capture is established.
- The exporter omits exam_cycles and exam_cycle_authority; no corresponding tables exist in the pinned 19-table schema.
- posts.department_slug is a direct jobs.post field, populated in 215 of 348 current rows. Whether this indirect department reference is allowed while departments/post_department are withheld remains an owner decision. No mutation was made.
- Primary JSON source lineage for authorities, exams and registers remains unresolved; contact path, contact_source, exam JSONB/string serialization and full deterministic ordering also remain open.

## Actions deliberately not taken

No historical scripts were executed. No q.py, secrets, credentials, database, SQL, capture, live schema, canonical data, application code, generator, runtime tests, Cloudflare, GitHub Actions, deployment, billing, merge or PR closure were touched. The only repository changes are documentation/control corrections and this report.

## Status

- Historical relation SQL mapping: reviewed, including vacancy_post.
- Current committed notice/vacancy identity parity: PASS, offline only (7/7).
- Current committed vacancy_post snapshot: 0 rows, historical snapshot only.
- Full generator / deterministic capture / atomicity: OPEN.
- Department withholding / cycle source / primary JSON lineage: OPEN.
- B2G-1: IN PROGRESS / NOT ACCEPTED / NOT SEALED.
- B2G-2: BLOCKED; B2F G-11: DEFERRED / OPEN / NOT SEALED; M5: NOT ACCEPTED.

See Session 186 addendum in the projection contract and project-control records.
