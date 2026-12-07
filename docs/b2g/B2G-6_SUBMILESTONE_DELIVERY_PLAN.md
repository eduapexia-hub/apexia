# B2G-6 Sub-Milestone Delivery Plan — Watchdog Tier 2 Strategy

**Prepared:** 2026-12-06 · **Senior Session:** 262  
**Repository/continuation branch:** `eduapexia-hub/apexia` / `senior/b2g-1-data-foundation-2026-12-01`  
**Parent:** B2G-5 owner-accepted SEALED WITH QUALIFICATIONS under D-B2G-019 / Session 260  
**Status:** 6.1–6.8 COMPLETE WITH QUALIFICATIONS; OWNER-APPROVED DOCUMENTARY STRATEGY DIRECTION (D-B2G-020); NO RUNTIME AUTHORITY  
**Next package after B2G-6:** B2G-7 Official Syllabus Handoff and Coverage Closure  
**Canonical companion:** `docs/project-control/M5_COMPLETION_AND_M6_START_BLUEPRINT_2026-12-06.md`

## 1. Scope, authority and hard limits

B2G-6 is the additive Watchdog Tier 2 walled-host and corroboration strategy package described in B2G-0. The original concept mentions scheduled Actions/browser audit/news wire/archive corroboration, but the existing $0 and owner approval boundaries remain controlling. This plan authorizes only repository inspection, offline analysis, documentation, static test design and strategy decisions.

**Not authorized:** GitHub Actions dispatch/addition/enabling/scheduling; Cron, Worker, background or recurring runtime; network crawling/browser automation/external fetch/archive request; live DB/schema/migration/write; secrets; account settings/usage access; deployment; billing/payment method/paid resource; automated source scoring, identity matching or publication; canonical data mutation; PR merge/close; production/main changes.

If any gate needs a prohibited capability, mark it BLOCKED/OWNER DECISION REQUIRED, document why and stop at that boundary. Published free quotas are not account-specific proof of headroom. A strategy PASS never means runtime or production-safe implementation PASS.

## 2. B2G-6 submilestones and order

| Gate | Name | Status | Depends on | Output / exit |
|---|---|---|---|---|
| **6.1** | Bootstrap, scope and control reconciliation | **COMPLETE — SESSION 263** | B2G-5 qualified seal | Live branch/PR/head, current controls, Tier 1/2/M5/M6 boundaries and approved inventory scope reconciled. No runtime readiness inferred; see Session 263 report. |
| **6.2** | Repository capability and evidence inventory | **COMPLETE WITH QUALIFICATIONS — STATIC INVENTORY ONLY (SESSION 264)** | 6.1 | Read-only path-by-path inventory of workflows (inspect only), source/host registries, readers/capture harnesses, archive fixtures, provenance, tests and existing contracts; capability matrix with “exists / tested / runtime-proven / absent” labels |
| **6.3** | Walled-host admission and URL scope policy | **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY POLICY ONLY (SESSION 265)** | 6.2 | Policy for official owner proof, exact host vs subdomain, aliases/shared hosting, redirect rules, URL normalization, allowed paths, unknown hosts, expiry/review/revocation and evidence trail; no production allowlist |
| **6.4** | Independent corroboration and evidence model | **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY EVIDENCE MODEL ONLY (SESSION 266)** | 6.2, 6.3 | Evidence classes and source-independence criteria; first-party authority vs secondary corroboration; syndicated duplicates, publisher ownership, timestamps, hashes, stale/withdrawn archives, conflicts and resolution matrix |
| **6.5** | Threat model and abuse-case review | **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY THREAT MODEL ONLY (SESSION 267)** | 6.3, 6.4 | Threat/mitigation/residual-risk table for SSRF, DNS rebinding, redirects/private IPs, hostile HTML, prompt injection, poisoned archives, compromised sources, duplicate laundering, rate limits/DoS, data leakage and supply-chain issues; map B2G-5.3 policy-only coverage gaps |
| **6.6** | Zero-cost feasibility and workload envelope | **COMPLETE WITH QUALIFICATIONS — OFFLINE MODEL ONLY; HEADROOM UNKNOWN (SESSION 268)** | 6.2, 6.5 | Offline calculation framework for host count, cadence, pagination, bytes, retries, retention, CPU/request, concurrency and audit volume; published quota comparison, account-headroom unknowns, no-payment-method/future-charge criteria and alternatives. No account access/provisioning or runtime test |
| **6.7** | Alternatives, operating model and decision package | **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY DECISION PACKAGE; OWNER ACCEPTANCE PENDING (SESSION 269)** | 6.3–6.6 | Compare manual/on-demand owner review, static evidence snapshot, externally supplied capture, and future scheduled options without selecting/activating runtime; data lifecycle, review roles, failure/rollback, retention, monitoring and approval dependencies; recommendation and residual risk |
| **6.8** | Exact-scope strategy acceptance and B2G-7 handoff | **COMPLETE WITH QUALIFICATIONS — OWNER-APPROVED DESIGN DIRECTION (SESSION 271 / D-B2G-020)** | 6.1–6.7 | Completeness/consistency check, traceable deliverables, blocker disposition, no runtime readiness overclaim, independent senior review if available, owner-facing decision/acceptance report; handoff prerequisites and starter backlog for B2G-7 |
| **7.0** | B2G-7 entry/readiness checkpoint | **IN PROGRESS — 21-LEAD METADATA TRIAGE COMPLETE; CYCLE/STAGE/PAPER/TOPIC DENOMINATOR BLOCKED (SESSION 271)** | 6.8 + M5 B5/R5 source and denominator reconciliation | Confirm syllabus scope, exam/cycle/stage denominator, 21 lead register disposition, issuer evidence protocol, coverage matrix schema, source gaps and approvals; write/adopt B2G-7 detailed plan before substantive syllabus capture |

## 3. Gate-specific execution checklist

### 6.1 — Bootstrap and scope
- Read `ApexjobmasterGPT.md`, Session 260 / D-B2G-019, B2G-0 blueprint, B2G-5 architecture and qualified-seal evidence, B2G-5.3 threat policy, B2G-5.7 capacity matrix, this plan, full M5 completion blueprint and latest session report.
- Recheck live repository branch, PR #15, exact HEAD, status and relevant control files.
- Preserve B2G-5 carry-forward: no production-safe transport; no live DB batch atomicity/durable recovery; auth/durable audit/publication integration absent; account/workload headroom unverified; no scheduled runtime; no independent senior review.
- Exit: all controls agree; any conflicting scope is escalated rather than guessed.

### 6.2 — Inventory
- Inspect files by paths and record purpose, data flow, current evidence/test, limitations and consumer.
- Inventory source/host registry, URL normalization, family-reader/capture, provenance/hash, archive/test fixtures, current watchdog prototypes, workflow definitions and security helpers.
- Do not execute a workflow, use network or claim a file's runtime behavior from static code alone.
- Exit: inventory complete enough to identify reuse, missing capability and boundaries; no claim that production readiness is proven.

### 6.3 — Host policy
- Distinguish official authority domains, delegated subdomains, shared-host tenants, URL shorteners, vendor portals, archive mirrors and secondary publisher domains.
- Require evidence of domain ownership/official link from authority, explicit scope/path, validity date and reviewer.
- Specify redirects, scheme/port, credentials-in-URL, IP literals, IDN/punycode, trailing dots, case, encoded separators, nested decoding, dot segments, path-prefix boundaries and query/fragment treatment.
- Deny unknown/ambiguous hosts by default; do not transform a candidate list into approved trust.
- Exit: deterministic policy, examples and adversarial test cases; production DNS/peer validation remains future implementation evidence.

### 6.4 — Corroboration
- Record each source as evidence object: issuer/publisher, URL/host, source class, captured-at vs published-at, source version, content hash, original/archived status, scope/role/cycle, independence group and confidence rationale.
- Define truly independent evidence vs same press release syndicated, scraped or re-hosted; two URLs from same publisher are not automatically independent.
- First-party authority remains controlling for official notice/syllabus/cycle claims; secondary source flags possible discovery or corroboration only.
- Define conflict outcomes: first-party confirmation, conflict pending review, stale evidence, withdrawn, duplicate, unverifiable, source unavailable; no automatic override or publication.
- Exit: documented evidence schema/model and conflict matrix with source traceability.

### 6.5 — Threat and abuse
- Reuse B2G-5.3 findings without upgrading offline policy into secure transport.
- Threat actor/capability, attack path, mitigation, verification needed, residual risk and acceptance owner for each finding.
- Include user-controlled URL/source injection, redirect chains, DNS changes between validation and connection, private/reserved IP access, large/compressed payloads, parser exploit, HTML/script injection, prompt injection, poisoned/false archive, source identity impersonation, data exfiltration, retry storms and quota exhaustion.
- Exit: threat model is complete for strategy scope; all unresolved runtime mitigations explicitly gate implementation.

### 6.6 — $0 feasibility/workload
- Build formulas and conservative scenarios; document input uncertainty and worst-case multipliers.
- Separate published plan quotas from actual owner account usage, concurrent projects, usage history, retention/egress and any policy changes; account headroom remains UNKNOWN absent owner-approved check.
- Compare non-recurring/manual evidence workflow and future execution options only on paper; avoid vendor recommendations requiring payment method or future charges.
- Exit: feasibility report labels viable on paper / unknown / not viable; no runtime recommendation presented as approved.

### 6.7 — Decision package
- Include options, pros/cons, attack surface, required data, dependency, owner action, costs/risks, rollback, human reviewer role, retention and failure handling.
- Design separation between discovery, capture, corroboration, adjudication, approved change and publication. Keep automatic scoring/matching/publication outside current scope.
- Exit: recommendation and approval request can be answered without hidden prerequisites.

### 6.8 — Strategy acceptance / handoff
- Check every required artifact is present and internally consistent; review all constraints and source citations/path references.
- Mark each item PASS / PARTIAL / BLOCKED / NOT RUN, with evidence; do not use “production ready” or “runtime accepted.”
- Record exact HEAD, PR status, files changed, independent review (or not available), blocker IDs, next task and owner decision request.
- Stop and request owner approval for any step beyond read-only strategy.

### 7.0 — B2G-7 readiness (scope only)
- Reconcile B2G-7 with M5 R5/B5: official syllabus hierarchy, 21 lead starter list (not complete denominator), exam/cycle/stage/paper/topic coverage and issuer source evidence.
- Define schema for exact issuer text, source file/page/section, URL, language, version/date, retrieval date, exam/cycle/stage, normalized editorial labels, coverage state and evidence hash.
- Confirm denominator, missing/unpublished/inaccessible/partial states and first-party source priority before capture.
- Exit: B2G-7 plan approved/recorded, starter tasks and acceptance criteria ready; no syllabus content is inferred or silently added during B2G-6.

## 4. B2G-6 overall acceptance

B2G-6 is ready for owner review only when:
1. 6.1–6.7 have auditable documents/evidence or explicitly accepted blocked dispositions.
2. Host admission and corroboration rules are deterministic and conservative.
3. Threat model identifies runtime proof still required.
4. Zero-cost analysis does not assume account headroom or hide future charges.
5. No prohibited action occurred and no automatic scoring/matching/publication was implemented.
6. 6.8 records exact candidate, residual risk, reviewer status and owner decision.
7. 7.0 hands off a well-defined B2G-7 syllabus evidence scope.

Owner review/acceptance of design is not approval for runtime. Runtime requires a separate explicit owner decision and demonstrated safe $0 feasibility.

## 5. Future senior handover

B2G-6.8 is COMPLETE WITH QUALIFICATIONS (Session 270). B2G-6 overall is READY FOR OWNER DESIGN REVIEW, NOT OWNER-ACCEPTED and NOT RUNTIME-READY. The exact-scope audit is `docs/b2g/B2G-6.8_STRATEGY_ACCEPTANCE_AND_B2G7_HANDOFF_2026-12-06.md`. B2G-7 readiness 7.0 is BLOCKED: reconcile M5 B5/R5 source and denominator; locate and disposition the exact 21-row lead register; define exam/cycle/stage/paper/topic coverage denominator; approve syllabus-specific issuer evidence protocol and B2G-7 detailed plan; obtain separate owner approval for acquisition method. Do not collect syllabus content or begin B2G-7 implementation. No runtime/network/Actions/account/DB/secrets/deployment/billing.

Preserve: M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED until explicit M5 owner acceptance; B2G-5 qualified offline-only seal; PR #15 OPEN/DRAFT/UNMERGED; all $0, production, data, DB, secret, deployment, merge and Actions restrictions.


## Session 264 — B2G-6.2 qualified closeout (2026-12-06)

B2G-6.2 is **COMPLETE WITH QUALIFICATIONS — STATIC REPOSITORY INVENTORY ONLY**. Inventory: docs/b2g/B2G-6.2_REPOSITORY_CAPABILITY_AND_EVIDENCE_INVENTORY_2026-12-06.md; session report: docs/project-control/session-reports/SESSION-2026-12-06-264-senior-B2G6-2-repository-capability-inventory-and-qualified-closeout.md. Six workflows, source/host registers, readers/capture, fixtures, provenance, offline tests, persistence and review contracts were source-inspected. No test, workflow, network, DB, deployment, billing or runtime action was performed. No current-HEAD runtime proof is inferred. 6.3 is next; 6.4–6.8 remain NOT STARTED and dependency-gated. B2G-7 readiness remains gated. M5 NOT ACCEPTED; B2F G-11 deferred/open/not sealed; separate M6 closed.


## Session 265 — B2G-6.3 documentary policy closeout (2026-12-06)

B2G-6.3 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY POLICY ONLY**. Policy: `B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-265-senior-B2G6-3-walled-host-admission-and-url-scope-policy.md`. It defines evidence-backed exact-host/subdomain/delegation/shared-tenant admission, origin and path scope, URL normalization/rejection, redirects, aliases, expiry, review and revocation. No real host was adjudicated or admitted; no allowlist/enforcement was created. No tests, DNS, HTTP, network, browser, archive, Actions, runtime, DB, deployment or billing activity occurred. 6.4 is next; 6.5–6.8 remain dependency-gated. Preserve all M5/M6/B2F/$0 restrictions.


## Session 265 — B2G-6.3 documentary policy closeout (2026-12-06)

B2G-6.3 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY POLICY ONLY**. Policy: `B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-265-senior-B2G6-3-walled-host-admission-and-url-scope-policy.md`. It defines evidence-backed exact-host/subdomain/delegation/shared-tenant admission, origin and path scope, URL normalization/rejection, redirects, aliases, expiry, review and revocation. No real host was adjudicated or admitted; no allowlist/enforcement was created. No tests, DNS, HTTP, network, browser, archive, Actions, runtime, DB, deployment or billing activity occurred. 6.4 is next; 6.5–6.8 remain dependency-gated. Preserve all M5/M6/B2F/$0 restrictions.

## Session 271 addendum — owner design direction and B2G-7 readiness (2026-12-06)

Owner approved proceeding with the proposals. D-B2G-020 records B2G-6 documentary strategy direction as owner-approved with qualifications; it does not authorize runtime or acquisition. B2G-7.0 has started as repository-only readiness work. The original 21-row CSV is metadata-triaged; these are academic curriculum/programme/course-index/revision-delta leads, not verified recruitment-exam syllabus coverage. The 35 current exam JSON records are family-level, not cycle-level. B4/R4 remains PARTIAL and B5/R5 OPEN. The cycle/stage/paper/topic denominator, lead-to-cycle mapping and detailed plan remain outstanding. See `docs/b2g/B2G-7.0_READINESS_AND_SCOPE_RECONCILIATION_2026-12-06.md`. No external source retrieval or syllabus collection occurred.
