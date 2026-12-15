# Senior Session 498 — live-head configuration gate and relay integrity reconciliation

**Date:** 15 December 2026. **Role:** Senior developer. **Work ID:** `B2G9-3-LIVE-HEAD-CONFIG-RELAY-498`.

**Repository:** `eduapexia-hub/apexia` · **PR:** [#32](https://github.com/eduapexia-hub/apexia/pull/32) · **Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10` · **Base:** `senior/control-centre-m5-m6-reset-2026-12-10` at `b4f50c6ab5716a1365645298347e6cc46e63145b`.

**Starting HEAD:** `dc98d79328f63893b3a3d12065ee6fde1f03cce9`. This session is documentation/control-centre only. The ending SHA is the commit containing this report and the grouped relay updates; it is verified from the live PR after publication.

## Purpose and frozen scope

Resume from Session497. Verify the actual PR head and CI, reconcile only the immediate F9.3-011/F9.3-010/F9.3-007 configuration dependencies that are visible through connected read-only tools, repair stale relay records and attempt to synchronize the canonical manual's Library mirror. Do not repeat the 76-routine matrix, SQL caller scan, role aggregation, or completed R10 joins. No application, workflow, canonical data, database or production work is in scope.

## Takeover and exact-head evidence

- PR #32 was re-fetched before writing: OPEN / DRAFT / UNMERGED; branch and base are unchanged.
- Session497's starting SHA `d3336418f2ffa2a54771245cd99ab2429eb014de` to this session's start SHA `dc98d79328f63893b3a3d12065ee6fde1f03cce9` is exactly one documentation-only commit. No app source, tests, workflow, fixture or migration changed in that delta.
- Integrated workflow [49592702433](https://github.com/eduapexia-hub/apexia/actions/runs/49592702433) on Session498's starting exact HEAD completed **5/6 jobs successfully**: M5 Python, mail lifecycle, disposable PostgreSQL 17 migration contract, web regression and B2G-7.3 synthetic adapter tests.
- The anonymous Data API job failed its configuration preflight, not an HTTP test. Its log says the required `NEXT_PUBLIC_SUPABASE_URL` and current `sb_publishable_` repository Variables must be configured and **no request was sent**. Standalone probe [49592702407](https://github.com/eduapexia-hub/apexia/actions/runs/49592702407) has the same pre-HTTP blocker. B2G-7.3 standalone [49592702384](https://github.com/eduapexia-hub/apexia/actions/runs/49592702384) passed.
- Follow-on run [49596834780](https://github.com/eduapexia-hub/apexia/actions/runs/49596834780) was triggered on Session498's documentation commit `22dd7e295810199ece41f6263529bb093c7bd2e9`; it completed with the same preflight failure, both Variables empty and no HTTP request sent. No current-head HTTP result is available.
- A historical row-free probe remains valid evidence: Actions [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926) on candidate `9e1039e11c04a2d5aa34d840398f995df5101828` reached nine anonymous Jobs routes/projections (HTTP 200) and a negative-control route (HTTP 401), without reading row contents. This historical reachability is not a current-head result or security acceptance.

## Supabase configuration reconciliation

- Primary project `grpljrehqhauydoxvgwx` (`apexia Project`) is ACTIVE_HEALTHY on PostgreSQL 17.11.
- Connected key listing returned an active **legacy anon key**, but no current modern `sb_publishable_` key. The key value is deliberately not included in this record.
- The production application migration listing is empty. No authoritative Supabase CLI-generated schema-only dump or migration-provenance reconciliation is present. F9.3-010 therefore remains OPEN / HARD BLOCKER for production DDL, ACL, RPC and migration activity.
- The connector does not expose managed Data API dashboard settings. Existing owner evidence in the Session468 control-centre record confirms that the `jobs` schema is exposed. It does **not** establish whether `net` or `extensions` are exposed, nor the full per-function exposure selection. External third-party `net`/`extensions` RPC consumers remain unconfirmed.
- The secondary project `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`) is INACTIVE/paused. It was not restored, used, or loaded with data. The existing disposable PostgreSQL 17 Actions fixture already passed; no second-project dump is needed for this bounded task.
- No GitHub Actions Variables write action is available through the connected GitHub toolset. The two public configuration Variables must be set through GitHub's secure repository settings; never paste a key into chat or commit it.

## Relay integrity correction

The repository-root `ApexJobMasterGPT.md` is canonical and is 326 lines at the Session498 ending HEAD. The Library copy surfaced during takeover was only 159 lines and did not match the repository file, contrary to Session497's “agree” statement. A replacement was attempted but not completed: the connected Library update path requires a local exported file, and this session could not place the fetched GitHub contents into that path. The Library mirror therefore remains stale; no successful upload or fetch-back is claimed. Until a later senior completes the replacement and verifies it by reading back the full text, all seniors must fetch/read the repository-root manual at the current PR #32 head, not rely on the Library item.

The project-control README had an outdated Session468 milestone summary and a false “exact-text matched” mirror statement. The session-report index did not list Sessions496–497. The current-state, blocker, evidence and session-log entries are updated without rewriting historical reports or decisions.

## Acceptance and dispositions

- **F9.3-011 OPEN:** the 76/76 routine matrix remains complete; exact managed API settings for `net`/`extensions`, external clients, extension-upgrade actor and final object-specific privilege disposition remain unresolved.
- **F9.3-010 OPEN / HARD BLOCKER** for production DDL/ACL/RPC/migration until an authoritative read-only schema-only baseline and provenance are established.
- **F9.3-007 REACHABILITY HISTORICALLY CONFIRMED / SECURITY ACCEPTANCE OPEN:** the prior exact-candidate row-free probe is preserved; the current-head probe is blocked before HTTP by missing Variables.
- B2G-9.3 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS for development progression only under D-B2G-036; B2G-9.4 complete; B2G-9.5 owner-accepted with qualifications under D-B2G-038; B2G-9.6 technically complete with qualifications.
- **M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE. B2-F G-11 DEFERRED / OPEN / NOT SEALED.** R10 remains a cross-package acceptance and owner-decision gate; first-pass traceability joins are not criteria acceptance.

## Explicit non-actions

No production SQL/DDL/DML, grants/revokes/default ACL, RLS/policy, Data API setting, migration, database dump/restore, project activation, key creation/rotation, GitHub Variable/secret change, workflow dispatch, Edge Function/Cron deployment, provider call, email/push send, data deletion, paid resource/billing action, PR merge/close/ready transition, branch rewrite or M6 action.

## One next action

Obtain the current Supabase Dashboard Data API settings evidence (showing enabled state, full exposed-schema list and per-function controls); the `jobs` schema is already owner-confirmed exposed, so specifically resolve `net` and `extensions`. At the same time confirm whether any external systems intentionally call those RPCs. Then create/use a modern publishable key through the Dashboard, set only the public URL and publishable key as GitHub Actions Variables through secure UI, and rerun the existing row-free probe. Do not change production privileges or API settings before the F9.3-010 baseline and the separate action-specific approval.
