# M5 Completion and M6 Start — Master Execution Plan

**Version:** 1.0 · **Date:** 10 December 2026 · **Repository:** `eduapexia-hub/apexia`  
**Status:** authoritative planning crosswalk only; it does not accept M5 or authorize M6.

This plan consolidates the legacy M5 R0–R11 roadmap, B2G-7/8/9 blueprints, current owner decisions and the Session 463 checkpoint. Historical plans remain preserved as evidence/criteria. Their old branch names and old status snapshots are not live status.

## 1. Status truth

| Area | Current recorded position | Rule |
|---|---|---|
| M5 | NOT ACCEPTED | R10 owner decision required after R0–R9 evidence |
| M6 | CLOSED / NOT ELIGIBLE | Separate owner approval after M5 |
| B2-F G-11 | DEFERRED / OPEN / NOT SEALED | Preserve all criteria; explicitly disposition at R10 |
| B2G-5 | Owner-accepted qualified seal, offline-only (D-B2G-019) | Live transport, durable authenticated review/publication and account headroom remain qualified |
| B2G-6 | Watchdog Tier 2 strategy workstream | Separate from M6; respect design/runtime boundary |
| B2G-7.0 | Closed with qualifications, owner-directed scope exit (D-B2G-022) | Not a denominator-completeness certification |
| B2G-7.1 | Owner-accepted qualified seal (Session 296) | Keep no-overlay candidates, partial/blocked outcomes, source-byte and denominator qualifications |
| B2G-7.2/7.3 | Later package work/owner decisions exist | Reconcile latest decisions/reports before changing status; do not rely on the 6 Dec snapshot |
| B2G-8.0/8.1 | Complete with qualifications / owner-authorised contract baseline | Runtime and manual limitations remain visible |
| B2G-8.3 | IN PROGRESS / NOT SEALED | Offline-cache delivery remains incomplete; preserve D-B2G-027 and implementation authority D-B2G-033 |
| B2G-8.4/8.5/8.6 | Owner-accepted qualified seals D-B2G-028/029/030 | Do not reopen absent a specific regression; manual/device qualifications are not passes |
| B2G-9.0 | Owner-accepted qualified seal D-B2G-031 | Product-surface inventory |
| B2G-9.1 | Owner-accepted qualified seal D-B2G-034 | Preserve held/evidence-open cycle edges and independent-review waiver |
| B2G-9.2 | Owner-accepted qualified seal D-B2G-035 | Bounded truthfulness scope; reopen only for concrete defect/regression |
| B2G-9.3 | IN PROGRESS / NOT ACCEPTED / NOT SEALED | Active package; findings classified below |
| B2G-9.4–9.6 | Planned / not closed | Integration, independent review, product disposition |

Where a latest decision conflicts with an older report, the latest explicit owner decision controls only its stated scope. Re-fetch the current register and gate file before making status changes.

## 2. Overall M5 architecture

M5 has two related tracks: the established R0–R11 work packages and additive B2G-7 (syllabus), B2G-8 (PWA/offline), B2G-9 (product QA). B2G deliverables support R1–R9; they do not automatically close them.

### 2.1 Legacy R0–R11 crosswalk

| ID | Purpose | Required outcome |
|---|---|---|
| R0 | Project control/reproducibility/relay | Canonical manual, stable work IDs, frozen baselines, exact-SHA evidence and low-noise handover |
| R1 | Official source universe | Evidence-backed denominator, explicit exclusions/gaps; no unsupported exhaustive coverage claim |
| R2 | Authority/host/route identity | Distinct identities, aliases, shared hosts and route ownership; no slug/host conflation |
| R3 | Recruitment-role taxonomy | Evidence-backed conductor, employer, publisher, application vendor, direct recruiter and unresolved dispositions |
| R4 | Exam/route/cycle inventory | Distinct exam/post/cycle/stage rows with issuer sources; no family-only inference |
| R5 | Official syllabus/handoff | Issuer-backed stage/paper/topic/subtopic and coverage/omission matrix |
| R6 | Reader/capture/pagination/freshness | Reader per applicable host or bounded unsupported state; terminal/pagination/custody evidence |
| R7 | Classifier ground truth | Independently labelled real notices, valid denominator, per-class metrics, abstention/human-review path |
| R8 | Persistence/data contracts | Immutable Stage 1/additive Stage 2, idempotency, role/RLS boundary, non-production writes/read-back/recovery |
| R9 | Integrated final-candidate QA | Exact clean candidate, relevant M2B/M3/M4/B2G tests, consumer parity, security/privacy and operational boundary |
| R10 | M5 acceptance | One crosswalk across A–P, B0–B8, R0–R9, G-01…G-13, B2G-5…9 and explicit deferrals; owner decision |
| R11 | M6 proposal/start | Separate scope, architecture, risk/cost/safety proposal; M5 owner acceptance and separate M6 approval |

Historical baseline numbers (including 495 source observations, 13 gaps, 268 authorities, 145 hosts, 35 exam-family rows and 21 syllabus-source leads) are snapshots, not current denominators. Reuse the latest exact source register and reopen it only on a documented trigger.

### 2.2 Dependency order

```text
R0 continuous governance
  -> R1 source universe -> R2 identity/host/route
       -> R3 role taxonomy
       -> R4 exam/route/cycle -> R5 syllabus
       -> R6 reader/capture/pagination/freshness
R1–R6 + real labels -> R7 classifier
R2 + R4 + R5 + R6 + R7 -> R8 persistence/data contracts
R8 + B2G-7 + B2G-8 + B2G-9 -> R9 exact integrated QA
R9 -> R10 final evidence matrix + explicit owner acceptance
R10 -> R11 proposed M6 scope + separate owner start approval
```

Use existing accepted evidence to close crosswalk rows; do not rebuild work simply because a new senior has taken over.

## 3. B2G-7 — official syllabus evidence and learning handoff

Canonical detail: `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`.

| ID | Deliverable | Exit gate |
|---|---|---|
| 7.0 | Denominator readiness, source roles, inclusion/exclusion, candidate disposition | D-B2G-022 qualified owner-directed scope exit; not completeness certification |
| 7.1 | Source register/evidence custody normalization | Owner-accepted qualified seal; preserve seven no-overlay candidates, 9 partial/5 blocked family outcomes, source byte/denominator qualifications |
| 7.2 | Issuer scheme/syllabus inventory, bounded acquisition and verbatim extraction | Per exam/cycle/stage/paper; source version, page/section and custody evidence; unknown/unpublished/partial states explicit |
| 7.3 | Canonical hierarchy, schema/compatibility and reversible adapters | Exact issuer wording and provenance preserved; owner exception remains a waiver, never described as independent review |
| 7.4 | Coverage denominator and gap matrix | Exam × cycle × stage × paper × topic coverage, omissions and evidence quality visible |
| 7.5 | Learning-engine crosswalk | Versioned evidence-linked IDs; compatibility with lesson/quiz/question consumers |
| 7.6 | Adversarial QA / independent review | Duplicate/version/unsupported-topic tests; real and synthetic evidence distinguished; independent reviewer or explicit waiver |
| 7.7 | Qualified package handoff | Consolidated package, evidence index, consumer migration and residual register; no false completeness |

**Sequence:** reconcile latest 7.2/7.3 decisions; then finish 7.4–7.7 using the existing finite approved evidence. Do not widen external retrieval or alter canonical data beyond an explicit approval. Do not reopen sealed 7.0/7.1/7.3 absent a specific contradiction or regression.

## 4. B2G-8 — PWA and offline experience

| ID | Deliverable | Exit gate |
|---|---|---|
| 8.0 | Existing manifest/worker/routes/assets/storage/claims inventory | Every route classified; private vs public data and current behavior recorded |
| 8.1 | Freshness, route policy, exclusions, stale/fallback contract | Exact behavior/copy and owner-authorised limitations |
| 8.2 | Resource integrity, allowlist, eviction, quota, atomicity, update/rollback design | Threat model and deterministic test matrix |
| 8.3 | Reuse-first offline-cache implementation | Trust/manifest binding, controlled admission, atomicity, quota/eviction/retry, rollback/read-back and supported-device validation; remains OPEN |
| 8.4 | Poor-network/offline/update/error UX | D-B2G-028 qualified seal; retain rendered/device/localization limitations |
| 8.5 | Installability/device/accessibility | D-B2G-029 qualified seal; unrun Android/browser/AT checks remain qualifications |
| 8.6 | Performance/integrity/regression | D-B2G-030 qualified seal; does not seal B2G-8 overall while 8.3 is open |

Only 8.3 is the known outstanding feature package. Resume under D-B2G-033. No production signing keys, Cache Storage production activation, deployment, schema/security change or paid resource without separate approval. Do not re-audit 8.4–8.6 absent a concrete regression.

## 5. B2G-9 — Jobs product QA

| ID | Deliverable | Exit gate |
|---|---|---|
| 9.0 | Route/surface/state/data/source inventory | D-B2G-031 owner-qualified seal |
| 9.1 | Identity/cycle/route relation reconciliation | D-B2G-034 owner-qualified seal; held/evidence-open edges preserved |
| 9.2 | User-visible truthfulness and state claims | D-B2G-035 owner-qualified seal; narrow reopen only for concrete defect |
| 9.3 | Responsive, accessibility, privacy, security and user-path QA | In-scope findings fixed or explicitly escalated; manual/automated/deployed evidence distinguished |
| 9.4 | Exact-SHA integrated build/regression | Clean checkout; applicable Node/Python/Deno, B2G-2…8, M2B/M3/M4, route/search/feed/sitemap/internal links, snapshots/cache/offline/frozen hashes |
| 9.5 | Independent review and defect closure | Real second-person review; critical defects fixed or owner-dispositioned; waiver never mislabelled |
| 9.6 | B2G product-track disposition | Single evidence report, exact candidate and qualified residuals; not M5 acceptance |

### 5.1 F9.3-001…011 consolidated disposition

| Finding | Evidence-backed state | Package classification and next action |
|---|---|---|
| 001 IP location | IPAPI city/region fetch and profile write removed from current source; Admin Students selection/display/CSV removed; historical values/deployed or alternate paths not fully verified | Source remediation; targeted check and historical-data limitation; no destructive deletion |
| 002 Admin PIN | UI wording corrected; plaintext localStorage PIN remains; not an authentication boundary | Verify no privileged action trusts PIN; keep server role checks independent; no redesign absent demonstrated defect |
| 003 push lifecycle | Current-browser unsubscribe/re-register source exists; account linkage, retention, server cleanup and deployed lifecycle unverified | Separate browser removal from account-wide deletion; no invented retention or auto-prune |
| 004 data rights | Policy copy corrected; owner and associates confirmed inbox monitoring; delivery test, named escalation, case controls, verification/response targets and fulfilment unverified | Keep disclosure truthful; do not ask owner to reconfirm inbox coverage |
| 005 push claim | Copy separates subscription from disabled delivery | Targeted UI/runtime truthfulness check; do not broadly reopen 9.2 |
| 006/007 responsive/accessibility and deployed security | Manual browser/device/AT/no-JS and deployed Auth/RLS/function checks remain NOT RUN/UNVERIFIED | Explicit 9.3 gates; test safely or carry precise, owner-reviewed qualification |
| 008 mail-log lifecycle | Branch source updated to pending/sent/failed and retry logic; fake-client/SDK builder suites pass; production v4 was old at last read-only check | Source pass is not deployed pass; production activation separate and approval-gated |
| 009 cross-day quota | Confirmed: retry of prior-day failed row preserves old `created_at`; later today's count excludes it; global reservation race also remains | Fix attempt ledger/timestamp and atomic reservation if mail sending is within frozen 9.3 surface; otherwise mail service capability remains blocked separately. Test cross-day retry + second same-day invocation + concurrent send. Never repurpose `created_at`. |
| 010 migration registry | No authoritative production migration registry visible in read-only inspection | Prerequisite before production DDL; not by itself app defect or generic 9.3 blocker if no DDL is in scope |
| 011 table ACL | anon/auth have broad privileges incl. TRUNCATE/REFERENCES; RLS on/no policies; no direct PostgREST/HTTP TRUNCATE path demonstrated | Bounded threat-path/RPC reachability assessment; not a proven remote exploit. Reassess earlier P1 label with evidence; any change requires reviewed project-specific migration and approval |

Other mail operational risks: non-atomic global cap, stale pending recovery, provider accepted/finalization failed reconciliation, historical sent rows, provider logs and retention. These block safely enabling production sending as applicable; they do not justify repeating 9.0–9.2 audits.

**9.3 close sequence:** freeze the matrix against approved 9.3 criteria and D-B2G-035 carry-forwards; map each finding to gate relevance; fix only confirmed in-scope defects; perform the bounded reachability/security assessment; run targeted source tests and explicit manual responsive/accessibility/privacy checks once on final 9.3 candidate; independent review; record PASS / QUALIFIED / FAIL / BLOCKED and request owner acceptance. Do not repeat all B2G-2…8 integration tests here—those belong to 9.4.

## 6. Remaining M5 sequence

1. **B2G-7:** reconcile the latest 7.2/7.3 decision state; finish 7.4 denominator/gap matrix, 7.5 handoff, 7.6 adversarial/independent QA, 7.7 qualified close.
2. **B2G-8.3:** complete the only known open offline-cache feature package under D-B2G-033, including trust, atomicity, quota/eviction/retry, read-back, rollback and supported-device evidence. B2G-8 overall remains open until 8.3 accepted.
3. **B2G-9.3:** close through §5.1. Then **9.4** exact integrated regression; **9.5** independent review/defect closure; **9.6** B2G disposition.
4. **R1–R8 crosswalk:** map every existing contract/artifact/status/denominator/test/residual to its R row. Reuse accepted evidence; reopen only changed/stale/failed invariants or missing criteria.
5. **R9:** one final clean exact-candidate build and regression for all applicable product tracks and M2B/M3/M4 consumers. Record generated-output/protected-input hashes and manual/device/deployed evidence or qualifications.
6. **R10:** one matrix covering legacy A–P, B0–B8, R0–R9, G-01…G-13, B2G-5…9, owner qualifications and B2-F G-11 deferral. Every row needs requirement, denominator, source contract, exact evidence/SHA, test result, reviewer, residual, risk and owner disposition. Explicit owner acceptance is required.
7. **R11:** only after M5 acceptance, prepare separate M6 scope/architecture/cost/safety package and obtain separate owner approval.

**M5 ends only at R10 owner acceptance.** No PR draft, green CI, B2G seal or technical completion automatically accepts M5.

## 7. M6 proposed WBS — planning only; milestone remains CLOSED

M6 is not B2G-6. It cannot start until M5 is accepted and the owner separately approves the M6 scope and kickoff.

| ID | Proposed purpose | Required gate |
|---|---|---|
| M6.0 | Scope, target outcomes, exclusions, acceptance contract | Owner-approved post-M5 brief |
| M6.1 | Architecture, trust zones, APIs, data flow and threat model | Independent architecture/security review |
| M6.2 | Cost/capacity/quota/storage/compute/email feasibility | Verified actual account limits; default $0 |
| M6.3 | Production data/security foundation: authoritative migration history, schema, least-privilege Auth/RLS, secrets, backup/recovery | Read-only baseline, isolated tests, reviewed plan and per-change approval |
| M6.4 | Secure source/runtime operations: host admission, SSRF/DNS/redirect protection, sandbox, scheduler/queue, quotas/retries/idempotency | Approved threat model and sandbox; verified capacity; no runtime without approval |
| M6.5 | Durable ingestion/review: immutable Stage 1, additive Stage 2, provenance, audit, correction and adjudication | Transaction/recovery tests and role boundary |
| M6.6 | Monitoring/operations: incidents, retention, provider logs, data rights, backups/restore, runbooks | Owner-approved policy and operational readiness evidence |
| M6.7 | Controlled pilot with bounded hosts/families and rollback | Separate pilot go/no-go and explicit limited deployment approval |
| M6.8 | Production release and sustained acceptance | Explicit release approval, independent tests and proven rollback |
| M6.9 | Operations handover and improvement loop | Named owners, accepted runbook and change governance |

### M5 prerequisites not postponed into M6

Before M5 acceptance, complete or explicitly qualify whatever is needed to claim the current product safe and truthful: source/data lifecycle and disclosures, reachable security boundaries, Stage 1/Stage 2 integrity, relevant non-production persistence/recovery evidence, retention/data-rights wording, supported browser accessibility and the exact release/rollback boundary. Do not pull new recurring crawlers, Worker/Cron, production cache activation, deployment, paid infrastructure or new product features into M5 merely because M6 proposes them.

## 8. Next senior's first actions

1. Refresh live PR #30 and the control-reset PR; verify branch/base/head and exact SHA.
2. Read Session 463 and this §5.1. Build/refresh the compact finding matrix from existing evidence; do not repeat discovery.
3. Decide whether mail send is in the frozen 9.3 user-facing scope; classify F9.3-009 accordingly and fix the confirmed defect before accepting that capability.
4. Complete bounded F9.3-011 reachability assessment and any required manual/device/a11y checks.
5. Close 9.3 via independent review and owner request; then 9.4, 9.5 and 9.6.
6. Crosswalk existing R1–R8 artifacts; close B2G-7 and B2G-8.3 residuals without reopening accepted predecessor work.
7. Do not start M6 or alter production.

## 9. Update rules

A milestone changes only when its frozen criteria and owner gates are met. Qualified seal preserves non-passes; deferred is not complete; blocked names the exact action it blocks; not run is never pass. Any scope, denominator, exception or acceptance change requires a decision record before execution.
