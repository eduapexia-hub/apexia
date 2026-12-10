# Senior Session 469 — B2G-9.3 Jobs Data API least-privilege design

Date: 11 December 2026  
Work ID: B2G9-3-JOBS-API-468 (continuation)  
Branch: senior/b2g93-alert-runtime-truthfulness-2026-12-10  
PR #32 starting HEAD: 83859da0965493a20e924cbc4a11af2e7669e268  
Design commit: 94fb07c8d739a886688ef8676937777e4b75ef0b  
Last recorded predecessor checkpoint: fd32557d242062d0d517f3e0b840b8b4fe3c4e4f. This report is in a later docs-only descendant; re-fetch live PR #32 HEAD before next write. No CI run was created for docs-only changes.

## Continuity and validation

Read Library master protocol v84173 and relevant project-control records. PR #32 remained OPEN/DRAFT/UNMERGED at the starting SHA. Actions 48632752034 completed SUCCESS on that exact head; both web-regression and mail-lifecycle passed. These are source/workflow suites only, not SQL or HTTP proof.

## Read-only production evidence

Supabase project grpljrehqhauydoxvgwx is ACTIVE_HEALTHY on PostgreSQL 17.11. Live migration registry returned an empty array. Eight Jobs view definitions and both Jobs functions were re-read from catalogs. Security Advisor identifies eight Jobs SECURITY DEFINER views and explicitly maps jobs.search(q text) to anon-callable /rest/v1/rpc/search. This is advisor route metadata, not a captured unauthenticated HTTP response. Advisor also flags mutable search_path for jobs.bump_live_version().

Live definitions show authority_public includes contact/notes; source_public includes watch_urls/parser; watch_public includes parser family, methods, TLS profile, deep links and district path; vacancy_public has no publication-state predicate; notice_public filters published but includes memo; jobs.search is SECURITY DEFINER, anon/auth executable and has no minimum-query gate. Only definitions, metadata and aggregate counts were queried; no contact, user, endpoint, recipient or message values were read.

## Consumer inventory boundary

Session 468 inspected the first-party Jobs search client and found generated static /jobs/search.json, not the Jobs views/RPC. GitHub code-search queries for jobs.search, /rest/v1/rpc/search and view names returned zero indexed matches. Index coverage is not complete and cannot see external clients. First-party dependency was not found in checked paths; external consumers remain UNKNOWN. Do not revoke access before this is reconciled or an owner-approved break-glass decision is recorded.

## Design

Created docs/project-control/JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md. Recommendation: keep operational/canonical jobs schema out of public Data API; continue static /jobs/search.json for first-party public discovery; treat authority contact/notes, parser/watch URLs, watch transport config, internal register aggregates and unfiltered vacancy rows as non-public by default. Remove anon/auth access to legacy views and jobs.search only after external consumer review and explicit owner approval. Review jobs.bump_live_version() trigger-only ACL/search_path separately.

Do not blindly set security_invoker=true: caller privileges and underlying RLS then apply, while current anon/auth roles lack SELECT on most underlying tables. Broad grants just to make invoker views work could expose base tables. Any future API requires a separate explicit field/publication contract, least-privilege column grants/RLS and direct-table protections.

## Broader SECURITY DEFINER dependency review

Advisor reports seven anon-executable SECURITY DEFINER functions. Catalog dependencies identify two RLS helper functions that must not be blanket-revoked: is_owner_admin() is referenced by multiple public-table and Storage policies; apexia_current_profile_role() is referenced by the profiles own-update policy. handle_new_user() and prevent_profile_role_escalation() are trigger-only; mail_sent_today() and push_sub_count() return aggregate counts with no policy/trigger dependencies found; jobs.bump_live_version() is a trigger on jobs.job_notices. No function ACL, trigger or policy was changed. See JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md for the detailed matrix.

## Gate disposition

- F9.3-007: PARTIAL / OPEN — advisor confirms RPC route mapping; actual anonymous HTTP request, external consumer inventory and hostile-path tests remain.
- F9.3-010: OPEN — production migration registry empty; authoritative live schema baseline required before DDL/ACL changes.
- F9.3-011: OPEN — design recorded; owner approval, consumer inventory and least-privilege implementation/testing remain.

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 not started; M5 not accepted; M6 closed/not eligible.

## Non-actions

No production SQL, DDL/DML, grants/revokes, RLS/policy, function deployment, Exposed Schemas change, HTTP request, user-data read, deletion, deployment, paid resource, CI trigger, merge, PR lifecycle change or branch rewrite. Documentation/design only.

## Next action

Complete fuller repository/external-consumer dependency inventory; define a read-only HTTP test plan; recover authoritative live schema/migration baseline. Only after those gates and explicit owner approval may a production least-privilege migration be generated and tested.
