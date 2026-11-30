# Senior Session 34 — independent review of validation security-remediation candidate

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / independent reviewer
- **Task/milestone:** Continue B2F production security compatibility analysis; independently review the existing validation-only security migration chain and revise the production remediation design.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Starting verified HEAD:** `7c4b46a5c69f9e1b169e6de4039fe37a11b75663`
- **Ending substantive-work checkpoint (revised plan + report creation):** `3140e8d2e914b2a4ab59ba1a8977b3f6f8d666bc`; subsequent commits update the archive index and control records.
- **PR:** #12, open/draft/unmerged, stacked on PR #11.

## 1. Work and evidence reviewed

Read the full master developer protocol, Session 33 report and current remediation plan. Reviewed the actual SQL in the five validation security migrations:
- `20261128184501_b2f_staging_security_remediation_20261128.sql`
- `20261128184614_b2f_staging_runtime_guard_fix_20261128.sql`
- `20261128184823_b2f_staging_invoker_functions_20261128.sql`
- `20261128185039_b2f_staging_rls_initplan_optimization_20261128.sql`
- `20261128185710_b2f_staging_jobs_sequence_revoke_20261128.sql`

Fresh read-only catalog snapshot and security advisor were obtained from validation project `pvrkpqtajiitmogvorwz`. Production project `grpljrehqhauydoxvgwx` was not modified.

## 2. Key correction to Session 33 recommendation

Session 33 proposed revoking all client access to Jobs views/base tables and the `jobs.search` RPC. The existing validation migration chain demonstrates a safer, more compatible target:
- old eight `*_public` views are SECURITY INVOKER but have no anon/auth SELECT;
- seven curated `*_public_v2` views are SECURITY INVOKER and client-readable;
- base-table grants are column-limited and exclude authority contact/notes, notice payload/signature and source watch/parser/egress/diagnostic fields;
- RLS policies restrict authority, published notices, enabled sources and public content;
- `jobs.search(text)` is SECURITY INVOKER and remains anon/auth callable with only curated base-column privileges;
- internal service-only tables and trigger functions have client execution/access removed.

Therefore, Session 33's broad revocation proposal is superseded. Use the validation chain as the primary design reference, but do not copy it verbatim to production.

## 3. Fresh validation security snapshot

### Views and base columns
- 15 Jobs views total: eight original legacy views and seven `*_public_v2` views.
- All 15 views have `security_invoker=true`.
- The eight legacy views deny anon/auth SELECT.
- The seven v2 views grant anon/auth SELECT.
- Column privileges are narrow:
  - authority.name allowed; authority.contact/notes denied;
  - job_notices.title allowed; payload/signature denied;
  - job_sources.name allowed; watch_urls/parser/egress/diag_detail denied;
  - jobs_live_version.version allowed.
- Jobs policies include authority filtering, published-notice filtering, enabled-source filtering and explicit public read for exam/post/register/register_member/vacancy.

### Functions
- `jobs.search(text)`: SECURITY INVOKER, anon/auth EXECUTE.
- `apexia_current_profile_role()`: SECURITY INVOKER, auth/service_role EXECUTE only.
- `is_owner_admin()`: SECURITY DEFINER, auth/service_role EXECUTE only; remains the owner-policy helper.
- `mail_sent_today()` and `push_sub_count()`: SECURITY INVOKER, auth/service_role EXECUTE only, explicit owner/service guard.
- `handle_new_user()` and `prevent_profile_role_escalation()`: SECURITY DEFINER trigger functions, no anon/auth/service_role EXECUTE. Their triggers remain attached in the catalog.

### Internal tables and default privileges
- `mail_log`, `push_log`, `push_subscriptions`: anon/auth table SELECT denied; service_role SELECT retained. Authenticated owner-count access is column-limited and protected by owner-only policies for mail_log and push_subscriptions.
- Jobs-schema default table/sequence ACLs are service_role-only in both production and validation.
- Validation postgres-owned public-schema default privileges have been narrowed to service_role. Supabase-managed `supabase_admin` defaults remain separately present and should not be altered blindly.

### Advisor
Fresh validation security advisor reports 15 INFO no-policy findings and one authenticated SECURITY DEFINER warning for `is_owner_admin()`; it reports no SECURITY DEFINER view errors and no anon SECURITY DEFINER function warning. The INFO findings are internal/service-only deny-by-default objects, not blanket policy defects.

## 4. Newly identified validation candidate defect

Validation policy `resources_public_read` still targets `anon, authenticated` and its predicate is `status = 'published' OR is_owner_admin()`, while anon EXECUTE on `is_owner_admin()` is revoked.

The validation `public.resources` table currently has **zero rows**, so the interaction has not been exercised with published/unpublished resource records. Do not assume SQL short-circuit evaluation makes it safe. Before any production port, split this policy into:
- anon: `status = 'published'` only;
- authenticated: `status = 'published' OR is_owner_admin()`.

Keep `resources_owner_write` authenticated-only. This session did not apply the correction or create fixtures.

## 5. Other compatibility correction

The validation chain retains `mail_sent_today()` and `push_sub_count()` for authenticated owner and service_role callers as guarded invoker functions. Session 33's suggestion to revoke all authenticated access to these count functions would be incompatible with this tested design. Do not revoke them without reviewing owner dashboard callers and their column-level RLS policies.

`jobs.search(text)` is also retained as SECURITY INVOKER; do not revoke it blindly. The static Jobs browser uses generated JSON, but a safe versioned RPC may be a compatibility surface for external/legacy consumers.

## 6. Work performed and safety boundary

- Read-only inspection of validation catalog, function ACLs, views, column privileges, RLS policies, default ACLs and current security advisor.
- Reviewed actual SQL migration contents in GitHub.
- Revised `docs/project-control/B2F_PRODUCTION_SECURITY_COMPATIBILITY_REMEDIATION_PLAN.md` to use the validation chain as primary design and document the resources policy defect.
- No production or validation DDL/DML, ACL, RLS, Auth, extension, setting or deployment changes.
- No synthetic users, resource fixtures, secrets, or sensitive user data were created/retrieved.

## 7. Next actions

1. Prepare a narrowly scoped validation-only migration to split `resources_public_read`, after the owner-authorised validation security-test scope is confirmed; test published/unpublished anon, student and owner access with real JWTs.
2. Verify trigger behaviour after direct EXECUTE revokes using synthetic validation identities/fixtures, without production writes.
3. Complete source-wide/external consumer inventory for `jobs.search`, v2 views, `push_sub_count()` and owner dashboard.
4. Reconcile exact production-to-validation differences and managed default ACLs.
5. Complete production backup/restore/rollback, full PostgREST/JWT tests and exact-SHA regression before any production remediation.
6. Obtain independent review and explicit owner approval.

**Disposition:** B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED. Production and validation unchanged in this session.

## 8. Handover

Session 33's broad revoke recommendation is superseded by the validation migration pattern. Start with this report and the revised plan. The validation candidate has curated invoker v2 views, column-level grants, RLS, invoker search/count functions and service-only internal tables. One important untested defect remains: `resources_public_read` calls the authenticated-only owner helper from an anon policy, and the validation resources table is empty. Fix/test that in validation before production port. Do not apply any migration to production.
