# Senior Session 214 — B2G-3.2 shelf data contracts and view-model boundary

**Date:** 2026-12-03  
**Scope:** B2G-3.2 contract definition, based on B2G-3.1 audit.  
**Status:** CONTRACT DEFINED; fixture implementation/execution and exact-candidate validation remain pending.  
**Base:** documentation branch containing Session 213 report; no application source changes in this session.

## Owner approval
Owner explicitly directed: “Please proceed to 3.2.”

## Evidence inspected
Inspected the existing generator and data contracts in:
- `app/jobs/_gen/build.mjs`
- `app/jobs/_gen/composites.mjs`
- `app/jobs/_gen/exam-contract.mjs`
- `app/jobs/_data/README.md`
- `app/jobs/_data/x8-search-aliases.json`
- `public/data/jobs/authorities.json`
- `public/data/jobs/exams.json`
- `public/data/jobs/posts.json`
- `public/data/jobs/relations.json`
- `public/jobs/search.json`
- `public/jobs/search-terms.json`

Key confirmed source fields:
- Authority: slug, name/name_bn, host, category, roles, public_label, status, origin, source_url, contact fields.
- Exam family: slug, name, authority_slugs, stages, subjects, posts_covered, source_url.
- Post: slug, name, group_code, department_slug, source_url.
- Vacancy: slug, title, authority_slug, posts, notice_ref, posted_on, deadline, kind, source_url, selection_method.
- Notice: notice_key (unique identity), slug (may collide), kind, title, memo, href, start_date, end_date, deadline, public_state.
- Relations: exam_cycles, exam_cycle_authority, exam_post, legacy exam_authority, vacancy, notices, notice_vacancy, vacancy_post and authority_post.

Existing helper contracts reused:
- `windowStatus(v, today)` in composites: application-window statuses Open, Closing soon (0–7 days inclusive), Date awaited, Closed; panel and cancellation have their own states and no deadline.
- `isVerifiedCycleAuthority(edge, cycle)` in exam-contract: role allowlist, verified status, primary_exact evidence grade, HTTPS source and non-empty scope note, plus a verified primary_exact cycle with HTTPS source and scope note.
- Generator notice join: exact normalized vacancy.notice_ref ↔ notice.memo; fallback exact title only if unique; ambiguous or missing joins fail. Notice slug alone is not unique.
- Search aliases come only from X8 provenance file. Current search index shape is k/t/s/u with optional q; new contract adds stable id and vacancy detail href in a backwards-compatible staged way.

## Contract created
Canonical file:
`docs/b2g/B2G-3.2_SHELF_DATA_CONTRACTS_AND_VIEW_MODEL_BOUNDARY.md`

It defines:
1. Source-to-display map and canonical IDs for all source domains.
2. Shared projection invariants: pure functions, deterministic sorting, stable IDs/hrefs, explicit nulls, escaping, no inference and no source mutation.
3. Shelf 1 notice vs vacancy distinction, unique join, status derivation, ordering and empty/partial states.
4. Shelf 2 authority origin/status/provenance rules.
5. Shelf 3 exam family, post, legacy associations and exact verified cycle-conductor criteria.
6. Unified search document schema, type order, alias rules and deduplication.
7. Mandatory synthetic fixture matrix covering nulls, deadlines, ambiguous joins, slug collisions, unverified relationships, withheld departments, alias safety, sorting and determinism.
8. B2G-3.2 exit gates and bounded implementation rules.

## Important decisions
- Notice identity is `notice_key`, never slug alone; current data has known 80-character slug collisions.
- Vacancy identity is vacancy.slug. A joined vacancy/notice pair is one logical search result, not duplicate notice+vacancy hits.
- Canonical vacancy search href should be existing `/jobs/vacancy/<slug>/`; current notice-fragment href may remain as a secondary archive link.
- “Open” is derived from the explicit Asia/Kolkata build date and deadline using existing `windowStatus`; stored `public_state` is not trusted for runtime status. Missing deadline is Date awaited; panels/cancellations are never open.
- Authority origin distinguishes corpus, named-no-URL and research-added. Host/source URL alone does not prove official status or role.
- Only exact first-party cycle-scoped `exam_conducting_body` edges passing `isVerifiedCycleAuthority` count as verified conducting bodies. Current cycle arrays are empty; legacy 59 associations do not qualify.
- Departments and post_department remain withheld. Post identity/listing is not a vacancy.
- Search aliases affect matching only and do not establish entity equivalence or roles.

## Work not done / limitations
- No adapter module or fixture test suite was added yet.
- No Node tests, build, generator, browser, axe, device, screen-reader or production checks were run.
- No canonical JSON/CSV, relations, NUMBERS, snapshot manifest, generated output, schema, database, app code, secrets, Cloudflare, Actions or production content was changed.
- No push, merge, deployment, billing or branch rewrite was performed.
- Because no local Termux checkout is mounted in this session and the documented local/remote graph has known divergence, no assumption was made that the owner's local branch is synchronized with documentation commits.

## Disposition
**B2G-3.2 CONTRACT DEFINITION COMPLETE; SUB-MILESTONE NOT SEALED.** Its specification is durable and available to all future agents. Fixture/adapter implementation and execution are still required by the exit gates. Do not mark B2G-3.2 sealed and do not start B2G-3.3.

## Next action
The next senior session must inspect the owner's Termux branch, HEAD, worktree and ahead/behind graph without resetting or force-syncing. Then implement only the minimum pure adapters/fixture tests needed to enforce the canonical contract, reuse existing `windowStatus` and `isVerifiedCycleAuthority`, run the focused Node test suite in a safe checkout, verify frozen inputs unchanged, and update this report with exact candidate SHA and raw test output. Only after those gates pass should B2G-3.2 be presented for owner seal.
