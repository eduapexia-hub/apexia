# Senior Session 44 — G-11 production operations and continuity recheck

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / operations and continuity review
- **Task:** Continue G-11 with read-only production checks, assess delivery evidence and R-018 public push abuse controls, and record safe next actions.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Starting branch HEAD:** `52ad92f62b876baeadef0eb6fd43457aefcaaecf`
- **PR:** [#12 — B2F candidate](https://github.com/eduapexia-hub/apexia/pull/12), expected to remain OPEN / DRAFT / UNMERGED; no merge or deployment action taken.
- **Production Supabase:** `grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY, PostgreSQL 17.11, region ap-northeast-2.
- **Validation Supabase:** `pvrkpqtajiitmogvorwz`; no database operations in this session.

## 1. Scope and safety boundary

The owner requested continuation of G-11. This session used read-only Supabase project/catalog/advisor/log queries and read-only GitHub source review. No production or validation SQL writes, DDL, migration, ACL/RLS change, Auth/Storage action, Edge Function invocation/deployment, secret update, cron edit, setting change, billing action, or PR merge was performed.

Sensitive values discovered in operational configuration were intentionally omitted from this report and not copied into repository files.

## 2. Production scheduler and function lifecycle

Fresh control-plane inventory confirms:
- Production project ACTIVE_HEALTHY, PostgreSQL 17.11.
- Three Edge Functions active: `feed-fetcher` v8, `mail-lifeline` v4, `push-lifeline` v3. All have `verify_jwt=false`; the first two and push send modes use a shared custom header key, while push subscribe/heartbeat are intentionally public.
- Five active pg_cron jobs:
  - Feed fetcher: every 30 minutes.
  - Mail instant: minutes 15 and 45 each hour.
  - Mail digest: daily 02:30 UTC.
  - Push news: minutes 5 and 35 each hour.
  - Push re-engage: daily 03:30 UTC.

Read-only `cron.job_run_details` aggregation for the previous seven days:
- Feed fetcher: 336 runs, 0 failed.
- Mail instant: 336 runs, 0 failed.
- Mail digest: 7 runs, 0 failed.
- Push news: 336 runs, 0 failed.
- Push re-engage: 7 runs, 0 failed.
- **Total: 1,022 scheduled executions, 0 cron-run failures.**

The `net._http_response` table returned 36 responses in the preceding 24 hours, all HTTP 200. This is not the complete function-edge request count and is not evidence of downstream delivery.

Fresh 24-hour function-edge logs show 146 invocations:
- `feed-fetcher`: 48; average 16.3 s, p95 approximately 30.0 s, max 30.9 s.
- `mail-lifeline`: 49; average 2.18 s, p95 approximately 3.24 s, max 4.15 s.
- `push-lifeline`: 49; average 2.69 s, p95 approximately 3.92 s, max 5.57 s.

Function identifiers were mapped from the active deployed inventory. The log query did not expose a populated status-code field, so no new HTTP-status distribution is inferred from function-edge logs. Cron success, HTTP 200 and function invocation are distinct signals; none alone proves user-visible delivery.

## 3. Feed ingestion and freshness

Read-only aggregate production checks:
- Enabled source records: 24.
- Checked in preceding 24 hours: 24.
- Enabled sources older than 48 hours or never checked: 0.
- Oldest latest-check timestamp in current enabled set: 2026-11-29 13:00 UTC; newest: 15:30 UTC.
- Feed items created in preceding 24 hours: 82; newest at 15:00 UTC.
- Current feed item totals: 1,567 published and 164 draft (draft latest update 2026-11-28 17:00 UTC).

This supports recent source polling and content ingestion. It does not prove each notice is correct, that stale-source failure alerts exist, or that an end user received the content.

## 4. End-user delivery evidence

### Push
- `public.push_subscriptions`: **0 rows**, 0 alert-enabled, no last-seen or last-notified timestamps.
- `public.push_log`: 1,555 rows, all kind `news`; aggregate `sent` total is **0**.
- Therefore no production push recipient is currently registered in this table and no push delivery is evidenced by its own send counters.

### Email
- `public.profiles`: 1 row; 0 rows with an email address opted into instant alerts; 0 rows with an email address opted into digest.
- `public.mail_log`: 1 historical row, kind `test`, status `sent`, timestamp 2026-11-10 13:43:34 UTC.
- No production student instant-alert or digest delivery is evidenced by the current profile and mail-log aggregates.

No email addresses, subscription endpoints, push payloads or other personal data were retrieved or recorded.

**Disposition:** delivery is NOT VERIFIED for end users. Current evidence shows functioning schedules/functions and feed ingestion, but not a live recipient population or delivered student notifications.

## 5. R-018 — public push subscribe/heartbeat abuse review

Inspected deployed `push-lifeline` v3 source, repository source `supabase/functions/push-lifeline/index.ts`, `components/PushSetup.tsx`, `lib/push.ts`, and `supabase/step531_push.sql`.

Observed:
- `verify_jwt=false`; public `subscribe` and `heartbeat` modes are intentionally unauthenticated and use the service-role client to upsert/update subscription rows.
- The subscribe branch accepts a caller-supplied subscription endpoint and subscription object, stores it, and limits targets to 12 entries. The inspected handler has no evident request-body size cap, endpoint scheme/host allowlist, per-IP/device rate limiter, challenge, or abuse telemetry.
- Heartbeat accepts a caller-supplied endpoint and updates its `last_seen_at`; no proof of endpoint ownership is checked in the function.
- The inspected function/client code has no explicit unsubscribe/delete mode. Stale endpoints are deleted only when a push send receives 404/410.
- The send modes require the custom shared key; news sends are deduplicated per news item, and sendTo caps each batch at 3,000 subscriptions.
- `push_subscriptions` and `push_log` have RLS enabled and no policies (default row access denied), but catalog grants still include broad table privileges to anon/authenticated, including DML/trigger/truncate privileges. Those client grants are unnecessary for the intended service-role-only data path and should be revoked after compatibility tests.
- `public.push_sub_count()` remains a SECURITY DEFINER function executable by anon and authenticated; it exposes only an aggregate count, but should be included in the least-privilege review.
- The public client asks for browser notification permission only after a delay and honours a 10-day dismissal interval. Preserve that consent-respecting UX while adding server-side controls.

**R-018 disposition:** OPEN / HIGHER ATTENTION REQUIRED. The lack of visible function-level abuse controls is confirmed from source. Hosting/WAF/network-level rate limits were not accessible or verified; absence at that layer is not claimed.

### Additional credential-hygiene observation

Read-only inspection of the five cron command definitions found that the shared internal function-invocation credential is embedded as a literal in cron command text rather than being resolved from a secret store at execution time. The value is deliberately not reproduced here or committed. This is not proof of unauthorized use, but it increases exposure through privileged catalog/configuration access and backup artifacts. Recommended future remediation: rotate the shared credential in a coordinated change, store it in Supabase Vault or an equivalent secret store, and have cron resolve it at call time. Do not rotate or edit production jobs until backup/recovery prerequisites and explicit production change approval are satisfied.

## 6. Production security advisor and table ACL recheck

Fresh production security advisor at 2026-11-29 15:51 UTC continues to report:
- 8 SECURITY DEFINER Jobs views (ERROR).
- 7 SECURITY DEFINER functions executable by anon (WARN).
- 7 SECURITY DEFINER functions executable by authenticated (WARN).
- 2 mutable search_path warnings.
- `pg_net` installed in `public`.
- Leaked-password protection disabled.
- 20 RLS-enabled/no-policy INFO findings.

Prior Session 30 evidence established that the eight public views expose internal fields, including authority contact/notes, and are granted to anon/authenticated. That exposure remains unremediated. Prior review also established that three operational public tables have direct client grants despite no-policy RLS; this session reconfirmed broad anon/authenticated table grants on `push_subscriptions` and `push_log`. RLS currently has no policies for those tables, so do not misstate this as confirmed row disclosure; the grants remain unnecessary and weaken least-privilege posture.

Supabase advisor remediation references:
- [SECURITY DEFINER views](https://supabase.com/docs/guides/database/database-linter?lint=0010_security_definer_view)
- [Anon SECURITY DEFINER execution](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable)
- [Authenticated SECURITY DEFINER execution](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable)
- [Mutable function search_path](https://supabase.com/docs/guides/database/database-linter?lint=0011_function_search_path_mutable)
- [Auth password security](https://supabase.com/docs/guides/auth/password-security)

No advisor finding was remediated in production.

## 7. Repository-local consumer review and limitation

Inspected the Jobs static generator, Jobs search enhancement, `lib/livepool.ts`, `lib/feed.ts`, `lib/bridge.ts`, and the public Jobs page scripts:
- Jobs catalogue pages and search are generated from committed JSON at build time; the generator explicitly reads committed data and does not query the eight legacy `jobs.*_public` views at runtime.
- The inspected learning/live-pool runtime uses public-schema tables such as `exams`, `notifications_posts`, `tests`, `questions`, and `test_questions`; feed UI uses `feed_items` and `sources`.
- No direct in-repository caller of the eight legacy Jobs views or `jobs.search` RPC was found in the inspected source paths.

This is a repository-local finding only. It does **not** establish that no older APK, PWA, external client, third-party integration, cached deployment, or manually configured consumer calls those APIs. The external/legacy consumer inventory remains OPEN. Do not revoke/replace production views or RPCs solely from this partial scan.

## 8. Backup and restore status

The existing `B2F_NO_COST_BACKUP_RESTORE_RUNBOOK.md` remains a procedure, not a completed backup. No encrypted database dump, off-site archive, checksum/decryption verification, isolated PostgreSQL 17 restore, rollback drill, or Auth/Storage/platform-asset recovery test exists in the evidence reviewed.

The connected Supabase tool surface provides SQL/catalog and project controls, not a safe local CLI/Docker dump-and-restore environment or secure off-site archive retention. The runbook explicitly requires a trusted computer with Supabase CLI, Docker, OpenSSL and PostgreSQL 17 tools. No backup was improvised through SQL, no credentials were requested in chat, and no dump was placed in GitHub or workflow artifacts.

**B2F-BACKUP-001 remains CRITICAL / OPEN.** A trusted-computer operator is still required for the actual encrypted backup and isolated restore drill; the owner uses an Android-only workflow and the previous Codespaces environment was not usable. Do not claim this can be completed from the current Supabase SQL connector.

## 9. G-11 disposition and next actions

**G-11 remains PARTIAL / OPEN.** This session strengthened operational evidence but did not close the gate.

| Area | Disposition | Smallest safe next action |
|---|---|---|
| Scheduler/runtime | EVIDENCED | Retain the 7-day cron and 24-hour function metrics; add alerting for missed runs, HTTP failures, timeouts and stale source polling. |
| Feed freshness | EVIDENCED WITH LIMITS | Define source-specific freshness SLOs and error-state alerting; review drafts and official-source correctness separately. |
| End-user delivery | NOT VERIFIED | Run a consented end-to-end test only after a real owner-controlled recipient is registered; verify provider delivery and browser receipt, not just HTTP 200. |
| R-018 push abuse | OPEN | Prepare validation tests and a reviewed patch: payload/body limits, HTTPS push endpoint allowlist, bounded targets, atomic rate limits, ownership-bound heartbeat, explicit unsubscribe, abuse telemetry; preserve public subscribe UX. |
| Client ACLs | OPEN | Prepare validation-first ACL changes to revoke unnecessary anon/authenticated privileges on push/mail operational tables; verify service-role function path and no application dependency before production. |
| Cron secret hygiene | OPEN | After recovery and approval, rotate the shared invocation credential, store it in Vault, and change cron to resolve it at execution time. |
| Legacy API consumers | OPEN | Complete a broader release/deployment/third-party inventory and owner confirmation before modifying legacy views or RPCs. |
| Backup/restore | BLOCKED | Trusted operator performs encrypted role/schema/data dump, off-site retention, checksum/decryption, and isolated Postgres 17 restore/rollback; separately cover Auth, Storage bytes, functions and settings. |

No production changes are authorised or implied by this report.

## 10. Overall milestone position

- G-09 PASS for validation/JWT/PostgREST/fixture-cleanup scope (Session 43).
- G-10 PASS on exact implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` (run #65, all five jobs).
- G-11 PARTIAL / OPEN.
- G-12 COMPLETE for independent risk-review report deliverable only.
- G-13 NOT ACCEPTED pending authoritative O1–O7 checklist and explicit owner decisions.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.**

## 11. Handover

Next senior should not repeat the read-only checks in this report unless freshness is needed. Prioritise a non-production R-018 patch and tests, plus a compatibility matrix for public Jobs views/RPCs and service-only table grants. Keep production untouched until the trusted backup/restore prerequisite and explicit owner approval exist. The only owner-side step that cannot be completed through the connected tools is the trusted-computer backup/restore drill; explain this clearly and request the smallest possible assistance only when ready.

