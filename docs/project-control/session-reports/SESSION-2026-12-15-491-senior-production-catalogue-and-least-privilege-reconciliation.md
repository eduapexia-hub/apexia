# Senior Session 491 — production catalogue and least-privilege reconciliation

**Date:** 15 December 2026  
**Work ID:** `B2G9-3-LIVE-CATALOGUE-491`  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**PR:** #32 — OPEN / DRAFT / UNMERGED  
**Starting PR head:** `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`  
**PR base:** `senior/control-centre-m5-m6-reset-2026-12-10`  
**Scope:** bounded source/test correction verification plus read-only production catalogue, ACL/default-ACL and Security Advisor recheck.

## 1. Continuity and verified repository state

The pasted Session474 note is not the latest repository checkpoint. The live PR branch had already advanced through Sessions 475–489. In particular, Session475 had produced an object-level MAINTAIN/default-ACL disposition, Session476 had recorded row-free anonymous Jobs API reachability, Sessions478–480 had validated the synthetic PostgreSQL17 contract and recorded the owner-qualified 9.3 seal/9.4 completion, and Sessions487–489 had advanced the M5 R10/R7 evidence.

The Session489 report is historical and its 71-row fixture/head are not the current candidate. Two later implementation commits, `30547c365ecb` and `864f07e0abdf`, changed M5 fixture/host disposition and classifier inputs; they were not docs-only descendants. I inspected their diffs and the resulting current data, instead of inheriting Session489's 71-row result as proof for the newer candidate.

At session start, live PR #32 was OPEN/DRAFT/UNMERGED at `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f` on the existing branch; PR #33 was not touched. No branch was created, rebased, retargeted, force-pushed, merged or closed.

## 2. Session490 — WBMSC review-pending register regression repair

The 139-row current classifier ground-truth file includes the WBMSC evidence row `M5-FA-051` as `SOURCE_CAPTURED_REVIEW_PENDING`. That state correctly represents a captured public HTML page that has not passed reader-profile or pagination review. The old generator allowlist and old test still treated the row as a robots timeout, which caused the integrated M5 regression to fail.

A narrowly scoped correction was committed on the existing branch as:

`640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f` — `fix(m5): validate WBMSC captured-but-unapproved source disposition`.

Changed files only:

- `docs/m5/evidence/register_source/build_register.py`: allowlists the review-pending disposition; requires same-host HTTPS; insists pagination remains `NOT_ASSESSED`; insists status retains `CAPTURED_GET_200`, `ROBOTS_HTTP_404_NO_RULES`, `PROFILE_NOT_ASSESSED` and `NO_STAGE1_CARDS`; requires the pending-review evidence kind; verifies the raw repository capture path stays inside the checkout and the committed bytes match the declared SHA-256.
- `app/jobs/_tests/m5/test_register.py`: changes the obsolete timeout expectation to the captured-review-pending contract, verifies the committed HTML capture digest and explicit non-reader limitations, and adds negative cases for falsely assessed pagination, missing no-Stage-1 status and a cross-host route.

The underlying WBMSC record remains limited: a public GET returned 200 after robots.txt returned 404/no rules; the HTML contains 68 table rows; 68 relative PDF hrefs were not fetched; pagination and reader profile remain NOT_ASSESSED; there are zero Stage-1 cards; P4 authority/family identity remains reconstructed/open. No new network acquisition was made.

## 3. Exact-head CI for Session490

Actions on exact source SHA `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`:

| Run/job | Result | Interpretation |
|---|---|---|
| Integrated PR run [49541201476](https://github.com/eduapexia-hub/apexia/actions/runs/49541201476) | 5/6 jobs PASS; workflow overall FAILURE | Only anonymous API probe failed before HTTP because required public GitHub Variables were absent |
| M5 Python readers/offline contracts | PASS — 294 tests | Confirms the WBMSC generator/test correction and wider current offline suite |
| web-regression | PASS | Exact source/workflow candidate |
| clean PostgreSQL 17 migration contract | PASS | Disposable fixture only; not production compatibility |
| mail-lifecycle | PASS | Source tests only; production mail v4 unchanged |
| B2G-7.3 network-disabled synthetic adapter | PASS | Also isolated run [49541201398](https://github.com/eduapexia-hub/apexia/actions/runs/49541201398) SUCCESS |
| Anonymous Jobs API probe [49541201542](https://github.com/eduapexia-hub/apexia/actions/runs/49541201542) | FAIL CLOSED BEFORE HTTP | Log states the current `NEXT_PUBLIC_SUPABASE_URL` and modern `sb_publishable_` key Variables are absent and **no request was sent** |

The integrated run's failure is therefore not an M5 regression failure. It must not be described as a current-head HTTP reachability test or API security pass. No secret value was read, changed or reused.

## 4. Session491 — read-only live production catalogue recheck

Connected project `grpljrehqhauydoxvgwx` reported ACTIVE_HEALTHY / PostgreSQL 17.11. The Supabase application migration-list interface returned an empty list; `to_regclass('supabase_migrations.schema_migrations')` was false. The internal `auth.schema_migrations` table exists with 85 entries, but this is Auth's internal history and does not restore application migration provenance.

The current catalogue confirmed 19 Jobs base tables, eight Jobs views, seven Jobs sequences, 27 public base tables, and RLS enabled on all 46 base tables. None has FORCE RLS. The 8 Jobs views are currently SECURITY DEFINER and have no explicit `security_invoker=true` reloption.

Effective SELECT checks confirmed anon/authenticated can select three Jobs base tables (`job_notices`, `job_sources`, `jobs_live_version`) and all eight Jobs views. In public, anon/authenticated have effective SELECT on 26 of 27 base tables; `apexia_editorial_blueprint_upload_chunks` is the one without it. RLS policy predicates remain a separate row-level control; they do not remove table-level privileges or constrain PostgreSQL maintenance privileges.

The view definitions confirm internal/configuration projections: `authority_public` includes contact and notes; `notice_public` includes memo; `source_public` includes watch URLs and parser configuration; `watch_public` exposes listing route, parser family, methods, TLS profile, deep-link and district-path metadata; `vacancy_public` has no publication-state filter. This is catalogue evidence only; no view rows or sensitive values were requested.

## 5. Reconfirmed ACL/default-ACL exposure

The fresh relation ACL query again returned **104 non-owner MAINTAIN tuples**, all granted by postgres without grant option:

- service_role on 27 Jobs relations (19 tables + 8 views);
- service_role on 27 public tables;
- anon on 25 public tables;
- authenticated on the same 25 public tables;
- no anon/authenticated MAINTAIN tuple in Jobs.

The exact table lists and the expanded default-ACL owner/schema breakdown are preserved in the linked Session491 baseline manifest. The public 25-object anon/authenticated set includes mail_log, push_log and push_subscriptions. RLS enabled on those relations does not make the MAINTAIN ACL disappear.

The current default ACL expansion reconfirms 11 postgres-owned Jobs entries and 48 postgres-owned public entries. In the public schema, future-object defaults include anon/authenticated all eight table privileges, sequence SELECT/UPDATE/USAGE and function EXECUTE. The 47 Postgres-owned tuples from the 28-Nov snapshot plus 12 additional public self-grantee tuples remain the historical reconciliation recorded in Session475. Provider-managed defaults are distinct: 48 supabase_admin public entries, plus defaults owned by supabase_admin/supabase_auth_admin in cron, extensions, graphql, graphql_public, realtime and auth. Those provider defaults must not be rewritten by an Apexia migration.

## 6. Function and trigger dependency evidence

The live Security Advisor continues to flag seven SECURITY DEFINER functions executable by anon/authenticated: `jobs.search`, `public.apexia_current_profile_role`, `public.handle_new_user`, `public.is_owner_admin`, `public.mail_sent_today`, `public.prevent_profile_role_escalation` and `public.push_sub_count`.

The catalog confirms four application triggers: `auth.users.on_auth_user_created`, `jobs.job_notices.trg_job_notices_version`, `public.profiles.trg_prevent_profile_role_escalation` and `public.syllabus_map.syllabus_map_touch`. Do not blanket-revoke function EXECUTE: `is_owner_admin` and `apexia_current_profile_role` are RLS policy dependencies; the Auth/profile/Jobs functions include trigger dependencies. Review aggregates and `jobs.search` individually against real clients/worker dependencies.

Two mutable-search_path Advisor warnings correspond to trigger functions `jobs.bump_live_version` and `public.touch_syllabus_map`. Preserve their triggers; evaluate fixed search_path and least-privilege direct EXECUTE only after dependency and trigger tests.

Separate live Advisor warnings also include leaked-password protection disabled and `pg_net` extension installed in public. Those are separate Auth/provider and extension/dependency decisions, not silently folded into this ACL package.

## 7. Object-level remediation and rollback disposition

Session475 already records the exact 104 MAINTAIN objects and a first object-by-object candidate. Session491 refreshes that evidence and adds the current view/function/default-ACL semantics. The safe proposed sequence is:

1. Recover a reproducible current CLI schema-only baseline and exact ACL/default-ACL/owner/grantor state.
2. Resolve the Jobs API consumer/architecture decision: private operational Jobs schema + static first-party artifacts, or a deliberately curated public API. External consumers remain UNKNOWN; neither option is owner-approved.
3. Review the 25 public anon/auth MAINTAIN tuples for candidate removal. Review service_role's 54 relations separately; preserve or remove only with evidence.
4. Replace blanket application-owned future-object client defaults with explicit per-object grants only after consumer/write analysis and disposable PostgreSQL17 tests. Keep service_role requirements explicit. Do not modify provider-owned defaults.
5. Review view, base-table, RPC and function ACLs individually. Preserve RLS helper and trigger dependencies; keep operational parser/watch fields out of any public API.
6. Produce an exact inverse package from the recorded pre-state, including grantor/grantee/privilege/grant option and ownership. No generic GRANT ALL rollback.
7. Compare before/after catalogues and test app, worker, RLS, trigger, mail/push, static Jobs JSON, future-object defaults and negative anonymous requests on a disposable PG17 baseline. Obtain explicit owner approval for the exact production SQL and rollout.

No SQL remediation, migration or rollback SQL was prepared as executable production code, run against production or applied. The live catalogue note and remediation sequence are review evidence only.

## 8. Milestone and next-step disposition

- B2G-9.3 remains owner-accepted/sealed with qualifications for development progression under D-B2G-036; do not reopen it absent a concrete regression or changed invariant.
- B2G-9.4 remains completed; this Session490 test repair is a current M5 regression correction, not a re-open of 9.3/9.4.
- F9.3-010 remains OPEN / HARD BLOCKER for production DDL/ACL/RPC because no application migration registry or recoverable migration chain exists and no CLI schema-only baseline was produced here.
- F9.3-011 remains OPEN; object-level remediation is unapproved and unapplied.
- F9.3-007 remains OPEN; prior exact-head row-free HTTP evidence is historical, while this exact-head probe stopped before HTTP.
- Jobs API architecture choice remains OWNER DECISION OPEN; no default selected.
- M5 remains NOT ACCEPTED; O1–O7 remain [ENG] proposals pending CF-M5-13 owner confirmation; R7 remains PARTIAL / OPEN; R8 remains BLOCKED / NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**Next action:** obtain a secure CLI-enabled checkout to produce the required production schema-only baseline, then reconcile definitions/ACLs/provider dependencies and prepare exact forward/rollback candidate SQL for a disposable PG17 run and owner review. Do not make production changes or silently choose the Jobs API architecture.
