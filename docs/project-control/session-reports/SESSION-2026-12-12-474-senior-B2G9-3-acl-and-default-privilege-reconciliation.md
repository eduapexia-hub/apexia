# Senior Session 474 — B2G-9.3 ACL and default-privilege reconciliation

**Date:** 12 December 2026  
**Work ID:** `B2G9-3-ACL-BASELINE-474`  
**Workstream:** M5 / B2G-9.3 / F9.3-010, F9.3-011  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**Starting PR #32 HEAD:** `25b7ec21a540ed7d19f9163de86e46c436fd7186`  
**PR #32:** OPEN / DRAFT / UNMERGED; base PR #31 head `b4f50c6ab5716a1365645298347e6cc46e63145b`. Re-fetch the live branch head before any subsequent write.

## 1. Continuity and scope

Continued the read-only baseline reconciliation from Sessions 472–473. Reused the 28-Nov production-catalogue schema snapshot and Session 473 structural comparison. This session compared the snapshot's direct relation grants, schema grants, function EXECUTE grants and Postgres-owned default privileges with the current live ACL metadata. No production write or change was performed.

## 2. ACL comparison

| ACL class | Snapshot | Current live | Result |
|---|---:|---:|---|
| Direct table/sequence privileges | 777 expanded role/privilege tuples | 881 | All 777 snapshot tuples are present; 104 extra MAINTAIN tuples live |
| Schema ACL tuples | 7 | 7 | Exact match |
| Function EXECUTE tuples | 29 | 29 | Exact match |
| Postgres-owned default privileges | 47 | 59 | All 47 snapshot tuples present; 12 extra Postgres-grantee tuples |
| supabase_admin default ACL tuples | Excluded by snapshot | 48 | Provider-managed exclusion; preserve and reconcile separately |

### 104 additional MAINTAIN tuples

The additional relation-level ACLs are PostgreSQL `MAINTAIN` privileges not enumerated in the snapshot's per-object GRANT section:
- Jobs: `service_role` has MAINTAIN on 27 Jobs relations (19 base tables + 8 views).
- Public: `service_role` has MAINTAIN on 27 public tables; `anon` and `authenticated` each have MAINTAIN on 25 public tables.
- The 25 anon/authenticated tables are RLS-enabled and include `mail_log`, `push_log` and `push_subscriptions`. The remaining two public MAINTAIN entries are held by service_role only.

The 25 public tables with anon/authenticated MAINTAIN are: `attempts`, `audit_logs`, `chapters`, `current_affairs`, `email_jobs`, `exam_families`, `exams`, `feed_items`, `follows`, `lesson_progress`, `lessons`, `mail_log`, `notifications_posts`, `plans`, `profiles`, `push_log`, `push_subscriptions`, `questions`, `resources`, `site_settings`, `sources`, `subjects`, `syllabus_map`, `test_questions`, `tests`.

PostgreSQL 17 defines MAINTAIN as permitting maintenance operations including VACUUM, ANALYZE, CLUSTER, REFRESH MATERIALIZED VIEW, REINDEX and LOCK TABLE ([official PostgreSQL 17 documentation](https://www.postgresql.org/docs/17/ddl-priv.html)). These are confirmed database ACLs. This session did not attempt a maintenance SQL operation or an HTTP request invoking one. Therefore this does **not** establish HTTP API callability, misuse, row disclosure, DML, an exploit or a breach.

### Default privilege boundary

All 47 Postgres-owned default-privilege tuples in the snapshot are present live. The current catalogue also shows 12 additional Postgres-grantee default-ACL tuples and 48 `supabase_admin` default-ACL tuples. The 28-Nov snapshot explicitly excludes provider-managed `supabase_admin` default ACLs. Do not blanket-rewrite provider-managed defaults.

The snapshot's default-privilege section includes MAINTAIN for future public tables, but the per-object GRANT section does not enumerate the 104 current object-level MAINTAIN tuples. The exact provenance/timing of these current object ACLs is not established. A fresh CLI-generated schema-only pull/dump must retain and explain this difference before a baseline is accepted.

## 3. Impact on F9.3-010 and F9.3-011

- **F9.3-010 remains OPEN.** Structural parity is strong, but the archived snapshot is not a historical migration chain or a complete current ACL baseline. The production migration registry remains absent.
- **F9.3-011 remains OPEN.** In addition to confirmed anonymous Jobs API route reachability and public mail/push ACL findings, 25 public tables have anon/authenticated MAINTAIN privileges. The exact HTTP reachability and operational impact of those privileges has not been tested.
- The earlier 777 expected relation privilege tuples, seven schema ACL tuples, 29 function EXECUTE tuples and 47 snapshot Postgres-owned default-privilege tuples are present live; the additional tuples are separately recorded rather than silently folded into the baseline.

## 4. Changes and validation

Created this Session 474 report and appended a dated addendum to the Session 473 baseline recovery manifest. Updated current state, blockers, acceptance gates, evidence index, session log and work register. This is documentation/control-centre work only.

No production ACL, SQL, migration, RLS, policy, function, schema, data, deployment, secret, billing or PR lifecycle change occurred. No new CI run was necessary because application, test, fixture, workflow and build inputs are unchanged.

## 5. Acceptance truth and next action

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. B2G-9.4 remains NOT STARTED. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**Next action:** include the current MAINTAIN grants and provider-managed default ACL boundary in the fresh CLI-generated schema-only baseline, complete object-level privilege review, and prepare least-privilege migration/rollback candidates for separate owner review. No production change without specific approval.
