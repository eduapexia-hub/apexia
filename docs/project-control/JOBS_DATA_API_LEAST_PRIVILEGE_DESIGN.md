## Session 494 addendum — direct SQL callers of extensions.digest (15 December 2026)

The PR tree includes four explicit calls to `extensions.digest(...,'sha256')` in Phase‑15 publish/verify SQL files. Live catalogue confirms `extensions.digest(text,text)` and `extensions.digest(bytea,text)` are postgres-owned pgcrypto members and currently executable by anon/authenticated/service_role. These are real SQL-source consumers and must be included in any extension/function caller matrix. The files are not application routine bodies; actual invocation history and execution role remain unknown.

The four unqualified `gen_random_uuid()` calls in Supabase step SQL resolve to `pg_catalog.gen_random_uuid()` under live effective search_path `{pg_catalog,public,extensions}`; the separate `extensions.gen_random_uuid()` is a pgcrypto member. Do not conflate the two.

No checked-in supabase/config.toml, postgrest.conf or API exposed-schema allowlist exists in the PR tree. The connected Supabase project controls do not expose the managed Dashboard exposed-schema value. Effective PostgREST exposure for extensions remains UNKNOWN.

See Session494 report/map. F9.3-011 remains OPEN; F9.3-010 is still the production DDL/ACL hard blocker; F9.3-007 remains OPEN. No production changes.

## Session 493 addendum — postgres function creator boundary (15 December 2026)

Candidate `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`; Actions [49574474560](https://github.com/eduapexia-hub/apexia/actions/runs/49574474560) passed PG17, web, M5 Python294, B2G-7.3 and mail/push. Anonymous Data API probe failed closed before HTTP because required public URL/current sb_publishable_ GitHub Variable is missing; no request sent.

Read-only PG17.11 catalogue found 49 postgres-owned extension-member functions under extensions: pgcrypto36, uuid-ossp10, pg_stat_statements3; 48 currently permit anon/auth EXECUTE. anon/auth also have schema USAGE. A global ALTER DEFAULT PRIVILEGES FOR ROLE postgres revoke changes the default for future postgres-created functions in extensions as well as public/Jobs; existing function ACLs are not retroactively changed. supabase_admin/supabase_auth_admin creator defaults remain separate.

The test covers an existing postgres-created extension function, a future postgres-created extension function and a future supabase_admin-created function. It proves existing ACL preservation, no inherited PUBLIC EXECUTE for the future postgres-created extension function, and independent provider creator defaults. RLS helper, trigger/Auth-creator, Jobs service_role and storage schema-default tests also pass.

Bounded routine bodies/pg_depend/default-expression checks found no direct extension-function dependency in the inspected nine public/Jobs routines or public/jobs/storage defaults. This is not repo-wide static analysis or an external-client inventory. Actual PostgREST exposed-schema membership remains unverified: schema USAGE is not API exposure; bounded pg_db_role_setting checks returned no pgrst.db_schemas/extra-search-path rows.

**Disposition:** do not propose a global postgres default revoke until extension update/install paths, API schema exposure, external/database consumers and explicit grants are resolved. F9.3-011 OPEN; F9.3-010 OPEN/HARD BLOCKER; F9.3-007 OPEN. No production change.

## Session 492 addendum — PG17 MAINTAIN and future-default contract (15 December 2026)

A new synthetic PostgreSQL 17 contract is committed in `supabase/tests/b2g93-least-privilege-contract.sql` and invoked from `scripts/security/b2g93-postgres-migration-contract.sh`. Exact candidate `767022839f8fbf2c2af9e26d233a837d9c571ec4`, Actions `49562541296`, passed the disposable PostgreSQL 17 job. The test covers the same 25 public relations where Session491 found anon/authenticated MAINTAIN, removes MAINTAIN only while proving the other seven direct table privileges and service_role maintenance remain, tests future table/sequence/function defaults, exercises an inverse and ends with ROLLBACK.

**New important default-function distinction:** PostgreSQL's inherited global default grants EXECUTE to PUBLIC on new functions. Schema-specific `ALTER DEFAULT PRIVILEGES ... REVOKE EXECUTE FROM anon, authenticated` does not remove that inherited global PUBLIC grant. A global default-privilege revoke is required, and it applies to future postgres-created functions across schemas—not merely public. The test proves that behavior by showing a new public function remains executable after schema-only revoke, then shows that a global PUBLIC revoke removes effective execution for a future Jobs function too.

This global change therefore cannot be proposed as an isolated public-schema tweak. Before preparing production SQL, enumerate all postgres-owned function creation paths across schemas, map intended PUBLIC/role callers, inspect Supabase/provider object boundaries, and write explicit per-function EXECUTE grants for required consumers. Preserve RLS policy helpers and the four Session491 trigger dependencies. Provider-owned `supabase_admin`/`supabase_auth_admin` defaults remain excluded.

**Limits:** this is a synthetic fixture, not a current production schema clone. Its inverse restores the synthetic pre-state only; it is not a production rollback because exact production grantor/grantee/grant-option/ownership provenance and the authoritative migration baseline remain absent. The test's direct relation change only removes MAINTAIN; it does not justify the other seven direct privileges as necessary. Consumer analysis remains required for SELECT/DML/TRUNCATE/REFERENCES/TRIGGER and functions.

Actions `49562541296` overall 5/6: PG17, web, mail, M5 Python and B2G-7.3 passed; current anonymous Jobs API probe failed closed before HTTP because repository URL/publishable-key Variables are absent, and no request was sent. Thus F9.3-007 remains OPEN; F9.3-010 remains the production DDL hard blocker; F9.3-011 remains OPEN pending full consumer/privilege design and owner review. No production changes.

## Session 491 addendum — live catalogue, effective API grants and provider-default boundary (15 December 2026)

The current live PostgreSQL 17.11 catalogue reconfirms the production security posture:

- Jobs has 19 base tables, eight views and seven sequences; public has 27 base tables. RLS is enabled on all 46 base tables; FORCE RLS is not enabled.
- Effective anon/authenticated SELECT exists on Jobs `job_notices`, `job_sources`, `jobs_live_version` and all eight Jobs views. In public, effective SELECT exists on 26 of 27 base tables; `apexia_editorial_blueprint_upload_chunks` is the only exception.
- All eight Jobs views are flagged SECURITY DEFINER with no explicit security_invoker reloption. Current definitions include contact/notes, memo, parser/watch configuration, and a vacancy view without a publication-state predicate.
- Seven SECURITY DEFINER functions are executable by anon/authenticated. Preserve policy dependencies (`is_owner_admin`, `apexia_current_profile_role`) and trigger dependencies (`handle_new_user`, `prevent_profile_role_escalation`); review `jobs.search`, `mail_sent_today` and `push_sub_count` against actual consumers individually. No blanket function revoke.
- Four application triggers are live: auth.users/on_auth_user_created, jobs.job_notices/trg_job_notices_version, public.profiles/trg_prevent_profile_role_escalation, public.syllabus_map/syllabus_map_touch. Two mutable-search_path warnings relate to trigger routines `jobs.bump_live_version` and `public.touch_syllabus_map`; preserve triggers while reviewing fixed search_path/direct EXECUTE.
- 104 non-owner direct MAINTAIN tuples persist: service_role on 27 Jobs relations + 27 public tables; anon/authenticated each on the same 25 public tables. No client MAINTAIN exists in Jobs.
- postgres-owned default ACLs expand to 11 entries in Jobs and 48 in public. Public future-object defaults include anon/auth all eight table privileges, sequence SELECT/UPDATE/USAGE and function EXECUTE. Provider-managed supabase_admin/supabase_auth_admin defaults must be preserved.
- Security Advisor separately reports leaked-password protection disabled and pg_net 0.20.4 installed in public; treat as separate provider/configuration and extension/dependency decisions.

The application migration list remains empty and `supabase_migrations.schema_migrations` is absent. `auth.schema_migrations` has 85 internal Auth versions and is not application migration history. No CLI schema-only dump was generated in this environment. This catalogue addendum does not satisfy F9.3-010.

Session491's full exact object lists, future-default expansion, rollback boundaries and owner decision gates are in `PRODUCTION_CATALOGUE_LEAST_PRIVILEGE_BASELINE_SESSION491_2026-12-15.md`. The earlier private/static-only and curated-public Jobs API designs remain alternatives; external consumers are UNKNOWN and no owner choice is inferred. No production change occurred.

---

## Session 476 addendum — exact-head anonymous Jobs API reachability (12 December 2026)

Actions `48956124042` passed on exact current PR #32 HEAD `c94a2bd72fea91879faa2845c549384d12e493fc`. Its read-only probe confirmed nine anonymous Jobs Data API routes/projections return HTTP 200: `jobs.job_sources`, operational-column projection, `jobs.job_notices`, payload/signature projection, `jobs.jobs_live_version`, `jobs.authority_public` contact/notes projection, `jobs.source_public` watch/parser projection, `jobs.notice_public` memo projection and `jobs.search` with a unique no-match query. A negative-control request to `jobs.watch_config` returned HTTP 401.

Relation checks used HEAD and `limit=0`; the RPC probe required an empty array. No row values were returned or inspected. This is route/projection reachability evidence, not proof of row disclosure, exploitability or breach. It resolves the prior uncertainty about whether the tested Jobs schema routes are accepted by the production Data API, but does not close F9.3-007's hostile-path/security review or F9.3-011's least-privilege disposition.

External/partner consumers remain UNKNOWN. The current first-party Jobs search uses generated static JSON; the connected GitHub account exposes only `apexia` and `agent-toolkit`, with code-search indexing unavailable for both. The owner must still select private/static-only versus a deliberately curated public API contract. No production API setting, ACL, view, function or schema was changed.

---

## Session 475 addendum — exact MAINTAIN and default-ACL object disposition (12 December 2026)

A read-only Supabase pg_catalog query enumerated 104 non-owner direct MAINTAIN ACL tuples in public/jobs. All are owned by postgres, granted by postgres and have no grant option: service_role on 27 Jobs relations (19 tables + 8 views), service_role on 27 public tables, anon on 25 public tables and authenticated on the same 25 public tables. No anon/auth Jobs MAINTAIN tuple was found. The 25 public relations are attempts, audit_logs, chapters, current_affairs, email_jobs, exam_families, exams, feed_items, follows, lesson_progress, lessons, mail_log, notifications_posts, plans, profiles, push_log, push_subscriptions, questions, resources, site_settings, sources, subjects, syllabus_map, test_questions and tests. See [Session 475 report](session-reports/SESSION-2026-12-12-475-senior-B2G9-3-object-level-least-privilege-disposition.md) for full service-role object lists and limits.

Default ACL results distinguish the snapshot delta from the existing public future-object policy. All 47 snapshot Postgres-owned tuples remain present; live has 59 Postgres-owned tuples in public/jobs, with 12 additional explicit public defaults to grantee postgres (function 1, sequence 3, table 8). The 48 supabase_admin public defaults are provider-owned and must be preserved. Other provider schemas remain out of application scope.

The existing postgres-owned public defaults grant anon/authenticated all eight table privileges for future public tables, sequence SELECT/UPDATE/USAGE and function EXECUTE. This broad policy is separate from the 12 self-grantee delta and should be replaced by no blanket client defaults plus explicit grants after migration/consumer review. RLS does not replace object privilege minimization and does not row-filter TRUNCATE or MAINTAIN. No MAINTAIN SQL/HTTP operation was attempted.

Object-by-object dispositions and a migration/rollback runbook are recorded in Session 475. No production grants, defaults, RLS, functions, schema, API setting or deployment were changed. F9.3-007/010/011 remain OPEN.
## Session 474 addendum — MAINTAIN ACL exposure (12 December 2026)

The live production catalogue confirms 104 relation-level PostgreSQL `MAINTAIN` ACL tuples beyond the snapshot's explicit per-object GRANT statements:
- `service_role`: 27 Jobs relations and 27 public tables.
- `anon` and `authenticated`: 25 public tables each. These 25 public tables are RLS-enabled and include `mail_log`, `push_log` and `push_subscriptions`.

PostgreSQL 17 defines MAINTAIN as allowing VACUUM, ANALYZE, CLUSTER, REFRESH MATERIALIZED VIEW, REINDEX and LOCK TABLE ([official documentation](https://www.postgresql.org/docs/17/ddl-priv.html)). No direct maintenance SQL or HTTP request was made in this session. The finding is role-level database privilege exposure, not proof of API callability or a breach.

The snapshot's 777 direct table/sequence grant tuples, seven schema ACL tuples, 29 function EXECUTE tuples and 47 Postgres-owned default-privilege tuples are all present live. The current live catalogue also has 12 additional Postgres-grantee default-ACL tuples and 48 provider-managed `supabase_admin` default-ACL tuples excluded from the snapshot. The exact provenance of the 104 object-level MAINTAIN tuples requires the fresh CLI-generated baseline comparison.

F9.3-011 remains OPEN; F9.3-010 remains OPEN and blocks production DDL. No ACL or production change was made.

---
## Session 472 addendum — consumer and baseline reconciliation (12 December 2026)

**Status:** DESIGN DECISION OPEN — NOT APPROVED FOR PRODUCTION EXECUTION.

### Updated evidence

- The Session 471 row-free HTTP probe confirms anonymous reachability for the tested three Jobs base relations, selected operational field projections, four public view projections and `jobs.search`; the restricted `jobs.watch_config` control remains HTTP 401.
- The current first-party browser search consumes generated static `/jobs/search.json` and `/jobs/search-terms.json`; it does not call the Jobs Data API.
- External/partner consumers remain UNKNOWN. The organisation's visible `agent-toolkit` repository is developer tooling, and private GitHub code-search indexing is unavailable.
- Production catalogue still exposes 3 Jobs base tables and 8 legacy views to anon/authenticated SELECT, and `jobs.search` is SECURITY DEFINER. The public mail/push operational tables also retain broad client grants while RLS is enabled and no policies exist.
- Production migration-history table is absent and the Supabase migration list is empty. The 28-Nov schema reconstruction is explicitly a snapshot, not an applied historical chain. The B2F SQL archive is validation-only; B2G mail/push SQL is source-candidate only.

### Reconciliation of the two earlier designs

The Session 34 B2F compatibility plan proposes a curated `security_invoker` v2 view contract and a bounded invoker `jobs.search` where compatibility/public API need exists. Session 469 proposes a private `jobs` schema and static-only first-party discovery unless an external consumer is evidenced. These recommendations are alternatives, not conflicting production approvals. The owner decision register contains no specific Jobs API contract decision.

### Current decision gate

1. **Private/static-only target** is appropriate only after the owner confirms there is no supported external consumer and no public database API requirement. It should remove `jobs` from exposed Data API schemas and deny anon/auth access to its relations/functions.
2. **Curated public API target** is appropriate if a genuine external consumer or explicit product API requirement is confirmed. It should expose only versioned `security_invoker` projections, safe columns and explicit publication policies; legacy owner-privileged views and source/watch operations remain unavailable; any retained search RPC must be bounded and invoker-based.
3. Both choices require an authoritative baseline, consumer/dependency mapping, clean-PostgreSQL validation, rollback/recovery plan and specific owner approval before production DDL, ACL or Data API settings changes.

No default has been silently selected. Preserve both as design candidates until the owner/product contract is resolved. Do not use the validation migration chain as a production baseline or replay candidate.

---

# Jobs Data API least-privilege disposition — Session 469

Date: 11 December 2026
Status: REVIEWED DESIGN CANDIDATE — NOT APPROVED FOR PRODUCTION EXECUTION
Workstream: B2G-9.3 / F9.3-007 / F9.3-010 / F9.3-011
Starting PR #32 HEAD: 83859da0965493a20e924cbc4a11af2e7669e268

## 1. Executive disposition

The current Jobs-schema Data API surface is broader than the inspected first-party product needs. The first-party Jobs search path inspected in Session 468 reads generated static /jobs/search.json; no inspected first-party path calls the eight database views or jobs.search. GitHub code-search queries for jobs.search, /rest/v1/rpc/search, and the eight view names returned zero indexed matches, but code search is not a complete repository or external-client inventory. External consumers remain UNKNOWN.

Recommended target: keep the operational/canonical jobs schema out of the public Data API. Continue serving first-party public Jobs discovery from the generated static artifacts already used by the app. If a genuine external/public database API consumer is later evidenced and approved, create a deliberately small, separately named API contract over public-safe data; do not expose operational source/watch tables or turn the current broad views into invoker views without a full permission design.

This is a design recommendation, not a production change. The owner must approve changes to exposed schemas, grants, RLS, views and function ACLs. No such change was made in this session.

## 2. Evidence refreshed

- PR #32 remains OPEN / DRAFT / UNMERGED at 83859da0965493a20e924cbc4a11af2e7669e268, based on PR #31 at b4f50c6ab5716a1365645298347e6cc46e63145b.
- Actions run 48632752034 completed SUCCESS on exact PR #32 HEAD; web-regression and mail-lifecycle both succeeded. This validates checked source/workflow suites only; it does not execute database DDL or prove HTTP reachability.
- Supabase project grpljrehqhauydoxvgwx remains ACTIVE_HEALTHY on PostgreSQL 17.11. Live migration listing returned an empty array.
- Supabase Security Advisor reports eight jobs SECURITY DEFINER views and specifically identifies jobs.search(q text) as anonymously executable through /rest/v1/rpc/search. This confirms advisor route mapping, not a captured unauthenticated HTTP response or successful request.
- Live definitions were re-read. Only schema/function definitions, object metadata and aggregate counts were queried; no individual contact, recipient, endpoint, message or user values were read.
- Jobs schema contains 19 base tables, eight views and two functions. Owner-provided dashboard figures 25/54 tables and 7/9 functions remain a different, unreconciled inventory.

## 3. Object-by-object disposition

| Object | Live concern | Recommended target | Access disposition |
|---|---|---|---|
| jobs.authority_public | Projects contact JSON and notes; retired-row predicate also includes rows with a host. | No DB API needed for current first-party path. Future public projection only reviewed identity fields: slug, name, name_bn, host, category, public_label, approved source URL and explicit status rule. | Remove anon/auth view access after external consumer check and owner approval. Never expose contact/notes by default. |
| jobs.exam_public | Exam identity, authority slugs, stages, subjects, posts covered and source URL. | Static generated artifact remains first-party contract; future API only if evidenced. | Remove anon/auth access pending contract. |
| jobs.notice_public | Published-only predicate, but also projects memo, public_state, dates and href. | Static published-notice artifact; review memo before any public API. | Remove anon/auth access pending contract. |
| jobs.post_public | Post identity/group/department/source URL. | Static generated artifact; future API only if required. | Remove anon/auth access pending contract. |
| jobs.register_public | Aggregates register totals and member authority slugs. | Treat as internal coverage/QA metadata unless a public use case is approved. | Remove anon/auth access pending classification. |
| jobs.source_public | Exposes enabled source rows, watch_urls and parser. | Operational ingestion configuration, not a public catalogue. | Remove anon/auth access; never expose parser/watch configuration. |
| jobs.vacancy_public | No publication-state predicate. | Do not expose until linked to a provably published notice and public lifecycle is defined. | Remove anon/auth access. |
| jobs.watch_public | Exposes parser family, methods, TLS profile, deep links and district path. | Internal operational/transport configuration only. | Remove anon/auth access; no public replacement. |
| jobs.search(q text) | SECURITY DEFINER; anon/auth EXECUTE; blank query returns 40 mixed results; Advisor maps /rest/v1/rpc/search. | Keep static /jobs/search.json. Future RPC only if needed, SECURITY INVOKER over curated public data, non-empty/minimum-length input, bounded output. | Revoke anon/auth EXECUTE after external consumer review and owner approval. |
| jobs.bump_live_version() | SECURITY INVOKER trigger routine; default/PUBLIC EXECUTE metadata and mutable search_path. | Trigger-only maintenance function; fix search_path and remove client/PUBLIC execute only after trigger semantics are verified. | No client API purpose; cleanup in reviewed migration. |

## 4. Broader SECURITY DEFINER function dependency review

The live Security Advisor reports seven anon-executable SECURITY DEFINER functions across the exposed public/jobs schemas. They must not be treated as one uniform revocation set. Live function definitions, effective role privileges and catalog dependencies were inspected read-only:

| Function | Definition / dependency evidence | Recommended disposition |
|---|---|---|
| `jobs.search(q text)` | SECURITY DEFINER; anon/auth EXECUTE; no RLS-policy or trigger dependency; Advisor maps `/rest/v1/rpc/search`. | Candidate to revoke anon/auth after external consumer inventory and owner approval; static search already serves inspected first-party route. |
| `public.is_owner_admin()` | SECURITY DEFINER; returns whether `auth.uid()` has owner role. Referenced by numerous RLS policies across public tables and Storage objects. | Do NOT blanket-revoke. Preserve execution for roles that evaluate these policies; harden/validate function body and policy role targeting as a separate security review. |
| `public.apexia_current_profile_role()` | SECURITY DEFINER; returns role only for `auth.uid()`. Referenced by the `profiles` own-profile update policy's WITH CHECK expression. | Do NOT blanket-revoke without replacing/testing the policy dependency; verify anon returns NULL and authenticated users can only resolve their own role. |
| `public.handle_new_user()` | SECURITY DEFINER trigger function; trigger attached to `auth.users`. | Trigger-only; remove direct client/PUBLIC EXECUTE if safe after trigger creation/operation regression and owner approval. Do not remove trigger. |
| `public.prevent_profile_role_escalation()` | SECURITY DEFINER trigger function; trigger attached to `public.profiles`. | Trigger-only; preserve trigger and role-escalation guard. Restrict direct client execute only after trigger regression; inspect its current_role trust logic in a dedicated test. |
| `public.mail_sent_today()` | SECURITY DEFINER; returns daily sent-mail count from mail_log; no catalog policy/trigger dependency found. | Aggregate disclosure. No proven client consumer in this review; inventory UI/worker consumers. If admin-only, move behind trusted server path or enforce explicit owner authorization and revoke anonymous execution. |
| `public.push_sub_count()` | SECURITY DEFINER; returns count of alert-enabled push subscriptions; no catalog policy/trigger dependency found. | Aggregate disclosure. No proven client consumer in this review; inventory UI/worker consumers. If admin-only, move behind trusted server path or enforce explicit owner authorization and revoke anonymous execution. |

The same catalog review shows `jobs.bump_live_version()` is attached to a trigger on `jobs.job_notices`; it is SECURITY INVOKER and has default/PUBLIC execute metadata plus mutable search_path. Treat it as trigger-only: preserve the trigger, set a fixed safe search_path, and restrict direct execute only after verifying PostgreSQL trigger operation and a regression test.

Two of the public SECURITY DEFINER helpers are part of RLS authorization mechanics. In particular, `is_owner_admin()` is referenced by owner policies on multiple content/admin tables and Storage objects; revoking its EXECUTE could break legitimate owner RLS evaluation. The safe least-privilege outcome is not “revoke every advisor finding”; it is “retain only the helper functions required by verified policy dependencies, while making all trigger-only and unused aggregate/RPC functions non-client-callable.”

These dependency results materially expand F9.3-011 beyond the Jobs views/RPC. No function ACL, trigger, policy or function definition was changed.

## 5. Target architecture

### Phase A — minimum-risk first-party posture
1. Retain static Jobs artifacts and generation/validation as the first-party read contract.
2. Do not add browser database clients or RPC calls.
3. After external consumer inventory and owner approval, remove jobs from Data API Exposed Schemas and revoke anon/auth access to the eight legacy views and jobs.search. Schema exposure and SQL ACLs are separate controls; verify both after any approved change.
4. Keep operational source/watch configuration accessible only to trusted server-side ingestion/admin roles.
5. Keep Jobs base tables RLS-enabled as defense in depth.

### Phase B — only if a public database API is required
1. Define exact endpoints, fields, filters, publication rules, cache/refresh expectations and consumer owners.
2. Keep canonical operational tables in a non-exposed schema if feasible; expose a dedicated API schema only after owner approval.
3. If using security_invoker=true, grant only required columns and add RLS policies for publication rules. Do not grant whole-table SELECT merely to make current invoker views work.
4. Prevent direct access to operational tables through the Data API. Test schema moves and all app, trigger, function, migration and ingestion dependencies.
5. Avoid SECURITY DEFINER RPC unless a documented need requires it. Any retained function needs fixed search_path, explicit role allow-list, bounded input/output, reviewed owner and explicit EXECUTE ACL.

## 6. Migration and production safety gate

The production migration registry is empty. This does not mean production has no schema objects; it means the migration ledger cannot establish how the live schema was created or which historical migrations are authoritative.

Before any DDL/ACL change: recover actual deployed schema and object definitions; reconcile production with repository migrations and historical validation/staging SQL without replaying it; identify view/function/table/trigger/grant/policy and app/worker dependencies; generate a CLI-based migration from a reproducible local baseline; validate against disposable clean PostgreSQL/Supabase; compare before/after catalogs; prepare rollback/recovery; obtain explicit owner approval for exact SQL and impact.

Do not blanket-revoke, drop views, move schemas, alter Data API exposed schemas, or apply hand-written production migrations as a shortcut. B2F staging SQL remains historical design evidence, not production authority.

## 7. Required tests for a future change

- anon/auth positive and negative Data API tests for every approved object;
- direct table access denied for internal source/watch/configuration relations;
- contact, notes, parser, TLS, egress and diagnostic fields absent from public responses;
- published-notice filter and vacancy-to-published-notice linkage enforced;
- empty/short/long/malformed search inputs and bounded results;
- trigger-based live-version increment still works after function ACL/search_path change;
- static /jobs/search.json generation and consumer regression remains green;
- schema-cache reload and immediate REST behaviour checked after grants/schema changes;
- Security Advisor rerun with zero unintended Jobs findings;
- anon, authenticated and service-role behaviour documented separately.

## 8. Open decisions and exit criteria

| Item | Status |
|---|---|
| First-party dependency on Jobs views/RPC | No dependency found in inspected paths; broader inventory incomplete |
| External/partner consumers | UNKNOWN |
| Public API contract | Not approved / not established |
| Recommended posture | Private operational jobs schema + static first-party public artifacts |
| Owner approval for schema/ACL change | Not yet obtained for this exact plan |
| Authoritative migration baseline | BLOCKED — live migration registry empty |
| HTTP/PostgREST request evidence | Advisor confirms RPC route mapping; actual anonymous request NOT RUN |
| F9.3-007 | PARTIAL / OPEN |
| F9.3-011 | OPEN |

This design advances analysis but does not close F9.3-007/011. No production SQL, ACL, RLS, exposed-schema setting, function, deployment or data was changed.

## 9. References
- Supabase Views guide: https://supabase.com/docs/guides/database/views
- Supabase Data API exposure and grants changelog: https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically
- Live Security Advisor findings queried 11 December 2026.
- Session 468 object-level audit: session-reports/SESSION-2026-12-11-468-senior-B2G9-3-jobs-api-object-reachability.md


## 10. Session 470 addendum — direct base-table access and HTTP probe status

Session 470 extended this design beyond views/RPCs to the three Jobs base tables already carrying client SELECT grants:

| Relation | Anon role simulation | RLS policy | Additional column-level exposure confirmed |
|---|---:|---|---|
| `jobs.job_sources` | 215 rows | `USING (true)` | `watch_urls`, `parser`, `egress`, `diag_conclusion`, `diag_at`, `diag_detail` |
| `jobs.job_notices` | 7 published rows | `state = 'published'` | `memo`, `payload`, `signature`, `source_file`, `stage` |
| `jobs.jobs_live_version` | 1 row | `USING (true)` | Public version metadata |

RLS is enabled on all three; FORCE RLS is false. The counts were obtained with an explicit `SET LOCAL ROLE anon` simulation and count-only SELECTs; no row payloads or metadata values were retrieved. All 215 currently visible source rows are enabled, so a stricter `enabled=true` row predicate would not change the present row count; the more important current least-privilege gap is the broad column projection. The published-only notice row predicate is already effective, but the table-level SELECT grant still allows the simulated role to select operational notice fields.

The November 28 B2F validation-only security migration demonstrates a narrower candidate: explicit column grants, enabled-source policy, and curated `security_invoker` public projections. It is explicitly NOT production-approved and must not be replayed. The production migration registry is still empty; establish an authoritative live schema baseline and create/review a reproducible migration before any production ACL/RLS/view/schema changes.

The anonymous HTTP probe is committed at `scripts/security/b2g93-jobs-api-anon-http-probe.mjs`, with a job in the existing `.github/workflows/b2g93-mail-lifecycle.yml`. It uses the existing publishable key solely as an API key, sends no bearer token, limits table checks to HEAD/zero-row projections and uses a unique no-match RPC query. It prints only status/count metadata, never row bodies. Local DNS prevented a direct request; GitHub reported no Actions run/status for current candidate `42b0f3a...`. Accordingly, HTTP is NOT RUN and F9.3-007 remains PARTIAL/OPEN.

Consumer review remains bounded: the inspected first-party Jobs pages and generator use static `/jobs/search.json`; no Jobs-view/RPC consumer was found in those checked paths. External/partner consumers remain UNKNOWN. Retain the earlier recommendation—private operational schema plus static first-party artifacts—as a candidate only until complete consumer inventory, owner approval and migration-baseline recovery. No production changes were made in Session 470.


## Session 471 addendum — confirmed HTTP reachability and zero-row probe correction (12 December 2026)

Actions run `48646292140` completed successfully on PR #32 source SHA `9a95980a49138644a47687439c28b3f70eff67bb`. It confirmed HTTP 200 anonymous reachability for `job_sources`, `job_notices`, `jobs_live_version`, selected operational-column projections, public Jobs views and `jobs.search`; `jobs.watch_config` was denied with HTTP 401. This upgrades the earlier “HTTP not run” status to confirmed route reachability. It is not evidence of a breach, exfiltration or successful hostile write.

**Probe-method correction:** the earlier script used `Range: 0-0` on three base-table GET requests. Although the response values were not logged, those requests returned one projected sample row to the hosted runner. The prior Session 470 phrase “HEAD/zero-row” was inaccurate for those checks. Session 471 corrected the script to use HEAD plus `limit=0` for every relation and field projection; the search RPC uses a unique no-match query and verifies an empty array.

Corrected probe Actions run `48949985733` completed SUCCESS at exact PR #32 source SHA `57337afe570dbbb036b3dd84ecc20cf457a06170`. The log shows nine anonymous route/projection checks HTTP 200 and the restricted negative control HTTP 401, with no relation rows returned. The exact file is `scripts/security/b2g93-jobs-api-anon-http-probe.mjs` (blob `fcc3f37e1b43a1dd73c426ae65c08a317806a256`).

Updated dispositions:
- F9.3-007: anonymous Jobs HTTP reachability CONFIRMED; hostile-path/security acceptance remains OPEN.
- F9.3-011: least-privilege gap remains OPEN; three base relations, eight SECURITY DEFINER Jobs views and `jobs.search` are within the confirmed anonymous read surface.
- F9.3-010: production migration baseline remains OPEN and blocks any production DDL/ACL/schema change.

External/partner consumers remain UNKNOWN. First-party Jobs search inspected in Sessions 468–470 uses static `/jobs/search.json`; do not infer the absence of other external consumers. No production SQL, ACL, RLS, Data API Exposed Schemas, function, migration, deployment, schedule, provider or data mutation occurred. The eight-view design remains candidate only pending external consumer disposition, authoritative live migration baseline, exact migration validation, rollback plan and specific owner approval.

## Session 495 addendum — aggregated execution-role cross-check (15 December 2026)

Read-only pg_stat_statements returned normalized INSERT/CTE statement families containing `extensions.digest` under database role `postgres` (entries with 5 and 1 calls) and verification SELECT families under `supabase_read_only_user` (entries with 13, 6, 5 and 1 calls). Their stats_since values span 15–16 November 2026 and align with the Phase‑15 publication/verification artifact history.

This corroborates role-level provenance for publisher and verification statement families. Because pg_stat_statements normalizes constants and aggregates calls, it does not map each individual call to a specific SQL file, bundle hash or exact run; it is not a complete audit log.

Both `extensions.digest(text,text)` and `extensions.digest(bytea,text)` remain postgres-owned pgcrypto members. Live `has_function_privilege` checks are true for anon, authenticated, service_role, supabase_read_only_user, dashboard_user and postgres on both overloads. Existing object ACLs are not changed by ALTER DEFAULT PRIVILEGES.



## Session 500 addendum — exact Jobs view projections and SECURITY DEFINER function disposition (15 December 2026)

### Fresh read-only catalogue result

A fresh PostgreSQL 17.11 catalogue query returned all eight target Jobs views. Every view is owned by `postgres`, has no `security_invoker=true` reloption (`reloptions=[]`), and has effective SELECT for both `anon` and `authenticated`. No view data rows were queried.

| View | Current projection / predicate | Read-only security disposition |
|---|---|---|
| `jobs.authority_public` | `slug, name, name_bn, host, category, roles, public_label, status, origin, contact, notes, source_url`; predicate `status <> 'retired' OR host IS NOT NULL`. | `contact` and `notes` require explicit public-data approval; not safe to assume all contact JSON/notes are public. |
| `jobs.exam_public` | `slug, name, name_bn, authority_slugs, stages, subjects, posts_covered, source_url`; no publication predicate. | Could support public taxonomy, but keep private/static until a public projection contract is approved. |
| `jobs.notice_public` | `host, item_key, kind, title, memo, href, start_date, end_date, deadline, public_state, authority_slug`; predicate `state='published'`. | Published predicate is useful; `memo` still needs classification and column-level approval. |
| `jobs.post_public` | `slug, name, name_bn, group_code, department_slug, source_url`; no publication predicate. | Likely public taxonomy, but no current database API consumer has been evidenced; static artifact remains the first-party contract. |
| `jobs.register_public` | `key, title, total, named, members` (aggregated authority slugs); no publication predicate. | Treat counts/member coverage as internal until a product use is approved. |
| `jobs.source_public` | `slug, name, host, category, cadence, status, public_label, watch_urls, parser`; predicate `enabled`. | `watch_urls` and `parser` are ingestion/monitoring configuration and should not be public by default. |
| `jobs.vacancy_public` | `slug, title, authority_slug, posts, notice_ref, posted_on, deadline, selection_method, source_url`; no publication-state predicate. | Do not expose until linkage to a published notice and vacancy publication lifecycle are enforced. |
| `jobs.watch_public` | `authority_slug, host, cadence, listing_url, parser_family, methods, tls_profile, deep_links, district_path`; predicate `enabled`. | Crawler, transport and routing configuration; internal operational data, not a public catalogue. |

The exact-head HTTP probe exercised only three of these eight views: `authority_public`, `source_public`, and `notice_public`. The remaining five view routes were not individually probed. The probe also checked the three previously identified Jobs base relations/projections and `jobs.search`; relation requests used HEAD/`limit=0`, so no relation row bodies were returned.

### Fresh SECURITY DEFINER function definitions and consumers

A read-only `pg_proc` query confirms all seven functions are owned by `postgres`, SECURITY DEFINER, and effectively executable by both `anon` and `authenticated`. The result below distinguishes authorization/policy helpers, trigger infrastructure, public search and operational aggregates:

| Function | Live definition / dependency | Recommended disposition |
|---|---|---|
| `jobs.search(q text)` | SQL, STABLE, fixed search path `jobs, pg_temp`; combines authority, exam, post and published notice matches; returns up to 40 rows. `coalesce(q,'')` means an empty/null query becomes `%%` and can return the first 40 matching records. | Anonymous route is confirmed reachable, but only the unique-no-match case was tested. First-party search currently uses generated static JSON. Unless the owner explicitly retains this public API, prefer private/static-only; otherwise define a narrow invoker-based API with non-empty bounded input and safe columns. |
| `public.apexia_current_profile_role()` | Returns `profiles.role` for `id=auth.uid()`; fixed `public, pg_temp` search path. Referenced by the own-profile role policy (see Session469 dependency review). | Preserve policy semantics; check whether anon invocation is needed (it returns no matching profile for null UID). Do not blanket revoke without replacing/testing the policy dependency. |
| `public.is_owner_admin()` | Returns whether `auth.uid()` has role `owner`; fixed `public, pg_temp` search path. Used by owner authorization RLS policies, including Storage policy dependencies recorded in the existing design. | Preserve execution for policy evaluation; ensure only the current UID is evaluated. Do not blanket revoke or change security mode without policy regression tests. |
| `public.handle_new_user()` | SECURITY DEFINER trigger function; inserts a `student` profile for `NEW.id`; enabled trigger `on_auth_user_created` on `auth.users`. Its configured search path is `public`. | Trigger-only infrastructure. Preserve the enabled trigger and profile initialization. Evaluate direct client/PUBLIC EXECUTE separately and prove the trigger still works before any approved ACL change. |
| `public.prevent_profile_role_escalation()` | SECURITY DEFINER trigger function; rejects untrusted insert/update changes to privileged roles; enabled trigger `trg_prevent_profile_role_escalation` on `public.profiles`. Search path `public, pg_temp`. | Critical role-escalation guard. Preserve the trigger/function behaviour; test trusted and untrusted paths before any separately approved ACL/search-path change. |
| `public.mail_sent_today()` | Counts `public.mail_log` rows with status `sent` since current day boundary; SECURITY DEFINER, search path `public`. | Aggregate operational metric; no intended public consumer established here. Prefer trusted admin/server access, subject to complete caller search and approval. |
| `public.push_sub_count()` | Counts alert-enabled rows in `public.push_subscriptions`; SECURITY DEFINER, search path `public`. | Aggregate operational metric; no intended public consumer established here. Prefer trusted admin/server access, subject to complete caller search and approval. |

Only `jobs.search` among these seven functions was exercised by the Session500 anonymous HTTP probe. The six `public.*` functions were not invoked. Trigger-return functions are deliberately not called as HTTP probe targets.

### Current API-contract recommendation

The owner's confirmation that there are no third-party RPC consumers resolves the prior **RPC** consumer uncertainty, but does not itself select a public Jobs REST/RPC contract or prove all possible external REST consumers absent. The existing first-party web search uses generated static `/jobs/search.json` artifacts (Sessions469/472). Accordingly, retain the earlier **private operational Jobs schema + static first-party artifacts** proposal as the preferred design candidate unless the owner identifies a supported database API requirement. This is not authorization to change the exposed-schema list or production ACLs.

The current dashboard evidence still shows `jobs` among exposed schemas, 25/54 tables and 7/9 functions exposed, with automatic exposure of new tables ON. The exact per-object toggles among the 25/54 and 7/9 were not enumerated by the owner's screenshots. The current anonymous probe proves only the specific route statuses listed in the Session500 report.

### Production-safety boundary

The production application migration registry remains empty and the authoritative schema-only/migration-provenance baseline remains absent. **F9.3-010 therefore continues to block every production DDL, view change, function alteration, GRANT/REVOKE, RLS/policy or Data API exposed-schema change.** Do not perform a blanket revocation or switch all views to SECURITY INVOKER: RLS-enabled base tables with no policies could turn intended public projections into empty results, and policy/trigger helper functions have dependencies. Any future migration needs per-object caller proof, an explicit owner API-contract decision, a reproducible production baseline, clean-database tests, dependency/rollback verification and specific owner approval. No production object or setting was changed in Session500.
