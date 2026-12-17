# APEXIA JOBS — MASTER DEVELOPMENT, GOVERNANCE & CONTINUITY MANUAL

**Canonical file:** repository-root `ApexJobMasterGPT.md`  
**Version:** 3.28 · **Issued:** 17 December 2026  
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


## 17. Latest continuation checkpoint — Session 501 (16 December 2026)

- M5 R10 continues on `senior/m5-r10-current-head-reconciliation-2026-12-15`; starting HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db`. Parent PR #32 remains OPEN / DRAFT / UNMERGED.
- Candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` passed integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) 6/6; standalone probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) passed. Compare to starting HEAD shows 24 documentation-only commits; no fresh test run this session.
- R10 matrix revision 0.6 retains 53 first-pass traceability joins: A–P 16/16; R0–R9 10/10; B0–B8 9/9; B2G 5/5 parent rows; G 13/13. These are not criteria passes.
- R1–R8 and other G/B2G residuals remain open/partial/blocked/deferred. O1–O7 remain [ENG] proposals pending CF-M5-13 owner decision.
- F9.3-007 OPEN (reachability only; 3/8 flagged views and 1/7 functions tested); F9.3-010 OPEN / HARD BLOCKER for production DDL/ACL/RPC/migration; F9.3-011 OPEN. No production mutation.
- B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Next: record explicit owner CF-M5-13 decision (confirm/amend/decline O1–O7); keep Jobs API contract and F9.3-010/011 separate. See Session501 report.


## 18. Latest continuation checkpoint — Session 502 (16 December 2026)

- **Owner decision:** D-M5-R10-OWNER-CRITERIA-502 records the owner's confirmation to **CONFIRM O1–O7 AS WRITTEN under CF-M5-13, without amendments**. The exact wording in `docs/m5/M5_BASELINE.md` §O is unchanged. CF-M5-13 is CLOSED as an owner-decision dependency only; no criterion is thereby passed.
- **Live R10 stack at Session502 start:** PR #35 OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, base PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`; starting HEAD `896175b723e61fa4153e7c1d80ac582f59071b7b`. Preserve stack and draft state. No PR lifecycle action.
- **O7 current automated evidence:** application/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`, integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS 6/6; standalone row-free probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS. The six jobs are web regression, clean synthetic PG17 migration contract, read-only anonymous Data API probe, B2G-7.3 synthetic adapters, M5 Python readers/offline contracts and mail lifecycle. This is not production security or M5 acceptance.
- **Delta check:** GitHub compare from the tested candidate to Session502 starting HEAD reports 25 commits and documentation-only paths. Session502 is docs-only; no code/test/workflow/fixture/dependency/schema/runtime change or new CI run is claimed.
- **Post-commit fetch-back:** primary documentation commit `065f137efded7f12f4b6fd119f6547aec69f4a21` was verified against the tested candidate: 26 commits ahead, 0 behind, 21 changed paths, all documentation/control files. PR #35 remains OPEN/DRAFT/UNMERGED, still based on PR #32's exact head. No new CI run.
- **O1–O7 status:** O1 PARTIAL; O2 PARTIAL; O3 implementation/automated contract evidence present but representative accuracy open; O4 bounded source meta-check only; O5 partial with real DB and persistence recovery unverified/blocked; O6 open/not implemented; O7 current-candidate automated CI 6/6, with final M5 QA inventory and all unavailable manual/device/deployed/privacy checks still to report as NOT RUN / UNVERIFIED.
- **R10:** revision 0.7 retains 53 first-pass traceability joins only (A–P 16/16, R0–R9 10/10, B0–B8 9/9, B2G-5…9 5/5 parent rows, G-01…G-13 13/13). R1–R8 and underlying G/B2G residuals retain their recorded dispositions.
- **Separate blockers:** F9.3-007 OPEN; F9.3-010 OPEN / HARD BLOCKER for production DDL/SQL/migration/ACL/RPC; F9.3-011 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **Milestone truth:** M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. Owner remains sole reviewer under D-B2G-037.
- **Next action:** B2 / CF-M5-07 host-to-family identity and denominator reconciliation, prerequisite to complete O1 family-reader claims. Keep 214 historic authorities, 268 current authorities, 145 P4 hosts and 62 parseable assignments distinct.
- **Non-actions:** no production mutation, secret/provider/deployment/payment change, workflow dispatch, PR merge/close/retarget/rebase/ready transition or M6 start.

Session report: `docs/project-control/session-reports/SESSION-2026-12-16-502-senior-M5-R10-owner-criteria-adoption-and-O7-refresh.md`.


## 19. Session 502 continuation — B2 / CF-M5-07 identity conflict evidence delta (16 December 2026)

- **Register integrity:** M5_FAMILY_ASSIGNMENTS.csv contains 62 rows: P4 families = 25 S3WaaS, 14 custom-ASP/JSP, 14 custom HTML, 7 WordPress, 2 NIC. The implementation-family field groups these separately as 25 S3WaaS, 28 custom, 7 WordPress REST, 2 NIC. Do not conflate fields. 50 source dispositions are NOT_ASSESSED; 58 profile IDs are UNRESOLVED; four have named/verified profiles but still have assignment reconciliation open.
- **Denominators:** P4_PARSE_READINESS remains 145 hosts: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER. Historical 214-authority recovery and current 268-authority JSON are separate populations. No denominator is silently substituted for another.
- **Conflict001 result:** official-source recheck strongly establishes that `msduniv.ac.in` belongs to the Murshidabad University institution (current 19 November 2026 Registrar notice labels it Murshidabad Maharaja Krishnath University) and is not MAKAUT's official domain. WBSCHE's current directory lists MAKAUT at `makautwb.ac.in` and Murshidabad University at `murshidabaduniversity.ac.in`; the Department of Higher Education listing and Murshidabad Registrar PDFs also identify `msduniv.ac.in` with Murshidabad. Exact relationship between the two Murshidabad domains remains unresolved.
- **MAKAUT:** official first-party Career page is https://www.makautwb.ac.in/page.php?id=211; use as source/issuer evidence, not as proof that its current vacancy notices are still open. The TPO notice deadline displayed there (04 December 2026) has passed as of this checkpoint.
- **P4 reader boundary:** the register's `https://msduniv.ac.in/Results-notice.aspx` remains un-fetched/unverified as a recruitment listing. Do not assign a reader profile or accept the P4 custom-ASP/JSP label as a live measured technology finding from this identity recheck.
- **Canonical change restriction:** the explicit Conflict001 control remains in force. No edit to `public/data/jobs/authorities.json`, `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`, source-family assignments, host profiles or app code. Conflict001 and B2 remain OPEN. See the dated evidence addendum for official source URLs and the confidence boundary.
- **Next action:** establish the Government/university domain relationship and capture `/Results-notice.aspx`; then prepare the reversible B2 authority mapping decision. Continue remaining family/identity conflicts and row-level crosswalk without treating this one finding as CF-M5-07 completion.



## 20. Library mirror freshness note — Session 502 (16 December 2026)

The canonical repository-root `ApexJobMasterGPT.md` is version 3.0 and is the controlling source of truth. The Library mirror listed as `/ApexJobMasterGPT.md` was inspected during Session 502 and is an older version-2 file (20,719 bytes), while the canonical repository file at the Session502 checkpoint is materially newer (about 59 KB) and contains the latest relay sections. Do not treat the Library mirror as the latest checkpoint or let it override repository records. A safe byte-preserving Library replacement was not completed in this session; do not upload a partial reconstruction over the mirror. The incoming senior should continue to follow this canonical repository-root file and, if the supported file materialization/upload path is available, synchronize the Library mirror from the exact canonical bytes and verify the resulting version.



## 21. Session 502 follow-up — M5-FA-023 route-scope index check (16 December 2026)

- Exact P4 URL `https://msduniv.ac.in/Results-notice.aspx` is indexed as **Results Notice**; sample indexed entries are exam results and marksheet distribution, not recruitment notices. The direct HTML page could not be opened for capture, so this is search-index scope evidence only, not a completed reader test.
- Separate `https://msduniv.ac.in/General-notice.aspx` is indexed as General Notice and includes recent Guest Teacher engagement notices / selection lists. It is a candidate mixed-purpose recruitment-bearing surface, not yet a directly captured or validated reader.
- Conflict001 addendum §6.6 records both URLs and exact findings. Direct captures, pagination/coverage, formal domain-alias resolution and authority mapping remain open. Do not alter M5-FA-023 or canonical authority/family records.


## 22. Session 502 final route-refinement checkpoint (16 December 2026)

- Live R10 branch checkpoint before final relay-only documentation correction: `10f02df09ef408b4b875b1c1cf216d82d411af09`.
- Compared with tested application/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`: 30 commits ahead, 0 behind, 22 changed paths, all documentation/control files. No application/tests/workflows/fixtures/package/dependencies/schema/runtime changed; no new CI run.
- PR #35 remained OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #32 remained OPEN / DRAFT / UNMERGED.
- Owner decision O1–O7 adopted under D-M5-R10-OWNER-CRITERIA-502; CF-M5-13 decision dependency closed only. O1/O2 partial, O3 accuracy open, O4 bounded, O5 partial/blocked, O6 not implemented, O7 automated candidate 6/6 only. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- B2 Conflict001: high-confidence identity mismatch for M5-FA-023; `msduniv.ac.in` relates to Murshidabad institution, not MAKAUT. Exact P4 Results Notice route is indexed with result/marksheet rows, not recruitment; General Notice has indexed Guest Teacher engagement notices. Direct captures, domain alias relationship and canonical mapping remain open. No canonical record change. See Conflict001 §6.6.
- The Library mirror `/ApexJobMasterGPT.md` remains older version 2; repository-root v3.0 is canonical. No partial/unsafe Library overwrite performed.
- Next action: obtain direct, policy-compliant captures for the exact P4 Results Notice and General Notice routes, establish the two Murshidabad domains' formal relationship, then prepare a reversible B2 mapping decision. Continue the other unresolved rows/conflicts; do not claim CF-M5-07 or B2 complete.

## 23. Latest continuation checkpoint — Senior Session 503 (16 December 2026)

- Active M5 work remains R10 cross-package reconciliation on `senior/m5-r10-current-head-reconciliation-2026-12-15`; PR #35 OPEN / DRAFT / UNMERGED at the Session503 ending SHA, stacked on PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #32 remains OPEN / DRAFT / UNMERGED. No PR lifecycle action.
- Session503 work ID: `M5-B2-CF-M5-07-MSDUNIV-ROUTE-SCOPE-503`. Read Session503 report and Conflict001 §6.7. Do not restart the 214/268/145/62 source audit.
- New official legal evidence: West Bengal Act VI of 2026 (01 April 2026) renames Murshidabad University to Murshidabad Maharaja Krishnanath University, effective at once. Department of Higher Education lists the renamed university at `msduniv.ac.in`; WBSCHE still lists “Murshidabad University” at `murshidabaduniversity.ac.in`. The legal name is established; domain alias/transfer remains unresolved.
- Exact P4 `/Results-notice.aspx` and separate `/General-notice.aspx` have been directly reviewed via rendered page retrieval. Results Notice shows exam/review results and marksheet-distribution items, not recruitment. General Notice includes Guest Teacher selection/interview notices among a mixed university notice stream and is a candidate reader surface only.
- **Evidence limitation:** this is SOURCE REVIEWED, not raw-body capture or reader verification. No HTTP response status/headers, response bytes, SHA-256, redirect chain or pagination interaction test was obtained. Do not describe this as byte-captured or a verified ITEMS/EMPTY reader.
- Do not edit canonical `authorities.json`, `M5_FAMILY_ASSIGNMENTS.csv`, family assignments or host profiles until a dated reversible M5-FA-023 adjudication is recorded. Current row remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. B2 and Conflict001 remain OPEN.
- Reuse O7 candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` and Actions 49611328100 (6/6) / 49611328116 (SUCCESS); no new test run because Session503 is documentation-only. Any docs-only candidate reuse must be checked by exact compare.
- M5 remains NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. O1/O2 PARTIAL; O3 accuracy OPEN; O4 bounded meta-check; O5 PARTIAL / real DB blocked; O6 not implemented; O7 automated candidate evidence only. F9.3-007/011 OPEN, F9.3-010 HARD BLOCKER for production DDL/ACL/RPC/migrations; B2G-8.3 OPEN; B2-F G-11 deferred/open/not sealed.
- **Single next action:** obtain policy-compliant raw captures of both exact routes with timestamp, status/redirect chain, headers and SHA-256, plus official evidence for the two Murshidabad domains' relationship; then prepare reversible M5-FA-023 identity/route adjudication and continue other B2 conflicts.

## 24. Latest continuation checkpoint — Senior Session 504 (16 December 2026)

- Active M5 work remains R10 cross-package reconciliation on `senior/m5-r10-current-head-reconciliation-2026-12-15`; PR #35 OPEN / DRAFT / UNMERGED, based on PR #32 exact head `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session504 starting PR #35 HEAD: `bac47fb51627c9f1a6eb52329877435f19eb2369`. No PR lifecycle action.
- Session504 work ID: `M5-B2-CF-M5-07-MSDUNIV-ROUTE-EVIDENCE-504`. Read the Session504 report and Conflict001 §6.8; do not restart the 214/268/145/62 source audit.
- Exact P4 Results Notice route `/Results-notice.aspx` has results/review/marksheet entries, not recruitment. Separate `/General-notice.aspx` includes Guest Teacher selection/interview notices; linked Registrar PDF dated 15-Dec-2026 evidences recruitment-bearing content. It is a completed selection list, not an open-vacancy proof or reader test.
- A Registrar notice dated 04-Sep-2024 hosted at `msduniv.ac.in` already identifies Murshidabad University and that website. West Bengal Act VI of 2026 renamed the institution immediately; DHE lists the renamed institution at `msduniv.ac.in`; WBSCHE still lists `murshidabaduniversity.ac.in`. Institutional continuity is supported; the older domain's alias/redirect/transfer relationship remains unproven.
- Raw robots.txt preflight for both domains failed DNS (curl exit 6) before HTTP. No status, headers, robots body, raw HTML, redirect chain or SHA-256. This is an environment limitation, not proof of host availability or robots permission.
- M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. Do not change canonical authority, assignment, family or host-profile files before a dated reversible adjudication and reversal path. Conflict001 / B2 / CF-M5-07 remain OPEN.
- Exact application/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; Actions 49611328100 completed SUCCESS across all six jobs and standalone 49611328116 completed SUCCESS. Candidate-to-starting-head compare: 34 ahead, 0 behind, docs/control only. This session is documentation-only and claims no new CI.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. O1/O2 PARTIAL; O3 representative accuracy OPEN; O4 bounded source meta-check; O5 PARTIAL / real DB blocked; O6 not implemented; O7 automated candidate evidence only. F9.3-007/011 OPEN, F9.3-010 HARD BLOCKER for production DDL/ACL/RPC/migrations; B2G-8.3 OPEN; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **Single next action:** obtain policy-compliant raw captures of both exact routes in a network-enabled approved environment after checking access policy, plus formal first-party evidence of the two Murshidabad domains' relationship. Then prepare a reversible M5-FA-023 adjudication. No canonical change before that decision.


## 25. Latest continuation checkpoint — Senior Session 505 (16 December 2026)

- Work ID: `M5-R10-CONTROL-STATE-RECONCILIATION-505`. Read `docs/project-control/session-reports/SESSION-2026-12-16-505-senior-M5-R10-B2-control-state-reconciliation.md` and the current control centre. Do not restart the historical 214/268/145/62 source audit.
- The canonical repository-root v3.0 manual controls; the Library mirror is still older v2. At takeover, PR #35 and its branch ref agreed at `f819884941c949441c7916afbfcaea57a5cbfeb8`; PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 exact head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #32 remains OPEN / DRAFT / UNMERGED.
- Reused exact application/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`, Actions 49611328100 SUCCESS 6/6 and standalone 49611328116 SUCCESS. The compare to Session505 start is 37 commits ahead / 0 behind / 25 docs/control paths. No new CI run.
- Owner decision D-M5-R10-OWNER-CRITERIA-502 confirms O1–O7 exactly; CF-M5-13 is closed as decision dependency only. O1/O2 PARTIAL; O3 accuracy OPEN; O4 bounded; O5 PARTIAL / real DB blocked; O6 NOT IMPLEMENTED; O7 automated candidate evidence only. No criterion is passed by adopting the criteria.
- Fresh source recheck keeps the statutory rename and DHE listing of Murshidabad Maharaja Krishnanath University at `msduniv.ac.in`, WBSCHE's legacy `murshidabaduniversity.ac.in` listing, and MAKAUT's separate `makautwb.ac.in` listing distinct. Results Notice remains results/review/marksheet content; General Notice remains mixed and recruitment-bearing, not a validated reader.
- Repeated robots.txt-only preflight still fails DNS before HTTP (curl exit 6) for both Murshidabad domains. No robots decision, response status/headers, body, redirect chain or SHA-256 exists. Domain alias/redirect/transfer relationship remains unresolved; do not bypass.
- M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. No canonical authority, family, assignment, profile, app or production change. Conflict001 / B2 / CF-M5-07 remain OPEN.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. F9.3-007/011 OPEN; F9.3-010 remains HARD BLOCKER for production DDL/ACL/RPC/migrations; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **Next:** obtain policy-compliant raw captures of both exact notice routes in a network-enabled approved environment after site access policy can be verified, and first-party proof of the two Murshidabad domains' relationship. Then prepare the dated reversible M5-FA-023 adjudication. Do not change canonical rows before the decision/reversal path is recorded.



## 26. Latest continuation checkpoint — Senior Session 506 (16 December 2026)

- Work ID: `M5-B2-CF-M5-07-MSDUNIV-BOUNDED-ACQUISITION-506`. Owner approved exactly five read-only URLs: the two Murshidabad domains' `/robots.txt`, `msduniv.ac.in/Results-notice.aspx`, `msduniv.ac.in/General-notice.aspx`, and the legacy-domain root. No other URL was attempted.
- One raw HTTP attempt per URL from this runtime failed before HTTP with DNS resolution error `[Errno -3] Temporary failure in name resolution`; no status, headers, redirect chain, body or SHA-256 was obtained. No retry or bypass.
- Rendered retrieval succeeded for Results Notice (results/review/marksheet entries) and General Notice (mixed notices including Guest Teacher recruitment-related notices); both robots files and legacy-domain root were inaccessible through rendered retrieval. This is SOURCE REVIEWED only, not raw capture or reader verification.
- The raw-capture objective remains BLOCKED by runtime DNS. Domain alias/redirect/transfer relationship remains unresolved. M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN; no canonical change. Conflict001 / B2 / CF-M5-07 OPEN.
- Session506 report: `docs/project-control/session-reports/SESSION-2026-12-16-506-senior-M5-FA-023-five-URL-read-only-acquisition-attempt.md`.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. Next: obtain same exact raw captures in a network-enabled approved environment after checking site policy; establish formal domain relationship; then prepare dated reversible adjudication. Do not retry here or bypass access controls.


## 27. Latest continuation checkpoint — Senior Session 507 (16 December 2026)

- Continue from the Session507 report and evidence commit `1979d4bc4923e09277a589fb304ae6d8f6b44470` on `senior/m5-r10-current-head-reconciliation-2026-12-15`; PR #35 remains OPEN/DRAFT/UNMERGED, stacked on PR #32. The session's starting HEAD was `38297e14871da536b706da467d2ada26e3da5c97`.
- Session507 completed only an offline WBMSC (`M5-FA-051`) structural and fixture-parity review. The saved 68-row source listing exactly matches 68 WBMSC classifier fixture entries across serial/title/recruitment reference/displayed date/PDF href. 68 PDF hrefs contain 67 distinct targets; source rows 37 and 63 share one href. A dated review corrects the prior earliest-date note to 30-Jul-2014 (not 06-Aug-2014); the historic JSON disposition is preserved.
- No pager or terminal marker is observed in the saved capture. Pagination completeness remains UNVERIFIED; the WBMSC profile remains NOT_ASSESSED / no parser promotion / zero Stage 1; all 68 PDF attachments remain unfetched. No source retry, canonical assignment/overlay/authority change, code, production or database change occurred.
- Existing M5 Python job 152530557715 in Actions run 49541201476 passed 294 tests at `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`. The overall integrated workflow failed at the separate anonymous Data API job. Session507 dispatched no CI; descendant compares showed no M5 reader/test/fixture changes. Do not describe the whole workflow as passing or claim current-head CI.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. R7 / CF-M5-12 PARTIAL / OPEN; B2 / CF-M5-07 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; F9.3-007 / 010 / 011 OPEN, with F9.3-010 a production-change hard blocker.
- **Next action:** prepare a bounded, offline WBMSC parser/test proposal on the pinned capture. It must preserve every source row, keep repeated hrefs attached to both observations, and return incomplete/no Stage 1 until positive terminal-page evidence exists. No network or PDF retrieval without exact owner approval.


## 15. Latest continuation checkpoint — Senior Session516 (16 December 2026)

The live R10 branch is `senior/m5-r10-current-head-reconciliation-2026-12-15`, PR #35 OPEN / DRAFT / UNMERGED, based exactly on PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session516 started from verified PR #35 HEAD `f5a6f6798116539b9b554a17dbf44d255c71cc95`; an incoming senior must re-fetch the live PR #35 head and branch ref before editing. PR #32 remains OPEN / DRAFT / UNMERGED. PR #36 and #37 remain separate and untouched.

Session516's bounded, offline source meta-check joined four repository snapshots: historical authorities (214), current authorities (268), P4 readiness hosts (145) and M5 family assignments (62). All 214 historical slugs persist in the current catalogue; 54 current-only slugs remain distinct; no common-slug host/name/role differences were found; seven public-label differences remain. The 62 parseable P4 hosts match the 62 M5 assignments and current catalogue slug/host/name values; P4-to-implementation-family taxonomy mapping matches 62/62.

Nineteen historical-parser/current implementation-family differences remain visible: four with verified HTML-profile captures (assignment reconciliation still open), three capture-backed but not admitted as verified profiles, one ROBOTS_UNAVAILABLE and eleven P4-only / NOT_ASSESSED. No canonical identity or family decision is made. M5-FA-023 remains unresolved; do not repeat the one-time Session506 five-URL attempt. Any new network acquisition requires a new exact finite policy-compliant approval.

The tested app/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` with Actions 49611328100 SUCCESS 6/6 and standalone 49611328116 SUCCESS at that exact SHA. Compare to Session516 starting head showed 41 commits / 26 paths, all documentation/control; no new test or CI run. Session516 changed documentation/control records only. See `docs/project-control/session-reports/SESSION-2026-12-16-516-senior-M5-R2-R10-authority-family-structural-reconciliation.md`.

O1–O7 remain owner-approved exit tests, not passed. R2/B2/CF-M5-07 remain OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. The protected 27-post owner decision is unchanged. The Library mirror has not been mutated in this session.


## 16. Latest continuation checkpoint — Senior Session517 (16 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; Session517 verified starting HEAD `b8e4adbedbba5cac3c86cd5795d1eba22476ccfa`. Its base is exactly PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`; PR #32 remains OPEN / DRAFT / UNMERGED. PR #36 and #37 remain untouched; preserve their recorded base snapshots and do not rebase/retarget them.
- The tested app/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` with Actions 49611328100 SUCCESS 6/6 and standalone 49611328116 SUCCESS, both exact-SHA-bound. Compare to Session517 start: 42 commits ahead / 0 behind / 29 changed paths, all documentation/project-control. Session517 added no CI/test run.
- Session517 classified all 19 historical `parser` / current implementation `family` differences using existing evidence: 4 verified WordPress HTML fallback profiles; 3 captured but non-verified profiles/exclusions; 1 robots-blocked with no body; 11 P4-only NOT_ASSESSED. The historic `parser`, P4 `family_p4` and current `family` fields are distinct; P4-to-implementation mapping remains 62/62. This work is not a canonical family/identity adjudication.
- M5-FA-023 remains unresolved; the seven historical/current public-label differences are a separate next task. Do not repeat Session506's finite five-URL acquisition or fetch source attachments without a new exact, policy-compliant finite approval.
- M5 remains NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. O1–O7 approved exit tests are not passes. The protected 27-post decision is unchanged.
- **Next action:** compare the seven public-label differences using existing repository evidence only; do not edit canonical labels or authority data absent a dated, reversible, evidence-backed adjudication.

The Library copy remains the older mirror; this session updates only the canonical repository manual. Incoming seniors must follow this Section 16 checkpoint and the current control centre.


## 17. Latest continuation checkpoint — Senior Session518 (16 December 2026)

- Work ID: `M5-R2-R10-PUBLIC-LABEL-SEMANTIC-RECON-518`. Read the Session518 report and current control centre before continuing. PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; its base remains PR #32 exact head `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session518 started at branch HEAD `167206b16831c0dcad6f694c9f0a8beb6d7777db`. Re-fetch the live branch and PR before any further write.
- Session518 classified seven historical/current authority public-label field differences. The historical `gen_authorities.py` generated `publicLabel` from status (legacy → “Retired domain”; merger-pending → “Successor named in notice”). The current profile contract uses `public_label` as a separate “Corpus designation” and `status` as lifecycle state. Current catalogue distribution is 268 Official designations, with 6 legacy and 1 merger-pending statuses among the seven affected rows. This is a structural explanation only; no separate owner/architecture decision authorising semantic migration was found, and no canonical field change is approved.
- The affected slugs are `wbpsc-gov-in`, `wbbeprimary-org`, `wbbpe-org`, `wbbprimaryeducation-org`, `old-westbengalssc-com`, `wbmsc-com` and `hmcgov-in`. The current status values are preserved. `wbbeprimary-org` remains an evidence hold: existing Session129 does not confirm it as an official WBBPE host. Do not call it an official retired domain, assert fraud, delete it or change its canonical designation without an explicit owner decision.
- PSC and the two named WBBPE predecessor domains have first-party migration evidence; the old WB Central School Service Commission host has only bounded cycle-specific official-notice evidence; Howrah old-host and Madrasah merger conclusions retain corpus-quality qualifications. No source fetch, canonical data/status/label change, authority/host/role/reader change or generated profile change occurred.
- Session517's 19 parser/family rows remain classified; P4-to-implementation mapping remains 62/62. M5-FA-023 remains unresolved. The protected 27-post decision is unchanged.
- Existing integrated Actions 49611328100 (6/6) and standalone 49611328116 remain attached only to tested candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; Session518 ran no tests/build/Actions. The Session518 comparison began 44 commits ahead / 0 behind / 30 docs/control paths from that candidate.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. R2/B2/CF-M5-07 remains OPEN; F9.3-010 remains a production-change HARD BLOCKER; B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- **Next:** continue remaining R2/B2/CF-M5-07 identity, alias, route and reader-family work. Keep the `wbbeprimary-org` evidence hold; no canonical label changes or new source acquisition absent an exact, dated and approved basis.
- PR #36 remains OPEN / DRAFT / UNMERGED with head `af16511daa5ffd93e8bcb157da2534de5d43a67f`; its base ref is this PR #35 branch but its recorded base SHA remains `f5a6f6798116539b9b554a17f44d255c71cc95`. The ahead/behind distance is snapshot-sensitive; observed intervening commits are documentation/project-control only. PR #36 was not touched. Do not rebase/retarget/rewrite it without an explicit owner decision; re-fetch live refs first.
- The Library mirror inspected at takeover was v3.0 and was not modified. This canonical repository manual v3.3 controls; incoming seniors must follow it and the current control centre.


## 18. Latest continuation checkpoint — Senior Session520 (16 December 2026)

- Work ID: `M5-R2-R10-ORIGINAL-CROSSWALK-READINESS-520`. Read the Session520 report, current state, CF-M5-07 carry-forward and B0 recovery audit before further work. Session519's owner-supplied checkpoint was independently verified at PR #35 start HEAD `b97fa6cff2df3ed96623a951fff6cd3810233337`.
- Canonical repo manual at takeover was v3.3. This Section18 update makes it v3.4. The Library mirror was v3.0 at takeover; synchronize it to the canonical file after the repo update.
- PR #35 remains OPEN/DRAFT/UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; its base remains PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #32 is OPEN/DRAFT/UNMERGED. PR #36 is OPEN/DRAFT/UNMERGED with recorded base SHA `f5a6f6798116539b9b554a17f44d255c71cc95` (behind current PR #35); PR #37 is an OPEN/DRAFT/UNMERGED sibling on PR #32. No PR lifecycle operation, rebase or retarget was performed. Re-fetch all refs before any later stack operation.
- The 214-row historical authority recovery exists with qualifications. The original provenance-verifiable P4-to-M5 family/route crosswalk and row-level adjudication register were not located in repo or accessible Library. The 62-row M5 assignment file remains a reconstructed P4-derived overlay.
- Offline joins show 62/62 host-key correspondences to historical authority/P4 parse records and 62/62 P4 `family` to assignment `family_p4` label equality. These are syntactic structural checks only, not real-world identity or operational reader proof. Two listing URL strings in M5-FA-002 / M5-FA-013 are truncated to 90-character raw prefixes in the reconstruction; effective listing URLs remain blank. This observation does not close or necessarily identify the formal two listing adjudications.
- Keep historical `parser`, P4 `family_p4` and implementation `family` distinct. Reuse Session517's 19-row classification and Session518's seven public-label classification without reopening them absent a concrete evidence trigger. They are distinct from the 13 family + 2 listing disputes; all 13 + 2 remain OPEN.
- M5-FA-023 / Conflict001 remains separately unresolved. Do not repeat Session506's finite five-URL attempt or bypass access policy.
- **Next prerequisite:** (A) recover the original crosswalk/source artifact with provenance-verifiable lineage, or (B) obtain separate explicit owner approval for a separately labelled replacement-crosswalk plan with row IDs, preserved old/proposed values, evidence, uncertainty, decision owner and reversible rollback path. General continue approval is not that specific decision. Do not create a replacement or edit canonical family/route records until this prerequisite and its approved method are recorded.
- Last tested code candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; integrated run 49611328100 (6/6) and standalone 49611328116 SUCCESS apply only to that exact SHA. Compare to PR #35 starting HEAD: 49 ahead / 0 behind / 30 changed paths, all docs/control. Session520 is docs-only and has no new test/CI result.
- R2/B2/CF-M5-07 OPEN; F9.3-007/011 OPEN; F9.3-010 remains production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN/NOT SEALED; B2-F G-11 DEFERRED/OPEN/NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED/NOT ELIGIBLE.**
- Report: `docs/project-control/session-reports/SESSION-2026-12-16-520-senior-M5-R2-R10-original-crosswalk-adjudication-readiness.md`.



## 19. Latest continuation checkpoint — Senior Session521 (16 December 2026)

- Work ID: M5-R2-CF-M5-07-REPLACEMENT-CROSSWALK-PLAN-521. Read the Session521 report and proposed CF-M5-07 replacement-crosswalk plan before continuing.
- PR #35 task start HEAD 34d51ded6c30281a1ad16ab116f8235c16ccf9b1; branch senior/m5-r10-current-head-reconciliation-2026-12-15; base remains exact PR #32 HEAD 0dcd939d3db6d1c286cfcd75b111690963c330db. PR #35 remains OPEN / DRAFT / UNMERGED. PR #32, #36 and #37 remain OPEN / DRAFT / UNMERGED. PR #36's existing base ref/snapshot and PR #37's sibling relationship are preserved; re-fetch live refs before any future stack operation.
- Session521 prepared a separate reversible proposal plan only. The owner handoff authorised plan preparation, not adoption of the method, row adjudication, canonical application, new source acquisition, production change, PR lifecycle operation or M5/M6 transition. Plan state: DRAFT / OWNER REVIEW REQUIRED / NOT APPROVED FOR ADJUDICATION OR CANONICAL USE.
- Historical 214-authority source, P4 parse/readiness files, current 268-authority catalogue and 62-row reconstructed assignment inputs were re-fetched; exact blob SHAs are recorded in the plan. Historical source recovery is present with qualifications; the original P4-to-M5 crosswalk and row-level adjudication register remain missing.
- Exact IDs for the 13 formal family disputes were not found. Do not infer them from Session517's 19 parser/current-family differences or Session518's seven public-label differences. The two URL truncation candidates are M5-FA-002 and M5-FA-013; full source strings remain in the pinned P4 source, while reconstructed effective routes remain blank. Their identity as the formal two listing issues is not proven.
- M5-FA-023 / Conflict001 remains separately unresolved. Do not repeat Session506's exhausted five-URL acquisition attempt.
- No tests/build/CI were run. Existing Actions 49611328100 (6/6) and 49611328116 (PASS) apply only to tested SHA ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7; do not transfer those results to this docs-only update.
- No canonical data, reader, app, schema, database, migration, production, secret, deployment or external-source change. R2/B2/CF-M5-07 remain OPEN; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Report: docs/project-control/session-reports/SESSION-2026-12-16-521-senior-M5-R2-CF-M5-07-replacement-crosswalk-plan.md. Plan: docs/project-control/evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_PLAN_SESSION521.md.

The Library copy remains a mirror. Synchronize it to canonical v3.5 after the repository control update and verify that it matches; never let the Library copy override a newer repository manual.


**Session521 Library mirror sync status:** the Library entry `/ApexJobMasterGPT.md` was listed as version ID `3`, 16,384 bytes, with Editor role. The canonical repository v3.5 file is 89,126 characters. The file was materialized for inspection, but this runtime could not retrieve the exact repository bytes into the container (network name resolution failed). No Library overwrite was attempted. Do not upload a partial reconstruction. The repository-root manual remains authoritative; synchronize the Library mirror only from the exact canonical bytes and verify the fetched-back version.


## 20. Latest continuation checkpoint — Senior Session522 (16 December 2026)

- Work ID: `M5-R2-CF-M5-07-SIDECAR-METHOD-APPROVAL-AND-INTAKE-SHELL-522`. Read the Session522 report, owner decision and intake-shell JSON before continuing.
- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, with exact base PR #32 HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session522 start HEAD was `f8a47544fb49f5b6229e6384f7e42a6cd7db7c30`; the primary decision/plan/intake/report publication commit is `2f99c9e79c3c2f3567f9cb033bfa9b8a1b19c8a8`. Re-fetch the live refs before any future write. Preserve PR #36/#37 stack/sibling relationships.
- The owner explicitly approved the Session521 replacement-crosswalk **method** for a separately labelled reversible sidecar and continued preparation. Decision: `D-M5-R2-CF-M5-07-SIDECAR-METHOD-522`.
- Session522 created a 15-slot intake shell only: proposal-local placeholders FAM-01…FAM-13 and LIST-01…LIST-02. These are not formal dispute IDs, assignment IDs or canonical identifiers. The 13 formal family issue IDs remain unidentified; M5-FA-002/-013 remain candidate listing references only.
- Nine pinned source blob SHAs were re-fetched and matched 9/9. The shell contains no formal issue IDs, old values or proposed values. G0 remains OPEN; no formal row-level crosswalk is generated until issue scope/provenance is established.
- M5-FA-023 / Conflict001 remains separate. Do not repeat Session506's finite five-URL attempt. No new source acquisition.
- No canonical/source/assignment/reader/app/test/fixture/workflow/DB/schema/migration/production/secret/deployment/billing change. No CI or tests dispatched; existing Actions evidence remains bound only to `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.
- R2 / B2 / CF-M5-07 remain OPEN; F9.3-007/011 OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Next action: recover the exact original 13 family and two listing issue IDs with provenance, or obtain a separately recorded exact owner-approved formal row list. Populate only the sidecar after that gate; never infer IDs from the 19 parser/family or seven public-label comparison sets.


## Session523 continuation checkpoint — 16 December 2026

- PR #35 session start was `c6977dcefc1689912d331c935ee6599a1c6f9ca6`; final Session523 publication HEAD is `4c63e1f5461c95aebd182bbfdd73dcf63b55641f`. PR #35 remains OPEN / DRAFT / UNMERGED, based on PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. The Library manual mirror was found at v3.0; this repository manual v3.6 remains canonical.
- Session523 independently revalidated the Session522 intake structure (15 unique proposal-local slots; 13 family / 2 listing; no formal IDs or proposed values) and all nine pinned source blob hashes (9/9). G0 remains OPEN; no row adjudication or formal crosswalk is created.
- PR #36 remains OPEN / DRAFT / UNMERGED but its recorded base is 25 commits behind current PR #35; its own head diverges at 8 unique commits ahead / 25 behind. Its Actions run 49771917375 passed. PR #37 remains a sibling on PR #32, 24 commits ahead / 0 behind; Actions run 49773939068 passed. No PR stack operation was performed.
- PR #35 remains documentation/control-only relative to tested app/workflow SHA `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` (66 commits ahead / 0 behind); no fresh CI is claimed.
- Next action: recover the source-bearing exact 13 family + two listing formal IDs, or obtain a separate owner decision enumerating the exact 15-row replacement scope. Do not infer IDs from the separate 19-row, seven-row or candidate-listing sets. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


## Session524 continuation checkpoint — 16 December 2026

- Session524 completed a bounded source-identity recovery sweep from PR #35 starting HEAD `55d7d6e3ebfcdd80a6773eb95b9a7881d1aa1434`. GitHub issue searches (six exact/near queries) returned zero matches; code search returned no matching records; crosswalk branch search returned none; commit search did not surface a source-bearing formal list. The recursive current PR tree and Library search surfaced only known control/reconstruction evidence, not the original adjudication register.
- G0 remains OPEN. Do not infer the formal 13 family + two listing IDs from the 19 parser/family rows, seven public-label rows, M5-FA-002/-013 listing candidates, M5-FA-023/Conflict001, B1 candidate identity crosswalk or reconstructed 62-row assignment file.
- Smallest owner input: (a) original source-bearing crosswalk/adjudication register or sanitised Git object bundle with provenance, or (b) explicit exact 15-row owner-approved list with stable formal IDs and classes (13 family, two listing). General permission or method approval is not row-list approval.
- No external-source acquisition or project mutation beyond this control checkpoint. Do not repeat the completed searches or Session506 finite source attempt. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Report: `docs/project-control/session-reports/SESSION-2026-12-16-524-senior-M5-R2-CF-M5-07-formal-identity-recovery-sweep.md`.


## 21. Latest continuation checkpoint — Senior Session526 (16 December 2026)

- Work ID: `M5-R2-CF-M5-07-TERMUX-ARCHIVE-INSPECTION-526`. Read Session526's report and the current project-control checkpoint before resuming.
- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; Session526 starting HEAD was `63bd670a9e61bdc28be7a1610e987dd6a392d85d`. Its base remains PR #32 exact HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db`. Re-fetch live refs before any future write.
- The Library file `/apexia-termux-recovery.tar.gz` was privately inspected. Its 340,708,326-byte size and independently calculated SHA-256 `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2` match the GitHub asset metadata exactly. Inventory: 13,688 tar entries / 610,976,032 uncompressed regular-file bytes.
- The embedded Git repository, refs/reflogs/unreachable commits, nested B0/research ZIPs and 576 targeted M5/project-control text files were inspected. The already-recovered historical 214-authority parser source is present; the modern CF-M5-07 source-bearing crosswalk/adjudication register and exact formal 13+2 issue list are not present in the inspected archive evidence.
- The two unreachable Git commits are historical B2G-1 WIP/index commits, not missing M5 source. Do not treat the archive's historical 214-authority snapshot as the missing modern P4-to-M5 crosswalk.
- G0 remains OPEN. Decision `D-M5-R2-CF-M5-07-SIDECAR-METHOD-522` approves the reversible method and non-adjudicative intake only; it does not approve formal row IDs, row adjudication, proposed values or canonical application. FAM-01…13 / LIST-01…02 remain proposal-local placeholders.
- Keep the formal 13+2 separate from Session517's 19 parser/family comparisons, Session518's seven public-label differences, M5-FA-002/-013 listing candidates and M5-FA-023 / Conflict001. Do not infer or substitute IDs.
- No full archive extraction, release publication, public sharing, external acquisition, canonical/app/production/DB/schema/migration/secret/deployment/billing change, workflow dispatch, CI or PR lifecycle/stack operation. Existing Actions 49611328100 (6/6) and 49611328116 (PASS) apply only to tested app/workflow SHA `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; no new CI is claimed.
- **Next:** resume CF-M5-07 only when the original source-bearing register/Git bundle with provenance or a separately recorded exact owner-approved list of 15 stable formal IDs (13 family, two listing) is available. General approval or method approval is not exact row-list approval. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Report: `docs/project-control/session-reports/SESSION-2026-12-16-526-senior-M5-R2-CF-M5-07-Termux-recovery-archive-inspection.md`.


### Session 527 continuation checkpoint — 17 December 2026

- Owner delegated senior-led evidence reconstruction/proposal preparation for the missing CF-M5-07 formal 13-family + 2-listing scope because the original register/exact list is not in the owner's possession. See D-M5-R2-CF-M5-07-OWNER-DELEGATED-RECONSTRUCTION-527.
- This mandate does not recover historical IDs or constitute an exact owner-approved 15-row list. Do not infer from Session517's 19 comparisons, Session518's seven label differences, M5-FA-002/-013, or M5-FA-023/Conflict001. G0 remains OPEN; no row adjudication or canonical application.
- Session526 archive and Session522 nine source pins are reused; do not repeat exhausted searches.
- Next bounded independent M5 task: prepare the pure offline WBMSC parser/test proposal against the pinned M5-FA-051 capture; preserve all 68 rows, duplicate target, pagination unknown and zero Stage 1 cards. No PDF fetch/source retry without separate approval.
- PR #35 remains OPEN / DRAFT / UNMERGED on the PR #32 exact base; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


### Session 528 continuation checkpoint — 17 December 2026

- Added `app/jobs/_watch/custom_wbmsc_reader.py` and `app/jobs/_tests/m5/test_custom_wbmsc_reader.py` for the pinned M5-FA-051 capture.
- Reuse Session507's exact 68-row / five-field source-fixture baseline; no re-audit, live fetch or PDF fetch.
- Preserve duplicate PDF target observations (rows 37 and 63); displayed dates are not application dates; pagination remains unproven; state PARTIAL; Stage 1 cards zero.
- M5 Python readers and offline contracts job passed at exact commit `b1e1123b0dc7b398027d8ebe99f1a14052d45c80` in Actions run `49879783744`; compile step passed; 304 tests, 0 failures/errors. Integrated run 49879783744 ended CANCELLED: five of six jobs succeeded; web-regression was cancelled during its production-build step. The M5 reader job itself passed 304/304. Do not claim full integrated workflow pass.
- Next: assess the cancelled web-regression job and use an approved test trigger if a rerun is available. R7 PARTIAL/OPEN; M5 not accepted; M6 closed/not eligible.


### Session529 continuation checkpoint — 17 December 2026

- Work ID: `M5-R10-EXACT-HEAD-CI-RERUN-AND-HANDOFF-529`. Read the Session529 report and current-state checkpoint before continuing.
- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; Session529 starting HEAD `f8d34fe06e4420ae85a281b6ed3ff303f603a26c`; base PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Do not merge, close, rebase, retarget, force-push or alter PR stack.
- Session528 code commit `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`; Session528 docs-only final commit `f8d34fe06e4420ae85a281b6ed3ff303f603a26c`. No code changes after the tested SHA.
- Actions run `49879783744`, attempt 2: **SUCCESS, 6/6 jobs**. Web-regression rerun job `153714456272` passed; other passing jobs: mail-lifecycle `153714458507`, clean PostgreSQL 17 migration contract `153714533832`, M5 Python readers/offline contracts `153714550718`, read-only anonymous Data API `153714553949`, B2G-7.3 network-disabled synthetic adapter `153714566046`. M5 Python reader suite compile PASS; 304 tests, 0 failures/errors. This is exact-candidate CI evidence, not M5 acceptance.
- WBMSC reader preserves 68 rows and duplicate PDF href observations (rows 37/63); no PDF fetch; displayed dates are metadata; pagination remains unproven; PARTIAL; zero Stage 1 cards; M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING. Do not repeat Session507/528 review absent a concrete trigger.
- CF-M5-07 G0 remains OPEN. Session527 delegation authorises evidence-backed reconstruction/proposal preparation, not historical-ID invention or automatic row adjudication/canonical application. Reuse Session526 archive and Session522 source pins; do not repeat exhausted searches. Keep 13+2 distinct from 19 parser/family comparisons, seven public-label differences, M5-FA-002/-013 candidates and M5-FA-023/Conflict001.
- Next: continue the CF-M5-07 reversible sidecar proposal under the Session527 delegation, with per-row provenance and uncertainty; no adjudication or canonical application until exact gates are met. If blocked, take the next independent open M5 blocker from current acceptance/control registers.
- R7 / CF-M5-12 PARTIAL/OPEN; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN/NOT SEALED; B2-F G-11 DEFERRED/OPEN/NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-529-senior-M5-exact-head-CI-rerun-and-handoff.md`.


### Session530 continuation checkpoint — 17 December 2026

- Work ID: `M5-R7-CLASSIFIER-HOLDOUT-SCOPE-REVIEW-530`. Read the Session530 report, current-state entry and acceptance/blocker entries before continuing.
- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; session start HEAD `c877aeec3727c4c1e7924b64d46c3bddd1c8fca4`; base remains PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Re-fetch live refs before any further write. Do not merge, close, rebase, retarget, force-push, ready-for-review or alter the PR stack.
- The current captured-title fixture has 139 rows across seven hosts; the current fixed-sample classifier test checks those labels. Nine WBMSC admit-card/call-letter examples were incorporated during subsequent rule work, so they are not an independent holdout. Do not call the 139-row fixture a representative accuracy estimate or an independent test set.
- The bounded offline inventory of 114 committed route-HTML capture files and registered candidate source dispositions found no defensible unused independent holdout. O3 / R7 / CF-M5-12 remains PARTIAL / OPEN. No classifier, fixture, test, workflow or source file changed; no CI run was dispatched.
- CF-M5-07 G0 remains OPEN. Session527 delegation is evidence-reconstruction/proposal authority only; exact formal 13+2 identities remain missing. Do not invent IDs, values or adjudications, promote Session522 placeholders, or merge the 19/7 comparison sets and M5-FA-002/-013/-023 candidates into the formal scope. No repeat of completed archive/issue sweeps.
- Session529's exact-code integrated Actions 49879783744 attempt 2 remains SUCCESS 6/6 at code SHA `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`; this docs-only continuation adds no new test result.
- F9.3-007/011 remain OPEN; F9.3-010 remains a HARD BLOCKER for production DDL/ACL/RPC/migrations; B2G-8.3 remains OPEN / NOT SEALED; O6 remains OPEN / NOT IMPLEMENTED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. Preserve D-B2G-037 sole-owner-review policy.
- No production/database/schema/migration/credential/deployment/billing/canonical-data/PR lifecycle change. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-530-senior-M5-O3-existing-capture-holdout-scope-review.md`.



### Session531 continuation checkpoint — 17 December 2026

- Work ID: `M5-R7-CF-M5-11-FIXTURE-FAMILY-COVERAGE-RECONCILIATION-531`. Read the Session531 report, carry-forward row, baseline addendum and fixture README before continuing.
- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; Session531 start HEAD `2ff71372e7f3b83d45b8743081a0fe1c430ed887`; base remains PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Re-fetch live refs before any further write; do not merge, close, rebase, retarget, force-push or alter the PR stack.
- CF-M5-11's old "no WordPress/custom fixture" description is stale and was corrected. Current evidence includes S3WaaS fixtures; four verified WordPress HTML fallback fixtures/profiles; source-bound WBCSC and WBMSC custom ASP/JSP reader/test pairs; a historical-only SHG custom-HTML capture; and zero NIC capture/reader evidence.
- WBCSC and WBMSC real captures remain PARTIAL / zero Stage 1 (pagination not proven). Custom HTML has no verified reader; 13 other custom-HTML assignments remain NOT_ASSESSED. Both NIC assignments remain NOT_ASSESSED. Three WordPress-labelled hosts are explicitly blocked/out-of-scope/document-archive rather than verified profiles.
- The 62-row 25/7/14/14/2 split is P4-derived reconstructed data, not final identity/family adjudication. CF-M5-07 G0 remains OPEN. Do not promote it or repeat Session517/518/520/526 searches.
- **CF-M5-11 remains PARTIAL / OPEN; O1 remains PARTIAL / NOT PASSED.** The correction does not create a real WordPress EMPTY source sample, does not prove all reader states, and does not close WP-M5.3–5.5.
- Session529 exact-code Actions 49879783744 remains SUCCESS 6/6 on app/workflow SHA `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`; no code/test/fixture/workflow changes or CI run occurred in Session531.
- CF-M5-12 / O3 remains PARTIAL; CF-M5-15 / O5 remains blocked on authoritative read-only production schema/migration evidence and approved Stage 1/2 contract; F9.3-010 remains a production DDL/ACL/RPC/migration HARD BLOCKER. O6 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- No production/database/canonical/secret/deployment/billing/paid-resource action. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-531-senior-M5-CF-M5-11-fixture-family-coverage-reconciliation.md`.



### Session532 continuation checkpoint — 17 December 2026

- Work ID: `M5-R7-O2-CUSTOM-READER-SOURCE-URL-ASSERTIONS-532`. Read Session532 report and O2 evidence-map addendum before further work.
- PR #35 branch `senior/m5-r10-current-head-reconciliation-2026-12-15` starting HEAD `d660b9058f1ee8aeac7028a167eabeeda2e422de`; PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`; preserve OPEN / DRAFT / UNMERGED status. Re-fetch live refs before any further write.
- Two source-bound test files now assert exact source/listing URL for every item (15 WBCSC, 68 WBMSC), and null description/application-window fields where those sources expose none. WBMSC retains full title/serial/recruitment-number/display-date/raw-href comparison with the pinned CSV fixture. No reader implementation, capture, expected fixture or workflow changed.
- The new exact-candidate integrated CI result is PENDING. Do not claim a test pass or update O7 until the Actions run is fetched and checked against the precise new head. O2 remains PARTIAL / OPEN; two captured hosts do not close the 62-row reconstructed denominator or the 50 NOT_ASSESSED source rows.
- O1 / CF-M5-11 remains PARTIAL / OPEN; CF-M5-07 G0 remains OPEN; O3 / CF-M5-12 PARTIAL; O5 / CF-M5-15 remains blocked; F9.3-010 production write hard block; O6 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- No production/database/canonical/credential/deployment/billing/paid-resource action. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-532-senior-M5-O2-source-url-and-verbatim-field-assertions.md`.



### Session533 continuation checkpoint — 17 December 2026

- Work ID: `M5-R10-CROSS-PACKAGE-EVIDENCE-RECONCILIATION-533`. Read Session533 report, R10 matrix revision 1.3, O1–O7 evidence map, current-state, acceptance-gates and work-register Session533 entries first.
- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session533 started at `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`; re-fetch live refs before any further write. Preserve PR/base/status; no merge, close, rebase, retarget, force-push or ready-for-review transition.
- Session532 exact source/test/workflow candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` passed Actions 49887746048 SUCCESS 6/6, including M5 Python readers/offline contracts. Exact result supersedes pending-at-report-time wording. Use exact SHA/run pair; later docs-only control commits do not create a new code/test result.
- O4 is PASS **for the frozen P4 readiness-snapshot state enumeration only**: 145 unique hosts / 145 explicit states = 62 parseable + 83 non-parseable (46 no-answer, 21 not-found, 16 needs-browser); P4 parseable set matches assignment overlay 62/62. Not a freshness, reader, source eligibility or family identity pass; 50 NOT_ASSESSED source dispositions remain.
- O2 remains PARTIAL / OPEN: Session532 source URL/null-field assertions cover 15 WBCSC and 68 WBMSC partial rows only. Both captures remain PARTIAL / zero Stage 1 due unproven pagination. O1 remains PARTIAL / NOT PASSED; O3 remains PARTIAL / accuracy OPEN; O5 remains PARTIAL / production persistence blocked; O6 OPEN / NOT IMPLEMENTED; O7 exact-candidate CI pass, final M5 closeout open.
- CF-M5-07 G0 remains OPEN; do not infer formal 13+2 IDs or substitute 19/7 comparison groups / M5-FA-002/-013/-023. Do not repeat exhausted recovery sweeps, Session530 holdout inventory or Session531 fixture audit absent new evidence.
- F9.3-010 remains production DDL/ACL/RPC/migration HARD BLOCKER; F9.3-007/011 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. Keep sole-owner-review policy D-B2G-037.
- Session533 updates are project-control/documentation-only; no new CI dispatch, application/test/fixture/workflow changes, production/database/canonical/secret/deployment/billing/paid-resource actions or PR lifecycle changes. Final pre-closeout fetch-back checked PR #35 head `5ceddf1a4330dec519185a45a775cf52b1025591`: 19 commits ahead / 0 behind from tested SHA `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`, all 16 changed paths were documentation/control (no code/test/fixture/workflow path). The closing report/manual appends are also documentation-only; always re-fetch live PR #35 head before the next write.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.** Report: `docs/project-control/session-reports/SESSION-2026-12-17-533-senior-M5-exact-ci-and-O4-state-coverage-reconciliation.md`.



## Session534 continuation checkpoint — 17 December 2026

Canonical manual v3.15. Repository root is authoritative; the Library mirror is version 3.0 and stale.

- Live PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session534 starting PR head: `ae35134b490a7e2e80350632edbebac55e4855c9`.
- Integrated Actions 49890196999 SUCCESS 6/6 at PR event head `ae35134b490a7e2e80350632edbebac55e4855c9`; workflow jobs checked out merge ref `a1eef10472d7fee2000a4a8f7c7a4af1da147c46`. Compare from tested source/test candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` is 22 commits ahead / 0 behind / 16 changed paths, all control/documentation; no app/reader/test/fixture/workflow/runtime changes.
- Read-only anonymous Data API job had masked `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` values present. Nine no-row routes/projections HTTP 200; negative control HTTP 401. Reachability only, not security acceptance.
- `M5-SUPABASE-CONFIG-483` is PARTIAL: GitHub Actions public variables verified; Cloudflare Pages and Supabase Edge Function settings unverified. F9.3-007/011 OPEN; F9.3-010 HARD BLOCKER.
- O4 PASS remains limited to frozen P4 state enumeration/62-host structural join. O1/O2/O3 PARTIAL; O5 PARTIAL/BLOCKED; O6 OPEN/NOT IMPLEMENTED; O7 current PR-head automation pass.
- CF-M5-07 G0 remains OPEN; no formal 13+2 identities may be invented. Session528's WBMSC offline parser/test proposal is already complete; do not repeat it. B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. Continue ordered R10 residual reconciliation; do not request M5 acceptance until every mandatory gate has evidence and explicit owner acceptance. Do not start M6.

---

## Session534 final-tip CI clarification — 17 December 2026

Canonical repository manual v3.16. Current PR #35 HEAD `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, OPEN / DRAFT / UNMERGED; base PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`.

Latest Actions [49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349) completed FAILURE at this exact head: four jobs succeeded (anonymous API, web regression, M5 Python readers/offline contracts, mail lifecycle); the PostgreSQL 17 migration-contract and B2G-7.3 jobs failed before tests due Docker Hub HTTP 429 pulling `postgres:17` and `node:22.23.5-bookworm-slim`. Treat those two suites as NOT RUN on current head. No assertion failure was observed. Prior parent docs head `ae35134b490a7e2e80350632edbebac55e4855c9` passed 6/6 in run 49890196999; app/test/workflow paths remained unchanged in the documentation-only descendant. Do not describe current head as 6/6. O7 current-tip integrated closeout remains infrastructure-incomplete.

M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session534 final publication-head note — 17 December 2026

After the final-tip CI clarification was recorded, this documentation/control correction was published as commit `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6`, advancing PR #35 from `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a` to current HEAD `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6` by fast-forward. PR #35 remains OPEN / DRAFT / UNMERGED on the same PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`.

The correction commit is project-control/continuity documentation only; no application, reader, test, fixture or workflow source changed. The latest available integrated run remains [49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349), targeted at parent docs tip `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, and completed FAILURE 4/6: four jobs passed; PG17 and B2G-7.3 jobs failed before test start on Docker Hub HTTP 429. GitHub returned no newer pull_request workflow run associated with `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6` at final verification. The prior full 6/6 remains run `49890196999` on earlier parent docs head ae35134; do not call either prior run an exact test of `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6`.

Latest exact HEAD: `16f13fd55d57e93fdcb6fc5b3b01f0f32084ecb6`. Latest observed automated state: run `49897895349` on parent docs tip `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`, 4/6, with two infrastructure-blocked suites NOT RUN. O7 current final-tip closeout remains infrastructure-incomplete. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session534 failed-job retry final result — 17 December 2026

The targeted failed-job retry (Actions run `49897895349`, attempt 2) completed FAILURE. The same two container jobs failed before test start:
- PostgreSQL 17 service pull `postgres:17`: repeated Docker response **authentication required — incorrect username or password**.
- B2G-7.3 explicit pull `node:22.23.5-bookworm-slim`: Docker response **authentication required — incorrect username or password**.

All other four jobs stayed SUCCESS: read-only anonymous Data API, web regression, M5 Python readers/offline contracts and mail lifecycle. The PostgreSQL and B2G-7.3 suites remain NOT RUN. Attempt 1 had Docker Hub HTTP 429; attempt 2 changed to auth-required errors. The workflow source `.github/workflows/b2g93-mail-lifecycle.yml` declares the public PostgreSQL service image at lines 175–187 and directly pulls the public Node image at lines 200–221. Neither job has a Docker login step or repo-supplied Docker credential. Do not infer a bad repository secret; no Docker credentials were exposed or changed. This is a Docker Hub/hosted-runner pull/authentication blocker until independently resolved.

No further retries were initiated. Do not alter workflow images or add credentials without a verified registry approach and safe credential source. Current source/test/workflow files remain unchanged. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


---

## Session535 continuation checkpoint — 17 December 2026

- Canonical repository manual v3.19. Library copy v3.0 remains a stale mirror; repository root is authoritative.
- Re-fetch live PR #35, branch, base and HEAD before every write. Session535 starting HEAD is `4648e2040b288ec0a00a45a856a0dfeed16d017f`; PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Exact current-head Actions run `49899650614` completed 4/6: Data API, M5 Python, web regression and mail lifecycle passed; PostgreSQL 17 and B2G-7.3 image pulls failed before tests (Docker Hub auth / 429). The two suites are NOT RUN, not assertion failures. Full-pass source/test/workflow candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` remains bound to run `49887746048` 6/6; docs-only compare to Session535 starting HEAD is 27 ahead / 0 behind / 17 documentation/control paths.
- Do not change Docker image registries or add credentials based only on a public mirror. ECR Public has a shared-source-IP 500 GB/month anonymous allowance with a documented hosted-CI 429 failure mode. No safe, owner-controlled authenticated registry path is currently established; no retry/image change/credential action was made.
- WP-M5.7/O6 scope packet is in Session535 report. The 16 frozen P4 NEEDS-BROWSER hosts are candidate scope only; the 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND hosts remain separate. M5-FA-033 is a server-fetchable historical archive, not a browser-only source; M5-FA-049 is a non-recruitment document compendium. O6 remains OPEN / NOT IMPLEMENTED; the proposed boundary is not owner-approved.
- Do not implement browser automation or an archive publication path until the exact host scope and historical-record contract are explicitly approved. No formal CF-M5-07 13+2 IDs or adjudications have been invented. Do not repeat Session528 WBMSC proposal, Session526 archive recovery, Session530 holdout inventory or Session531 fixture audit absent new evidence.
- O1/O2/O3/O5 remain PARTIAL/OPEN/BLOCKED; O4 PASS only for the frozen P4 snapshot state enumeration; O6 OPEN; O7 current-head 4/6 infrastructure-incomplete. F9.3-007/011 OPEN; F9.3-010 HARD BLOCKER; B2G-8.3 OPEN; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- No application/test/fixture/workflow/canonical/production/database/credential/deployment/billing/paid-resource action or PR lifecycle change in Session535. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Read Session535 report and WP-M5.7 scope proposal before the next implementation decision: `docs/project-control/session-reports/SESSION-2026-12-17-535-senior-M5-WP-M5-7-scope-and-exact-head-CI-reconciliation.md`.

## Session536 — M5 runner-native CI remediation and exact-head status (17 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Starting head `055de73c307dc995b3c84be3051187f40c3ed690`; current code candidate `58be50394edee97f4cd64fbe961bd3b6c70603d8`.
- Actions [49902146466](https://github.com/eduapexia-hub/apexia/actions/runs/49902146466) on starting head 055de73 completed 4/6; Docker Hub 429 blocked the PG17 and B2G-7.3 suites before tests.
- Runner-native CI change `09d16d5b9c6330540d0d13ae585848da6afacfed` moved PostgreSQL17 to disposable runner-local PGDG installation and B2G-7.3 to exact host Node22.23.5 inside a network namespace/read-only checkout. Run [49903503423](https://github.com/eduapexia-hub/apexia/actions/runs/49903503423) on that candidate: B2G-7.3, Data API, mail lifecycle and M5 Python PASS; PG setup stopped at the PGDG helper's Enter confirmation, so SQL contract NOT RUN; web regression CANCELLED when PR head advanced.
- Prompt handling was corrected at HEAD `58be50394edee97f4cd64fbe961bd3b6c70603d8` using `echo | sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh`. No `pull_request` Actions run for this exact head was returned at final check. The correction remains UNVERIFIED; O7 is not a pass.
- No production/credential/database/canonical data/deployment/billing/paid-resource change; no manual workflow dispatch; no PR lifecycle change. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

Report: `session-reports/SESSION-2026-12-17-536-senior-M5-O7-runner-native-CI-and-live-relay-reconciliation.md`.

## Session536 final exact-head CI closeout — 17 December 2026

**Verified source/test/workflow candidate:** `4b99b0d108deb4836885f88d9b038ca63e82b472`  
**Integrated pull-request run:** [49905292385](https://github.com/eduapexia-hub/apexia/actions/runs/49905292385) — COMPLETED / SUCCESS, **6/6 jobs**.  
**PR state:** PR #35 OPEN / DRAFT / UNMERGED; branch `senior/m5-r10-current-head-reconciliation-2026-12-15`; base PR #32 `0dcd939d3db6d1c286cfcd75b111690963c330db`.

| Integrated job | Exact-head result |
|---|---|
| clean-PostgreSQL-17-migration-contract | PASS |
| M5 Python readers and offline contracts | PASS |
| B2G-7.3 network-disabled synthetic adapter tests | PASS |
| web-regression | PASS |
| read-only-anonymous-Data-API | PASS |
| mail-lifecycle | PASS |

PostgreSQL job log confirms the exact B2G-9.3 candidate SQL ran against a disposable PostgreSQL 17.12 cluster and passed the synthetic ACL, UTC reservation, throttle rollover and concurrent-cap contracts. The log explicitly limits this evidence to synthetic fixtures; it is not an authoritative production schema baseline, production rollout approval or deployment.

**O7 disposition:** adopted O7 exact-current-candidate automated CI evidence is PASS on the exact tested head/run above. The final M5 QA closeout remains OPEN for manual/device/deployed/privacy checks that are still NOT RUN / UNVERIFIED. This does not waive any owner criterion.

**Other M5 acceptance truth remains:** O1 PARTIAL / OPEN; O2 PARTIAL / OPEN; O3 classifier implementation/contracts present but representative adjudicated ground truth and per-class accuracy evidence OPEN; O4 PASS only for frozen P4 state enumeration and 62/62 structural join; O5 PARTIAL / BLOCKED on approved immutable persistence and production schema/recovery evidence; O6 OPEN / NOT IMPLEMENTED pending exact host-scope and historical-record contract.

WP-M5.7 / O6 scope remains proposal-only. Frozen P4 has 16 NEEDS-BROWSER candidates, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 62 LIST-PARSEABLE; do not collapse the distinct categories or treat the 16 as live-verified browser-only hosts. M5-FA-033 remains historical archive only; M5-FA-049 remains a document compendium, not a recruitment feed. Do not implement browser automation/archive-reader scope until exact scope is decided.

CF-M5-07 G0 remains OPEN; the formal historical 13 family + 2 listing identities/adjudications have not been fabricated. F9.3-007 and F9.3-011 remain OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration blocker. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** M5 acceptance and M6 start remain owner-only decisions.

### Exact CI remediation chronology

- Starting HEAD `055de73c307dc995b3c84be3051187f40c3ed690`, run [49902146466](https://github.com/eduapexia-hub/apexia/actions/runs/49902146466) was 4/6 because Docker Hub rate limiting stopped the two container-dependent test jobs before their tests.
- `09d16d5b9c6330540d0d13ae585848da6afacfed` moved the PG17 contract to a runner-native PostgreSQL install and B2G-7.3 to exact host Node 22.23.5 inside a network namespace with no default route, read-only checkout and temporary `/tmp`. The first trial proved the B2G isolation job; subsequent PG setup iterations exposed and fixed the PGDG prompt, package/cluster creation and existing-cluster port collision.
- `4b99b0d108deb4836885f88d9b038ca63e82b472` is the tested final CI code candidate. It installs PostgreSQL 17, creates/starts `17/main` if absent/down, discovers its actual port (the runner selected 5433), passes `PGPORT` to database creation/readiness and the local `psql` helper, and preserves the explicit `PG_CONTAINER_ID` docker mode for local callers.
- [49905292385](https://github.com/eduapexia-hub/apexia/actions/runs/49905292385) ran on exact source/test/workflow HEAD `4b99b0d108deb4836885f88d9b038ca63e82b472`; all six jobs passed. Intermediate/cancelled runs are historical diagnostics only and are superseded by this exact-head 6/6 result.

### Changes and safety boundary

CI implementation changes are limited to `.github/workflows/b2g93-mail-lifecycle.yml` and `scripts/security/b2g93-postgres-migration-contract.sh`. No M5 reader, parser, source capture, fixture, classifier, canonical assignment or product application source changed in this CI remediation. The follow-up relay publication changes control documents only.

No production database/schema/migration/ACL/RPC/live data, credentials/secrets, deployment, paid resource, external source acquisition, mail/push sends, or PR lifecycle mutation was made. The PR remains open/draft/unmerged and retains its PR #32 base.

### Next bounded work

1. Continue the existing frozen M5 queue without reopening already completed source recovery, WBMSC proposal, holdout search or fixture-family audit absent new evidence.
2. Resolve O1/O2/O3/O5/O6 with source-bound evidence and explicit residuals; do not let the 6/6 CI result substitute for acceptance evidence.
3. Keep WP-M5.7 implementation blocked until exact host scope and historical-record contract are settled.
4. Keep final manual/device/deployed/privacy QA explicitly NOT RUN / UNVERIFIED until actually performed.

## Session537 — exact PR-head CI and R10 continuity reconciliation (17 December 2026)

PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Verified starting PR head: `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63`. Pull-request Actions run [49906038175](https://github.com/eduapexia-hub/apexia/actions/runs/49906038175) completed SUCCESS on that exact event HEAD, with all six integrated jobs successful: web regression/build, disposable PostgreSQL 17 migration/concurrency contract, M5 Python readers/offline contracts, B2G-7.3 network-disabled synthetic adapters, read-only anonymous Data API probe, and mail lifecycle.

Compare `4b99b0d108deb4836885f88d9b038ca63e82b472` → `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63` is **1 commit ahead / 0 behind**, with 13 changed paths, all project-control/manual/session documentation; no application, reader, test, fixture, workflow, or runtime path changed. This confirms O7 automated current-PR-head evidence. It does not establish production database/schema approval, production deployment, API security acceptance, manual/device/deployed/privacy QA, or M5 acceptance. The current session reuses the exact evidence and performs documentation/control-only relay maintenance; no CI dispatch or application re-test is needed.

Current owner-approved M5 criterion dispositions are unchanged:
- O1 PARTIAL / OPEN; CF-M5-11 reader-state coverage incomplete.
- O2 PARTIAL / OPEN; source-bound assertions cover two partial captures only; pagination and broader denominator remain unresolved.
- O3 PARTIAL / OPEN; representative independently adjudicated ground truth and per-class accuracy remain absent.
- O4 PASS only for the frozen 145-row P4 state enumeration and 62/62 structural parseable-host join; not live freshness, reader coverage or resolution of 50 NOT_ASSESSED dispositions.
- O5 PARTIAL / BLOCKED; immutable persistence contract and authoritative production schema/migration/recovery evidence unresolved. F9.3-010 blocks production DDL/ACL/RPC/migration activity.
- O6 OPEN / NOT IMPLEMENTED; WP-M5.7 host scope and historical-record contract remain undecided.
- O7 AUTOMATED CURRENT-HEAD CI PASS (run 49906038175, exact HEAD `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63`); final manual/device/deployed/privacy closeout remains NOT RUN / UNVERIFIED.

CF-M5-07 G0 remains OPEN; historic 13 family + 2 listing identities are not recovered and must not be invented. F9.3-007 and F9.3-011 remain OPEN. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. Frozen P4 counts remain 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER; keep these states distinct. The 16 candidates are not approved browser-only sources. M5-FA-033 remains historical-archive-only; M5-FA-049 remains a non-recruitment document compendium.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** M5 acceptance and M6 start remain owner-only decisions. No production database/schema/migration/ACL/RPC/live-data, credentials/secrets, external source acquisition, deployment, billing/paid resource, email/push send, or PR lifecycle/merge action occurred in this session.

**Next bounded action:** continue only source-bound, already-approved offline M5 evidence work that does not depend on new source acquisition or unresolved owner scope. Keep WP-M5.7, CF-M5-07 row adjudication/canonical mutation and production persistence work blocked until their recorded prerequisites are met. Do not repeat completed Sessions 526/528/530/531/535/536 work absent a specific new trigger.


### Session538 continuation checkpoint — 17 December 2026

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session538 starting HEAD was `8a8ef8747f62fa69d95cd77d308b0d41dc881c1c`.
- Two offline negative controls were added to `test_custom_wbcsc_reader.py` and `test_custom_wbmsc_reader.py`, exact tested candidate `214bdc8653a83ea7bbc5f0e0e0ab72cb54b95d80`. Unrelated markup is asserted UNRECOGNISED (not EMPTY), with no items, no complete pagination and no Stage 1 output.
- Actions [49909507698](https://github.com/eduapexia-hub/apexia/actions/runs/49909507698) passed 6/6 on that exact test candidate. Compare from Session538 start is 1 ahead / 0 behind, exactly two test-only paths. Later docs-only descendants may inherit this evidence only after an exact compare confirms no app, reader, test, fixture, workflow or runtime input changed.
- O1 remains PARTIAL / OPEN: no real source-backed EMPTY case added or full reader-family denominator closed. O2/O3 partial; O4 frozen P4 enumeration only; O5 partial/blocked; O6 open/not implemented; O7 automated pass only, manual/device/deployed/privacy NOT RUN / UNVERIFIED.
- CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 production hard blocker; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Next: continue only bounded, source-bound, already-approved offline M5 work from R10. Do not use synthetic tests to fill real-source denominators. Keep WP-M5.7, CF-M5-07 adjudication/canonical mutation, and production persistence gated by prerequisites.


### Session539 continuation checkpoint — 17 December 2026

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session539 started from PR HEAD `806900f9d028f9b26bfa0ad5bc1c7595d29511a9`; test-only commit / exact test HEAD `dc56035406227201e4eef6f051dcff9f25e2267e`.
- Added one source-bound offline regression to `test_wp_html.py` over four pinned WordPress HTML profiles: SCERTWB 8 rows, WBTIDCL 4, Warehousing Corporation 26, Calcutta Tramways 1 (39 items total). It checks URL/listing/origin and title/description/date-field consistency with retained parser source fields. This is not an independent second parser or external ground-truth corpus.
- M5 Python reader/offline job in Actions [49911766397](https://github.com/eduapexia-hub/apexia/actions/runs/49911766397) passed **307 tests, 0 failures/errors** on exact `dc56035406227201e4eef6f051dcff9f25e2267e`; the new test is explicitly PASS. Integrated run completed SUCCESS, 6/6 (anonymous Data API, mail lifecycle, disposable PostgreSQL17, B2G-7.3, web regression/build and M5 Python).
- O2 remains PARTIAL / OPEN: four WordPress profiles/39 captured ITEMS are an incremental consistency check only; other reader families, the 62-row reconstructed population, 50 NOT_ASSESSED source dispositions, broader description/date cases and independent ground truth remain unresolved. O1 PARTIAL; O3 PARTIAL; O4 frozen P4 enumeration only; O5 PARTIAL/BLOCKED; O6 OPEN/NOT IMPLEMENTED. O7 automated exact-candidate CI PASS; manual/device/deployed/privacy NOT RUN / UNVERIFIED.
- CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- No external source acquisition, production DB/schema/ACL/RPC/migration, secrets, deployment, mail/push, billing, paid resource or PR lifecycle/stack action. Next senior: continue only the existing approved M5 residual queue from Session539 and the control centre.



### Session540 continuation checkpoint — 17 December 2026

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on the unchanged PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session540 began at PR HEAD `ee8d3987150e1b0592510b4bd633ceebcdf0b5e7`.
- Test-only commit / exact candidate: `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7`. Only `app/jobs/_tests/m5/test_wp_html.py` changed (224 additions, no deletions). The independent test-side HTMLParser extracts expected source text from four already-pinned WordPress captures and compares 39 records (SCERTWB 8, WBTIDCL 4, Warehousing Corporation 26, CTC 1). No source acquisition, reader/profile/fixture/canonical/runtime/workflow change.
- Integrated pull_request Actions [49914247503](https://github.com/eduapexia-hub/apexia/actions/runs/49914247503) completed **SUCCESS 6/6** at exact `21db5619f7a01a2af18bfdc5b3b8c596535dd4e7`. M5 Python readers/offline suite PASS **308/308**, including the independent raw-source comparison and prior Session539 consistency test. All integrated jobs passed: web regression/build, PG17 migration contract, M5 Python, anonymous Data API, mail lifecycle and B2G-7.3 isolated adapters.
- O2 improved but remains PARTIAL / OPEN: independent extraction from saved HTML is not adjudicated classifier ground truth, live-source verification or full 62-assignment coverage. O1/O3 PARTIAL; O4 frozen P4 state/structural join only; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED; O7 automated exact-candidate CI PASS only, manual/device/deployed/privacy NOT RUN / UNVERIFIED.
- CF-M5-07 G0 remains OPEN; historic 13 family + 2 listing identities remain unresolved and must not be invented. F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. Preserve the 145-row P4 states: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER.
- No production DB/schema/SQL/ACL/RPC/migration/live-data, canonical identity/family assignment, secret/provider, deployment, email/push, billing/paid resource, external acquisition, workflow dispatch/retry, PR lifecycle or M6 action.
- Next senior: continue only an actionable, already-approved M5 evidence task from the work register and existing approved material. Do not repeat completed source/fixture/holdout audits absent a concrete trigger. Keep CF-M5-07 adjudication/canonical mutation, WP-M5.7 implementation and production persistence behind their exact prerequisites. Stop and report the owner/source prerequisite if no bounded action remains.
- **M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** Owner-only acceptance/start boundary unchanged.

Session report: `docs/project-control/session-reports/SESSION-2026-12-17-540-senior-M5-O2-independent-wordpress-raw-source-parity.md`.


### Session541 continuation checkpoint — 17 December 2026

- Work ID: `M5-R7-O2-CUSTOM-ASP-JSP-INDEPENDENT-RAW-SOURCE-PARITY-541`. PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`, based on PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`. Session541 starting HEAD `e5b13f1dd7b84ad11ddfafe6482112e7f0087dad`; exact test candidate/head `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`.
- Added independent test-side HTMLParser extraction to exactly two test files: WBCSC's pinned ASP.NET ListView capture (15 items) and WBMSC's pinned recruitment-table capture (68 rows). Both compare raw serial/title/date/link fields and normalized attachment URLs to production reader output. Existing capture SHA checks, partial-pagination guards and zero-Stage1 behavior remain.
- Actions [50016061962](https://github.com/eduapexia-hub/apexia/actions/runs/50016061962) completed SUCCESS 6/6 on exact pull_request head `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8`. M5 Python readers/offline contracts PASS 310/310; both new tests explicitly PASS. Anonymous Data API, mail lifecycle, disposable PG17, web regression/build and B2G-7.3 network-disabled adapters all PASS.
- The code/test commit changes exactly `test_custom_wbcsc_reader.py` and `test_custom_wbmsc_reader.py`; no reader, source capture, fixture, canonical assignment, workflow, runtime, production, credential or PR lifecycle change. This is source-bound automated test evidence only.
- O2 improves by 83 custom captured item observations (15 + 68), in addition to Session540's 39 WordPress observations; O2 remains PARTIAL / OPEN because the 62-host assignment denominator, 50 NOT_ASSESSED dispositions, live-source currentness and adjudicated classifier ground truth remain open. WBCSC and WBMSC remain PARTIAL with pagination unproven and zero Stage 1.
- O1 / CF-M5-11 PARTIAL / OPEN; O3 / CF-M5-12 PARTIAL / OPEN; O4 frozen P4 state/structural-join pass only; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED; O7 automated exact-candidate PASS only, manual/device/deployed/privacy NOT RUN / UNVERIFIED. CF-M5-07 G0 remains OPEN with the 13 family + two listing adjudications unresolved. F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration HARD BLOCKER; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- **Next:** continue only an actionable M5 residual that uses pinned/approved material without repeating Sessions530/531/539/540. Source acquisition, independent classifier adjudication, WP-M5.7 scope, production persistence and CF-M5-07 row adjudication remain gated by their exact prerequisites. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-541-senior-M5-R7-O2-custom-asp-jsp-independent-raw-source-parity.md`.


## 18. Latest continuation checkpoint — Senior Session542 (17 December 2026)

- Read `docs/project-control/session-reports/SESSION-2026-12-17-542-senior-M5-O7-final-tip-CI-and-pr-stack-reconciliation.md`, current state and master execution plan before new work. Session542 starting PR #35 HEAD was `f56ca82112c4f7c7d02ee3d0baea86b9d7d8d2a5`; PR #35 remains OPEN / DRAFT / UNMERGED on its existing branch and exact PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- The previously pending final-tip run [50017133002](https://github.com/eduapexia-hub/apexia/actions/runs/50017133002) is COMPLETED / SUCCESS, **6/6**, on exact pull_request event head `f56ca821...`. M5 Python readers/offline contracts: 310/310; both Session541 WBCSC/WBMSC independent raw-HTML tests explicitly `ok`. The remaining five integrated jobs passed. Session541's code/test candidate `046e7d1a4e2bc917a5a0497f6fd41ab08febcbe8` also has Actions 50016061962 SUCCESS 6/6. Compare to final tip: 3 commits ahead / 0 behind / 11 paths, all manual/project-control/session docs. Reuse this exact evidence; do not rerun tests on docs-only descendants unless executable inputs or a required gate change.
- O7 is AUTOMATED EXACT-CURRENT-PR-HEAD CI PASS. Manual/device/deployed/privacy checks remain NOT RUN / UNVERIFIED. O1/O2/O3 PARTIAL / OPEN; O4 PASS only for frozen P4 enumeration/62-of-62 structural join; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED. CF-M5-07 G0, F9.3-007/011, F9.3-010, B2G-8.3 and B2-F G-11 retain their open/blocked/deferred statuses. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- PR #32/#35/#36/#37 remain OPEN / DRAFT / UNMERGED. PR #36 remains untouched but GitHub reports `mergeable=false`; it points to the PR #35 branch with stale recorded base SHA `f5a6f6798116539b9b554a17dbf44d255c71cc95`. At Session542 bootstrap its stored base compared 102 commits behind / 0 ahead of PR #35 and included application, test and workflow paths as well as docs. The numerical distance changes whenever PR #35 receives another relay commit; re-fetch exact refs and compare before any stack operation. Do not rebase, retarget, merge or rewrite PR #36 without an explicit owner decision.
- No further code/source task is presently unblocked by the recorded pinned evidence. Resume implementation only after the exact prerequisite: an approved finite source scope/capture; an independently adjudicated classifier holdout; owner-approved WP-M5.7 scope; formal CF-M5-07 issue scope/row evidence; or authoritative read-only production schema/migration evidence plus an approved persistence contract. Do not repeat Sessions538–541 or earlier completed source/holdout/recovery audits absent a new trigger.
- No application, reader, test, fixture, workflow, canonical data, production DB/schema/ACL/RPC/migration, credential/secret, deployment, provider, billing or PR lifecycle changes were made in Session542. M5 acceptance and M6 start remain owner-only decisions.


### Session543 continuation checkpoint — 17 December 2026

- Canonical repository manual advanced to v3.25. Session543 reconciles the earlier PR #20-only B2G-8.3 handoff against Sessions352–354, owner acceptance D-B2G-027, and the later PR #29 full implementation under D-B2G-033.
- PR #20's owner-accepted boundary is safety-interlock/containment CLOSED WITH QUALIFICATIONS only. Offline-cache delivery remained NOT COMPLETE; this is not an overall B2G-8.3 seal.
- PR #29 remains OPEN / DRAFT / UNMERGED at exact head `dce3809140a7c990ffa41402282fbc29d9b529a1`; exact-head Actions 48986698214 SUCCESS. Session484 code candidate `e098ad2dd7d70ff6e03edf07d646ec84ea7b4a7a` and runs 48986265778/48986272018 evidence the atomic release-state pointer, body/marker read-back and bounded owned-cache LRU/eviction. Production signing key/cache activation, supported-device/browser quota/lifecycle validation, storage measurements, and release-wide all-resource transaction remain unresolved. B2G-8.3 OPEN / NOT SEALED; 8.4–8.6 qualified seals preserved.
- PR #35 current starting head `b34223bffd1298fd0b24f8f20595aa869e60ff86` remains OPEN / DRAFT / UNMERGED on PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. Exact pull_request Actions 50019414277 SUCCESS 6/6; M5 Python 310/310. Compare from Session542 tested head is 2 commits ahead / 0 behind with documentation/control-only paths; automated O7 evidence remains current.
- Corrected the stale duplicate `B2G8-PWA-274` work-register row to point at PR #29 Session484 and exact-head evidence. The R10 matrix, Session485 evidence ledger and M5 execution-plan K row already contained the latest B2G-8.3 evidence and were reused.
- M5 O1/O2/O3 PARTIAL / OPEN; O4 frozen P4-state / 62-host structural-only PASS; O5 PARTIAL / BLOCKED; O6 OPEN / NOT IMPLEMENTED; O7 automated exact-current-head CI PASS only. CF-M5-07 G0 and F9.3-007/011 OPEN; F9.3-010 HARD BLOCKER. **B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**
- No unblocked source/code task currently exists without the exact missing source, independent adjudication, owner-scope or production-baseline prerequisites. No production, database, credential, deployment, billing, source-acquisition, PR lifecycle or merge action was taken.

Full report: `docs/project-control/session-reports/SESSION-2026-12-17-543-senior-M5-takeover-and-B2G83-current-head-reconciliation.md`.


## 20. Latest continuation checkpoint — Senior Session544 (17 December 2026)

- Work ID: M5-R7-WBMSC-STRICT-READER-HARDENING-544. Read Session544 report, CURRENT_STATE and WORK_REGISTER before continuing. PR #35 exact tested code head is 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6 on senior/m5-r10-current-head-reconciliation-2026-12-15; PR #35 remains OPEN/DRAFT/UNMERGED on PR #32 exact base 0dcd939d3db6d1c286cfcd75b111690963c330db.
- Session544 reviewed the separate PR #36 WBMSC reader candidate and consolidated its stricter exact pinned route/table/header/row/link/same-origin-PDF checks into PR #35 while retaining Session541's independent raw-HTML parity test. No change to PR #36; it remains OPEN/DRAFT/UNMERGED with stale recorded base f5a6f6798116539b9b554a17f44d255c71cc95 and mergeable=false. Do not rebase/retarget/close without a specific stack decision.
- Reader blob: a60776cdc99d9a976caa2e731519348c81d231fe; tests blob: d12d62ec9c5828000973aa6159c60c355f4c0541. Only app/jobs/_watch/custom_wbmsc_reader.py and app/jobs/_tests/m5/test_custom_wbmsc_reader.py changed in the two-commit code correction.
- Exact Actions run 50044910308 on 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6 completed SUCCESS 6/6. M5 Python offline suite: 313 tests / 0 failures / 0 errors. Includes shared family_reader.build_cards gate, exact source route/table/header, same-origin PDF, 68-row profile count, raw HTML parity, duplicate-row preservation, strict date, non-terminal pagination and zero Stage 1.
- No reader registration/promotion, source acquisition, PDF fetch, canonical assignment/family/host/role update, database/production action, secret, provider, deployment, billing, merge or PR lifecycle action. M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING / NOT_ASSESSED / not admitted; page PARTIAL, pagination unproven, Stage 1 zero.
- Keep O1/O2/R7 partial/open, O3 partial/open, O4 frozen P4 structural-only PASS, O5 partial/blocked, O6 WP-M5.7 open/not implemented, O7 automatic CI pass only with manual/device/deployed/privacy QA unrun. CF-M5-07 G0 remains open. Formal 13 family + 2 listing IDs remain unrecovered; do not invent/swap IDs or repeat Sessions523–526 archive recovery.
- PR #32 / #35 / #36 / #37 remain open/draft/unmerged; re-fetch refs before future stack operation. PR #35 code validation is bound to 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6; later docs-only relay commits do not rerun CI absent code change.
- B2G-8.3 remains OPEN/NOT SEALED; B2G-8.4/8.5/8.6 qualified seals preserved. B2-F G-11 remains DEFERRED/OPEN/NOT SEALED. F9.3-010 remains production DDL/ACL/RPC/migration hard blocker. M5 NOT ACCEPTED; M6 CLOSED/NOT ELIGIBLE.
- Report: docs/project-control/session-reports/SESSION-2026-12-17-544-senior-M5-R7-WBMSC-strict-captured-reader-hardening.md.

## Latest continuation checkpoint — Senior Session545 (17 December 2026)

- PR #35 remains OPEN / DRAFT / UNMERGED on `senior/m5-r10-current-head-reconciliation-2026-12-15`; re-fetch exact refs before any write. Session545 began at `6b7a8c046c5b1dca969cf44e957acf071ae8012e`, retained PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`, and published control-only checkpoints. Latest observed PR head at manual update is `ef686d73da58bf11c13263d62403361bc5636abf`.
- Session544 exact tested application/test/workflow candidate `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6` / Actions `50044910308` remains COMPLETED / SUCCESS 6/6, with M5 Python 313/313. All commits from that tested candidate to the Session545 tip are documentation/control-only; reuse evidence, no CI rerun required unless executable inputs change.
- Session545 prepared `docs/m5/WP_M5_7_SCOPE_ASSESSMENT_SESSION545.md` from frozen P4 blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`: 62 LIST-PARSEABLE, 16 NEEDS-BROWSER, 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND. The 16 NEEDS-BROWSER hosts are review candidates only (all P4 sample_items=0); the other 67 non-parseable rows remain held outside implementation. No host is asserted browser-only.
- O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED; Session545 is a scope proposal, not a browser capture, implementation, or criterion pass. A precise owner decision on the proposed candidate scope/capture mode is required before acquisition or implementation.
- CF-M5-07 G0 remains OPEN. Session527 delegates evidence-based reconstruction/proposal preparation, not invented IDs, row adjudication or canonical changes; do not repeat Sessions523–526 recovery searches.
- **B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.**

## Latest continuation checkpoint — Senior Session546 (17 December 2026)

- PR #35 was re-fetched at Session546 start SHA `4033468450d023772fba00e5cbba3cbbe2c25b87`; preserve its PR #32 base `0dcd939d3db6d1c286cfcd75b111690963c330db`. Re-fetch exact refs before any next write.
- Session544 exact tested code candidate `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6`, Actions `50044910308` SUCCESS 6/6, M5 Python 313/313. Sessions545–546 are documentation/evidence-only descendants; no app/test/workflow input changed. Do not rerun CI without executable input changes.
- Session545 prepared a finite 16-host O6 review-candidate scope from frozen P4. Session546 joined all 16/16 to current authority catalogue by exact host. Catalogue roles/statuses and P4 routes are retained separately; no recruitment-feed, browser-only or family adjudication is inferred. See `docs/m5/WP_M5_7_SCOPE_CATALOGUE_CROSSWALK_SESSION546.md`.
- O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED; no source capture or reader code. Owner disposition of scope/capture mode is still required before acquisition or implementation.
- CF-M5-07 G0 remains OPEN; no formal 13+2 identities invented. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
