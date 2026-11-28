# Senior Session 26 — B2F production security and persistence recheck

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior project controller / production security and persistence reviewer
- **Owner instruction:** Resume from Session 25, complete B2F including required Supabase work, preserve all eight recovered migrations, do not start B2G until B2F is formally sealed, and record the session.
- **Repository:** `eduapexia-hub/apexia`
- **Canonical development branch:** `jobs/m5-primary-recovery`
- **Canonical branch HEAD verified:** `271595d05963fc1414fd3edf3afd3d057475b30e`
- **Session branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Starting session-branch SHA:** `2d8c71fab4ba5115f881f5e86dfa915f7a6cd6e2`
- **Prior continuity PR:** [#11](https://github.com/eduapexia-hub/apexia/pull/11), draft/open, based on canonical development branch
- **Current B2F PR:** [#12](https://github.com/eduapexia-hub/apexia/pull/12), draft/open, stacked on PR #11
- **Production Supabase:** `apexia Project`, ref `grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY, PostgreSQL 17.11
- **Validation Supabase:** `apexia-b2f-validation`, ref `pvrkpqtajiitmogvorwz`, ACTIVE_HEALTHY, PostgreSQL 17.12

## 1. Decision

**B2F remains NOT SEALED. B2G remains BLOCKED.**

This session performed read-only production/validation rechecks and repository contract review. The evidence confirms that production still differs materially from the hardened validation candidate. No production or validation database changes were made. It would be unsafe to apply the validation SQL wholesale or to claim completion without a verified backup/restore/rollback path, real JWT tests and persistence read-back.

## 2. Context recovered

Read:
- Library master operating agreement `ApexJobMasterGPT.md` in full.
- Installed Supabase skill and its security / migration guidance.
- Session 24 report from PR #11.
- Session 25 report and eight recovered migration files from PR #12.
- Canonical `CURRENT_STATE.md`, `MASTER_ROADMAP.md`, `WORK_REGISTER.csv`, `ACCEPTANCE_GATES.md`, `BLOCKERS.md` and session archive index.
- `docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md`, `supabase/schema.sql`, `supabase/migrations/20261106_apexia_profile_role_guard.sql`, `supabase/migrations/20261106_owner_only_policy.sql`, and `supabase/step14_bridge_policies.sql`.

The canonical roadmap continues to define B2 as authority/host/route reconciliation and B3 as recruitment-role classification; it contains no B2F/B2G breakdown. The owner's current instruction establishes B2F as the active requested technical submilestone, but the crosswalk between this owner-directed B2F/B2G sequence and canonical B2/B3 still needs to be recorded without replacing the existing identity-reconciliation obligations.

## 3. GitHub and migration recovery status

- Canonical branch `jobs/m5-primary-recovery` is still at `271595d05963fc1414fd3edf3afd3d057475b30e`.
- PR #12 is still draft/open and mergeable; head is `2d8c71fab4ba5115f881f5e86dfa915f7a6cd6e2`. It is stacked on the Session 24 continuity branch / PR #11.
- PR #12 preserves eight SQL migration files under `supabase/migrations/` and `supabase/migrations/README-B2F-RECOVERY.md`. The previous Session 25 report states that each archived statement was compared to the validation migration ledger; this session rechecked the file inventory and the live ledger count, but did not independently recompute all eight full-file hashes.
- Validation `list_migrations` currently returns eight entries, versions `20261128183255` through `20261128185710`. Production `list_migrations` returns an empty list; a production migration history is not established.
- The first recovered migration is explicitly a schema-only reconstruction, not a historical migration chain. The security remediation files are validation-specific. **Do not replay these eight files wholesale on production.**
- PR #12 has a Cloudflare Pages branch preview comment for commit `2d8c71f`; that is a preview deployment only, not a production database migration or production release.

## 4. Production and validation database recheck (read-only)

### 4.1 Views and grants

Production has eight `jobs.*_public` views. Catalog inspection confirms:
- `security_invoker=true` is absent from all eight.
- `anon` and `authenticated` both have schema USAGE and SELECT on all eight views.
- The view definitions include internal columns: `authority_public` selects `contact` and `notes`; `notice_public` selects `memo`; `source_public` selects `watch_urls` and `parser`; `watch_public` selects `parser_family`, `methods`, `tls_profile`, `deep_links` and `district_path`.
- The underlying `jobs.authority` base table denies anon/authenticated table SELECT, so the SECURITY DEFINER view boundary is material; this is not merely an advisor-only warning.

Validation has 15 jobs views:
- All 15 have `security_invoker=true`.
- The seven `*_public_v2` views are SELECT-granted to anon/authenticated.
- The eight legacy `*_public` views are not SELECT-granted to anon/authenticated.
- The v2 views are the narrower public projection candidate; the legacy view definitions and compatibility consumers still need a deliberate migration plan before production change.

### 4.2 Functions

Production still has seven SECURITY DEFINER functions with EXECUTE granted to anon and authenticated:
- `jobs.search(q text)`
- `public.apexia_current_profile_role()`
- `public.handle_new_user()`
- `public.is_owner_admin()`
- `public.mail_sent_today()`
- `public.prevent_profile_role_escalation()`
- `public.push_sub_count()`

Some are trigger functions and are not ordinary PostgREST RPC call shapes; their inherited EXECUTE grants still need least-privilege cleanup, but they must not be confused with functions actually callable as normal RPC endpoints. `jobs.search` has a fixed search_path and intentionally returns a search projection; its role and compatibility requirements need explicit review. `apexia_current_profile_role` and `is_owner_admin` are used by existing authorization logic and cannot be blindly revoked or converted without replacement tests.

Production advisor also reports two mutable search paths: `jobs.bump_live_version()` and `public.touch_syllabus_map()`. Both are SECURITY INVOKER trigger functions, not the seven SECURITY DEFINER functions. Production also reports `pg_net` installed in `public`.

Validation's remaining SECURITY DEFINER helper is `public.is_owner_admin()`: anon EXECUTE is denied; authenticated and service_role EXECUTE are allowed. Its body checks the authenticated UID against the owner profile and its search_path is fixed. Preserve this as a reviewed exception only after JWT tests verify the owner boundary.

### 4.3 RLS policies and table grants

Both environments have RLS enabled on the inspected application tables, but grants and policy role scopes differ:
- Production grants anon/authenticated broad table privileges on many public application tables. RLS policies are intended to constrain row access; for example, `attempts` uses `auth.uid() = user_id`, but its policy role is `public` in production and `authenticated` in validation.
- Several production owner-write/read policies are scoped to `public` and call `is_owner_admin()`; validation scopes these to `authenticated`.
- Validation's 13 RLS-enabled/no-policy objects were checked in Session 25 and have no anon/authenticated SELECT/INSERT/UPDATE/DELETE table privileges. Production advisor reports 20 RLS-enabled/no-policy tables.
- These observations do **not** by themselves prove that a student can read another student's rows or that anon can mutate data; RLS predicates matter. The full JWT allow/deny matrix is still required before calling the boundary safe.

### 4.4 Advisors

Latest security advisor output:
- Production: 20 RLS-enabled/no-policy objects; 8 SECURITY DEFINER views; 2 mutable function search paths; extension in public (`pg_net`); 7 anon-callable and 7 authenticated-callable SECURITY DEFINER function findings; leaked-password protection warning.
- Validation: 13 RLS-enabled/no-policy objects (with client table privileges denied on all 13); 1 authenticated-callable SECURITY DEFINER helper (`is_owner_admin`); no SECURITY DEFINER view finding and no anon-callable SECURITY DEFINER function finding.

The no-policy INFO findings are not automatically vulnerabilities when client grants are absent. Each remains an explicit disposition item, not an instruction to create blanket policies.

## 5. Stage 1 / Stage 2 persistence review

The canonical repository document `docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md` explicitly states:
- Stage 1 and Stage 2 are currently in-memory Python contracts.
- Stage 1 carries verbatim source/capture provenance, attachments, reader limitations and immutable `card_sha256`.
- Stage 2 is additive enrichment linked to Stage 1 by checksum; it must not mutate Stage 1.
- `public.notifications_posts` is a published notice-card model, not the immutable Stage 1 capture store.
- `public.feed_items` is a legacy intake inbox; its `raw` JSON column is not an approved Stage 1 contract.
- The existing `feed-fetcher` does not persist the Python M5 Stage 1 card or Stage 2 enrichment.
- No approved Stage 1/Stage 2 persistence table contract, RLS boundary or write authorization exists in the canonical record.

Therefore no Stage 1/Stage 2 writes or read-back tests were attempted. Creating tables, repurposing `feed_items.raw`, or changing the Edge Function would exceed the currently documented approved contract. The gate requires an explicit schema/contract decision, idempotency and immutability rules, RLS design, disposable integration tests, and owner approval.

## 6. Backup, restore, rollback and JWT tests

- No verified off-site logical backup, integrity check, isolated restore, or rollback rehearsal is available in the repository/tool evidence.
- The connected Supabase tools available in this session do not expose a database dump/download operation or a safe disposable full-project restore rehearsal. No CLI shell is available through this session. The Supabase restore action is not a safe substitute for an isolated rehearsal.
- No paid PITR, paid compute or paid branch was enabled.
- No actual student/owner JWT integration test was run. The prior Session 25 synthetic SQL transaction was blocked by the safety gate before execution; no synthetic rows were written.
- SQL catalog role switching and privilege inspection are not substitutes for requests signed with real synthetic student and owner JWTs through the Data API.
- No production or validation DDL/DML, user data, auth user, storage object, credential, schema, deployment or configuration was changed.

## 7. Gate disposition

| Acceptance gate | Current disposition | Evidence / reason |
|---|---|---|
| Preserve eight recovered migrations | PASS WITH QUALIFICATION | Eight files present on PR #12; validation ledger returns eight. Production has no migration ledger; files are not production-ready. |
| Production security remediation | FAIL / OPEN | Eight exposed SECURITY DEFINER views and seven functions remain; mutable search paths and pg_net placement need reviewed remediation. |
| Backup, restore and rollback | BLOCKED | No verified off-site backup or isolated restore/rollback proof. |
| Student / owner JWT matrix | NOT VERIFIED | No real synthetic JWT/Data API tests; SQL role switching is insufficient. |
| Stage 1 / Stage 2 persistence read-back | BLOCKED | No approved persistence schema/contract or test writes. |
| Canonical M5 roadmap reconciliation | OPEN | Owner-directed B2F/B2G submilestones are not yet mapped into the canonical B2/B3 roadmap without altering identity work. |
| Final candidate regression and advisors | NOT COMPLETE | Security advisor recheck performed; full integration/regression suite not run on a production-ready candidate. |

## 8. Recommended next actions

1. Keep production unchanged until a verified off-site backup and isolated restore/rollback rehearsal exist.
2. Prepare a production-specific, additive remediation migration from the actual production catalog. Do not replay the validation schema snapshot. Preserve the app's current public read/search and owner operations with explicit compatibility tests.
3. Review each exposed view: either use a reduced, security-invoker public projection with explicit grants or restrict the legacy view and move clients to a reviewed v2 projection. Confirm all app consumers before revoking or changing view contracts.
4. Review each SECURITY DEFINER function individually. Remove public EXECUTE from trigger-only helpers; retain only the minimum required authenticated/service_role functions; keep owner checks and fixed search_path. Do not blindly revoke `is_owner_admin`, `apexia_current_profile_role` or public search functionality.
5. Fix the two mutable search_path warnings with reviewed, schema-qualified trigger-function definitions. Assess extension relocation separately because it can affect extension-owned objects.
6. Reconcile every RLS policy and table grant with anon/student/owner/service_role expectations. Test cross-user profile, attempts, follows and progress isolation, owner access, role escalation, published/draft content and RPCs with real JWTs.
7. Obtain an owner-approved Stage 1/Stage 2 persistence design; retain immutable Stage 1 checksum and additive Stage 2 linkage; do not repurpose `feed_items.raw`.
8. Add the B2F/B2G crosswalk to the canonical project-control records as owner-directed technical submilestones while preserving B2's existing identity/host/route work and B3's recruitment-role classification.
9. Re-run security/performance advisors and the complete acceptance suite against the exact candidate. Seal B2F only after every required gate passes and the owner accepts the evidence.

## 9. Handover

**B2F is NOT SEALED; B2G has not started.** The eight recovered migrations remain preserved on PR #12. Production and validation databases remain unchanged in this session. Immediate hard blockers are backup/restore/rollback proof, production-specific security remediation, real student/owner JWT tests, approved Stage 1/Stage 2 persistence and the canonical milestone crosswalk.

The next senior should begin from this report, Session 25 and the B2F migration recovery README; verify the branch/PR head before editing; preserve all eight migrations; and must not claim a production fix, persistence test or official seal without fresh evidence.
