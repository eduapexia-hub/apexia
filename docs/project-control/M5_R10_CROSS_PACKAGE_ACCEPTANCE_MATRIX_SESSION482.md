# M5 R10 — initial cross-package acceptance work plan (Session 482)

**Status:** IN PROGRESS — NOT AN ACCEPTANCE MATRIX; NOT OWNER-ACCEPTED.  
**Purpose:** bounded reconciliation pass required before M5 owner acceptance.  
**Source of truth:** `ApexJobMasterGPT.md`, `M5_M6_MASTER_EXECUTION_PLAN.md`, `WORK_REGISTER.csv`, `ACCEPTANCE_GATES.md`, `CURRENT_STATE.md`, `DECISIONS.md`, `BLOCKERS.md`, `EVIDENCE_INDEX.md` and indexed reports.

## 1. R10 exit contract

Map every applicable item from legacy A–P; B0–B8; R0–R9; G-01…G-13; B2G-5, B2G-6, B2G-7, B2G-8 and B2G-9; every owner qualification and every held/partial/unknown/deferred item, including B2-F G-11.

Every row records: stable ID; denominator or explicit N/A; source/contract; exact evidence and SHA/date; test type/result; reviewer/owner disposition; residual risk; dependency; final status; next action. Keep NOT FOUND, UNKNOWN, NOT RUN, UNVERIFIED, HELD, PARTIAL, CONTRADICTED and DEFERRED distinct.

## 2. Confirmed starting dispositions

| Workstream | Reusable evidence / decision | R10 treatment |
|---|---|---|
| R0 | Current manual and Sessions 477–482 | Reuse governance records; verify final fetched-back controls at final candidate. |
| R1–R6 | Existing source, authority, role, cycle, syllabus and reader/capture inventories and decisions | Crosswalk registers and denominators; do not repeat discovery. Preserve source-byte gaps and held rows. |
| R7 | Existing classifier and labelled-data contracts | Verify real labelled denominator, per-class metrics and abstention evidence; do not infer from synthetic data or counts. |
| R8 | Stage 1/2 persistence contracts and B2G-9.4 synthetic PostgreSQL 17 contract | Synthetic PG17 is not production parity; migration history and ACL baseline remain open. |
| R9 | B2G-9.4 exact-candidate CI, 9.5 owner acceptance, 9.6 product disposition | Reuse `0e2e94ed49c92b41ae6fcd3894a05116edacc236` for that CI claim; validate final M5 source candidate. Keep manual/deployed/security/privacy residuals. |
| B2G-5 | D-B2G-019 qualified offline-only seal | Preserve transport, durable runtime, authentication, headroom and recovery qualifications. |
| B2G-6 | Watchdog Tier 2 strategy | Keep separate from M6; preserve planning/implementation boundary. |
| B2G-7 | D-B2G-022 and existing 7.1/7.2/7.3 records | Reconcile current 7.2/7.3 owner decisions and denominator/coverage/handoff criteria before declaring B2G-7 complete. |
| B2G-8 | D-B2G-027…033 and 8.4/8.5/8.6 qualified seals | B2G-8.3 remains OPEN / NOT SEALED; do not infer B2G-8 completion. |
| B2G-9 | D-B2G-031/034/035/036/037/038 and Sessions 480–482 | 9.3 qualified seal; 9.4 integrated pass; 9.5 owner-accepted with qualifications; 9.6 product disposition technically complete with qualifications. |

## 3. Mandatory carry-forward items

1. B2G-8.3 remains OPEN / NOT SEALED.
2. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED; all exit criteria remain in the matrix for explicit owner disposition.
3. F9.3-010 blocks production DDL/SQL/migration/ACL/RPC pending authoritative read-only production schema-only baseline and provenance.
4. Jobs API hostile-path review, external/partner consumer census, owner API contract and complete least-privilege/default-ACL remain open.
5. Production mail v4/push v3 are not upgraded by the branch candidate. Brevo credentials, actual delivery, production cap concurrency, stale-pending/retention and data-rights evidence remain qualifications.
6. Manual/device/browser/keyboard/screen-reader/contrast/200% zoom/no-JS and responsive checks remain NOT RUN / UNVERIFIED unless separately evidenced.
7. Data lifecycle, deletion propagation to historical/provider/backup copies, mailbox case/identity/escalation/fulfilment and provider verification remain open.
8. Replacement Supabase client/server and Edge Function secrets must stay in their correct secure stores; no credential values in Git, comments, reports or screenshots.

## 4. Work sequence

1. Extract latest unique active work items from the register and group by R0–R9 / legacy A–P / B0–B8 / G-01…G-13 / B2G-5…9.
2. Join each to its decision, evidence index, acceptance gate, report and exact tested SHA.
3. Resolve duplicate/stale statuses using latest explicit owner decisions and indexed report precedence; preserve history.
4. Mark only evidenced closures. Classify residuals as mandatory blocker, in-scope defect, cross-package prerequisite, bounded risk, deferred/owner decision or closed/qualified.
5. Produce one final matrix and compact residual summary; run final-candidate tests required by changed source/workflow or R9 gate.
6. Present M5 for explicit owner acceptance at exact final SHA and qualifications. No M6 start follows automatically.

## 5. Not authorised by R10

No production schema/SQL/ACL/RPC/Auth/data write, function deployment, Cron/scheduling/cache activation, mail or push send, provider call, deletion/retention mutation, secret change, paid resource, PR merge/close, branch rewrite, main update or M6 kickoff is authorised by this work plan.
