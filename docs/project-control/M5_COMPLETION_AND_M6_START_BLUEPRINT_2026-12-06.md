## Session 481 governance update — D-B2G-037

The project owner is the sole final reviewer and acceptance authority for Apexia milestone/sub-milestone reviews and M5 acceptance. No second human reviewer, external senior or GitHub reviewer is to be requested or made a prerequisite unless the owner explicitly changes this policy. This supersedes earlier second-person/independent-review wording in this forward plan. Owner-only review is not independent peer review and must not be labelled as such.

This changes reviewer multiplicity only. It does not waive evidence, test, security/privacy, manual verification, production safety, denominator, residual-risk or explicit owner-acceptance requirements. For any future gate in this blueprint, record the owner's review outcome and qualifications. B2G-9.5 is owner-only technical review and finding disposition under D-B2G-037.

---

## Session 270 addendum — B2G-6 documentary package and B2G-7 readiness (2026-12-06)

This addendum supersedes the older checkpoint above for B2G-6 status only. B2G-6.1–6.8 are COMPLETE WITH QUALIFICATIONS at documented scope. B2G-6 overall is READY FOR OWNER DESIGN REVIEW WITH QUALIFICATIONS, NOT OWNER-ACCEPTED and NOT RUNTIME-READY; no independent senior review was available and owner design acceptance is pending. The complete B2G-6.8 audit/handoff is `docs/b2g/B2G-6.8_STRATEGY_ACCEPTANCE_AND_B2G7_HANDOFF_2026-12-06.md`. B2G-7 readiness 7.0 remains BLOCKED pending M5 B5/R5 source/denominator reconciliation, exact 21-lead register verification/disposition, syllabus coverage denominator/schema, detailed B2G-7 plan and separate owner acquisition-scope approval. No syllabus collection or runtime activity is authorized. M5 remains NOT ACCEPTED; separate M6 remains CLOSED / NOT ELIGIBLE.

# Apexia M5 Completion Roadmap — B2G-5/6 through M5 Acceptance and M6 Start

**Roadmap type:** Senior-agent continuation blueprint / dependency-aware delivery contract  
**Prepared:** 2026-12-06  
**Repository:** `eduapexia-hub/apexia`  
**Target branch:** `senior/b2g-1-data-foundation-2026-12-01` (PR #15, OPEN / DRAFT / UNMERGED)  
**Baseline:** Senior Session 260; B2G-5 owner-approved SEALED WITH QUALIFICATIONS under D-B2G-019  
**Overall target:** Complete all applicable M5 work and acceptance evidence, obtain explicit owner acceptance of M5, then prepare the separate M6 kickoff—without silently waiving gaps or starting M6 early.

## 0. Status truth and rules

This is a forward roadmap, not a declaration that downstream packages are approved, completed, or technically feasible. It distinguishes:
- **Repo-established package/contract:** named in current roadmap or accepted plan.
- **Proposed execution decomposition:** detailed work items to make the path actionable; future senior must reconcile with live repo/control docs and obtain any required owner gate before implementation.
- **Qualified / blocked:** unresolved evidence remains a real gate, not “done” by roadmap inclusion.

At each takeover, read `ApexJobMasterGPT.md`, `docs/project-control/README.md`, `CURRENT_STATE.md`, `MASTER_ROADMAP.md`, `WORK_REGISTER.csv`, `ACCEPTANCE_GATES.md`, `DECISIONS.md`, `BLOCKERS.md`, `EVIDENCE_INDEX.md`, the B2G plans, and latest indexed session report. Verify live GitHub branch, PR, HEAD, status and exact file state. Do not rely on this document alone if live control records have advanced.

Hard constraints:
- $0 only; no payment method, paid services, hidden future charges, billing changes or resource provisioning.
- No production/main changes, live DB/schema/migration/secret/deployment changes, canonical-data edits, PR merge/close or branch-ref force update without separate owner approval.
- B2F G-11 remains DEFERRED / OPEN / NOT SEALED. Preserve all criteria; do not claim backup/restore completed.
- B2G work packages are additive product/work tracks, not the separate repository M6 milestone.
- M6 remains CLOSED / NOT ELIGIBLE until explicit owner acceptance of M5.
- No Actions dispatch/workflow for B2G-6 Tier 2 unless separately approved. No recurring runtime, network crawling, source fetch, Worker/Cron, DB, secrets, account/billing or deployment within B2G-6 design scope.
- Keep prior qualifications, protected/frozen artifacts, evidence provenance and historical reports intact. Append dated corrections; do not rewrite history or inflate counts.

## 1. Current checkpoint

- B2G-4: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; retain all five limitations: physical Android/browser validation absent; manual keyboard/screen-reader validation absent; 200% zoom/reflow absent; live HTTP/Cloudflare preview absent; snapshot atomicity `NOT_PROVEN_NON_ATOMIC`.
- B2G-5: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS, offline-only, D-B2G-019 / Session 260. 5.1 closed under offline-only boundary; 5.2 and 5.4 offline contracts PASS; 5.8 offline vertical slice accepted. 5.3 is policy/threat model, not production-safe; 5.5 is offline simulation, not live DB atomicity/durable recovery; 5.6 lacks auth/durable audit/publication integration; 5.7 account/workload headroom unverified.
- B2G-6: NEXT, NOT STARTED. Watchdog Tier 2 walled-host/corroboration strategy; read-only repo inventory/design only.
- B2G-7: syllabus handoff / official syllabus evidence package (named in existing B2G roadmap; exact task plan to be written after 6).
- B2G-8: PWA/offline experience (named in existing B2G roadmap; scope/limits must be verified against existing app and user-facing claims).
- B2G-9: final Jobs product QA / integration package (named in existing B2G roadmap; not an M5 owner-acceptance substitute).
- M5 source/evidence work: B0 historical baseline recovered with qualifications; B1.1–B1.6 sealed complete with qualifications; B2 identity reconciliation remains open/in progress with unresolved identity/family/route disputes; B3 not ready/not started; B4 partial; B5 open; B6 partial; B7 open; B8 persistence blocked/partial; B9 integration/regression not started; B10 M5 owner acceptance not started; B11 M6 proposal closed/not eligible.
- PR #15 remains OPEN / DRAFT / UNMERGED. Current exact branch/head and acceptance evidence must be rechecked live on takeover; Session 260 tested candidate `21ec9003344850449e4404916c446fd9609caae4`, Actions run 47633450799 / run 112 SUCCESS, 77/77 Python tests, configured acceptance PASS; generated output `e392d16c78b32fd992b85df31c332db44a3fb42c`. This does not mean PR merged or M5 accepted.

## 2. Dependency map — parallel product and M5 evidence tracks

```text
B2G-5 qualified seal
  └─ B2G-6 Tier 2 strategy (read-only; separate approval before runtime)
       ├─ B2G-7 syllabus evidence/handoff (must reuse M5 B5 evidence and close topic/cycle gaps)
       ├─ B2G-8 PWA/offline UX (must preserve truthful static-snapshot/live-source disclosures)
       └─ B2G-9 Jobs end-to-end product QA (route/data/accessibility/performance integration)
             └─ B2G product track completion report (does not alone accept M5)

M5 evidence foundations:
B0 historical baseline qualified ─┐
B1 source discovery qualified ───┼─> B2 identity/host/route/family reconciliation
                                 │       ├─> B3 recruitment-role taxonomy and route map
                                 │       ├─> B4 exam inventory/cycle content completion
                                 │       │       └─> B5 official syllabus hierarchy + topic crosswalk
                                 │       └─> B6 reader-family assignment, captures, pagination and freshness
                                 │               └─> B7 classifier labelled ground truth / error metrics
B2 + B4 + B5 + B6 + B7 ────────────────> B8 approved persistence contract + validation integration
B8 ───────────────────────────────────> B9 integrated exact-candidate regression, security/ops and evidence review
B9 ───────────────────────────────────> B10 gate-by-gate M5 acceptance report + explicit owner acceptance
B10 ──────────────────────────────────> B11 separate M6 scope/architecture/cost proposal and approval
```

The additive B2G product track and M5 evidence track must cross-check shared data/reader/syllabus/source contracts but must not be conflated. Work may parallelize only after source populations, artifact ownership and acceptance criteria are partitioned; senior-only adjudication/contracts/security/integration/acceptance remain senior accountable.

## 3. B2G continuation packages (current stage through B2G-9)

### B2G-6 — Watchdog Tier 2: walled-host and corroboration strategy
**Status:** NOT STARTED; design-only, read-only.  
**Required sequence / deliverables:**
1. Repository-only inventory of existing workflows, capture harnesses, source/host registries, archive references and provenance contracts; record exact paths and current behavior.
2. Define host-admission and walled-host policy: identity/ownership proof, canonical exact-host rules, redirect/path constraints, URL normalization, review/expiry/revocation, unknown-host treatment. No allowlist populated by assumption.
3. Define corroboration semantics: primary vs independent secondary evidence, source independence, syndication/duplicate content, publisher ownership, timestamps/hashes, conflicting evidence, stale archive and withdrawal handling. Secondary evidence cannot silently override first-party authority.
4. Threat model SSRF/DNS rebinding, redirects/private IPs, hostile HTML, prompt injection/untrusted source text, poisoned archives, source compromise, rate limits and denial-of-service; reuse B2G-5.3 findings but label them policy-only.
5. Zero-cost feasibility comparison based on public documentation only. Published free limits do not prove account-specific headroom.
6. Decision package with alternatives, residual risks, dependencies, explicit owner decisions and a future acceptance contract.
**Exit:** all design deliverables reviewed, strategy readiness distinguished from runtime readiness, blocker/approval list current. No Actions, schedule, network request, fetch, runtime, DB, secrets, deployment or spend. A design completion cannot authorize execution.

### B2G-7 — Official syllabus handoff and coverage closure
**Status:** named in roadmap; exact detailed contract to be authored before work.  
**Inputs:** M5 B5 21-row starter lead list (not complete syllabus coverage), B4 exam/cycle inventory, B2 route/authority identity resolutions, issuer documents.
**Submilestones:**
- 7.1 reconcile source lead register to all in-scope exams and recruitment cycles; identify duplicate, expired, superseded, inaccessible and missing official sources.
- 7.2 inspect issuer syllabus/scheme pages and files; capture version/date, exam/cycle, stage/paper, exact official wording, language, URL, page/section evidence and retrieval date.
- 7.3 build normalized subject/topic/subtopic hierarchy without rewriting official meaning; maintain exact wording alongside editorial labels/translations.
- 7.4 coverage matrix: every exam/cycle/stage × syllabus availability × topic extraction × evidence quality; label partial/missing/unpublished/blocked explicitly.
- 7.5 handoff crosswalk to the syllabus/learning engine; preserve separation between authority identity, recruitment role, exam route, cycle and syllabus content.
- 7.6 adversarial duplicate/version/unsupported-topic and broken-evidence checks; independent senior review and exact-candidate tests.
**Exit:** coverage denominator and exclusions explicit; every populated topic traceable to issuer evidence; unresolved gaps have disposition and smallest next action; owner decision sought only for irreducible scope or canonical changes.

### B2G-8 — PWA and offline experience
**Status:** named in roadmap; define from existing app inventory, not greenfield assumptions.  
**Submilestones:**
- 8.1 inventory current manifest, service worker/cache, installability, offline routes, asset budgets and fallback behavior; verify claims against actual source.
- 8.2 contract for offline scope: exactly what can be cached/read, freshness timestamp, snapshot notice, stale-state treatment, network-required actions and unavailable content.
- 8.3 implement reuse-first manifest/cache/update UX only after scope and security review; avoid caching private/secret or mutable review data.
- 8.4 graceful offline/poor-network states, retry/update controls, storage failure and cache-version migration behavior; no false “live/always current” claims.
- 8.5 Android-first manual install/update/offline smoke checklist plus browser automated checks; keyboard/screen-reader/zoom coverage recorded as done or qualification, never assumed.
- 8.6 performance, cache correctness, asset integrity, no-JS fallback and route regression; exact candidate evidence.
**Exit:** documented, tested offline behavior matches product claims; freshness/data/security limits visible; any unrun device/manual checks explicitly qualified; no paid hosting or new runtime without owner approval.

### B2G-9 — Jobs product integration and final QA
**Status:** named in roadmap; exact acceptance matrix must be assembled from B2G-2 through B2G-8 contracts.  
**Submilestones:**
- 9.1 inventory/trace all product surfaces: hub, unified search, authority/exam/post/vacancy/notice details, syllabus handoff, reader/capture, saved states, PWA/offline and shared navigation.
- 9.2 reconcile route/data denominators and linkages against canonical/static snapshot and generated output; preserve unresolved identity/cycle edges and qualified notice-vacancy joins.
- 9.3 UX truthfulness review: unknown/not published/partial/conflicting/stale/expired states, source evidence and snapshot freshness; no inferred role/exam/syllabus or false persistence/offline/live claims.
- 9.4 cross-surface mobile/responsive/accessibility/performance/security and no-JS checks; distinguish automated from manual/device checks.
- 9.5 exact-SHA clean candidate build/regression; generated outputs compared; protected/frozen artifact hashes unchanged; route/sitemap/internal-link parity and domain-specific assertions.
- 9.6 independent senior review, defect disposition, owner-facing qualifications, full product-track report and B2G acceptance decision.
**Exit:** all B2G scope gates pass or receive explicit owner-qualified dispositions; B2G product completion must not be represented as M5 acceptance or M6 eligibility.

## 4. M5 legacy work packages — exact remaining work and gates

This section preserves the established R0–R11/M5 work register. The current senior must recheck each row against live records and not treat this synthesized plan as replacing original acceptance criteria.

### R0 — Project controls and reproducibility
- Maintain master instructions, roadmap, work register, evidence index, blockers, decisions, acceptance gates, current state, session log and indexed reports.
- Pin exact candidate SHA, test inputs, outputs, versions, commands/workflows and protected artifact hashes.
- Reconcile branch/PR/commit chronology without overwriting historical findings.
- **Exit:** controls complete and consistent; final candidate reproducible and every claimed result source-linked.

### R1 — Official source-universe discovery (B1.1–B1.6 sealed with qualifications; residuals remain)
- Preserve 495-observation ledger and all 13 known-gap rows, 232 primary directory candidates, 105 secondary IGOD observations, 15 shared routes, 40 PSU/SPSE routes, 232 first-pass identity crosswalk and 24 alias/shared-host/non-merge register.
- Close or disposition PC-B-001: IGOD rows not individually exposed, incomplete Panchayat enumeration, non-exhaustive Finance PSU census and unmatched identity observations.
- Close or disposition PC-B-005 central-government scope decision; keep central employers/routes a separately defined denominator.
- **Exit:** no unsupported global “all sources” claim; source universe and excluded/unknown populations explicit and owner-approved where scope cannot be evidenced.

### R2 — Authority identity, host, route and historical family reconciliation (B2 IN PROGRESS)
- Reconcile 268 current authority records, 145 P4 hosts and 62 reconstructed M5 assignments as distinct populations; do not force slug equivalence.
- Recover/disposition original 13 family + 2 listing decisions; separately resolve 19 literal historical-parser/M5 family label differences and seven public-label differences.
- Complete 54 non-corpus identity audit (32/54 previously reviewed, 22 remaining per Session 34; recheck current status), and 268-row legal identity/source review.
- Resolve high-risk M5-FA-023 MAKAUT/Murshidabad host identity, shared hosts, aliases, merged/renamed/closed entities and official domain ownership.
- Build evidence-backed canonical identity, host, route and non-merge decisions with source URLs/date, role, conflict status and explicit owner approval for canonical mutation.
- **Exit:** each in-scope row gets a supported disposition; no ambiguous alias/host promoted; exact approved diff and rollback plan reviewed.

### R3 — Recruitment role taxonomy and route ownership
- For every verified org/route, classify as direct competitive exam conductor, direct non-exam recruiter, notice publisher, application/exam vendor, shared route, historical/closed or unresolved.
- Identify actual conducting/selecting body and linked exam/post/cycle; avoid inferred roles from name, notices, membership or vendor.
- Complete cycle-specific role taxonomy and exact edge diff; preserve current 59 conducting edges as historical state until approved changes.
- **Exit:** role labels/edges have first-party evidence, cycle scope and owner review under D-B2G-037; owner approves canonical change where required.

### R4 — Competitive exam inventory, source and cycle content
- Complete 35-exam semantic review and exam/route/cycle denominator; resolve F03 high findings, including PSC-linked cycle/title/scope and MVI Technical 18/2024 where actual scheme/occurrence remains unverified.
- Inspect official notification, scheme, post eligibility, age/qualification, selection stages, paper pattern, language and date only when supported; distinguish indicative/tentative calendar from confirmed occurrence.
- Capture source provenance/version/freshness and unsupported/unpublished/blocked states.
- **Exit:** every exam/cycle row has evidence-backed scope or an explicit unresolved/owner disposition; no cycle conflation or invented scheme.

### R5 — Official syllabus hierarchy and syllabus-engine handoff (B5 OPEN)
- Upgrade 21 syllabus-source leads to a complete exam/cycle/stage/paper/topic/subtopic evidence matrix.
- Exact issuer wording, source page/file reference, language/version, capture date and editorial normalization; no inferred topic fill.
- Reconcile missing syllabus/topic populations; distinguish “subjects only”, “topics missing”, partial, unpublished and inaccessible.
- Handoff versioned crosswalk to B2G-7 / syllabus engine with source links and test fixtures.
- **Exit:** coverage and omissions visible; populated syllabus content source-backed; no false completeness.

### R6 — Reader family assignment, captures, pagination and freshness (B6 PARTIAL)
- Reconcile all 62 host outcomes with family, page structure, reader, pagination, terminal state, date/freshness, archive/live status and explicit unsupported disposition.
- Preserve four verified WordPress profiles and three non-reader/open states; complete S3WaaS Alipurduar/Bankura pagination; WBCSC remains partial until ASP.NET pages 2–4 and terminal state proven; inspect both NIC endpoints; archive/browser-only boundaries through evidence.
- Reconcile historical archive counts 89/93/96, live-route snapshots, third-method treatment of live-failed hosts and freshness.
- Do not emit cards from incomplete pagination; reuse existing M5 family_reader and Stage1/Stage2 contract.
- **Exit:** every assignment has reproducible capture/reader state or explicit bounded failure; completeness/empty/error/partial states are correctly distinguished; source/capture hashes and evidence preserved.

### R7 — Classifier ground truth and quality (OPEN/BLOCKED)
- Recover/disposition historical 127 titleless and 1,180 unclassified populations; define denominator and representative stratified sample across source/family/cycle/status.
- Obtain independently labelled real notices; keep label guidelines, adjudication disagreements and uncertain/unclassifiable examples.
- Measure per-class precision/recall, confusion matrix and error analysis only where sample size/labels support; do not infer high accuracy from synthetic tests.
- Define threshold, abstention and human-review path; no auto-publication from uncertain classifier output.
- **Exit:** real labelled sample, reproducible metrics and error bounds; otherwise explicitly remain BLOCKED/PARTIAL and gate classifier-dependent release.

### R8 — Stage 1 / Stage 2 persistence (PARTIAL; owner-approved contract and validation migration exist)
- Recheck deployed schema/migration ledger read-only only through separately authorized connection; no production access/writes in current plan.
- Preserve immutable Stage 1 capture and additive Stage 2 enrichment semantics, provenance, source/capture identity, revision hashes, idempotency and correction/supersession.
- Complete student/owner JWT and service-role REST write/read-back evidence only in approved non-production validation; enforce RLS, role boundaries, no anonymous write, no leakage.
- Validate transaction/batch atomicity, concurrent retries, crash-before/after commit, durable audit, rollback/recovery, duplicate prevention and visibility.
- Keep current verified anonymous PostgREST published/draft row filter and Stage1/Stage2 denial as narrow evidence only; it does not prove authenticated writes or durable recovery.
- **Exit:** owner-approved persistence contract plus non-production integration, security and recovery evidence; live DB atomicity/durability proven or remains a non-waived blocker/qualification.

### R9 — Integrated exact-candidate QA, regression, security and operational boundary
- Run final clean-checkout candidate build and all applicable M5/B2G suites on exact SHA.
- Include existing M2B/M3/M4/Jobs/Life readers, route/feed/sitemap/link, classifier, persistence, data contracts, source freshness and frozen snapshot/hash checks.
- Review threat/security/privacy, hostile source content, source transport, account/operational limits, error/stale/partial behavior and user-facing claims.
- Reconcile actual external consumer inventory and ensure generated consumers do not silently depend on changed fields/roles/routes.
- Browser/Android/accessibility/manual HTTP/Cloudflare preview gates are completed only if separately authorized and available; otherwise record qualification and residual risk.
- Independent senior review must be real and documented; self-review cannot be called independent.
- **Exit:** exact candidate results reproducible; no unreviewed blocker; each gate PASS/PARTIAL/FAIL/NA with evidence and owner-approved exception if any.

### R10 — M5 gate-by-gate acceptance and explicit owner decision
- Assemble a single M5 acceptance matrix mapping every legacy 23-Nov A–P obligation, B0–B8/R0–R9 deliverable, M5 G-01…G-13, B2F G-11 and all qualified B2G outcomes to evidence.
- For each gate: scope, denominator, criteria, exact source/candidate, evidence link, test result, sole-owner review outcome under D-B2G-037, residual limitation, severity, risk, disposition and required owner decision.
- Verify no hidden criteria dropped; no denominator substitution; no “complete” from a documentation-only/offline prototype.
- Present final acceptance report with explicit PASS/PARTIAL/FAIL/NOT APPLICABLE and why; preserve all non-waived blockers and qualifications.
- Obtain explicit owner acceptance of M5; record decision in DECISIONS, acceptance gates, current state, roadmap, work register, session log and report.
- **Exit:** M5 is owner-accepted only when owner says so and the repository records the exact accepted candidate and qualifications. Senior agent cannot self-seal M5.

### R11 — Separate M6 proposal / start gate (currently CLOSED / NOT ELIGIBLE)
- Begins only after explicit M5 owner acceptance recorded at R10.
- Draft distinct M6 scope, architecture, dependency map, threat model, zero-cost feasibility, data/runtime boundaries, deployment/rollback, acceptance criteria and risk register.
- Reconcile B2G-0 Worker/Cron ideas with M5 v2 placing scheduling/Worker/Cron in M6/M7; no runtime scope silently inherited from B2G.
- Obtain separate explicit owner approval to begin M6. Until then, read-only proposal prep only after M5 accepted; no implementation/runtime/provisioning.
- **Exit:** owner authorizes M6 kickoff and its scope/cost/safety contract; only then mark M6 started.

## 5. Hard acceptance criteria for “perfect build” (quality, not perfection claims)

No agent should promise literal perfection. Aim for evidence-backed high quality with these gates:
- Traceability: every public factual claim, source, exam, cycle, role, syllabus topic and classified notice links to first-party evidence or explicit uncertainty.
- Identity integrity: no accidental merge, alias promotion, slug-based legal identity or cross-cycle edge.
- Completeness honesty: denominators, inaccessible/unknown/partial/empty/error states and exclusions are visible; no unsupported exhaustive coverage claim.
- Reader reliability: pagination/terminal states, capture freshness and source changes validated; incomplete fetches do not produce publishable cards.
- Data correctness: stable IDs, canonical schemas, immutable capture provenance, additive enrichment, idempotency, no destructive overwrite, approved corrections and rollback.
- Security/privacy: least privilege, RLS/roles, no secret exposure, SSRF/DNS/redirect/hostile content controls, safe source links and no public/private data leakage.
- UX: phone-first, fast search, clear actions, accessibility, no-JS fallback, truthful stale/offline/live/persistence status, bilingual support only when verified and quality-reviewed.
- Engineering: reuse-first, exact-head clean build, reproducible tests, route/sitemap/link parity, frozen artifact protection, owner-only review under D-B2G-037 and documented known limitations.
- Operations: workload/account limits proven for actual account before runtime; failure/monitoring/recovery and retention are designed; no paid or hidden-charge path.

## 6. Immediate next-session task list (B2G-6 only)

1. Read master prompt and Session 260 / D-B2G-019; verify live repo, branch, PR and exact HEAD.
2. Read B2G-0 blueprint, B2G-5 architecture review, B2G-5.3 threat model, B2G-5.7 capacity matrix and existing B2G-6 handover.
3. Perform read-only repository capability inventory; no Actions dispatch, network or source fetch.
4. Draft host admission policy, corroboration independence/evidence matrix and threat-model delta.
5. Reconcile B2G-0 Tier 2 proposal with current zero-cost stop and M5 v2 runtime boundary.
6. Record alternatives, blockers, future approval requirements and design-only acceptance criteria.
7. Update control centre and create dated session report; exact branch/SHA and changed files; commit on approved PR branch only.
8. Stop at B2G-6 design checkpoint; ask owner before any execution path.

## 7. Session completion and handover checklist

- [ ] Exact repo/branch/HEAD/PR state verified; working tree or remote diff accounted for.
- [ ] Deliverable and status accurately stated (not overstated).
- [ ] Tests/commands/workflow run IDs, candidate SHA, generated output SHA and artifact links recorded when applicable.
- [ ] Evidence index, blockers, decisions, acceptance gates, current state, work register, roadmap and session log updated only where meaningful.
- [ ] New dated senior report added and indexed.
- [ ] Independent review result distinguished from self-review.
- [ ] Owner decision/approval gates and next single action are explicit.
- [ ] No production/main/DB/secrets/deployment/billing/paid resource/merge action occurred without approval.
- [ ] B2F G-11 remains deferred; M5 remains NOT ACCEPTED until owner acceptance; M6 remains CLOSED.

**End state sought:** a coherent, evidence-backed M5 acceptance package and explicit owner decision, followed by an approved separate M6 kickoff—not a premature seal based on roadmap completion.

## Session 262 addendum — B2G-6 detailed delivery plan

B2G-6 gates 6.1–6.8 and B2G-7 readiness gate 7.0 are decomposed in `docs/b2g/B2G-6_SUBMILESTONE_DELIVERY_PLAN.md`. 6.1 bootstrap/scope; 6.2 read-only capability inventory; 6.3 host admission/URL boundary; 6.4 corroboration independence/evidence model; 6.5 threat/abuse review; 6.6 strict $0 workload/feasibility; 6.7 alternatives/decision package; 6.8 strategy acceptance and handoff; 7.0 B2G-7 syllabus denominator/evidence readiness. All are NOT STARTED. This is design documentation only and does not authorize Actions, recurring runtime, network fetch, live DB, secrets, deployment, billing, canonical data changes or M6.


## Session 264 addendum — B2G-6.2 inventory complete with qualifications

B2G-6.2 read-only repository capability/evidence inventory is COMPLETE WITH QUALIFICATIONS. Deliverable: docs/b2g/B2G-6.2_REPOSITORY_CAPABILITY_AND_EVIDENCE_INVENTORY_2026-12-06.md; Session 264 report is indexed in the project-control archive. B2G-6.3 walled-host admission/URL-scope policy is next. This does not change M5 acceptance criteria or M6 eligibility. M5 remains NOT ACCEPTED; B2F G-11 remains DEFERRED / OPEN / NOT SEALED; separate M6 remains CLOSED / NOT ELIGIBLE until explicit M5 owner acceptance. No runtime/Actions/network/DB/secrets/deployment/billing/production authority is added.


## Session 274 addendum — B2G-7/8/9 and M5 R0 detailed decomposition (2026-12-06)

The detailed submilestone contract is published at `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`. It decomposes B2G-7.0–7.7, B2G-8.0–8.6, B2G-9.0–9.6 and M5 R0.1–R0.7. This supplements the existing R0–R11 blueprint and does not alter its acceptance criteria or dependencies. B2G-7.0 remains entry-gate-not-met; B2G-8/9 are planned, not started; R0 remains continuous. B2F G-11 deferred; M5 not accepted; M6 closed pending explicit owner acceptance. Session report: `docs/project-control/session-reports/SESSION-2026-12-06-274-senior-B2G7-B2G9-M5R0-roadmap.md`.
