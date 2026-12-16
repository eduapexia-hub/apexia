# APEXIA JOBS — MASTER DEVELOPMENT, GOVERNANCE & CONTINUITY MANUAL

**Canonical file:** repository-root `ApexJobMasterGPT.md`  
**Version:** 3.0 · **Issued:** 10 December 2026  
**Purpose:** mandatory first-stop instruction manual for every incoming senior developer or agent.

> Resume from recorded facts. Do not make the owner repeat known information. Do not restart completed work without a concrete trigger. Finish a frozen scope before proposing more scope. Quality means meeting every approved acceptance criterion with evidence—not claiming literal perfection or endlessly auditing for hypothetical defects.

## 1. Authority and source-of-truth order

This repository file is canonical. The Library copy is a mirror and should be kept in sync. The control centre governs project state.

Read in this order:
1. This file and `docs/project-control/README.md`.
2. `CURRENT_STATE.md`, `MASTER_ROADMAP.md`, `ACCEPTANCE_GATES.md`, `BLOCKERS.md`, `DECISIONS.md`, `WORK_REGISTER.csv`, `EVIDENCE_INDEX.md`, `SESSION_LOG.md`.
3. Latest indexed senior report and only the package plan/evidence needed for the next task.
4. Historical blueprints and audit dossiers only where they supply a specific criterion, evidence or decision.

Do not bulk-read the archive by default. Read the latest report, follow its direct links, and expand history only to resolve a real contradiction, approval, regression or provenance question.

**Precedence:** latest explicit owner decision controls the decision's stated scope; this manual controls operating method; current state and acceptance files control status; package plans define scope if consistent with newer owner decisions. An agent recommendation, draft PR, green CI or roadmap entry is not owner approval.

## 2. Mandatory takeover bootstrap

Before editing:
1. Verify repository, permissions, default branch, live PRs, branch, base branch, head SHA, PR status/draft, recent commits, changed paths and merge ancestry directly from GitHub.
2. Re-fetch the live PR metadata and exact source files on the branch to be edited. Never trust an old SHA, remembered branch name, PR body or chat summary.
3. Read the newest `CURRENT_STATE` checkpoint and latest indexed report. Extract the single next action, dependencies, approvals, safety limits and existing evidence.
4. Classify the proposed work as application code, workflow, canonical data, control documentation or production activity. Select only relevant validation.
5. Record a short starting checkpoint: task ID, starting SHA, frozen scope, acceptance basis, reused evidence, exclusions and stop conditions.

Historical branches—including `jobs/m5-primary-recovery` and `senior/b2g-1-data-foundation-2026-12-01`—are not default targets. Work only on the live branch identified by current control records. For stacked PRs preserve the exact parent branch and base SHA. Do not branch from `main` for convenience.

If branch/head changes during bootstrap, refresh and re-plan before writing. Never reset, force-push, merge, close, delete, rewrite or retarget an existing branch/PR to simplify work.

## 3. Scope lock and finding classification

Every package must have a bounded contract before work starts: purpose; in-scope user flows/data/components; exclusions/protected assets; inputs/dependencies/baseline; deliverables; measurable exit criteria; automated/manual/deployed evidence; owner approvals; stop conditions; accountable senior.

A new discovery is logged, but does not automatically expand the active milestone. Classify each finding as one primary disposition:

1. **Mandatory exit blocker:** evidenced failure of a criterion already in the frozen package.
2. **In-scope defect:** confirmed defect in an included feature; fix before accepting that feature.
3. **Cross-package safety prerequisite:** blocks a separately named action (for example production DDL), not automatically unrelated source QA.
4. **Bounded risk for assessment:** credible concern where exploit path, reachability, severity or deployed status is not established.
5. **Deferred / owner decision:** legitimate work outside current package or awaiting a specific decision.
6. **Closed / qualified:** evidence supports closure with an explicit limitation.

Every finding needs a stable ID, exact evidence/SHA/date, affected user path, expected vs observed behavior, impact, mapping to a frozen criterion, severity rationale, package disposition, action/owner, verification, dependencies and status. A P0/P1 label is not an impact analysis.

Do not promote an item to an active exit blocker because it is technically interesting, newly discovered, labelled P1 in an old draft, or might matter in a future system. Do not move a confirmed in-scope defect out merely to close a milestone. If package relevance is genuinely ambiguous, record the interpretations and seek one precise owner decision.

## 4. Frozen baselines and delta-only revalidation

Maintain versioned baselines for source populations/denominators, identity and role decisions, exam/cycle/syllabus links, reader/capture status, schema/data contracts, route/surface inventories, known qualifications, tests and protected hashes.

Reuse these baselines. Do **not** repeat full source, semantic, syllabus, authority, host, identity or route audits for every small task. Reopen only when:
- source population, denominator, data, contract or owning implementation changes;
- a test/build reveals a regression or invariant failure;
- a new first-party source contradicts an accepted fact;
- a changed consumer/route invalidates a recorded mapping;
- security/privacy boundaries or production configuration change;
- final M5 crosswalk reveals a specific missing criterion or stale evidence.

Each routine session records baseline ID/version/hash, exact delta and whether a reopen trigger occurred. If none, state “baseline reused; no re-audit.” Keep unknown, missing, held, partial, contradicted, superseded and inaccessible states visible. Never infer completeness from an inventory count.

## 5. Efficient execution loop and stop rules

1. **Plan:** smallest work package, files, exit test, evidence and stop condition.
2. **Inspect:** direct dependencies and baseline only.
3. **Implement:** reuse contracts/modules; keep diffs minimal and reversible.
4. **Validate:** smallest relevant tests first; full regression only where code/workflow/dependencies/shared contracts change or a frozen gate requires it.
5. **Review:** full diff, consumers, security/privacy and failure modes.
6. **Record:** update only materially changed control records; one useful report per meaningful session.
7. **Handover:** state exact next action and stop.

Parallelize only after separating input populations, file ownership and acceptance tests. One senior owns scope, integration, security-sensitive decisions and final disposition. Juniors do not self-accept.

**Stop discovery** when the agreed denominator is covered or all remainder is explicitly disposed. **Stop test loops** after exact-candidate pass unless code/workflow/input changes or a gate failed. **Stop broad auditing** when the remaining item is specific. A new finding gets its own work ID and package assignment; it does not restart the milestone.

## 6. Git, PR and validation discipline

- Use a dedicated branch and draft PR per coherent package; keep stacked base/head relationships intact.
- Re-fetch current head before writing and before final report. Record start/end SHA, parent/base SHA, changed files and PR state.
- Tie tests to exact candidate SHA, run ID, workflow and outcome.
- Docs-only descendants may inherit app-test evidence only after exact compare proves app source, tests, workflow, fixtures and relevant build inputs did not change. State both tested source SHA and final docs SHA.
- Full build/regression only for relevant code/workflow/contract/input changes or explicit final-candidate gates. Do not rerun large suites for a docs-only index update.
- Distinguish SOURCE REVIEWED, SOURCE META-CHECK, MOCKED TEST, AUTOMATED PASS, MANUAL PASS and DEPLOYED VERIFIED. Do not describe unrun workflows, source assertions, mock HTTP or provider-reported previews as runtime proof.
- Keep generated output separate from source candidate; record hashes. Never run destructive generators against protected inputs or live data without isolated fixtures and approval.
- No merge, close, ready-for-review, force-push, branch deletion or default-branch update without owner approval.

## 7. Control centre and report hygiene

The work register is the active queue. Every meaningful task has one stable ID, accountable owner, short scope, dependencies, state, evidence and one next action. Keep the active queue small; cross-reference duplicates rather than deleting history.

Update records only when facts change. Prefer one grouped control-doc commit per meaningful session instead of many micro-commits. Do not write a session report for each tool call or minor copy adjustment. Never rewrite/delete historic reports, accepted decisions or audit history; use dated addenda.

A meaningful report includes: session/date/role; work ID; repository/branch/PR/base/start/end SHA; purpose and frozen scope; exclusions/approval; baseline reused and delta checked; changed files; tests/run IDs/SHA and limitations; classified findings; acceptance truth; approvals outstanding; one next action/stop condition; explicit non-actions.

The incoming senior must identify the next action in under ten minutes without reconstructing chat history. Fetch back every published control file and verify the branch head.

## 8. Acceptance language

- **SOURCE REVIEWED:** inspected; not executed.
- **SOURCE META-CHECK:** assertions evaluated against fetched text; repository script may remain unrun.
- **AUTOMATED PASS:** named tests/workflow passed at exact SHA.
- **MANUAL PASS:** named human/browser/device/assistive-tech procedure executed with evidence.
- **DEPLOYED VERIFIED:** live environment checked by an approved method.
- **TECHNICAL COMPLETE:** defined technical criteria pass; owner acceptance may remain.
- **READY FOR OWNER ACCEPTANCE:** complete evidence packet prepared; not a seal.
- **OWNER ACCEPTED / SEALED WITH QUALIFICATIONS:** explicit owner decision; limitations remain non-passes.
- **NOT RUN / UNVERIFIED / BLOCKED / DEFERRED:** never converted to PASS by implication.

Only the owner accepts M5 or authorizes M6. An agent cannot self-seal a milestone.

## 9. Owner approval and safety boundaries

Obtain specific owner approval before production database/schema/migration/SQL/RPC/grant/policy/RLS/Auth/live-data changes; secrets/provider/GitHub/Cloudflare credential changes; production deployment or enabling runtime/cache/scheduling; destructive export/delete/retention or irreversible canonical mutation; paid resource/billing/subscription/payment method; network acquisition outside an existing finite approval; git history rewrite/merge/close/default branch/branch deletion; M5 acceptance or M6 start.

**Standing constraints:** $0 only; no paid services or hidden future charges; no Termux; prefer GitHub-native and existing free CI. Do not dispatch workflows outside approved trigger/scope. Never expose secrets in logs/reports. Read-only inspection does not authorize writes. General trust does not waive specific restricted-action approval.

The owner has already confirmed monitoring of `edu.apexia@gmail.com` with associates checking it during absences. Do not ask again. This does not prove mailbox delivery, named escalation, secure case handling, SLA or data-rights fulfilment; verify only those outstanding operational elements.

## 10. M5 execution contract

Use `docs/project-control/M5_M6_MASTER_EXECUTION_PLAN.md` as the current R0–R11 and B2G-7/8/9 crosswalk. Historical plans remain source contracts/evidence, not competing status dashboards.

M5 remains NOT ACCEPTED until all mandatory R0–R9 and approved B2G criteria map to evidence on a final candidate; denominators/unknowns/exclusions/qualifications remain visible; exact integrated QA and security/privacy checks are complete; the project owner has completed and recorded the sole-owner review under D-B2G-037 (a second reviewer is not required and no owner review may be labelled independent); findings are closed or explicitly owner-dispositioned; R10 maps legacy A–P, B0–B8, G-01…G-13, B2G-5…9 and all deferrals; and the owner explicitly accepts M5 with the exact SHA and qualifications.

**B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.** Keep every criterion visible in R10. Do not quietly complete it or silently absorb it into another package. Its effect on M5 acceptance must be explicitly owner-dispositioned if still deferred.

## 11. M6 start contract

M6 is separate from B2G-6 (Watchdog Tier 2 strategy). M6 remains CLOSED / NOT ELIGIBLE until M5 is owner-accepted and the owner separately approves M6 scope, safety and cost. The M6.0–M6.9 breakdown in the master plan is planning only, not implementation authority.

Complete or qualify any prerequisite needed to accept the current M5 product (truthful data lifecycle, least privilege, non-production validation/recovery, retention/data-rights disclosure, accessibility and release/rollback boundary) in M5. Do not drag future M6 product development into M5 simply because it is desirable.

## 12. Current continuation checkpoint — 10 December 2026

- PR #30 observed OPEN / DRAFT / UNMERGED at head `d79ce579bff0ead40410d89149adca146bc1c472`, branch `senior/b2g92-truthfulness-audit-2026-12-10`; parent is `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`. Re-fetch before acting.
- Latest tested app/workflow candidate: `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5`; Actions run `48504464082` SUCCESS. Later PR #30 commits to observed head were recorded as docs-only; do not say CI ran on a different SHA.
- B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. Production mail-lifeline remained v4 in last read-only inspection. B2G-8.3 separately OPEN. Qualified seals D-B2G-031/034/035 remain unchanged. B2-F G-11 deferred; M5 not accepted; M6 closed.
- **First next action:** consolidate F9.3-001…011 into one disposition matrix against frozen 9.3 scope. Then fix only confirmed in-scope defects and complete specific QA. Do not restart 9.0–9.2 or unrelated source/semantics work absent a trigger.

### Session 475 continuation checkpoint — 12 December 2026

- Active B2G-9.3 continuation is on PR #32 branch senior/b2g93-alert-runtime-truthfulness-2026-12-10; re-fetch PR metadata and exact head before any next write.
- Session 475 added read-only direct MAINTAIN ACL and target default-ACL evidence plus object-level dispositions. See CURRENT_STATE, SESSION_LOG, EVIDENCE_INDEX and the Session 475 report.
- F9.3-007/010/011 remain open. Production migration list is empty; Supabase CLI and local repo checkout were unavailable in this runtime; no production write or migration validation was done.
- Next: obtain a current CLI schema-only baseline in a local repository environment, reconcile semantic definitions and owner/API decisions, then prepare only a clean-tested and specifically approved migration/rollback package.
- Do not repeat Sessions 468–475 absent a concrete reopen trigger; preserve B2-F G-11 deferral and do not begin 9.4 before 9.3 acceptance.


### Session 481 continuation checkpoint — 12 December 2026

- D-B2G-037 is the latest owner decision: the project owner is the sole final reviewer/acceptance authority; no second person, external reviewer or GitHub reviewer is to be requested or made a milestone prerequisite unless the owner changes this policy. Owner-only review is never labelled independent.
- B2G-9.3 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY under D-B2G-036.
- B2G-9.4 COMPLETED at tested source SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions 48974218163 SUCCESS, 6/6 jobs; Session 480 report. Later commits on PR #32 are control/docs-only unless a future checkpoint records otherwise.
- B2G-9.5 is re-scoped to OWNER-ONLY TECHNICAL REVIEW AND FINDING DISPOSITION. Status: READY FOR OWNER REVIEW / NOT STARTED / NOT PASSED. Use `docs/project-control/reviews/B2G-9.5_OWNER_REVIEW_PACKET_2026-12-12.md`; review exact tested SHA, CI and residuals; obtain the owner's explicit outcome. Do not ask for, add or wait for a second reviewer.
- The owner-only policy does not waive test evidence, manual/device/privacy checks, F9.3-010 production baseline, deployed mail v4/push v3, Jobs API/least-privilege review, or any other release/M5 criterion. Unverified stays unverified.
- After 9.5 owner disposition, proceed to 9.6, then R10 cross-package M5 acceptance. M5 remains NOT ACCEPTED; B2G-8.3 separately OPEN; B2-F G-11 DEFERRED; M6 CLOSED / NOT ELIGIBLE.

### Session 480 continuation checkpoint

- D-B2G-036 remains the owner decision: B2G-9.3 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY. Manual/owner checks are deferred to final M5 audit and remain NOT RUN/UNVERIFIED.
- B2G-9.4 **COMPLETED** on exact source/workflow SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`. Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) SUCCESS, all six jobs passed.
- Counts: B2G-7.3 74/74; M5 Python 287; mail/content 32/32; push validation 4/4; M3 189/189; M4 31/31; B2G-2 core/layout/domain/a11y 12/6/8/9; B2G-8 regressions 6/28/16/10/2; route reconciliation 688/688/688. B2G-1 validator 24 checks, 6 warnings, 0 failures.
- Two pre-9.1 stale tests were corrected: B2G-7.3 now deep-compares legacy relation arrays with pre-9.1 fixture and asserts additive cycle layer; B2G-2 preserves family-level semantics while separately testing the 27-cycle/27-cycle-role layer. No runtime/canonical data change.
- Active workflow is `.github/workflows/b2g93-mail-lifecycle.yml` (branch display name “B2G-9.4 integrated M5 regression”). The temporary separate 9.4 workflow file was removed because its PR trigger was not active from the base workflow catalogue.
- Next: B2G-9.5 sole-owner technical review under D-B2G-037 (no second reviewer requested or required), then 9.6 product disposition and M5 R10. M5 remains NOT ACCEPTED; B2G-8.3 separately OPEN; B2-F G-11 DEFERRED; M6 CLOSED/NOT ELIGIBLE. F9.3-010 remains a hard production DDL blocker only, not a source-level development blocker.

### Session 479 continuation checkpoint — 12 December 2026

- D-B2G-036 is the latest owner decision: B2G-9.3 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY; B2G-9.4 START AUTHORIZED.
- Owner approved deferring remaining owner-side/manual checks to the final M5 audit. They remain NOT RUN/UNVERIFIED; never call them PASS. Do not ask the owner to repeat this approval.
- Production-readiness gates remain distinct and open: F9.3-003/004/005/006/007/008/009/010/011. F9.3-010 is a hard block only for production DDL/SQL/migration/ACL/RPC, not source-level 9.4 work.
- Exact Session 478 technical basis: source `9e1039e11c04a2d5aa34d840398f995df5101828`; Actions 48971269926 all 4/4; mail 32/32; push 4/4; full web regression; row-free API; synthetic PG17 migration/concurrency contract. Full Session 479 decision/report is in project-control.
- PR #32 branch remains open/draft/unmerged; do not merge/deploy. M5 remains not accepted; B2G-8.3 remains separately open; B2-F G-11 remains deferred; M6 closed/not eligible.

### Session 478 continuation checkpoint — 12 December 2026

- Report: `docs/project-control/session-reports/SESSION-2026-12-12-478-senior-B2G9-3-postgresql-17-migration-contract.md`.
- PR #32 remains OPEN/DRAFT/UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; exact candidate `9e1039e11c04a2d5aa34d840398f995df5101828`, parent `df64188ba671cd36a575c2a49f882bea28ac73fe`. PR #33 untouched.
- Actions [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926) SUCCESS on the exact candidate: web regression, mail lifecycle, row-free Jobs API probe and clean PostgreSQL 17 migration-contract jobs all passed. Mail Deno 32/32; push validation 4/4.
- The PostgreSQL 17 job applied the exact mail and push SQL candidates to a clean **synthetic fixture** and verified DDL, selected ACL/RPC boundaries, UTC reservation, rate-window rollover and concurrent caps. This is not the authoritative production schema baseline, complete production-schema compatibility, CLI-generated migration or rollout approval.
- Read-only production remains PostgreSQL 17.11 ACTIVE_HEALTHY; migration list empty; deployed mail-lifeline v4 and push-lifeline v3 unchanged. No production DB, deployment, provider or data operation occurred.
- F9.3-003/009 gained synthetic PG17 test evidence; F9.3-011's narrow candidate ACL contract passed. F9.3-007 remains reachability-confirmed/security-open. **F9.3-010 remains the hard blocker:** obtain an authorised CLI-enabled checkout and generate/reconcile a read-only production schema-only baseline.
- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; 9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED. Do not start 9.4 or apply production SQL.

### Session 477 continuation checkpoint — 12 December 2026

- Latest frozen finding matrix and report: `docs/project-control/session-reports/SESSION-2026-12-12-477-senior-B2G9-3-frozen-finding-matrix-and-mail-content-integration.md`.
- PR #32 branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10` remains OPEN/DRAFT/UNMERGED. Exact current source candidate: `9e69680e12ca2aba62f20d63b5ceb2c417de7155`; later Session 477 relay records are docs-only. Re-fetch the live PR head before the next write.
- Reapplied mail-content helper/tests from stale PR #33 onto #32: dynamic HTML escaped; HTTPS source URL validation and safe fallback; subject control-character/length guard. Actions `48960394976` SUCCESS on the exact candidate: web-regression, mail-lifecycle and row-free Jobs API probe all passed. Standalone probe `48960399356` SUCCESS.
- PR #33 remains OPEN/DRAFT/UNMERGED/non-mergeable with stale base; not rebased, retargeted, closed or merged. Its content-safety source was reapplied to #32.
- F9.3-007 route reachability is confirmed but security acceptance remains open; F9.3-010 remains the hard DDL blocker; F9.3-011 remediation remains open. The full F9.3-001…011 matrix is in the Session 477 report.
- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED. Preserve B2G-8.3 separately OPEN and existing qualified seals.
- Next action: obtain an authorised checkout with Supabase CLI and PostgreSQL 17 tools for a fresh read-only production schema-only baseline. Do not apply DDL/ACL/RLS/Auth/API or deploy mail/push without separate explicit approval and baseline validation.


### Session 476 continuation checkpoint — 12 December 2026

- PR #32 remains OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10` at current documentation HEAD `e7fe248842250d1cbcef3a2dc56b2ba8868e83b9`, based on PR #31 at `b4f50c6ab5716a1365645298347e6cc46e63145b`. The exact tested application-source SHA is `c94a2bd72fea91879faa2845c549384d12e493fc`; Actions `48956124042` passed the anonymous Jobs probe, web regression and mail lifecycle jobs. Session 476's grouped control/report commit `e7fe248842250d1cbcef3a2dc56b2ba8868e83b9` is documentation-only.
- The row-free probe confirms nine anonymous Jobs Data API routes/projections return HTTP 200 (HEAD/limit=0 or unique no-match RPC); the negative-control `jobs.watch_config` route returns HTTP 401. Reachability is confirmed; row disclosure and security acceptance are not inferred. See Session 476 report.
- PR #33 remains OPEN / DRAFT / UNMERGED / non-mergeable at `738d500dd2c900205d1e7b150b57208a5aa8316d`; its recorded base SHA `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d` is stale relative to current PR #32 target branch. Exact-head Actions `48591652171` passed. No rebase/retarget/merge/close.
- Mail content-safety source review confirms dynamic HTML escaping, HTTPS/credential/control/port checks, bounded subject handling and preserved `email_alerts` opt-out guard. PR #33 remains source-only; production mail v4 unchanged. External/partner Jobs API consumers remain UNKNOWN.
- Production project remains PostgreSQL 17.11 ACTIVE_HEALTHY; migration list is empty. Current runtime has no local checkout, Supabase CLI or PostgreSQL/Docker tools, so no CLI schema-only baseline or clean PostgreSQL test was generated.
- **Next:** obtain an authorized CLI-enabled repository environment and generate/reconcile a fresh read-only production schema-only baseline. Do not stamp migration history or apply DDL; preserve B2-F G-11 deferral; do not start 9.4 before 9.3 acceptance.

### Session 483 continuation checkpoint — 12 December 2026

- R10 cross-package matrix revision 0.2 is published at `docs/project-control/M5_R10_CROSS_PACKAGE_ACCEPTANCE_MATRIX_SESSION482.md`. It covers R0–R11, B0–B8, B2G-5…9, all G-01…G-13 legacy definitions/statuses and carry-forwards; matrix remains incomplete. A–P definitions are now transcribed from `docs/m5/M5_BASELINE.md`; row-level evidence joins remain open. O1–O7 are [ENG] proposals pending owner confirmation under CF-M5-13. Do not infer.
- Current PR #32 source head at Session 483 start: `8722e9f050851005c2b1db7ea7c75d58338e0393`. Actions 48984222318 passed 5/6: web/build, mail, Python, B2G-7.3, synthetic PG17. API job stopped before HTTP because GitHub Actions Variables were missing; log says no request sent. Historical Actions 48974218163 6/6 applies only to exact 9.4 source `0e2e94ed49c92b41ae6fcd3894a05116edacc236`.
- `lib/supabase.ts` no longer has hard-coded URL/key fallback; modern `sb_publishable_` key and HTTPS URL are required. Login reflects actual configuration. The local study profile remains local.
- Owner reports previous Supabase keys deleted/revoked. PR #34 replaces tracked public `.env.example` values with placeholders; historical git objects remain and no history rewrite occurred. New modern publishable key must be put in GitHub Actions Variables and Cloudflare Pages environment. Server-only `SUPABASE_SERVICE_ROLE_KEY`, `APEXIA_FEED_KEY`, `BREVO_API_KEY` belong only in Supabase Edge Function Secrets. Never ask for or print values.
- Brevo, 275/day cap and yellow/gold template remain source-confirmed; production mail v4/push v3 unchanged; no provider send or deployment.
- M5 NOT ACCEPTED; B2G-8.3 OPEN; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE.
- Next: owner configures new public key safely; rerun API check; continue R10 evidence joins. Do not reopen completed 9.3/9.4 work absent a concrete trigger.

### Session 482 continuation checkpoint — 12 December 2026

- D-B2G-038 records owner acceptance of B2G-9.5 as **ACCEPT WITH EXPLICIT QUALIFICATIONS** after review of the packet, Session 480 and preceding repository reviews. Sole-owner review is not independent peer review.
- B2G-9.6 product-track technical disposition is complete with qualifications; see `docs/project-control/reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md`.
- Email source facts confirmed: Brevo SMTP API; `BREVO_API_KEY`, `APEXIA_FEED_KEY`; 275/day owner cap; yellow/gold Apexia template. Production mail v4 remains active; candidate atomic reservation not deployed. Real delivery, Outlook rendering and fresh credential setup remain unverified.
- Owner reports Supabase keys deleted/revoked. Draft PR #34 replaces tracked public `.env.example` values with placeholders. Do not rewrite history; revoked keys must remain revoked. Fresh credentials must be stored only in proper secure stores.
- PR #32 source comment corrected from 250/day to 275/day. Actions 48974218163 remains evidence only for `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; comment descendant requires its own exact-candidate CI.
- B2G-8.3 remains OPEN; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; R10 is next; M6 CLOSED / NOT ELIGIBLE.

## 12.1 Current continuation checkpoint — Senior Session 485 (12 December 2026)

- B2G-9.5 remains OWNER-ACCEPTED — ACCEPT WITH EXPLICIT QUALIFICATIONS under D-B2G-038; sole-owner review under D-B2G-037 is not independent. B2G-9.6 remains TECHNICAL COMPLETE WITH QUALIFICATIONS. Do not repeat either package absent a specific regression or changed evidence.
- M5 R10 matrix revision 0.3 is active. `docs/project-control/M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md` records first-pass exact artifact/blob-SHA/validation/residual joins for A–P (16/16 traceability joins only). R0–R9, B0–B8, B2G-5…9 and G-01…G-13 row-level evidence joins remain open. O1–O7 remain [ENG] proposals pending explicit owner confirmation under CF-M5-13; do not infer approval from general permission to continue.
- P4 baseline remains 145 checked hosts: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER. The 62-row assignment CSV has 58 RECONSTRUCTED_PROFILE_OPEN, four VERIFIED_HTML_PROFILE but assignment reconciliation remains open, and 50 NOT_ASSESSED. Captured/verified profiles are not complete host coverage.
- PR #29 B2G-8.3 is separately OPEN/DRAFT/UNMERGED at live head `dce3809140a7c990ffa41402282fbc29d9b529a1`; Actions `48986698214` SUCCESS on that exact head. B2G-8.3 remains OPEN/NOT SEALED: `UNSIGNED_NETWORK_ONLY`, snapshot consistency `NOT_PROVEN_NON_ATOMIC`, production signing-key custody, supported-device quota/rollback/offline tests and production activation/deployment remain open. Preserve 8.4–8.6 qualified seals.
- PR #32 remains OPEN/DRAFT/UNMERGED. Current docs head `afc22b9178674cff190d099964c5794a5bee8a0e`; latest tested application candidate `8722e9f050851005c2b1db7ea7c75d58338e0393`. Actions `48984222318` passed 5/6 jobs; M5 Python 287/287. Anonymous Jobs API probe failed closed before HTTP because required GitHub Variables were absent; no request was sent. Do not claim a new HTTP result or 6/6 pass.
- Owner reports old Supabase keys revoked. Keep them revoked. Modern public publishable key and URL configuration remains absent from GitHub Variables/Cloudflare; server-only credentials belong only in their secure provider stores. Do not request or put secrets in chat/Git.
- M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. No merge, production mutation, provider send, paid resource, M5 acceptance or M6 kickoff.

## 13. End-of-session rule

End with fetched-back records, exact ending SHA, acceptance truth, approvals still required and one next action. If the environment blocks a task, state the specific blocker. Never invent success or promise background work.


## 12.2 Current continuation checkpoint — Senior Session 492 (15 December 2026)

- Live PR #32 remains OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, base PR #31 at `b4f50c6ab5716a1365645298347e6cc46e63145b`. Exact tested source/workflow candidate: `767022839f8fbf2c2af9e26d233a837d9c571ec4`; subsequent Session492 control commits are documentation-only. Re-fetch live head before any write. PR #33 remains unchanged.
- Session492 report: `docs/project-control/session-reports/SESSION-2026-12-15-492-senior-b2g93-least-privilege-pg17-contract.md`. It adds a disposable PG17 transactional contract for the 25 public anon/auth MAINTAIN relations, narrow MAINTAIN-only revocation (preserve other seven privileges), future defaults, synthetic inverse and ROLLBACK.
- Exact Actions `49562541296` completed 5/6 jobs PASS, overall FAILURE. PG17 migration/least-privilege contract, web regression, mail lifecycle (32 mail + 4 push), M5 Python (294 tests) and B2G-7.3 isolated suite passed. Anonymous Jobs API job failed closed before HTTP because current `NEXT_PUBLIC_SUPABASE_URL` and `sb_publishable_` GitHub Variables are missing; log explicitly says no request sent. Do not report this as HTTP reachability or security acceptance.
- New PG17 contract proved that schema-specific default EXECUTE revokes do not remove inherited global PUBLIC EXECUTE on new functions. A global default-privilege revoke would affect future postgres-created functions across schemas, including Jobs. Map creation paths/callers and preserve policy/trigger/provider dependencies before any production candidate.
- F9.3-011 remains OPEN; synthetic test evidence is not production remediation. F9.3-010 remains OPEN / HARD BLOCKER; no CLI-generated production schema-only baseline or migration provenance. F9.3-007 remains OPEN; current API probe did not reach HTTP. No production SQL, grants/revokes/default ACL, schema/RLS/API settings, deployment, provider, data, secrets, billing, merge or PR lifecycle action occurred.
- Milestone truth: B2G-9.3 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY under D-B2G-036; 9.4 completed; 9.5/9.6 dispositions unchanged. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- Next: map postgres-owned global function-creation paths across schemas and their callers, triggers, policies and provider dependencies; test explicit function grants on disposable PG17. Do not create/apply production SQL until authoritative baseline and separate explicit owner approval exist.



## 12.3 Current continuation checkpoint — Senior Session 493 (15 December 2026)

- Re-fetch PR #32 head before any write. Validated source/test candidate `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`; Session493 control records, once published, will be a docs-only descendant. PR32 remains OPEN/DRAFT/UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, base PR31 `b4f50c6ab5716a1365645298347e6cc46e63145b`.
- Session493 report: `docs/project-control/session-reports/SESSION-2026-12-15-493-senior-b2g93-global-function-creator-boundary.md`; map: `docs/project-control/POSTGRES_FUNCTION_CREATOR_BOUNDARY_SESSION493_2026-12-15.md`.
- PG17 test-only delta: extension creator-boundary assertions for existing/future postgres-owned functions and a future supabase_admin-created function; fixture adds disposable supabase_admin role. Runner unchanged; one final transaction ROLLBACK.
- Actions 49574474560: 5/6 PASS; PG17, web, M5 Python294, B2G-7.3, mail/push (32/4) pass. Sole API probe failed before HTTP because NEXT_PUBLIC_SUPABASE_URL/current sb_publishable_ GitHub variables are absent; log says no request sent. Not HTTP/security acceptance.
- Live PG17.11 read-only catalogue: 49 postgres-owned extension members (pgcrypto36, uuid-ossp10, pg_stat_statements3), 48 anon/auth executable; extensions USAGE granted. PostgREST exposed-schema status unknown. Bounded public/Jobs routine/dependency checks are not repo-wide or external-consumer inventory.
- Preserve is_owner_admin() (21 policy refs), apexia_current_profile_role() (profile self-update), provider-owned auth.uid(), all four application triggers and provider triggers. Global postgres default affects future postgres-created functions across schemas, not existing ACLs or other creator defaults. No production privilege change.
- F9.3-011 OPEN; F9.3-010 OPEN/HARD BLOCKER; F9.3-007 OPEN. M5 NOT ACCEPTED; M6 CLOSED/NOT ELIGIBLE; B2-F G-11 DEFERRED/OPEN/NOT SEALED. 9.3 qualified owner-accepted for development progression only; 9.4 complete; 9.5/9.6 unchanged.
- Next: establish actual PostgREST exposed schemas and bounded extension/Jobs source/external clients; continue explicit function EXECUTE disposition. No production ACL SQL before authoritative CLI baseline and separate explicit owner approval.


## 12.4 Current continuation checkpoint — Senior Session 494 (15 December 2026)

- Latest docs-only branch head at Session493: `5df2871ac305e22ae53ed02e38770a1dedaf209e`; tested source candidate remains `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`. Re-fetch PR #32 head before the next write. PR remains OPEN/DRAFT/UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, base PR31 `b4f50c6ab5716a1365645298347e6cc46e63145b`.
- Session494 report: `docs/project-control/session-reports/SESSION-2026-12-15-494-senior-b2g93-extension-consumer-source-inventory.md`; source map: `docs/project-control/POSTGRES_EXTENSION_SQL_CALLERS_SESSION494_2026-12-15.md`.
- A PR-commit-tree review of all 35 SQL files under `supabase/` and `syllabus-engine-phase15/` (excluding the 3 MB generated syllabus seed payload) found explicit `extensions.digest(...,'sha256')` in four Phase-15 publish/verify SQL scripts. These direct source callers must be included in the extension grant/upgrade matrix. Runtime execution provenance is not established.
- Live digest(text,text) and digest(bytea,text) are postgres-owned pgcrypto members in extensions; anon/authenticated/service_role currently have EXECUTE. Existing ACLs are not changed by default-privilege changes.
- The four unqualified `gen_random_uuid()` calls in Supabase step SQL resolve to `pg_catalog.gen_random_uuid()` under current effective search_path `{pg_catalog,public,extensions}`, not the separate `extensions.gen_random_uuid()` pgcrypto member.
- No checked-in `supabase/config.toml` or PostgREST schema allowlist exists in this PR tree. Managed Dashboard exposed-schema setting remains inaccessible from current connected project controls; mark API exposure UNKNOWN.
- CI source candidate remains Actions49574474560 5/6 (API probe pre-HTTP/no request). No new application source/test change in Session494; no production changes. F9.3-011, F9.3-010 and F9.3-007 remain OPEN. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Next: establish execution history/role for the Phase-15 SQL scripts and external consumers; obtain effective PostgREST exposed-schema value via an authorized dashboard/config export; only then complete explicit object-level grants. No production SQL before authoritative baseline and separate approval.


## 12.5 Current continuation checkpoint — Senior Session 495 (15 December 2026)

- Latest docs-only branch head after Session494: `b30aa405c5fa3aeb979202b592d8d52bb41923d1`; tested source candidate remains `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`. Re-fetch PR #32 head before the next write. PR32 remains OPEN/DRAFT/UNMERGED.
- Session495 report: `docs/project-control/session-reports/SESSION-2026-12-15-495-senior-b2g93-extension-execution-role-crosscheck.md`; update to extension caller map: `docs/project-control/POSTGRES_EXTENSION_SQL_CALLERS_SESSION494_2026-12-15.md`.
- Read-only pg_stat_statements evidence shows normalized extensions.digest insert statement families under database role postgres and verification SELECT families under supabase_read_only_user. Their stats_since windows align with the Phase‑15 publication artifact commits. This is aggregated/query-normalized evidence, not a per-execution audit trail or exact one-file-to-one-call attribution.
- Both extensions.digest(text,text) and digest(bytea,text) are postgres-owned pgcrypto members; EXECUTE currently works for anon, authenticated, service_role, supabase_read_only_user, dashboard_user and postgres.
- Phase‑15 direct SQL callers and exact source blob SHAs remain listed in Session494 map. PostgREST API exposed-schema setting still unavailable in connector; repo has no checked-in allowlist. Execution role evidence partially resolved, exact per-file history/external consumers remain open.
- No source/test, production SQL, privilege, API-setting or deployment changes were made in Session495. Session493 CI result remains 5/6 (API probe blocked before HTTP/no request). F9.3-011, F9.3-010, F9.3-007 OPEN; M5 NOT ACCEPTED; M6 CLOSED.
- Next: obtain per-script invocation/audit evidence if available, managed API exposed-schema export, and external consumer confirmation; then finalize per-function EXECUTE matrix. No production SQL before authoritative baseline and separate explicit owner approval.

## 12.6 Current continuation checkpoint — Senior Session 496 (15 December 2026)

- Canonical repository manual v3.0 and live project-control files were read. PR #32 is OPEN / DRAFT / UNMERGED on senior/b2g93-alert-runtime-truthfulness-2026-12-10; Session496 starting head 97560c9c7a41a6fa8c79fa64e59c4f080fa4a88a; base senior/control-centre-m5-m6-reset-2026-12-10 at b4f50c6ab5716a1365645298347e6cc46e63145b. Re-fetch current PR/head before any future write.
- Session496 report: docs/project-control/session-reports/SESSION-2026-12-15-496-senior-b2g93-extension-schema-and-execution-consumer-crosscheck.md; extension caller map: docs/project-control/POSTGRES_EXTENSION_SQL_CALLERS_SESSION494_2026-12-15.md.
- Read-only PG17.11 catalogue found 76 extension-member routines across pg_cron (7), pg_net (12), pg_stat_statements (3), pgcrypto (36), plpgsql (3), supabase_vault (5), uuid-ossp (10). Preserve Session493's narrower 49 postgres-owned members within extensions; provider-owned extension creators remain separate.
- Anon/authenticated have schema USAGE on net and extensions; all 12 pg_net routines and many pgcrypto/uuid functions have EXECUTE. API reachability remains conditional on managed Data API Exposed Schemas and per-function exposure settings. cron and vault deny anon/authenticated schema USAGE.
- Five active pg_cron jobs run as postgres and their stored commands reference net.http_post; command bodies/credentials were not read. pg_stat_statements corroborates normalized pg_net and pg_cron families under postgres plus Phase-15 digest publisher under postgres and verifier reads under supabase_read_only_user. Aggregated statistics are not a complete audit log.
- No pgrst.db_schemas / pgrst.db_extra_search_path role/database override was found. Connected logs do not provide PostgREST service logs. Actual managed API settings and external clients remain UNKNOWN.
- Actions 49580588858 on exact starting source/test head passed 5/6; only anonymous Data API probe failed before HTTP because its two GitHub Variables were empty; no request sent. The connected key listing did not return a modern sb_publishable_ key. No HTTP result or API security pass is claimed.
- F9.3-011 OPEN; F9.3-010 OPEN / HARD BLOCKER; F9.3-007 OPEN. B2G-9.3 remains owner-accepted / sealed with qualifications for development progression only; B2G-9.4 complete; 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- Next: obtain an owner-authorized export of Supabase Project Settings / Data API (enabled status, Exposed Schemas and per-function toggles), confirm external net/extensions RPC consumers, and configure a current publishable key plus project URL as GitHub Actions repository Variables before rerunning the API probe. No production database/API setting change without exact separate approval and the authoritative schema/migration baseline.
- Session496 changed documentation only. No production SQL/DDL/DML/GRANT/REVOKE/default ACL/RLS/API setting, scheduled job, secret, provider, deployment, paid resource, branch/PR lifecycle or M5/M6 state was changed.
## 14. Latest continuation checkpoint — Session 497 (15 December 2026)

- PR #32 OPEN/DRAFT/UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, based on `senior/control-centre-m5-m6-reset-2026-12-10`; Session497 start HEAD `d3336418f2ffa2a54771245cd99ab2429eb014de`. Re-fetch PR before writing.
- F9.3-011 bounded read-only 76-routine matrix complete; see `docs/project-control/POSTGRES_EXTENSION_FUNCTION_EXECUTE_MATRIX_SESSION497_2026-12-15.md` and `docs/project-control/session-reports/SESSION-2026-12-15-497-senior-b2g93-extension-function-execute-matrix.md`.
- Project metadata does not expose managed Data API enabled state, Exposed Schemas or function toggles. No modern active sb_publishable_ returned. Both Actions Variables empty.
- Actions49587657460 exact start: 5/6 passed; anonymous probe stopped before HTTP. Standalone49587657592 confirms no request. Not an HTTP pass/fail.
- anon/auth have USAGE on net/extensions and broad EXECUTE; conditional risk only. cron/vault deny anon/auth schema USAGE. No blanket revocations.
- Reuse Sessions494–496 callers/cron/stats evidence; do not repeat source scans or completed R10 joins.
- Next: owner supplies Data API settings/external-caller confirmation, modern publishable key and two Actions Variables through secure UIs; rerun row-free probe. Never paste keys into chat.
- F9.3-010 remains OPEN/HARD BLOCKER for production DDL/ACL/RPC pending authoritative schema-only baseline and migration provenance. No production ACL/API/credential/deployment changes without separate approval.
- F9.3-011/007 open; 9.3 qualified owner seal for development progression; 9.4 complete; 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications; M5 NOT ACCEPTED; M6 CLOSED/not eligible; B2-F G-11 deferred/open/not sealed.


## 15. Latest continuation checkpoint — Session 498 (15 December 2026)

- PR #32 remains OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, based on `senior/control-centre-m5-m6-reset-2026-12-10`. Session498 start HEAD: `dc98d79328f63893b3a3d12065ee6fde1f03cce9`; exact ending SHA is recorded in the Session498 report and live PR.
- Session497 → Session498 start is one documentation-only commit; no application source, tests, workflows, fixtures or migrations changed.
- Current integrated Actions run 49592702433 passed 5/6 jobs; the anonymous Data API preflight sent no HTTP request because required GitHub Actions Variables are missing. The standalone probe has the same pre-HTTP blocker. Historical row-free HTTP reachability evidence at Actions 48971269926 remains historical only. Follow-on exact-ending-HEAD run [49596834780](https://github.com/eduapexia-hub/apexia/actions/runs/49596834780) completed with a preflight failure: both `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` were empty, and the log explicitly states no HTTP request was sent. No current-head HTTP result exists.
- Supabase primary project remains ACTIVE_HEALTHY / PG17.11; the connected key listing returned a legacy anon key but no modern active `sb_publishable_` key. Never record key values. The production application migration list is empty.
- Existing Session468 owner evidence confirms `jobs` is in Exposed Schemas; `net` and `extensions` exposure and per-function controls remain unverified. External RPC consumers remain unconfirmed.
- Secondary `apexia-b2f-validation` project remains INACTIVE; no restore/dump/use. Disposable PostgreSQL17 Actions fixture is the existing validation route.
- The canonical repository manual is 326 lines at Session498 verification; the Library mirror remains stale at 159 lines. A replacement was attempted but not completed. Use the repository-root manual at the current PR #32 head; no successful Library upload/fetch-back is claimed.
- F9.3-011 OPEN; F9.3-010 OPEN / HARD BLOCKER for production DDL/ACL/RPC; F9.3-007 historical reachability confirmed / security acceptance open. B2G-9.3 qualified development seal; 9.4 complete; 9.5 owner-accepted with qualifications; 9.6 technically complete with qualifications. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- Reuse Sessions493–497 evidence and completed R10 traceability joins; do not restart broad scans. Full work and one next action: `docs/project-control/session-reports/SESSION-2026-12-15-498-senior-b2g93-live-head-config-and-relay-integrity.md`.


## 16. Latest continuation checkpoint — Session 500 (15 December 2026)

- **PR #32:** OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, base `senior/control-centre-m5-m6-reset-2026-12-10` at `b4f50c6ab5716a1365645298347e6cc46e63145b`. Session500 starting HEAD `e654b8bc7647213d766c4d9d790502fa07a88e02`. The exact application/workflow candidate tested is `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; the latest pre-checkpoint branch HEAD was `dfb44853c8a963f380214d50e10fbb423169422a`. Re-fetch live PR metadata for the post-checkpoint final head; descendants after the tested candidate are documentation-only.
- **Configuration resolution:** owner screenshot shows `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Repository Secrets (values hidden); Variables presence was not verified. Both standalone and integrated probe workflows now use Repository Variables first, with existing Repository Secrets as fallback. The integrated job now receives the environment mapping. No credential values were read, printed or changed.
- **Exact-candidate CI:** integrated PR Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS, 6/6 on `ca8ba7ec...`; standalone probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS on the same SHA. Integrated six jobs: web regression, clean synthetic PostgreSQL17 contract, anonymous Jobs Data API probe, B2G-7.3 network-disabled synthetic suite, M5 Python readers/offline contracts, mail lifecycle.
- **Current-head API evidence:** nine anonymous Jobs routes/projections HTTP 200; negative control HTTP 401. Relation requests used HEAD/`limit=0`; no relation row bodies; `jobs.search` unique no-match RPC returned empty array. This confirms route reachability only. Direct HTTP coverage includes three of eight SECURITY DEFINER views and one of seven SECURITY DEFINER functions; five views and six functions remain untested over HTTP.
- **Fresh Supabase recheck:** primary project ACTIVE_HEALTHY / PostgreSQL 17.11; migration list empty. Security Issues remains complete and reports eight critical SECURITY DEFINER views, seven anon-executable and seven authenticated-executable SECURITY DEFINER functions, leaked-password protection disabled, `pg_net` in `public`, two mutable search paths and 20 RLS-enabled/no-policy tables.
- **Object-level review:** all eight view definitions/columns, owner/options/effective anon/auth SELECT and all seven function definitions/effective EXECUTE/trigger attachments were queried read-only. Session500 addendum is in `docs/project-control/JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md`. Preserve the `is_owner_admin()` and `apexia_current_profile_role()` RLS dependencies and the `handle_new_user()` / `prevent_profile_role_escalation()` triggers. Do not blanket-revoke or blanket-switch views to SECURITY INVOKER.
- **Next gate:** explicit Jobs API contract decision (private/static-only vs curated public API), finish bounded first-party/external REST consumer inventory, and recover the authoritative production schema-only/migration-provenance baseline. F9.3-007 remains security-open; F9.3-010 remains HARD BLOCKER for production DDL/ACL/RPC/migration; F9.3-011 remains OPEN. No production changes.
- **Milestone truth:** B2G-9.3 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY under D-B2G-036; B2G-9.4 complete; B2G-9.5 owner-accepted with qualifications; B2G-9.6 technically complete with qualifications. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **Non-actions:** no production SQL/DDL/DML/grants/RLS/Data API setting/migration/deployment/provider call/data access/secret retrieval or mutation/GitHub secret or variable write/paid resource/merge/close/ready transition/branch rewrite/M5 acceptance/M6 start.
- **Session report:** `docs/project-control/session-reports/SESSION-2026-12-15-500-senior-b2g93-probe-config-and-exposure-reconciliation.md`. See also Session500 control centre and least-privilege design addendum. Reuse Sessions491–499; do not rerun catalog/source scans without a changed baseline or a concrete reopen trigger.


## 29. Latest continuation checkpoint — Senior Session 509 (16 December 2026)

- Continue B2G-8.3 under owner-authorised D-B2G-033. PR #37 branch `senior/m5-b2g83-release-inventory-2026-12-16`, tested candidate `dd435620281bdb52e48d4a4f7740a3ddf4b81c1a`, based on PR #32 exact head `0dcd939d3db6d1c286cfcd75b111690963c330db`; PR #37 OPEN/DRAFT/UNMERGED.
- Added an offline deterministic inventory generator and eight tests, extended the existing B2G-8.3 safety test command to 14 tests, and added a CI summary step. Actions run 49658748160 completed SUCCESS 6/6. B2G-8.3 tests 14/14 PASS.
- Exact workflow checkout SHA `0776457af7a36176b7ed9b2c7673d25265c561cc` yielded 795 public files / 44,058,197 raw bytes / 6,724,728 synthetic gzip bytes. Class counts: control 4, generated Jobs pages 726, other public 39, oversized blueprint 1, public datasets 16, static candidates 9. Disposition 794 NOT_ADMITTED, 1 EXCLUDED, zero cache eligible. Inventory digest `06d3e9498bb4f5bdc14c42a938be5c0013e28c0e80e2c95212fd632e638d18b3`.
- Gzip is a local synthetic estimate, not CDN/HTTP transfer or device storage proof. The inventory is unsigned, does not authenticate the origin and is explicitly not a cache allowlist. Service worker remains network-only; no resource admitted; no key/secret/cache activation/deployment/production mutation.
- B2G-8.3 overall remains IN PROGRESS / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- Parallel M5 workstreams: PR #35 documentation/control, PR #36 WBMSC offline parser, PR #37 B2G-8.3 inventory; PR #32 remains their code parent. All remain OPEN/DRAFT/UNMERGED. Reports for WBMSC are Sessions507/508 on PR #36; this Session509 report is on PR #37.
- Report: `docs/project-control/session-reports/SESSION-2026-12-16-509-senior-M5-B2G8-3-deterministic-resource-inventory.md`; technical record: `docs/b2g/B2G-8.3_RESOURCE_INVENTORY_GENERATOR_SESSION509_2026-12-16.md`. Next: explicit per-resource eligibility/freshness/schema and exclusion policy plus trust-root options; maintain zero cache admission and no signing-key creation until separately approved.


### Session 510 continuation checkpoint — 16 December 2026

- Continued B2G-8.3 on PR #37, branch `senior/m5-b2g83-release-inventory-2026-12-16`, directly based on PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. Application/test candidate `6e973aa5cae453e6f4b3a1bda2cd46c1c7a02d2f`; PR #37 remains OPEN / DRAFT / UNMERGED. Preserve PR #32/#35/#36/#37 stack and their base relationships.
- Finding `B2G83-F-LIFE-SW-001`: source review found an omitted second worker under `/jobs/life/` that precached Life pages/catalogue and intercepted/cached successful same-origin GETs, despite B2G-8.1's single-worker rule and Session347's root-worker-only safety interlock. This invalidated the prior blanket network-only assertion.
- Remediation committed on PR #37: `app/jobs/life/_gen/build-life.mjs` now emits a one-time legacy retirement shim; `app/jobs/life/_client/life.js` registers the root `/sw.js` and requests update of any exact old Life-scoped registration; generated `public/jobs/assets/life.js` matches source; `public/jobs/life/sw.js` only deletes `apexia-life-*` namespaces and unregisters after awaited cleanup; failure leaves registration in place. Added retirement/failure tests; reclassified the path in inventory; replaced the obsolete offline-after-one-visit Playwright contract with the network-required contract.
- Exact Actions run [49662184232](https://github.com/eduapexia-hub/apexia/actions/runs/49662184232) completed SUCCESS 6/6 at candidate `6e973aa5cae453e6f4b3a1bda2cd46c1c7a02d2f`. B2G-8.3 suite 17/17 PASS; M5 Python suite 294/294 PASS; M3 Life Engine regressions 189/189 PASS; TypeScript, production build, web regression, B2G-7.3, clean PostgreSQL 17, read-only Jobs Data API probe, B2G-8.4/8.5/8.6 and mail lifecycle steps all passed in that run.
- Workflow inventory release identity `778c5ba61f550df1cafea1adb964a7d4821f2b30`, digest `70512ec85b36f4140dea31432bdb4a2ed024092c38488cb3e1acbfbdc5a23e56`: 795 entries; 44,057,110 decoded bytes; 6,724,520 synthetic gzip estimate; classes CONTROL_OR_NAVIGATION 5, GENERATED_JOBS_PAGE_REVIEW 726, OTHER_PUBLIC_FILE_REVIEW 38, OVERSIZED_BLUEPRINT 1, PUBLIC_DATASET_REVIEW 16, STATIC_ASSET_CANDIDATE_REVIEW 9; 794 NOT_ADMITTED, 1 EXCLUDED, 0 admitted. Synthetic gzip is not actual transfer size; supported-device storage and browser/Android lifecycle were not measured.
- Remediation is source/CI verified, not deployed/runtime verified. B2G-8.3 remains IN PROGRESS / NOT SEALED pending trusted release root/key custody decision, semantic allowlist/freshness/schema, real transfer/device budgets, staged commit/recovery/quota/update/rollback and browser/Android validation. D-B2G-033 authorizes implementation; separate approval remains required for production activation/deployment.
- M5 remains NOT ACCEPTED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE. No production deploy/cache activation, database/schema/Auth/RLS, secret/key, billing, data mutation, merge, close, retarget or PR lifecycle action.
- **Next:** continue resource-specific eligibility/provenance/freshness/schema and trust-root design using Session509's measured inventory as the baseline; keep every cache resource NOT_ADMITTED until all B2G-8.2 conditions are evidenced. Do not repeat the source audits absent a reopen trigger.


## 30. Latest continuation — Senior Session 511 (16 December 2026)

- Continue PR #37 from starting head 6135886fe2bdfcfdfcb6934c2ee89b146858955f, branch senior/m5-b2g83-release-inventory-2026-12-16; preserve base PR #32 head 0dcd939d3db6d1c286cfcd75b111690963c330db. Keep PR #32/#35/#36 and all stack relationships unchanged.
- Session511 adds scripts/b2g83/resource-policy.mjs, ten tests, npm policy:b2g83 and an integrated CI summary for exact per-resource policy. Read docs/b2g/B2G-8.3_RESOURCE_POLICY_REVIEW_SESSION511_2026-12-16.md and the Session511 report before further work.
- Notices/vacancies/RSS are network-only with no stale fallback. Composite search indexes and nine corpus exports remain review-only pending source/input/generation/schema/identity/parity evidence. Life catalogue remains review-only. Brand/code assets retain 8.1 versioning rules but current unversioned URLs are not admitted. Generated HTML route responses are not content-cache entries; controls are control-only; blueprint stays excluded; unknown resources fail closed.
- The policy module does not feed the service worker and rejects any inventory with an admitted entry. No cache resource is admitted. Local focused tests 10/10 PASS; integrated exact-head CI pending at initial publication.
- No signing key, secret, trust-root exception, cache activation, production deployment, DB/schema/Auth/RLS/data change, PR lifecycle mutation or M6 start. D-B2G-033 still governs implementation only.
- M5 NOT ACCEPTED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE. Next: exact producer/source-input/generation-lineage matrix for corpus, search and Life catalogue while preserving zero cache admission.


## 31. Senior Session 512 — source lineage and current M5 evidence (16 December 2026)

- Session511 code, resource policy and Session512 CSV CI passed [integrated Actions run #377](https://github.com/eduapexia-hub/apexia/actions/runs/49768098124), exact tested head 11c97abd7abaeb383e575fbcc74f1a39e7f819fb: 6/6 jobs. M5 Python 294/294; B2G-8.3 worker+policy 27/27; read-only CSV projection 5/5.
- Read docs/b2g/B2G-8.3_RESOURCE_PRODUCER_LINEAGE_SESSION512_2026-12-16.md and docs/project-control/session-reports/SESSION-2026-12-16-512-senior-M5-B2G8-3-producer-lineage.md before continuing.
- No release-wide generation ID binds JSON/CSV, feed, search and Life outputs. Next bounded source task: deterministic read-only lineage manifest binding exact input/output blob SHAs and generator revisions. It must be unsigned, not a trust root and not consumed by service worker.
- Owner decision blocker: F1/RL1 marked 27 UNTRACED posts internal-only; later M4 R9 restored all 348 under an AGENT DECISION whose cited AD-FX17-2 approval record is missing from repository/history. Current relations metadata confirms all 348 public. Do not infer approval or alter data; obtain explicit owner disposition before offline review of those records or composites containing them.
- Legacy public/data/jobs/search-index.json has 658 entries; active search.json has 662 and is what current client consumes. Keep legacy file review-required pending lifecycle ownership.
- Run #377 6/6; inventory and policy 795 resources; zero cache admission. Independently anchored trust, actual HTTP/device budgets, atomic staging/recovery/rollback/quota and browser/Android lifecycle remain open.
- PR #37 remains OPEN/DRAFT/UNMERGED on its existing stack. No cache activation, production deploy, signing key, secret, data mutation or M6 start. B2G-8.3 NOT SEALED; M5 NOT ACCEPTED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE.


## 32. Senior Session 513 — unsigned lineage manifest and exact-head validation (16 December 2026)

- PR #37 current code head tested: 0b494c0dd2d1d344a3425456d86a2528a1aa8bdf. Integrated [Actions run #381](https://github.com/eduapexia-hub/apexia/actions/runs/49769810787) SUCCESS 6/6.
- Added scripts/b2g83/lineage-manifest.mjs, tests/b2g83/lineage-manifest.test.mjs, package command lineage:b2g83 and CI generation step. Combined B2G-8.3 tests 31/31; M5 Python 294/294; five CSV projections byte-identical.
- Manifest digest abd7be3f98455510bc8019c9622093cbe37277a1f8bffecc32714469af2ffe10; 30 artifacts, 6 source snapshots, 4 producer workstreams, 1 legacy unmapped search-index artifact and 1 owner-disposition observation. It is unsigned, NOT a trust root, not consumed by the service worker and authorizes zero cache use.
- Continue from docs/b2g/B2G-8.3_LINEAGE_MANIFEST_SESSION513_2026-12-16.md and report docs/project-control/session-reports/SESSION-2026-12-16-513-senior-M5-B2G8-3-lineage-manifest.md.
- Owner blocker unchanged: 27 UNTRACED public posts were restored by an R9 AGENT DECISION contrary to historic RL1; cited AD-FX17-2 is absent from repository/history. Do not infer owner permission or alter data. Obtain explicit disposition before any offline review of these records/composites.
- Other open B2G-8.3 gates: independently anchored trust, exact HTTP evidence, actual transfer/device-storage budgets, atomic staging/commit/recovery/quota/rollback/concurrency, deployed browser/Android lifecycle, owner acceptance.
- PR #37 remains OPEN/DRAFT/UNMERGED; preserve its existing base and stack. No production deployment, cache activation, signing key, secret, data mutation or M6 start. M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; B2-F G-11 DEFERRED; M6 CLOSED / NOT ELIGIBLE.

## 33. Senior Session 514 — metadata-only lineage manifest hardening (16 December 2026)

- PR #37 exact code head `395bbf4d6965fa4539b1cedbc2e781dec5cf9400`; PR merge/test tree `2e05530f7d1e2c2800a75c9a900f7052fd9b0724`. [Actions run #386](https://github.com/eduapexia-hub/apexia/actions/runs/49771326227) SUCCESS 6/6.
- Session513's initial manifest opened/parsed JSON files. Session514 replaced it with exact-release Git tree/blob metadata only; no dataset, output, generator or consumer contents are opened or parsed. Session513 digest is historical and superseded.
- B2G-8.3 tests 32/32; M5 Python 294/294; Life Engine 189/189; CSV projection parity 5/5. Inventory 795; 794 NOT_ADMITTED; 1 EXCLUDED; 0 admitted.
- Full artifact ID `16986485535`, name `b2g83-resource-lineage-2e05530f7d1e2c2800a75c9a900f7052fd9b0724`; 43 Git objects, 6 source snapshots, 4 workstreams, 1 unmapped legacy search-index, 1 owner-disposition observation. Digest `fc340f99947e6dce3a6c6ed594e64c9b9fb2268d5aa5c5478ae55ce5719b002e` independently recomputed.
- Unsigned/review-only; not a trust root, not worker-consumed, zero cache admission. RL1/R9 27-post owner disposition, legacy index lifecycle, DB snapshot/common generation, trust root, HTTP/device budget, atomic recovery/rollback/quota/concurrency and deployed browser/Android lifecycle remain open.
- PR #37 remains OPEN/DRAFT/UNMERGED on its existing PR #32 base. PR #35 R10 and PR #36 WBMSC remain separate stack items; no retarget/merge. M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; B2-F G-11 DEFERRED; M6 CLOSED / NOT ELIGIBLE.
- Continue from Session514 report and technical note. Preserve the owner gate and zero cache admission.

## 34. Senior Session 515 — sitemap and route-tree lineage closure (16 December 2026)

- PR #37 tested code head `64058843299662b190f83616a4d1695cbccf287e`; exact PR merge/test tree `62d3c2aa1389b76106093faea13eb1740af59a2c`. [Actions run #391](https://github.com/eduapexia-hub/apexia/actions/runs/49773055588) SUCCESS 6/6.
- Session515 advances the metadata-only lineage manifest to schema v3. It now maps all three `feeds.mjs` outputs: vacancies CSV, RSS and root sitemap. It binds `app_sitemap_allowlist.json`, `robots.txt`, exact `public/jobs` tree SHA and asserts retired `public/jobs/sitemap.xml` absent.
- B2G-8.3 34/34; service worker 28/28; resource policy 10/10; resource deletion 16/16; P4 sitemap 31/31; M5 Python 294/294; Life Engine 189/189; CSV parity 5/5. Sitemap: 688 Jobs URLs, zero expected missing, zero sitemap responses not 200. Inventory 795; 794 NOT_ADMITTED; 1 EXCLUDED; 0 admitted.
- Artifact ID `16986257156`, name `b2g83-resource-lineage-62d3c2aa1389b76106093faea13eb1740af59a2c`; 46 file blobs, 1 directory tree, 1 absent-path assertion; 6 snapshots, 4 workstreams, 1 unmapped legacy search-index, 1 owner gate. Digest `0fae784a4dda0a67c2a7ec1472dbb385e324378e8e7eab82d38ca2822ebd43f0` independently recomputed.
- No blob/tree contents read or parsed. Manifest unsigned/review-only; not a trust root or worker input; zero cache admission. The Session513/514 manifests are superseded by schema v3.
- Owner disposition for 27 RL1/R9 posts and legacy search-index lifecycle remain open; trust, HTTP/device, atomic recovery and deployed lifecycle gates remain open.
- PR #37 remains OPEN/DRAFT/UNMERGED on its PR #32 base. PR #35 R10 and PR #36 WBMSC remain separate. Session502 records owner-confirmed O1–O7 on PR #35; do not ask for reapproval, but reconcile it during final stack integration.
- Library mirror `/ApexJobMasterGPT.md` remains version 2 and stale; repository-root version 3.0 is canonical. No Library mutation performed.
- M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; B2-F G-11 DEFERRED; M6 CLOSED / NOT ELIGIBLE.
