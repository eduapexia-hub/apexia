## Session 491 — live production catalogue and least-privilege evidence (15 December 2026)

| Evidence | Exact result | Limitation / disposition |
|---|---|---|
| Current source/test SHA | `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`; PR #32 OPEN/DRAFT/UNMERGED | Later Session491 control-doc commits are docs-only; keep source SHA distinct |
| M5 Python readers/offline contracts | 294 tests PASS in Actions 49541201476 | Fixed repository regression suite, not population accuracy or M5 acceptance |
| Integrated CI | 5/6 jobs PASS; web, PG17 contract, mail lifecycle, M5 Python, B2G-7.3 pass | Only anonymous API probe failed before HTTP due missing Variables |
| API probe | Actions 49541201542 blocked before HTTP; log says no request sent | Not a route reachability/security pass |
| Production PostgreSQL | ACTIVE_HEALTHY, version 17.11 | Read-only metadata/catalogue only |
| Application migration registry | Supabase list empty; `supabase_migrations.schema_migrations` absent | `auth.schema_migrations` 85 rows are internal Auth migrations, not app history |
| Relation inventory | Jobs 19 base + 8 views + 7 sequences; public 27 base tables | 46/46 base tables RLS enabled; none FORCE RLS |
| Effective SELECT | Jobs anon/auth: 3 base tables + 8 views; public anon/auth: 26/27 tables | No row values requested; RLS and view security remain separate |
| SECURITY DEFINER views/functions | 8 Jobs views; 7 SECURITY DEFINER functions executable anon/auth | Definitions/ACLs and dependencies recorded in Session491 manifest |
| MAINTAIN ACLs | 104 non-owner tuples: 27 Jobs service_role, 27 public service_role, 25 public anon, 25 public authenticated | Database ACL fact only; no maintenance SQL/API operation attempted |
| Default ACLs | postgres owner: jobs 11, public 48; provider-owned defaults separately catalogued | Do not alter supabase_admin/supabase_auth_admin defaults |
| Triggers/search_path | Four application triggers; two mutable-search_path trigger routines | Preserve triggers; no function/trigger changes |
| Separate Security Advisor warnings | leaked-password protection disabled; pg_net in public | Separate provider/configuration and dependency decisions |

- Detailed baseline and proposed object-level remediation/rollback boundaries: `PRODUCTION_CATALOGUE_LEAST_PRIVILEGE_BASELINE_SESSION491_2026-12-15.md`.
- Session report: `session-reports/SESSION-2026-12-15-491-senior-production-catalogue-and-least-privilege-reconciliation.md`.
- No SQL, ACL, default ACL, RLS, schema, API setting, secret, deployment, provider or PR lifecycle mutation.

## Session 490 — WBMSC review-pending generator correction (15 December 2026)

- Commit `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`; modified generator and focused test.
- WBMSC evidence remains 68 captured HTML table rows, 68 relative PDF hrefs not fetched, profile/pagination NOT_ASSESSED, no Stage-1 cards, P4 identity reconstructed/open.
- Exact-head M5 Python suite 294 tests PASS; current Actions integrated suite 5/6 with only API probe blocked before HTTP.

---

