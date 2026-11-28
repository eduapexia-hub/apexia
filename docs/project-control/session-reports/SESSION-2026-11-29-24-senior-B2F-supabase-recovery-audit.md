# Senior Session 24 — B2F Supabase recovery and independent audit

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior project controller / independent reviewer
- **Task:** Recover B2F handoff, verify GitHub and Supabase state, identify safe next actions; no schema changes or production writes.
- **Repository:** https://github.com/eduapexia-hub/apexia
- **Canonical branch inspected:** `jobs/m5-primary-recovery`
- **Verified starting SHA:** `271595d05963fc1414fd3edf3afd3d057475b30e`
- **Session evidence branch:** `senior/m5-b2f-supabase-audit-2026-11-29` (created from the verified starting SHA)
- **Ending SHA:** See the final archive commit on this session branch; this report and its index entry are committed there.

## Owner instruction and scope

The owner directed completion of B2F, including required Supabase work, with B2G held until B2F is formally sealed. The supplied prior-agent handoff claimed an isolated schema reconstruction, catalog parity, synthetic security tests and three remaining remediation findings. The owner also requires the ApexJobMasterGPT relay protocol.

No production mutation was performed in this session. Work was read-only investigation plus a documentation-only continuity branch.

## Context recovered

Read the complete Library file `ApexJobMasterGPT.md`, the Supabase installed skill, the project-control README, CURRENT_STATE, MASTER_ROADMAP, WORK_REGISTER, ACCEPTANCE_GATES, and the session archive README / latest indexed Session 23 report.

The protocol requires evidence-led verification, preservation of prior findings, exact branch/SHA tracking, separate append-only reports, owner approval for schema/security changes, and no production migration or live write without reviewed plan, backup and rollback.

## GitHub state verified

- Repository: `eduapexia-hub/apexia`; admin/push/maintain permissions available.
- Canonical development branch: `jobs/m5-primary-recovery`.
- Live branch HEAD: `271595d05963fc1414fd3edf3afd3d057475b30e`.
- HEAD commit message: `docs(control): record merged B1 qualified closeout and stop before B2`.
- The current project-control centre records B1 sealed COMPLETE WITH QUALIFICATIONS and B2 OPEN / NOT STARTED.
- WORK_REGISTER defines B2 as authority/host/route reconciliation (268 identities / 145 P4 hosts / 62 assignments), with B3 recruitment-role classification. It does not define B2F/B2G.
- Branch search found no B2F branch; PR search found no B2F pull request; repository code search found no B2F schema/migration match.
- The current repository tree contains the older Supabase schema/step SQL files but no B2F migration files corresponding to the validation project's migration ledger.
- This is a material control-plane discrepancy with the supplied B2F handoff. Do not silently rewrite the milestone taxonomy or treat uncommitted database DDL as repository-authoritative.

## Supabase environments verified

- Production `apexia Project`: ref `grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY, PostgreSQL 17.11.
- Validation `apexia-b2f-validation`: ref `pvrkpqtajiitmogvorwz`, ACTIVE_HEALTHY, PostgreSQL 17.12.
- Production migration listing is empty.
- Validation migration listing returned seven, while direct inspection of `supabase_migrations.schema_migrations` returned **eight** entries, from `20261128183255` through `20261128185710`. Treat the listing discrepancy as unresolved until reconciled.

## Database observations (read-only)

Application schemas contain 46 tables in each environment: 27 in `public` and 19 in `jobs`. The public schema has 286 columns in each. Validation has 44 public RLS policies versus 42 in production.

Production `jobs` schema: 8 views. Validation `jobs` schema: 15 views, comprising the original 8 plus 7 additional `*_public_v2` views. Validation's original views were changed to `security_invoker=true`; the seven v2 views project fewer fields and have explicit SELECT grants. Original views remain present but are not granted to anon (a direct anon-role query against `jobs.authority_public` failed with permission denied).

Production still has eight `jobs` views flagged by Supabase's security advisor as security-definer views. Production advisor also reports mutable function search_path and public-schema pg_net extension placement, among other findings.

Validation advisor still reports:
- 13 RLS-enabled tables without policies (including internal jobs tables and intentionally isolated operational tables; each requires explicit disposition, not blanket policy creation).
- One authenticated-callable SECURITY DEFINER helper: `public.is_owner_admin()`.
- Leaked-password protection disabled.
- Performance findings including 24 unindexed foreign keys and 14 unused indexes (not all are B2F blockers; review against expected workload).

Validation function definitions show `public.is_owner_admin()` remains SECURITY DEFINER and checks `auth.uid()` against the owner profile. The helper appears to be used by owner policies; its warning requires an explicit security review rather than blind revocation.

## Validation migration ledger recovered

Eight recorded migrations:
1. `b2f_schema_only_reconstruction_20261128`
2. `b2f_schema_acl_reconciliation_20261128`
3. `b2f_schema_acl_reconciliation_2_20261128`
4. `b2f_staging_security_remediation_20261128`
5. `b2f_staging_runtime_guard_fix_20261128`
6. `b2f_staging_invoker_functions_20261128`
7. `b2f_staging_rls_initplan_optimization_20261128`
8. `b2f_staging_jobs_sequence_revoke_20261128`

The schema reconstruction migration itself states that it is a **current schema snapshot, not a reconstructed historical migration chain**, and that it copied no rows, auth users, secrets, storage objects or provider data. The security remediation migration explicitly says it is for the isolated validation project only and is not approved for production. The SQL was recovered from the validation migration ledger, not from the canonical GitHub repository.

## Runtime probes performed

Actual SQL role switching was verified by checking `current_user` after `SET ROLE anon`.

On validation:
- anon SELECT on `jobs.authority_public_v2`: permitted; returned 0 rows in the current validation dataset.
- anon SELECT on legacy `jobs.authority_public`: denied.
- anon execution of `jobs.search(text)`: permitted; returned 0 rows for the probe.
- anon execution of `public.mail_sent_today()`: denied.
- anon execution of `public.push_sub_count()`: denied.

These probes correct/qualify the supplied prior handoff: the two operational count functions are no longer callable by anon in validation. They do not establish authenticated student/owner behaviour, service-role behaviour, or end-to-end Data API behaviour. The SQL tool uses postgres as its normal session identity; explicit role switching was used only for the anon probes. No student/admin JWT integration test or real service-role request was performed in this session.

## Findings and status

B2F is **NOT SEALED** on the evidence available.

Reasons:
1. B2F migration SQL and remediation source are absent from the canonical repository and no B2F PR/branch was found.
2. Production has not received the validation remediation; production still has the eight security-definer views flagged by advisors.
3. Validation is intentionally a schema-only snapshot, not a historical migration reconstruction; production's migration ledger is empty.
4. Validation has eight migration records in its internal ledger, but the Supabase migration-list tool returned seven.
5. Validation has seven extra v2 views compared with production; this is an intentional-looking security delta but is not yet reconciled to an approved application contract or repository source.
6. Full anon/student/admin/service-role runtime matrix, Stage 1/Stage 2 persistence write/read-back, backup/restore and rollback proof remain unverified in this session.
7. Security advisor findings require triage and documented disposition. No finding should be dismissed solely because it is INFO or because RLS is enabled.

## Actions actually performed

- Read the master protocol and Supabase skill.
- Inspected GitHub repository identity, permissions, canonical branch HEAD, current project-control records, session archive and current tree.
- Verified both Supabase projects and read-only table/migration catalogs.
- Queried catalog counts, view definitions, function definitions, RLS policies, object grants and function grants.
- Retrieved production and validation security/performance advisor findings.
- Recovered the validation migration SQL from `supabase_migrations.schema_migrations`.
- Ran the limited anon-role probes listed above.
- Created this isolated documentation branch from the verified canonical HEAD.
- No DDL, DML, production data change, schema change, deploy, restore, merge or credential action was performed.

## Next actions / prerequisites

1. Reconcile B2F/B2G milestone naming with the canonical project-control centre and record the owner's intended B2F scope without changing existing B2 identity-reconciliation records.
2. Recover every validation migration's exact SQL into versioned repository migration files on an isolated branch; independently review and diff against `supabase/schema.sql`, existing step migrations and live production catalogs.
3. Resolve the migration ledger count mismatch and generate a deterministic production-vs-validation object/ACL/policy/function/view diff.
4. Complete the security design for all 19 jobs tables, the eight legacy views and seven v2 views; document why each RLS-no-policy finding is safe or remediate it in validation.
5. Run actual anon, student, owner/admin and service-role integration tests with synthetic identities and explicit expected allow/deny assertions. Include published/draft content, own/other profile and attempt isolation, role escalation, operational RPCs and search.
6. Verify Stage 1 and Stage 2 persistence contracts, idempotency and read-back using approved synthetic data in validation only.
7. Obtain/verify a recoverable backup and demonstrate restore/rollback in an isolated environment before any production DDL.
8. Re-run advisors and all tests on the exact reviewed candidate. Only then prepare a production change plan and request any still-required owner approval.
9. Keep B2G blocked until B2F has complete evidence and a formal owner-authorised seal.

## Fresh-agent handoff

Start from this report and the current project-control records. Do not assume the prior agent's reported catalog parity is still true: the validation environment now has seven additional views, a different function security profile, and eight recorded migration entries. Do not apply the validation SQL to production. Production is unchanged by Session 24. B2F remains open; no B2G work is authorised by this report.
