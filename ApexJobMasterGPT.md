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

M5 remains NOT ACCEPTED until all mandatory R0–R9 and approved B2G criteria map to evidence on a final candidate; denominators/unknowns/exclusions/qualifications remain visible; exact integrated QA and security/privacy checks are complete; independent review is genuine or a scoped owner waiver is recorded as a waiver; findings are closed or owner-dispositioned; R10 maps legacy A–P, B0–B8, G-01…G-13, B2G-5…9 and all deferrals; and the owner explicitly accepts M5 with the exact SHA and qualifications.

**B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.** Keep every criterion visible in R10. Do not quietly complete it or silently absorb it into another package. Its effect on M5 acceptance must be explicitly owner-dispositioned if still deferred.

## 11. M6 start contract

M6 is separate from B2G-6 (Watchdog Tier 2 strategy). M6 remains CLOSED / NOT ELIGIBLE until M5 is owner-accepted and the owner separately approves M6 scope, safety and cost. The M6.0–M6.9 breakdown in the master plan is planning only, not implementation authority.

Complete or qualify any prerequisite needed to accept the current M5 product (truthful data lifecycle, least privilege, non-production validation/recovery, retention/data-rights disclosure, accessibility and release/rollback boundary) in M5. Do not drag future M6 product development into M5 simply because it is desirable.

## 12. Current continuation checkpoint — 10 December 2026

- PR #30 observed OPEN / DRAFT / UNMERGED at head `d79ce579bff0ead40410d89149adca146bc1c472`, branch `senior/b2g92-truthfulness-audit-2026-12-10`; parent is `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`. Re-fetch before acting.
- Latest tested app/workflow candidate: `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5`; Actions run `48504464082` SUCCESS. Later PR #30 commits to observed head were recorded as docs-only; do not say CI ran on a different SHA.
- B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. Production mail-lifeline remained v4 in last read-only inspection. B2G-8.3 separately OPEN. Qualified seals D-B2G-031/034/035 remain unchanged. B2-F G-11 deferred; M5 not accepted; M6 closed.
- **Session 467 first next action (completed):** consolidate F9.3-001…011 into one disposition matrix against frozen 9.3 scope, then fix confirmed defects and complete specific QA. The Session 468 continuation checkpoint below supersedes this action.

### Session 468 continuation checkpoint — 10 December 2026

- PR #33 is OPEN / DRAFT / UNMERGED on `senior/b2g93-mail-content-safety-2026-12-10`, child of PR #32 at base SHA `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`. Tested source SHA `18d8f4342b259476c8e57f8828ea866f53680e74`; Actions 48561695321 SUCCESS (mail-lifecycle and web-regression). Cloudflare check is PR preview only.
- F9.3-007a: untrusted mail content interpolation/URL defect corrected in PR #33 candidate with HTML escaping, strict HTTPS scheme/credential/control/port validation, Live Board fallback, subject sanitisation and four focused Deno tests. No production deploy.
- F9.3-010: production migration listing and schema_migrations registry absent. Eleven migration archive entries belong to validation project; 28-Nov schema-only snapshot is not historical chain and must not be replayed. Bounded mail/push table snapshot comparison is complete; full 9.3 baseline delta remains.
- Production mail v4/push v3 active; proposed mail attempt column/RPC and push rate-limit table/RPC absent; registry tables RLS/no policies with broad anon/auth grants; eight SECURITY DEFINER jobs views and seven flagged functions; PostgREST jobs-schema exposure remains unknown. No exploit proven.
- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. 9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No production DDL/deployment/provider send/merge/close occurred.
- **First next action:** continue read-only F9.3-010 catalog-versus-28-Nov-snapshot delta for all 9.3-touched tables, constraints, indexes, triggers, functions, views, policies and grants. Stop before DDL until an authoritative production-specific migration plan, backup/restore/rollback proof and specific owner approval exist. Complete remaining manual, deployed, data-rights and independent-review gates before owner acceptance.

### Session 469 continuation checkpoint — 10 December 2026

- Owner explicitly authorised continued senior development. Session 469 performed repository/control-document work and read-only production inspection only; no production mutation is authorised by this general continuation statement.
- At audit start PR #33 remained OPEN / DRAFT / UNMERGED on senior/b2g93-mail-content-safety-2026-12-10, child of PR #32. Audit-start HEAD 057228f0418ba2e6c6bc30525f72b8045cc5d456; tested source SHA 18d8f4342b259476c8e57f8828ea866f53680e74; Actions 48561695321 SUCCESS. Compare shows only documentation-only descendants after the tested source. Re-fetch live PR metadata before any write.
- Expanded F9.3-010 comparison: mail_log, push_subscriptions, push_log, profiles, profile policies/triggers, eight jobs views, seven flagged SECURITY DEFINER functions and PostgreSQL-owner default ACLs compare to the 28-Nov schema-only snapshot. The production migration registry remains absent; eleven archive records are validation-project history, not production history. Candidate mail/push DDL remains absent and unvalidated.
- Supabase security advisor reports eight critical SECURITY DEFINER views and seven functions executable by anon and authenticated. Jobs schema USAGE and view SELECT grants exist; actual Data API exposed-schema/HTTP reachability remains UNVERIFIED because project metadata did not expose that setting and workspace DNS prevented a no-row HTTP probe.
- PostgreSQL-owner default ACLs represented by the snapshot match live catalogue. Separate supabase_admin public default ACLs are not represented by the snapshot; no current public/jobs relation is owned by supabase_admin. Treat as provenance/coverage question, not proven active drift.
- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; 9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No production SQL, DDL, migration, grant, RLS, deployment, provider send, merge or close occurred.
- **First next action:** obtain authoritative jobs Data API exposure or a network-capable no-row probe; then disposition all eight views and seven functions object by object. Reconcile supabase_admin default ACL provenance and validate candidate migrations on clean PostgreSQL 17 before any production-specific approval. Complete manual/deployed/operational/independent gates before asking for 9.3 acceptance.
- Full handover: docs/project-control/session-reports/SESSION-2026-12-10-469-senior-B2G9-3-full-production-catalog-delta.md.

### Session 469 addendum B — application call-sites and PostgREST evidence

- Production `pg_stat_statements` reset: 2026-11-07T07:53:33.599935Z. Counts are cumulative since that reset; `track_functions=none`, so function counters are not independently available.
- PostgREST-generated scalar-RPC statements for `public.mail_sent_today()` and `public.push_sub_count()` exist under both anon and authenticated roles (one per role/function in cumulative stats). These functions have been invoked through PostgREST in the cumulative period; caller identity and HTTP response/status are not retained. `mail_sent_today()` has 1,474 service_role calls, consistent with deployed mail v4.
- `is_owner_admin()` is used by multiple RLS policies; `apexia_current_profile_role()` is used by the authenticated profile-update policy; `handle_new_user()` and `prevent_profile_role_escalation()` are trigger dependencies. Do not blanket-revoke any of these functions.
- Current Jobs search UI uses static `/jobs/search.json`. Jobs view/search statement statistics are mostly attributed to postgres; anon authority-view query was diagnostic SQL, not a PostgREST wrapper. Custom `jobs` schema exposure remains UNVERIFIED.
- Candidate/runtime mismatch remains: production mail v4 still calls `mail_sent_today()`; branch mail candidate calls `reserve_mail_daily_slot`. Production push v3 lacks the branch candidate's rate-limit RPC and endpoint/key-matched unsubscribe. `push_sub_count()` needs explicit least-privilege disposition in candidate plan.
- No grant or production change occurred. See the updated Session 469 report. The security review remains open.

### Session 469 addendum C — current API logs and route classification

- Current rolling 24-hour Supabase edge logs show 48 POST /rest/v1/rpc/mail_sent_today requests, all HTTP 200, with an sb_secret_ key prefix and Supabase Edge Runtime Deno client signature. This aligns with deployed mail-lifeline v4. No 24-hour log entries appeared for push_sub_count, jobs.search or the eight Jobs view paths.
- Historical pg_stat_statements counters since 7-Nov contain one anon and one authenticated PostgREST-shaped call each for mail_sent_today and push_sub_count; exact call times/caller identities are absent, so those may be prior audit/test probes. Do not call them current public-user traffic.
- Custom jobs schema API exposure remains UNVERIFIED; absence of a request in one 24-hour log window is not proof of non-exposure. Maintain the candidate mail client/Public revocation after compatibility validation, keep server access until mail v4 replacement, and explicitly disposition push_sub_count().
- No production grant, function, policy, deployment or schedule changed. B2G-9.3 remains NOT SEALED.

### Senior Session 470 — object-level security disposition (2026-12-10)

- Starting branch `senior/b2g93-mail-content-safety-2026-12-10`, PR #33 OPEN/DRAFT/UNMERGED at `17aedb428cabb6f10208e06417ddd57a8d1537df`; PR #32 parent OPEN/DRAFT/UNMERGED at `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`.
- Production `grpljrehqhauydoxvgwx` ACTIVE_HEALTHY / PostgreSQL 17.11; migration list empty and schema_migrations absent; deployed mail v4 / push v3. No production write/deploy/merge.
- Preserve `is_owner_admin()` (RLS), `apexia_current_profile_role()` (profile UPDATE policy), `handle_new_user()` (Auth trigger), `prevent_profile_role_escalation()` (profile trigger). Keep mail_sent_today server access while mail v4 depends on it. push_sub_count has no current app/Edge/cron/catalog dependency found; external/offline use remains to be excluded before client/Public revoke.
- All eight `jobs` views have `security_invoker=false` and anon/auth SELECT; `jobs.search` is SECURITY DEFINER/client-executable; `jobs` schema has client USAGE. Some projections include authority contact/notes and watcher/parser fields. Actual Dashboard API Exposed schemas value remains UNVERIFIED; no-row HTTP probe failed DNS before request.
- `supabase_admin` defaults are explicitly excluded by the 28-Nov snapshot header; no public/jobs relation owned by that role. Not active object drift.
- No local PostgreSQL/CLI/container and validation project inactive; clean PG17/concurrency validation not run. No paid activation. Candidate SQL remains unvalidated.
- B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Full report: `docs/project-control/session-reports/SESSION-2026-12-10-470-senior-B2G9-3-object-level-security-disposition-and-migration-path.md`. Next action: obtain Data API Exposed schemas evidence or a trusted no-row HTTP probe, then disposition views/search.

## 13. End-of-session rule

End with fetched-back records, exact ending SHA, acceptance truth, approvals still required and one next action. If the environment blocks a task, state the specific blocker. Never invent success or promise background work.
