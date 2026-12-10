# Senior Session 466 — B2G-9.3 production runtime and scheduled-lifecycle reconciliation

**Date:** 10 December 2026  
**Work ID:** `B2G9-3-PROD-RUNTIME-466`  
**Active package:** M5 → B2G-9.3  
**Starting PR #30 HEAD:** `d79ce579bff0ead40410d89149adca146bc1c472`  
**Starting PR #31 HEAD:** `05a54c3e1596042d1f3324fe18e61609b2b46a95` (draft control branch stacked on PR #30)

## 1. Executive result

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. This session completes a read-only reconciliation of the live Supabase runtime against the current PR source and the 11-finding closure ledger. It does not close 9.3 or authorize 9.4.

The key new finding is that production mail and push delivery are **not dormant**. Four active Cron jobs target the deployed mail/push Edge Functions. Scheduler histories show successful invocations. The 12 latest retained matched instant-mail and 12 push-news responses returned HTTP 200 and reported `sent=0`. The current database has one profile with no alert-email value and zero push subscriptions. This supports zero sends in those sampled responses; it does not prove no historical message was ever delivered, and it does not make the delivery capability disabled.

Production still runs old Edge Function versions (mail v4; push v3), while branch source contains newer lifecycle/validation logic. Deployed push v3 has no unsubscribe handler, but current UI source calls unsubscribe. New branch push source depends on a rate-limit RPC/table missing from production. The mail cross-day retry defect and non-atomic global cap remain. Manual accessibility, data-rights fulfilment, independent review and owner acceptance remain outstanding.

No application source, canonical data, production data, schema, migration, grant, RLS policy, RPC, function deployment, Cron schedule, secret, provider, mail, push, billing, merge or PR lifecycle action was changed. This session records evidence and blockers only.

## 2. Repository and automated evidence

- PR #30 remains **OPEN / DRAFT / UNMERGED**, branch `senior/b2g92-truthfulness-audit-2026-12-10`, observed HEAD `d79ce579bff0ead40410d89149adca146bc1c472`.
- PR #31 remains **OPEN / DRAFT / UNMERGED**, branch `senior/control-centre-m5-m6-reset-2026-12-10`, stacked on PR #30. This report and control-centre updates are written on PR #31 only.
- Exact application/workflow candidate `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5` passed Actions run [48504464082](https://github.com/eduapexia-hub/apexia/actions/runs/48504464082). It includes Node truthfulness assertions; Deno mail lifecycle/fake-client/SDK-builder tests; Edge Function type-check; TypeScript; production build; and B2G-8.3–8.6 regression steps.
- Compare records show later PR #30 changes from that candidate are project-control documentation/report files. PR #31 is also control documentation. No application/workflow source changed in this session, so no new source CI run is claimed.
- CI success is not proof of deployed function behavior, provider delivery, real browser/device/assistive-technology behavior or operational data-rights fulfilment.

## 3. Production runtime observations — read-only

### 3.1 Deployed functions

- `mail-lifeline`: ACTIVE version **4**, deployed digest `ffb778e4dd6eb587d5f1d00d1d32a444d460ed49244d5a7bafe4d7d92b094669`.
- `push-lifeline`: ACTIVE version **3**, deployed digest `bec4218d315565d24a2be9a1af9f75249356a3ba949e9e7b27d50665df827a0c`.
- Both Edge Function endpoints have JWT verification disabled. Legacy mail send modes use the configured shared-key guard; no key, secret or header value was retrieved or recorded. The legacy push subscription/heartbeat route is publicly callable; send modes are separately guarded.

### 3.2 Active Cron jobs

| Job | Schedule (UTC cron syntax) | Retained runs | Succeeded | Latest recorded start (UTC) |
|---|---:|---:|---:|---|
| `apexia-mail-digest` | `30 2 * * *` | 30 | 30 | 2026-12-10 02:30 |
| `apexia-mail-instant` | `15,45 * * * *` | 1,436 | 1,436 | 2026-12-10 11:45 |
| `apexia-push-news` | `5,35 * * * *` | 1,435 | 1,435 | 2026-12-10 11:35 |
| `apexia-push-reengage` | `30 3 * * *` | 30 | 30 | 2026-12-10 03:30 |

The Cron histories show successful scheduler SQL executions; success alone does not prove provider delivery. For the 12 latest retained matched instant-mail and 12 push-news request/response pairs, each HTTP response was 200 and the parsed response field reported zero sends. Retained response evidence did not provide a verified delivery count for every digest/re-engagement run. Raw Cron commands, headers, request bodies and secrets were not read.

### 3.3 Current production data counts

Read-only aggregate queries returned:
- `profiles`: 1 row; the sampled profile has no `alert_email`, `signup_city`, `signup_region`, `dob` or `district` value.
- `push_subscriptions`: 0 rows.
- `mail_log`: 1 row dated 2026-11-10; 0 pending and 0 failed rows.

No individual profile, recipient, push endpoint, subscription key, message body or auth row was selected. These narrow current-table counts do not establish a complete historical/provider/backup/browser inventory.

### 3.4 Source-versus-production mismatch

- Production mail v4 is the legacy pre-send logging implementation, not the newer pending/sent/failed/retry source on the branch. The mail Cron schedules are active; therefore branch tests do not validate the currently scheduled production implementation.
- Production push v3 has no `unsubscribe` handler. Current `PushSetup` sends an `unsubscribe` request, so its browser-removal path does not work against deployed v3 as written.
- Branch `supabase/functions/push-lifeline/index.ts` adds validation and unsubscribe but calls `public.consume_push_rate_limit`. Production catalog checks returned no such function and no `push_rate_limits` / `push_rate_limit_buckets` relation. Deploying this branch function unchanged would fail closed. The R-018 migration is explicitly validation-project-only; it is not production evidence or permission to apply it.
- Source/privacy copy describes push delivery as disabled, but deployed push v3 and active news/re-engagement schedules show that production delivery capability is present. The bounded evidence is that sampled recent responses report zero sends and the current registry contains no push subscriptions—not that delivery is disabled or historically absent.

## 4. Read-only security and data-rights assessment

### 4.1 RLS and owner checks

RLS is enabled on the checked application tables. Source `OwnerGate` authenticates the user and reads the server-side profile role; production `is_owner_admin()` checks the signed-in user's `profiles.role`. Owner-only policies exist for `site_settings`, `plans`, `email_jobs`, `audit_logs` and content-admin writes. `profiles` uses own-row policies plus owner-only all-profile reads; `attempts`, `follows` and `lesson_progress` are scoped to `auth.uid()`. The browser-local PIN is a UI convenience, not the privileged-operation boundary.

### 4.2 Grants and SECURITY DEFINER objects

- `anon` and `authenticated` retain broad table privileges on checked public relations, including SELECT/INSERT/UPDATE/DELETE/TRUNCATE/REFERENCES/TRIGGER. `mail_log`, `push_subscriptions` and `push_log` have RLS enabled but no row policies. Normal row-level operations are therefore default-denied by RLS, but TRUNCATE/REFERENCES are not governed by RLS. No direct PostgREST/HTTP TRUNCATE path was demonstrated; this is excessive least privilege, not a proven remote exploit.
- Supabase security advice flags eight `jobs` views as SECURITY DEFINER: `authority_public`, `exam_public`, `notice_public`, `post_public`, `register_public`, `source_public`, `vacancy_public` and `watch_public`. Anon/auth have `jobs` schema USAGE and SELECT on these views. Selected columns include contact/notes and source-watch/parser configuration. `jobs.search(text)` is SECURITY DEFINER and executable by anon/auth; its inspected query is static and parameterized.
- Database grants and view definitions are real, but active PostgREST exposed-schema configuration and anonymous HTTP reachability of `jobs` were not proven. Do not call this a demonstrated public API exploit or data breach. Verify API exposure and have the owner/security reviewer approve the public projection fields before changing grants/views.
- The advisor also flags selected public SECURITY DEFINER helper/aggregate functions, leaked-password protection disabled and other configuration warnings. Review exact reachability and impact; an advisor warning alone is not proof of exploitation.

### 4.3 Migration history

Supabase `list_migrations` returned an empty list; no `supabase_migrations.schema_migrations` relation/schema was visible in the inspected production catalog. This does not mean no SQL was ever applied—the live catalog contains active policies/functions. It means migration history cannot be inferred from repository files. The branch push function's missing rate-limit RPC is a concrete dependency to resolve before deployment. No migration was applied.

## 5. F9.3-001…011 disposition

| Finding | Session 466 disposition | Evidence / remaining gate |
|---|---|---|
| 001 — IP-derived location | **SOURCE REMEDIATED; HISTORICAL SCOPE QUALIFIED** | IPAPI city/region collection and Admin Students historical location projection/export were removed. The sole current profile row has no checked legacy values. External logs/backups/older copies remain unverified. No deletion. |
| 002 — Admin PIN / privilege boundary | **SOURCE + CATALOG CHECK PASS; MANUAL PATH OPEN** | PIN is convenience-only; OwnerGate checks authenticated user and server-side owner role; live owner RLS exists. Manual positive/negative route and write tests remain. |
| 003 — push unsubscribe / lifecycle | **BLOCKED — SOURCE/PRODUCTION MISMATCH** | UI expects unsubscribe; deployed v3 lacks it. Branch source implements it but depends on a rate-limit RPC/table absent from production. Current subscription count is zero; retention/account linkage/cleanup are undefined. |
| 004 — data-rights intake | **QUALIFIED / OPERATIONAL GATE OPEN** | Inbox monitoring coverage remains owner-confirmed. Mailbox access/delivery test, approved case process, identity verification, escalation/response target and fulfilment are not evidenced. Do not ask owner to reconfirm coverage or publish an untested SLA. |
| 005 — delivery-state claims | **BLOCKED — CLAIM DOES NOT MATCH DEPLOYED CAPABILITY** | Production has active mail/push schedules and old live functions. Twelve retained matched instant-mail and twelve push-news responses reported zero sends; current profile/subscription counts are one/no alert email and zero subscriptions. Not proof that delivery is disabled or that no historical delivery occurred. |
| 006 — responsive/accessibility | **BLOCKED — MANUAL EVIDENCE NOT RUN** | No real phone/browser, keyboard-only, screen-reader, contrast, 200% zoom, no-JS or supported Android-device test was run. CI assertions are not manual accessibility tests. |
| 007 — deployed security/user paths | **PARTIALLY VERIFIED; HOSTILE-PATH/API REVIEW OPEN** | Owner RLS and deployed catalog checked read-only. Broad grants, eight SECURITY DEFINER views and public helper execution need API reachability and negative-operation review. No exploit or data exposure was demonstrated. |
| 008 — mail-log lifecycle | **BLOCKED — DEPLOYED v4 STALE** | Branch pending/sent/failed/retry logic has passing fake-client/SDK-builder CI; active production v4 remains the old implementation and is scheduled. No deployment/provider test. |
| 009 — mail quota accounting | **CONFIRMED SOURCE DEFECT; IN-SCOPE OPERATIONAL BLOCKER** | Failed-row retry preserves prior-day `created_at`, so later same-day counts omit that accepted retry. Global reservation is non-atomic. Since production mail schedules are active, mail is in the operational 9.3 scope. Add attempt ledger/timestamp and atomic reservation; test cross-day retry, second same-day call and concurrency. Never repurpose `created_at`. |
| 010 — production migration history | **OPEN — DDL/DEPLOYMENT PREREQUISITE** | Migration list empty; no authoritative registry visible. Branch push function depends on missing rate-limit RPC/table. Reconstruct and review live schema/grant/function baseline before any production DDL. |
| 011 — least privilege / view reachability | **OPEN — BOUNDED SECURITY REVIEW REQUIRED** | Broad grants incl. TRUNCATE/REFERENCES; RLS blocks normal row access on no-policy mail/push tables, but TRUNCATE/REFERENCES remain outside RLS. Eight SECURITY DEFINER views and `jobs.search` have anon/auth database grants. No HTTP TRUNCATE or anonymous jobs API exploit proven. |

## 6. Relationship to B2G-8 and M5

- **B2G-8.3 remains separately OPEN / NOT SEALED.** Its offline-cache implementation, trust/manifest admission, atomicity, quota/eviction/rollback/read-back and supported-device gates are not closed by the 6/6 source regression test.
- **B2G-8.6 remains owner-sealed with qualifications under D-B2G-030.** The 2/2 static audit is consistent with the existing seal; no specific 8.6 regression was found and it was not reopened.
- Existing qualified seals D-B2G-031, D-B2G-034 and D-B2G-035 remain intact. D-B2G-035 is the qualified 9.2 seal/release, not a 9.3 acceptance.
- B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.

## 7. Required next actions

1. Resolve production runtime truth: with explicit approval, either change active production schedules/functions or bring public claims and consent paths into line with the actual scheduled runtime. This report does not change schedules or functions.
2. Fix branch-side mail quota accounting with a durable attempt/reservation ledger and atomic daily reservation; test cross-day retry, second same-day invocation and concurrency.
3. Prepare a separately reviewed push function + rate-limit migration pairing that supports unsubscribe. Do not replay validation-only R-018 or deploy current branch push source unchanged.
4. Reconcile the live production migration baseline and review mail/push grants, SECURITY DEFINER functions and `jobs` public projections; obtain specific approval before any DB/ACL/RPC/Auth/function change.
5. Run real responsive, keyboard, screen-reader, contrast, 200% zoom, no-JS, device and negative owner-path tests; verify data-rights intake/fulfilment without inventing retention or SLA.
6. Obtain independent review and record PASS / QUALIFIED / FAIL / BLOCKED for every frozen gate; then request explicit 9.3 owner acceptance.

**9.4 is not started.** The sequencing instruction is to proceed after 9.3 closes; its acceptance gates are not satisfied.

## 8. Safety

Read-only GitHub/Supabase inspection only. No raw Cron command, auth header, provider secret, recipient row or message body was retrieved. Only sanitized mode/status and non-identifying aggregate counts were recorded. No production setting, schedule, function, migration, schema, data, grant, RLS, Auth, RPC, provider, mail, push or deployment action was changed or triggered. No PR was merged/closed.
