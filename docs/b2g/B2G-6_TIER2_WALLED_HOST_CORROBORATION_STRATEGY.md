# B2G-6 — Watchdog Tier 2: Walled-host and corroboration strategy

**Status:** IN PROGRESS — B2G-6.1 COMPLETE; B2G-6.2 COMPLETE WITH QUALIFICATIONS; B2G-6.3 COMPLETE WITH QUALIFICATIONS; B2G-6.4 COMPLETE WITH QUALIFICATIONS; B2G-6.5 COMPLETE WITH QUALIFICATIONS; B2G-6.6 COMPLETE WITH QUALIFICATIONS; B2G-6.7 COMPLETE WITH QUALIFICATIONS; B2G-6.8 COMPLETE WITH QUALIFICATIONS.  
**Entry basis:** B2G-5 owner-accepted / sealed with qualifications under D-B2G-019 (Session 260).  
**Work type:** read-only repository inventory, threat-model and zero-cost strategy documentation. No implementation or runtime authority is implied.

## 1. Authoritative scope

The B2G-0 adopted blueprint defines B2G-6 as **Watchdog Tier 2 — walled-host and corroboration strategy**. Its source description is “GitHub Actions hourly browser audit/news wire/archive corroboration”, but the blueprint also records that Actions execution is prohibited under the owner's existing $0 budget stop unless the owner changes that stop and a non-billable path is verified.

This package must not be conflated with B2G-5 Tier 1 or the separate repository milestone M6:
- B2G-5 is sealed for offline-only contracts/prototypes/tests/feasibility; its carry-forward runtime/security/persistence gaps remain qualifications.
- B2G-6 is a distinct additive B2G package for Tier 2 strategy.
- Separate M6 remains CLOSED / NOT ELIGIBLE until explicit M5 owner acceptance.
- B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## 2. Hard constraints

Until a separate explicit owner approval changes the relevant boundary:
- **Do not run or dispatch GitHub Actions for B2G-6.** Do not add, enable or schedule an Actions workflow.
- Do not create cron, Worker, scheduled jobs, background agents or any other recurring execution.
- Do not perform network crawling, browser automation, external source fetches or archive corroboration requests.
- Do not access or modify live databases, schemas, migrations, secrets, deployments, account settings, billing or paid services.
- Do not provision resources, add payment methods or assume a free tier is available.
- Do not implement automatic source scoring, cross-source identity matching or publication decisions.
- Keep all work read-only, offline and $0. If a requested step cannot be completed without a prohibited action, document the blocker and stop.

## 3. Read-only work sequence

1. **Inventory existing capabilities:** inspect repository workflows, capture/test harnesses, archive references, source registry/host definitions and existing provenance contracts. Record exact paths and what they actually do; do not execute workflows or network requests.
2. **Define the walled-host boundary:** document candidate host admission criteria, exact-host/redirect constraints, URL normalization, allowed path scope, identity and ownership evidence requirements, review/expiry/revocation model, and treatment of unknown hosts. Do not populate a production allowlist from assumptions.
3. **Define corroboration semantics:** distinguish primary official-source evidence from independent secondary corroboration; specify independence, publisher ownership, syndicated/duplicated content, timestamps, content hashes, conflicting evidence, stale archives and source withdrawal handling. Corroboration must not silently override authoritative first-party evidence.
4. **Threat and abuse review:** document SSRF/DNS rebinding, redirects, private/reserved IPs, hostile HTML, prompt injection/untrusted content, poisoned archives, duplicate syndication, source compromise, rate-limit and denial-of-service risks. Reuse B2G-5.3 threat findings; do not claim its offline policy is production-safe.
5. **Zero-cost feasibility:** compare only documented, no-payment-method/no-future-charge options. A published free tier is not proof of owner account headroom. Do not recommend Actions as an execution path while the budget stop is in force.
6. **Decision package:** provide alternatives, residual risks, dependencies, required owner decisions and a proposed acceptance gate. Any execution path requiring network, schedule, Actions, Worker/Cron, account access or paid capability must be presented for explicit approval before implementation.

## 4. Required deliverables before any implementation proposal

- Repository capability inventory with exact paths and read-only evidence.
- Host-admission and walled-boundary policy draft.
- Corroboration independence/evidence model and conflict-resolution matrix.
- Threat model and abuse cases.
- Zero-cost feasibility comparison that does not assume account headroom.
- Clear separation between design readiness and production/runtime readiness.
- Explicit owner decision request for any action beyond read-only documentation.

## 5. Entry checklist for the next senior

- Read `ApexJobMasterGPT.md` and the current project-control README/state/decisions/blockers/roadmap/work register.
- Read D-B2G-019 and Session 260 report.
- Read B2G-0 blueprint §7 and B2G-5 architecture review/qualified-seal record.
- Verify PR #15 and the current branch before any edit.
- Start with repository-only inspection. Do not dispatch Actions or use the web/network for source corroboration.
- Keep M6 closed until M5 receives separate explicit owner acceptance.

## 6. Acceptance boundary

B2G-6 may complete a strategy/design package without enabling any recurring execution. A design-only completion does not authorize Actions, scheduled jobs, network fetching, database writes, deployment or spending. Such authority requires a separate explicit owner decision and a verified $0/non-billable path.

## Session 262 — B2G-6 submilestone plan

B2G-6 has now been decomposed into gates 6.1–6.8 plus a B2G-7 entry/readiness checkpoint 7.0. Canonical delivery sequence, dependency table, detailed checklists and acceptance boundary: `docs/b2g/B2G-6_SUBMILESTONE_DELIVERY_PLAN.md`.

All gates remain NOT STARTED. Execute 6.1 bootstrap/control reconciliation first, then 6.2 read-only repository inventory. Do not start policy/threat/feasibility synthesis until inventory and dependency review. 6.8 is strategy acceptance/handoff only; 7.0 defines syllabus readiness and does not authorize B2G-7 content collection. Existing no-Actions/no-network/no-runtime/no-DB/no-secrets/no-deployment/no-billing/$0 and M6/M5/B2F restrictions remain unchanged.


## Session 264 — inventory checkpoint (2026-12-06)

B2G-6.2 static repository capability/evidence inventory is complete with qualifications. See B2G-6.2_REPOSITORY_CAPABILITY_AND_EVIDENCE_INVENTORY_2026-12-06.md and Session 264 report. Existing Tier 1 reader, capture, provenance, diff, batch and review contracts have been mapped; secure production transport, host admission policy, independent corroboration, durable DB atomicity, authenticated review/publication and account-specific $0 headroom remain unproven or absent. The next gate is 6.3 host admission and URL scope policy. No workflow/network/runtime execution was performed or authorized.


## Session 265 — B2G-6.3 host policy checkpoint (2026-12-06)

B2G-6.3 completed with qualifications at documentary scope. See `B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md` and Session 265. The policy creates no live allowlist and admits no actual host. It specifies ownership/delegation proof, exact-host and subdomain separation, shared tenant isolation, canonical URL/path rules, redirect handling, expiry/review/revocation and fail-closed outcomes. No implementation, tests, DNS/HTTP/network, Actions or runtime was performed. **Next: B2G-6.4 independent corroboration and evidence model**, documentary only.


## Session 265 — B2G-6.3 host policy checkpoint (2026-12-06)

B2G-6.3 completed with qualifications at documentary scope. See `B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md` and Session 265. The policy creates no live allowlist and admits no actual host. It specifies ownership/delegation proof, exact-host and subdomain separation, shared tenant isolation, canonical URL/path rules, redirect handling, expiry/review/revocation and fail-closed outcomes. No implementation, tests, DNS/HTTP/network, Actions or runtime was performed. **Next: B2G-6.4 independent corroboration and evidence model**, documentary only.


## Session 266 — B2G-6.4 documentary closeout

B2G-6.4 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY EVIDENCE MODEL ONLY**. Deliverable: `B2G-6.4_INDEPENDENT_CORROBORATION_AND_EVIDENCE_MODEL_2026-12-06.md`; Session 266 report: `SESSION-2026-12-06-266-senior-B2G6-4-independent-corroboration-and-evidence-model.md`. The model separates issuer authority from publisher/host identity, primary/secondary/archive/aggregator classes, publisher ownership from upstream syndication groups, claim-level support/conflict, publication/effective/capture/archive/check/review times, content hashes from record hashes, stale/unavailable/superseded/withdrawn states, and append-only human adjudication. No actual publisher/source was adjudicated; no source retrieval, archive request, automated matching/scoring, registry/allowlist or canonical mutation occurred. Tests NOT RUN; future offline cases only. B2G-6.5 threat model is next. All $0/no-runtime restrictions remain.


## Session 267 — B2G-6.5 documentary threat-model closeout

B2G-6.5 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY THREAT MODEL ONLY**. Deliverable: `B2G-6.5_THREAT_MODEL_AND_ABUSE_CASE_REVIEW_2026-12-06.md`; Session 267 report: `SESSION-2026-12-06-267-senior-B2G6-5-threat-model-and-abuse-case-review.md`. It reconciles the B2G-5.3 transport helper boundary, 6.2 capability inventory, 6.3 host policy and 6.4 evidence model. The threat register covers SSRF/DNS rebinding, redirect/parser/IDNA/path abuse, tenant escape, source impersonation/compromise, hostile content and prompt injection, archive poisoning, duplicate laundering, timestamps/hash integrity, resource/rate exhaustion, credential/privacy leakage, canonical pollution, reviewer/audit failure, partial persistence, workflow execution and cost/quota risks. Mitigation requirements, proof gates and residual owners are recorded. No security tests, network activity, source checks, Actions/runtime, DB or billing actions occurred. P0 transport, source identity and durable publication risks remain unmitigated. B2G-6.6 is next.


## Session 268 — B2G-6.6 offline feasibility closeout

B2G-6.6 is **COMPLETE WITH QUALIFICATIONS — OFFLINE FEASIBILITY MODEL ONLY; ACCOUNT HEADROOM UNKNOWN**. Deliverable: `B2G-6.6_ZERO_COST_FEASIBILITY_AND_WORKLOAD_ENVELOPE_2026-12-06.md`; Session 268 report: `SESSION-2026-12-06-268-senior-B2G6-6-zero-cost-feasibility-and-workload-envelope.md`. It defines workload variables/formulas for approved source-route count, cadence, listing/detail/attachment/retry fan-out, bytes, retention, database/audit growth and human review; includes clearly hypothetical sensitivity examples; distinguishes daily quotas from per-invocation CPU/subrequest/connection constraints; reuses the dated B2G-5.7 public quota matrix; compares manual, static snapshot, externally supplied and future runtime options. No source denominator, payload, CPU, account usage or remaining quota was measured. No account access, provisioning, payment, Actions, network, runtime, DB or billing action occurred. Strict $0 feasibility remains NOT ESTABLISHED. B2G-6.7 is next.


## Session 269 — B2G-6.7 operating model and decision package

B2G-6.7 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY DECISION PACKAGE ONLY; OWNER DESIGN ACCEPTANCE PENDING**. Deliverable: `B2G-6.7_OPERATING_MODEL_AND_DECISION_PACKAGE_2026-12-06.md`; Session 269 report: `SESSION-2026-12-06-269-senior-B2G6-7-operating-model-and-decision-package.md`. It compares manual owner-reviewed intake, static evidence packages, externally supplied capture, future on-demand capture and scheduled polling. Recommendation: retain manual evidence intake with static versioned evidence packages; acquisition remains separately permissioned; no scheduled polling/Actions/Worker/Cron or automated publication. Roles, lifecycle, failure/rollback, retention/privacy, manual monitoring, $0 and owner approval gates are defined. No option implemented or activated. Owner design acceptance is pending; runtime approval is not requested or implied. B2G-6.8 is next.


## Session 270 — B2G-6.8 internal closeout

B2G-6.8 is **COMPLETE WITH QUALIFICATIONS — INTERNAL DOCUMENTARY CONSISTENCY REVIEW**. Deliverable: `B2G-6.8_STRATEGY_ACCEPTANCE_AND_B2G7_HANDOFF_2026-12-06.md`; Session 270 report: `SESSION-2026-12-06-270-senior-B2G6-8-strategy-acceptance-and-B2G7-handoff.md`. B2G-6.1–6.7 deliverables and scope boundaries were reconciled. Overall B2G-6 is READY FOR OWNER DESIGN REVIEW WITH QUALIFICATIONS, NOT OWNER-ACCEPTED and NOT RUNTIME-READY. Independent senior review was unavailable; owner design acceptance is pending. B2G-7 readiness 7.0 is BLOCKED pending M5 B5/R5 source/denominator reconciliation, exact 21-lead register disposition, syllabus denominator/schema, detailed plan and separate source-acquisition approval. No syllabus content was collected and no runtime/network/Actions/DB/account/billing action occurred.
