## Session 481 governance supersession — D-B2G-037 (12 December 2026)

For current and future acceptance gates in this blueprint, the project owner is the sole reviewer and final acceptance authority. No second reviewer is required or to be requested. Owner review is not independent peer review. D-B2G-037 supersedes earlier proposed 9.5 language requiring another senior/reviewer. Historical review statements remain historical records; they do not create a new second-person prerequisite. This policy does not waive any source evidence, technical test, manual check, privacy/security safeguard or production gate.

The current 9.5 review target is tested source SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236` with Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) SUCCESS; see Session 480 and the owner-only review packet at `docs/project-control/reviews/B2G-9.5_OWNER_REVIEW_PACKET_2026-12-12.md`. Owner outcome remains pending.

---

# B2G-7 through B2G-9 and M5R0 — Detailed Submilestone Blueprint

**Prepared:** 2026-12-06 · **Owner-authorized planning scope:** Session 274  
**Repository:** `eduapexia-hub/apexia` · **Development branch:** `senior/b2g-1-data-foundation-2026-12-01` · **PR:** #15 (historically OPEN / DRAFT / UNMERGED; recheck live metadata before any later action)  
**Status:** ROADMAP / PROPOSED EXECUTION CONTRACT — NOT IMPLEMENTATION ACCEPTANCE

## 1. Purpose and governing rules

This document decomposes the remaining B2G-7, B2G-8, B2G-9 and M5 R0 work through the M5 acceptance boundary. It extends, and does not replace, the existing `M5_COMPLETION_AND_M6_START_BLUEPRINT_2026-12-06.md`, the B2G-0 architecture/roadmap, the B2G-6.8 handoff, the Session 273 inventory, or any accepted decision.

The user authorized preparation and repository publication of this roadmap. That approval is **not** approval for source acquisition, network requests, GitHub Actions dispatch, application/runtime implementation, canonical data changes, database/schema/auth/RLS/secrets changes, deployment, billing, paid services, PR merge/closure, or M6. Existing $0/no-payment constraints remain binding.

- B2F G-11 stays **DEFERRED / OPEN / NOT SEALED**. Do not schedule it inside this plan or weaken its gates.
- B2G-5 stays **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — OFFLINE ONLY** under D-B2G-019. Its live transport, DB atomicity/recovery, durable authenticated review/publication and account-headroom qualifications remain.
- B2G-6.1–6.8 retain their recorded documentary statuses and qualifications. B2G-6 is not the separate M6.
- B2G-7.0 is **CLOSED WITH QUALIFICATIONS — OWNER-DIRECTED SCOPE EXIT** under D-B2G-022. This is a bounded readiness/triage closure, not a denominator-completeness certification. B2G-7.1 is OPEN / IN PROGRESS for source-register and evidence-custody normalization only; later steps retain their own gates.
- B2G-8 and B2G-9 are downstream plans, not proof of product readiness.
- M5 remains **NOT ACCEPTED**. R0 documentation/reproducibility is a control workstream, not a substitute for R1–R9 evidence or R10 owner acceptance.
- Separate M6 remains **CLOSED / NOT ELIGIBLE** until M5 is explicitly accepted by the owner and the separate M6 approval gate is satisfied.

## 2. Reconciled starting point (Session 273)

The current verified documentary checkpoint is Session 273:

- 69 stable-ID B4C candidates are an inventory, not a frozen recruitment-cycle denominator.
- 21 exam families have at least one bounded verified recruitment candidate; 9 have review-required-only recruitment evidence; 3 have unresolved/unverified recruitment leads; 2 are represented only by eligibility-test candidates. Family presence does not prove family completeness.
- 16 recruitment candidates remain review-required and 9 recruitment leads remain unverified; framework, eligibility, promotion, limited-departmental, indicative, draft and lineage rows must retain distinct route types.
- B4C-006 WBCS 2025's April 2025 two-paper scheme is cancelled/superseded; Gazette Notification 695 + PSC Notice 2 govern. Preserve the historical candidate and append adjudications; never revive the cancelled scheme.
- B4C-016 recruitment advertisement and the separately inspected syllabus/scheme PDF must remain separate source roles. Shared URLs may represent multiple branch-specific advertisements and must not be deduplicated by URL alone.
- Retained issuer source bytes are sparse: WBCSC 27th SET 2025 (eligibility test) and WBSSC Rules 2025 (framework). Misc 13/2024, Forest 2018 and Fire Operator 2018 have historical inspection/transcription evidence but raw PDFs are not retained in the audited paths. Third-party issuer copies remain provenance-qualified.
- `exams.json` has 35 family rows and all 35 family-level `source_url` fields were null in the Session 272 snapshot; `syllabus_completeness.csv` is 0/35 topics; cycle-aware collections `exam_cycles[]` and `exam_cycle_authority[]` remain empty in the cited baseline. Recheck before treating these as current.
- The 21-row B5 academic curriculum/course-index starter is not recruitment-exam syllabus coverage without exact role/eligibility mapping.
- B4/R4 remains PARTIAL; B5/R5 OPEN; B2G-7.0 entry gate NOT MET. No external source acquisition was performed or authorized by the preceding sessions.

Primary continuity artifacts:
- `docs/b2g/B2G-7.0_EXISTING_SYLLABUS_EVIDENCE_INVENTORY_2026-12-06.md`
- `docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv`
- `docs/b2g/B2G-7.0_CYCLE_CANDIDATE_INVENTORY_SESSIONS100-120_2026-12-06.csv`
- `docs/b2g/B2G-7.0_FAMILY_TO_CYCLE_CANDIDATE_CROSSWALK_2026-12-06.csv`
- `docs/b2g/B2G-6.8_STRATEGY_ACCEPTANCE_AND_B2G7_HANDOFF_2026-12-06.md`
- `docs/project-control/M5_COMPLETION_AND_M6_START_BLUEPRINT_2026-12-06.md`
- Session 271, 272 and 273 reports in `docs/project-control/session-reports/`.

## 3. Dependency overview

```text
B2G-7.0 denominator/entry gate
  -> B2G-7.1 route/candidate adjudication
  -> B2G-7.2 official scheme/syllabus source inventory, extraction and transcription
  -> B2G-7.3 canonical hierarchy and normalization contract
  -> B2G-7.4 coverage denominator and gap matrix
  -> B2G-7.5 learning-engine crosswalk
  -> B2G-7.6 adversarial QA / review
  -> B2G-7.7 handoff and qualified package close

B2G-8.0 existing PWA inventory
  -> B2G-8.1 truthful offline contract
  -> B2G-8.2 cache/security design
  -> B2G-8.3 implementation (separate approval/gates)
  -> B2G-8.4 failure/update UX
  -> B2G-8.5 device/accessibility validation
  -> B2G-8.6 performance/regression/qualified close

B2G-7 + B2G-8 + existing B2G-2..6 contracts
  -> B2G-9.0 product surface/route inventory
  -> B2G-9.1 data/identity/route reconciliation
  -> B2G-9.2 truthfulness and state audit
  -> B2G-9.3 responsive/accessibility/security QA
  -> B2G-9.4 exact-SHA integration/regression
  -> B2G-9.5 owner-only technical review/defect disposition (D-B2G-037)
  -> B2G-9.6 B2G product-track disposition

M5 R0.1..R0.7 control/reproducibility runs continuously and gates R1..R9 evidence.
R1..R9 -> R10 evidence matrix + explicit owner acceptance -> R11 separate M6 proposal/start approval.
```

B2G product-track completion and M5 evidence acceptance are related but not interchangeable. Each B2G deliverable must identify which M5 R-work package it supports and which it does not close.

## 4. B2G-7 — Official syllabus evidence and learning handoff

**Purpose:** build a defensible, cycle-scoped, issuer-traceable syllabus evidence package and connect it to the learning engine without manufacturing coverage.

### 7.0 — Denominator readiness and entry gate (CLOSED WITH QUALIFICATIONS — D-B2G-022)
**Outputs:** reconciled route populations; candidate adjudication; cycle inclusion/exclusion register; source-role distinctions; denominator proposal; blocker disposition.  
**Work:**
1. Preserve the 69-row B4C register and existing nine-group overlay; extend adjudication append-only for every candidate, not by silently rewriting source rows.
2. Classify each row into explicit populations: open direct recruitment; limited departmental; promotion/selection; eligibility test; statutory/selection framework; indicative/deferred-syllabus notice; related lineage; draft; unresolved. Define which populations are in the recruitment syllabus denominator and maintain separate denominators for the others.
3. Resolve the 16 review-required recruitment candidates and 9 unverified leads. Record source authority, provenance, exact cycle, employer, recruiting/conducting body, post, grade/class/branch/district, notice lineage, status and unresolved reason.
4. Resolve shared source URLs, bundled advertisements, aliases and supersession. Keep recruitment notice, syllabus/scheme, corrigendum, result and framework as separate source roles.
5. Compare the 35 family records to candidate and historical-source coverage; actively identify missing cycles rather than treating one candidate per family as completeness.
6. Propose explicit cycle denominator and exclusions with counts by route, evidence grade and family; owner review before freeze.
7. Derive stage/paper/component/subject/topic denominator only after cycle population is approved and source-to-cycle links are adequate.
**Qualified exit under D-B2G-022:** the readiness/triage phase is closed to stop routine research loops. The 69-row B4C register remains a candidate/lead inventory, not a frozen cycle denominator. Cycle and stage/paper/component/subject/topic denominators remain NOT FROZEN; B4/R4 PARTIAL; B5/R5 OPEN; 14 family review outcomes partial/blocked; source-byte custody incomplete; independent review outstanding. These are explicit carry-forward qualifications, not waived gates. Routine residual leads move to 7.1 source-register/custody work; reopen 7.0 only for a material contradiction or broken invariant. Bulk extraction remains gated by a reviewable denominator and separate source authorization.

### 7.1 — Source register and evidence custody
**Outputs:** normalized source ledger and source-custody manifest.  
Capture for each source: stable ID; issuer/publisher; exact canonical and final URL (only when retrieved under approval); document title/type; source role; exam/cycle/post/branch; issue/publication/effective dates; retrieval/check date; version/supersession relationship; language; file type/size; SHA-256 of retained bytes; page/section locator; capture method/tool version; provenance class; reviewer; status; access limitations. Distinguish raw bytes, extracted text, historical report-only inspection, third-party copy and archive snapshot. No fabricated hash or currentness claim.
**Gate:** every source row has a traceable locator and evidence grade; missing raw bytes or retrieval is explicit; source custody cannot be upgraded by a report summary alone.

### 7.2 — Official scheme/syllabus extraction and transcription
**Outputs:** source-linked extraction records and reviewable transcription.  
Extract only issuer-supported content. Preserve exact source wording, ordering, marks, stage/paper boundaries, subject/topic hierarchy, language and page/section coordinates. Keep syllabus distinct from exam pattern, eligibility, selection rules and editorial preparation suggestions. Mark unpublished, deferred, unavailable, inaccessible, superseded, conflicting and illegible material explicitly. Never infer topics from coaching sites, generic exam conventions or another cycle.
**Gate:** every extracted claim resolves to retained issuer bytes or a sufficiently bounded approved primary-source inspection with explicit qualification; third-party material stays labelled.

### 7.3 — Canonical hierarchy and normalization contract
**Outputs:** versioned schema/crosswalk for exam family → cycle → post/route → stage → paper/component → subject → topic → subtopic.  
Define stable IDs, parent/child constraints, ordering, optionality, localization, exact official wording, normalized display labels, aliases, marks/weighting, source spans, provenance and supersession. Separate official text from editorial taxonomy, translations, learning objectives and generated tags. Avoid reusing family-level rows as cycle facts. Do not mutate canonical JSON/DB until a separate reviewed change plan and owner approval.
**Gate:** schema passes structural and referential checks; each normalized node has a source span or is explicitly editorial and excluded from official coverage.

### 7.4 — Coverage denominator and gap matrix
**Outputs:** cycle × stage × paper/component × subject × topic coverage matrix; separate route populations; explicit gap register.  
For each in-scope cycle, record whether scheme exists, topic detail exists, bytes retained, evidence quality, extraction/review status, source freshness and reason for missingness. Include zero/unknown rows honestly. Report denominators and numerators separately; never translate 0/35 family topic rows into a cycle-completeness percentage. Define partial/unpublished/not applicable/blocked/unknown states and review triggers.
**Gate:** every denominator item is included/excluded with rationale; no silent omissions; completeness claims are mathematically reproducible and qualified.

### 7.5 — Learning-engine and product handoff
**Outputs:** explicit source-backed crosswalk to syllabus intelligence/learning engine, with versioning and consumer contract.  
Map official topic IDs to editorial learning nodes only where a reviewed semantic relationship exists. Maintain separate official vs editorial labels, source citations, language and revision lineage. Audit current consumers and avoid breaking legacy family routes. Specify search, browse, lesson, practice and progress surfaces only to the extent the source contract supports them. Do not invent PYQs, answer keys, mastery, coverage or eligibility.
**Gate:** consumer mappings are reversible, versioned, tested on fixtures and preserve uncertainty; canonical data change separately approved.

### 7.6 — Adversarial data QA and owner review
**Outputs:** duplicate/version/supersession fixtures; malformed evidence cases; audit report.  
Test same URL/different cycle, one PDF/multiple advertisements, same exam/different year, superseded/cancelled source, conflicting issuer notice, third-party mirror, missing bytes, malformed PDF/text, multilingual headings, repeated topics, empty/unpublished syllabus, partial extraction and source-URL mismatch. Validate referential integrity and provenance survival. The project owner is the sole final reviewer and performs the recorded source-evidence/candidate-classification spot-check; no second reviewer is required or requested. Do not describe owner review as independent.
**Gate:** no unresolved high-severity defect in populated official syllabus claims; all residuals are dispositioned and linked; exact-candidate tests are reproducible.

### 7.7 — Final syllabus package and qualified handoff
**Outputs:** immutable/versioned evidence package, denominator report, gap report, consumer crosswalk, acceptance matrix and handover.  
Reconcile B2G-7 deliverables to M5 B4/R4 and B5/R5 gates. State which M5 gates are supported, still open or unaffected. Obtain owner decision only for scope/canonical changes or acceptance exceptions; no implied acceptance from document completion.
**Exit:** owner-facing package accurately reports evidence, exclusions, residuals and approvals. B2G-7 may be sealed only by its explicit acceptance process; this does not seal M5.

## 5. B2G-8 — PWA and offline experience

**Purpose:** deliver a truthful, secure, resilient installable/offline experience by reusing existing application infrastructure. No greenfield service worker/cache is assumed.

### 8.0 — Existing implementation and claims inventory
Inventory manifest, icons, service worker, cache strategies, route fallbacks, offline pages, install prompts, update lifecycle, asset size, storage use, network-dependent actions and current copy. Inspect code and tests; record actual behavior vs UI/product claims. No implementation in this phase.
**Gate:** exact paths, ownership, current behavior and gaps recorded; no unsupported claim retained.

### 8.1 — Offline product contract and freshness semantics
Define exactly which public/static resources are available offline; what is never cached (private/authenticated/review/secret/mutable sensitive data); cache age/freshness, snapshot timestamp, stale warning, update availability, network-required actions, partial/offline/error states and user controls. Align with B2G-5 offline-only decision and B2G-6 manual evidence intake/static snapshot direction. Never say live/current/always updated if snapshot-based.
**Gate:** product copy and state machine agree with actual architecture; data retention/privacy and deletion behavior specified.

### 8.2 — Cache, integrity and update design
Specify versioned cache namespaces, atomic update/rollback, integrity and content validation, quota/storage failure, eviction, corrupted/partial cache recovery, concurrent tabs, stale-while-revalidate boundaries, no-JS fallback and route allowlist. Prevent caching credentials, personal data, admin/review screens or untrusted cross-origin responses. No network/runtime design bypass of B2G-5 security blockers.
**Gate:** threat review and failure matrix accepted before implementation; no new paid or recurring service.

### 8.3 — Approved reuse-first implementation
Implement only after existing code inventory, contracts and security review; isolate changes and add deterministic tests. Reuse existing manifest/service-worker/cache modules where sound. Keep cache policy least-privilege and route-scoped; do not cache private data. Any new runtime, host, account, database or deployment action needs separate approval.
**Gate:** code diff scoped, reviewed, tests pass exact candidate; no hidden infrastructure/cost.

### 8.4 — Offline/poor-network states and lifecycle UX
Cover first visit offline, partial cache, expired snapshot, update available, update failed, quota exceeded, corrupt cache, offline search, unavailable detail, retry, manual refresh and rollback. Preserve user input where safe; clearly distinguish cached data from live requests. Test keyboard and assistive status announcements in the supported UI.
**Gate:** no dead-end route or misleading status; error and recovery paths deterministic.

### 8.5 — Device, installability and accessibility validation
Android-first manual install, launch, update, airplane-mode, reconnect, storage-pressure and uninstall/reinstall checklist; desktop/mobile browser installability checks where supported. Keyboard-only, screen-reader, contrast, 200% zoom/reflow and reduced-motion checks. Record device/browser/OS versions, steps, results, defects and screenshots/log references. Unrun manual checks remain qualifications, not PASS.
**Gate:** required manual tests executed or explicitly retained as owner-visible qualifications; no fabricated device coverage.

### 8.6 — Performance, integrity and qualified close
Exact-SHA tests for route coverage, offline asset completeness, cache version transitions, integrity, no-JS fallback, bundle/asset budgets, performance and regressions. Confirm freshness disclosure and privacy exclusions. Produce B2G-8 report and residual-risk list.
**Exit:** tested offline behavior matches claims; no unresolved critical defect; manual limitations explicit; B2G-8 disposition recorded separately from M5 acceptance.

## 6. B2G-9 — Jobs product integration and final QA

**Purpose:** validate the integrated Jobs experience across data, routes, source evidence, syllabus, offline behavior and operational truthfulness.

### 9.0 — Product surface inventory and traceability
Inventory Jobs hub, search, filters, authority/exam/post/vacancy/notice details, syllabus and learning links, source/capture evidence, saved states, navigation, PWA/offline and error surfaces. Map each to canonical data, generated artifact, source contract, route and owning milestone.
**Gate:** every visible surface has a contract and test owner; orphan or undocumented consumers listed.

### 9.1 — Identity, cycle, route and relation reconciliation
Compare public/static output to canonical inputs and accepted evidence. Reconcile authority identity, conducting body, employer, post, exam family, recruitment cycle, stage, syllabus and notice relationships. Keep legacy compatibility edges distinct from verified cycle-scoped relations; do not infer vacancy-post joins or authority roles. Explicitly list withheld/ambiguous relations.
**Gate:** no unsupported edge or identity merge; all denominators and exclusions documented.

### 9.2 — User-facing truthfulness and content-state audit
Review verified/partial/unverified/conflicted/superseded/expired/unpublished/unknown/not-found/blocked states. Confirm source and freshness disclosure, static snapshot vs live status, syllabus scope, eligibility caveats, vacancy relationships, saved persistence and offline status. Search snippets or editorial text must not be presented as issuer fact.
**Gate:** all critical claims have provenance or explicit uncertainty; no false live, exhaustive, official, persistent or offline claim.

### 9.3 — Responsive, accessibility, privacy and security QA
Audit phone-first layouts, navigation, forms, keyboard, screen-reader, contrast, 200% zoom, no-JS fallback, privacy boundaries, safe external links, untrusted content and error disclosure. Include Android device checks when available. No production penetration or live external testing without separate approval.
**Gate:** defects severity-ranked; critical security/privacy/accessibility blockers fixed or explicitly escalated; manual/automated scope distinguished.

### 9.4 — Exact-candidate integration and regression
Run approved GitHub Actions only within existing owner-approved free allowance and trigger boundaries; stop on quota/billing prompts. Exact clean-checkout SHA; relevant Node/Python suites, B2G-2..8, M2B/M3/M4, Jobs/Life generators, routes/search/sitemap/internal links, frozen snapshot hashes, data contracts, cache/offline tests and protected-input diff. Record command/workflow/run IDs, test counts, artifacts, generated-output commit and failures. Do not dispatch Actions for B2G-6 Tier 2 or unapproved workflows.
**Gate:** exact candidate reproducible; no unexplained generated changes, broken links/routes or frozen-input drift.

### 9.5 — Owner-only technical review and finding disposition
The project owner alone inspects the exact candidate diff, evidence provenance, test design/results, security, accessibility, consumer compatibility and residual qualifications using the owner review packet. Track each finding with severity, evidence, remediation and retest. No second reviewer is required. Owner review is not independent peer review and must never be labelled as such.
**Gate:** all P0/P1 defects resolved or formally owner-dispositioned; no silent waiver.

### 9.6 — B2G product-track completion report
Publish product matrix, exact candidate SHA, route/surface denominator, automated/manual results, limitations, known issues, security/privacy and performance findings, generated outputs, owner review status and next work. Crosswalk to M5 R0–R9, explicitly state that this is not M5 acceptance.
**Exit:** B2G-9 is accepted only under its own explicit gate; no M5/M6 status inference.

## 7. M5 R0 — Project controls and reproducibility

R0 is continuous and applies to every remaining B2G and M5 work package. The purpose is to ensure another senior can reproduce the exact state from repository records without chat reconstruction.

### R0.1 — Canonical control-centre integrity
Keep `ApexJobMasterGPT.md` operating rules, project-control README, CURRENT_STATE, MASTER_ROADMAP, WORK_REGISTER, DECISIONS, BLOCKERS, JUNIOR_TASKS, EVIDENCE_INDEX, SESSION_LOG and ACCEPTANCE_GATES cross-linked and mutually consistent. No duplicate source of truth; audit dossier remains immutable.
**Gate:** all changed statuses have matching evidence, dependencies and next action; no stale top-of-file status.

### R0.2 — Session archive and relay completeness
Every meaningful session gets a new dated report and archive README entry. Record instruction, context, investigation, source evidence, findings, decisions, actual files, tests and limitations, branch/start/end SHA, PR, junior status, blockers and next exact action. Never overwrite previous reports.
**Gate:** report and index are committed and fetched back from GitHub; no claim of publication without verification.

### R0.3 — Git/PR chronology and scope integrity
Verify repository, branch, exact HEAD, base, PR state, changed files, commit ancestry and full diff. Preserve draft/unmerged state and protected work; never force-push/reset/delete/merge/close or change production/main without approval. Record unknown metadata as unknown rather than inferred.
**Gate:** branch/PR/head facts are current and evidence-backed; no unexplained working-tree/remote changes.

### R0.4 — Reproducible evidence and test manifests
For every claimed check, record exact SHA, environment/runtime versions, command/workflow file, run ID, input fixture hashes, test counts/results, output/artifact hashes and limitations. Separate source candidate from generated-output commit; do not transfer tests across SHAs.
**Gate:** each claim can be replayed or its non-reproducible/manual nature is explicit.

### R0.5 — Work register, dependencies and ownership
Maintain unique work IDs, explicit owner/status/priority/dependencies, exact scope, branch/PR, acceptance basis and update date. Junior tasks must be assigned in JUNIOR_TASKS before work; junior cannot self-accept. Keep queue small and non-overlapping.
**Gate:** no unregistered meaningful task, no conflicting owners, no false ACCEPTED status.

### R0.6 — Evidence, decision and blocker traceability
Link primary evidence, source roles, capture dates, exact file/page/line, tests, approvals and residual risks. Preserve append-only corrections and historical defects. Owner decisions must record rationale, alternatives, scope and affected files. Blockers name impact, evidence, required action and authority.
**Gate:** every material status/claim has a traceable evidence or explicit unknown; decisions and blockers are not silently overwritten.

### R0.7 — Final M5 reproducibility dossier
Before R10, assemble a clean, indexed dossier containing final candidate and generated-output SHAs, complete source/evidence manifest, test/workflow manifest, frozen artifact hashes, exact diffs, acceptance matrix, review record, qualifications and rollback/recovery notes. Ensure the project owner can reproduce the review from the exact repository records and evidence.
**Exit:** dossier reproducible/reviewable by the owner; unresolved items remain visible; R10 still requires explicit owner decision.

## 8. Cross-workstream acceptance matrix and stop conditions

| Work package | Must produce | Hard stop / non-waiver |
|---|---|---|
| B2G-7 | route/cycle denominator, issuer evidence ledger, hierarchy, coverage/gap matrix, learning crosswalk, QA and handoff | no source acquisition without separate approval; no invented topic; no denominator freeze on incomplete evidence |
| B2G-8 | actual PWA inventory, offline contract, cache/security design, implementation evidence, device/a11y and performance report | no private-data caching; no false live/current claims; no new runtime/cost/deployment without approval |
| B2G-9 | product surface matrix, identity/route reconciliation, truthfulness/accessibility/security QA, exact-SHA regression and review | no unverified relations/claims; no PR merge/deploy; no M5 acceptance inference |
| M5 R0 | durable controls, reports, exact-SHA evidence, chronology and reproducible dossier | no missing report/index; no unsupported test/PR/acceptance claim |
| M5 R1–R9 | existing M5 blueprint gates, with B2G evidence crosswalk | no activity-based closure or dropped historical criteria |
| M5 R10 | complete A–P/B0–B8/R0–R9/G-01..G-13/B2F G-11 matrix and owner decision | implementation agent cannot self-accept M5; only the project owner may accept M5 |
| M5 R11 | separate M6 scope/cost/safety proposal after M5 accepted | M6 stays closed until explicit owner approval |

**Approval checkpoints:** external source acquisition/network access; canonical data/schema/contract changes; DB/auth/RLS/secret/production changes; new runtime/Worker/Cron; Actions outside existing approval; deployment/Cloudflare control changes; billing/paid resources; PR merge/closure; M5 acceptance; M6 kickoff. Ask only when a real owner decision is needed; otherwise continue safe documentary/read-only work.

## 9. Immediate execution order after this plan

1. B2G-7.0 is closed with qualifications under D-B2G-022; do not reopen for routine residual research.
2. Begin B2G-7.1 source-register and evidence-custody normalization from already-held records. Do not begin bulk syllabus extraction or freeze denominators by implication.
3. Proceed with 7.1 source-register/evidence-custody normalization under D-B2G-022. Each later submilestone (7.2–7.7) retains its own acceptance gate; bulk extraction and any additional external source capture remain separately gated.
4. In parallel, B2G-8.0 may perform repository-only PWA inventory once a non-overlapping owner/file boundary is established; do not implement until contract/security gates and approval are satisfied.
5. Start B2G-9 only when its input surfaces and exact candidate can be bounded; it integrates, not replaces, upstream evidence.
6. Maintain R0.1–R0.6 each session; assemble R0.7 before R10.
7. Complete existing M5 R1–R9 gates and qualifications. R10 only after evidence matrix is complete; R11/M6 only after owner acceptance.

## 10. Status semantics

This blueprint is **PUBLISHED AS A PLAN ONLY**. It does not mark B2G-7/8/9 or M5 R0 complete. B2G-7.0 remains entry-gate-not-met; later B2G-7 work is blocked by dependencies. B2G-8/9 are planned, not started. R0 is ongoing; this publication itself supplies a control-document update, not full R0 completion. M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE.
