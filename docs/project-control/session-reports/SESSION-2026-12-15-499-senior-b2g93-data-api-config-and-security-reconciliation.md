# Senior Session 499 — Data API configuration, exact-head probe and security reconciliation

**Date:** 15 December 2026. **Role:** Senior developer. **Work ID:** `B2G9-3-DATA-API-CONFIG-SECURITY-499`.

**Repository:** `eduapexia-hub/apexia` · **PR:** [#32](https://github.com/eduapexia-hub/apexia/pull/32) · **Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10` · **Base:** `senior/control-centre-m5-m6-reset-2026-12-10` (`b4f50c6ab5716a1365645298347e6cc46e63145b`).

**Starting HEAD:** `bc7ad40cd6380707cc38e9eb20734d8827172968`. **Tested workflow candidate:** `357a3c690d4ec9d83b0b6e997b63e5ea635693ae`. This session's code/workflow delta was a comment-only annotation in the existing read-only probe workflow to cause a new `pull_request.synchronize` event after the owner said the Variables had been saved. The grouped control-documentation publication is a documentation-only descendant; it does not change the tested workflow/application inputs.

## Purpose and frozen scope

Resolve the Session498 owner-side configuration task with minimal phone-side involvement: capture the current Supabase Data API settings and external RPC-consumer decision; run a fresh exact-head row-free probe after the owner reports saving the modern publishable key and Project URL as GitHub Variables; advance the existing read-only F9.3-011 production catalogue/security review only where the new evidence supports it. No production mutation, secret handling, migration, PR lifecycle change or M6 work.

## Takeover and repository evidence

- Re-fetched PR #32 and branch before writing. PR remains **OPEN / DRAFT / UNMERGED** on the same branch/base. The verified starting head was `bc7ad40cd6380707cc38e9eb20734d8827172968`.
- Updated only the comment in `.github/workflows/b2g93-jobs-api-anon-http-probe.yml` and committed `357a3c690d4ec9d83b0b6e997b63e5ea635693ae` (`ci: recheck row-free API probe with current repository variables`). No script logic changed.
- The new PR event created standalone row-free probe run [49608276835](https://github.com/eduapexia-hub/apexia/actions/runs/49608276835), integrated M5 run [49608276870](https://github.com/eduapexia-hub/apexia/actions/runs/49608276870), and isolated B2G-7.3 run [49608276774](https://github.com/eduapexia-hub/apexia/actions/runs/49608276774), all on exact candidate `357a3c690d4ec9d83b0b6e997b63e5ea635693ae`.
- Integrated run **49608276870: 5/6 jobs PASS**. M5 Python readers, clean PostgreSQL 17 migration contract, web regression, mail lifecycle and B2G-7.3 synthetic adapter tests passed. The sole failure was `read-only-anonymous-Data-API` preflight. Isolated B2G-7.3 run **49608276774 PASS**.
- Standalone probe **49608276835 FAILED before HTTP**. Both `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` were empty in the fresh job environment. The log explicitly says **no request sent**. The integrated job failed for the same reason. This fresh event occurred after the owner reported both values saved; it is therefore no longer explained solely by the first run's earlier timestamp or by re-running an old workflow attempt. The Actions job is not receiving repository-scoped values through the workflow's `vars` context.
- The GitHub connector does not expose a safe readable Actions Variables listing endpoint. The actual values were not retrieved, printed, or recorded. They must not be pasted into chat.

## Owner evidence received

- Owner reports the Data API is enabled; the separate screenshot showing the enabled indicator was not attached. Record this as **OWNER-REPORTED**, not screenshot-verified.
- The attached Dashboard screenshots show **3 of 3 exposed schemas**: `graphql_public`, `jobs`, and `public`. Neither `net` nor `extensions` is in the visible exposed-schema list. This narrows the earlier extension-schema concern: those schemas are not included in the configured Supabase Data API exposed-schema list. It does not remove their internal database role/EXECUTE relationships or prove every other access path absent.
- Dashboard shows **25 of 54 tables exposed**, **7 of 9 functions exposed**, and **Automatically expose new tables = ON**.
- Visible selected function entries include `public.apexia_current_profile_role`, `public.handle_new_user`, `public.is_owner_admin`, `public.mail_sent_today`, `public.prevent_profile_role_escalation`, `public.push_sub_count` and `public.touch_syllabus_map`. The `jobs.search` row is clipped at the top of the screenshot; its selection state and the other unseen function state are not asserted.
- Owner explicitly confirms: **No external Supabase RPC consumers; only Apexia itself uses RPC.** This closes the external-application consumer uncertainty. It does not make a public anon/publishable-key endpoint private: public frontend configuration is not a secret and exposed routes may still be called by internet users.

## Read-only production Supabase observations

Project `grpljrehqhauydoxvgwx` remains ACTIVE_HEALTHY / PostgreSQL 17.11. No production rows were queried; these checks inspected catalogue, function definitions, privileges and Security Advisor metadata only.

### Views and exposure

- Supabase Security Advisor reports **8 critical `security_definer_view` findings** in `jobs`: `authority_public`, `exam_public`, `notice_public`, `post_public`, `register_public`, `source_public`, `vacancy_public` and `watch_public`.
- Read-only `pg_catalog` checks show all eight views are owned by `postgres`, with `anon` and `authenticated` both holding effective SELECT. Their `reloptions` do not declare `security_invoker=true`; the Advisor therefore classifies them as SECURITY DEFINER views whose underlying table access uses the view creator's permissions rather than the querying user's RLS context.
- The view projections include operationally sensitive-looking fields: `authority_public` includes `contact` and `notes`; `notice_public` includes `memo`; `source_public` includes `watch_urls` and `parser`; `watch_public` includes `parser_family`, `methods`, `tls_profile`, `deep_links` and `district_path`. This is a **confirmed configuration/design exposure concern**, not proof that a particular record was retrieved by an anonymous HTTP client. The current HTTP probe has not reached the network because configuration is missing.
- The Dashboard's 25/54 per-object table selection was not expanded in the supplied screenshots. Do not claim that every view is individually selected solely from the schema list; direct HTTP reachability remains to be verified by the row-free probe once Variables are correctly scoped.

### Functions, triggers and other Advisor findings

- The catalogue reports seven SECURITY DEFINER functions with EXECUTE available to `anon` and `authenticated`: `jobs.search(q text)`, `public.apexia_current_profile_role()`, `public.handle_new_user()`, `public.is_owner_admin()`, `public.mail_sent_today()`, `public.prevent_profile_role_escalation()` and `public.push_sub_count()`.
- `handle_new_user()` is a trigger-return function attached to an enabled trigger on `auth.users`; `prevent_profile_role_escalation()` is a trigger-return function attached to an enabled trigger on `public.profiles`. They must be treated separately from normal RPC endpoints. Preserve both triggers; do not blindly revoke, drop or rewrite either function.
- The other SECURITY DEFINER functions have ordinary return types. Their definitions show `apexia_current_profile_role()` reads the role for `auth.uid()`, `is_owner_admin()` returns whether the current `auth.uid()` is an owner, `mail_sent_today()` counts today's sent mail-log rows, and `push_sub_count()` counts subscriptions with alerts enabled. `jobs.search(q)` searches the Jobs authority/exam/post/published-notice projections with a 40-result limit. Their intended public/authenticated need and per-function Data API selection require object-by-object review.
- Advisor also reports `pg_net` installed in `public`, leaked-password protection disabled, mutable search paths on `jobs.bump_live_version()` and `public.touch_syllabus_map()`, and 20 RLS-enabled tables with no policies. These are separate follow-up dispositions; no settings or grants were changed.

## Blocker and acceptance disposition

- **F9.3-007 remains OPEN:** historical row-free HTTP reachability is not a substitute for a current-head HTTP result. Fresh probe blocked before HTTP; zero HTTP requests were sent.
- **F9.3-010 remains OPEN / HARD BLOCKER** for production DDL, ACL, RPC and migration changes. `list_migrations` remains empty and there is still no authoritative schema-only/migration-provenance baseline.
- **F9.3-011 remains OPEN.** The Data API exposed-schema evidence now shows `net` and `extensions` absent from the selected schema list and owner confirms no third-party RPC clients. The Jobs/public view and function privilege/security findings, automatic-new-table exposure, exact per-object selection and final least-privilege disposition remain unresolved.
- B2G-9.3 remains owner-accepted/sealed with qualifications for development progression only under D-B2G-036; B2G-9.4 is complete on its recorded exact candidate; B2G-9.5 is owner-accepted with qualifications; B2G-9.6 is technically complete with qualifications.
- **M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE. B2-F G-11 DEFERRED / OPEN / NOT SEALED.** No milestone acceptance or seal is claimed.

## Non-actions

No production SQL/DDL/DML, grants/revokes/default ACL, RLS/policy, Data API setting, migration, dump/restore, project activation, key creation/rotation by the assistant, GitHub Variable/secret write, provider call, email/push send, live row read, deployment, billing action, PR merge/close/ready transition, branch rewrite or M6 action occurred. The owner created the publishable key and entered the two GitHub values; the assistant did not access the values.

## One next action

Owner: open GitHub repository `eduapexia-hub/apexia` → **Settings → Secrets and variables → Actions → Variables** tab and send a screenshot showing the two variable **names** `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` under repository Variables. Hide/crop their values. Do not send the key or URL in chat. The workflow uses the `vars` context; entries stored as Actions Secrets or Environment-scoped Variables will not satisfy this job as currently defined. Once the repository-scoped names are verified, create a fresh approved PR event and recheck the row-free probe. No production security setting or privilege is to be changed until F9.3-010 and the specific approval gate are satisfied.