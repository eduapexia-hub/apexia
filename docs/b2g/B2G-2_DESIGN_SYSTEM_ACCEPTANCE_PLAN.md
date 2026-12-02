> **Session 211 status addendum (2026-12-03):** Owner explicitly accepted B2G-2.7, B2G-2.8 and B2G-2.9 with qualifications. B2G-2 is now **SEALED WITH QUALIFICATIONS** under D-B2G-014. Exact local application candidate `ca55c2920b526ee00169d4dfcadb90a8950bc311` passed owner-run exact-SHA snapshot integrity (10/10), 23 Jobs tests and 189 Life tests (212 total). Snapshot atomicity remains NOT_PROVEN_NON_ATOMIC; Playwright/Chromium, physical Android, screen-reader and 200% zoom checks remain outstanding. Application commit remains local-only/unpushed. Next planned workstream: B2G-3 Jobs hub and search. See `docs/project-control/session-reports/SESSION-2026-12-03-211-senior-B2G2-7-exact-candidate-validation-qualified-seal-and-full-handover.md` and D-B2G-014.

---

# B2G-2 — Design System and Jobs UI Foundation Acceptance Plan

**Status:** OWNER-APPROVED PLAN — READY TO EXECUTE  
**Approved:** 2026-12-02, explicit owner approval in ChatGPT  
**Workstream:** Additive B2G Jobs track; B2G-2 design-system workstream  
**Predecessor:** B2G-1 — SEALED WITH QUALIFICATIONS (D-B2G-006; Session 201)  
**Next:** B2G-3 Jobs hub and search, only after B2G-2 acceptance  
**Authority:** This plan is subordinate to `ApexjobmasterGPT.md` (repository copy/path to be confirmed by each agent), the project-control records, approved owner decisions and the zero-cost/security constraints. Where records conflict, stop and reconcile against the newest explicit owner decision; never silently override an owner gate.

## 1. Purpose and definition of done

Establish a coherent, reusable, responsive, accessible visual and component foundation for the existing APEXIA Jobs experience. The work must be grounded in the current repository and product blueprint, reuse existing implementation where sound, preserve existing routes and data contracts, and avoid speculative redesign or data changes.

B2G-2 is complete only when sub-milestones 2.1–2.9 have evidence-backed dispositions, all applicable acceptance checks pass, residual limitations are documented, project-control records are updated, and the owner is presented with a clear seal recommendation. Do not self-declare owner acceptance.

## 2. Small sub-milestones and required outputs

### B2G-2.1 — Existing UI and repository audit
- Inspect existing Jobs routes/pages, layouts, shared UI components, styles, fonts/assets, CSS conventions, dependencies, responsive behaviour and current tests/build commands.
- Map what exists, what is reusable, what is inconsistent, and what is genuinely missing.
- Record route/component inventory, dependency inventory, visual/functional gap list and baseline evidence.
- Do not start broad replacement before this inventory is reviewed.

**Exit:** an evidence-linked audit and a minimal reuse-first implementation map.

### B2G-2.2 — Design foundations and tokens
- Define or normalize semantic colour roles, typography scale, font weights, spacing, sizing, radii, borders, shadows/elevation, container widths and responsive breakpoints.
- Use accessible contrast and existing brand/product direction; avoid introducing arbitrary decorative systems.
- Keep tokens centralized and documented; map legacy styles to tokens where safe.

**Exit:** documented token set, implementation location, usage rules and focused token validation.

### B2G-2.3 — Core reusable components
- Audit/reuse or build only the components actually needed: buttons, links, inputs, search fields, cards, badges/status labels, tabs, dropdown/select controls, loaders/skeletons, alerts, empty states and pagination primitives as applicable.
- Define variants, states (default/hover/focus/disabled/loading/error), semantic HTML and API contracts.
- Avoid duplicate components and unnecessary dependencies.

**Exit:** documented component inventory/API/variants with focused component tests or equivalent evidence.

### B2G-2.4 — Shared layout and navigation
- Normalize page containers, header/navigation, mobile navigation/menu, content hierarchy, footer, spacing and responsive layout primitives.
- Preserve existing URLs, navigation destinations and working interactions.
- Ensure mobile-first behaviour and no horizontal overflow at supported widths.

**Exit:** shared layout is consistent across in-scope Jobs pages; route/navigation regression checks pass.

### B2G-2.5 — Jobs-domain component layer
- Establish/reuse components for job/post cards, exam cards, authority/body cards, notice summaries, source/verification indicators, filters, result counts, sorting and pagination as required by current contracts.
- Render only fields that exist and are supported by the frozen B2G-1 data contract. Unknown/unverified facts remain unknown; do not invent status, freshness, authority role, vacancy or syllabus data.
- Distinguish verified official links from unverified/secondary evidence honestly.

**Exit:** component contracts map to real data fields; representative fixtures cover populated, missing, null and empty states.

### B2G-2.6 — Accessibility and responsive hardening
- Check semantic structure, heading order, labels, keyboard operation, visible focus, accessible names, contrast, touch target sizing, reduced-motion considerations and screen-reader-friendly status/error/empty states.
- Check narrow Android/mobile widths and desktop/tablet widths; include zoom/text expansion where feasible.
- Fix material issues; document any remaining limitations with reason and impact.

**Exit:** repeatable accessibility/responsive checklist completed with evidence and no known material blocker.

### B2G-2.7 — Integrate the design system into the existing Jobs experience
- Apply tokens/components/layout to the agreed existing Jobs surfaces without expanding into B2G-3 hub/search or B2G-4 detail-route feature scope unless a dependency is explicitly approved.
- Preserve routes, query semantics, data contracts, canonical JSON/CSV and public artifact bytes.
- Avoid changing business logic, data models, database schema, APIs or production behaviour as incidental styling work.

**Exit:** in-scope screens use the shared foundation; no known route/data/functional regression.

### B2G-2.8 — Final validation and bounded correction
- Run available focused unit/component checks, lint/type/syntax checks, relevant existing regression tests and production build where feasible at the exact candidate SHA.
- Inspect representative mobile and desktop states, loading/empty/error/populated states and keyboard interaction.
- Record commands, environment, exact SHA, outcomes, warnings and any tests not run.
- Follow bounded review policy: one substantive review plus one focused correction/recheck round by default. Reopen only for new first-party evidence, reproducible regression, material security/data-integrity concern, changed scope or scheduled independent audit.

**Exit:** exact-SHA validation record; all failures fixed or explicitly owner-dispositioned; no fabricated test/preview claims.

### B2G-2.9 — Documentation, acceptance and seal
- Document design tokens, component APIs/variants, layout conventions, accessibility rules, responsive breakpoints, usage examples, route/data-contract boundaries and known limitations.
- Update current state, roadmap, acceptance gates, blockers, work register, session log, evidence index and session archive.
- Provide an owner-facing acceptance summary with evidence, residual risks, tests not run, and next-step recommendation.

**Exit:** all 2.1–2.8 gates closed or explicitly dispositioned; owner acceptance recorded before marking B2G-2 SEALED.

## 3. Cross-cutting rules — binding for every sub-milestone

1. **Zero-cost:** no paid services, subscriptions, upgrades, usage, domains, APIs, infrastructure or billing changes. Prefer existing free/local tools. Stop before any action with uncertain cost.
2. **Production protection:** no production database writes, migrations, canonical data mutation, secrets changes, Cloudflare production deployment, PR merge/close, or public release without separate explicit owner approval.
3. **B2G-1 frozen baseline:** treat the sealed Jobs snapshot and its public paths/schema/bytes as frozen. Do not regenerate, replace, enrich or mutate canonical artifacts during design-system work.
4. **Data truthfulness:** use only fields and meanings supported by the accepted data contract. Preserve nulls, unknowns, withheld datasets and verification distinctions. Never fabricate jobs, vacancies, dates, authorities, exam roles, source URLs, syllabus facts or freshness.
5. **Reuse-first:** inspect before building; prefer existing stable components/styles and minimal changes. Avoid duplicate abstractions, unnecessary packages and broad rewrites.
6. **Scope discipline:** B2G-2 is the design-system foundation. B2G-3 owns the Jobs hub/search; B2G-4 owns detail routes; later watchdog, syllabus handoff and PWA/offline work remain separate.
7. **Evidence:** every claimed pass must identify exact candidate SHA, command/check, environment and result. Distinguish inspected, inferred, tested, owner-run, previewed and deployed evidence. Do not claim a test or preview that was not run on the relevant tree.
8. **Security/privacy:** least privilege, no credential exposure, no secrets in logs, no unsafe external scripts, no new tracking/analytics or external data transfer without approval. Review dependency/security implications before adding packages.
9. **Mobile-first owner workflow:** user primarily works from Android and needs minimal intervention. Use existing GitHub/repository capabilities where possible; when owner action is unavoidable, give one concise, exact, copy-pasteable step and explain why.
10. **No junior delegation:** one senior/sole developer owns investigation, implementation, tests, review, records and relay. No junior workstream.
11. **Bounded reviews:** normally one substantive review and one focused correction/recheck. Stop repetitive no-new-evidence review loops; reopen only on the triggers in 2.8.
12. **Continuity:** every session starts by reading the governing operating manual, current state, this plan, roadmap, acceptance gates, blockers, latest session report and evidence index. Verify branch, HEAD, PR and worktree before edits. Never assume a prior session's unverified state.
13. **No silent gate changes:** any scope, acceptance, security, cost or production boundary change requires explicit owner approval and a recorded decision.

## 4. B2G-1 snapshot refresh/replacement prerequisites — separate mandatory safety track

These are carried forward from the B2G-1 scope split. They are **not permission to refresh data**, and must be completed and separately accepted before any future frozen Jobs snapshot refresh/replacement:
- Complete clean-checkout generator for Jobs JSON, CSV and NUMBERS.
- Source-approved coherent same-transaction capture for relations + NUMBERS, with reviewed least-privilege access and provenance.
- Deterministic staging, whole-set validation, atomic publication and rollback.
- Database-level restore rehearsal (file-integrity restoration is not database restore).

Do not silently fold these into visual styling tasks or declare them complete based on design-system tests. Track them separately and preserve the hard no-refresh gate until all four pass.

## 5. B2G sequence after B2G-2

- **B2G-3:** Jobs hub and search.
- **B2G-4:** detail routes.
- **B2G-5:** Watchdog Tier 1 architecture/implementation, only after zero-cost/security review and explicit approval for any external integration.
- **B2G-6:** Watchdog Tier 2, subject to the existing GitHub Actions prohibition and explicit approval.
- **B2G-7:** syllabus handoff.
- **B2G-8:** PWA/offline.
- **B2G-9:** final QA and B2G track acceptance.

This sequence is additive and does not replace existing B0–B11/R0–R11 or M5 G-01…G-13. Do not imply B2G-9 alone completes overall B2.

## 6. Overall B2 and M5 exit boundary

B2 is not complete merely because B2G-1 through B2G-9 are complete. Before overall B2 closure:
- Reconcile every applicable B2 acceptance gate and dependency across the existing B0–B11/R0–R11 and M5 G-01…G-13 governance.
- B2F G-11 remains **DEFERRED / OPEN / NOT SEALED** until the approved zero-cost backup/restore route is actually completed or a formal owner-approved disposition is recorded under the governing acceptance rules. Never imply it is closed.
- Confirm no unresolved material security, integrity, data correctness or compatibility blocker remains.
- Produce a consolidated evidence-backed B2 closeout and obtain explicit owner acceptance.
- M5 remains **NOT ACCEPTED** until all its applicable exit gates, including the B2 dependency, are accepted.

## 7. Initial execution order for the next senior

Start at B2G-2.1 only. First verify current branch/HEAD/PR/worktree and read the operating manual and project-control files. Then inspect the existing Jobs UI and produce the 2.1 audit. Do not begin visual implementation until the audit identifies the actual surfaces and reuse plan. Do not ask the owner to repeat the approval already given here. No code changes are authorized by this plan alone beyond the approved B2G-2 scope; production/data/security/cost-sensitive actions still require separate approval.

---
**Owner approval record:** Explicit owner approval of the proposed B2G-2 planning, all nine sub-milestones, cross-cutting rules/policies and subsequent B2G sequence was given on 2026-12-02. This is approval of the plan and governance, not blanket approval of every future implementation, data, infrastructure, security or deployment action.
