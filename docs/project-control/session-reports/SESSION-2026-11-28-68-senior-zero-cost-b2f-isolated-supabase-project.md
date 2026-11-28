# Senior Session 68 — Zero-cost isolated Supabase project provisioned for B2-F

- Date: 2026-11-28 (Asia/Kolkata)
- Scope: M5 / B2-F only. B2-G/H remain unopened.
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/m5-b2-identity-reconciliation-2026-11-27`
- Starting HEAD: `902b593796e860f048f8963a5d8836688759e662`
- Supabase organisation: `apexia` (`wuybwxrpvosubgrekkdt`), verified Free tier.
- Existing production project: `apexia Project` / `grpljrehqhauydoxvgwx`.
- New isolated validation project: `apexia-b2f-validation` / `pvrkpqtajiitmogvorwz`, region `ap-northeast-2`, PostgreSQL 17.12.0.002, ACTIVE_HEALTHY.

## 1. Owner approval and cost verification

Owner explicitly authorised a second Supabase project only if it costs zero now and does not create monetary obligations. Rechecked organisation plan as `free`; listed one pre-existing active project before provisioning. Supabase cost quote for a new project in this exact organisation returned `amount: 0, recurrence: monthly`. The zero-cost confirmation was obtained and the project was created. No paid plan, add-on, compute upgrade, branch, or other paid resource was requested or enabled.

Official Supabase billing documentation (checked 2026-11-28) states that Free includes two active free projects; Nano compute is $0; paused projects incur no compute charges; free projects can pause after a week of low activity. Free usage quotas include database/storage/egress and service limits; no quota upgrade was requested. The project remains within the existing Free organisation.

Important future-cost boundary: this is $0 while the organisation remains on the Free plan and the project remains on Free Nano with no paid add-ons. Supabase states that changing the organisation to a paid plan applies that plan to all projects in the organisation; therefore no one should upgrade this organisation or enable paid add-ons without separate explicit owner approval. The senior agent cannot guarantee future vendor pricing/policy will never change, nor prevent an organisation owner from changing the subscription outside this workflow. Do not claim an unconditional lifetime cost guarantee. If zero-cost status cannot be re-confirmed, pause the validation project and stop testing until owner review.

## 2. New project verification

After creation, re-read organisation and project metadata:
- Organisation `apexia`: plan `free`, tier `tier_free`.
- Projects list: exactly two active projects, existing production project and new validation project.
- New project `pvrkpqtajiitmogvorwz`: ACTIVE_HEALTHY, region ap-northeast-2, PostgreSQL 17.12.0.002.
- Initial read-only catalog query confirmed a clean database: zero public/jobs base tables, zero public/jobs views, zero public/jobs functions, and no `supabase_migrations` schema. No application data or production rows were copied.

One initial catalog query referenced the absent migration schema and returned the expected relation-not-found error; rerun using `information_schema` confirmed the migration schema is absent. No writes occurred in either query.

## 3. Safety and non-actions

- Production project `grpljrehqhauydoxvgwx` was not modified.
- No schema/data, auth users, secrets, storage objects, service keys, or production dataset were copied.
- No GRANT/REVOKE, RLS, view, function, migration, extension, deployment, backup/restore or application changes were made.
- New project contains only the provider-created empty baseline. It is a validation environment, not yet a production clone.
- No paid resources or add-ons created.

## 4. Next B2-F work

1. Reconstruct schema-only DDL and object dependencies from the production catalogs, preserving object ownership, grants, RLS, policies, views, functions, triggers, extensions and default ACLs as explicit reviewed components. Do not copy production data or secrets.
2. Compare recovered DDL with repository migrations/manual SQL; reconcile the empty production migration ledger without fabricating historical entries.
3. Apply the reviewed schema-only baseline to this isolated Free project, with a repeatable rollback/reset plan.
4. Test object-level candidate ACL/view/function remediation and application caller dependencies in the isolated project.
5. Only after isolated validation and explicit owner approval may a specific production change set be considered. Then run anon/student/owner/service-role JWT/runtime and Stage 1/2 persistence read-back tests.
6. Keep B2-F blocked until backup/restore/rollback and all runtime acceptance evidence are proven within zero cost.

## 5. Disposition

**B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED.** Creating a free isolated project removes one validation-environment blocker, but does not seal the milestone. B2-G/H NOT STARTED; B2/M5 NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY / NOT STARTED; M6 CLOSED.
