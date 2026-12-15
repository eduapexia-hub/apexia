# Senior Session 492 — PostgreSQL 17 least-privilege/default-ACL forward and rollback contract

**Date:** 15 December 2026  
**Work ID:** `B2G9-3-PG17-ACL-DEFAULTS-CONTRACT-492`  
**Workstream:** B2G-9.3 residual F9.3-011 / F9.3-010 / F9.3-007 production-release evidence  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**PR #32 base:** PR #31 at `b4f50c6ab5716a1365645298347e6cc46e63145b`  
**Starting PR head:** `03f1bbb1a4c32baf1b70e95bca9abdea5e0b99eb`  
**Exact tested source/workflow head:** `767022839f8fbf2c2af9e26d233a837d9c571ec4`  
**Actions run:** `49562541296` — overall FAILURE, 5/6 jobs PASS; the only failing job was the anonymous Jobs API probe blocked before HTTP because repository Variables are missing.

## 1. Purpose and continuity

Continued from Session 491's current catalogue/least-privilege evidence and its single next residual. Reused the Session491 live catalogue manifest and existing Sessions 474–475 object-level ACL evidence. This session does not restart 9.3, 9.4, the R10 traceability joins, or the completed M5/Jobs/Syllabus inventories.

The concrete delta was to turn the proposed narrow F9.3-011 direct-MAINTAIN and future-public-object default-ACL behavior into a reproducible PostgreSQL 17 forward/rollback contract. The test runs only against the existing disposable GitHub Actions PostgreSQL 17 service. It is synthetic fixture evidence, not a production-schema clone or an executable production migration.

## 2. Production evidence reused / refreshed read-only

The Supabase project `grpljrehqhauydoxvgwx` remains ACTIVE_HEALTHY on PostgreSQL 17.11. The application migration-list interface returned an empty list. No production migration or schema-only CLI dump is available; the current runtime still lacks a local checkout, Supabase CLI, `pg_dump`, `psql`, PostgreSQL server and Docker/Podman.

A read-only query expanded `pg_default_acl` with `aclexplode` for Postgres-owned public/Jobs defaults and separately returned provider-owned rows. It reconfirmed:

- postgres-owned Jobs defaults: service_role table privileges and sequence SELECT/UPDATE/USAGE;
- postgres-owned public defaults: anon/authenticated each have all eight PG17 table privileges (including MAINTAIN), sequence SELECT/UPDATE/USAGE and function EXECUTE; service_role and postgres self-defaults also exist;
- provider-owned supabase_admin/supabase_auth_admin defaults remain separately owned and must not be swept into an application migration.

The separate global default behavior matters: PostgreSQL grants EXECUTE on newly created functions to PUBLIC by default unless the creating role's global default privileges revoke it. A schema-scoped REVOKE for anon/authenticated does not remove an inherited global PUBLIC grant; a separate global default-privilege operation is required. See PostgreSQL 17's [default privilege documentation](https://www.postgresql.org/docs/17/sql-alterdefaultprivileges.html) and [privilege documentation](https://www.postgresql.org/docs/17/ddl-priv.html).

No application rows, user data, contact details, credentials or secrets were selected. No production grants/defaults/function/view/policy/RLS/API schema or other setting changed.

## 3. Test-only change

Two files changed relative to the Session491 PR branch head:

1. `supabase/tests/b2g93-least-privilege-contract.sql` — a transactional fixture contract that ends with `ROLLBACK`.
2. `scripts/security/b2g93-postgres-migration-contract.sh` — invokes that file after the existing exact mail/push migration assertions in the already-active PostgreSQL 17 integration job.

The new SQL test:

- creates a synthetic copy of the exact 25 public table names on which the live catalogue observed anon/authenticated MAINTAIN, supplementing the three fixture tables already present;
- seeds all eight table privileges for anon/authenticated/service_role, checks the starting MAINTAIN state and all seven other privileges, and then revokes **MAINTAIN only** from anon/authenticated on those 25 relations;
- proves the other seven privileges remain unchanged and service_role MAINTAIN is untouched by that narrow client-only change;
- seeds synthetic postgres-owned public future-object defaults and confirms the initial client/default behavior;
- demonstrates that a schema-scoped REVOKE of anon/auth function defaults alone does not suppress PostgreSQL's inherited global PUBLIC EXECUTE on a newly created function;
- tests a candidate global PUBLIC EXECUTE default revoke alongside schema-scoped client default revokes for tables, sequences and functions; creates future public and Jobs objects and checks the expected effective privileges;
- runs a synthetic inverse, recreates further future objects and checks the effective direct/default grants are restored to the synthetic pre-state;
- rolls the entire fixture transaction back so no persistent database changes are left in the ephemeral runner.

**Critical policy consequence:** a global `ALTER DEFAULT PRIVILEGES FOR ROLE postgres REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC` affects future functions created by postgres in every schema, not just public. That includes the Jobs schema and may affect other application/provider-adjacent creation paths. This is not a harmless public-schema-only adjustment. Before any production candidate can be proposed, enumerate function-creation paths and explicit EXECUTE dependencies across schemas; add explicit grants for required callers; preserve provider-owned defaults and all existing policy/trigger dependencies. The synthetic test's Jobs-function case makes the wider scope visible; it does not approve that global change.

The direct-table test only proves removal of the MAINTAIN dimension while preserving the other seven existing privileges. It does not establish that all those remaining privileges are needed or least-privileged. Their individual use and the broader Jobs/public API contract still require consumer analysis and separate disposition.

## 4. Exact candidate validation

Actions `49562541296` completed on exact PR #32 candidate `767022839f8fbf2c2af9e26d233a837d9c571ec4`:

| Job | Result | Meaning |
|---|---|---|
| `clean-PostgreSQL-17-migration-contract` | **PASS** | Existing mail/push SQL candidates and the new MAINTAIN/default-ACL forward/rollback contract executed on disposable PostgreSQL 17; the script reached its PASS line after the fixture transaction rolled back. |
| `web-regression` | **PASS** | TypeScript, build, bundle/static routes, snapshot checks, B2G-1/2, M2B, M3, M4 route/sitemap, B2G-8.3–8.6 passed. Route reconciliation reported 688 expected / 688 generated / 688 sitemap Jobs routes and zero listed route/link failures. |
| `mail-lifecycle` | **PASS** | Mail lifecycle/content suite 32/32; push validation 4/4; mail/push type-checks and repository truthfulness guard passed. |
| `M5 Python readers and offline contracts` | **PASS** | 294 tests. |
| `B2G-7.3 network-disabled synthetic adapter tests` | **PASS** | Isolated no-network, read-only synthetic suite passed. |
| `read-only-anonymous-Data-API` | **FAIL CLOSED BEFORE HTTP** | Workflow lacks `NEXT_PUBLIC_SUPABASE_URL` and a current `sb_publishable_` key as repository Variables. Log explicitly states **no request sent**. No current-head API reachability evidence was produced. |

The integrated run is therefore **5/6 jobs, overall FAILURE**, not an all-green release pass. The API job failure is a configuration gate, not an HTTP denial or security test result. Do not use revoked historical keys or bypass the fail-closed check.

## 5. Scope classification and limits

### F9.3-011 — least privilege

**Progress:** a candidate behavior is now exercised on a disposable PostgreSQL 17 fixture: direct MAINTAIN-only removal for the exact 25 observed public relations; future table/sequence/function defaults; the global PUBLIC EXECUTE nuance; and a synthetic inverse. Exact-candidate CI passes.

**Still OPEN:** no production migration was generated; no exact full production ACL/default-ACL snapshot with grantors/grant options/ownership and migration provenance exists; not every remaining direct table privilege has been individually justified; the global PUBLIC function-default change has cross-schema impact; external Jobs API consumers remain UNKNOWN; Jobs private/static-only versus curated-public architecture remains an owner decision; provider-owned defaults are not to be altered; security-definer views/functions and RLS/trigger dependencies require object-by-object disposition; no production approval was given.

### F9.3-010 — authoritative production migration baseline

**OPEN / HARD BLOCKER.** The live app migration registry is empty and no fresh Supabase CLI schema-only baseline/provenance was produced. The test fixture is intentionally synthetic and cannot satisfy this prerequisite. No production DDL, ACL, default ACL, RPC or schema action is allowed.

### F9.3-007 — Jobs API / hostile-path security

**OPEN.** The current candidate's probe did not reach HTTP because fresh public URL and publishable-key repository Variables are absent. Previous row-free reachability evidence remains historical and bound to its prior exact SHA. External consumers remain unknown; no private/static-only versus curated public API choice is inferred.

## 6. Files and repository state

Changed source/test/workflow files only:
- `supabase/tests/b2g93-least-privilege-contract.sql` (new);
- `scripts/security/b2g93-postgres-migration-contract.sh` (adds one test invocation).

Exact candidate SHA: `767022839f8fbf2c2af9e26d233a837d9c571ec4`. PR #32 remains OPEN / DRAFT / UNMERGED on the existing branch and base. PR #33 remains unchanged. No merge, branch rewrite, rebase, retarget or close was performed.

## 7. Explicit non-actions

No production SQL/DDL/DML/GRANT/REVOKE/default-ACL/RLS/policy/function/view/API schema/configuration or migration operation; no deployment or Edge Function/Cron change; no provider operation or mail/push send; no user-data read/export/deletion; no secrets or credential access; no paid resource; no PR merge/close/rebase/retarget/force-push.

## 8. Milestone truth and one next action

- B2G-9.3 remains **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY** under D-B2G-036; this session does not reopen or replace that decision.
- B2G-9.4 remains completed; 9.5 and 9.6 retain their recorded owner-qualified dispositions.
- F9.3-011 remains OPEN; this is disposable contract evidence, not deployed or production remediation.
- F9.3-010 remains OPEN / HARD BLOCKER for production DDL/ACL/RPC.
- F9.3-007 remains OPEN; no current-head HTTP request was sent.
- M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**Next action:** map postgres-owned global function creation paths across all schemas and their caller/trigger/policy/provider dependencies, then test a least-privilege default design with explicit required function grants on disposable PostgreSQL 17. Do not produce or apply production SQL until the authoritative CLI baseline, complete object/consumer reconciliation and a separate explicit owner approval exist.


## 9. Relay publication and fetch-back verification

- Exact tested source/workflow SHA remains `767022839f8fbf2c2af9e26d233a837d9c571ec4` (Actions `49562541296`).
- Final PR #32 documentation/control HEAD is deliberately recorded from the live PR ref at handover; the next senior must re-fetch it before any write. The tested source/workflow SHA remains `767022839f8fbf2c2af9e26d233a837d9c571ec4`.
- GitHub compare from that tested source SHA to the live PR #32 head at final verification showed documentation/control files only. It did not change `supabase/tests/b2g93-least-privilege-contract.sql`, `scripts/security/b2g93-postgres-migration-contract.sh`, application source, workflow, fixture, or build input. The source/test evidence is therefore inherited only for the exact SHA above, not claimed as Actions executed on the docs-only final head.
- Fetch-back verified the Session492 report, current-state, blockers, work register, session log, evidence index, project README, report index, Jobs API least-privilege design and root developer manual. PR #32 remains OPEN/DRAFT/UNMERGED; PR #33 remains untouched.
