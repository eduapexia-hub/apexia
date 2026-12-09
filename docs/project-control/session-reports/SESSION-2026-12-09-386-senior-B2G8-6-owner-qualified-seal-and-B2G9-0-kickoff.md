# Senior Session 386 — B2G-8.6 owner-qualified seal and B2G-9.0 kickoff (2026-12-09)

## Owner decision and scope
The owner explicitly instructed: “completely seal off 8.6 and proceed to the next sub milestone.” This is recorded as **D-B2G-030**:
- B2G-8.6: **SEALED WITH QUALIFICATIONS — OWNER ACCEPTED**.
- B2G-9.0: **START AUTHORIZED** as the next sequential B2G product-track sub-milestone.
- This does not seal B2G-8 overall, accept M5, authorize M6, merge PRs, deploy production, enable offline content caching, or change DB/schema/RLS/auth/secrets/billing.

## Recovered operating instructions and source of truth
- Read Library `ApexJobMasterGPT.md`, including its senior role, bootstrap, control-centre, mandatory session archive, evidence and approval rules.
- Reconciled live repository branch `senior/b2g86-performance-regression-2026-12-09`, PR #26 and project-control records.
- Read the Session 385 final exact-CI handoff, archive README, current state, roadmap, work register, acceptance gates, blockers, decisions and the B2G-7-to-9 blueprint.
- Canonical next step is B2G-9.0 Product Surface Inventory and Traceability, not an invented B2G-8.7. The blueprint sequences B2G-7 + B2G-8 + existing B2G-2..6 contracts into B2G-9.0 through 9.6.

## B2G-8.6 acceptance evidence
- Exact tested candidate: `7b0470bccd369ee39c94a87cedd1973391d5e787`.
- Exact GitHub Actions run: [48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428), SUCCESS; all 14 workflow steps passed.
- Explicit regressions: 62/62 (audit fixture 2/2; B2G-8.3 SW 6/6; B2G-8.4 network UX 28/28; AdminEditors 16/16; B2G-8.5 source suite 10/10).
- Exact static export audit: 2,024 generated HTML files, 67 JS chunks, one CSS file, zero missing local JS/CSS references; complete HTML inventory emitted.
- Known warning retained: admin JS chunk 1,911,989 raw / 773,993 gzip / 692,283 Brotli bytes; bundle gate passed with warning.
- PR #26 head at acceptance review: `2bf9a444eb4cdd311b2b3aa3eb0292b005119ae6`; compare against tested SHA showed 21 commits ahead / 0 behind, all changes limited to project-control/session-report documentation. No application, test, package or workflow source changed after tested candidate.
- PR #26 remains OPEN / DRAFT / UNMERGED; PR #25 remains OPEN / DRAFT / UNMERGED.

## Qualifications retained — NOT RUN
- No-JavaScript browser execution/rendered usability.
- Fresh browser Core Web Vitals (LCP/CLS), live HTTP/network waterfall, third-party request, image/font transfer, decoded-memory and device-storage measurements. Historical performance baselines date from 2026-11-20.
- Physical Android/browser installability and standalone launch.
- Rendered accessibility/reflow/200% zoom, keyboard/focus, screen-reader/TalkBack and computed contrast.
- Offline/API retry/input preservation, storage behavior, service-worker lifecycle/multi-tab, push and deep-link runtime checks.
- Admin JS bundle warning remains a future optimization target.
- Offline content-cache completeness is NOT APPLICABLE to the current network-only worker; no Cache Storage content reads/writes are enabled or claimed. The service worker remains network-only.

These are accepted qualifications, not passes or blanket waivers. B2G-8.5 qualifications under D-B2G-029 carry forward.

## B2G-9.0 authorized scope
Canonical blueprint: `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`.
Purpose: inventory Jobs hub, search, filters, authority/exam/post/vacancy/notice details, syllabus and learning links, source/capture evidence, saved states, navigation, PWA/offline and error surfaces. Map every visible surface to canonical data, generated artifact, source contract, route and owning milestone; list orphan/undocumented consumers.
Gate: every visible surface has a contract and test owner; orphan/undocumented consumers are listed.
Boundaries: inventory and traceability only at this entry phase; no canonical data mutation, new feature implementation, schema/DB/auth/RLS/secrets, production/live external testing, deployment, paid services or billing. No Actions dispatch unless separately covered by existing approved workflow/allowance. Preserve frozen inputs and all prior B2G qualifications.

## Next actions
1. Start a fresh isolated B2G-9.0 branch from the verified PR #26 head after this acceptance record is committed; keep PR #25/#26 stacked and unmerged.
2. Read the B2G-7/B2G-8 blueprints and existing B2G-2..6 contracts, then inventory all Jobs product surfaces and route consumers.
3. Record exact source paths, route names, canonical inputs, generated outputs, source contracts, existing tests, ownership and evidence links. Identify undocumented/orphan consumers and uncertainty.
4. Produce the B2G-9.0 inventory/traceability matrix and update control records. Do not proceed to 9.1 until 9.0's gate is independently reconciled and owner-approved as required.

## State at session close
- B2G-8.6: SEALED WITH QUALIFICATIONS — OWNER ACCEPTED (D-B2G-030).
- B2G-9.0: START AUTHORIZED; inventory work is the next active task.
- B2G-8 overall: NOT SEALED as an overall product-track disposition.
- B2-F G-11: DEFERRED / OPEN / NOT SEALED.
- M5: NOT ACCEPTED. M6: ineligible.
- No merge, production deployment, DB/schema/RLS/auth/secrets change, Cache Storage enablement or billing action.
