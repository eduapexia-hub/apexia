## Session 239 — B2G-4 owner acceptance and B2G-5 release (2026-12-06)

The owner explicitly accepted overall B2G-4 as **SEALED WITH QUALIFICATIONS**, retaining all five limitations: physical Android/browser testing not performed; manual keyboard/screen-reader testing not performed; 200% zoom/reflow testing not performed; live HTTP/Cloudflare preview validation not performed; snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. This acceptance supersedes Session 238's pending-acceptance status. Proceed to B2G-5 Watchdog Tier 1. B2G-5 entry is architecture/security/zero-cost feasibility review only: map existing `app/jobs/_watch/` and M5 persistence, avoid duplicate infrastructure, and do not provision a Worker/cron/Supabase resource or make writes absent separate explicit approval. B2F G-11 remains deferred. See Session 239 report.

## Session 237 status update — 2026-12-06

B2G-4.5 Shared Detail States, Policy, Saved and Not-Found behavior passed its automated technical exit gate. Actions run 47560950846 SUCCESS on source candidate `5db72a31ae19b700d1a991e4f90c381f154a909f`; generated output head `b68e6161f9a5644575e17182abc6cb6795d1f6ca`. The seven-state renderer and shared freshness disclosure are covered by 4,640 assertions across 658 detail routes; no unsupported save/offline affordance is exposed. Full regressions, Jobs/Life generation, route/link and frozen-input checks passed. Manual browser/device/keyboard/screen-reader/200% zoom/live HTTP checks remain unrun; snapshot atomicity NOT_PROVEN_NON_ATOMIC.

**Next: B2G-4.6** cross-route integration, exact-SHA validation and explicit owner acceptance. Overall B2G-4 remains open; do not begin B2G-5 until 4.6 is completed and owner accepts the overall seal.

# B2G-3 and B2G-4 Delivery Plan — Multi-session Execution Contract

**Prepared:** 2026-12-03  
**Authority:** Owner instruction in Senior Session 212  
**Status:** PLAN ESTABLISHED. B2G-3.1 source audit is COMPLETE WITH QUALIFICATIONS (Session 213); B2G-3.2 is the next work item. No B2G-3 implementation gate is implied complete.

**Latest execution record:** `docs/b2g/B2G-3.1_EXISTING_JOBS_HUB_SEARCH_AUDIT_SESSION213_2026-12-03.md`.  
**Track:** Additive B2G-0…B2G-9 Jobs product track. These IDs do not replace B0…B11, R0…R11, M5 gates, or blueprint M1…M9.

## 1. Current authoritative position

- B2G-0: SEALED (blueprint adoption/repository reconciliation only).
- B2G-1: SEALED WITH QUALIFICATIONS (Session 201).
- B2G-2: SEALED WITH QUALIFICATIONS, owner accepted (Session 211).
- B2G-3: NOT STARTED; next workstream.
- B2G-4: NOT STARTED; depends on B2G-3 route/navigation and shared contracts.
- B2F G-11: DEFERRED / OPEN / NOT SEALED. It is not silently closed by B2G progress.
- B2F and M5: NOT ACCEPTED. B2G-0…9 completion alone does not seal B2 or M5.
- Application candidate `ca55c2920b526ee00169d4dfcadb90a8950bc311` is local-only/unpushed per Session 211. The documentation branch/history must be reconciled with the owner's local graph deliberately. Do not push, merge, force-push, deploy, or rewrite refs without explicit owner approval.

## 2. Product outcome and fixed experience

Deliver one Jobs hub at the existing canonical route (confirm exact route from current source before changing it), with three vertically ordered shelves:

1. **Open vacancies and notices** — only currently supported, sourced vacancy/notice records; honest status/date/source and empty states.
2. **Authorities A–Z** — the verified authority identity inventory, with official-source status and clear distinction between repository-verified facts and Apexia-added/research-only identities.
3. **Exam-conducting bodies and exams/posts** — only relationships supported by the current evidence model. Cycle-specific authority/conductor relationships remain zero unless exact primary evidence supports a particular edge. Do not revive the unsupported historic count of 28.

A unified search should search across the three shelves and present grouped, clearly labelled results. The experience must remain useful without JavaScript; enhancement must not be the only way to discover or navigate core records.

B2G-4 then supplies trustworthy detail destinations for vacancy/notice, authority, exam/post and shared policy/empty/not-found states. Preserve current route identities and backward compatibility unless a documented route migration is explicitly approved.

## 3. Execution rules applying to every sub-milestone

1. **Reuse first:** inspect current source, generated output, data contracts, tests, navigation and existing components before changing anything. No parallel router, second search engine, duplicate component system, or greenfield rewrite.
2. **Evidence before claims:** bind every displayed value to an existing supported field and provenance. Missing/conflicting/unknown values remain explicitly missing/conflicting/unknown. Never infer vacancies, dates, fees, eligibility, roles, exam cycles, syllabus, source health or official status.
3. **Preserve canonical data:** B2G-1 snapshot artifacts and `docs/NUMBERS.json` are frozen. No refresh, rewrite, export, source capture, schema or canonical-data mutation under this plan.
4. **No unsafe generation:** identify generator side effects first. Run generators only in a verified clean/disposable checkout, in the documented sequence, and compare full output. Never hand-edit generated HTML.
5. **Zero cost:** no paid tools, subscriptions, trials requiring payment details, new billable resources, payment methods, billing activation, or usage that could incur charges. Do not trigger GitHub Actions. No new dependency unless proven necessary, free, security-reviewed, and explicitly approved where required.
6. **No privileged actions:** no production/database writes, schema changes, secrets, Cloudflare configuration, deployment, merge, push or branch-ref rewrite without separate explicit owner approval.
7. **Bounded review:** one substantive review and one focused correction/recheck round per gate. Reopen only for new first-party evidence, reproducible regression, material security/data-integrity issue, changed requirement or scheduled audit.
8. **Evidence discipline:** record branch, exact SHA, commands, raw outcomes, generated route/page counts, diff summary, warnings, skipped checks and limitations. A source inspection is not runtime/browser/device evidence.
9. **Handover discipline:** every session updates the current state, roadmap/gate index as applicable, session report and next-agent handover. State exactly what is complete, what is not run, the next command/action and safety stop conditions.
10. **Owner acceptance:** a technical PASS is not an owner seal. Each major milestone remains pending until explicit owner acceptance is recorded.

## 4. B2G-3 — Jobs hub and unified search

### B2G-3.1 — Existing implementation audit and UX contract
**Goal:** establish the exact reuse map and acceptance contract before implementation.

Scope:
- Inspect existing hub/search page sources, generated templates/assets, route map, navigation, data readers, search aliases/index, tests and M4 evidence.
- Verify actual current route names and canonical URLs from source; do not assume blueprint labels equal current routes.
- Map each of the three shelves to exact source records/fields and their empty, partial, conflict and provenance states.
- Inventory search behavior, index generation, alias provenance, matching/ranking, grouped rendering, no-JS fallback and current performance evidence.
- Record route/data gaps and classify them as reuse, correction, deferred dependency or unsupported.

Deliverables:
- B2G-3.1 audit report with path/line evidence.
- Reuse-first component/route/data flow map.
- Explicit functional, accessibility, responsive, no-JS, security and performance acceptance matrix.
- Bounded implementation sequence and change allowlist.

Exit gate:
- All target routes and relevant source files identified.
- All shelf fields trace to supported source data.
- No unresolved architecture question that could cause duplicate systems or canonical-data mutation.
- Owner approval only if the audit discovers a material scope/cost/security decision; otherwise senior may proceed within this plan.

### B2G-3.2 — Shelf data contracts and view-model boundary
**Goal:** define deterministic, presentation-safe inputs for the three shelves and search.

**Session 214 status:** Contract specification COMPLETE; B2G-3.2 NOT SEALED. See `docs/b2g/B2G-3.2_SHELF_DATA_CONTRACTS_AND_VIEW_MODEL_BOUNDARY.md` and `docs/project-control/session-reports/SESSION-2026-12-03-214-senior-B2G3-2-shelf-data-contracts.md`. Fixture/adapter implementation and execution remain required before exit.

Scope:
- Reuse existing JSON readers and schemas; create only the minimum view-model/adapter needed.
- Define stable IDs, canonical hrefs, source/provenance display, explicit unknown/null states, sort order and grouping.
- Separate authority identity from authority role; employer, examiner, publisher, vendor and application portal are not interchangeable.
- Keep family-level exam identity separate from cycle-specific facts/relationships.
- Define deterministic search documents/aliases without promoting unsupported identity matches.

Deliverables:
- Data/view-model contract and fixture coverage.
- Source-to-display field map.
- Null/conflict/legacy/retired/unknown behavior matrix.
- Tests for deterministic ordering, stable links, missing fields and unsupported relationship suppression.

Exit gate:
- No fabricated or newly promoted data.
- All three shelves can render from the contract, including empty and partial datasets.
- Snapshot integrity checks remain unchanged.

### B2G-3.3 — Three-shelf Jobs hub
**Goal:** implement the single Jobs hub using existing layout/components.

Scope:
- Render the three shelves in the agreed order and with clear section headings/count semantics.
- Open vacancies/notices shelf shows only supported current records; expired/closed/unknown status is not silently labelled open.
- Authorities A–Z shelf separates verified official authority facts from Apexia additions/research-only records.
- Exam-conducting bodies/exams/posts shelf only renders supported relationships; no unsupported cycle-specific link or count.
- Include meaningful loading-free static, empty, partial and unavailable states.
- Preserve existing route destinations and normal-flow navigation.

Deliverables:
- Hub source/template integration.
- Fixture/source-contract tests for each shelf and each non-happy path.
- Route/output diff and screenshot or visual evidence where feasible.

Exit gate:
- One canonical hub; no duplicate hub route.
- All shelf values trace to the approved contract.
- Core navigation works without client JavaScript.

### B2G-3.4 — Unified grouped search and progressive enhancement
**Goal:** provide one search interface across all three shelves.

Scope:
- Reuse the existing index/search implementation where possible.
- Search across vacancies/notices, authorities and exams/posts; group results by type with clear labels.
- Preserve exact stable hrefs; avoid false matches from unreviewed aliases.
- Support keyboard operation, labelled input, clear/reset, empty/no-results state and sensible result announcements.
- Ensure server/static HTML contains useful browse paths and search does not block basic navigation when JavaScript is disabled.
- Keep index generation deterministic and bounded; no remote search API or new paid service.

Deliverables:
- Search-index contract and generator/test evidence.
- Grouped search UI and progressive-enhancement behavior.
- Tests for exact, partial, Unicode, punctuation, alias, duplicate, no-result and malformed-query cases.
- JS/index byte-size and performance baseline.

Exit gate:
- Grouped results are correct and deterministic.
- No-JS browse/navigation remains complete; search limitation without JS is stated honestly if full search cannot be static.
- No alias causes an unsupported authority/exam relationship.

### B2G-3.5 — Hub integration, accessibility, responsive and performance hardening
**Goal:** integrate the hub/search into shared B2G-2 design contracts.

Scope:
- Apply semantic design tokens and existing components; no raw ad hoc palette or duplicate component API.
- Check heading hierarchy, landmarks, link names, focus visibility, keyboard order, touch targets, contrast and status semantics.
- Check narrow Android/mobile, tablet and desktop widths, zoom/reflow and long labels.
- Measure added JS/index/page payload and search responsiveness against measured baselines. Blueprint performance numbers are targets, not assumed results.
- Verify route metadata, canonical links, sitemap/feed policy and service-worker implications without expanding B2G-3 into B2G-8.

Deliverables:
- Accessibility/responsive checklist and test results.
- Payload/performance report with environment and methodology.
- Full route and generated-output regression comparison.

Exit gate:
- No known critical keyboard/navigation or overflow blocker.
- All skipped browser/device checks are explicit qualifications, never claimed as PASS.
- Existing B2G-2 contracts remain intact.

### B2G-3.6 — Exact-candidate validation, documentation and qualified seal
**Goal:** prove the integrated hub/search candidate and prepare B2G-4.

Required:
- Run focused B2G-3 tests and all relevant existing Jobs regression suites.
- Run the complete required generation sequence only in a safe checkout; for any Jobs + Life regeneration, run Jobs then Life immediately afterwards.
- Run snapshot manifest/integrity, route, feed, sitemap, data immutability and production build checks appropriate to the candidate.
- Inspect exact SHA and clean worktree; review complete diff including generated outputs.
- Perform one substantive review plus one focused correction/recheck.
- Record browser/Android/screen-reader/zoom/offline/axe/performance checks as PASS or NOT RUN, with evidence.
- Update CURRENT_STATE, MASTER_ROADMAP, ACCEPTANCE_GATES, this plan and a session report; obtain explicit owner acceptance.

Exit gate:
- B2G-3 SEALED only after owner acceptance; otherwise technically complete / pending acceptance.
- Frozen canonical artifacts and NUMBERS remain byte-identical.
- Handover names B2G-4.1 as next work item and records all remaining qualifications.

## 5. B2G-4 — Vacancy, authority and exam/post detail routes

### B2G-4.1 — Detail-route inventory and route contract
**Goal:** establish exact existing route coverage and stable route identity before changing detail pages.

Scope:
- Inventory existing vacancy, notice, authority, exam and post detail routes, templates, aliases, not-found behavior, metadata and inbound links.
- Map each route to exact record identity and supported source fields.
- Detect collisions, stale/legacy slugs, orphaned links and routes with no safe record.
- Define canonical URL, breadcrumb, related-record and return-to-hub behavior.
- Preserve existing URLs by default; any redirect/removal requires explicit evidence and a documented migration decision.

Deliverables: route inventory, route-to-record map, compatibility matrix, route contract and bounded change allowlist.

Exit gate: every target route is classified as keep/reuse/correct/defer; no route migration is implicit.

### B2G-4.2 — Vacancy and notice detail experience
**Goal:** make each supported vacancy/notice detail page clear, traceable and safe.

Scope:
- Render title, recruiting authority/employer only when supported, notice date/deadline/status only when sourced, posts/eligibility/fees only when present in approved data, source links and source/capture disclosures.
- Distinguish missing, not published, not applicable, expired, closed, unknown and conflicting states.
- Never calculate eligibility or infer deadlines from page age.
- Related vacancy/post/notice links must come from explicit relations only.

Deliverables: template/component changes, representative fixtures, malformed/missing/conflicting-state tests, generated route verification.

Exit gate: no unsupported facts; source link and status language match data semantics; no orphan or broken canonical detail links.

### B2G-4.3 — Authority profile detail experience
**Goal:** provide a useful, honest profile for each authority identity.

Scope:
- Display verified name, category, official site and supported contacts/description only when evidenced.
- Explicitly label research-added/Apexia-curated identities where applicable; distinguish identity existence from official-domain verification.
- Show role relationships only when the relation contract and evidence support them; employer/examiner/publisher/vendor/application portal remain distinct.
- Preserve legacy/dissolved/superseded-body context with clear warnings when sourced.
- Do not imply an authority conducts an exam merely because an exam appears in the same family or legacy relation.

Deliverables: profile contract, profile template, verified/research-added/legacy/URL-missing fixtures, relation tests.

Exit gate: no false official or conducting-body claims; all relationships trace to supported edges.

### B2G-4.4 — Exam and post detail experience
**Goal:** expose exam-family and post information without mixing family-level and cycle-specific facts.

Scope:
- Render supported exam identity, stage/subject/syllabus mapping and post details.
- Separate exam-family-level facts from cycle-specific dates, eligibility, scheme, result, vacancies and conducting authorities.
- Use explicit “Not mapped yet” / “Not published” states for missing mappings.
- Link to syllabus only when the mapping and source contract support it; B2G-7 owns deeper learning handoff.
- Do not populate unsupported source URLs or revive compatibility-only authority edges as verified.

Deliverables: exam/post detail contract, family-vs-cycle fixtures, source and relationship tests, generated route verification.

Exit gate: no family/cycle conflation; no unsupported authority, syllabus, stage, subject or eligibility assertions.

### B2G-4.5 — Shared detail states, policy, saved and not-found behavior
**Goal:** make cross-route states consistent without pre-empting later B2G workstreams.

Scope:
- Reuse shared policy/disclosure components and route shell.
- Define empty, missing, unavailable, retired, conflict, stale-source and not-found presentation.
- Ensure saved-item affordances are only exposed if the existing supported persistence behavior is verified; otherwise document/defer rather than simulate persistence.
- Ensure offline claims are not made here; B2G-8 owns actual PWA/offline verification.
- Preserve accessible breadcrumbs, related links and return paths.

Deliverables: shared state matrix, reusable components, route-state fixtures and interaction tests.

Exit gate: no fake persistence/offline claim; every state is understandable and keyboard accessible.

### B2G-4.6 — Cross-route integration, exact-SHA validation and qualified seal
**Goal:** verify the full hub-to-detail journey.

Required:
- Test every canonical hub result type through to its detail route and back.
- Validate generated route count, uniqueness, canonical hrefs, metadata, sitemap inclusion/exclusion and no dangling relations.
- Run all relevant B2G-3 and existing Jobs regression suites.
- Run controlled generation only in a safe checkout and preserve frozen data/NUMBERS.
- Verify keyboard, responsive and no-JS route access; mark unrun browser/device checks honestly.
- Inspect exact candidate SHA, clean worktree and full diff; conduct bounded review.
- Update current state, roadmap, acceptance gates and session report; obtain owner acceptance.

Exit gate:
- B2G-4 SEALED only after explicit owner acceptance.
- B2G-3 contracts and all B2G-2 design-system contracts remain valid.
- Handover identifies B2G-5 as next planned workstream.

## 6. Downstream map through B2G-9

| Workstream | Purpose | Dependency |
|---|---|---|
| B2G-5 | Watchdog Tier 1 architecture and safe source-diff/notice workflow | B2G-1 data contracts; B2G-3/4 reader/display contracts; separate cost/security/owner gate before any live resource |
| B2G-6 | Watchdog Tier 2 corroboration and external monitoring strategy | B2G-5; GitHub Actions remains prohibited unless owner explicitly changes the zero-cost stop |
| B2G-7 | Official syllabus and learning handoff | B2G-3/4 exam-family identity and verified mappings |
| B2G-8 | PWA, saved state and offline behavior | B2G-3/4 route contracts; actual browser/device/offline evidence required |
| B2G-9 | End-to-end QA, performance, accessibility, security and release-readiness | B2G-3…8; production deployment remains separately gated |

These are sequencing plans, not authorization to create infrastructure, spend money, change databases, enable automation, deploy or publish.

## 7. Standard status vocabulary

- **NOT STARTED:** no implementation work has begun.
- **IN PROGRESS:** bounded work underway; no acceptance implied.
- **TECHNICAL PASS — OWNER ACCEPTANCE PENDING:** defined technical gates passed, but no owner seal.
- **SEALED WITH QUALIFICATIONS:** owner explicitly accepted; residual limitations remain visible.
- **BLOCKED:** a named prerequisite or safety condition prevents continuation.
- **DEFERRED:** deliberately postponed; not complete or accepted.

Never use “complete” without naming the scope and whether owner acceptance occurred.

## 8. Session-to-session relay protocol

Every senior session must:
1. Read `ApexjobmasterGPT.md`, `CURRENT_STATE.md`, `MASTER_ROADMAP.md`, `ACCEPTANCE_GATES.md`, this plan, B2G-0 blueprint adoption, Session 211 and the latest session report.
2. Verify current branch, HEAD, upstream, status and divergence before edits; inspect local/remote histories carefully because Session 211 records a local-only application commit and a separate docs-only remote history.
3. Identify the first unchecked sub-milestone and its exit gate. Do not skip ahead or repeat sealed gates without a reopening trigger.
4. Work only within that sub-milestone's allowlist. If scope changes, record the reason and owner decision before proceeding.
5. At session end update all required control records, evidence references, exact SHA and next action. Never leave “what next?” implicit.
6. If owner must run Termux commands, provide a single safe, copy-pasteable command block, explain expected result briefly, and wait for output before claiming a pass.

## 9. Immediate next action

**Start B2G-3.1 only:** inspect and document the existing Jobs hub/search implementation and its dependencies. Do not implement hub/search changes until the B2G-3.1 audit, route/data contracts and acceptance matrix are recorded. No tests/generators/production operations are required merely to create this plan.


## Session 235 status update — 2026-12-06

B2G-4.3 Authority Profiles has passed its defined technical exit gate. The implementation and exact-candidate evidence are recorded in `docs/b2g/B2G-4.3_AUTHORITY_PROFILE_CONTRACT.md` and Session 235 report. Final Actions run 47556941873 SUCCESS on source candidate `6159ff6f85ddf1abf49a73e833bb6976b6877eb5`; generated output advanced PR #15 to `938cfb432a37c0977dac341443a36e18d65904ad`. The 2,419 profile assertions cover 268 routes and all specified identity/contact/relationship populations. Full regressions, Jobs/Life generation, 13,843-link/688-route parity, frozen-input and diff checks passed.

Current sequence: B2G-4.1 qualified closure; B2G-4.2 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; B2G-4.3 TECHNICAL PASS; **B2G-4.4 IN PROGRESS**; B2G-4.5 and B2G-4.6 remain NOT STARTED. Overall B2G-4 is not closed. B2G-4.6 still requires explicit owner acceptance before the overall B2G-4 seal and B2G-5. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. Carry forward Session 234's browser/device/live HTTP and snapshot atomicity qualifications.


## Session 236 status update — 2026-12-06

B2G-4.4 Exam/Post Detail passed its technical exit gate. B2G-4.4 TECHNICAL PASS. Actions run 47559031311 SUCCESS on source candidate aaef783f772295e2b1c301867fae5015756ab8f8; generated output head at acceptance f82d3c9d31e7b40f01bf2435ed69bb0a3dea144f. PR #15 OPEN/DRAFT/UNMERGED. B2G-4.4 suite: 6,531 assertions across 35 exam-family and 348 post routes; B2G-4.3 regression 2,419 assertions; 124 Node tests + 33 M2B + 10 B2G-4.2 fixtures; token contract 65 tokens/10 status pairs/min contrast 8.45:1; Jobs 688 pages; Life 38 pages/30 rules/8 windows; 13,843 links zero broken/missing; 688 expected/generated/sitemap routes; seven notice fragments; ten frozen snapshot artifacts exact before/after; protected canonical inputs unchanged; diff-check PASS. Artifact 15948774199, SHA-256 206e2a5b526f3279e44fa4548ea854dcc589b2e30a05fda998459a327fbd4afb. Full report: docs/project-control/session-reports/SESSION-2026-12-06-236-senior-B2G4-4-exam-post-detail-technical-pass-and-B2G4-5-handover.md. The 6,531 assertions cover 35 exam-family and 348 post routes. Current sequence: B2G-4.1 qualified closure; B2G-4.2 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; B2G-4.3 TECHNICAL PASS; B2G-4.4 TECHNICAL PASS; B2G-4.5 IN PROGRESS; B2G-4.6 NOT STARTED. Overall B2G-4 is not closed; 4.6 requires explicit owner acceptance before B2G-5. B2F G-11 remains deferred. Carry forward Session 234's manual/browser/live HTTP and snapshot atomicity qualifications.


## Session 238 status update — B2G-4.6 technical pass; owner acceptance pending (2026-12-06)

B2G-4.6 cross-route integration passed its exact-candidate technical gate. Actions run 47562112030 (run #35) SUCCESS on source candidate `4fd62816115788a4e20cbd353144bf002e9b3916`; generated-output/current branch HEAD `71008b781c8cf5ff33c050db32268fd39a07b303`. The integration suite passed 7,727 assertions across 658 detail routes, 662 search results and 732 sitemap paths. Route reconciliation passed 688 expected/generated/sitemap routes and seven notice fragments; 13,843 internal links had zero broken/missing. Existing regressions, Jobs→Life generation, ten frozen snapshot hashes before/after, protected inputs and diff-check passed. See Session 238 report.

**B2G-4.6 TECHNICAL PASS WITH QUALIFICATIONS — OWNER ACCEPTANCE PENDING.** Overall B2G-4 remains open until explicit owner acceptance. Manual browser/device/keyboard/screen-reader/200% zoom/live HTTP/Cloudflare checks remain unrun; snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. If accepted, seal B2G-4 with qualifications and proceed to B2G-5. B2F G-11 remains deferred.
