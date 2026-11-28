## Session 69 — B2-F schema reconstruction and isolated security candidate (2026-11-28)

**Disposition: B2-F IN_PROGRESS / BLOCKED / NOT ACCEPTED. B2-G/H NOT STARTED. Production unchanged.**

- Session start HEAD: `5f4576f4625d5a54cf91f237bd01cb02282c3cf9`; implementation/evidence HEAD before archive synchronization: `629c4c2a888f09b8b3247c15c803650116339ce3`. PR #10 remains OPEN / DRAFT / UNMERGED on the active senior branch, based on `jobs/m5-primary-recovery`.
- Read-only production catalog reconstruction captured 46 tables, 466 columns, 161 constraints, 87 indexes, 8 views, 9 functions, 4 triggers, 45 RLS policies and 7 sequences. Independent production/validation structural fingerprints matched exactly before staging hardening.
- The existing Free validation project received the schema-only baseline and a separately documented security-remediation candidate. Synthetic SQL role tests passed for anon, student, owner and service_role; test fixtures were removed. No production DDL, ACL, RLS, view/function, Auth or data changes were made.
- Staging fixes include anon DML removal; curated security-invoker jobs v2 views and column grants; invoker/guarded mail and push counters; published test-question read policy; apex-v1-only public settings; trigger-only function revokes; and postgres-owned public default-privilege tightening.
- Remaining gates: supabase_admin default ACLs cannot be altered by the connector role; no full production data backup/restore proof; Stage1/Stage2 persistence contract is not owner-approved and remains in-memory; no real PostgREST/browser JWT test; Auth leaked-password setting not changed; production migration ledger remains empty and historical provenance unresolved; exact production SQL approval still required.
- Schema snapshot and transaction rollback test are evidence, not a full data backup/restore drill. B2-G/H must not start until B2-F is formally accepted.

Detailed validation: `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_STAGING_VALIDATION_RESULTS_2026-11-28.md`.
Session report: `docs/project-control/session-reports/SESSION-2026-11-28-69-senior-B2-F-schema-and-staging-security-validation.md`.

---

## Session 68 — zero-cost isolated Supabase project provisioned (2026-11-28)

Owner approved a second project only on a verified $0 basis. Supabase cost quote for this organisation returned $0/month; organisation `apexia` remains Free. Created `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`) in ap-northeast-2; get_project confirms ACTIVE_HEALTHY on PostgreSQL 17.12.0.002. Projects list now shows exactly two active Free projects. Clean catalog confirmed zero public/jobs tables, views or functions and no supabase_migrations schema. No production data, schema, secrets, or users copied; no production changes. No paid add-ons/compute/plan change. Future cost boundary: remains $0 while org stays Free and no paid add-ons are enabled; upgrading the org would apply paid plan to all projects, so no upgrade/add-on without explicit owner approval. Supabase vendor terms/pricing may change; recheck before use, and pause/stop if $0 cannot be reconfirmed. B2-F remains BLOCKED / NOT ACCEPTED; B2-G/H unopened. Session report: `docs/project-control/session-reports/SESSION-2026-11-28-68-senior-zero-cost-b2f-isolated-supabase-project.md`.

## Session 67 — B2-F live Supabase security/runtime revalidation (2026-11-28)

B2-F only; B2-G/H NOT STARTED. PR #10 remains OPEN / DRAFT / UNMERGED at `7c2c8b9199f9eaa196cfb861854c1b41983f1dcf` on `senior/m5-b2-identity-reconciliation-2026-11-27`, base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`. The branch is 83 commits ahead of the last static/preview-tested code SHA `fb04230d3986c6f89a65a491eed3de3030f2bca6`, with 18 changed files all under `docs/project-control/`; application/workflow/SQL code did not change. Exact-head Actions runs 46172407489 (B2 historical scan) and 46172407656 (B2-D evidence integrity) passed; no B2-F static workflow ran on this docs-only head. Existing B2-F static/preview run 46163502678 remains PASS on the unchanged code SHA with 13/13 HTTP 200, not browser/auth proof.

Live Supabase recheck: 27 public + 19 jobs base tables; all 46 RLS-enabled, 0 FORCE RLS; migration inventory empty. Anon transaction probe (rolled back) confirmed 7 job_notices, 215 job_sources, 268 authority_public and 218 watch_public rows visible, and anon can call mail_sent_today() and push_sub_count(). Eight jobs views grant anon/auth SELECT and execute with owner privileges; direct job_sources SELECT exposes all columns under USING true; job_notices SELECT exposes all columns of published rows. Seven SECURITY DEFINER functions are executable by anon/authenticated. Public default ACLs for postgres and supabase_admin remain broad for future tables/sequences/functions; jobs defaults are service_role-only. Security advisor recheck: 8 SECURITY DEFINER view ERRORs; 7 anon + 7 authenticated SECURITY DEFINER function warnings; 20 RLS/no-policy INFOs; 2 mutable search_path warnings; pg_net in public; leaked-password protection disabled; health advisor returned no lints.

No persistent SQL/DDL/DML, permission, policy, view/function, Auth, extension, migration, backup/restore or deployment change was made. The object-level matrix and commented-only candidate SQL remain review artifacts. Migration provenance, zero-cost disposable validation and backup/restore/rollback, approved Stage 1/2 persistence contract and proof, and browser/JWT tests remain open. **B2-F IN_PROGRESS / BLOCKED / NOT ACCEPTED; B2-G/H NOT STARTED; B2/M5 NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY; M6 CLOSED.**

Session report: `docs/project-control/session-reports/SESSION-2026-11-28-67-senior-B2-F-security-runtime-revalidation.md`.

## Session 66 — B2-F live security/runtime revalidation (2026-11-28)

B2-F only; B2-G/H NOT STARTED. Re-read the master instructions and Session 65 handoff. PR #10 remains OPEN / DRAFT / UNMERGED at `eff1e4e61316559946038c0731d77a06059e7f26`; PR #1 audit dossier remains open/unmerged. The current PR head is 75 commits / 18 project-control-only files beyond the last static/preview-tested code SHA `fb04230d3986c6f89a65a491eed3de3030f2bca6`; exact-head Actions only include B2 historical scan and B2-D evidence checks, both SUCCESS, with no B2-F static workflow/status check.

Live Supabase read-only revalidation: project ACTIVE_HEALTHY, PostgreSQL 17.11, Free plan, zero development branches, empty migration ledger. Repository contains two tracked Supabase migrations and multiple step SQL files but no jobs schema DDL; live jobs schema has 19 tables and `jobs.job_notices` has 7 rows. No deployed provenance baseline was invented. All 46 public/jobs base tables have RLS; 0 FORCE RLS and 0/466 explicit column ACLs. Public default ACLs for postgres and supabase_admin grant broad future table/sequence/function privileges to anon/authenticated/service_role; jobs defaults remain service_role-only. All eight jobs public views are owner-executed and anon/auth SELECT-accessible; seven SECURITY DEFINER functions are executable by anon/authenticated. The anon read-only probe confirmed 7 job_notices rows, 215 job_sources rows, 268 authority_public rows and 218 watch_public rows visible. mail_sent_today() and push_sub_count() are callable by anon; internal operational tables themselves returned zero rows due RLS.

Supabase security advisors: 8 SECURITY DEFINER view ERRORs; 7 anon + 7 authenticated SECURITY DEFINER function warnings; 20 RLS/no-policy INFOs; 2 mutable search_path warnings; pg_net in public; leaked-password protection disabled. Performance findings separately include 24 unindexed FKs, 7 RLS initplan warnings, 9 unused indexes and 71 multiple-permissive-policy warnings. Likely student test_questions SELECT gap and site_settings key-scope issue remain candidates, not changed.

Free plan has no automatic daily backups and no branching. Manual CLI logical export is documented, but the current execution environment has no pg_dump/psql/Postgres/Docker and no direct DB password/connection string. No free disposable database or backup/restore/rollback drill is established. No SQL/DDL/ACL/RLS/view/function/Auth/extension/data/backup/restore/deployment change was made. B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED; B2-G/H not started; B2/M5 not accepted; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY; M6 CLOSED.

Session report: `docs/project-control/session-reports/SESSION-2026-11-28-66-senior-B2-F-read-only-security-runtime-revalidation.md`.

## Session 65 — application caller map and student live-test policy gap

Checked the active branch's application components, library data clients and Supabase Edge Functions. In-repo callers are mapped in the B2-F matrix: public site settings/content reads; owner-only publishing and syllabus/test editors; own-profile onboarding; student live-test reads; admin student register and counters; mail/push/feed Edge Functions using service_role. No in-repo consumer was found for the eight jobs public views or `jobs.search(text)`; external consumers remain unknown. The public settings client reads only `key='apex-v1'`, so a key-scoped public-read policy is the safe target. **New likely student workflow gap:** `lib/livepool.ts` reads `public.test_questions` for published tests, but live RLS has only the owner policy; add a separate SELECT policy only for links whose parent test is published after anon/auth tests. `mail_sent_today()` must allow service_role plus owner only; `push_sub_count()` owner only; both need internal guards. No runtime browser/auth test or production change was performed. Candidate SQL remains commented-only.

## Latest verified update — Senior Session 65 (2026-11-28): B2-F object-level least-privilege matrix

B2-F only; B2-G/H NOT STARTED. On the active PR #10 branch, read-only Supabase ACL review now identifies the exact public/jobs client surfaces and default ACLs. New evidence: `B2F_LEAST_PRIVILEGE_MATRIX_AND_DISPOSITION_2026-11-28.md` and commented-only `B2F_CANDIDATE_ACL_REMEDIATION_NOT_APPROVED_2026-11-28.sql`; Session65 report archived. Confirmed direct anon/auth SELECT on `jobs.job_notices` (published rows but table-wide columns) and `jobs.job_sources` (USING true, including parser/diagnostic/watch metadata), in addition to eight owner-executed views. Public default ACLs for both postgres and supabase_admin grant broad future table/sequence/function access to anon/authenticated; no ACL changed. Follow-up catalog query confirms 0/46 tables FORCE RLS and 0/466 columns have explicit column ACLs. Matrix and candidate SQL are review artifacts only. B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED: live schema/migration provenance, application caller inventory, free disposable validation, backup/restore/rollback, browser/auth checks and Stage1/2 persistence proof remain open. Zero-budget rule observed; no production SQL changes. Starting head 6fc3bdfbc914b680b06d4f72680a17b703f88b88; Session65 evidence commits: b98ccb82, 93c1dc09, 44da833c. B2-G/H NOT STARTED; B2/M5 NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY / NOT STARTED; M6 CLOSED.

## Latest verified supplement — Session 64 default-privilege review

Read-only `pg_default_acl` and relation/sequence ACL inspection found broad default privileges in `public`: for objects created by both postgres and supabase_admin, new tables default to all privileges for anon/authenticated/service_role, new sequences default to SELECT/USAGE/UPDATE for those roles, and new functions default to EXECUTE for those roles. Existing anon/authenticated table grants include all seven table privileges on 25/27 public tables (SELECT on 26/27), with RLS providing row restrictions. Jobs defaults are narrower (service_role only), while authenticated can access two jobs sequences. This is a high-priority systemic least-privilege issue, not proof of an RLS bypass. No ACL/default privilege was changed. Candidate remediation must narrow both public default-privilege owner contexts and restore only explicit required grants after dependency testing.

## Latest verified update — 2026-11-28 (Senior Session 64: deployed Supabase schema/security dependency reconstruction)

B2-F remains the only active sub-milestone; B2-G/H NOT STARTED. Session64 used only existing Supabase project metadata and read-only catalog SQL. Reconstructed 46 base tables (27 public, 19 jobs), 87 indexes, 45 policies, eight jobs views, seven SECURITY DEFINER functions plus two flagged mutable-path functions, and four relevant triggers (including auth.users). All 46 tables report RLS enabled; 20 have no policies (16 jobs + four public operational tables). Only jobs.job_notices, jobs.job_sources and jobs.jobs_live_version have explicit client SELECT policies; eight views provide the rest of the jobs client read surface.

The repo/live mismatch is explicit: supabase/schema.sql defines 18 public tables, while live public has 27; nine deployed public tables are absent from the file, and live profiles/syllabus_map have expanded columns. The 19-table jobs schema is absent from inspected schema/migration SQL. Supabase migration inventory remains empty. No historical ledger entries fabricated.

Full catalog-derived snapshot: `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_SUPABASE_SCHEMA_SECURITY_SNAPSHOT_2026-11-28.md`. Detailed audit appended to B2F_SUPABASE_DEPLOYED_CATALOG_AUDIT.md. No Supabase writes, DDL, grants/revokes, policies, Auth/extension changes, data, migration, backup/restore, or deployment. Zero-budget rule observed; no paid branch or external DB.

**Disposition: B2-F IN_PROGRESS / BLOCKED / NOT ACCEPTED.** Security remediation is not applied; provenance, Stage1/2 persistence, backup/restore/rollback, and browser/auth runtime remain open. B2-G/H NOT STARTED; B2/M5 NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY / NOT STARTED; M6 CLOSED.

Session report: `docs/project-control/session-reports/SESSION-2026-11-28-64-senior-B2-F-supabase-schema-security-reconstruction.md`.

---

## Latest verified update — 2026-11-28 (Senior Session 63: owner-mandated zero-budget continuation)

B2-F remains the only active sub-milestone; B2-G/H remain NOT STARTED. Owner clarified the sequence as B2-F then B2-G and imposed a hard zero-monetary-budget rule. The quoted Supabase development-branch charge was explicitly not approved; no branch exists and none was created. No paid upgrades, paid environments, or other billable operations are authorised. Continue only with existing/free resources; if isolation, backup/restore, or runtime proof cannot be achieved at zero cost, record the limitation rather than spend or waive the gate.

Fresh checks: Supabase project ACTIVE_HEALTHY; development branch inventory empty. PR #10 OPEN / DRAFT / UNMERGED on `senior/m5-b2-identity-reconciliation-2026-11-27`, base `jobs/m5-primary-recovery`, observed head `67f2fd4229dba41738cb53445c8fa28e46de4baa`. Read-only catalog check only; no database changes. Existing exact-SHA static/Cloudflare preview pass remains run 46163502678 on `fb04230d3986c6f89a65a491eed3de3030f2bca6` (13/13 preview paths HTTP 200), not browser/auth/persistence/backup proof.

**Disposition: B2-F IN_PROGRESS / BLOCKED / NOT ACCEPTED.** Security object remediation, schema/migration provenance, Stage1/2 persistence, backup/restore/rollback, and browser/auth runtime evidence remain open. B2-G/H NOT STARTED; B2/M5 NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY / NOT STARTED; M6 CLOSED.

Session report: `docs/project-control/session-reports/SESSION-2026-11-28-63-senior-B2-F-zero-budget-continuation.md`.

---

## Latest verified update — 2026-11-28 (Senior Session 62: extended Supabase security/provenance audit)

B2-F remains the only active sub-milestone. Active branch `senior/m5-b2-identity-reconciliation-2026-11-27`; PR #10 OPEN / DRAFT / UNMERGED; Session62 starting/current audit head `68149f8ec8f2ccab7d5ceb7af4a6d57a71c6c461` (subsequent Session62 control commits are documentation-only).

**Independent read-only Supabase recheck:** project `apexia Project` (`grpljrehqhauydoxvgwx`) ACTIVE_HEALTHY, PostgreSQL 17.11.0.018. Migration inventory remains empty. Live `jobs` schema has 19 tables and `jobs.job_notices` has seven rows; no tracked migration/DDL for that schema or table was found in inspected repo SQL. Eight `jobs.*_public` views are SELECT-granted to anon/authenticated and run with view-owner privileges; their projections include watch/source operational metadata. Seven SECURITY DEFINER functions have anon/authenticated EXECUTE; exact function intents and ACLs were compared with the two tracked migrations, and live grants do not fully match the tracked revoke intent. 20 RLS-enabled tables have no policies (fail-closed absent bypass), two mutable search_path warnings, pg_net in public, leaked-password protection disabled, and 24 unindexed FKs. Health advisor returned no lints.

**No production remediation applied:** mass conversion of views to SECURITY INVOKER could break intended public reads because jobs base tables are not client-granted; blanket function revokes could break profile/owner RLS policy dependencies; trigger functions differ from RPC endpoints. Object-by-object security plan and explicit owner approval are required before changing production. No database writes, DDL, grants/revokes, Auth settings, extension changes, backup/restore or deployment.

Session61 exact-SHA static/preview HTTP pass remains valid on code candidate `fb04230d3986c6f89a65a491eed3de3030f2bca6` (run 46163502678, 13/13 Cloudflare paths HTTP 200). It does not establish browser interaction, authenticated/unauthenticated behavior, live Supabase client operation, persistence or backup/restore. Stage1/Stage2 remain in-memory and the live `job_notices` semantics/provenance are not approved.

**Disposition: B2-F IN_PROGRESS / BLOCKED / NOT ACCEPTED.** Required: owner-approved object-specific security remediation; recover jobs-schema DDL/migration provenance and explain empty ledger; approve Stage1/2 contract and disposable non-production persistence proof; staging backup/restore/rollback drill; browser/auth runtime tests. B2-G/H NOT STARTED; B2/M5 NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY / NOT STARTED; M6 CLOSED.

Session report: `docs/project-control/session-reports/SESSION-2026-11-28-62-senior-B2-F-extended-supabase-security-audit.md`.

---

## Latest verified update — 2026-11-28 (Senior Session 61: B2-F static + Cloudflare HTTP PASS; Supabase audit reveals unresolved gates)

Active B2 sub-milestone: **B2-F only**. Branch `senior/m5-b2-identity-reconciliation-2026-11-27`; verified candidate HEAD `fb04230d3986c6f89a65a491eed3de3030f2bca6` at the end of Session 61 code validation; PR #10 OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.

**Static/preview HTTP validation PASS:** Actions run [46163502678](https://github.com/eduapexia-hub/apexia/actions/runs/46163502678) succeeded on exact SHA `fb04230d3986c6f89a65a491eed3de3030f2bca6`. Build, required route/bank integrity, bundle budget, local HTTP smoke and Cloudflare branch-preview HTTP smoke passed; all 13 preview routes/assets returned HTTP 200 after correcting the smoke test to follow redirects. Artifact [15269884077](https://github.com/eduapexia-hub/apexia/actions/runs/46163502678/artifacts/15269884077). Cloudflare bot reports branch preview deployed successfully at https://senior-m5-b2-identity-reconc.apexiawb.pages.dev. This is preview-only; no production deployment.

**Supabase connected and queried read-only:** project `apexia Project` (`grpljrehqhauydoxvgwx`) ACTIVE_HEALTHY, PostgreSQL 17.11.0.018. 27 public base tables plus 19 tables in `jobs`; deployed `jobs.job_notices` exists (7 rows), `jobs.authority` 268 rows, `jobs.exam` 35 rows. Supabase migration inventory returned `[]`, so deployed schema provenance remains unreconciled with repository SQL. Security advisor: 8 SECURITY DEFINER views at ERROR; seven SECURITY DEFINER functions executable by anon/authenticated (WARN); 20 RLS-enabled tables without policies (INFO); 2 mutable search_path warnings; pg_net in public; leaked-password protection warning. Performance advisor found 24 unindexed foreign keys; health advisor returned no lints. Detailed report: `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_SUPABASE_DEPLOYED_CATALOG_AUDIT.md`.

**Disposition: B2-F IN_PROGRESS / BLOCKED / NOT ACCEPTED.** Remaining gates: review/remediate Supabase security exposure with explicit authorization; reconcile deployed schema and empty migration ledger; approve and test M5 Stage 1/2 persistence contract in non-production; prove backup/restore/rollback; browser-level and authenticated/unauthenticated runtime checks. No database changes or production actions were made. B2-G/H NOT STARTED; B2/M5 NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY / NOT STARTED; M6 CLOSED.

Session report: `docs/project-control/session-reports/SESSION-2026-11-28-61-senior-B2-F-preview-and-supabase-audit.md`.

---

## Latest verified update — 2026-11-28 (Senior Session 60: B2-F static preflight PASS; Cloudflare preview HTTP smoke pending)

B2-F is the only active sub-milestone. Active branch `senior/m5-b2-identity-reconciliation-2026-11-27`; pre-update HEAD `ad7708f255275e096d01ba4a1c891b19e5eaf8f5`; PR #10 OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.

Static preflight PASS: B2-F run 46160151310 on `a479a21b3554761ac40673607cb992de94542e89`; 1,300/1,300 static pages, route/bank integrity, bundle budget and local HTTP 13/13. Latest artifact 15268949533. Cloudflare Pages reports branch-preview deployment successful for `3a8f32d6c318fd5f517cf677319bcf779897c894`; verified branch preview URL: https://senior-m5-b2-identity-reconc.apexiawb.pages.dev. This is not yet a verified deployment of current HEAD `ad7708f255275e096d01ba4a1c891b19e5eaf8f5`.

A read-only Cloudflare preview HTTP smoke step is now included in the B2-F workflow. Exact-head run 46160565375 on `ad7708f255275e096d01ba4a1c891b19e5eaf8f5` is IN_PROGRESS at static build; preview smoke has not run yet. Direct access from this execution environment cannot resolve the preview host; GitHub Actions is being used for the HTTP check.

Actual deployed Supabase catalog/migration/grants/RLS remain unqueried because the Supabase integration is not connected. M5 Stage 1/2 persistence and backup/rollback evidence remain outstanding. B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED. B2-G/H NOT STARTED; B2/M5 NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY; M6 CLOSED.

---

## Latest verified update — 2026-11-28 (Senior Session 58: B2-D complete with qualifications)

Owner approved Option 2, a bounded replacement recovery-disposition method. B2-D is COMPLETE_WITH_QUALIFICATIONS as an evidence/recovery-disposition deliverable only. Added 15 new case IDs: B2D-RF-001–013 (family) and B2D-RL-001–002 (listing). These are synthetic recovery-disposition IDs, not original historical IDs. Every row preserves original IDs/definitions/source pointers/individual decisions as NOT_RECOVERED and paired values as UNKNOWN. No mapping to the separate 19 family or 44 route discrepancy populations is made.

Exact-head GitHub Actions run [46155905479](https://github.com/eduapexia-hub/apexia/actions/runs/46155905479) SUCCESS on 54d9735572aa2c4e696a13e7274f7d1d48888c07: original B2-D validator PASS; original focused tests 8/8 PASS; replacement disposition validator PASS (15 = 13 + 2); replacement tests 5/5 PASS. Earlier implementation run 46155561898 also SUCCESS; historical deep-scan validation [46155905482](https://github.com/eduapexia-hub/apexia/actions/runs/46155905482) SUCCESS. Existing 54/54 source-review integrity and 214 historical parser-register checks remain intact.

The original 13+2 substantive dispute content/decisions remain unrecovered. R-001/R-002 stay OPEN/BLOCKED as historical-source limitations; R-003 remains NOT_ADJUDICATED; R-005 remains SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS. No substantive historical decision, canonical identity, assignment, family, route, reader or URL change is claimed.

B2-D is ready to hand off as COMPLETE_WITH_QUALIFICATIONS. B2-E remains NOT STARTED and was not touched. B2 overall remains IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED. PR #10 remains OPEN / DRAFT / UNMERGED; no merge or deployment was performed.

---

## Latest verified update — 2026-11-28 (Senior Session 57: B2-D evidence-integrity work; original 13+2 blocks final closure)

B2-D has started under the owner-directed senior-only model. The read-only source-review/workbook audit and eight focused tests passed in GitHub Actions run 46153820568 on candidate SHA 9b0c26bd1c3da0836cdaf93c8bad01b3fcc72c1f. The 54 non-corpus source-review population reconciles 54/54; 183 recorded HTTP(S) evidence references span 72 hosts; all 54 rows retain an explicit 2026-11-28 check marker, primary evidence, next action, confidence and no canonical/assignment change. Key joins are 53 exact plus one explicit Kalyani mapping. Two display/taxonomy variations remain preserved, not rewritten. The 183 URLs are prior Session31–37 references; B2-D did not perform 183 new live fetches.

A separate historical 214-authority parser register is now recovered and hash-verified: 214 JSON rows, 214 derived CSV rows, 214 unique slugs/hosts, JSON/CSV key fields exact, SHA-256 14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27, and exact slug/host match to the 214 current origin=corpus rows. B2-B shows 214/214 historical host/name/source-URL matches; all 214 current legal-identity statuses remain UNVERIFIED. This supersedes older “214 register missing” notes only for the coarse historical parser register, not for detailed family mapping or original disputes.

Four standalone B0 workbooks (38 worksheets) were scanned; 110 keyword candidate rows are discovery leads, not recovered dispute rows. family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json remain absent from the preserved B0 recovery package. The original 13 family + 2 listing dispute IDs, definitions, compared values and decisions remain unrecovered. The 443,860,271-byte full workspace archive was not copied into the evidence package because it also contained unrelated/private files; request only the relevant source artifacts if available.

**B2-D status: IN_PROGRESS / BLOCKED, NOT ACCEPTED.** The 54-row integrity sub-deliverable is verified with qualifications; final B2-D closure requires the original 13+2 records or explicit owner approval of a bounded replacement methodology. Do not substitute the 19 family or 44 route differences. R-001/R-002 remain BLOCKED; R-003 NOT_ADJUDICATED; R-005 SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS.

At the live check immediately before Session57 control updates, PR #10 was OPEN / DRAFT / UNMERGED; head senior/m5-b2-identity-reconciliation-2026-11-27 at 9b0c26bd1c3da0836cdaf93c8bad01b3fcc72c1f; base jobs/m5-primary-recovery at 271595d05963fc1414fd3edf3afd3d057475b30e; 826 commits ahead / 0 behind. PR #1 audit dossier remained OPEN / UNMERGED and unchanged. Re-fetch PR #10 after the Session57 control commits.

Post-control recheck: PR #10 was OPEN / DRAFT / UNMERGED at head 1ea9d4dbd2b72c8e16c350ef2f59d5a78cade5c7, base unchanged, 838 ahead / 0 behind. The session report commit will advance the branch again; re-fetch live PR metadata on handover.

No local working tree was available through the connected GitHub tools; all changes were made through the repository API. No merge, deployment, production action, canonical/assignment, application, database, security or reader change was made. Deployment state was not re-certified and no deployment is claimed.

B2 overall remains IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED. B2-E must not start until B2-D is accepted; B2-G/H remain separately gated.

---

## Latest verified update — 2026-11-28 (Senior Session 56: B2-C complete with qualifications; B2-D ready)

B2-C was accepted with qualifications as a bounded evidence/reconciliation deliverable. The 44-row register matches immutable Session30 and Session49 populations. Session55 capture run 46148935082 processed 13 eligible baseline-only candidates (M5-FA-023 held), 23 HTTP requests, 10 exact-source route GETs HTTP 200 with complete saved bodies/SHA-256, and 3 fail-closed skips (TLS verification, robots HTTP 204, cross-origin robots redirect). Nine bodies were text-reviewed; M5-FA-051's 1,303,524-byte body is hash-recorded but content-unreviewed. The manifest-aware validator and 10 focused tests passed in exact-head run 46150821694 on candidate SHA `041c5e480d79f8af5bc3a691c9ea4d7f3ecd9d9e`. All 44 rows retain no canonical/assignment change. Residual route, pagination and lifecycle gaps remain explicit.

**Next: B2-D is ready but NOT STARTED.** Its scope is 54 non-corpus source reviews plus the original 13 family and 2 listing disputes. Keep those populations distinct from 19 family differences, 44 route differences and 268 identity rows. Read Session56 report and B2-D source pointers before starting.

At the final live PR check before this control-index commit, PR #10 was OPEN / DRAFT / UNMERGED; head `956bed8b1a0b3c5f12620541dec4ec4b7d4dbb1a`; base `jobs/m5-primary-recovery` at `271595d05963fc1414fd3edf3afd3d057475b30e`; branch 805 ahead / 0 behind. Re-fetch after control-index commit.

B2 overall remains IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; R-001/R-002 remain separately blocked; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED. No merge, deployment or production change.

---

## Latest verified update — 2026-11-28 (Senior Session 56: B2-C completion with qualifications)

- **B2-C accepted with qualifications as a bounded evidence/reconciliation deliverable.** The 44-row register matches immutable Session30 and Session49 populations; 30 prior evidence overlays and 14 baseline-only rows remain separate.
- Session55 capture workflow [46148935082](https://github.com/eduapexia-hub/apexia/actions/runs/46148935082) PASS: 13 eligible baseline-only candidates; 23 HTTP requests; 10 exact-source route GETs HTTP 200 with complete saved bodies/SHA-256; 3 fail-closed skips (DPL TLS verification, Kolkata Collectorate robots 204, Siliguri cross-origin robots redirect). M5-FA-023 remains held and unrequested.
- Nine successful route bodies were text-reviewed. WBMSC M5-FA-051's 1,303,524-byte body is saved and hash-recorded but not text-reviewed; its route scope remains unclassified.
- Updated all 13 eligible rows with exact capture run, robots/route state, route role, body path/hash, explicit pagination/lifecycle state and remaining action. No canonical/assignment changes.
- Exact-head validation [46150821694](https://github.com/eduapexia-hub/apexia/actions/runs/46150821694) PASS on `041c5e480d79f8af5bc3a691c9ea4d7f3ecd9d9e`: 44/44 unique IDs, 13 capture candidates, 10 route GETs, 3 robots-policy skips, 23 requests; validator PASS and all 10 focused tests PASS.
- B2-C residuals are explicit, not waived: three fail-closed candidates, M5-FA-023 identity conflict, M5-FA-051 oversized body review, WBSCL exact recruitment destination, mixed notice item-level lifecycle, WBCSC ASP.NET pagination, and all single-capture pagination/archive-completeness limits.
- **Next: B2-D — source-review and evidence-integrity closure** for the 54 non-corpus reviews and original 13 family + 2 listing disputes. B2-D is NOT STARTED. B2-A/B/C are separate accepted-with-qualifications task deliverables; B2 overall remains IN_PROGRESS / NOT ACCEPTED.
- Unchanged gates: G-02 FAIL; CF-M5-07 OPEN; R-001/R-002 remain separately blocked; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED. No merge, PR retarget, deployment or production change.

## Latest verified update — 2026-11-28 (Senior Session 52: B2-A review and seal)

- **B2-A accepted with qualifications as a task deliverable only.** Senior reviewed junior commit 2e23d9ee3faec06302bda059e46ecfc0c2c2fc34, confirmed exactly five allowlisted files, independently checked the 44-row Session49 overlay and the inventory/matrix structure/path references, corrected the PR integration wording, expanded the inventory to 24 rows and gap matrix to 14 rows, and added the B2-A–H map plus B2-G independence/B2-H seal criteria.
- **Selective integration:** senior commit caf07024d00e3f72e10c041dc73a0247090c8d52 advances the active branch senior/m5-b2-identity-reconciliation-2026-11-27 under PR #10; control synchronization commit 2ba6fa07c9b76e3cccb3f891c4418dee22a3f52 records the task decision and control-centre updates. Current verified branch HEAD is 2ba6fa07c9b76e3cccb3f891c4418dee22a3f52. The junior branch was not merged wholesale. PR #10 remains OPEN / DRAFT / UNMERGED; its base remains jobs/m5-primary-recovery. No production deployment or merge was performed.
- **Next:** owner may provide the prepared B2-B prompt. B2-B must start from the updated senior branch/PR #10 head, not the junior B2-A branch.
- **Unchanged B2/M5 state:** R-001/R-002 BLOCKED; R-003 NOT_ADJUDICATED; R-005 SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS; R-010/R-011 OPEN; R-022 PARTIALLY_VERIFIED; G-02 FAIL; CF-M5-07 OPEN. B2 remains IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.
- **Evidence:** docs/project-control/evidence/B2-A-SESSION49-RECOVERY/SENIOR_REVIEW_AND_B2A_SEAL.md; inventory 24 rows; gap matrix 14 rows; Session 52 report.

## Branch authority update — 2026-11-28 (Senior Session 50)

- One active B2 branch is authoritative: `senior/m5-b2-identity-reconciliation-2026-11-27`, integrated only through PR #10 into `jobs/m5-primary-recovery`.
- `senior/b2-identity-reconciliation-2026-11-27` is the original 2026-11-27 B2 baseline branch, retained as historical evidence/provenance only. Do not continue development there or merge it wholesale.
- PR #10 is a pull request, not a branch. Its verified head is the active branch above; base is `jobs/m5-primary-recovery`; state OPEN / DRAFT / UNMERGED.
- See `BRANCH_AUTHORITY.md` for ancestry, recursive tree comparison, preserved predecessor evidence and mandatory future branch rules.
- No B2 acceptance status changed: B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.

## Latest verified update — 2026-11-28 (Senior Session 48: non-corpus source-review coverage reconciliation)

- **54-row source-review coverage:** independently unioned Sessions 31–37 row-level review CSVs and matched to all 54 canonical non-corpus crosswalk rows. 53 exact canonical-key matches + one Session 35 Kalyani historical-key mapping (`kalyani-university` → `university-of-kalyani`); 54/54 unique canonical rows covered; 0 remaining unreviewed non-corpus rows; all row-level changes remain NONE.
- **Aggregate evidence:** added `B2_NONCORPUS_54_SOURCE_REVIEW_COVERAGE_SESSION48.csv`; updated the 54-row reconciliation dispositions to reference the coverage matrix; preserved all detailed qualifications.
- **Residual register:** R-003 remains NOT_ADJUDICATED for the full 268-authority population, but its stale “10 non-corpus rows remain” next action is removed. R-005 is now SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS for the 54-row subset. R-010 remains OPEN (10 P4-only family rows; M5-FA-055 page evidence supports custom PHP/HTML but its recorded M5 family assignment remains NIC and was not changed); R-011 remains OPEN (44 route differences); R-022 is PARTIALLY_VERIFIED (offline tests pass, live runtime/deployment not accepted).
- **Validation:** [run 46123252863](https://github.com/eduapexia-hub/apexia/actions/runs/46123252863) PASS on candidate SHA `2edc8d7fbdfd2b03a1baaef072b6e646f0c0132b`: 258 M5 tests + 6 Session48 + 3 Session47 + 4 Session46 + 5 Session45 targeted tests PASS; B2 CSV/final integrity and prior bounded checks PASS.
- **Scope boundary:** 54/54 means row-level source-review coverage, not 54 legally resolved identities, 54 standalone hosts or 54 current recruitment feeds. The 214 historical corpus rows are not 214 fresh legal-identity adjudications; the full 268-authority identity population remains open.
- **B2 remains IN_PROGRESS / NOT ACCEPTED:** R-001/R-002 BLOCKED; R-003 NOT_ADJUDICATED; R-005 source-review complete with qualifications; R-010/R-011 OPEN; R-022 PARTIALLY_VERIFIED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED; M6 CLOSED.

## Latest verified update — 2026-11-28 (Senior Session 47: Bankura pagination and robots-204 adjudication)

- **Target:** M5-FA-003 Bankura recruitment listing; P4 page 1 previously declared 42 pages and linked page 2, while the cached page-2 fixture appeared empty.
- **Cached fixtures independently rechecked:** page 1 = 122,940 bytes, SHA-256 `5049d4521caf627477fe1918387260338135b326636657a25f5ee585ff9dfb24`, reader ITEMS / 4 rows, Page 1 of 42 with page-2 link. Page 2 = 116,665 bytes, SHA-256 `05fd98087c3740bfa8fc2ecba9a0fbf64b38866c600d012caa11b60ee2d86f35`, reader EMPTY because site explicitly states no notice matches, no pagination controls. The two states are not equivalent; page 2 does not prove 42-page completeness.
- **Fresh capture:** [run 46121631461](https://github.com/eduapexia-hub/apexia/actions/runs/46121631461) passed six offline tests, then requested only `robots.txt`; HTTP 204 / 0 bytes. Both page routes were skipped fail-closed. No page GET, external CDN, WordPress API, retry, bypass, application submission or canonical/assignment change.
- **Row-level evidence:** `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION47.csv` records cached fixture hashes/states, live robots result, skipped routes and next action. Pagination completeness remains OPEN.
- **Validation:** [run 46121742658](https://github.com/eduapexia-hub/apexia/actions/runs/46121742658) PASS on tested SHA `6c0b3042bb3e6c5438a68255922f71aa900ec54e`: 252 M5 tests + 3 Session47 + 4 Session46 + 5 Session45 targeted tests PASS; B2 CSV/final integrity and all existing bounded checks PASS.
- **B2 status unchanged:** IN_PROGRESS / NOT ACCEPTED; R-001/R-002 BLOCKED; R-003 OPEN / NOT ADJUDICATED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.
- **Next:** continue with an independent identity/family reconciliation slice that does not substitute for the missing original 13+2 dispute records.

## Latest verified update — 2026-11-28 (Senior Session 46: Alipurduar robots-204 route adjudication)

- **Target:** M5-FA-001 Alipurduar recruitment route `https://alipurduar.gov.in/notice_category/recruitment/`; prior P4 sample count=5 conflicts with a later empty cached page.
- **Fresh capture:** [run 46120750543](https://github.com/eduapexia-hub/apexia/actions/runs/46120750543) and [run 46120782701](https://github.com/eduapexia-hub/apexia/actions/runs/46120782701) each requested only same-origin `robots.txt`; both received HTTP 204 / 0-byte body. Existing policy correctly treats 204 as unavailable/unknown and fails closed. Recruitment route was not fetched (one request per run); no API probe, external host, retry, application submission or policy bypass.
- **Row-level evidence:** `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION46.csv` records both runs, 204/204, empty-body SHA-256, SKIPPED_ROBOTS_POLICY and NOT_REQUESTED route status. The route is not classified as empty, retired or unavailable.
- **Validation:** [run 46121138276](https://github.com/eduapexia-hub/apexia/actions/runs/46121138276) PASS on tested SHA `2cdfba4ce15abdedeb850c477d20029ea2d4c311`: 243 M5 tests + 4 Session 46 tests + 5 Session 45 tests PASS; B2 CSV/final integrity and existing route, project-control, reader, family, identity, WBSETCL, WBSSC and WBSIDCL checks PASS.
- **B2 status unchanged:** IN_PROGRESS / NOT ACCEPTED; R-001/R-002 BLOCKED; R-003 OPEN / NOT ADJUDICATED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.
- **Next:** M5-FA-003 Bankura 42-page declaration vs page-2 empty/unrecognised snapshot; keep both observations separate and do not infer pagination completeness.

## Latest verified update — 2026-11-28 (Senior Session 45: WBSIDCL evidence audit and validation repair)

- **B2 branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`; PR #10 remains OPEN / DRAFT / UNMERGED. No competing branch or PR created.
- **Session 44 independently rechecked:** WBSIDCL notice-board pages contain 10 + 10 + 8 = 28 rows; page 3 is terminal. The 13-route capture has 12 HTTP 200 responses and one rejected 404 route. Four PDF byte hashes, source capture runs, URLs and extraction modes match metadata. Two historical recruitment notices and one closed 2026 engagement are distinguished from an RFP corrigendum. No external origin, application submission, canonical edit or assignment change.
- **Session 45 validation:** GitHub Actions [run 46120245668](https://github.com/eduapexia-hub/apexia/actions/runs/46120245668) PASS on exact candidate SHA `ed1fe4880f3a046e883badb1edac5b3741301a1e`. Full M5 offline suite 236 tests PASS; separate Session 45 WBSIDCL evidence suite 5 tests PASS; B2 CSV integrity 20 files / 1,756 rows PASS; final integrity PASS; existing route capture, project-control, four WordPress profiles, family/reader, 54/54 non-corpus identity continuity, WBSETCL capture/reader and WBSSC capture checks PASS. The validation receipt records an evidence/regression PASS only.
- **CI repair:** installed pinned pypdf 5.3.0, Poppler and Tesseract dependencies; added exact Session 44/45 evidence coverage and a race-safe rebase before validation receipt push.
- **Control/archive repair:** Session 43 and 44 reports are now indexed; Session 45 report and current-state/session-log continuity are recorded.
- **B2 disposition unchanged:** IN_PROGRESS / NOT ACCEPTED; R-001/R-002 BLOCKED; R-003 OPEN / NOT ADJUDICATED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED. No blocker or acceptance gate was waived.
- **Non-changes:** no canonical authority data, P4 assignment, source-family assignment, production reader, app, database/schema/migration, security, Cloudflare, deployment or production data changed.

## Senior Session 44 — WBSIDCL route and pagination adjudication (2026-11-28)

- M5-FA-057 notice-board page 1/2/3 captured; 10/10/8 = 28 current-listing items. Page 3 is terminal. One negative route (downloads/recruitment) returned 404 and is not accepted.
- Two historical recruitment notices (Consultant Task Force and Technical Advisor Electrical) and one closed 2026 retired-officers engagement are source-extracted. The textile-park RFP corrigendum is correctly excluded from recruitment.
- The dedicated recruitment route, mixed notice-board route and general root remain distinct; no alias/canonical/assignment change.
- Capture run 46073053845 and PDF extraction run 46074515160 passed their bounded checks. Session 45 subsequently added independent byte/hash/route/pagination tests.
- B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 blocked; R-003 open; M5 not accepted; B3 not started; M6 closed.

## Senior Session 43 — WBSSC recruitment route and cycle adjudication (2026-11-28)

- Session 30's historical entry route `https://www.westbengalssc.com/` and P4 route `https://www.westbengalssc.com/otr/recruitment/` are different roles: general entry vs official recruitment landing page. P4 route confirmed; both retained; no alias/canonical change.
- Final robots-first capture [run 46071108560](https://github.com/eduapexia-hub/apexia/actions/runs/46071108560) succeeded. robots.txt HTTP 200 / 2,676 bytes / SHA `3073d1e371afb3271c7666148766fedc5145f7d8440f7114062db79b7bd58add`; recruitment route HTTP 200 / 81,233 bytes / SHA `cf8de7cc76b6d838ce84801b6cba8ab50b53c44c226348482489a594cfb70323`.
- Selected first-party PDFs: 21-Jan-2026 provisional panel/waiting list (45,586 bytes; SHA `fbfa465682fbdf8058fcd4e6d637a2aadedc1a19758e248137534375d7256f6c`) and 17-Feb-2026 scribe form (61,186 bytes; SHA `db8402ce6b03e8d00b7472903c08bb7bc5ef95d2919f86a4f964d7fddccde8d6`) captured completely. 12-Oct-2026 revised preliminary list returned HTTP 200 but 4,997,376 bytes exceeded the 2 MiB cap; body not saved.
- External `old.westbengalssc.com` and `wbsschelpdesk.com` were not fetched; no application submission. The page contains teacher 2nd SLST(AT) 2025 and non-teacher 1st SLST(NTS) 2025 cycles; the selected notices are post-application panel/exam logistics, not open vacancy evidence.
- Added one row-level M5-FA-062 route disposition: P4 route confirmed as recruitment landing page; root retained as general entry; role split, not alias; no assignment change.
- Final validation [run 46071343383](https://github.com/eduapexia-hub/apexia/actions/runs/46071343383) PASS on candidate SHA `b369747d0f1821f7efb8bc6f74659928fc0940f5`: 225 tests; 20 CSVs/1,756 rows; final integrity; route capture; WP profiles; Session 39–43 evidence checks; identity continuity 54/54. Bounded validation only.
- B2 IN_PROGRESS / NOT ACCEPTED; R-001/R-002 BLOCKED; R-003 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED; M6 CLOSED.

---

## Senior Session 42 — WBSETCL reader row and pagination census (2026-11-28)

- Preserved the complete Session 39 first-party career page as a full-page fixture with source/run/hash provenance.
- `table#example` has 19 `tr` tags: one blank header, 18 nonempty notice rows, 17 unique Employment Notification references and one unnumbered Director (Operations) advertisement. All 18 nonempty rows are in the initial HTML.
- Page initializes DataTables 2.0.0 with `new DataTable('#example', { select: true })`; no AJAX or serverSide configuration observed for this table. This supports client-side pagination over static HTML rows; UI interaction was not performed.
- Updated isolated `wbsetcl_reader.py` to preserve the unnumbered recruitment row, separate row warnings from errors, count all 18 rows, and record pagination evidence. Application window remains unset from listing data.
- Added Session 42 row-level reader completeness CSV and full-page fixture. Reader remains a tested candidate only; no production dispatch, accepted reader assignment, canonical or assignment change.
- **Final GitHub Actions validation PASS:** [run 46070648204](https://github.com/eduapexia-hub/apexia/actions/runs/46070648204) on candidate SHA `01df7e436d05c98352b19253b4e9da907bb0ddbe`: 223 tests; 20 CSVs/1,756 rows; final integrity; route capture; four WP profiles; Session 38/41 family checks; Session 39 capture integrity; Session 42 parser output (18 rows/17 refs/1 unnumbered, client-side pagination); identity continuity 54/54. Bounded validation only.
- Initial run 46070411028 failed two assertions; parser warning and regex defects were corrected and final run passed. Failure retained in audit history.
- Validation receipt commit: `4dc276e3635fb66f188d54fda267ca585701852f`.
- B2 IN_PROGRESS / NOT ACCEPTED; R-001/R-002 BLOCKED; R-003 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED; M6 CLOSED.

---

## Senior Session 41 — M5-FA-055 family evidence adjudication (2026-11-28)

- Added `B2_ROW_LEVEL_FAMILY_ADJUDICATION_SESSION41.csv` for M5-FA-055, preserving the immutable Session 30 record.
- Session 39 captured first-party `www.wbsetcl.in/career.php` and the REC/2026/04 PDF. Current page source identifies WBSETCL as a Government of West Bengal Enterprise (CIN U40101WB2007SGC113474), uses PHP routes and a custom `table#example` notice structure, and shows no WordPress/S3WaaS/Drupal/Joomla/ASP.NET/JSP signature or NIC developer footer in the captured HTML.
- Current page-rendering family is evidence-supported as custom PHP/HTML; this aligns with historical parser `custom`. The P4 `nic` label remains historical metadata and is not accepted as a current platform family. Hosting provider remains unverified.
- The WBSETCL table reader remains a tested candidate only; no production dispatch, accepted reader assignment or pagination-complete claim. The external DigiAlm form remains unverified.
- No canonical host or assignment change; `wbsetcl.in` vs `www.wbsetcl.in` remains preserved.
- This is one evidence-adjudicated row within the 19 historical-parser/P4 family differences, not closure of the full 19-row population.
- GitHub Actions [run 46070109821](https://github.com/eduapexia-hub/apexia/actions/runs/46070109821) PASS on candidate SHA `27c9203fdd692084e374b4bc92dfda3182c26c43`: 221 tests; 20 CSVs/1,756 rows; final integrity; route capture; WP profiles; Session 38 platform recheck; Session 41 one-row family adjudication; Session 39 capture integrity; identity continuity 54/54. Bounded structural/regression PASS only.
- No canonical, assignment, production, DB/schema, security or deployment changes. B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 BLOCKED; R-003 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED; M6 CLOSED.

---

## Senior Session 40 — expanded historical 13+2 recovery audit (2026-11-28)

- Repository-wide tree audit found four ZIP files. Session 40 added the 5,585,596-byte sibling archive `docs/project-control/evidence/research-recovery-20261124.zip` (Git blob `ece4e3319d260a6042824e47d23b0df22887d893`, SHA-256 `0dc8db963532c53717b0b115c538870a1b69a2ade8bb3986b24050c7df4598a7`) to the prior three-archive scan.
- [GitHub Actions run 46069703033](https://github.com/eduapexia-hub/apexia/actions/runs/46069703033) PASS; expanded recursive scan produced 7 archive layers, 73 path leads, 800 matching lines (cap reached), 0 errors.
- The extra archive is an outer wrapper containing the same B0 Historical Recovery Package, AB0.zip and BB0.zip already in the scan base; it is not a fourth independent original source.
- No original row-level 13+2 dispute artifacts were found. Recovery Ledger says `family_reconciliation.json`, `adjudication_register.json`, `db_watch_config.json`, `host_profiles.json` NOT FOUND. AB0 handoff references `wbssc-group-d.revisionNote` and `wbcs-exe.revisionNote`, but neither file is present in the four ZIPs or checked branches.
- WAVE_STATE preserves aggregate counts only: 13 family (8 AGENT_DECISION, 5 OPEN) and 2 listing (both AGENT_DECISION). It does not provide the original row IDs, compared values, source pointers and decisions.
- The manifest identifies a prior original workspace archive of 443,860,271 bytes, SHA-256 `d48e26bf2a7091a208e1b7cf39fc954f018fc82f267f0171282fa6aeda8fc7a9`, 14,081 entries, of which only 89 files were selectively extracted. That original ZIP is absent from all checked GitHub branches and the ChatGPT Library. Google Drive connector is disabled by administrator in this environment.
- R-001/R-002 remain BLOCKED; R-003 OPEN / NOT ADJUDICATED. No replacement methodology or scope exception applied without owner approval.
- No canonical, assignment, route, reader, database, security, deployment or production changes. B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

---

## Senior Session 39 — WBSETCL robots-first capture and reader candidate (2026-11-28)

- Added isolated robots-first capture runner, safety tests and workflow for M5-FA-055 WBSETCL; [capture run 46069277159](https://github.com/eduapexia-hub/apexia/actions/runs/46069277159) succeeded.
- Fresh robots request to `https://www.wbsetcl.in/robots.txt` returned HTTP 404. Existing CaptureRunner policy records `ROBOTS_NOT_FOUND_NO_RULES`; no bypass. Only two first-party routes fetched: `career.php` (200, 66,006 bytes, SHA-256 `5463af70abe922dfbf01a242d054dade254cf16322e773cff690c7e3d6f1f25b`) and REC/2026/04 PDF (200, 632,086 bytes, complete, SHA-256 `148cdc4dd163c5cd87c31125803916ff64827e0baf1de99381c494e624e581c8`).
- PDF confirms 202 vacancies: STA 40, JE Electrical-II 100, Junior Surveyor 2, Office Executive 20, Linesman 40; online registration 25-Nov-2026 11:00 to 15-Dec-2026 23:55.
- External DigiAlm application URL was excluded from the capture; separate text fetch returned 403. No form submission or external-host fetch.
- Canonical register host `wbsetcl.in` vs observed `www.wbsetcl.in` retained as a host distinction; no alias/canonical change.
- Added isolated candidate parser `app/jobs/_watch/wbsetcl_reader.py`, exact table fixture/provenance and four tests. It parses table#example event/title/attachment rows, preserves publication date, separates detailed PDF/application link and leaves application window unset; unknown page remains UNRECOGNISED. Not integrated into production or accepted as a reader profile; pagination NOT_TESTED.
- GitHub Actions [validation run 46069481201](https://github.com/eduapexia-hub/apexia/actions/runs/46069481201) PASS on exact candidate SHA `d8c6d54df0d1e475951cfa03ebfd401181e527b9`: 221 offline tests; 20 CSVs/1,756 rows; final integrity; route capture; WP profiles; Session 38 platform and Session 39 capture-manifest checks; identity continuity 54/54.
- No canonical, assignment, production, DB/schema, security or deployment changes. B2 remains IN_PROGRESS / NOT ACCEPTED; original 13+2 R-001/R-002 BLOCKED; R-003 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED; M6 CLOSED.

---

## Senior Session 38 — family/platform and recruitment-route recheck (2026-11-28)

- Added `B2_ROW_LEVEL_FAMILY_PLATFORM_RECHECK_SESSION38.csv`: 11 unique row-level rechecks for every P4-only case in the Session 31 family/reader addendum.
- Source-first checks covered City Civil Court Calcutta, Dakshin Dinajpur, eCourts, Hooghly, Kolkata Collectorate, MEELS, Purba Bardhaman, both WBJEEB hosts, WBSETCL and WBSLSA.
- NIC hosting, S3WaaS CDN attachments and URL suffixes are not accepted as proof of the site's runtime platform family. All historical P4 family labels remain unpromoted; no new reader contract or pagination-complete claim.
- Current route observations: Dakshin Dinajpur, Hooghly and Purba Bardhaman recruitment categories were empty at capture; Kolkata Collectorate and MEELS are mixed notice/advertisement archives; WBSLSA is a multi-employer recruitment publisher; WBJEEB .in has an employment archive while its linked .nic.in host is exam/admission oriented.
- **Material new job-source evidence:** WBSETCL first-party Career page lists REC/2026/04 dated 25-Nov-2026 for 202 vacancies across five post types. Official 14-page notification confirms online registration 25-Nov-2026 11:00 to 15-Dec-2026 23:55. DigiAlm application endpoint returned 403; form runtime is not verified.
- All 11 rows have 16 columns, unique assignment IDs, evidence sources, next actions and `canonical_or_assignment_change=NONE`.
- **GitHub Actions validation PASS:** [run 46069051845](https://github.com/eduapexia-hub/apexia/actions/runs/46069051845) on candidate SHA `586ffa550d4a710900bf17f97bfe6e7ee60ef6bc`: 20 CSVs/1,756 rows, final integrity, 215 offline tests, 28-row route-capture integrity, four WordPress profiles, 15-row family/reader addendum + Session 38 platform recheck (11 rows, 0 promotions), project-control and Sessions 31–37 identity continuity (54/54). Bounded structural/regression PASS only.
- **Ending branch HEAD:** `e21019d800fd03a0414a76c46813864badf54b82` (validation receipt commit); PR #10 remains open/draft/unmerged.
- No canonical, host, source URL, family, assignment, reader, application, DB/schema, security, deployment or production changes.
- Historical 13+2 remains unrecovered; R-001/R-002 BLOCKED; R-003 OPEN. B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

---

## Senior Session 37 — final ten non-corpus identity adjudications (2026-11-28)

- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`; PR #10 remains open/draft/unmerged; no new PR.
- **Starting SHA:** `6fea49b9b0960b30879c5f6b81f094431b7ae2cc`.
- Added `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION37.csv`: final ten non-corpus identities (nine Development Authorities and Sadhu Ramchand Murmu University of Jhargram), with 13-column row-level identity/host/route/lifecycle dispositions and source URLs.
- Official WBMSC Advertisement 02/2026 identifies 13 Development Authorities, including Gazaldoba, Mohabani, Mukutmanipur, Patharchapuri, Tarakeswar and Tarapith Rampurhat for Computer Assistant recruitment. UDMA directory uses “Gazoldoba” and “Tarkeshwar”; source spelling variants are retained without canonical rename/alias promotion.
- Additional official recruitment evidence: MKDA MSCWB Advertisement 17/2025; NKDA Advertisement 09/2025; PDA Advertisement 10/2025; TRDA's own 2025 Group-D notice; SRMUJ first-party Manpower notice; SJDA first-party OurNews employment notice.
- Mukutmanipur candidate `mdaofficial.in` now displays a domain-expired notice; it is not accepted as a current official host. No standalone host is invented for hostless Development Authorities.
- Cumulative unique canonical identities reviewed in the 54-row non-corpus population: **54/54** after Kalyani alias mapping; remaining not-yet-reviewed identities: **0**. This is evidence-review coverage only, not proof that all 54 have individual hosts or active recruitment routes, and not legal identity adjudication of all 268 canonical authorities.
- All ten Session 37 rows record `canonical_or_assignment_change=NONE`; no canonical data, assignments, host/source URLs, public labels or reader assignments changed.
- **GitHub Actions validation PASS:** [run 46068587844](https://github.com/eduapexia-hub/apexia/actions/runs/46068587844), attempt 2, candidate SHA `5afbbcbd80dfe70b3d6ad3097829154e11db06e6`. CSV integrity: 20 files/1,756 rows PASS; final integrity PASS; 215 M5 offline tests PASS; route-capture integrity PASS (9 fetched / 19 robots skips); four WordPress reader profiles PASS; family/reader addendum PASS; project-control PASS; Session 31–37 identity continuity PASS (54/54, zero remaining, zero canonical/assignment changes). This is bounded structural/regression validation only.
- **Ending branch HEAD:** `0046e6cc0a950c58d13a2456ed5ee93fc7c6f0ee` (workflow validation receipt commit); PR #10 remains open/draft/unmerged.
- Historical 13 family + 2 listing dispute records remain unrecovered; R-001/R-002 BLOCKED. R-003 OPEN / NOT ADJUDICATED. G-02/CF-M5-07 remain FAIL/OPEN. B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.
- No juniors; no B3; no production/database/security/deployment changes.

---

## Senior Session 36 — B2 six-row non-corpus identity and route adjudication (2026-11-28)

- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`; existing PR #10 remains open/draft/unmerged; no new PR.
- **Starting SHA:** `f3d2c9c2f1ab3d4693504801cd23fcc69a31db64`; Session 36 six-row evidence CSV commit: `763a334d42c57149c63590bb1173ece84b838350`.
- Added `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION36.csv`: CEO West Bengal portal, Furfura Sharif DA, Gangasagar Bakkhali DA, Jaigaon DA, Calcutta High Court District Judiciary route, and WBPHIDCL own recruitment.
- UDMA roster confirms the 21 Development Authorities and current listed contacts; 03-Mar-2025 UDMA order supports shared Municipal Service Commission recruitment for eligible ULB/DA personnel. It is not an individual vacancy feed.
- GBDA domain conflict: 2024 UDMA-hosted signed letter names gbdaonline.in, but fresh 28-Nov-2026 open redirects to unrelated online crash-gambling promotions. Severe content-integrity issue; ownership compromise not established; block current host/recruitment use pending authority confirmation.
- CEO legacy nic.in page explicitly announces move to ceowestbengal.wb.gov.in; current site is an electoral-service/office-notification portal. Employment-application role is not established.
- JDA-specific 2026 UDMA circular is a land-use planning notice, not recruitment; jdaonline.co.in remains unverified. High Court district route is a shared judgeship index with mixed notices and pagination; WBPHIDCL first-party Recruitment route and 2025 cycle progression confirmed, but no current open application established.
- Cumulative non-corpus evidence reviews: **44/54; 10 remain**. This does not complete legal identity adjudication of all 268 records.
- Bounded structural validation receipt: `B2_SESSION36_VALIDATION_RESULTS.md` — crosswalk/audit 54/54 exact; sessions 31–36 cumulative 44 unique canonical keys; 10 remain; six Session 36 rows are 13-column, source-complete, non-overlapping and all `NONE` for canonical/assignment change; residual register 24/24 unique; B2 work status IN_PROGRESS. This was a quote-aware parse of GitHub-fetched files, not repository CI.
- Session report: `SESSION-2026-11-28-36-senior-B2-noncorpus-identity-and-route-adjudication.md`. Validator extension commits: `06f6342b1f8f5caf40d8189e6951cfba5c8313db` and follow-up tally correction `0dbd084d789d054a417afffe54336e05b2133885`. No new GitHub Actions PASS was visible in the available workflow-run lookup; the 215-test PASS from Session 35 was not rerun.
- No canonical, host, source URL, assignment, route, reader, app, database, security, deployment or production changes; no juniors.
- Historical 13+2 dispute IDs remain unrecovered; R-001/R-002 BLOCKED. R-003 OPEN / NOT ADJUDICATED; G-02/CF-M5-07 FAIL/OPEN. B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

---

## Senior Session 35 — B2 identity-key reconciliation and six university adjudications (2026-11-28)

- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`; PR #10 remains open/draft/unmerged; base `jobs/m5-primary-recovery`.
- **Repair commit:** `e74cf4fdc928d1c1f7f75da01e247d152c864c8b`; historical scan Actions run [46065625731](https://github.com/eduapexia-hub/apexia/actions/runs/46065625731) SUCCESS on exact SHA: 3 archive layers, 33 candidate paths, 403 matching lines, 5 contexts, 0 errors.
- Repaired malformed contextual-excerpt join in `scripts/b2_historical_deep_scan.py`. Original 13 family + 2 listing dispute IDs/definitions/source values remain unrecovered; R-001/R-002 BLOCKED.
- Reconciled Session 32 `kalyani-university` to canonical crosswalk key `university-of-kalyani` by exact display name/category plus first-party Kalyani recruitment page and WBSCHE directory. Prior evidence and canonical ID preserved; no canonical rewrite.
- Added six source-first identity rows: University of Gour Banga, Vidyasagar University, Raiganj University, West Bengal State University, Rani Rashmoni Green University and Sidho-Kanho-Birsha University.
- Cumulative unique canonical-key non-corpus reviews: 38/54; 16 remain. Exact-string comparison had overstated the pre-session open count by one.
- GitHub Actions run 46066194768 SUCCESS on candidate SHA `4f93275ff153d2c2b1e0565698f4d3b0ca7fccdf`: 20 CSV files/1,756 rows pass, final integrity pass, 215 M5 offline tests pass, 28-row route capture pass, four WordPress profiles pass, 15-row family addendum pass, and Session 31–35 identity continuity pass. Evidence commit `d80c2a2ea69dc285e04d31cb49f67c14f66be996`. This is bounded validation, not B2/M5 acceptance.
- Route/host limitations retained: UGB direct fetch 403; Vidyasagar's 01-Oct-2026 university employment notice expired 27-Oct; Raiganj and WBSU directory host conflicts; WBSU 86-page archive not fully paginated; RRGU multi-domain relationship unresolved; SKBU recruitment-specific route not established.
- No canonical/host/source URL/public-label/assignment/route/reader/app/database/security/deployment/production changes; no juniors.
- B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

---

## Senior Session 34 — verified historical scan and UDMA identity adjudication checkpoint (2026-11-28)

- **Branch:** senior/m5-b2-identity-reconciliation-2026-11-27; PR #10 remains open, draft and unmerged.
- **Historical archive scan:** GitHub Actions run 46063052170 succeeded; 3 archive layers, 33 candidate paths, 403 matching lines, 0 errors. The scan confirms that the original family_reconciliation/adjudication_register/db_watch_config/host_profiles files are absent from the scanned archives. AB0 handoff references wbssc-group-d.revisionNote, but the note file itself was not recovered; treat it as a separate B0 lead, not as one of the 13 M5 family disputes.
- **Original 13+2:** original row-level IDs, definitions, compared values and source pointers remain unrecovered. Aggregate WAVE_STATE counts only (13 family: 8 AGENT_DECISION / 5 OPEN; 2 listing: both AGENT_DECISION). R-001/R-002 remain BLOCKED.
- **Non-corpus identity:** Session 34 added six source-first UDMA/municipal identity reviews (ADDA, Bakreswar DA, Birsingha DA, Burdwan DA, Chandannagore MC, Changra Bandha DA). Cumulative 32/54 reviewed, 22 remain. Structural check: 32 unique IDs across Sessions 31-34, no overlap; 54-row crosswalk unchanged; six new rows all NONE for canonical/assignment change.
- **Key route findings:** UDMA roster lists 21 Development Authorities; 2016 UDMA order supports MSC personnel selection for DAs. ADDA's 2025 Junior Assistant Planner notice expired; homepage has off-topic casino/SEO content-integrity warning. Burdwan DA has a dedicated Recruitment page but it renders Loading with no captured rows. Chandannagore's seven temporary school-teacher posts expired in 2025 and are not general Corporation recruitment.
- **Earlier Session 33 identity refinements:** HGU .com directory pointer redirects off-domain while .ac.in first-party site is live; MGU .org.in is first-party-linked for Achievement content, not proven blanket alias; Murshidabad first-party Registrar notice confirms msduniv.ac.in and current Guest Teacher route. Conflict 001 remains owner-approval gated.
- **No canonical/host/alias/assignment/public-label/source URL/route/reader/app/database/security/deployment/production changes; no junior work.**
- **Disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

---

## Senior Session 33 — historical dispute recovery and identity adjudication checkpoint (2026-11-28)

- **Branch:** senior/m5-b2-identity-reconciliation-2026-11-27; PR #10 remains open, draft and unmerged.
- **Starting SHA:** 5bb1ef745c67ba6534d859cac9e3c77feaae16e8
- **Evidence checkpoint before report/control archive updates:** e134be8942ede586b9c61e81adf616d79995dc1f
- **Post-report source URL hygiene correction:** b5e74fc18fcae735d363a1d0e84ba938376476ba (removed unverified URL pointers from the Session 33 identity CSV; first-party inspected URLs retained).
- **Historical 13+2:** original row-level IDs, definitions, compared values and source pointers remain unrecovered. Aggregate WAVE_STATE counts only (13 family: 8 AGENT_DECISION / 5 OPEN; 2 listing: both AGENT_DECISION). The scan completed successfully (3 archive layers, 33 candidate paths, 403 matching lines, 0 errors); no original 13+2 row-level records were recovered. AB0 references a separate WBSSC Group-D revision note, but the note file is absent from the archives and is not mapped to the 13+2 population. R-001/R-002 remain BLOCKED.
- **Non-corpus identity:** Session 33 added six source-first rows (HGU, Hindi University, MGU, Murshidabad University, NSOU, RBU). Cumulative 26/54 reviewed, 28 remain. Structural check: 26 unique IDs across Sessions 31-33, no overlap; 54-row crosswalk unchanged; six new rows all NONE for canonical/assignment change.
- **High-value identity refinement:** HGU's WBHED-listed .com URL now redirects off-domain while the first-party .ac.in site is live; MGU .org.in is first-party-linked for achievement content, not proven alias; Murshidabad's current first-party Registrar PDF confirms msduniv.ac.in identity and a current Guest Teacher notice route. Conflict 001 strengthened; canonical/assignment correction remains owner-approval gated.
- **Other route evidence:** Hindi University recruitment category and 2026 retired-officer notices; NSOU 2026 project-recruitment archive; RBU 2026 engagements plus explicit 06-Nov-2026 cancellations of older teaching/non-teaching recruitment notices.
- **No canonical/host/alias/assignment/public-label/source URL/route/reader/app/database/security/deployment/production changes; no junior work.**
- **Disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

---

## Senior Session 32 — independent Session 31 route review checkpoint (2026-11-28)

- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Starting SHA:** 62782ad6c404df7baf7a156314470c290d17f25a
- **Evidence review commit:** 28e2f565b6900ed146933e24dd9ce3b1541ea004
- **Session report initial commit:** 78967bef5fab287c65092c23546ff122c7715cad; supplemental report commit: 3a3fe16f01fc766054922aaf62b52ee924b0b684; final structural-validation receipt commit: 4e5adca35d2a2b8da9653147bd562927d2b4a8c5
- **Notice-link follow-up evidence commit:** 2195ded2daed2e01d3f2284217f983dcb0610338
- **Non-corpus identity batch:** six additional university rows; evidence CSV commit `6e8aad83adddeabb2c5442631649c1a9b63abab2`; review memo commit `58e1acf1927590404909be815bbdae7567909cdc`; cumulative 20/54 reviewed, 34 open. Quote-aware structural check: 14 + 6 = 20 unique IDs, no overlap; 54-row crosswalk retained; six rows all `NONE` for canonical/assignment changes; WORK_REGISTER remains B2 IN_PROGRESS. This is not a full B2 validator or test suite.
- **Work-register update:** 22085685a7eee3b74a2a834506cec4f8a697156a
- **PR #10:** open, draft, unmerged; base `jobs/m5-primary-recovery`.
- **Route review:** independently inspected all nine Session 31 captured HTML bodies and extracted embedded anchors. Three recruitment/employment profiles confirmed (SUDA, WBSETCL, WBSSC); a separate WBSIDCL recruitment route exists but is not the captured P4 Notice/Circular route. WBTDCC is a mixed notice board with historical/cancelled recruitment items. ICDS is trial-mode; WBFDCL and WBSTCB captured routes are non-recruitment; IWD is a rules/reference page on a qualified vendor host.
- **Current notice evidence:** WBSETCL REC/2026/04 is dated 25-Nov-2026 with application deadline 15-Dec-2026. SUDA list contains employment notices whose last dates run through 10-Apr-2026; no current open vacancy confirmed. WBSIDCL Recruitment page's 2026 engagement deadline 04-Nov-2026 had passed. WBTDCC JE engagement was cancelled; WBSTCB Cooperative Intern notice is from 2024.
- **Pagination/route qualifications:** WBSIDCL Notice/Circular exposes three pages; complete population not reconciled. SUDA archive, WBSETCL www/apex host relationship, WBSSC old/new cycle route split and WBTDCC notice lifecycle remain open. No route/reader promotion.
- **Evidence:** `B2_SESSION32_ROUTE_REVIEW.md`, `B2_SESSION32_NOTICE_LINK_FOLLOWUP.md` and `B2_SESSION32_NONCORPUS_UNIVERSITY_IDENTITY_REVIEW.md`; row-level identity batch `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION32.csv`.
- **Document-level refinement:** WBSETCL REC/2026/04 verified as 202 vacancies across five posts; application destination returned 403 to the review tool and was not tested. SUDA's inspected municipal PDFs are closed historical notices; WBSIDCL notice deadline passed; WBSSC legacy PDF is 2025-cycle requisition data; WBTDCC cancellation is evidenced by the first-party board row, while its attachment body was inaccessible.
- **Non-corpus identity progress:** six additional university identities reviewed; cumulative 20/54 evidence-reviewed, 34 remain. Jadavpur domain transition remains unresolved; Kalyani eight-page recruitment index and NBU custom recruitment route identified; Presidency current recruitment announcements identified; Calcutta/Burdwan host identity evidenced but recruitment route unresolved.
- **No canonical/host/alias/assignment/reader/app/database/security/deployment/production changes; no junior work.**
- **Disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

---

## Senior Session 31 — B2 historical recovery, route capture and validation checkpoint (2026-11-28)

- **Branch:** senior/m5-b2-identity-reconciliation-2026-11-27
- **Starting SHA:** c1a346f182b6bd3bf3533a326240dd7c08bc47b5
- **Final validation candidate SHA:** 3ce66a3a01296463946b324ea51fe101eccbf23d; successful validation receipt commit: 06d89a4b09a04f0811d98683bd0fabf6dbe3e852. Subsequent report/archive edits are documentation-only.
- **PR #10:** open, draft, unmerged; PR head matched the B2 branch.
- **Historical recovery:** four workbooks and three ZIP archives parsed. Recovered WAVE_STATE aggregate checkpoint: 13 family disputes (8 AGENT_DECISION, 5 OPEN) and 2 listing decisions (AGENT_DECISION). Original row-level family_reconciliation/adjudication_register/host_profiles/db_watch_config artifacts remain absent; original 13+2 IDs/values/definitions remain unrecovered. B2-CONFLICT-010/011 and residual R-001/R-002 updated; still blocked.
- **Route capture:** 28 robots checks / 37 total requests; 9 exact-route HTTP 200 captures; 19 fail-closed skips (17 robots HTTP 204 unavailable, 1 HTTP 403, 1 path disallowed). Nine observations include three recruitment-listing candidates (SUDA, WBSETCL, WBSSC), plus trial-mode, reference-only, mixed and non-recruitment cases. No pagination crawl or route promotion. Row-level addendum: B2_ROW_LEVEL_ROUTE_CAPTURE_ADJUDICATION_SESSION31.csv.
- **WordPress reader status:** four source-specific HTML reader profiles revalidated against latest captures (CTC 1, SCERTWB 8, WBSWC 26, WBTIDCL 4; all ITEMS, pagination complete, zero row errors); no job-specific custom WP v2 type was exposed and no REST job feed is claimed. Of 11 P4-only family rows, only M5-FA-055 has a route capture; its platform family remains unresolved.
- **Identity status:** all 268 canonical structural audit rows still NOT INDEPENDENTLY ADJUDICATED; 213 historical-row matches with qualifications, 54 non-corpus records and one high-priority conflict. Session 31 completed evidence review for 14/54 non-corpus rows; 40 remain open. Current hosts are strongly evidenced for Alipurduar, Bankura, BBB, CBPBU, DHU, DSDA and SSDA; KNU and MAKAUT have current-site vs historical-directory domain transitions; BSAEU former-name/domain relation is qualified; Sanskrit current candidate returned 403 while UGC records a historical .org.in domain; Dakshin Dinajpur host conflict remains open. 186 unmatched B1 primary observations remain a separate, unadjudicated candidate population.
- **Validation:** final GitHub Actions run 46060170354 PASS on candidate SHA 3ce66a3a01296463946b324ea51fe101eccbf23d. Two B2 CSV validators PASS (20 CSVs / 1,756 rows / zero failures); residual register 24/24 unique and WORK_REGISTER B2 IN_PROGRESS; M5 offline unit suite PASS (215 tests); 28-row route-capture integrity PASS; 15-row family/reader addendum PASS (4 HTML profiles, 11 P4-only rows); fourteen-row non-corpus identity addendum PASS (54-row crosswalk/audit retained, 40 remaining). Successful Actions run 46058300898.
- **No canonical/assignment/reader/app/database/security/deployment/production changes; no junior work.**
- **Disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

## Senior Session 30 — historical recovery and row-level adjudication checkpoint (2026-11-28)

- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Starting SHA:** `e143aa7a54286c3fdef0e3b916f9bbf69453b81e`
- **Ending work SHA:** `bc5ffe63c6126279e5b985e76c1c1b0419493fa0`
- **Final archive/control branch HEAD:** `8edd248226272b1ff3533a326240dd7c2043059b`
- **New evidence:** 19-row family adjudication register and 44-row route adjudication register; both preserve original values/source pointers. Family outcomes: 4 observed WordPress HTML profiles (not reader acceptance), 1 robots-blocked, 1 route-scope mismatch, 1 non-recruitment archive, 1 robots timeout, 11 P4-label-only. Route outcomes: 28 P4 candidates not fetched; 16 qualified evidence-specific states.
- **Historical 13+2:** still not recovered. Text-source/history search found only counts, no original IDs/definitions. Two B0 binary workbooks and ZIP packages are present but remain unparsed recovery leads.
- **Validation:** 19/19 and 44/44 row counts and unique IDs. No original IDs invented. No canonical/assignment/reader/app/DB/security/deployment/production changes. No juniors.
- **Disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

## Senior Session 29 — final verified ending checkpoint (2026-11-28)

- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Ending SHA:** `08552e1e5c1ebc103fcbe488688516382c067967`
- **PR #10:** open, draft, unmerged.
- **Latest evidence:** MAKAUT/Murshidabad mismatch evidence-adjudicated; four alias groups rechecked; WBMSC public-label/availability distinction updated.
- **Latest CSV audit:** PASS at exact data SHA `e9c72a784c3cae8829d0afd47705a3e57cfa3d6e`; 20 registers / 1,756 rows / zero failures. Additional population checks recorded in `B2_SESSION29_POST_EDIT_CSV_VALIDATION.md`. Later commits changed documentation only and did not alter the audited CSV population.
- **Not run:** Python reproduction script, app build, reader runtime, live pagination/archive, CI, database/schema, deployment/production or full M5 regression.
- **No canonical/assignment/reader/app/database/security/deployment/production changes. No juniors.**
- **Disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

## Senior Session 29 — ending checkpoint (2026-11-28)

- **Ending verified branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Ending SHA:** `59dca746bdb1b1588f28ad8f9ed3b78ab79d46b9`
- **PR:** #10 open, draft, unmerged.
- **Evidence changes:** source/alias/conflict/residual commit `57b3bb96fd6f2442a45dc0694b0fa3baebf9ef36`; control/archive commit `a816ec055fc4503321784de80240a43f15cc49cb`; post-edit CSV validation receipt commit `59dca746bdb1b1588f28ad8f9ed3b78ab79d46b9`.
- **Fresh data audit:** 20 CSV registers / 1,756 rows; expected row counts, consistent widths, nonblank unique keys and cross-register checks PASS with zero failures. Exact audited data SHA: `a816ec055fc4503321784de80240a43f15cc49cb`. Later commits only updated control/session/validation documentation; no B2 CSV changed after the audited SHA.
- **Unrun checks:** Python reproduction script, app build, reader runtime, live pagination/archive, CI, DB/schema, deployment/production and full M5 regression are not claimed.
- **No canonical, assignment, reader/app, database, security, deployment or production changes. No juniors.**
- **Disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

## Senior Session 29 — B2 live-source rechecks (2026-11-28)

- Owner authorised continuation of B2 only. Active branch `senior/m5-b2-identity-reconciliation-2026-11-27`; starting SHA `73a4816da1ccc1292a04d53c3ace4d1adf69dbc6`; evidence commit `57b3bb96fd6f2442a45dc0694b0fa3baebf9ef36`; PR #10 remains open/draft/unmerged.
- Rechecked Conflict 001 using WBSCHE directory, MAKAUT Career and Murshidabad General Notice pages. Evidence-level identity/host/route mismatch is confirmed; canonical/assignment correction remains owner-approval gated.
- Rechecked alias groups B1-ALIAS-005, 008, 009 and 012. WBTDCL entity attribution supported but host alias/recruitment role open; webcsc.org current Commission host and .org.in unverified; Madrasah Commission .com official-domain statement in 2026 notice but current root test-page exception and .co.in alias unverified; WBSEC .wbsec.org and .wbme.org are distinct service endpoints, not proven aliases.
- Updated alias review, residual register, both conflict reports and B2 README; added `B2_SESSION29_SOURCE_RECHECK.md`.
- No canonical data, assignments, source routes, readers/families, app, DB, migrations, security, deployment or production changes. No junior work.
- Original 13-family + 2-listing IDs/definitions remain unrecovered. Full 268-row legal identity adjudication, residual hostless/URL-less records and reader-family/route obligations remain open. B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; B3 not ready/not started; M6 closed.

## Canonical population structural accounting — Session 24
- Added `B2_CANONICAL_POPULATION_RECONCILIATION.md`: 268/268 canonical records accounted; 214 corpus exact historical comparison, 54 non-corpus exact B0 audit crosswalk (40 named-no-URL + 14 research-added). Public-label exact 207/214 with 7 deltas. Legal authority identity remains NOT INDEPENDENTLY ADJUDICATED for all 268.
---
## Family taxonomy reconciliation — Session 24
- Added `B2_FAMILY_TAXONOMY_RECONCILIATION.md`: 145 P4 platform vs historic parser comparisons (17 exact, 82 nonblank taxonomy differences, 46 missing P4 family labels); 62 assignments family_p4 exact to P4 readiness; M5 reader vs historic 43 exact/19 differences; M5 reader vs P4 platform 25 exact/37 literal differences. These are different taxonomy dimensions; no bulk mapping or defect claim.
---
## Full P4 145-host reconciliation — Session 24
- Added `B2_P4_145_HOST_RECONCILIATION.csv`: 145 unique P4 hosts; 145/145 match exactly one canonical and one historic host. 62 LIST-PARSEABLE hosts correspond to 62 assignments; remaining 83 nonparseable states (46 no-answer, 21 list-not-found, 16 needs-browser) still structurally link by host. This is structural crosswalk, not legal identity/route/reader validation.
---
## Non-corpus B0 crosswalk progress — Session 24
- Added `B2_NONCORPUS_54_RECONCILIATION.csv`: all 54 canonical non-corpus records structurally matched to B0 audit (54/54 slug/name/origin/host/source URL exact); 38 candidate URL leads, still unverified. 40 named-no-URL + 14 research-added. A field mapping bug was detected and corrected; current register validated.
---
## Shared route population correction — Session 24
The shared route register is `B2_SHARED_MUNICIPAL_ROUTE_22.csv`: all 21 UDMA-listed Development Authorities + Chandannagore (22 rows). 13/21 DAs are in 2026 Ad #02; 8 are not, including Haldia and KMDA (both canonically hosted) and six hostless DAs. Supersedes interim 19-DA-only register/count. Original 20-row file removed.
---
## Shared route and acronym collision validated — Session 24
- 22-row route register structurally verified: all 21 UDMA-listed Development Authorities + Chandannagore Municipal Corporation. Official UDMA Order 127(Law) and WBMSC Act §7 support shared Municipal Service Commission route for prescribed recruitment; §7(3) exclusions remain. 2026 Ad #02 names 13/21 DAs; eight not named (Asansol Durgapur, Birsingha, Digha Sankarpur, Haldia, Kolkata Metropolitan Development Authority, Midnapore Kharagpur, Newtown Kolkata, Siliguri Jalpaiguri).
- Three-body acronym/domain collision: Municipal Service Commission (`mscwb.org` / advertised `www.mscwb.org`), Medical Services Corporation (`wbmsc.gov.in`) and Madrasah Service Commission (`wbmsc.com`). Municipal application portal `mscwbonline.applythrunet.co.in`; direct site/alias capture pending. Alias spellings recorded. No canonical edits.
---
## Shared recruitment-route identity finding — Session 24
- Added 22-row Municipal Service Commission shared-route map for all 21 UDMA-listed Development Authorities + Chandannagore. UDMA Order 127(Law), 03-03-2025 and Act §7 support prescribed direct-recruitment route, subject to §7(3) exclusions; 2026 Ad #02 names 13/21 DAs, with 8 not named. Authority hosts remain unverified.
- High-severity three-body acronym/domain collision: Municipal Service Commission (`mscwb.org` / advertised `www.mscwb.org`), Medical Services Corporation (`wbmsc.gov.in`), Madrasah Service Commission (`wbmsc.com`). Municipal application portal `mscwbonline.applythrunet.co.in`. Added Conflict 002. Direct Municipal site/alias capture pending. No canonical edits.
---
## University recruitment-route mapping progress — Session 24
- Added 28-row route register for hostless universities: 13 first-party recruitment/career/notice routes verified, 1 Burdwan employment route partial, 13 route items open and 1 separate domain/content integrity concern. RBU was excluded from the hostless-only register; Kanyashree University was correctly included. Route URLs integrated into host map and 50-row hostless crosswalk. Not exhaustive capture/pagination; no canonical changes.
---
## University host mapping progress — Session 24
- Added 28-row WBSCHE directory host map for the hostless university records and integrated it into the 50-row hostless register. Validation: 50 unique hostless slugs, 28 directory host candidates, 20 separate B1 candidate-name links, 2 with neither mapping. Host candidates are not recruitment-route verification; no canonical host/source URLs were populated.
- Conflict 001 addendum: WBSCHE lists MAKAUT `makautwb.ac.in` and Murshidabad University `murshidabaduniversity.ac.in`; MAKAUT career route confirms notices. Recommend reassignment of `msduniv.ac.in` away from MAKAUT pending direct Murshidabad recapture and owner-approved canonical stage. No canonical change.
---
## Hostless canonical reconciliation progress — Session 24
- `B2_HOSTLESS_50_RECONCILIATION.csv` added: 50 canonical hostless records, 20 exact-name candidate crosswalk matches and 30 no B1 crosswalk matches. Candidate routes remain qualified; no host promotion or canonical edit.
---
## Latest B2 progress — public-label adjudication (Senior Session 24)
- Added source-backed seven-row `B2_PUBLIC_LABEL_ADJUDICATION.csv`. WBPSC migration and two WBBPE legacy host discontinuations are verified; WBMSC current site verified but merger/successor semantics unresolved; old WBSSC is exam-cycle-specific; HMC legacy/current relationship partially verified; `wbbeprimary.org` remains unverified.
- Recommendations are evidence-only. No canonical public_label/status/host/source_url changes.

---
## P4 denominator clarification — Senior Session 24 (2026-11-27)

The recovered P4 readiness snapshot contains **145 hosts checked**: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER. The reconstructed M5 assignment CSV has 62 rows because it covers the parseable subset. This supersedes the incorrect Session 24 interim statement that the 145-host population was not located. All 145 statuses remain a distinct denominator; the other 83 are not reader assignments.

---
## Latest verified update — 2026-11-27 (Senior Session 24: B2 activated; baseline audit)

- Owner expressly authorised senior-led B2 continuation; no junior involvement. B2 only; B3 not started; M6 remains CLOSED.
- Evidence branch `senior/m5-b2-identity-reconciliation-2026-11-27` created from development HEAD `271595d05963fc1414fd3edf3afd3d057475b30e`; draft PR #10 opened, unmerged.
- Structural baseline: 268 current authorities (214 corpus, 40 named-no-URL, 14 research-added); 214 historic parser records; 62 current P4 readiness/M5 assignment rows (not 145 in the inspected file); 232 B1 candidates; 54 separate B0 non-corpus audit.
- Historic 214/214 exact slug joins and exact host/name/entry-vs-source_url/status comparisons; 62/62 assignment hosts match canonical and historical hosts. Structural joins are not legal identity adjudications.
- Discrepancies: 19 legacy parser/M5-family literal differences; 44 historical entry/P4 listing URL literal differences (43 after simple normalization); 7 historical/current public-label differences. Separate carry-forward 13 family + 2 listing adjudications remain unresolved; original row IDs/definitions not recovered.
- Canonical catalogue gaps: 50 hostless; 42 source_url-less. Current snapshot has no duplicate normalized host and one duplicated normalized-name group (WBBPE legacy-domain records). B1 232 crosswalk remains 31 exact/15 curated alias/186 unmatched.
- Created/updated B2 baseline registers and README. Session 24 report is archived. No canonical, assignment, app, reader/parser, DB/schema/migration, security, Cloudflare or production changes. No app tests/build/deploy claimed.
- B2 remains IN_PROGRESS / OPEN. Next: source-backed adjudication, MAKAUT/Murshidabad, seven labels, 13+2 conflict recovery, hostless/URL-less and alias/shared-host cases. No B3.

---

## Latest verified update — 2026-11-27 (Senior Session 23: formal B1 phase closeout)

- **B1 phase:** B1.1–B1.6 formally SEALED as COMPLETE WITH QUALIFICATIONS under the owner's explicit instruction in this session. This is a bounded evidence-phase closeout, not a claim that the entire R1 source universe is exhaustive.
- **B1 evidence:** 154 prior accepted observations +232 primary candidates +105 secondary IGOD observations +4 minority-share JVs =495 source observations. B1.1 source normalization, B1.2 denominator reconciliation, B1.3 candidate/IGOD review, B1.4 route verification, B1.5 first-pass crosswalk and B1.6 master ledger/gap register were independently checked.
- **Integrity fixes:** created a corrected 53-row ×18-column J-SOURCE-001 working copy while preserving the raw CSV; repaired the affected B1.1 and B1.6 row fields; corrected all 495 master-ledger source-evidence pointers to their specific batch files; fixed Old Malda/Tamralipta source URLs; added the UDMA roster-version gap; corrected the work-register B1 and PC-001 CSV row shapes.
- **Population qualifications:** UDMA's 121 municipality/NAA observations are a cross-index union (119 current English page, 120 legacy English route incl. Tamralipta, plus Old Malda on UDMA Bengali directory), not a single current denominator. P&RD exposes 20 static names while PIB/eGramSwaraj reports 23 Zila Panchayat equivalents, 345 Block Panchayat equivalents and 3,339 Gram Panchayat equivalents. Three district-level equivalents and all lower tiers remain unreconciled.
- **B1.3/B1.5 residuals:** 26 IGOD results remain unexposed in static category pages; 186 primary and 44 secondary observations remain unmatched after the first-pass crosswalk. Finance's 29 important SPUs are not an exhaustive PSU census.
- **B1.4:** 15 shared-route observations and 40 PSU/SPSE route observations remain documented. WBMSC root and stale notice PDF links were replaced with the observed login landing page and readable historical advertisement. P&RD/WBPRMS and several other host retrieval limitations remain qualified.
- **Open controls:** PC-B-001 remains OPEN for residual source coverage/identity gaps; PC-B-005 remains OPEN for central-government scope. These are not waived by B1 phase closure. G-01 remains NOT PASSED for global source-universe completeness.
- **GitHub integration:** PR #9 was merged into jobs/m5-primary-recovery at 01a1cc8ea54b5064a4029565c259e919faea8e07 (reviewed PR head 874c0e6d0d4d897c3da769c9d2e791cc2dfa858b). The merged diff contains documentation/evidence and project-control files only; no application or canonical data files were changed.
- **Next workstream:** B2 is next but remains OPEN / NOT STARTED. No B2 task or identity adjudication was started in Session 23, per owner instruction.
- **Non-changes:** no canonical authority data, application code, parser/reader, database/schema/migration, Cloudflare configuration, build or deployment changes. No application tests or production actions are claimed. M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.

## Latest verified update — 2026-11-27 (Senior Session 22: B1.3/B1.4 independent recheck)

- **B1 evidence branch:** `senior/m5-b1-source-universe` was fast-forwarded to the Session 22 evidence/control updates through the follow-up route/control corrections at `b73cab37850f35ccb92c7d14a4c330ce0e06553f`, updating PR #9. The branch remains unmerged to `jobs/m5-primary-recovery`; no production action is claimed.
- **B1.3:** independently checked the 232-row primary candidate CSV and 105-row secondary IGOD triage CSV for RFC4180 shape, stable IDs, duplicate IDs and consistent column counts. All rows have consistent widths; no duplicate row IDs were found. The 26 static IGOD index-visibility gaps and dynamic P&RD lower tiers remain explicit.
- **B1.4:** independently checked the 15-row shared recruitment-route map and 40-row PSU/SPSE route matrix. Fixed the WBMSC application route from the root URL (direct 404) to the observed Webel-hosted `/login.aspx` landing page, and replaced the dead `ApplicationDoc/02of2026.pdf` reference with the readable historical `09of2025.pdf` advertisement. Reconfirmed P&RD homepage link to WBPRMS; retained PARTIALLY_VERIFIED due limited direct portal readability and incomplete lower-tier coverage.
- **Control-record quality:** the B1 row in `WORK_REGISTER.csv` now matches the 11-column header. A pre-existing `PC-001` row still has 12 values against the 11-column header; it was left untouched as out of B1 scope.
- **Other route checks:** WBPSC notifications, WBPHIDCL recruitments, WBSIDCL recruitment, WBSEDCL careers, WBSETCL careers, Saraswaty Press appointments and the WBAIC historical recruitment PDF were readable. UDMA recruitment content is search-indexed but direct fetch is inconsistent; this is not asserted to be a dead URL. Access errors/timeouts on other hosts remain non-negative unresolved retrieval outcomes.
- **B1.1–B1.6 evidence-stage statuses remain as recorded in Session 21:** B1.3 COMPLETE WITH INDEX-VISIBILITY QUALIFICATIONS; B1.4 COMPLETE WITH ROUTE QUALIFICATIONS. B1/R1 remains PARTIAL / OPEN under PC-B-001 and PC-B-005.
- **Non-changes:** no canonical authority data, application code, parser/reader, database, schema, migration, Cloudflare configuration, build or deployment changed. No application tests or deployment are claimed. No junior involvement.
- **M5/M6:** M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.

## Latest verified update — 2026-11-27 (Senior Session 19)

- **Verified starting development HEAD:** `jobs/m5-primary-recovery@e57f0e9febc27aba69b74f7e1823795984926ec0`. This is the live branch ref read before this documentation-only continuity update.
- **PR #6:** CLOSED / MERGED at `d566cc0e131516f15b9daa64260b0355e2167b5a`; senior review and historical B0/B1/B5 evidence were integrated.
- **PR #7:** CLOSED / MERGED at `e353c70107c4ac6c09a49a9698e434b992dad515`; the exact outer handoff ZIP is preserved as Git blob `ece4e3319d260a6042824e47d23b0df22887d893`.
- **Post-merge continuity:** four later commits up to the verified starting HEAD are documentation/control updates. The complete development tree contains the 120-file recovered evidence folder (9,684,508 bytes) and the 5,585,596-byte outer ZIP; recursive tree not truncated.
- **B0 status:** HISTORICAL SOURCE-RECOVERY **COMPLETED WITH QUALIFICATIONS**. This status is confirmed by merged PR #6/#7, the senior review, current work register and D-PC-024.
- **Independent B0 verification in Session 19:** recovered JSON 214/214 unique hosts and slugs; 214/214 current `origin=corpus` row matches on host, slug, name, historical entry vs current source_url, and lifecycle status; zero mismatches over those five comparisons. All 214 parser fields populated (custom 101 / NIC 91 / S3WaaS 22). CSV has 214 data rows × 28 fields. Fourteen core extracted-file SHA-256 values independently recomputed and all matched the recovery manifest.
- **Integrity qualification:** original 443,860,271-byte source workspace ZIP is not included; its whole-archive checksum/CRC remains manifest-reported, not independently re-run. Senior did not rerun the historical generator.
- **B0 boundary:** the historical source-artifact recovery blocker is closed. CF-M5-07 remains OPEN for 13 family + 2 listing adjudications, 19 separate literal historical-parser/M5-family differences, seven public-label differences and M5-FA-023. B2 remains OPEN, B6 PARTIAL and G-02 FAIL.
- **Catalogue counts:** 268 current authority records = 214 corpus + 40 named-no-URL + 14 research-added. The separate 54-row audit is not 54 verified websites. The 25 additional B1 candidates are evidence-only; no 293 verified-website claim is supported.
- **B1:** IN_PROGRESS and senior-owned. Accepted discovery slices remain bounded; consolidate/deduplicate by evidence-backed identity and host before reporting aggregate counts. No new junior assignments or rework.
- **M5 package:** B0 COMPLETED WITH QUALIFICATIONS; B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN / gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED. M5 remains NOT ACCEPTED; M6 remains CLOSED.
- **Non-changes:** no canonical data, source URLs, aliases, roles, parser/family labels, exam/syllabus content, reader/app code, database, migration, Cloudflare configuration or production data changed in Session 19. No application tests or deployment are claimed.

## Post-merge verification — 2026-11-27 (Senior Session 18)

- **Development HEAD:** `jobs/m5-primary-recovery@e353c70107c4ac6c09a49a9698e434b992dad515`.
- **PR #6:** merged into `jobs/m5-primary-recovery` at `d566cc0e131516f15b9daa64260b0355e2167b5a`; senior B0/B1/B5 reviews and control updates are now on the active development branch.
- **PR #7:** merged into `jobs/m5-primary-recovery` at `e353c70107c4ac6c09a49a9698e434b992dad515`; preserves the exact outer 5,585,596-byte upload ZIP at `docs/project-control/evidence/research-recovery-20261124.zip`, blob SHA `ece4e3319d260a6042824e47d23b0df22887d893`.
- **Recovered folder verification:** all 120 files under `docs/project-control/evidence/research-recovery-20261124/` are present in the merged development tree (9,684,508 bytes); the senior review overlay and B1/B5 evidence reports are present. Recursive tree was not truncated.
- **CI / deployment:** the merged commit has no combined status entries and zero PR-triggered workflow runs returned. No Cloudflare preview, production deployment or application test pass is claimed.
- **Milestone status:** B0 historical-source-recovery COMPLETED WITH QUALIFICATIONS; B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN/gated; B10 NOT_STARTED; B11 DEFERRED. G-02 remains FAIL; M5 NOT ACCEPTED; M6 CLOSED.
- **Non-changes:** no canonical data, app, reader/parser, database, migration or runtime deployment modified.

## Latest verified update — 2026-11-27 (Senior Session 18)

- **Development baseline re-read before review branch creation:** `jobs/m5-primary-recovery@dc34a04ebebd4bb651974a77edcc022ad2509623`.
- **Senior review branch:** `senior/m5-b0-recovered-baseline-review`, created from that exact SHA. Session 18 updates are evidence/control documentation only; no application or canonical data changes.
- **Junior B0 recovery submission:** `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621`. Complete commit tree inspected; recovered 214-row parser source, source generator/seeds, manifests, separate 54 audit, AB0/BB0 review, 25 addition CSV and 21 syllabus-source rows reviewed.
- **B0 decision:** HISTORICAL SOURCE-RECOVERY DELIVERABLE **COMPLETED WITH QUALIFICATIONS**. Recovered historical 214-row parser register exactly reconciles to all 214 current `origin=corpus` records by host, slug, name, entry/source_url and lifecycle status. Fourteen core extracted files independently matched SHA-256 in the recovery source manifest. The original 443 MB workspace archive is not in the handoff, so its whole-archive checksum/CRC remains manifest-reported, not independently rechecked.
- **B0 boundary:** this closes the missing historical source-artifact recovery task only. It does not close global G-02 or CF-M5-07. Outstanding: 13 family + 2 listing adjudications; 19 literal old-parser/M5-family label differences (separate denominator); seven historical/current public-label differences; M5-FA-023 MAKAUT/Murshidabad identity conflict; 214-host current reader-family/route mapping. No canonical parser/family/host/source_url edits were made.
- **54-row audit:** exact 54/54 slug match to current non-corpus records. It is not 54 verified sites: 31 named-no-URL rows have name evidence only and 19 development-authority rows have UDMA membership evidence only; the remaining four have individual partial evidence. Do not describe the 40 named-no-URL count as validated sites.
- **B1 additions:** 25 exact-host additions to the evidence inventory (22 district judiciary, two special courts, one WBKVIB). eCourts directory lists 25 courts including City Civil Court already in current corpus, leaving 24 new court hosts. Accepted for B1 discovery only; no canonical additions or current-vacancy claims.
- **B5 starter:** 21 public syllabus-source rows accepted as research leads only; they do not form a comprehensive syllabus corpus, and document session/version extraction is still required.
- **AB0/BB0:** retained as design/research only, not integrated or deployed. AB0 conflicts with the existing static export and B8 security/persistence boundaries; BB0 requires HTML/URL security hardening, complete integrity checks and view-consistency review before any public use.
- **CAG:** three previously referenced files remain missing; exact names were not provided. No substitutions created.
- **Current M5 package status:** B0 COMPLETED WITH QUALIFICATIONS; B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN/gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED. M5 remains NOT ACCEPTED; M6 remains CLOSED.
- **Next:** continue B1 senior-only, adding the 25 judiciary/Board sites to the discovery ledger and continuing only non-duplicative official populations. B2/B6 separately adjudicate the detailed identity/family/route crosswalk. No junior tasks.

## Latest verified update — 2026-11-26 (Senior Session 17)

- **Development branch HEAD at session start:** `6ee557a563fa951298172a3382d9b7dfa025c724`, read from the live Git ref.
- **New owner-supplied recovery URL:** https://8766-ibperpyuasgd8ztf6t0g6.e2b.app/research-recovery-20261124.zip. Owner supplied expected SHA-256 `0dc8db963532c53717b0b115c538870a1b69a2ade8bb3986b24050c7df4598a7` and described the archive as containing the 214-row historical corpus, separate 54-row audit, AB0/BB0 review, original ZIPs, 25 candidate additions and syllabus research.
- **Retrieval outcome:** shell curl failed with DNS resolution error (curl exit 6: could not resolve host); direct container download failed; direct web fetch returned cache miss; exact-host search returned no results. No archive bytes or `SENIOR_REVIEW_PROMPT.md` were received. The expected SHA-256 is **not verified**; no unzip or content review occurred.
- **B0 decision:** remains **BLOCKED — owner-reported package inaccessible / not yet reviewed**. This is an access limitation, not a negative finding about the junior's work. Do not infer the 54-row audit's validated numerator from the owner's estimate, or promote the 214 corpus, 25 additions, AB0/BB0 or syllabus material before inspection. Three previously reported missing CAG files remain unresolved unless present in the actual archive.
- **Population boundaries:** retain 268 current authority identities, 145 historical P4 hosts and 62 reconstructed P4-derived assignments as distinct. The claimed 214, 54 and 25 package populations remain unverified and distinct.
- **No canonical changes:** no authority/host/source_url/identity/family/role/alias, exam/syllabus, reader/parser, application, database, migration or deployment changes. No tests were run; no junior task/rework was issued.
- **M5 status unchanged:** B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN/gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next owner action:** attach the exact `research-recovery-20261124.zip` directly in chat (plus `SENIOR_REVIEW_PROMPT.md` only if separate). Senior will verify the provided checksum and archive integrity before reviewing contents.

## Latest verified update — 2026-11-26 (Senior Session 16)

- **Development HEAD at Session 16 start:** `ebd789039da8d156bdf23fa5004d9aef6dc35b05` on `jobs/m5-primary-recovery`.
- **Owner-reported B0 package:** `/var/tmp/apexia_scratch/junior-J-SOURCE-003/docs/project-control/evidence/research-recovery-20261124.zip`; reportedly contains 214-row historical recovery, a separate 54-row audit, AB0/BB0 review, original ZIPs, 25 candidate additions and syllabus research. The exact path and archive are not mounted or available through this session's conversation Files or Library. `SENIOR_REVIEW_PROMPT.md` is also unavailable.
- **Older Library package checked:** `APEXIA_M5_RECONCILIATION_PACKAGE.zip` is a distinct 40,883-byte archive containing a 37 KB five-commit `jobs/m5-readers` documentation delta bundle. Its head commit `1c7276b...` changes only three `docs/m5` documentation files; the original 214-row file and crosswalk artifacts are absent at that ref. It is not the newly reported research-recovery package and is not a B0 substitute.
- **B0 decision:** BLOCKED pending delivery and provenance review of the actual new package. This is an access limitation, not a negative finding about the junior's work. Keep 214 recovery, 54 audit, AB0/BB0, 25 additions and syllabus research as distinct populations. Three missing CAG files remain missing and must not be fabricated.
- **No B0 promotion:** no artifact was copied, merged, uploaded or accepted; no canonical authority, P4 assignment, family, source_url, alias, role, exam or syllabus record changed.
- **Other M5 state unchanged:** B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN/gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next owner action:** attach the exact `research-recovery-20261124.zip` in the chat (and `SENIOR_REVIEW_PROMPT.md` separately if it is not inside the ZIP). Senior review then begins with archive hash and full inventory before row-level adjudication.

## Latest verified update — 2026-11-26 (Senior Session 15)

- **Starting verified development HEAD:** `jobs/m5-primary-recovery` at `80f72b1696f0e15dc5be214ce3255e75bb8814e5`.
- **B1 Batch 02:** WBSCHE's six universities under departmental purview (BCKV, WBUAFS, WBNUJS, UBKV, WBUHS, Aliah) are all absent from the current 268-row authority corpus. First-party recruitment/employment routes are verified or partially verified for all six; source and domain limitations are documented in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md`.
- **High-priority B2 conflict:** `M5-FA-023` maps `msduniv.ac.in` to MAKAUT, but an official Murshidabad University PDF on that domain identifies Murshidabad University. Current corpus separately has `makaut` and `murshidabad-university` rows without host/source URL, plus a MAKAUT-labelled `msduniv-ac-in` row. MAKAUT's first-party site is `makautwb.ac.in`. Conflict record: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`.
- **B0 audit correction:** the 62/268 slug matches previously reported are syntactic only, not validated real-world identity; M5-FA-023 is a known mismatch. The B0 recovery audit now has an addendum.
- **No canonical changes:** no authority JSON, P4 assignment, host, family, source_url, alias or role changed. No app/reader/parser/DB/migration change.
- **M5 status:** B0 BLOCKED; B1 OPEN / IN PROGRESS; B2 OPEN with high-priority identity conflict; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN and gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next:** continue B1 source-universe discovery in further statutory/departmental populations and keep B2 conflicts in the evidence register; do not force reconciliation until B0 is resolved.

## Latest verified update — 2026-11-26 (Senior Session 14)

- **Starting verified development HEAD:** `jobs/m5-primary-recovery` at `7fdcb7c9b130ac23b3b74ed4c1308f1f9f3b9a1e`. B1 evidence/control-record commits after this SHA are documentation-only; next session must read the live ref.
- **B1 Batch 01:** WBSCHE's official directory lists 31 State Universities, matching the 31 current Apexia `state university` records. Twenty-eight have `source_url = null`; three already have source URLs. All 31 directory-linked candidates are documented in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md`.
- **Recruitment-route findings:** CBPBU and Hindi University first-party recruitment pages verified; current RRGU site has Career/employment notices; Bankura, Jadavpur and Darjeeling Hills have partial recruitment evidence. Alipurduar and DDU expose recruitment navigation but detailed routes remain unverified.
- **Source-integrity warnings:** WBSCHE's RRGU link `rrgu.org` currently serves unrelated spam-like content; do not use. The existing `ranirashmonigreenuniversity.ac.in` is the current first-party candidate. Jadavpur (`jaduniv.ac.in` vs `jadavpuruniversity.in`) and Darjeeling Hills (`dhuniv.in` vs `dhu.edu.in`) domain relationships remain unresolved. Hindi University's legacy `.org.in` site cross-links to current `.ac.in` recruitment content.
- **Population boundaries:** WBSCHE separately lists 11 private universities, one deemed university and six under departmental purview. These are not part of the 31-state-university denominator; six departmental universities are the next B1 batch.
- **No canonical edits:** no source_url, host, alias, role, family or exam-conducting field changed. Directory links are candidates/evidence, not automatic canonical updates.
- **M5 status:** B0 BLOCKED; B1 OPEN / IN PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN and gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next:** B1 Batch 02 — six universities under departmental purview; reconcile against the 268-row corpus and keep this population separate from the 31 state universities. Continue senior-only; no junior tasks.

## Latest verified update — 2026-11-26 (Senior Session 13)

- **Starting verified development HEAD:** `jobs/m5-primary-recovery` at `65e85f341ff9f808dc6dc26e37f4f76798256495`. B0 recovery audit and control-record commits after that SHA are documentation/evidence-only; each new session must read the live branch ref before work.
- **B0 result:** BLOCKED. Senior scanned all 19 reachable GitHub branch trees (all untruncated); the original `data/authorities.json` (214 parser records), `crosswalk_v2`, `family_reconciliation`, `adjudication_register`, `db_watch_config`, `host_profiles`, and Git bundle/pack artifacts were not found. The reported `jobs/m5-readers` branch is absent; the M5 progress report describes its local recovery chain as unpushed.
- **Surviving populations:** current `public/data/jobs/authorities.json` has 268 records and no parser field; P4 has 145 historical hosts; `M5_FAMILY_ASSIGNMENTS.csv` has 62 P4-derived assignments, 62 unique authority slugs that match the 268 corpus, and no authority_id/corpus_id. The 62-row register is not a substitute for the 214 crosswalk.
- **B0 decision:** no replacement was created. B0 remains blocked pending original provenance or explicit owner approval for a separately labelled 214-row replacement with every conflict visible. The M5 progress report's Option B is a 62-assignment reconstruction, not replacement of the 214 source.
- **B1:** continue senior-only official-source discovery independently; J-SOURCE-003 is one accepted E051 directory slice, not source-universe closure.
- **B2:** remains OPEN; global 268/145/62 reconciliation cannot close while B0 is unresolved.
- **M5 status:** B0 BLOCKED; B1 OPEN / IN PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN and gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Evidence:** `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md`. No canonical data, family assignment, application, reader/parser, database or migration changes in this sprint.
- **Next:** begin the next B1 source-universe discovery batch using official directories and direct authority sources; keep the candidate inventory separate from canonical data.

## Latest verified update — 2026-11-26 (Senior Session 12)

- **Verified development branch / HEAD:** `jobs/m5-primary-recovery` at `56d85cd127a41dfea307d94be6c065db01cd7056`, verified after PR #5 merge and before this control-record synchronization.
- **J-SOURCE-003:** PR #5 merged at `56d85cd127a41dfea307d94be6c065db01cd7056`; accepted with qualifications for the 18 direct IGOD E051 Statutory / Autonomous Bodies entries only. Senior review: `docs/project-control/evidence/J-SOURCE-003/SENIOR_REVIEW.md`.
- **Independent checks:** exact 18-column CSV, 18 rows, 18 unique names; all nine capture SHA-256 references match; manifest denominator/outcomes reconcile; all five referenced corpus slugs exist. No canonical data changed.
- **Senior source follow-up:** separate browser/search checks recovered route evidence for Jalpaiguri, Barasat, Bidhannagar, Murshidabad, KMDA, West Bengal Police, Kolkata Police, Purba Medinipur Police, ADDA, IPGME&R, M. R. Bangur Hospital and NKDA. These are supplemental observations, not raw capture files. The original 12 tool errors remain recorded as unresolved; the unlinked Veterinary Council entry remains unlinked.
- **NKDA adjudication:** the first-party NKDA site explicitly identifies New Town Kolkata Development Authority; the existing corpus candidate is treated as the same identity for future B2 reconciliation. No canonical host or family assignment was made.
- **Owner direction:** senior-only execution for B0–B8. No further junior assignments or rework tasks are to be issued. Existing junior submissions remain historical evidence and are accepted only after senior review.
- **M5 package status:** B0 BLOCKED; B1 OPEN / IN PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN and gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED. M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
- **B0 constraint:** original 214-authority parser/family crosswalk or sanitized Git bundle remains unrecovered. No owner-approved replacement method is recorded. Keep 268 authority identities, 145 P4 hosts and 62 reconstructed assignments distinct.
- **Cloudflare:** PR bot reported a successful preview for junior head `ce08d932...`; no status checks were returned for merge SHA `56d85cd...`. Post-merge build and production deployment are not verified or claimed.
- **Next senior sprint:** independently continue B0 original-artifact recovery and reconcile the historical references; if still unavailable, retain BLOCKED and proceed with B1/safe independent work without inventing a replacement.
- **Changes this sprint:** evidence PR merge and documentation/evidence continuity updates only; no app, reader/parser, database, migration or production changes; no application test suite run.


## Latest verified update — 2026-11-26 (Senior Session 10)

- **Verified development merge checkpoint:** `jobs/m5-primary-recovery` received J-SOURCE-002 PR #4 at merge commit `ddfc33119c7bf4c5dc5d22316a4944a926067172`; PR head was `ff782d6e5697e03a50f07d6ae75e19c516b416ee`, based on `59eb99052120d5fd9cf8aacbb11376bb45b88cb2`.
- **J-SOURCE-002:** ACCEPTED_WITH_QUALIFICATIONS for 21 direct IGOD Boards / Undertakings entries and the bounded archived WB Corporations/Boards cross-check only. The 21-row CSV and extracted JSON labels align 21/21. See `docs/project-control/evidence/J-SOURCE-002/SENIOR_REVIEW.md`. B1 remains OPEN; source-universe completeness is not established.
- **Senior identity finding:** WBIDC and WBIIDC are distinct. The archived WB directory row labelled WBIIDC but linked to `www.wbidc.com` remains conflicted. Do not merge identities or assign that link as a canonical host. The junior CSV remains an immutable submission snapshot; the senior addendum controls future reconciliation.
- **Other evidence boundaries:** WBTC portal and corporation host remain distinct pending B2; Sabooj Sathi remains a nested scheme child outside the 21 direct cards; three recruitment/notice findings are historical; 11 original destination failures are not negative findings. WBIIDC identity has separate senior browser evidence, but its recruitment role remains unreviewed.
- **Cloudflare:** PR branch preview for exact junior head `ff782d6...` reported SUCCESS at https://work-junior-m5-j-source-002.apexiawb.pages.dev. No status/workflow result was returned for merge commit `ddfc331...`; production is not verified or claimed.
- **B-package status remains:** B0 BLOCKED; B1 OPEN; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 OPEN but gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED.
- **B0 owner action:** no owner-approved replacement method is recorded. Recover the original 214-authority crosswalk/sanitized Git bundle or obtain explicit owner approval for a separately documented replacement plan. The 268, 145 and 62 populations remain distinct.
- **Legacy M5 A–P directive:** remains a carry-forward obligation; no unilateral scope reduction. M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
- **No implementation or production changes:** this session integrated evidence and updated documentation only. No canonical data, parser/reader code, app code, database, migration or production deployment changed.

## Latest verified update — 2026-11-26 (Senior Session 09)

- Verified live development branch `jobs/m5-primary-recovery` at HEAD `9aadc4be55508d1cceb81b0e65bf730b6f68601d`.
- Cloudflare Pages check on this exact HEAD is COMPLETED / SUCCESS (check run `139765201979`, completed `2026-11-26T07:45:20Z`): “Deployed successfully”. Commit preview: https://6cfc81fa.apexiawb.pages.dev ; branch preview: https://jobs-m5-primary-recovery.apexiawb.pages.dev . This is preview/build evidence only; production deployment and route-level smoke tests are not established.
- PR #1 remains OPEN / UNMERGED at audit head `55924701ece555411c59841dba9770cd59bc0558`; the audit branch remains untouched.
- J-SOURCE-001 remains accepted with qualifications for its bounded 53-department register only. J-SOURCE-002 remains READY on its existing branch at exact start SHA `8943cfb4f375066f7242d681bbcf06dee228958b`.
- B0 remains BLOCKED after fresh five-tree and Library/mounted-runtime searches. The original 214-authority crosswalk and cited preserved archive/Git bundle were not available. The 62-row P4 reconstruction is not a substitute.
- B1 continues; J-SOURCE-002 is independent of B0 and can proceed within its allowlist. B2 canonical adjudication remains gated by B0/B1 evidence.
- M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED. Supabase is not needed before B8; no database access or writes occurred.

# Apexia Jobs — Current State

## Latest verified update — 2026-11-26 (Senior Session 08)

- Verified development HEAD at session start: 8943cfb4f375066f7242d681bbcf06dee228958b on jobs/m5-primary-recovery. Re-read the live branch ref after this documentation commit and before any new task.
- Cloudflare Pages latest-head check on 8943cfb4 completed successfully (“Deployed successfully”). Commit preview: https://513bfe61.apexiawb.pages.dev; branch preview: https://jobs-m5-primary-recovery.apexiawb.pages.dev. Branch preview only; production not established.
- PR #1 remains OPEN / UNMERGED at audit head 55924701ece555411c59841dba9770cd59bc0558, based on 362ca5939d7d1e3e086837abc5cf0c3972450c0c; audit branch untouched.
- J-SOURCE-001 is ACCEPTED WITH QUALIFICATIONS for its 53-department register only, not the full source universe.
- B0 is BLOCKED: original 214-authority parser/family crosswalk was not recovered from inspected repository trees or accessible Library sources; referenced old workspace archive is unavailable in this runtime.
- B1 continues in bounded directory batches; J-SOURCE-002 is READY for IGOD Boards / Undertakings (21 results surfaced; junior must reproduce live count).
- B6: newer capture commits add evidence only; no new custom reader or end-to-end publication is certified.
- M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
- No M5 regression suite was run on 8943cfb4 in this session. Historical 211-test result remains tied to 5a63b1ec.
- Supabase is not needed yet; read-only deployed-schema inspection is required before B8. No database change is authorised.


**As of:** 2026-11-26  
**State:** M5 IN PROGRESS — NOT ACCEPTED  
**Control-centre bootstrap:** PR #2 MERGED; project-control centre is live on the development branch.

## Repository truth verified in this session

| Item | Verified state |
|---|---|
| Repository | `eduapexia-hub/apexia` (private) |
| Connected GitHub permission | Admin / maintain / push / pull confirmed |
| Default branch | `main` |
| Current development branch | `jobs/m5-primary-recovery` |
| Last automated M5 evidence-capture HEAD | `c9ae801533360a35e7af7c514c67ab5137b71501` |
| Last verified development HEAD before final bookkeeping sync | `557b8d70c61d059d982088e760301522544a7309` |
| Development HEAD at post-merge verification (before this documentation sync) | `a783d659443953086eeda0f5bfd82b35f5542788` |
| Development HEAD at J-SOURCE-001 review start | `ca71f78c3b49da2f2d092758afaf9aa3812ad66b` |
| PR #2 merge commit | `a783d659443953086eeda0f5bfd82b35f5542788` |
| Accepted M4 baseline / current main reference | `39f0929b5b389dfee6036e9c20e69b67d5449327` |
| Audit branch | `audit/m5-independent-dossier` |
| Audit PR | [PR #1](https://github.com/eduapexia-hub/apexia/pull/1), OPEN, UNMERGED |
| Audit PR head SHA | `55924701ece555411c59841dba9770cd59bc0558` |
| Audit PR base SHA | `362ca5939d7d1e3e086837abc5cf0c3972450c0c` |
| Audit dossier | `docs/audits/M5-independent-audit/` (17 files; documentation-only) |
| Project-control directory before bootstrap | `docs/project-control/` absent on development branch |
| Local working tree | NOT OBSERVABLE through remote GitHub inspection |

PR #1 remains OPEN and UNMERGED on `audit/m5-independent-dossier`; its historical base is `362ca5939d7d1e3e086837abc5cf0c3972450c0c`. PR #2 was merged documentation-only into the development branch. The audit branch and PR #1 were not changed or rebased. Use the actual PR #1 head SHA above when referring to the dossier.

## Current catalogue snapshot

| Dataset | Current verified shape | What it does not prove |
|---|---:|---|
| `public/data/jobs/authorities.json` | 268 authority identity rows; 268 unique slugs; 218 unique non-null hosts; 50 null hosts; 42 null `source_url` values | Exhaustive official recruitment source universe, current recruitment route or reader family |
| Historical P4 readiness | 145 host rows: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER | Current site health or full authority universe |
| `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` | 62 reconstructed P4-derived assignment rows | Authoritative crosswalk or 62 complete readers |
| `docs/f1/conducts_only.csv` / `publishes_only.csv` | 28 / 240 = 268 authority-role split | Complete exam inventory or proof that all publishes-only bodies publish recruitment notices |
| `public/data/jobs/exams.json` | 35 unique examination records; all 35 have `source_url: null` | Official exam provenance, exhaustive route list or verified syllabus |
| `docs/f1/syllabus_completeness.csv` | 35 exam rows; topics missing in the recorded corpus for 35/35; 17 PASS and 18 PARTIAL stage/subject checks | Official syllabus completeness |

Counts above were recomputed from the committed files at the verified HEAD or preserved from the audited P4 source record. Do not add unlike populations together.

## Engineering baseline

- Reader modules exist under `app/jobs/_watch/` and have deterministic offline tests under `app/jobs/_tests/m5/`.
- Four WordPress HTML profiles have evidence; three WordPress assignments remain non-reader/open dispositions.
- Five of 28 reconstructed custom assignments have source dispositions; no custom reader is verified end-to-end.
- WBCSC has a 15-item first-page parser but incomplete ASP.NET DataPager traversal; it remains PARTIAL and must not publish Stage 1 cards.
- Two NIC assignments have no demonstrated NIC-specific reader.
- Alipurduar sample count and Bankura declared-page-count evidence remain unresolved.
- The classifier is fail-safe but lacks an independently labelled representative real-notice sample and measured false-positive/false-negative performance.
- Stage 1/Stage 2 contracts are in memory. Deployed Supabase schema and migration state were not inspected. No approved M5 persistence contract is established.
- The latest recorded full offline test run is 211 tests on `5a63b1ec60efd0ba5731af57358a314fe0cf5a8`. The later development commits `362ca593...` and PR #2 merge `a783d659...` are documented as documentation-only; this does not replace the required full acceptance run on the final candidate SHA.
- Do not start M6.

## Work underway

1. Project-control centre established by merged PR #2; maintain its records and append-only archive.
2. Start independent official-source discovery and reconcile it with, not overwrite, the current 268 identity rows.
3. Recover or formally adjudicate the missing historical 214-authority parser/family crosswalk.
4. Build a separate source-linked competitive-examination inventory; preserve existing subject/stage strings as unverified research leads for the syllabus engine.
5. Continue reader-family, pagination, classifier and persistence blockers in dependency order.

## Immediate stop conditions

No canonical authority/exam data changes, public UI count changes, reader-family reassignment, DB schema changes, live writes, deployment or production merge from this bootstrap. The owner must review and merge the project-control PR for these records to become the authoritative development-branch control centre.


## Post-merge verification checkpoint — 2026-11-25

- PR #2: CLOSED / MERGED at 2026-11-25 14:06:36 UTC; merge commit `a783d659443953086eeda0f5bfd82b35f5542788`.
- The live `jobs/m5-primary-recovery` branch was independently listed at that exact SHA after merge.
- PR #2 changed 14 files (+1,028 / 0); its recorded scope is documentation-only.
- PR #1 remains OPEN / UNMERGED; its audit branch and content were not modified.
- This session's control-record synchronization is a further documentation-only commit. Always resolve the actual branch HEAD from GitHub before creating a task branch; the SHA above is the verified post-merge starting checkpoint, not a promise that later documentation commits do not exist.
- M5 remains NOT ACCEPTED; M6 remains CLOSED.



## J-SOURCE-001 review checkpoint — 2026-11-25

- Junior PR #3: https://github.com/eduapexia-hub/apexia/pull/3 — OPEN / UNMERGED at review.
- Submitted head: `d8d81ca330b8fc705f9474f4cbaf44aaf2969b8a`; base: `jobs/m5-primary-recovery@ca71f78c3b49da2f2d092758afaf9aa3812ad66b`.
- Senior outcome: **REWORK_REQUIRED — NOT ACCEPTED**. Detailed findings are recorded in PR #3 conversation comment 7168780934. Do not merge PR #3.
- The CSV's basic structure passed independent parsing (53 data rows, 18 columns, zero exact duplicate rows and valid enumerations). Evidence and interpretation did not pass.
- Material issues: false Chief Electoral Officer NO_MATCH against the base authority corpus; recruitment-role/issuer errors; blocked/no-page cases marked as NO_EVIDENCE; Wayback replay URLs placed in the canonical URL field; inconsistent WB-index reconciliation; inconsistent blocked-site breakdown; and current-tense language for a historical 2024 archive defacement capture.
- Rework is limited to the original three task paths. No canonical data, application, database, deployment or architecture change is authorised.
- PR #3 did not change the development branch. This session's project-control review record is committed separately with expected-HEAD protection.
- M5 remains NOT ACCEPTED; M6 remains CLOSED.



## J-SOURCE-001 corrected resubmission review — 2026-11-25

- PR #3 remains OPEN / UNMERGED; exact reviewed head `8a8e662adbabd3af00218b7019b1ba02c0ee2eb7`; base `jobs/m5-primary-recovery@0239c14c597f840345b99c860277a2b4395ecb97`; GitHub reports mergeable and exactly 3 changed files.
- Independent structural checks: 53 CSV data rows; 18 columns in every row; zero duplicate rows. Counts independently reproduced: match EXACT 34 / ALIAS 9 / AMBIGUOUS 5 / NO_MATCH 5; role NO_EVIDENCE 26 / ROLE_UNVERIFIED 22 / PUBLISHES 3 / DIRECT 2; evidence PARTIALLY_VERIFIED 30 / BLOCKED 17 / UNVERIFIED 3 / VERIFIED 2 / CONTRADICTED 1.
- Scope and first-round corrections substantially pass. All EXACT/ALIAS slugs exist in the base 268-row corpus.
- Senior outcome: **REWORK_REQUIRED — NOT ACCEPTED**. New material defects: Food Processing Industries and Horticulture is incorrectly described as absent from the 268-row corpus (base contains `wbfpih-gov-in`); A↔B crosswalk does not enumerate all 36 exact row correspondences despite claiming row-level completeness; nine ALIAS classifications lack sufficient first-party identity evidence for several blocked, unlinked, service-portal or archive-stub cases; PR description still contains first-submission SHA/counts/claims and outdated security wording.
- Detailed review posted to PR #3 comment [#7170111227](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7170111227). Do not merge PR #3.
- Rework remains confined to the original three task paths. PR body update is a PR metadata correction, not a fourth repository file. No canonical data/app/architecture/database/deployment changes authorised.
- M5 remains NOT ACCEPTED; M6 remains CLOSED.


## J-SOURCE-001 — accepted and merged checkpoint (2026-11-26)

- PR #3: [CLOSED / MERGED](https://github.com/eduapexia-hub/apexia/pull/3).
- Reviewed junior resubmission: `a64cb23860363abd62a551e3d98867dd57876695`; senior evidence-wording overlay: `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0`.
- PR merge commit: `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae`. Senior project-control synchronization was committed at `6a3ca1b589dd75eb9657d96634bc0bb390bcec1c`; a final read-back found that this first sync had used an earlier tree snapshot, so corrective commit `38a94c3c42389472e7326114a83caf5cae0df329` restored the reviewed CSV/README/JUNIOR_TASKS versions while retaining the control-centre updates. Verify the live branch HEAD before further work.
- PR #3 changed exactly three paths: the J-SOURCE-001 CSV, its evidence README and the J-SOURCE-001 task record in `JUNIOR_TASKS.md`. No application, canonical authority/exam/syllabus data, parser/reader, architecture, database, migration or deployment-configuration path changed.
- Senior decision: **J-SOURCE-001 ACCEPTED WITH QUALIFICATIONS** as a bounded 53-IGOD-department discovery register. The task's match totals are EXACT 35 / ALIAS 7 / AMBIGUOUS 7 / NO_MATCH 4; role totals are NO_EVIDENCE 30 / ROLE_UNVERIFIED 15 / PUBLISHES 5 / DIRECT 3 / CONDUCTS 0; evidence totals are PARTIALLY_VERIFIED 37 / BLOCKED 10 / UNVERIFIED 3 / VERIFIED 2 / CONTRADICTED 1. Eight recruitment routes are recorded.
- The 49-entry WB index A to 54-entry WB index B crosswalk is row-level (36 exact, 9 label variants, 3 splits, 1 label/scope difference; two B-only entries). Food Processing Industries and Horticulture is present in the 268-row corpus as `wbfpih-gov-in`, appears in both WB indexes and is absent from IGOD; it is not a corpus gap.
- Senior overlay bounds CID to the 2026-09-11 archived notice evidence (current live availability unverified) and marks the issuer/employer of the 2026 image-only S&T&BT Project Fellow PDF UNVERIFIED. The separate 2023 JRF/SRF notice is not used to attribute the 2026 PDF.
- Four NO_MATCH candidates are research findings only and are not approved for canonical additions. Two IGOD entries remain unlinked/AMBIGUOUS. Ten rows remain BLOCKED, three UNVERIFIED; Minorities Affairs' compromised 2024 archive observation remains time-bounded; Finance CDX evidence and the SUDA-linked PDF remain follow-ups. This task does not prove the full West Bengal source universe or adjudicate competitive examinations.
- The junior reports all four README validator suites passing. The senior independently fetched and parsed the CSV: 53 rows, 18 columns per row, no duplicate rows, expected partition totals reproduced, no stray whitespace, no excerpt ellipses and only absolute HTTPS route URLs. The senior inspected the crosswalk and corpus comparison. The raw 60-file capture bundle was not included in GitHub, so the senior did not independently byte-verify all 39 quotations against that local bundle.
- Owner-provided Cloudflare log for commit `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0` showed `npm run build` failed before compilation because `/opt/buildhome/repo/package.json` was absent. Git history traced this to project-control commit `7ba45ffb`, which truncated the development tree from 3,703 entries at parent `0239c14c` to 11 documentation entries and removed the whole application/build tree. Senior restored the full intact project tree and current project-control files in `858688166dc12d9c9418cc809422f5a920951f14`. Cloudflare Pages then **PASSED** on that recovery commit. Three automated M5 capture commits followed (`31b756d`, `2f77228`, `c9ae801`), adding BMC, custom-host and WordPress captures. Latest branch head `c9ae801` has a new Cloudflare Pages check IN_PROGRESS; PC-B-008 remains open only for that latest-head confirmation.
- **M5 remains IN PROGRESS — NOT ACCEPTED. M6 remains CLOSED.** J-SOURCE-001 acceptance is not milestone acceptance.

## Next project-control priorities after J-SOURCE-001

1. Continue the broader state-source universe beyond the 53 IGOD department entries: boards, commissions, corporations, societies, universities, local bodies and other statutory/public bodies must remain separate categories with explicit denominators. Keep the central-government-in-West-Bengal scope as a separate lane until the owner sets the boundary.
2. Senior-led recovery of the original 214-authority parser/family crosswalk, then reconcile that evidence against the distinct 268 authority identities, 145 historical P4 hosts and 62 reconstructed M5 assignments. No forced arithmetic or parser-family decisions from target counts.
3. Keep the official competitive-exam inventory and official syllabus extraction as separate evidence workstreams; the 53-department register does not establish either one.
4. Confirm the latest-head Cloudflare Pages check for `c9ae801533360a35e7af7c514c67ab5137b71501` completes successfully after the automated M5 capture commits. The original missing-package cause is resolved and the recovery commit passed.


## Cloudflare root-cause, recovery and post-recovery automation — 2026-11-26

- **Owner-uploaded log:** `apexiawb.3bd99592-bf61-4bb3-a0ad-c6238d867ba9.log.txt`. Cloudflare successfully cloned commit `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0`, ran `npm run build` at repository root and failed with npm ENOENT for `/opt/buildhome/repo/package.json`; no Next.js compile began.
- **Root cause:** senior project-control commit `7ba45ffb681274c33c03ea5b232cf0dc980c4703`, parent `0239c14c597f840345b99c860277a2b4395ecb97`, removed the application/build tree. Parent had 3,703 entries; child had 11 entries under `docs/project-control`. This predates PR #3; PR #3 itself changed only three documentation/evidence paths. The Cloudflare root/build setting was not the root cause.
- **Recovery:** commit `858688166dc12d9c9418cc809422f5a920951f14` restored the complete 3,703-entry tree from `0239c14c` and overlaid the latest project-control/evidence files; tree had 3,708 entries, 209 app files and 40 component files. Root `package.json`, lockfile, Next config and Wrangler config were present. Comparison to `0239c14c` showed only project-control/evidence paths changed.
- **Cloudflare verification:** Cloudflare Pages check on recovery commit `858688166dc12d9c9418cc809422f5a920951f14` completed **SUCCESS** at 2026-11-25 20:05:57Z. Python-reader check and three capture checks also completed SUCCESS.
- **Automated M5 evidence commits after recovery:** `31b756d697f177649cda2f92e04b21a0a748569d` captured Bidhannagar Municipal Corporation (run 45691273613); `2f77228c4f647cf16b56bfe9b9afc61a2b02763c` captured four custom-host listing sources (run 45691273691); `c9ae801533360a35e7af7c514c67ab5137b71501` added WordPress host source captures (run 45691273663). These are evidence-capture commits, not application-code edits.
- **Current head:** `c9ae801533360a35e7af7c514c67ab5137b71501`; latest Cloudflare Pages check is IN_PROGRESS. Verify the latest head before calling PC-B-008 closed.
- **Supabase:** not needed for this Cloudflare repair. It is required before WP-M5.6 persistence, which remains blocked pending read-only deployed schema/migration inventory plus owner-approved Stage 1/Stage 2 contract. Supabase OAuth integration is available but was not connected in this session. Connect it before WP-M5.6, preferably read-only/least privilege; connection alone never authorises writes.


## Senior Session 09 verification — 2026-11-26

- Exact development HEAD: `9aadc4be55508d1cceb81b0e65bf730b6f68601d`; Cloudflare Pages check run `139765201979` SUCCESS with commit and branch preview URLs recorded above.
- B0 search results: no original crosswalk found in five recursively inspected Git trees; related in-tree materials are the 268-row current catalogue and explicitly reconstructed 62-row M5/P4 files. The referenced local workspace archive and original Git bundle were unavailable in this runtime and were not found in the connected Library search.
- Owner input needed for B0: original `data/authorities.json` / sanitised object archive, or explicit approval to prepare a replacement-crosswalk plan.
- J-SOURCE-002 remains READY; its branch is unchanged at `8943cfb4f375066f7242d681bbcf06dee228958b` and it is independent of B0. Await owner-issued junior prompt and then senior review of its submission.


## B1 / R1 — Senior Session 21 update (2026-11-27)

- B1.1–B1.6 evidence stages completed; consolidated 495 source observations (154 prior accepted, 232 new candidates, 105 secondary IGOD observations, four PEIR minority-share JVs).
- B1/R1 remains PARTIAL / OPEN. PC-B-001 remains OPEN due 26 IGOD results not individually enumerated, dynamic Panchayat Samiti/Gram Panchayat selectors, non-exhaustive PSU index and 186 primary +44 secondary unresolved identity crosswalks.
- PC-B-005 remains an owner decision: whether to include central-government employers/institutions located in or recruiting for West Bengal.
- No canonical authority JSON or application code changes. B2/CF-M5-07 remains OPEN; M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.

## Senior Session 25 — B2 continuation and corrected route audit (2026-11-27)

B2 remains IN_PROGRESS on the existing senior branch `senior/m5-b2-identity-reconciliation-2026-11-27` and draft PR #10. Independent senior rechecks validate 268/268 unique canonical slugs, 214/214 historical key-field matches (blank/null normalized), 54/54 non-corpus rows against the B0 audit, 145/145 P4 host-to-canonical mappings, and 62/62 M5 assignment slug/host/name concordance. All 62 assignments are the P4 LIST-PARSEABLE subset; 83 P4 rows are other readiness states.

Session 25 found 46 unique B1 candidate matches mapped to 51 canonical associations; five candidates map to two canonical rows each. The five multi-match cases have separate role/host dispositions; no canonical rows were merged. 186 primary and 44 secondary unmatched observations remain carry-forward. The 24 alias/shared-host groups have row-level B2 synthesis (19 high, four medium, one low).

**Route-difference correction:** 44 route rows normalize to 36 different, one equivalent, and seven missing-current-route. The Session 24 '43 normalized' summary is superseded. Independent recheck matches the register status on all 44 rows.

Conflict 001 is now high-confidence: `msduniv.ac.in` is a current Murshidabad University host and `General-notice.aspx` is a recruitment-notice route candidate; MAKAUT is at `makautwb.ac.in`. M5-FA-023 is misattributed and its Results-notice route is not a recruitment index. Canonical changes remain deferred; original rows/hosts/history must be preserved.

Seven public-label adjudications remain in the existing register; WBPSC migration and two WBBPE legacy discontinuations are confirmed, wbbeprimary.org remains unverified, WBSSC old host is exam-specific, wbmsc.com is current official, and hmcgov.in is likely legacy with formal migration proof absent.

The exact 13 family + 2 listing dispute IDs/definitions remain unrecovered. No canonical data, application, reader, DB, schema/migration, Cloudflare or production changes. No tests/build/deployment claimed. No junior involvement. B3 not started; M5 NOT ACCEPTED; M6 CLOSED.

## B2 continuation checkpoint — Senior Session 26 (2026-11-27)
- Recovered Sessions 24–25 and rechecked the two B0 non-corpus hostless WB-REC route members. High Court/district judiciary: official High Court recruitment index and Purba Medinipur district court page support a distributed recruitment route; candidate host families identified, district-specific route/application remains variable. WBPHIDCL: official indexed host/recruitment/news content identifies `wbphidcl.com` and recruitment advertisement 03/2025 flow; direct fetch timed out/HTTP 500. Evidence is in `B2_HOSTLESS_TWO_ROUTE_SOURCE_RECHECK.csv`.
- These are candidate host/route findings, not canonical host/source URL promotions. Direct captures and route ownership verification remain open. B2 stays IN_PROGRESS; no app/canonical/reader/database changes; B3 not started; M6 closed.


### Session 27 independent audit and historical recovery availability correction

- Independent quote-aware parse of ten B2 CSV registers: row counts 268/214/54/145/62/44/70/50/24/5; all tested primary keys unique (0 duplicate keys).
- Independent field checks: historic host/name/normalized URL/status 214/214; historic public labels 207/214; P4 host 145/145; M5 assignment slug/host/name 62/62 each; route recheck/register status 44/44. Discrepancies: 19 taxonomy, 44 routes, 7 labels; route outcomes 36 normalized-different, 1 equivalent, 7 missing-current-route. Hostless: 28 university directory candidates, 20 B1 candidate associations, 2 unmapped.
- Fresh branch-tree inspection found the preserved historical recovery package at `evidence/research-recovery-20261124/01_B0_historical_recovery/` including the historical 214 register and B0 handoff. Prior “package unavailable” notes are superseded for availability, but the recovered coarse parser register does not recover original 13 family + 2 listing IDs/definitions.
- Audit record: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION27_INDEPENDENT_CSV_INTEGRITY_AUDIT.md`. Session-level audit; no repository-local validator, CI, application build, reader runtime, pagination, deployment or production checks executed. B2 remains IN_PROGRESS; B3 not started; M6 closed.

### Session 27 — WBBPE extra-host recheck
- Official 2025 WBBPE migration notice confirms `wbbpe.org` and `wbbprimaryeducation.org` were to be discontinued/replaced by `wbbpe.wb.gov.in`. Additional indexed/opened content was observed at `wbbeprimary.org` and `wbbprimary.org`; their domains are not named in the notice and no current first-party link/redirect/ownership proof was established. They are recorded as unverified duplicate-content/lookalike candidates with a possible stale mirror/impersonation risk flag (not a fraud allegation). Do not present as official/apply hosts. Alias row B1-ALIAS-001 updated; no canonical field promoted.
- Evidence note: `B2_WBBPE_LOOKALIKE_HOST_RECHECK_SESSION27.md`.

### Session 27 — HMC current-host/recruitment route recheck
- Howrah District official services/public-utility pages link to `myhmc.in`; an HMC-issued Health Officer recruitment corrigendum hosted on `myhmc.in` further confirms the current recruitment/notice role. `hmcgov.in` lifecycle/redirect/formal migration remains unverified. Public-label disposition remains qualified: current host verified, legacy domain relationship MEDIUM. Evidence note `B2_HMC_CURRENT_HOST_ROUTE_RECHECK_SESSION27.md`; no canonical change.

### Session 27 — university route and host alias rechecks
- Rechecked five universities: Jadavpur dedicated recruitment archive verified; Sanskrit College recruitment items on first-party homepage (dedicated route not captured, partial); DHU first-party notices recruitment verified; SRMUJ first-party recruitment evidence on `srcmujhargram.ac.in` with alias relationship to directory-linked `srcmuj.org` unresolved; Dakshin Dinajpur University indexed Recruitment nav label but direct capture did not expose route/content, remains open.
- University route register tally supersedes earlier 13 verified/1 partial/13 open: 16 direct-route verified (one with host qualification), 2 partial, 9 open, 1 integrity concern. Note `B2_UNIVERSITY_ROUTE_RECHECK_SESSION27.md`; no canonical host promotion.

## Senior Session 28 — B2 final audit and acceptance disposition (2026-11-27)
- Twenty B2 CSV registers (1,756 rows) independently quote-aware parsed; expected row counts, consistent widths, nonblank designated keys and unique keys passed with zero failures. Field checks: historic host/name/normalized URL/status 214/214; public labels 207/214; P4 host 145/145; assignment slug/host/name 62/62; route register 44/44. Discrepancies 19 family/44 route/7 public label; route statuses 36 normalized-different, 1 equivalent, 7 no-current-route; hostless partition 28 directory candidates, 20 B1 candidate links, 2 neither. Report/script added; Python script not locally executed.
- Bounded recovery search across current/earlier B2 files, control/session records, audit dossier and Library did not recover original 13-family + 2-listing dispute IDs/definitions. No guessed mapping or waiver.
- **B2 closeout package completed, formal B2 acceptance withheld.** B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 not ready/not started; M6 closed. No owner-accepted exceptions.
- No canonical/application/reader/DB/schema/migration/security/deployment/production changes. No juniors. PR #10 remains open draft/unmerged. See Session 28 report.


## Latest verified update — 2026-11-28 (Senior Session 53: B2-B task activation)

- B2-A remains ACCEPTED WITH QUALIFICATIONS for its inventory/recovery deliverable only.
- Live branch comparison confirms `senior/m5-b2-identity-reconciliation-2026-11-27` is at `3e5aa0eb21b86bd83d446639e23577bb4e14a5d4` before this control update, identical to that commit and 733 commits ahead of `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.
- Senior created isolated junior branch `work/junior-b2-B2-B-identity-family-evidence-2026-11-28` from exact start `3e5aa0eb21b86bd83d446639e23577bb4e14a5d4`.
- B2-B task packet is recorded in `JUNIOR_TASKS.md` and status is READY for evidence collection only. B2-B covers distinct 268/145/62/19 populations; 13+2 and 54 remain separate.
- PR #10 issue is OPEN. The latest branch-authority record identifies PR #10 as the sole B2 integration path, based on `jobs/m5-primary-recovery`; connector retrieval did not expose live PR head/base/draft fields, so those metadata must be rechecked in GitHub before any integration. No merge or retargeting.
- Junior's prior B2-A local working-tree state is not remotely observable. It must be preserved and reconciled using the exact recovery procedure in the B2-B packet before checkout/switch; no reset/clean/discard is authorised.
- B2 remains IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED. No canonical/application/reader/DB/security/deployment/production change.


## Latest verified update — 2026-11-28 (Senior Session 54: B2-B senior-only execution)
- Owner retired the junior-agent work structure and directed senior-only development. No junior agent, token, branch or approval dependency is used. Historical junior records remain for auditability only.
- B2-B evidence outputs are committed on the active senior branch: 268 identity rows, 145 P4-host rows, 62 assignment rows, 19 literal family-difference rows and 184 manifest entries, plus method/gaps, submission report and senior session report.
- Structural checks: 268/268 unique slugs (214 corpus + 54 non-corpus), 145/145 unique hosts, readiness 62/46/21/16, 62/62 unique assignments, 19/19 differences, 184 unique manifest IDs; no row-width defects, invalid status/readiness values, missing family keys or malformed nonblank URL fields. Six negative fixture probes rejected missing IDs, invalid status, malformed URL, unlinked evidence, hash mismatch and cross-population mismatch.
- B2-B ACCEPTED WITH QUALIFICATIONS as an evidence dossier only. The 214 historical rows are not current legal identity proof; 54 source reviews are prior evidence with qualifications; all-row fresh external fetch and new SHA-256 verification were not completed. Original 13+2 disputes remain unrecovered. M5-FA-023 remains high priority.
- PR #10 remains OPEN / DRAFT / UNMERGED; current head/base are rechecked in this session. B2 remains IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED. Stop before B2-C pending owner update.


## Latest verified update — 2026-11-28 (Senior Session 55: B2-C kickoff)

- Owner directed the senior to continue as sole developer/controller and begin B2-C after B2-B. No junior agent, token, branch or approval dependency used. Historical junior records remain preserved.
- Active branch remains `senior/m5-b2-identity-reconciliation-2026-11-27`; PR #10 remains the sole B2 integration path, OPEN / DRAFT / UNMERGED, based on `jobs/m5-primary-recovery`. Session55 implementation commits are on the active branch; reverify live PR head/base before every subsequent integration step.
- B2-C is IN_PROGRESS. Added 44-row route/pagination/lifecycle register, method/gaps report, offline validator, seven tests and read-only Actions workflow. 44/44 IDs; 30 prior evidence overlays; 14 baseline-only; 13 tool-level robots URL access errors recorded without HTTP status/body; zero route GETs claimed in this session; zero canonical/assignment changes.
- Initial B2-C CI run 46148535946 failed on WBSIDCL terminal-state mapping. Corrected run 46148577338 PASS on exact SHA `e2d617829dd41500a99427b6c108deb7db742a8a`, including validator and seven tests. Existing PR validation 46148581894 also PASS on that SHA. Failed run remains preserved.
- Route closure remains incomplete: Bankura pagination discrepancy OPEN; Alipurduar robots 204 OPEN; 21 historical robots-policy skips remain unknown/not fetched; 14 baseline-only routes remain to be worked; WBSETCL UI pagination untested; WBSIDCL terminal state is limited to captured listing; WBSSC archive completeness unproven; M5-FA-023 identity/host conflict held.
- No canonical, host, alias, route, assignment, family, parser, reader, application, DB, security, deployment, production or Supabase changes. No route GET or deployment performed.
- B2-A and B2-B accepted with qualifications as bounded deliverables only; B2-C not accepted; B2-D/E/G/H not started; B2-F blocked. B2 remains IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.


## Latest verified update — Senior Session 59: B2-E security and technical validation (2026-11-28)

- B2-D was verified as COMPLETE_WITH_QUALIFICATIONS under the owner-approved Option 2 bounded recovery disposition before B2-E began. Original 13+2 substantive dispute content remains unknown and is not replaced by the 19/44 populations.
- Implemented M5 reader security hardening: reject URL userinfo/malformed ports; normalize WordPress origin checks; reject cross-origin intermediate redirects; constrain REST base paths and page bounds; suppress raw exception messages. Added 11 focused B2-E tests.
- Exact candidate 9a027855c7c98dc3de0a01ee4f0aef61dbe9e440 passed Actions run 46157736831: B2-E validator, compileall, full M5 suite 291/291, B2-C validator + 10 tests, B2-D source audit + 8 tests, replacement validator 15/15 + 5 tests. Production-only npm audit returned 0 vulnerabilities at the high threshold.
- Full npm audit found 8 development-toolchain advisories (1 moderate, 7 high) in the Wrangler/Miniflare/Undici chain. A fix requires a major Wrangler 4 upgrade; no forced upgrade was applied. SEC-B2E-001 remains OPEN for owner and B2-G review.
- B2-E is COMPLETE_WITH_QUALIFICATIONS as a bounded offline security/technical deliverable. No full app build, live runtime, Supabase/RLS, database, deployment or production operation was performed. No canonical/assignment/host/route/family data changed.
- B2-F, B2-G and B2-H remain NOT STARTED. B2 overall remains IN_PROGRESS / NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED. Await the owner's next explicit instruction; do not proceed to B2-F in this session.

- Post-evidence/control synchronization exact B2-E workflow run 46158309467 also passed on SHA 5765526d0b54713aa146dc9eafa0d442e2fb95b1, including the B2-E validator, 291 M5 tests, B2-C/D checks and dependency audit. Final Session59 relay-only commit c3b3a8b0702a9d4471beabafbe21fb535b903ae9 advances the branch with documentation only; no M5 code or tests changed after the validated candidate.
