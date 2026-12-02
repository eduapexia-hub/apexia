# Senior Session 212 — B2G-3/B2G-4 sub-milestone plan

**Date:** 2026-12-03  
**Status:** Planning established; B2G-3.1 is next. No B2G-3 implementation is claimed.

## Owner direction
The owner requested a durable multi-session sub-milestone sequence for B2G-3 through B2G-4, with scope, deliverables, acceptance gates and relay rules.

## Canonical plan
`docs/b2g/B2G-3_TO_B2G-4_MULTI_SESSION_DELIVERY_PLAN.md` is the full authoritative delivery contract. It defines B2G-3.1–3.6 and B2G-4.1–4.6, cross-cutting constraints, downstream B2G-5–9 dependencies, status vocabulary and handover protocol.

### B2G-3
- 3.1 Existing implementation audit and UX contract.
- 3.2 Shelf data contracts and view-model boundary.
- 3.3 Three-shelf Jobs hub.
- 3.4 Unified grouped search and progressive enhancement.
- 3.5 Integration, accessibility, responsive and performance hardening.
- 3.6 Exact-candidate validation, documentation and owner-qualified seal.

### B2G-4
- 4.1 Detail-route inventory and route contract.
- 4.2 Vacancy and notice detail experience.
- 4.3 Authority profile detail experience.
- 4.4 Exam and post detail experience, preserving family-vs-cycle separation.
- 4.5 Shared policy, empty/conflict/not-found and saved-state behavior without false persistence/offline claims.
- 4.6 Cross-route integration, exact-SHA validation and owner-qualified seal.

## Fixed constraints
B2G-0 is sealed; B2G-1 and B2G-2 are sealed with qualifications. B2F G-11 remains deferred/open/not sealed; B2F/M5 remain not accepted. Reuse the existing Jobs architecture; preserve frozen B2G-1 data and `docs/NUMBERS.json`; do not invent vacancies, dates, roles, authority/exam relationships, syllabus or sources. Cycle-specific authority/conductor relationships remain zero unless exact primary evidence supports them. $0 budget; no Actions, paid services, DB/schema/canonical-data changes, production/Cloudflare/deploy, push, merge or branch-ref rewrite without separate explicit owner approval. Session 211's application candidate remains local-only; inspect divergence before any reconciliation.

## Central records updated
The plan summary and canonical-plan cross-reference were added to `docs/project-control/CURRENT_STATE.md`, `docs/project-control/MASTER_ROADMAP.md` and `docs/project-control/ACCEPTANCE_GATES.md`.

## Next senior action
Start **B2G-3.1 only**: inspect existing hub/search routes, templates, generated assets, readers, index/aliases, navigation, no-JS behavior and tests. Produce an evidence-linked audit, reuse map, route/data flow, acceptance matrix and bounded change allowlist before implementation. No B2G-3.2 or implementation work should start until 3.1 exits. No tests/generators were required for this documentation-only planning session.
