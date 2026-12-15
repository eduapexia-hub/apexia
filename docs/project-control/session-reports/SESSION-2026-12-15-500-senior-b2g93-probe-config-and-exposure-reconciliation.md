# Senior Session 500 — GitHub Actions configuration reconciliation and exact-head Jobs API probe

**Date:** 15 December 2026. **Role:** Senior developer. **Work ID:** `B2G9-3-DATA-API-CONFIG-SECURITY-499`.

**Repository:** `eduapexia-hub/apexia` · **PR:** [#32](https://github.com/eduapexia-hub/apexia/pull/32) · **Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10` · **Base:** `senior/control-centre-m5-m6-reset-2026-12-10` (`b4f50c6ab5716a1365645298347e6cc46e63145b`).

**Starting HEAD:** `e654b8bc7647213d766c4d9d790502fa07a88e02`. **Code/workflow candidate:** `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`. This report and its control-centre index updates are documentation-only descendants; they do not change the tested workflow/application inputs.

## Purpose and frozen scope

Resolve the Session499 GitHub Actions configuration blocker, ensure both read-only probe workflows receive the configured public Supabase URL and publishable key, and obtain a fresh exact-head Jobs Data API reachability result. Reuse the Session499 Data API dashboard and read-only PostgreSQL/Security Advisor evidence. No production database/API/privilege change, credential access or PR lifecycle operation.

## Owner screenshot and configuration diagnosis

The owner supplied a screenshot of repository **Settings → Secrets and variables → Actions**, with the **Secrets** tab selected. The visible Repository secrets list includes both exact names:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Their values were not visible. The screenshot does **not** establish whether same-named Repository Variables also exist; it only confirms that both names are present in Repository Secrets.

The Session499 standalone workflow read only the GitHub `vars` context, and the integrated workflow's anonymous Data API job had no environment mapping at all. Consequently, the fresh Session499 jobs had empty process environment values and exited before HTTP. The probe script itself was correctly fail-closed; the issue was workflow configuration, not evidence of an incorrect URL/key.

## Source change

Committed `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` (`fix(ci): supply owner-configured Supabase probe settings`) to the existing PR branch. Only two workflow files changed:

1. `.github/workflows/b2g93-jobs-api-anon-http-probe.yml`: the standalone job now prefers Repository Variables and falls back to the already-configured Repository Secrets.
2. `.github/workflows/b2g93-mail-lifecycle.yml`: the integrated `jobs-api-anon-http-probe` job now receives the same job-scoped environment mapping.

Both use `vars.NAME || secrets.NAME`. This retains Variables as the preferred location while allowing the existing Secrets to supply the job if Variables are absent. The credentials were not retrieved, printed, replaced, deleted or changed. GitHub Actions logs masked both environment values as `***`.

## Exact-candidate validation

- Integrated PR workflow [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100): **SUCCESS — 6/6 jobs** on exact candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.
  - web regression — PASS
  - mail lifecycle — PASS
  - clean PostgreSQL 17 migration contract — PASS (disposable synthetic database only)
  - B2G-7.3 network-disabled synthetic adapter suite — PASS
  - M5 Python readers/offline contracts — PASS
  - read-only anonymous Jobs Data API probe — PASS
- Standalone anonymous probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116): **SUCCESS** on the same exact candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.
- The separate push-triggered integrated run [49611316175](https://github.com/eduapexia-hub/apexia/actions/runs/49611316175) was not used as acceptance evidence; the completed PR-triggered integrated run above is the exact-candidate result relied upon.

### Anonymous API probe observations

| Request class | Result |
|---|---|
| `jobs.job_sources` host projection | HTTP 200 |
| `jobs.job_sources` operational-column projection | HTTP 200 |
| `jobs.job_notices` published-notice projection | HTTP 200 |
| `jobs.job_notices` payload/signature projection | HTTP 200 |
| `jobs.jobs_live_version` projection | HTTP 200 |
| `jobs.authority_public` contact/notes projection | HTTP 200 |
| `jobs.source_public` watch/parser projection | HTTP 200 |
| `jobs.notice_public` memo projection | HTTP 200 |
| `jobs.search` RPC with a unique no-match input | HTTP 200; empty array |
| `jobs.watch_config` negative control | HTTP 401, as expected |

All relation checks used **HEAD with `limit=0`**; no relation row bodies were returned. The RPC used a unique no-match query and returned an empty array. No returned row values were logged or inspected. This proves that the listed anonymous routes/projections are reachable on the tested candidate. It is **not** a security pass, a proof that the exposed fields are appropriate, or a complete hostile-path/authenticated/abuse assessment.

## Finding and acceptance disposition

- **F9.3-007 — OPEN.** Current-head anonymous route reachability is now verified (nine positive route/projection checks, HTTP 200; negative control HTTP 401; no relation rows). The broader hostile-path/API security review, object contract and final security disposition remain open. Positive reachability is evidence of exposure, not acceptance.
- **F9.3-010 — OPEN / HARD BLOCKER for production DDL, SQL, migrations, ACL, grants/revokes, default privileges and RPC changes.** The application migration registry/list remains empty and the authoritative production schema-only baseline plus migration provenance reconciliation is still absent. Synthetic PostgreSQL 17 CI does not replace that baseline.
- **F9.3-011 — OPEN.** The Session499 read-only catalogue and Advisor findings remain: eight postgres-owned SECURITY DEFINER Jobs views with anon/auth SELECT and seven SECURITY DEFINER functions with anon/auth EXECUTE, two of which are enabled trigger-return functions that must be preserved. Per-object Data API exposure and least-privilege dispositions remain necessary. Automatic exposure of new tables was shown ON in the owner screenshot. No production grants, views, functions, RLS or API settings were changed.
- Existing manual accessibility/device, data-rights, retention, deployed mail/push/provider and other M5 qualifications remain unchanged.

**Milestone status:** B2G-9.3 remains **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY** under D-B2G-036; this Session500 CI result does not widen that seal or certify production security. B2G-9.4 remains complete; B2G-9.5 owner-accepted with qualifications; B2G-9.6 technically complete with qualifications. **M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.**

## Non-actions

No Supabase SQL/DDL/DML, GRANT/REVOKE/default ACL, RLS/policy, Data API exposure setting, migration, deployment, provider call, mail/push send, data read, secret retrieval or mutation, GitHub secret/variable write, billing action, branch rewrite, PR merge/close/ready transition or M6 action occurred.

## Completed follow-through and next gate

The bounded **read-only per-object catalogue disposition** is now documented in `docs/project-control/JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md` (Session500 addendum). It enumerates all eight view projections, owners, options and effective anon/auth SELECT; all seven SECURITY DEFINER function definitions, effective EXECUTE and trigger attachments; and distinguishes policy helpers, trigger infrastructure, public search and operational aggregates. It records the three-of-eight view and one-of-seven function HTTP coverage boundary and a private/static-only recommendation as a design candidate, not an approved production contract.

The remaining next gate is to obtain/record the explicit Jobs API contract decision (private/static-only versus a deliberately curated public API), finish the required external REST/first-party dependency inventory, and resolve F9.3-010's authoritative schema-only/migration-provenance baseline. Production remediation remains blocked until those prerequisites and specific approval for the exact production change exist.


## Supplemental live Supabase security recheck (15 December 2026)

After the exact-candidate CI result, the primary project was re-read through the Supabase connector. Project status remains **ACTIVE_HEALTHY**, PostgreSQL **17.11**. The current Security Issues check completed and reproduces the existing findings: **8 critical SECURITY DEFINER views**; **7 SECURITY DEFINER functions executable by anon** and the same **7 executable by authenticated**; leaked-password protection disabled; `pg_net` installed in `public`; two mutable function search paths; and **20 RLS-enabled tables with no policies**. The application migration registry still returns **zero migrations**. This corroborates Sessions 499 and 497; it does not represent a newly introduced regression or a remediation.

The exact-head HTTP probe exercised three of the eight flagged SECURITY DEFINER views directly: `jobs.authority_public`, `jobs.source_public`, and `jobs.notice_public`. The remaining five flagged views — `exam_public`, `post_public`, `register_public`, `vacancy_public`, and `watch_public` — were **not** individually exercised by this probe. Of the seven client-executable SECURITY DEFINER functions, the probe exercised only `jobs.search(q text)`; the six `public.*` routines were not invoked. In particular, trigger-return routines `handle_new_user()` and `prevent_profile_role_escalation()` remain trigger infrastructure and must not be blindly dropped or rewritten.

Supabase's current lint guidance recommends per-object review: a SECURITY DEFINER routine exposed to client roles is effectively a callable API endpoint; revoke both `anon` and `authenticated` (and `PUBLIC` where appropriate) only when that routine is not intended to be exposed, or use SECURITY INVOKER only when caller privileges and underlying RLS correctly model the intended access. For views, `security_invoker=true` applies caller permissions/RLS; however the existing set includes RLS-enabled base tables with no policies, so a blanket conversion could make intended public content disappear. Any view design needs a curated column/data contract and an explicit policy decision. Relevant official references: [SECURITY DEFINER view lint](https://supabase.com/docs/guides/database/database-linter?lint=0010_security_definer_view), [anon SECURITY DEFINER function lint](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable), [authenticated SECURITY DEFINER function lint](https://supabase.com/docs/guides/observability/advisors?queryGroups=lint&lint=0029_authenticated_security_definer_function_executable), and [Supabase view security guidance](https://supabase.com/docs/guides/database/views#view-security).

**Disposition unchanged:** F9.3-007 and F9.3-011 remain OPEN. F9.3-010 remains the HARD BLOCKER for production schema, ACL, function, view or API privilege changes. No production SQL or setting was changed by this recheck.
