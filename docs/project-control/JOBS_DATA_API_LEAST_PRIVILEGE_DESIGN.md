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
