# B2G-9.3 Production Mail-Lifecycle Hardening and Rollout Plan

**Status:** Proposal only — NOT approved, NOT applied, NOT deployed.  
**Prepared:** 10 December 2026 (Session 462 continuation)  
**Scope:** `mail_log`, `mail_sent_today()`, `mail-lifeline`, daily-cap enforcement, delivery reconciliation and related data lifecycle.

## 1. Evidence-backed production baseline

Read-only catalog and Edge Function inspection of the active `apexia Project` found:

- `public.mail_log` has RLS enabled and no policies.
- Unique constraint `mail_log_ref_key_key` exists.
- `status` is NOT NULL with default `sent`; no status check constraint exists.
- `anon` and `authenticated` have all table privileges (DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE). With no policies, direct row access is currently policy-blocked, but these grants violate least privilege.
- `public.mail_sent_today()` is SECURITY DEFINER, `search_path=public`, and executable by anon, authenticated and service_role.
- Deployed `mail-lifeline` is ACTIVE version 4 and still inserts mail-log rows before provider delivery without explicit pending status. The default therefore marks attempted sends as sent before acceptance; provider failures are not finalized as failed.
- The production migration listing returned an empty array even though migration files exist in the repository. The separate B2F validation project is inactive.

The new branch source is not deployed. No production database, function, grant, policy, secret, mail or data mutation occurred.

## 2. Source behavior now implemented and tested

- New instant/digest/test claims explicitly insert `pending`.
- Retry is allowed only from exact `failed`; `sent`, `pending`, `unknown` and unrecognized states are not retried.
- Definitive provider 4xx rejections (excluding 408/409/425) map to `failed`.
- Network exceptions, timeouts, conflict/early-data responses and 5xx map to `unknown`, because provider acceptance may have occurred despite the ambiguous response.
- `unknown` is quarantined and not automatically retried.
- Failure to finalize a pending row is treated as `unknown` for local cap accounting.
- Daily count now queries `mail_log` directly using exact count over `sent`, `pending`, and `unknown` rows within UTC day bounds. It no longer calls the publicly executable `mail_sent_today()` RPC. Missing/invalid count fails closed.
- Test mode now uses the same cap and pending/finalization lifecycle rather than sending outside the cap and logging only after success.
- Unknown and pending rows count as potentially accepted/reserved. This reduces repeat sends but does NOT make the cap atomic across concurrent invocations.

## 3. Proposed production migration and ACL plan

Do not apply until migration history is reconciled, an isolated validation target is active, owner/security approval is recorded and the exact migration is reviewed against live schema.

1. Reconcile migration state:
   - Compare `supabase_migrations.schema_migrations` and current catalog against every repository migration.
   - Do not blindly replay the B2F schema reconstruction or staging security migration.
   - Produce a reviewed baseline migration representing the live production schema before new DDL.
2. Least-privilege table access:
   - Revoke all table privileges on `public.mail_log` from `anon` and `authenticated`.
   - Grant only `SELECT, INSERT, UPDATE` to `service_role` for current sender/count/retry/finalization operations.
   - Keep RLS enabled with no direct anon/auth policies. If owner-facing audit visibility is required, create a separately reviewed owner-scoped view/RPC that excludes recipient addresses and message subjects unless strictly required.
   - Do not grant DELETE/TRUNCATE/REFERENCES/TRIGGER merely for convenience; a separately scoped retention job may receive the minimum delete permission when policy is approved.
3. Status integrity:
   - Change default status to `pending` so omitted status can never imply successful delivery.
   - After auditing all existing distinct values, add a CHECK constraint for the approved state set (`pending`, `sent`, `failed`, `unknown`). Do not add the constraint until legacy values have been inventoried and remediated.
   - Preserve existing unique `ref_key` constraint.
4. RPC hardening:
   - Revoke `EXECUTE` on `public.mail_sent_today()` from PUBLIC, anon and authenticated.
   - Grant only to service_role if the RPC is retained. Prefer SECURITY INVOKER with fixed/restricted search path and fully qualified table references.
   - The new source does not call this RPC; do not drop it until a repository/database usage inventory proves it is unused.
5. Verify privileges, RLS, policies, status constraints and function ACL after applying to validation, then obtain explicit production change approval.

## 4. Atomic daily-cap design — separate schema/RPC approval required

Current source performs an exact UTC count of sent/pending/unknown and increments its local count after accepted or uncertain outcomes. This is safer than counting only sent rows, but two invocations can still read the same count and each claim a different message before either pending row is visible to the other's count.

A reviewed transactional reservation is required for a hard global cap. Preferred design is a service_role-only database operation that, in one transaction:

- checks whether the `ref_key` already has a sent/pending/unknown claim (idempotent duplicate suppression);
- reserves exactly one slot in the provider-aligned daily bucket only if the configured cap is not reached;
- creates or claims the `mail_log` pending row and returns a single-winner claim token;
- counts ambiguous/pending attempts conservatively against the daily quota.

The database currently reports timezone UTC. Confirm the provider's daily quota reset boundary before fixing the cap bucket timezone. Decide whether definitively rejected sends release a reservation; ambiguous outcomes must never release it automatically. No reservation table/RPC/schema change is included in this PR.

## 5. Pending and provider reconciliation policy

- Never automatically retry `unknown`.
- A process crash can leave `pending`; a provider acceptance followed by database finalization failure can also leave `pending`.
- Without a provider idempotency guarantee or message-ID reconciliation, a stale pending row must be quarantined for operator review, not automatically resent.
- Before a recovery worker is designed, decide the stale-age threshold, operator owner, evidence required from provider logs, permitted manual state transitions and audit trail.
- Capture provider message IDs/request IDs and a bounded error category where the provider response supplies them; avoid storing raw recipient/message payloads in logs.
- A future recovery operation must be idempotent and must not turn an ambiguous result into a retryable failure merely because a timer elapsed.

## 6. Retention, privacy and data rights

- `to_email` and `subject` are personal/communications metadata. Owner must approve retention duration and deletion triggers; no period is assumed here.
- Map propagation to Brevo/provider logs, backups, observability, exports and support systems.
- Define a data-subject request path, identity verification, response SLA, deletion/export evidence and legal-retention exceptions.
- Prefer minimizing or hashing deduplication identifiers after the operational window, subject to the product's duplicate-suppression requirement.
- Do not delete historical rows or provider logs until retention/legal requirements and audit needs are confirmed.

## 7. Required rollout sequence

1. Owner approves activation or replacement of the inactive validation project; no project activation or paid resource creation is implied.
2. Reconcile production migration history and prepare a project-specific migration.
3. Apply to isolated validation only; verify ACL/RLS/RPC, status constraints, count query, unique-key retry, concurrent reservation and failure/unknown recovery.
4. Deploy candidate Edge Function to validation with non-production secrets and controlled test recipient; test instant, digest and test modes, provider 2xx, definitive 4xx, 408/409/425, 5xx, transport timeout and database-finalization failure.
5. Run privacy, accessibility and operational retention/export/delete acceptance.
6. Present exact migration/function diff, validation evidence, rollback plan and blast-radius statement for explicit production approval.
7. Only after approval, deploy and verify production; never infer deploy authorization from source-code approval or general continuation instructions.

## 8. Current disposition

Automated source gates pass, but B2G-9.3 is **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. Production remains on version 4 with the ACL/RPC risks above. Daily-cap concurrency, pending reconciliation, retention/data rights, deployment and real-device/manual acceptance remain open. This document is a plan, not an authorization.

## 9. Session 463 — cross-day failed-retry quota undercount (new P1 blocker)

Current source filters reserved mail_log rows by created_at within the current UTC day. A retry of a prior-day failed row changes status from failed to pending but preserves created_at. If that retry is accepted by the provider today, the sending invocation increments its local dailySent variable, but subsequent invocations today still exclude the row because its created_at belongs to the previous day. Production mail_log currently has created_at as its only timestamp; no attempted_at or sent_at column exists. This is a deterministic accounting gap in addition to the concurrent-invocation race described in §4.

Do not change created_at to mean last attempt. Preserve original creation time and add a separately reviewed attempt/reservation timestamp or append-only attempt ledger. The daily reservation operation must be transactional and idempotent, keyed by ref_key and the provider-aligned quota day. Required regression: create a failed row on day D, retry and finalize it on day D+1, then run a separate D+1 count and prove the reservation is included. Also test two concurrent reservations at cap-1 and confirm exactly one can claim the final slot.

Session 463 found this issue through source review plus read-only production catalog inspection. No schema/RPC/production change is authorized by this finding; migration design, isolated validation and explicit approval remain prerequisites.


## 10. Session 463 — production migration registry absent (new P1 blocker)

Read-only inspection found that the production database has no supabase_migrations schema and no supabase_migrations.schema_migrations table; Supabase list_migrations returns an empty array. The repository currently contains 13 SQL files under supabase/migrations, but there is no production migration ledger to establish which files, if any, were applied.

Two repository files require especially careful handling:

- 20261128183255_b2f_schema_only_reconstruction_20261128.sql labels itself a current schema snapshot and explicitly says it is NOT a reconstructed historical migration chain. Its mail_log definition uses status default 'sent', enables RLS and grants all table privileges to anon/authenticated/service_role. Similarity to the live catalog does not prove this file was applied.
- 20261128184501_b2f_staging_security_remediation_20261128.sql explicitly says isolated validation only and NOT approved for production. It revokes anon/auth mail_log privileges, creates an owner-only read policy, and changes mail_sent_today to SECURITY INVOKER/revokes anon execution. Do not replay this staging migration in production.

F9.3-010 remains OPEN / P1. Before any production DDL, capture an authoritative live schema/ACL/function baseline, map each repository migration to its intended target and disposition, and prepare a project-specific reviewed migration sequence with rollback and validation evidence. Do not invent migration history or apply the schema-only reconstruction/staging security files. No migration was applied in Session 463.

## 11. Session 463 — mail_log TRUNCATE/REFERENCES grants are not protected by RLS (new P1 blocker)

Read-only has_table_privilege checks confirm that both anon and authenticated have SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES and TRIGGER privileges on public.mail_log. The table has RLS enabled and no policies. PostgreSQL's row-security documentation states that the default-deny policy protects normal row operations, but whole-table operations such as TRUNCATE and REFERENCES are not subject to RLS. PostgreSQL's privileges documentation confirms TRUNCATE allows emptying a table.

No direct PostgREST/HTTP route to issue TRUNCATE was demonstrated; do not claim a confirmed remote exploit. Nevertheless, granting TRUNCATE (and the other unnecessary table privileges) to anon/authenticated is a material least-privilege defect. Revoke all privileges from anon/authenticated and grant only the minimum required to service_role and any separately reviewed owner-only view/RPC. Verify effective privileges after applying to an isolated validation target.

This change is not authorized for production in Session 463. F9.3-010 remains a prerequisite: production has no migration registry, so first establish a live schema/ACL/function baseline and reconcile the repository migrations. No production ACL or schema mutation occurred.
