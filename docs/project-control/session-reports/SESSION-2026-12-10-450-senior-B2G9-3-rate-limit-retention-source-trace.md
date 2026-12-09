# Session 450 — B2G-9.3 rate-limit retention source trace

**Date:** 2026-12-10  
**Role:** Sole Senior / project controller  
**Workstream:** M5 → B2 → B2G-9.3  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Starting HEAD:** `dcae2d58e46bfdb1106e3d404d707c8da83cfb0a`  
**PR:** #30 — OPEN / DRAFT / UNMERGED

## 1. Objective

Continue Session 449's bounded source inventory by tracing the rate-limit RPC and checking the related push SQL artifacts. Preserve the owner-confirmed proposed data-rights inbox state without treating it as a fully operational public channel.

## 2. Repository evidence examined

- Exact PR branch Git tree at starting commit `dcae2d58e46bfdb1106e3d404d707c8da83cfb0a`, recursively enumerated to identify all tracked Supabase migrations, SQL artifacts, Edge Functions and push-related paths.
- `supabase/migrations/20261129161814_r018_push_rate_limits_validation_20261129.sql` (exact branch blob `20261129161814` migration artifact).
- `supabase/step531_push.sql`.
- `supabase/functions/push-lifeline/index.ts`.
- `supabase/schema.sql`.
- `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql`.
- `supabase/step530_autopublish.sql`.
- `lib/push.ts`.

## 3. Findings

### Rate-limit state lifecycle in the validation migration

The R-018 migration defines `public.push_rate_limits` with a SHA-256 bucket key, `window_started_at`, `request_count`, and `updated_at`. It defines `consume_push_rate_limit` as a SECURITY DEFINER RPC executable only by `service_role`; client roles and service_role have no direct table privileges, and the RPC is the intended access path.

The function:
- creates or updates one bucket per digest;
- resets request count when the fixed window is older than the caller-supplied window;
- updates `updated_at`;
- on each invocation, deletes rows whose `window_started_at` is older than 24 hours;
- returns whether the current count is within the maximum.

**Critical qualification:** the migration header explicitly says **VALIDATION PROJECT ONLY**, recovered from an already-applied validation catalog, and says not to replay it against the existing validation database or deploy it to production. This is repository migration provenance, not evidence that production uses this RPC/table/function or that this 24-hour cleanup is deployed. No production or validation database was queried.

### Push subscriptions and push log

- The Step 531 migration defines `push_subscriptions` and `push_log`; no retention policy is defined there.
- The push-lifeline Edge Function uses the RPC for rate limiting and has endpoint+key-matched subscribe/heartbeat/unsubscribe behavior. Delivery modes remain explicitly disabled in source.
- `lib/push.ts` points to the push-lifeline endpoint; `step530_autopublish.sql` contains no push-related logic.
- The inspected Edge Function does not write to or prune `push_log`. The schema-reconstruction migration contains push_log table/ACL definitions, but those are historical schema reconstruction content, not proof of active writers or deployed ACLs.
- A complete writer/deleter inventory for all push-related paths remains open; this bounded trace does not prove that no other path, external provider or deployed job exists.

## 4. Owner contact status retained

Owner supplied `edu.apexia@gmail.com` and explicitly confirmed they will monitor it. Record as owner-supplied destination / owner-confirmed primary monitor only. Mailbox access/delivery test, backup monitor, approved acknowledgement/completion targets, escalation, secure case handling and export/deletion workflow remain unverified/open. Keep privacy-policy disclosure unchanged and do not publish the address as an operational public channel yet.

## 5. Decision and safety

- Do not select a retention period from the validation migration's 24-hour cleanup. That period applies to the rate-limit table's validation-source function logic and is not a push-subscription or push-log retention policy.
- Continue to recommend no automatic pruning of push subscriptions and no guessed retention period pending explicit owner decision and deployed-state evidence.
- No SQL/schema/RLS/Auth/Edge Function/production configuration or data changes. No data deletion, no policy copy update, no merge/PR close.

## 6. Validation and limitations

Read-only source inspection only. No repository checkout, tests, Node guard, TypeScript, build, Actions, browser/device/accessibility, live DB, deployed Edge Function, mailbox or provider validation. No CI pass is claimed.

## 7. Status and next action

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. F9.3-003 retention/account-wide cleanup and F9.3-004 operational data-rights workflow remain open. PR #30 remains OPEN / DRAFT / UNMERGED. B2G-8.3 remains separately open; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

Next: obtain the owner's backup-monitor decision and confirmation of a successful mailbox access/delivery test and response targets; separately, if owner wants retention design to advance, request an explicit retention decision scope (without choosing a duration by inference). Continue only with read-only deployed-state checks if an authorized non-production path is available; do not query production or perform destructive actions under this session.
