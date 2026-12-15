# Senior Session 477 — frozen 9.3 finding matrix and mail-content safety integration

**Date:** 12 December 2026  
**Work ID:** `B2G9-3-FINDING-MATRIX-MAIL-SAFETY-477`  
**Workstream:** M5 / B2G-9.3 / F9.3-001…011  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**PR #32 base:** PR #31 at `b4f50c6ab5716a1365645298347e6cc46e63145b`  
**PR #32 source head after this session's code changes:** `9e69680e12ca2aba62f20d63b5ceb2c417de7155`  
**Source commits in this session:** `f1ada221a4257b26623a4e2a85f73a3acdc7ad25`, `41d4772d3f851e92c1d1d150e4445f7f7d0a8517`, `8573ffa0d65b7f10fcba4a19ab9f86ecf9910df1`, `9e69680e12ca2aba62f20d63b5ceb2c417de7155`.

## 1. Scope and continuity

Continued from Sessions 475–476. Reused the frozen B2G-9.3 scope in `M5_M6_MASTER_EXECUTION_PLAN.md §5.1`, the existing Session 466 F9.3-001…011 matrix, source/runtime evidence from Sessions 443–467, and the focused production/API/ACL evidence from Sessions 468–476. No 9.0–9.2, syllabus, authority, broad route or offline-cache re-audit was performed.

This session completed the next handoff action: consolidate all eleven findings into one disposition ledger and reapply the independently tested mail-content safety work from the stale PR #33 source candidate onto the current PR #32 source head. This avoided rewriting, rebasing, retargeting or closing PR #33.

**Frozen scope:** B2G-9.3 user-facing privacy, lifecycle, mail/push, API-security, responsive/accessibility and owner-path checks.  
**Excluded:** production SQL/DDL/migrations/grants/RLS/Auth/API settings, Edge Function or Cron deployment, mail/push provider sends, user-data reads/deletion, retention changes, secrets, billing, branch history changes, PR merge/close/retarget, B2G-9.4, M5 acceptance and M6 start.

## 2. Consolidated F9.3-001…011 disposition matrix

Status labels distinguish source work from runtime/manual/deployed acceptance. A source correction is not promoted to a deployed pass.

| Finding | Current evidence and disposition | Classification | Remaining exit evidence |
|---|---|---|---|
| **F9.3-001 — IP-derived location minimisation** | IPAPI city/region lookup and the Admin Students legacy location projection/export were removed from the reviewed application source. A narrow live profile sample found no value in the checked location fields. The source change is retained as **source-remediated / qualified**, not a historical erasure claim. | **Closed / qualified** for the reviewed source path; historical/provider/backup/alternate-path privacy residual remains qualified. | Do not infer deletion of historic rows, provider logs, backups or external copies. No deletion was attempted. Preserve this limitation in privacy/data-rights acceptance. |
| **F9.3-002 — Admin PIN and privileged owner path** | PIN is treated as a convenience gate only. The reviewed OwnerGate path checks authenticated identity and server-side owner role; live owner-only RLS policies were previously inspected. | Source/catalogue boundary **reviewed**; manual acceptance **open**. | Execute positive and negative owner-route tests and verify privileged writes are denied for non-owners on a non-production/test account. No live write test was performed. |
| **F9.3-003 — push unsubscribe and lifecycle** | PR #32 contains endpoint/key-matched idempotent unsubscribe and a rate-limit table/RPC candidate with hashed buckets and service-role-only execution. The branch path fails closed when the RPC is absent. Production push v3 lacks unsubscribe and the candidate table/RPC are absent from production. The 24-hour TTL applies only to throttle buckets, not subscription or push-log retention. | **In-scope source/production mismatch; open.** | Authoritative schema baseline, clean PostgreSQL 17 validation, specific owner approval for production migration/deployment, deployed unsubscribe test, subscription/account-link/retention/cleanup decision. Push news/re-engagement/test delivery remains disabled (503); no push delivery is claimed. |
| **F9.3-004 — data-rights intake and fulfilment** | Owner monitoring of `edu.apexia@gmail.com` and collective associate cover during absences are owner-confirmed; do not ask the owner to reconfirm. The existing SOP remains a draft/non-operational proposal. | **Qualified operational gate; open.** | Mailbox access/delivery test, restricted case tracking, account/identity verification, named escalation and response targets, and end-to-end access/correction/deletion/export fulfilment remain unevidenced. Do not claim a tested SLA or complete fulfilment. |
| **F9.3-005 — mail/push delivery-state truthfulness** | PR #32 corrected onboarding, sign-in, dashboard, privacy and push-registration disclosures against the observed scheduled runtime; the source-truthfulness guard is included. Production has active mail/push schedules and deployed mail v4/push v3. The earlier 12 matched instant-mail and 12 push-news responses reported zero sends, which is a bounded sample, not proof of disabled delivery or no historic sends. | **Source correction present; deployed/user-path verification open.** | Verify final rendered copy and preferences/removal paths in supported browsers; reconcile the still-deployed runtime and consent path under a separately approved production plan. Do not claim guaranteed delivery or disabled capability. |
| **F9.3-006 — responsive and accessibility acceptance** | Prior source/CI coverage is not manual browser, device or assistive-technology evidence. No real phone/browser, keyboard-only, screen-reader, contrast, 200% zoom, no-JS or supported Android-device acceptance is recorded. | **Mandatory manual QA gate; open.** | Execute the frozen responsive/accessibility procedure on supported environments and record results, defects and evidence. Do not infer manual PASS from CI. |
| **F9.3-007 — Jobs API/security and hostile paths** | Exact PR #32 source SHA `c94a2bd72fea91879faa2845c549384d12e493fc`, Actions `48956124042`, passed the row-free anonymous HTTP probe: nine Jobs relation/projection/RPC requests returned HTTP 200; restricted `jobs.watch_config` negative control returned HTTP 401. Relations used HEAD/limit=0 and search used a unique no-match query; no row values were returned/read. Existing catalogue evidence identifies anon/auth access to eight owner-privileged SECURITY DEFINER views and `jobs.search`. No exploit, breach or row disclosure is claimed. | **Reachability confirmed; security acceptance open.** | Owner must select private/static-only versus a deliberately curated public Jobs API. External/partner consumers remain UNKNOWN. Complete bounded hostile-path/negative-operation/rate-limit review and validate the approved target. No destructive maintenance operation was attempted. |
| **F9.3-008 — mail-log lifecycle and content safety** | PR #32 already carries the mail pending/sent/failed/unknown/retry source and fake-client/SDK contract tests; production mail v4 remains old. This session ported PR #33's content guards onto current PR #32: HTML escaping for dynamic alert/digest content, HTTPS-only source URL validation with credential/control/non-standard-port rejection and Live Board fallback, subject control-character removal and a 180-character bound. Added helper tests and put them in the current lifecycle workflow. The prior PR #33 exact-head green run remains historical evidence only; this session's current-head run is tracked separately below. | **Source candidate advanced; deployed/provider acceptance open.** | Verify current-head Actions at the exact final code SHA. Then clean-DB/migration-baseline validation, deployed mail v4 cutover plan, provider acceptance/finalization/retry tests and real operational evidence remain open. PR #33 is still OPEN/DRAFT/non-mergeable on a stale base; its source changes were reapplied here without changing that branch. |
| **F9.3-009 — daily mail quota/retry accounting** | A confirmed defect existed: a failed retry accepted on a later UTC day kept the old `created_at`, so subsequent daily counts could omit that attempt; the cross-invocation reservation was non-atomic. PR #32 preserves `created_at`, adds `last_attempt_at`, and uses a service-role-only UTC-day advisory-lock reservation candidate, counting pending/sent/unknown conservatively. Existing source/mock contract tests pass at their recorded SHAs; production has neither the column nor RPC. | **Confirmed in-scope source defect addressed in candidate; production/real-DB proof open.** | Test exact SQL on clean PostgreSQL 17, including concurrent transactions, UTC-midnight lock wait, definitive failure release, pending/unknown reservation, duplicate retry and idempotency. Reconcile against authoritative baseline and obtain specific production approval before rollout. |
| **F9.3-010 — authoritative production migration/schema baseline** | Supabase production project `grpljrehqhauydoxvgwx` was previously confirmed ACTIVE_HEALTHY / PostgreSQL 17.11; migration list is empty and `supabase_migrations.schema_migrations` is absent. The 28-Nov schema snapshot and Sessions 473–475 provide bounded structural/ACL reconciliation, not historical migration provenance or a CLI-generated complete schema-only baseline. Current runtime has Git, Node 22 and npm, but no local repo checkout, Supabase CLI, psql, pg_dump, postgres, Docker/Podman or GitHub CLI. | **Hard prerequisite for production DDL/ACL/migration work; open.** | Obtain an authorised CLI-enabled checkout/environment; generate a fresh read-only schema-only baseline; reconcile semantics, ownership, functions/views, relation/column/sequence/schema/function ACLs, default ACLs and migration provenance. Never invent/stamp historical migration rows or replay validation-only SQL. |
| **F9.3-011 — least privilege / exposed Jobs views and registries** | Session 474–475 read-only catalogue evidence identified 104 non-owner MAINTAIN ACL tuples: service_role on 27 Jobs and 27 public relations; anon and authenticated each on the same 25 public tables. Existing postgres-owned future-public-object defaults grant anon/authenticated broad table privileges, sequence SELECT/UPDATE/USAGE and function EXECUTE. Twelve extra postgres self-grantee defaults and 48 provider-owned supabase_admin public defaults were separately classified. PR #32 contains only narrow mail/push registry candidate revokes; no ACL/default-ACL changes were applied or clean-tested. | **Confirmed privilege-design gap; remediation open.** | Resolve Jobs API contract and actual maintenance/worker consumers; reconcile exact live baseline; clean-test object-by-object and future-object ACLs; preserve trigger/RLS helper dependencies and provider-owned defaults; obtain specific owner approval before any grant/revoke/default-ACL/Data API setting change. |

### Cross-finding acceptance notes

- F9.3-007 route reachability is a verified fact, not a security acceptance or proof that a row was exposed by the row-free HTTP probe. The earlier role-simulation/catalogue findings remain distinct evidence.
- The PR #32 SQL files remain hand-authored, unapplied candidates. Green application CI does not validate SQL parsing, PostgreSQL locking/concurrency, production ACLs, provider delivery or rollout.
- Production mail v4 and push v3 remain unchanged; active Cron schedules remain unchanged.
- No user-data export/deletion, retention cleanup, provider send, mail/push delivery or direct maintenance operation was carried out.
- Existing qualified decisions D-B2G-031/034/035 and D-B2G-030 remain unchanged. B2G-8.3 remains separately open. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

## 3. Current-head mail-content integration

PR #33's mail-content safety code was source-reviewed but its branch was 36 commits behind the current PR #32 head, OPEN/DRAFT/UNMERGED and non-mergeable. Rather than rebase, retarget or rewrite that branch, the focused source changes were reapplied to PR #32:

1. Added `mail-content.ts` with `escapeHtml`, `safeHttpsUrl` and `safeMailSubject`.
2. Added Deno tests covering HTML metacharacters, unsafe schemes, HTTP URLs, URL credentials, non-standard ports, control characters, invalid URLs, subject controls and length.
3. Updated the current PR #32 mail entrypoint to escape dynamic instant/digest titles, item types, dates and profile greeting; validate and escape the source-link attribute; and sanitize the outer subject.
4. Added `mail-content.test.ts` to the existing current PR #32 mail-lifecycle Deno test command without removing the Jobs API probe job or other workflow steps.

The source and workflow files were fetched back from the repository after the writes. Current candidate source head is `9e69680e12ca2aba62f20d63b5ceb2c417de7155`. Exact candidate Actions push run `48960394976` completed SUCCESS with all three jobs successful: `web-regression`, `mail-lifecycle` and `read-only-anonymous-Data-API`. The run executed TypeScript, production build, B2G-8.3 service-worker regression, B2G-8.4 network UX and admin-editor regressions, B2G-8.5 installability, B2G-8.6 static audit, repository truthfulness guard, mail Deno lifecycle/content tests, mail/push Edge Function type-checks and push validation tests. The mail suite reported **32 passed / 0 failed**, including all four new content-safety tests; push validation reported **4 passed / 0 failed**. The row-free Jobs API probe also passed on the same candidate without returning row values. A duplicate pull-request event run `48960399330` passed mail lifecycle and the API probe but its duplicate web-regression job was cancelled during overlapping runs; the completed push run above is the full passing evidence. Standalone probe run `48960399356` also completed SUCCESS.

This is SOURCE IMPLEMENTED + exact-candidate automated validation PASS; it is not deployed verification. CI does not exercise live provider delivery, production DDL/ACL changes, manual accessibility or data-rights fulfilment. The URL guard is an injection/scheme guard, **not** an official-domain allowlist.

## 4. Repository and production safety

No production SQL/DDL/migration/grant/revoke/default-ACL/RLS/policy/function/view/schema/Data API setting change, production deployment, Edge Function deployment, Cron change, provider invocation, email/push send, personal data read/export/deletion, secret access, paid resource, merge, PR close, rebase, retarget, force-push or branch rewrite occurred.

PR #32 remains OPEN / DRAFT / UNMERGED. PR #33 remains OPEN / DRAFT / UNMERGED and non-mergeable on its stale base; its mail-content source was reapplied to PR #32 without changing PR #33. No branch/PR lifecycle decision was made.

## 5. Acceptance truth

| Gate | Session 477 position |
|---|---|
| F9.3-001 | Source-remediated / qualified; historical and external-copy erasure not claimed. |
| F9.3-002 | Server-side owner boundary source/catalogue reviewed; manual positive/negative owner-path tests open. |
| F9.3-003 | Candidate source exists; production migration, clean DB/deployed unsubscribe, retention and account-lifecycle decisions open. |
| F9.3-004 | Owner/associate monitoring coverage owner-confirmed; operational request fulfilment unverified. |
| F9.3-005 | UI copy correction in PR #32; deployed runtime/user-path/provider verification open. |
| F9.3-006 | Manual responsive/accessibility/device evidence not run. |
| F9.3-007 | Nine anonymous routes/projections reachable without reading row values; security acceptance and Jobs API owner decision open. |
| F9.3-008 | Mail lifecycle/content source advanced; current exact-candidate Actions 48960394976 PASS; production mail v4/provider verification open. |
| F9.3-009 | Candidate retry/accounting/reservation source exists; clean PostgreSQL/concurrency and rollout validation open. |
| F9.3-010 | **OPEN — HARD PRODUCTION DDL BLOCKER.** |
| F9.3-011 | **OPEN — least-privilege remediation not implemented or clean-tested.** |

**Overall:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 NOT STARTED. M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE. B2-F G-11 DEFERRED / OPEN / NOT SEALED.

## 6. One next action

Obtain an authorised local repository environment with Supabase CLI and PostgreSQL 17 tooling, then produce and reconcile a fresh read-only production schema-only baseline. Until that prerequisite exists, continue only non-production source/manual/owner work that does not assume production migration state. Do not apply DDL, grants, RLS, deployment or start B2G-9.4.
