# M5 R10 — cross-package acceptance matrix, working revision 0.2

**Status:** IN PROGRESS — R0–R11 / B0–B8 / B2G / G-01…G-13 CROSSWALK ENTERED; A–P PER-LETTER MAPPING AND ROW-LEVEL EVIDENCE JOINS INCOMPLETE; NOT OWNER-ACCEPTED.  
**Session:** 483 — 12 December 2026.  
**Working branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`.  
**Exact changed-code candidate covered by latest CI:** `8722e9f050851005c2b1db7ea7c75d58338e0393`. Later docs-only commits update this matrix and controls; they do not change that tested application candidate.  
**Prior exact integrated 9.4 candidate:** `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) SUCCESS, 6/6 jobs.  
**Latest changed-candidate integrated run:** [48984222318](https://github.com/eduapexia-hub/apexia/actions/runs/48984222318), **5/6 jobs PASS** at `8722e9f050851005c2b1db7ea7c75d58338e0393`; the anonymous Jobs API probe failed closed before sending any request because required GitHub repository Variables were absent. The other five jobs passed. This does not replace the prior 9.4 exact-candidate result or constitute full current-head acceptance.

This revision is an evidence-backed working crosswalk based on the active acceptance-gates table, current work register, master execution plan, M5 baseline/carry-forward, decisions, evidence index and session reports. G-01…G-13 are now transcribed with their evidence-backed dispositions. The 23-Nov A–P per-letter definitions remain unrecovered, and every mapped row still needs its exact artifact/SHA/date join. It is not the final audit. A row is not considered closed merely because a related package or test passed.

## 1. Disposition vocabulary

- **ACCEPTED / SEALED WITH QUALIFICATIONS:** owner decision exists; qualifications remain active.
- **COMPLETED:** the bounded technical deliverable and its stated evidence pass; does not close its parent package automatically.
- **PARTIAL / IN PROGRESS:** some required evidence or implementation exists, but exit criteria remain.
- **OPEN / NOT STARTED:** criterion or work item has not been completed.
- **BLOCKED:** a named prerequisite prevents the next action.
- **DEFERRED / OPEN / NOT SEALED:** owner-directed deferral; criteria are retained and not waived.
- **NOT RUN / UNVERIFIED / UNKNOWN / HELD / CONTRADICTED:** separate states; never converted to PASS by inference.

## 2. R0–R11 crosswalk

| R | Requirement | Current evidence and disposition | R10 status / next action |
|---|---|---|---|
| R0 | Project control, reproducibility and relay | Master manual v3.0, current-state checkpoints, decision log, work register, evidence index, session reports; Sessions 477–483. Session 482 records the sole-owner 9.5 outcome and 9.6 disposition. | **CONTINUOUS — EVIDENCE PRESENT, FINAL RECONCILIATION OPEN.** Fetch back final control files after the final candidate; preserve exact tested source SHA separately from later docs-only or source descendants. |
| R1 | Official source universe | B1 evidence phase is owner-accepted/complete with qualifications; 495 observations and 13 known gaps were recorded. 26 IGOD rows were unexposed; P&RD hierarchy and PSU list are not exhaustive; PC-B-001 and PC-B-005 remain open. B0's historic 214-authority reconstruction is not a modern unique-site denominator. | **PARTIAL / NOT COMPLETE.** Map the 495 observation ledger and its denominator, preserve all 13 gaps, distinguish primary/secondary/derivative observations, and obtain explicit dispositions for every unexposed or unverified item. Do not claim exhaustive West Bengal coverage. |
| R2 | Authority, host and route identity | B2 remains OPEN. Current catalogue has 268 authority rows; P4 host work includes 145 hosts, with 62 detailed M5-derived host assignments. CF-M5-07 has 13 family plus 2 listing disputes; 19 historical-parser/M5-family differences and 7 public-label differences are distinct denominators; M5-FA-023 is a priority identity conflict. | **OPEN.** Reconcile authority, host, alias, shared-host, listing route, reader family and disposition as distinct fields. Preserve unresolved aliases and conflicts; do not infer a family from a historic parser label. |
| R3 | Recruitment/conducting/publishing/application role taxonomy | B3 remains OPEN; work-register exit requires first-party evidence for roles or explicit unresolved status. | **OPEN.** Crosswalk every role edge to its primary source; keep conductor, employer, publisher, application vendor and direct recruiter distinct. |
| R4 | Exam/post/route/cycle inventory | B4 is PARTIAL. A 35-family historical denominator exists but is not the recruitment-cycle denominator; source-backed cycle and route associations remain held, unbound or unresolved. B2G-9.1 added 27 cycle records, 27 cycle-role edges and 2 aliases; 20 verified / 7 review-required, with additional cycle-gap and held/evidence-open dispositions preserved. | **PARTIAL.** Keep exam family, post, recruiting cycle, stage and notice separate. Crosswalk all 35 families and 37 historical cycle gaps without treating counts as a frozen cycle denominator. |
| R5 | Official syllabus and learning handoff | B5 remains OPEN. The 21 syllabus-source rows are research leads, not a complete stage/paper/subject/topic corpus; official current version, cycle mapping and full hierarchy remain incomplete. | **OPEN.** Reuse the existing B2G-7.2/7.3 evidence. Preserve unpublished, missing, partial and issuer-access states; map each relevant cycle/stage/paper/topic or explicitly mark it unresolved. |
| R6 | Reader, capture, pagination and freshness | B6 remains PARTIAL. 62-host assignment register is reconstructed; four WordPress HTML profiles were source-verified at the historical checkpoint, three other WordPress rows explicitly non-profile/blocked; WBCSC custom reader remains PARTIAL because pagination pages 2–4 are not safely traversed. Other families and current readiness states require exact evidence. | **PARTIAL.** Reconcile all 62 host assignments, 62-family denominators, per-host capture hashes, pagination stop evidence, reader state and fixture coverage. Keep source snapshots time-bounded. |
| R7 | Classifier ground truth | B7 remains OPEN. Existing rules/tests are not a representative independently labelled live-notice sample; historical titleless/unclassified denominators remain. | **OPEN.** Establish a real notice/negative sample across applicable families, label provenance, adjudication, class balance, per-class precision/recall and an abstention/human-review path. Do not count synthetic fixtures as real ground truth. |
| R8 | Persistence/data contracts | B8 is IN PROGRESS. Python Stage 1/Stage 2 contracts and validation-only SQL/test work exist. The checked-in M5 Stage 1/2 objects remain in-memory; no `job_notices` DDL was found in the inspected repository SQL; `notifications_posts`, `sources` and `feed_items` have different existing semantics. Deployed catalog/migration history and final approved persistence table contract remain unverified. The authenticated validation JWT/REST harness waits on a protected secret. | **IN PROGRESS / PRODUCTION COMPATIBILITY BLOCKED.** Keep WP-M5.6 blocked until the read-only deployed schema/migration baseline and authoritative owner-approved immutable Stage 1 / append-only Stage 2 persistence contract exist. Test only in an isolated non-production database; no production writes. |
| R9 | Exact final-candidate integrated QA | Prior candidate `0e2e94ed49c92b41ae6fcd3894a05116edacc236` passed Actions 48974218163, 6/6. Current descendant `8722e9f050851005c2b1db7ea7c75d58338e0393` changed source client/configuration and has 5/6 jobs passing; the API job stopped before any HTTP request because the new Variables were absent. Web regression, mail, Python, synthetic PostgreSQL and B2G-7.3 jobs passed on the current candidate. Manual/device/deployed/privacy gates remain. | **PARTIAL — FINAL CANDIDATE NOT YET ACCEPTABLE.** Provision current safe configuration, rerun the API probe, then run the final integrated workflow on the exact final source candidate. Preserve manual/deployed evidence as NOT RUN/UNVERIFIED until performed. |
| R10 | Cross-package M5 acceptance and owner decision | This document is the working crosswalk. The owner accepted 9.5 with qualifications and 9.6 is technically complete with qualifications; those do not equal M5 acceptance. | **IN PROGRESS.** Complete every applicable legacy A–P, B0–B8, R0–R9, G-01…G-13 and B2G-5…9 row, include all unknowns and deferrals, then present one exact final candidate for explicit owner M5 acceptance. |
| R11 | M6 proposal and start | M6.0–M6.9 is planning only. Owner has not accepted M5 or separately approved M6 kickoff. | **CLOSED / NOT ELIGIBLE.** Prepare/activate only after R10 M5 owner acceptance and separate scope, cost and safety approval. |

## 3. B0–B8 crosswalk

| Package | Current recorded position | R10 qualification |
|---|---|---|
| B0 — historic 214-authority source recovery | COMPLETED WITH QUALIFICATIONS | Historic 214-row parser baseline and 14 core-file hashes were reconciled. This does not resolve current G-02, CF-M5-07, B2 or B6. |
| B1 — official source universe | COMPLETE WITH QUALIFICATIONS | Evidence phase sealed; global R1 remains PARTIAL. 13 gaps, 26 unexposed IGOD rows and other enumerated source/route limits stay visible. |
| B2 — authority/host/route identity | OPEN | 268-authority/145-host/62-assignment lineage and conflict reconciliation remains incomplete. |
| B3 — role taxonomy | OPEN | Every role requires primary evidence or an explicit unresolved state. |
| B4 — exam/cycle inventory | PARTIAL | 35 family rows do not represent a verified cycle denominator; cycle/stage/route gaps remain. |
| B5 — syllabus handoff | OPEN | 21 source leads are not the complete official cycle/stage/paper/topic hierarchy. |
| B6 — reader coverage | PARTIAL | Reconstructed host assignments and reader dispositions remain incomplete; pagination and family fixture coverage are still qualifications. |
| B7 — classifier ground truth | OPEN | Real labelled sample, adjudication and per-class measures remain absent/incomplete. |
| B8 — Stage 1/Stage 2 persistence | IN PROGRESS | Contract/validation evidence exists; deployed schema, protected authenticated write/read-back, production compatibility and recovery remain unverified or blocked. |

## 4. B2G-5 through B2G-9 crosswalk

| Package | Current recorded position | R10 treatment |
|---|---|---|
| B2G-5 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — OFFLINE ONLY (D-B2G-019) | Reuse accepted offline contracts and tests. Preserve no live transport, durable DB atomicity/recovery, authenticated durable review/publication and account-headroom qualifications. |
| B2G-6 | Documentary strategy accepted/approved with qualifications; separate from M6 | Keep the walled-host/corroboration strategy separate from M6. No recurring runtime, host admission, worker/cron or production implementation is inferred. |
| B2G-7.0 | Qualified owner-directed scope exit (D-B2G-022); denominator not certified | Do not reopen routine scope decisions; source/cycle denominator remains partial. |
| B2G-7.1 | Owner-accepted qualified seal | Reuse normalized source register/custody. Keep the seven no-overlay candidates and partial/blocked outcomes visible. |
| B2G-7.2 | Owner-accepted qualified seal | Documentary/source extraction qualifications remain. Do not imply complete official syllabus coverage. |
| B2G-7.3 | Owner-approved qualified reconciliation; isolated regression 74/74 on the 9.4 tested candidate | Preserve 27 cycles/27 edges/2 aliases, legacy parity and held/evidence-open relations. 7.4–7.7 are still required for full B2G-7 handoff. |
| B2G-7.4 | NOT COMPLETE | Coverage denominator and gap matrix across exam × cycle × stage × paper × topic required. |
| B2G-7.5 | NOT COMPLETE | Versioned evidence-linked learning-engine crosswalk and consumer compatibility required. |
| B2G-7.6 | NOT COMPLETE | Adversarial validation and sole-owner disposition with synthetic/real evidence clearly separated. |
| B2G-7.7 | NOT COMPLETE | Consolidated package, evidence index, consumer migration and residual register required. |
| B2G-8.3 | OPEN / NOT SEALED | D-B2G-033 authorizes a bounded implementation candidate only. Trust/manifest authenticity, integrity, atomic admission/update, quota/eviction/retry, rollback/read-back and supported-device verification remain release gates. Current worker/cache behavior must not be called production offline-cache delivery. |
| B2G-8.4 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-028) | Reuse accepted poor-network/update/error UX evidence; retain device/localization/manual qualifications. |
| B2G-8.5 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-029) | Reuse installability/source regression; physical Android/browser, assistive technology, zoom/reflow and rendered contrast checks remain NOT RUN where no evidence exists. |
| B2G-8.6 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-030) | Reuse 62/62 explicit tests and static audit; fresh browser/CWV/device/offline/manual tests remain NOT RUN. Does not close B2G-8 while 8.3 is open. |
| B2G-9.0 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-031) | Reuse Jobs surface inventory; per-path artifacts and manual runtime remain qualified. |
| B2G-9.1 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-034) | Preserve 27 cycle/role edges, legacy parity and held/contradicted/evidence-open relations; do not reopen without a specific trigger. |
| B2G-9.2 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-035) | Narrow truthfulness scope; only concrete defect triggers reopening. |
| B2G-9.3 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY (D-B2G-036) | Manual/deployed/privacy/security qualifications remain open; do not describe as production readiness. |
| B2G-9.4 | COMPLETED on exact source `0e2e94e…`, Actions 48974218163, 6/6 | Historical exact-candidate pass; current source descendant needs current complete final-candidate CI. |
| B2G-9.5 | OWNER-ACCEPTED — ACCEPT WITH EXPLICIT QUALIFICATIONS (D-B2G-038) | Sole-owner review, not independent peer review. |
| B2G-9.6 | TECHNICAL COMPLETE WITH QUALIFICATIONS | See `reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md`; not M5 acceptance. |

## 5. Global M5 G-01…G-13 crosswalk

The authoritative legacy gate definitions and historic dispositions are transcribed from `docs/project-control/ACCEPTANCE_GATES.md` (23-Nov M5 gate table, with later owner decisions applied). They remain separate from B0–B8, R0–R11 and additive B2G-5…9.

| Gate | Required evidence | Current evidence-backed disposition | R10 treatment |
|---|---|---|---|
| G-01 Scope and authority population | Approved in-scope source universe; 268/145/62 reconciliation; exclusions and denominator | **PARTIAL / FAIL FOR COMPLETENESS CLAIM.** B1 evidence phase is sealed with qualifications, but source-universe discovery is incomplete. PC-B-001 and PC-B-005 remain open; 26 IGOD results unenumerated; dynamic Panchayat lower tiers and full PSU census not established; 268/145/62 reconciliation is separate B2/CF-M5-07 work. | Preserve B1's qualified seal, but do not pass global G-01 or claim exhaustive source coverage. |
| G-02 Canonical source identity | Authority ↔ host ↔ source route crosswalk with aliases, shared-host and conflicts | **FAIL / OPEN.** Historic 214 parser recovery is qualified only; current 214/145/62 identity, alias and route crosswalk is incomplete. 13 family + 2 listing decisions, 19 parser/family differences, 7 public-label differences and M5-FA-023 remain. | Keep B2 and CF-M5-07 open. Distinguish the four separate denominators; no identity/family inference. |
| G-03 Official recruitment-source coverage | Evidence-backed route/disposition for all in-scope bodies and source families | **FAIL.** 62 assignments reconstructed; source/reader evidence partial; 83 historical non-parseable hosts still need disposition. | Finish host/site/route dispositions and source-denominator crosswalk. |
| G-04 Reader family correctness | Each applicable route has correct evidence-backed family/profile or explicit non-reader state | **PARTIAL.** Four WordPress profiles were verified at the recorded checkpoint; five custom dispositions existed but no end-to-end custom reader was established; two NIC rows uninspected; S3WaaS issues remain. | Reconcile every assignment to verified reader family or explicit non-reader/blocked state; pin captures and hashes. |
| G-05 Pagination and archive completeness | First/later pages, stop conditions, duplicates, errors and declared-total reconciliation | **PARTIAL / FAIL FOR GLOBAL COMPLETENESS.** WBCSC ASP.NET pagination remains incomplete; Bankura 42-page discrepancy and Alipurduar conflict remain; all-family pagination coverage absent. | Retain per-host pagination stop evidence and incomplete/blocked states; do not infer archive completeness. |
| G-06 Classification accuracy | Frozen independently labelled real notice sample; per-class precision/recall and false positive/negative outcomes | **FAIL.** No representative labelled real-notice dataset; real-world classifier accuracy unknown. | Keep B7 open until a genuine adjudicated sample and metrics are produced. Synthetic fixtures are not ground truth. |
| G-07 Exam/recruitment-route inventory | Distinct exam/post/route/cycle records with official source and verified fields | **FAIL (legacy gate snapshot).** The cited gate snapshot recorded 35 exam rows with `source_url=null` and no completeness proof. Later B2G-9.1 added 27 cycle/27 role edges, but this does not prove the full original G-07 denominator. | Reconcile latest B4/R4 and B2G-9.1 cycle contract to original G-07; keep the older 35-row snapshot distinct from current exact-cycle evidence. |
| G-08 Official syllabus coverage | Official sources mapped by stage/paper/subject/topic, with gaps explicit | **FAIL (legacy gate snapshot).** Topics were missing from the corpus for all 35 rows in the cited gate snapshot; 17 PASS / 18 PARTIAL stage-subject checks did not establish the full official syllabus denominator. | Reconcile current B5/R5 and B2G-7.2/7.3 evidence. Keep 7.4 coverage matrix and 7.5 handoff open. |
| G-09 Stage 1 / Stage 2 persistence | Owner-approved contract, actual deployed schema/migrations, permissions and non-production proof | **PASS — VALIDATION SCOPE ONLY** in the legacy gate table. Sessions 41–43 and Actions run #65 attempt 2 reportedly verified Auth-issued student/owner JWT RLS behaviour, Stage 1/Stage 2 service-role REST write/read-back, idempotency/immutability and fixture cleanup on the validation project. This is not production schema or migration proof. | Preserve the bounded validation pass. R8 remains IN PROGRESS / production compatibility blocked because production deployed schema/migration state and authoritative final Stage 1/Stage 2 storage contract remain unverified. |
| G-10 Integration and regression | Full suite and relevant M4 checks on exact final-candidate SHA; error/boundary tests | **PASS — B2F CANDIDATE REGRESSION / BUILD SCOPE ONLY** on historical exact implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`, Actions run #65 attempt 2, all five jobs. It is not the current PR #32 final candidate. Current PR #32 descendant `8722e9f050851005c2b1db7ea7c75d58338e0393` passed 5/6; its API probe blocked before HTTP because variables were missing. | Keep the historic bounded pass, but require exact final-candidate R9 validation. Do not conflate the older SHA or new 5/6 run with current final acceptance. |
| G-11 Operations and continuity | Owner-approved encrypted production backup scope, independent retention, PG17 restore, integrity verification and rollback/recovery | **DEFERRED / OPEN / NOT SEALED** under D-B2F-G11-014 (1 Dec 2026). Earlier technical status was PARTIAL / OPEN / BLOCKED: no export, no encrypted backup, no isolated production restore or rollback; cost headroom, encryption/key custody and transfer path remained unproven. | Respect owner deferral. Preserve the full manifest, encryption/key custody, transfer, isolated PG17 restore, integrity and rollback criteria. No gate passed or waived. |
| G-12 Risk disclosure and independence | All gates reported with evidence; unresolved risks/deferred work visible; senior independent review | **PARTIAL.** Risk-review/session disclosures exist, but the legacy table said final independent B2F gate reconciliation and acceptance report remained outstanding. D-B2G-037 subsequently establishes owner-only milestone review; do not label owner review independent or add a second reviewer. | Keep full risk disclosure and final cross-package owner disposition in R10. State that owner-only policy changes review authority and does not create independent certification. |
| G-13 Owner acceptance | Explicit owner decision on M5 criteria/exceptions and separate M5 acceptance record | **NOT ACCEPTED.** The legacy table says original O1–O7 wording and verbatim owner decisions were not fully recovered; no replacement criteria were invented. Sessions 482–483 accepted B2G-9.5 and recorded 9.6, but not M5. | Recover original O1–O7 / owner decisions, reconcile all R10 rows and obtain a distinct explicit owner M5 acceptance. |

**Important:** Later B2G work adds evidence to legacy gates but does not silently rewrite the legacy gate's denominator or original requirement. G-09/G-10 PASS statements above are bounded to their cited validation/candidate scope. G-13 remains NOT ACCEPTED until M5 itself is explicitly accepted.

## 6. Legacy 23-Nov A–P obligations

The 16 legacy A–P obligations remain mandatory inputs to R10. The current master execution plan specifies their inclusion but this revision has not yet recovered a single authoritative per-letter A–P definition table. No letter is silently marked complete.

| Legacy obligation | R10 status |
|---|---|
| A | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| B | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| C | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| D | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| E | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| F | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| G | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| H | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| I | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| J | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| K | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| L | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| M | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| N | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| O | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |
| P | DEFINITION / EVIDENCE MAPPING NOT YET RECORDED |

## 7. Specific carry-forward / blocker register

| ID / area | Current position | R10 action |
|---|---|---|
| CF-M5-07 | 13 family + 2 listing disputes; source family disagreement remains | Resolve with exact one-row-per-host evidence table before claiming family reader assignment complete. |
| CF-M5-08 | Alipurduar item-bearing layout not verified in cited capture | Keep host-specific claim bounded; obtain real listing or retain EMPTY-only/unknown disposition. |
| CF-M5-10 | Non-parseable host buckets include NO-ANSWER-HERE / LIST-NOT-FOUND / NEEDS-BROWSER | Preserve explicit disposition for each host; scope NEEDS-BROWSER separately. |
| CF-M5-11 | Real listing fixture coverage across each family incomplete | Require at least one hash-pinned real listing per applicable family; synthetic fixtures are separate. |
| CF-M5-12 | Classifier sample too small / real labelled ground truth incomplete | Keep B7 open until representative labelled corpus and metrics exist. |
| CF-M5-13 | O1–O7 are engineering proposals in baseline / carry-forward; owner confirmation is not located | Do not describe these proposed exit tests as owner-approved unless the later owner decision is found. |
| CF-M5-15 | Stage 1/Stage 2 persistence table and deployed schema state unavailable | Keep WP-M5.6 blocked; no table/RPC/migration changes without baseline and explicit approval. |
| F9.3-010 | Hard blocker for production DDL/SQL/migration/ACL/RPC | Requires authoritative read-only production schema-only baseline and provenance before any production DB change. |
| Jobs API / F9.3-007/011 | Prior row-free HTTP 200 reachability and 401 negative control were proven at an earlier exact candidate; hostile path, external consumers, API contract, ACL/default privileges remain open | Current candidate probe is **BLOCKED before any request** pending fresh GitHub Variables. Restore a valid modern publishable key only through secure account settings; then re-run. Do not use an old committed key. |
| Supabase browser configuration | PR #32 now requires env URL and modern `sb_publishable_` key; stale source fallback removed; login reports actual configuration. Latest CI API job exited before sending requests because repository Variables are absent. | Owner creates current key in Supabase and adds URL/key as GitHub Actions Variables and Cloudflare Pages environment values. Never add secret/server key to browser variables. |
| Mail | Brevo / owner 275 per day / gold-yellow template confirmed in source; production mail v4 and push v3 unchanged | Actual provider delivery, Outlook rendering, replacement function secrets and retry/concurrency behaviour remain unverified. Keep $0, no paid upgrade, no cap increase. |
| Accessibility / device | Automated source contracts are not physical/manual validation | Android/browser, keyboard, screen reader, contrast, zoom/reflow and no-JS remain NOT RUN / UNVERIFIED unless evidenced. |
| Data rights / retention | Source-level corrections and draft SOPs exist; full operational workflow and provider/backup copy deletion not evidenced | Preserve NOT RUN / UNVERIFIED until identity, case, handler, escalation, request fulfilment and propagation are tested/documented. |
| B2G-8.3 | OPEN / NOT SEALED | Keep trust, integrity, quota, atomic update/rollback, read-back and supported-device gates visible. |
| B2-F G-11 | DEFERRED / OPEN / NOT SEALED | Explicit owner disposition needed; no criteria waived. |

## 8. Current exact-candidate validation ledger

| Candidate / run | Result | Meaning |
|---|---|---|
| `0e2e94ed49c92b41ae6fcd3894a05116edacc236` / Actions 48974218163 | 6/6 PASS | Completed B2G-9.4 exact-candidate regression only. |
| `8722e9f050851005c2b1db7ea7c75d58338e0393` / Actions 48984222318 | 5/6 PASS; anonymous API job fails closed | Mail lifecycle, web build/regression, M5 Python, B2G-7.3 and synthetic PostgreSQL 17 pass. API job logged missing repository Variables and exited before any request. Full current-candidate 6/6 not claimed. |
| `8722e9f050851005c2b1db7ea7c75d58338e0393` / Actions 48984222267 | PASS | B2G-7.3 isolated network-disabled synthetic adapter suite. |
| `8722e9f050851005c2b1db7ea7c75d58338e0393` / Actions 48984222236 | BLOCKED before HTTP | Same fail-closed API configuration issue; log states no request sent. |

## 9. R10 completion rules and next actions

1. Recover the authoritative per-letter definition source for legacy A–P. G-01…G-13 criteria/statuses are now transcribed from the acceptance-gates table; verify each definition/version against the 23-Nov directive if it is later recovered. Do not invent missing A–P titles.
2. Join every B0–B8 and R0–R9 work-register item to its controlling decision, report, artifact, denominator, exact tested SHA and residual.
3. Resolve contradictions using the latest explicit owner decision; preserve historic status as history, not current fact.
4. Reuse frozen baselines; reopen only for source/denominator/contract changes, failed invariants, changed security boundaries, stale evidence or a specific missing exit criterion.
5. Distinguish technical pass from owner acceptance, manual pass, deployed verification and release readiness.
6. Run current-candidate API probe only after modern public publishable configuration has been securely provisioned. Do not send secrets through chat.
7. Create one final matrix with all criteria and explicit owner qualifications/deferrals, then run the applicable exact final-candidate R9 suite.
8. Present M5 for explicit owner acceptance at the exact final SHA. M6 remains separate and requires a fresh scope/cost/safety kickoff approval.

## 10. Not authorised by R10

No production schema/SQL/ACL/RPC/Auth/data write, Edge Function deployment, Cron/scheduling/cache activation, email or push send, provider call, deletion/retention mutation, secret change, paid resource, PR merge/close, branch rewrite, default-branch update, M5 acceptance or M6 kickoff is authorised by this working matrix.
