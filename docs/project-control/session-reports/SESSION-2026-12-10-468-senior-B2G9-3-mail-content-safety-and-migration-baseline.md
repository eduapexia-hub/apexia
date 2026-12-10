# Senior Session 468 — B2G-9.3 mail content safety and production migration-baseline evidence

**Date:** 10 December 2026 · **Role:** Senior developer / integration controller
**Work ID:** B2G9-3-MAIL-CONTENT-468
**Repository:** `eduapexia-hub/apexia`
**Branch:** `senior/b2g93-mail-content-safety-2026-12-10`
**PR:** [#33 — mail content safety](https://github.com/eduapexia-hub/apexia/pull/33), OPEN / DRAFT / UNMERGED
**Base:** PR #32 at `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`
**Tested source candidate:** `18d8f4342b259476c8e57f8828ea866f53680e74`

## Purpose and scope

Continue B2G-9.3, not 9.4. This session fixed a confirmed untrusted-content/safe-link defect in the mail-lifeline source path under F9.3-007 and extended read-only F9.3-010 migration-baseline reconciliation. Existing Sessions 466–467 and the frozen 9.3 scope were reused; unrelated 9.0–9.2 or Jobs/data inventories were not reopened.

## F9.3-007a — untrusted content and safe links

Source review found feed-derived notice titles, item types, deadlines, source URLs and profile display names interpolated into generated email HTML without contextual escaping or URL-scheme validation. This is a source-level content-injection / unsafe-link defect in a user-facing email path. No malicious stored value, successful exploit or external compromise was observed.

PR #33 adds `mail-content.ts` with HTML escaping, strict absolute-HTTPS URL parsing, rejection of credentials/control characters/non-standard ports and fallback to Apexia Live Board, plus subject control-character and length sanitisation. It updates the mail-lifeline instant and digest templates and adds four focused Deno tests. The workflow registers the new test file.

The URL helper is a scheme/injection guard, **not** an official-domain allowlist. A valid HTTPS hostname is preserved; upstream official-source provenance remains a separate control.

## Exact candidate validation

- Actions [48561695321](https://github.com/eduapexia-hub/apexia/actions/runs/48561695321): **SUCCESS** at exact source/workflow SHA `18d8f4342b259476c8e57f8828ea866f53680e74`.
- `mail-lifecycle`: SUCCESS; repository truthfulness guard, mail/push Edge Function type checks; combined mail Deno command **32 passed / 0 failed**, including four new tests; push validation **4 passed / 0 failed**.
- `web-regression`: SUCCESS; TypeScript, production build/repository assertions, B2G-8.3 service-worker, B2G-8.4 network UX/admin editor, B2G-8.5 installability and B2G-8.6 static audit regressions all passed.
- Cloudflare Pages check: SUCCESS for `18d8f43`; PR preview only, not production.

## F9.3-010 — read-only production migration-baseline delta

Production project `grpljrehqhauydoxvgwx` is ACTIVE_HEALTHY. The migration-list API returns empty and `supabase_migrations.schema_migrations` is absent. Production lacks `mail_log.last_attempt_at`, `reserve_mail_daily_slot`, `push_rate_limits` and `consume_push_rate_limit`.

The inspected current catalog for `mail_log`, `push_subscriptions` and `push_log` matches the 28-Nov schema-only snapshot in columns, constraints and indexes. This is a bounded three-table comparison, not proof that the full production schema is unchanged since 28 November. The tables have RLS enabled with zero policies; anon/authenticated have SELECT/INSERT/UPDATE/DELETE/TRUNCATE/REFERENCES/TRIGGER privileges. No triggers exist on these three tables. `mail_sent_today()` and `push_sub_count()` remain SECURITY DEFINER aggregate functions with client EXECUTE.

Eight SECURITY DEFINER `jobs` views and seven flagged functions remain. View definitions include operational fields such as authority contact/notes and source/watch parser, methods, TLS-profile and deep-link metadata. Anon/auth roles have `jobs` schema USAGE and SELECT on those views. `pgrst.db_schemas` returned NULL; PostgREST reachability and an HTTP exploitation path were not established. No exploit is claimed.

`supabase/migrations/README-B2F-RECOVERY.md` documents eleven migration entries recovered from the isolated validation project. The 28-Nov schema-only reconstruction is a catalog snapshot, not historical migration history, and must not be replayed against production. R-018 and other B2F staging ACL/security migrations are validation-only. PR #32's two 10-Dec mail/push SQL files are hand-authored candidates, not CLI-generated or clean-Postgres/concurrency validated.

## Finding disposition

| Finding | Session 468 disposition |
|---|---|
| F9.3-001 | Source location minimisation remains; historic/provider/backup/external-copy scope not fully inventoried; no deletion. |
| F9.3-002 | Source/catalog owner-role review remains; actual positive/negative owner-route and write tests not run. |
| F9.3-003 | PR #32 push unsubscribe/rate-limit candidate remains unmerged; production push v3 stale; migration/retention/account ownership/cleanup gates remain. |
| F9.3-004 | Owner/associate inbox monitoring already confirmed; mailbox access/delivery test, restricted case register, identity verification, response target/escalation and secure fulfilment remain unverified. |
| F9.3-005 | Alert-disclosure source correction and exact-head CI passed; individual provider delivery still unverified. |
| F9.3-006 | Mobile, responsive, keyboard, screen-reader, contrast, 200% zoom, no-JS and Android/device checks remain unrun. |
| F9.3-007 / 007a | Jobs API exposure/hostile-path review open; mail untrusted-content defect corrected in PR #33 candidate and exact-candidate CI passed; not merged/deployed. |
| F9.3-008 | Deployed mail v4 remains stale; no provider send/delivery test. |
| F9.3-009 | PR #32 mail retry/quota candidate and mocked CI exist; live column/RPC absent; clean-Postgres and real concurrent transaction tests remain. |
| F9.3-010 | Production ledger absent. 28-Nov snapshot supports only bounded table comparisons; authoritative full baseline and CLI/clean-DB validation remain open. |
| F9.3-011 | Broad grants and jobs view/function access remain. Candidate targeted revocations unapplied; complete least-privilege/API review open. |

## Acceptance and non-actions

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. Source/CI pass does not establish deployed behavior, complete security, manual accessibility, provider delivery, data-rights fulfilment, independent review or owner acceptance. B2G-9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED; B2G-8.3 remains separately OPEN / NOT SEALED.

No production SQL/DDL/migration/RPC/ACL/policy/RLS/Auth mutation, Edge Function deployment, Cron update, provider request, email/push send, user-row inspection/export/deletion, secrets, billing, paid resources, merge, PR close, ready-for-review, force-push, branch retarget or history rewrite. No manual browser/device/assistive-technology or data-rights mailbox test.

## Relay — one next action

Continue read-only F9.3-010 baseline reconciliation by comparing current catalog against the 28-Nov schema snapshot for every object touched by 9.3 mail/push/security candidates: tables, columns, constraints, indexes, triggers, functions, views, policies, grants and exposed schemas. Keep validation archive, schema snapshot and production history separate. Stop before DDL/deployment; those require a reviewed production-specific migration plan, backup/restore and rollback evidence, and specific owner approval. Then complete manual/owner operational tests and independent review before presenting 9.3 for owner acceptance.

**End source SHA:** `18d8f4342b259476c8e57f8828ea866f53680e74` · **Actions:** `48561695321` SUCCESS · **PR:** #33 open draft.
