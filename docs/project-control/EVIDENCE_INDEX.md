## Session 69 evidence — 2026-11-28

- [B2F_STAGING_VALIDATION_RESULTS_2026-11-28.md](evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_STAGING_VALIDATION_RESULTS_2026-11-28.md) — full object counts, structural/ACL parity, staging remediation, runtime matrix, advisor state and unresolved gates.
- [B2F_SCHEMA_ONLY_RECONSTRUCTION_2026-11-28.sql](evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_SCHEMA_ONLY_RECONSTRUCTION_2026-11-28.sql) — catalog-derived schema-only baseline; no row data.
- [B2F_SCHEMA_RECONSTRUCTION_ACL_RECONCILIATION_2026-11-28.sql](evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_SCHEMA_RECONSTRUCTION_ACL_RECONCILIATION_2026-11-28.sql) and [B2F_SCHEMA_RECONSTRUCTION_ACL_RECONCILIATION_2_2026-11-28.sql](evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_SCHEMA_RECONSTRUCTION_ACL_RECONCILIATION_2_2026-11-28.sql) — baseline ACL reconciliation in validation.
- [B2F_STAGING_SECURITY_REMEDIATION_2026-11-28.sql](evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_STAGING_SECURITY_REMEDIATION_2026-11-28.sql) — validation-only ACL/RLS/views/functions candidate.
- [B2F_STAGING_RUNTIME_GUARD_FIX_2026-11-28.sql](evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_STAGING_RUNTIME_GUARD_FIX_2026-11-28.sql), [B2F_STAGING_INVOCER_FUNCTIONS_2026-11-28.sql](evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_STAGING_INVOCER_FUNCTIONS_2026-11-28.sql), [B2F_STAGING_RLS_INITPLAN_OPTIMIZATION_2026-11-28.sql](evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_STAGING_RLS_INITPLAN_OPTIMIZATION_2026-11-28.sql), [B2F_STAGING_JOBS_SEQUENCE_REVOKE_2026-11-28.sql](evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_STAGING_JOBS_SEQUENCE_REVOKE_2026-11-28.sql) — follow-up staging hardening.
- [M5_STAGE2_SCHEMA_RECONCILIATION.md](../m5/M5_STAGE2_SCHEMA_RECONCILIATION.md) — Stage1/Stage2 remain in-memory; persistence contract not approved.

Production is unchanged. These artifacts do not constitute production approval or a full backup/restore proof.

---

## Session 68 — free isolated validation project (2026-11-28)

- Session report: `docs/project-control/session-reports/SESSION-2026-11-28-68-senior-zero-cost-b2f-isolated-supabase-project.md`.
- Org `apexia` remains Free; new project `apexia-b2f-validation` / `pvrkpqtajiitmogvorwz` created only after Supabase quote returned $0/month.
- New project ACTIVE_HEALTHY, PostgreSQL 17.12.0.002; clean empty catalog; no production data/secrets copied.
- Exactly two active Free projects now listed. No paid add-ons or plan changes. $0 depends on organisation remaining Free; any future upgrade would apply paid tier to all projects.
- Production unchanged. B2-F remains blocked/not accepted.

## Session 67 — B2-F live Supabase security/runtime revalidation (2026-11-28)

- Session report: `docs/project-control/session-reports/SESSION-2026-11-28-67-senior-B2-F-security-runtime-revalidation.md` — current PR head/Actions reconciliation, live Supabase inventory, anon-role transaction probe, ACL/default-ACL/view/function review and B2-F disposition.
- Supabase project `grpljrehqhauydoxvgwx`: ACTIVE_HEALTHY, PostgreSQL 17.11.0.018; 27 public + 19 jobs tables; migration inventory empty.
- Transaction-scoped anon probe (rolled back): job_notices 7, job_sources 215, authority_public 268, watch_public 218; mail_sent_today() and push_sub_count() callable by anon.
- Eight jobs views have anon/auth SELECT and are owner-executed; direct jobs.job_sources and jobs.job_notices SELECT remain over-broad at column level. Public default ACLs for postgres and supabase_admin remain broad.
- PR #10 head `7c2c8b9199f9eaa196cfb861854c1b41983f1dcf`; 83 commits / 18 changed files since static candidate `fb04230d3986c6f89a65a491eed3de3030f2bca6`, all documentation-only. Existing static/preview HTTP run 46163502678 remains valid for unchanged code (13/13 HTTP 200), not browser/auth evidence.
- No production changes; B2-F remains BLOCKED / NOT ACCEPTED; B2-G/H NOT STARTED.

## Session 66 — B2-F live security/runtime evidence (2026-11-28)

- Session report: `docs/project-control/session-reports/SESSION-2026-11-28-66-senior-B2-F-read-only-security-runtime-revalidation.md` — exact HEAD/PR/workflow reconciliation, read-only Supabase catalog and anon-role probes, advisor results, Free-tier backup/branch constraints.
- Supabase project `grpljrehqhauydoxvgwx`: ACTIVE_HEALTHY, PostgreSQL 17.11.0.018, organization Free plan; migration inventory empty; development branches empty.
- Live anon-role SQL probe (read-only transaction): `jobs.job_notices=7`, `jobs.job_sources=215`, `jobs.authority_public=268`, `jobs.watch_public=218`; `mail_sent_today()` and `push_sub_count()` callable by anon. Internal mail/push tables returned zero rows under RLS.
- Live catalog: 46/46 base tables RLS enabled, 0 FORCE RLS, 0/466 explicit column ACLs; public default ACLs broad for postgres and supabase_admin; eight jobs views owner-executed; seven SECURITY DEFINER functions executable by anon/authenticated.
- Supabase official Free backup documentation: https://supabase.com/kb/faqs/platform/free-plan-backups and https://supabase.com/docs/guides/platform/backups. Security/view documentation: https://supabase.com/docs/guides/database/postgres/row-level-security and https://supabase.com/docs/guides/database/views.
- GitHub PR #10 current head `eff1e4e61316559946038c0731d77a06059e7f26`; compare against last static/preview-tested SHA fb04230d3986c6f89a65a491eed3de3030f2bca6 shows 75 commits / 18 changed project-control-only files. Exact-head Actions runs 46171416861 and 46171416848 are B2 validations; no B2-F static workflow on exact head.

### Session 65 — application caller map and student test-link dependency

- Matrix section 13 maps checked-in app and Edge Function callers for profiles, site_settings, content, tests/test_questions, feed/source, syllabus_map, mail/push tables and RPC counters.
- New likely student live-test gap: `lib/livepool.ts` reads `test_questions`, but the deployed table has only owner RLS policy. Candidate published-parent SELECT policy is documented, not applied.
- Site settings client reads only `apex-v1`; candidate key-scoped public policy. mail counter requires owner + service_role guard; push counter owner guard.
- No in-repository consumer found for jobs public views/search; external consumers remain unverified.

### Session 65 follow-up — RLS enforcement and column ACLs

- Follow-up catalog evidence is incorporated into `B2F_LEAST_PRIVILEGE_MATRIX_AND_DISPOSITION_2026-11-28.md`: 0/46 FORCE RLS and 0/466 explicit column ACLs.
- Session65 report updated; no DDL/ACL change or production test.

## B2-F — Senior Session 65 least-privilege matrix (2026-11-28)

- `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_LEAST_PRIVILEGE_MATRIX_AND_DISPOSITION_2026-11-28.md` — object-by-object target role matrix for all 27 public + 19 jobs tables, eight jobs views, nine functions, default ACLs and sequence grants; includes high-priority direct jobs-table column exposure findings.
- `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_CANDIDATE_ACL_REMEDIATION_NOT_APPROVED_2026-11-28.sql` — commented-only candidate SQL; every statement remains commented and the file is not an executable migration.
- `docs/project-control/session-reports/SESSION-2026-11-28-65-senior-B2-F-least-privilege-matrix.md` — session record, evidence, limitations and exact next action.
- No database writes, ACL changes, migrations, Auth changes, backup/restore, or production deployment. B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED.

## B2-F — Senior Session 61 deployed Supabase audit and preview verification

- Deployed Supabase catalog/security audit: `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_SUPABASE_DEPLOYED_CATALOG_AUDIT.md`.
- Session 61 report: `docs/project-control/session-reports/SESSION-2026-11-28-61-senior-B2-F-preview-and-supabase-audit.md`.
- Exact-head static + Cloudflare preview HTTP smoke [run 46163502678](https://github.com/eduapexia-hub/apexia/actions/runs/46163502678) PASS on `fb04230d3986c6f89a65a491eed3de3030f2bca6`; 13/13 preview routes/assets HTTP 200; artifact 15269884077.
- Cloudflare branch preview deployed successfully: https://senior-m5-b2-identity-reconc.apexiawb.pages.dev.
- Supabase read-only checks: project active healthy; migration inventory empty; 27 public base tables + 19 jobs tables; 20 RLS-enabled/no-policy tables; 8 SECURITY DEFINER views at ERROR; 7 anon/auth callable SECURITY DEFINER functions; 24 unindexed FK findings; health advisor no lints.
- B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED; persistence and backup/restore/rollback/browser/auth evidence outstanding.

## B2-C — Senior Session 56 final report
- Senior handover and qualified acceptance decision: `docs/project-control/session-reports/SESSION-2026-11-28-56-senior-B2-C-capture-reconciliation-and-qualified-completion.md`.
- Capture reconciliation details: `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/B2C_SESSION55_CAPTURE_RECONCILIATION.md`.
- Exact-head B2-C validator/test PASS: [46150821694](https://github.com/eduapexia-hub/apexia/actions/runs/46150821694), candidate SHA `041c5e480d79f8af5bc3a691c9ea4d7f3ecd9d9e`.
- PR #10 at the final Session56 live check before this control-index commit: OPEN / DRAFT / UNMERGED; head SHA `956bed8b1a0b3c5f12620541dec4ec4b7d4dbb1a`; base `jobs/m5-primary-recovery` at `271595d05963fc1414fd3edf3afd3d057475b30e`; 805 ahead / 0 behind. Re-fetch current head on next session.

## B2-C — Senior Session 56 capture reconciliation and qualified completion (2026-11-28)
- 44-row route/pagination/lifecycle register: `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/B2C_ROUTE_PAGINATION_LIFECYCLE_REGISTER.csv`.
- Method and Session55 live-capture addendum: `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/B2C_METHOD_AND_GAPS.md`.
- Per-record capture reconciliation and senior decision: `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/B2C_SESSION55_CAPTURE_RECONCILIATION.md`.
- Raw capture manifest and bodies: `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/route-captures/session55/run-46148935082/`.
- Robots-first capture workflow [46148935082](https://github.com/eduapexia-hub/apexia/actions/runs/46148935082) PASS (13 candidates, 23 requests, 10 route GETs, 3 fail-closed skips).
- Exact-head validation [46150821694](https://github.com/eduapexia-hub/apexia/actions/runs/46150821694) PASS on `041c5e480d79f8af5bc3a691c9ea4d7f3ecd9d9e`: 44/44 unique rows, manifest/register integrity PASS, 10/10 focused tests PASS.
- B2-C ACCEPTED WITH QUALIFICATIONS as an evidence/reconciliation deliverable only; residual route/pagination/lifecycle states are explicitly retained. B2 overall remains IN_PROGRESS / NOT ACCEPTED.

## B2-C — Senior Session 55 route, pagination and lifecycle kickoff (2026-11-28)
- 44-row route/pagination/lifecycle register: `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/B2C_ROUTE_PAGINATION_LIFECYCLE_REGISTER.csv`.
- Method, population accounting and open gaps: `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/B2C_METHOD_AND_GAPS.md`.
- Offline exact-population validator: `docs/project-control/evidence/B2-C-ROUTE-PAGINATION/validate_b2c_route_lifecycle_register.py`.
- Seven focused tests: `app/jobs/_tests/m5/test_b2c_route_lifecycle_register.py`.
- Read-only validation workflow: `.github/workflows/b2c-route-evidence-validation.yml`.
- Senior Session 55 report: `docs/project-control/session-reports/SESSION-2026-11-28-55-senior-B2-C-route-pagination-lifecycle-kickoff.md`.
- Corrected B2-C Actions run [46148577338](https://github.com/eduapexia-hub/apexia/actions/runs/46148577338) PASS on exact SHA `e2d617829dd41500a99427b6c108deb7db742a8a` (44/44 IDs, 14 baseline-only, 13 tool-level robots errors, validator + 7 tests); PR validation [46148581894](https://github.com/eduapexia-hub/apexia/actions/runs/46148581894) PASS same SHA. Initial failed run [46148535946](https://github.com/eduapexia-hub/apexia/actions/runs/46148535946) retained as correction history.
- B2-C remains IN_PROGRESS / NOT ACCEPTED; no live route GET, canonical/assignment change or deployment in Session55.

## B2-A — Senior Session 52 review and seal (2026-11-28)
- Senior review and acceptance record: docs/project-control/evidence/B2-A-SESSION49-RECOVERY/SENIOR_REVIEW_AND_B2A_SEAL.md
- Session49 recovery report with senior addendum: docs/project-control/evidence/B2-A-SESSION49-RECOVERY/SESSION49_RECOVERY_REPORT.md
- Requirement/evidence inventory: docs/project-control/evidence/B2-A-SESSION49-RECOVERY/B2_REQUIREMENT_EVIDENCE_INVENTORY.csv (24 rows × 15 columns after senior expansion)
- Gap/blocker matrix: docs/project-control/evidence/B2-A-SESSION49-RECOVERY/B2_GAP_BLOCKER_MATRIX.csv (14 rows × 12 columns after senior expansion)
- Integrity report: docs/project-control/evidence/B2-A-SESSION49-RECOVERY/EVIDENCE_INTEGRITY_REPORT.md
- Junior submission report (preserved unchanged): docs/project-control/session-reports/SESSION-2026-11-28-51-junior-B2-A.md
- Senior session report: docs/project-control/session-reports/SESSION-2026-11-28-52-senior-B2-A-review-and-seal.md
- Junior commit 2e23d9ee3faec06302bda059e46ecfc0c2c2fc34 selectively integrated by senior commit caf07024d00e3f72e10c041dc73a0247090c8d52 into the active B2 branch under PR #10. PR remains draft/unmerged.
- B2-A accepted with qualifications only. B2 remains IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED.

## Session 36 — 2026-11-28
- `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION36.csv` — six source-first adjudications; CEO West Bengal portal migration/role, FSDA/GBDA/JDA authority identity and route scope, GBDA domain/content-integrity conflict, High Court district-judiciary route, and WBPHIDCL recruitment route. All canonical/assignment changes NONE. Validation receipt: `B2_SESSION36_VALIDATION_RESULTS.md` (54/54 key-set integrity; 44/54 reviewed; 10 remaining; bounded structural parse only; no new CI PASS claimed).

## B2 — Senior Session 32 route review (2026-11-28)

- Independent review of all nine Session 31 P4 route captures: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION32_ROUTE_REVIEW.md`
- Notice-link and document follow-up: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION32_NOTICE_LINK_FOLLOWUP.md`
- Six-row non-corpus university identity adjudication CSV: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION32.csv`
- Six-row university identity review memo: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION32_NONCORPUS_UNIVERSITY_IDENTITY_REVIEW.md`
- Senior session record: `docs/project-control/session-reports/SESSION-2026-11-28-32-senior-B2-route-review.md`
- Original HTML bodies and response hashes remain under `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/route-captures/run-46057763348/` and are unchanged.

**Boundary:** three recruitment/employment profiles confirmed, plus a distinct WBSIDCL recruitment route lead; no route or reader accepted. WBSIDCL notice pagination, SUDA archive, WBSETCL host relationship, WBSSC cycle split and WBTDCC lifecycle remain open. B2 remains active; no B3.
---

## B2 — Senior Session 24 baseline (2026-11-27)

- B2 README and population/method/status: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/README.md`
- 268-row canonical structural audit: `B2_CANONICAL_268_STRUCTURAL_AUDIT.csv`
- Enriched 62-row P4/M5 assignment crosswalk: `B2_P4_62_ASSIGNMENT_CROSSWALK.csv`
- 70-row discrepancy register (19 historic parser/M5-family deltas; 44 historic entry/P4 listing URL deltas; 7 historic/current public-label deltas): `B2_DISCREPANCY_REGISTER.csv`
- Session 24 report: `docs/project-control/session-reports/SESSION-2026-11-27-24-senior-B2-baseline-and-discrepancy-audit.md`
- Draft PR #10: senior-only B2 evidence baseline; branch `senior/m5-b2-identity-reconciliation-2026-11-27`, base `jobs/m5-primary-recovery`, unmerged.

**Boundary:** current checked P4 readiness snapshot is 62 hosts, not the separately referenced 145 population (not located). Structural joins are not legal-identity adjudications. The 13 family + 2 listing carry-forward decisions are separate and their original row IDs/definitions remain unrecovered. B2 active/open; B3 not started; M6 closed.
---
# Evidence Index

This index is a navigation aid. Historical findings remain in their immutable source documents; new source records must point to the exact evidence and date.

## Repository and audit records

| Evidence | Location / URL | Supports |
|---|---|---|
| Live M5 development branch | https://github.com/eduapexia-hub/apexia/tree/jobs/m5-primary-recovery | Development files and exact current branch |
| Current M5 HEAD | https://github.com/eduapexia-hub/apexia/commit/ddfc33119c7bf4c5dc5d22316a4944a926067172 | Verified development HEAD at the J-SOURCE-002 merge checkpoint (2026-11-26); later Session 10 control updates are recorded in the session archive |
| Independent M5 audit PR | https://github.com/eduapexia-hub/apexia/pull/1 | Immutable audit dossier; open/unmerged at bootstrap |
| Audit README | `docs/audits/M5-independent-audit/README.md` at `55924701ece555411c59841dba9770cd59bc0558` | Population distinction and overall verdict |
| Audit detailed findings | `docs/audits/M5-independent-audit/03_DETAILED_TECHNICAL_FINDINGS.md` | 23 findings including source-universe and exam provenance gaps |
| Audit source coverage | `docs/audits/M5-independent-audit/05_SOURCE_COVERAGE_AND_AUTHORITY_AUDIT.md` | 268 /145 /62 populations, reader dispositions |
| Audit pagination | `docs/audits/M5-independent-audit/06_PAGINATION_AND_DISCOVERY_AUDIT.md` | S3WaaS, WP, WBCSC completeness |
| Audit classifier | `docs/audits/M5-independent-audit/07_CLASSIFICATION_AND_DATA_QUALITY_AUDIT.md` | Ground-truth and metrics gap |
| Audit persistence | `docs/audits/M5-independent-audit/08_PERSISTENCE_AND_INTEGRATION_AUDIT.md` | In-memory contract; deployed schema not inspected |
| Audit acceptance | `docs/audits/M5-independent-audit/09_TESTING_AND_ACCEPTANCE_EVIDENCE.md` | 211 tests on exact earlier SHA and bounded proof |
| Audit roadmap | `docs/audits/M5-independent-audit/11_REMEDIATION_AND_RECOMMENDED_ROADMAP.md` | Dependency-ordered remediation plan |

## Existing canonical project data

| Path | Current observation | Use |
|---|---|---|
| `public/data/jobs/authorities.json` | 268 identity rows, no parser field; null host/source_url counts in CURRENT_STATE | Identity corpus to reconcile, not final complete source map |
| `public/data/jobs/authorities.csv` | CSV export of authority records | Cross-check only |
| `docs/f1/conducts_only.csv` | 28 role-labelled authorities | Existing exam-conducting candidate list |
| `docs/f1/publishes_only.csv` | 240 role-labelled authorities | Existing residual authority list |
| `public/data/jobs/exams.json` | 35 rows; all source_url null | Exam research leads, not officially verified catalogue |
| `docs/f1/syllabus_completeness.csv` | 35 rows, recorded topic gaps | Syllabus backlog input |
| `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` | 62 reconstructed assignment rows | M5 engineering worklist only |
| `docs/m5/evidence/register_source/P4_PARSE_READINESS.md` | 145 historical hosts | Historical reader readiness snapshot |

## Official directory discovery leads (checked 2026-11-25)

| Directory | URL | What it reports | Limitation / use |
|---|---|---:|---|
| IGOD — West Bengal Departments | https://igod.gov.in/sg/WB/E003/organizations | 53 results | Official national directory discovery index; each link still needs first-party verification |
| IGOD — West Bengal Districts | https://igod.gov.in/sg/WB/E042/organizations | 23 results | Cross-check against WB State Portal and actual district sites |
| IGOD — Boards / Undertakings | https://igod.gov.in/sg/WB/E011/organizations | 21 results | Discovery lead; individual entity and recruitment roles require proof |
| IGOD — Statutory / Autonomous Bodies | https://igod.gov.in/sg/WB/E051/organizations | 18 results | Discovery lead; categories can overlap with departments/boards |
| WB Government — Departments | https://wb.gov.in/government-departments.aspx | Listed department names | State portal index differs in structure from IGOD |
| WB Government — alternate department index | https://wb.gov.in/government-departments-page.aspx | Separate list/labels | Reconcile differences; do not select by apparent freshness alone |
| WB Government — Districts and Local Government | https://wb.gov.in/government-district-and-localgovt.aspx | District links | Page freshness and destination links must be checked |
| WBSCHE — Universities | https://wbsche.wb.gov.in/universities | State, private, deemed and departmental-purview university lists | Category/purview counts need reconciliation with other official higher-education pages |
| Banglar Uchchashiksha — Statistics | https://banglaruchchashiksha.wb.gov.in/statistics | Reports 57 universities across stated categories | Category basis differs; do not simply add or assume equivalence |

Directory counts are dated discovery evidence, not a complete source universe. IGOD pages were returned by search with counts but some direct page opens timed out during this session. A junior must reproduce page counts and capture rows before treating them as verified source evidence.

## Test evidence

| Test record | Evidence |
|---|---|
| M5 full suite | Workflow 45579528522, commit `5a63b1ec60efd0ba5731af57358a314fe0cf5a8`, 211 tests; do not attribute to 362ca593 |
| FA-005 capture | Workflow 45579037204; confirms the captured P4 Bidhannagar route was a civic notice article, not a recruitment route |
| Latest candidate gate | Not run on exact current HEAD in the reviewed evidence |

## Fresh evidence rules

- Store every new task's row-level data in its own folder under `docs/project-control/evidence/<TASK-ID>/`.
- Include capture date, official URL, excerpt/page/selector and hash for saved raw captures.
- Never keep only screenshots where a URL and source text can be retained safely.
- Avoid storing sensitive data, tokens or unnecessary personal information.


## Official department-index preflight — 2026-11-25

These are current discovery links for the bounded J-SOURCE-001 assignment. The search-indexed content surfaced the IGOD page with **53 results** and surfaced both WB Government department indexes. This preflight is not the junior's row-level capture and must not be treated as a verified reconciliation.

| Source | Official URL | Preflight observation | Required next step |
|---|---|---|---|
| IGOD — West Bengal departments | https://igod.gov.in/sg/WB/E003/organizations | 53 results surfaced on 2026-11-25 | Reopen the actual page; extract all entries and link destinations with dated evidence |
| WB Government department index A | https://wb.gov.in/government-departments.aspx | Page surfaced with department names; labels/order differ from index B | Capture every row and reconcile names/combined portfolios |
| WB Government department index B | https://wb.gov.in/government-departments-page.aspx | Page surfaced with a separately structured department list | Capture every row and reconcile names/combined portfolios |

No counts from the two WB pages are asserted here. No role, recruitment route, identity match or official-site destination is adjudicated by this preflight.

## 2026-11-26 — Latest verified repository and evidence additions

### Latest development branch / Cloudflare
- Development branch at start of Session 08: 8943cfb4f375066f7242d681bbcf06dee228958b.
- Cloudflare Pages check on that exact commit: completed successfully, title “Deployed successfully”: https://github.com/eduapexia-hub/apexia/commit/8943cfb4f375066f7242d681bbcf06dee228958b/checks
- Commit preview: https://513bfe61.apexiawb.pages.dev
- Branch preview: https://jobs-m5-primary-recovery.apexiawb.pages.dev
- Scope: branch preview only; production status is not established.

### New direct public GET capture evidence
| Commit / run | Evidence path | Session 08 observation |
|---|---|---|
| 31b756d697f177649cda2f92e04b21a0a748569d / run 45691273613 | docs/m5/evidence/custom_host_captures/run-45691273613-fa005/ | Bidhannagar P4 route is a civic/property-tax notice page; separate Notice navigation route remains unverified |
| 2f77228c4f647cf16b56bfe9b9afc61a2b02763c / run 45691273691 | docs/m5/evidence/custom_host_captures/run-45691273691/ | WBCSC and WBMSC pages captured; SHG historical archive; Siliguri robots cross-origin redirect blocked |
| c9ae801533360a35e7af7c514c67ab5137b71501 / run 45691273663 | docs/m5/evidence/wordpress_host_captures/run-45691273663/ | Seven WordPress assignments probed; includes robots, route, and public REST index/type captures where permitted |

Capture manifests:
- docs/m5/evidence/custom_host_captures/run-45691273613-fa005/manifest.json
- docs/m5/evidence/custom_host_captures/run-45691273691/manifest.json
- docs/m5/evidence/wordpress_host_captures/run-45691273663/manifest.json

These commits contain evidence only; they do not certify reader profiles, family assignments, complete pagination or Stage 1 publication.

### Further official directory discovery leads (checked 2026-11-26)
| Directory | URL | Surfaced result / role | Limitation |
|---|---|---|---|
| IGOD — West Bengal Boards / Undertakings | https://igod.gov.in/sg/WB/E011/organizations | 21 results surfaced | Junior must reproduce live count, capture every row and verify first-party destinations |
| WB Government — Government Directories | https://wb.gov.in/government-directories.aspx | Includes Corporations/Boards section | Category and entry overlap with IGOD must be reconciled; not a complete authority count |

J-SOURCE-002 is the bounded follow-up discovery task and must not modify the canonical 268-row identity file.


## J-SOURCE-002 — Boards / Undertakings (reviewed 2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| Merged junior evidence PR | https://github.com/eduapexia-hub/apexia/pull/4 | 21-entry bounded IGOD Boards / Undertakings submission; merged at `ddfc33119c7bf4c5dc5d22316a4944a926067172` |
| Junior evidence README | `docs/project-control/evidence/J-SOURCE-002/README.md` | Method, denominator, destination outcomes, route findings and limitations |
| Junior CSV | `docs/project-control/evidence/J-SOURCE-002/BOARD_UNDERTAKING_DISCOVERY.csv` | 21 direct IGOD entries; original submission snapshot; senior WBIIDC adjudication is in the separate review addendum |
| Capture manifest | `docs/project-control/evidence/J-SOURCE-002/captures/manifest.json` | 15 retained capture records, request outcomes, timestamps and hashes |
| Senior review | `docs/project-control/evidence/J-SOURCE-002/SENIOR_REVIEW.md` | Acceptance boundary, WBIIDC/WBIDC adjudication, WBTC distinction, date caveat and residuals |
| WBIIDC official profile | https://wbiidc.wb.gov.in/profile | Statutory WBIIDC identity; checked 2026-11-26, page last updated 2026-04-18 |
| Government of WB Silpa Sathi Help Desk | https://trainingss.wb.gov.in/helpdesk | Separate WBIDC and WBIIDC service entries and different officers; checked 2026-11-26 |
| WBIDC first-party memorandum | https://www.wbidc.com/assets/doing_business/Memorandum.pdf | Identifies `www.wbidc.com` as West Bengal Industrial Development Corporation Ltd.; document dated 2017-08-17 |
| WBTC official portal | https://wbtconline.in/home | Portal page identifies West Bengal Transport Corporation as a Government of West Bengal undertaking; checked 2026-11-26 |

The official sources above support the senior identity distinction only. They do not authorize canonical data changes or source-family assignments.


## J-SOURCE-003 — Statutory / Autonomous Bodies (READY 2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| IGOD Statutory / Autonomous Bodies discovery lead | https://igod.gov.in/sg/WB/E051/organizations | Surfaced 18 results in the 2026-11-26 discovery index; junior must reproduce the live count and capture the exact current set |
| Task packet | `docs/project-control/JUNIOR_TASKS.md` — J-SOURCE-003 | Bounded scope, exact starting SHA, allowlist, schema, evidence and acceptance rules |
| Junior working branch | `work/junior-m5-J-SOURCE-003` at `6278e65f4ea61181cd89db4b814994b060aa8af4` | Isolated execution base; no canonical or shared-contract changes permitted |

This batch is independent of B0 and does not close the official-source universe. It must compare with J-SOURCE-001, J-SOURCE-002 and the 268-row corpus without re-auditing or editing those accepted submissions.


## J-SOURCE-003 — Statutory / Autonomous Bodies (reviewed and merged 2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| Merged junior evidence PR | https://github.com/eduapexia-hub/apexia/pull/5 | Bounded 18-entry IGOD E051 submission; merged at `56d85cd127a41dfea307d94be6c065db01cd7056` |
| Junior evidence README | `docs/project-control/evidence/J-SOURCE-003/README.md` | Original method, denominator, destination outcomes, route findings and limitations |
| Junior CSV | `docs/project-control/evidence/J-SOURCE-003/STATUTORY_AUTONOMOUS_DISCOVERY.csv` | Immutable 18-row submission snapshot; no canonical changes |
| Capture manifest | `docs/project-control/evidence/J-SOURCE-003/captures/manifest.json` | 23 records; 5 fetch successes, 12 tool errors, 1 unlinked card; date/time limitation |
| Senior review | `docs/project-control/evidence/J-SOURCE-003/SENIOR_REVIEW.md` | Independent schema/hash checks, NKDA identity adjudication, supplemental first-party route evidence and unresolved limitations |
| IGOD E051 directory | https://igod.gov.in/sg/WB/E051/organizations | 18 direct Statutory / Autonomous Bodies entries checked 2026-11-26 |
| ADDA recruitment notice | https://addaonline.in/memo-no-addadgpestt1102199302025495-dated-13-04-2025/ | Historical direct contractual recruitment for two Junior Assistant Planners |
| IPGME&R notice route | https://ipgmer.gov.in/notice_tender | First-party advertisements, applications and interview results |
| M. R. Bangur notice route | https://mrbangurhospital.org/notice.php | First-party Recruitment category and Senior Resident advertisement |
| Jalpaiguri Police | https://jalpaiguripolice.wb.gov.in/ | Contractual employment notice dated 19.11.2026; linked PDF not retrieved by senior browser |
| Barasat Police District | https://barasatpolice.wb.gov.in/Notices | Recruitment-publication entry dated 07-01-2026; linked PDF not retrieved |
| Bidhannagar Police | https://bidhannagarcitypolice.gov.in/orders.php | Indexed employment/publication entry for five Senior Legal Consultants; direct open returned 502 |
| Murshidabad Police | https://murshidabadpolice.wb.gov.in/ | Indexed engagement notice for three Senior Legal Consultants; direct open timed out |
| KMDA | https://kmda.wb.gov.in/ | Indexed recruitment notices for SMCG/WBSPMG; publisher/employer distinction required |
| West Bengal Police recruitment | https://wbpolice.gov.in/wbp/common/WBP_RecruitmentNew.aspx | Recruitment listing; direct page open timed out |
| Kolkata Police RTI | https://kolkatapolice.gov.in/wp-content/uploads/2024/04/RTI_22042024.pdf | Official statement that recruitment information is available on the site |
| Purba Medinipur Karmabandhu notice | https://purbamedinipurpolice.ams3.digitaloceanspaces.com/2026/06/Memo-No.-3348-2.pdf | District Police contractual engagement notice; off-origin DigitalOcean hosting |
| NKDA | https://nkdamar.org/ | First-party authority name supports corpus identity adjudication |
| WBSCHE notifications | https://wbsche.wb.gov.in/notification | Inspected notification page; no recruitment role established |
| Kolkata Traffic Police | https://kolkatatrafficpolice.gov.in/ | Inspected homepage; no recruitment route established in reviewed content |

Senior follow-up sources are browser/search observations, not byte-for-byte raw captures and are not retroactively added to the junior manifest. Original fetch failures remain preserved.


## B0 — original 214-authority crosswalk recovery (2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| B0 recovery audit | `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md` | Branch-tree scan, path-history checks, current source populations, missing artifacts and B0 blocker decision |
| Current canonical authority data | `public/data/jobs/authorities.json` | 268 identities; no parser field; current source_url/host null counts |
| P4 readiness snapshot | `docs/m5/evidence/register_source/P4_PARSE_READINESS.md` | Historical 145-host population: 62 parseable, 46 no-answer, 21 list-not-found, 16 needs-browser |
| Reconstructed assignment register | `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` | 62 P4-derived assignments; unique slugs/hosts; no authority_id/corpus_id |
| Reconstruction builder and overlay | `docs/m5/evidence/register_source/build_register.py`; `M5_ASSIGNMENT_OVERLAYS.json` | Deterministic P4+268 reconstruction; overlay limited to reader/evidence fields |
| M5 baseline and carry-forward | `docs/m5/M5_BASELINE.md`; `docs/m5/M5_CARRY_FORWARD.md` CF-M5-07 | Historical 214 parser population and unresolved family/listing disagreement |
| Historical M5 progress report | Library file `M5_PROGRESS_REPORT.pdf`, report date 2026-11-23 | Separate local/unpushed `jobs/m5-readers@54ea50b` recovery chain; original .git/bundle absence reported |
| Independent audit finding | `docs/audits/M5-independent-audit/03_DETAILED_TECHNICAL_FINDINGS.md` F-002; `10_RISK_AND_BLOCKER_REGISTER.md` R-002; `11_REMEDIATION_AND_RECOMMENDED_ROADMAP.md` B0 | Critical missing 214-authority crosswalk and owner approval requirement for replacement |

B0 remains BLOCKED. No replacement crosswalk was created and no canonical data was changed.


## B1 — WBSCHE State University source discovery, Batch 01 (2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| WBSCHE official university directory | https://wbsche.wb.gov.in/universities | Statutory Council list of 31 State Universities, 11 private, 1 deemed and 6 universities under departmental purview |
| B1 batch report | `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md` | 31-record name/link cross-check; 28 missing source_url candidates; current URL exceptions; source-integrity and domain warnings; recruitment route status |
| Cooch Behar recruitment | https://www.cbpbu.ac.in/recruitment.php | First-party recruitment table; 2026 project staff and JRF posts |
| Hindi University recruitment | https://www.hindiuniv.ac.in/category/recruitment/ | First-party recruitment/announcement list; 2026 Office Executive, Registrar/OSD and Finance Officer notices |
| Bankura University recruitment | https://www.bankurauniv.ac.in/view-details-announcement-pages/11 | Official-domain recruitment archive; 2026 special-lecturer walk-in notices |
| Jadavpur University recruitment candidate | https://jadavpuruniversity.in/type-notifications/recruitment/ | Current recruitment archive; domain relationship to WBSCHE's `jaduniv.ac.in` link remains unverified |
| Darjeeling Hills University candidate | https://dhu.edu.in/notices/ | 2026 Research Assistant/Intern, Visiting Lecturer and Controller of Examinations engagement notices; WBSCHE-listed `dhuniv.in` relationship unresolved |
| Rani Rashmoni Green University current site | https://ranirashmonigreenuniversity.ac.in/ | Current university identity, Career link and employment/re-employment notices; WBSCHE `rrgu.org` link is unsafe/repurposed |
| Alipurduar University | https://alipurduaruniversity.ac.in/ | Existing canonical URL; homepage exposes Job Openings menu, detailed route not fetched |
| Dakshin Dinajpur University | https://dduniv.ac.in/ | Homepage menu exposes Notices & Circulars → Recruitment; detailed route not inspected |
| Baba Saheb Ambedkar Education University | https://bsaeu.in/ | First-party current notices; no recruitment route established in reviewed content |

All B1 observations are discovery evidence only. Do not promote candidate URLs into canonical data until B0/B2 identity and source-population reconciliation permits it.


## B1 Batch 02 / B2 Conflict 001 — departmental universities and MAKAUT/Murshidabad (2026-11-26)

| Evidence | Location / URL | Supports |
|---|---|---|
| WBSCHE university directory | https://wbsche.wb.gov.in/universities | Six universities under departmental purview, separate from 31 State Universities |
| B1 Batch 02 report | `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md` | Six absent authority candidates, first-party routes, host discrepancies and MAKAUT/Murshidabad mismatch |
| BCKV recruitment | https://www.bckv.edu.in/index.php/en/notice-board-en/recruitment | Official-domain recruitment index; direct open returned 403 |
| WBUAFS employment | https://wbuafscl.ac.in/category/employment/ | First-party employment list; 2026 project/JRF/Field Worker notices; third-party AMUL notice distinguished |
| WBNUJS careers | https://www.nujs.edu/home/careers/ | Official Careers/Internships index; direct open timed out |
| UBKV recruitment | https://www.ubkv.ac.in/recruitment/ | First-party recruitment page with 2026 research/project/guest lecturer posts |
| WBUHS current notices | https://wbuhs.ac.in/notice-and-circular/page/2/ | Current `.ac.in` site and 2026 recruitment/selection notices; WBSCHE `.org` link under construction |
| Aliah recruitment | https://aliah.ac.in/recruitment-new | First-party recruitment page with 2026 visiting faculty/project/clinical tutor notices |
| MAKAUT first-party site | https://www.makautwb.ac.in/ | Official MAKAUT identity and 2026 recruitment notices |
| Murshidabad University PDF | https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf | First-party 2024 notice identifies Murshidabad University and `msduniv.ac.in` as its website |
| B2 Conflict 001 | `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md` | High-confidence identity/host mismatch candidate affecting M5-FA-023; no canonical change |


## Senior Session 18 — recovered B0 historical baseline and B1/B5 evidence (2026-11-27)

| Evidence | Location / URL | Supports |
|---|---|---|
| Junior recovery submission | `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621` | 214-row recovered historical parser register, generator/seeds/source manifest, separate 54-row non-corpus audit, AB0/BB0 review, 25 official site candidates and 21 syllabus source rows |
| Senior B0 decision | `docs/project-control/evidence/B0-RECOVERED-HISTORICAL-BASELINE/SENIOR_REVIEW.md` | B0 historical source-recovery deliverable accepted with qualifications; exact 214/214 current corpus comparison, core file hashes, 7 label differences, 19 modern-family literal differences and residual CF-M5-07 decisions |
| B1 judiciary / WBKVIB discovery | `docs/project-control/evidence/B1-SOURCE-UNIVERSE-ADDITIONS/JUDICIARY-WBKVIB-2026-11-24.md` | 24 new court hosts plus 1 Board host; official source population and no-canonical-write boundaries |
| B5 syllabus starter review | `docs/project-control/evidence/B5-SYLLABUS-SOURCE-STARTER/2026-11-24-public-source-starter.md` | 21 official-source leads; currentness and hierarchy extraction requirements |
| Senior Session 18 report | `docs/project-control/session-reports/SESSION-2026-11-27-18-senior-B0-recovery-acceptance-and-B1-B5-review.md` | Findings, status decisions, provenance limits, non-changes and next sequence |
| Senior review branch | https://github.com/eduapexia-hub/apexia/tree/senior/m5-b0-recovered-baseline-review | Evidence-only senior review/control update, based on development SHA `dc34a04ebebd4bb651974a77edcc022ad2509623` |

**Decision boundary:** B0 is completed with qualifications for historical source recovery only. G-02/CF-M5-07, B2 and B6 remain open for detailed identity/host/route/family reconciliation. The 54 audit is not 54 verified sites; the 25 B1 leads are not 25 confirmed active recruiters; the 21 syllabus records are not a complete syllabus corpus. No canonical catalogue, app, reader, database or deployment change was made.


### Post-merge preservation verification — 2026-11-27

| Evidence | Location / URL | Supports |
|---|---|---|
| Original uploaded recovery archive | `docs/project-control/evidence/research-recovery-20261124.zip` | Exact 5,585,596-byte Git blob copied from junior source commit `9405dd946a91817b1274475d127448eba754c621`; blob SHA-256 is not claimed here (Git blob SHA is `ece4e3319d260a6042824e47d23b0df22887d893`) |
| Unpacked recovery snapshot | `docs/project-control/evidence/research-recovery-20261124/` | 120 preserved files / 9,684,508 bytes; exact Git blobs retained; contains recovered historical 214 register, generator/seeds, separate 54 audit, AB0/BB0 and B1/B5 lead files |
| Senior PR #6 | https://github.com/eduapexia-hub/apexia/pull/6 | Merged into `jobs/m5-primary-recovery` at `d566cc0e131516f15b9daa64260b0355e2167b5a`; senior historical B0 decision and B1/B5 evidence integration |
| Senior PR #7 | https://github.com/eduapexia-hub/apexia/pull/7 | Merged into `jobs/m5-primary-recovery` at `e353c70107c4ac6c09a49a9698e434b992dad515`; adds original outer ZIP alongside unpacked handoff |

The recursive development tree after PR #7 was complete (not truncated), with the outer ZIP, all 120 unpacked recovery files and senior review overlays present. The merged commits returned no combined CI status entries and no PR-triggered workflow runs; no Cloudflare/production deployment or app test is inferred.


## Senior Session 19 — independent B0 recovery verification and B1 transition (2026-11-27)

| Evidence | Location / URL | Supports |
|---|---|---|
| Live development starting HEAD | https://github.com/eduapexia-hub/apexia/commit/e57f0e9febc27aba69b74f7e1823795984926ec0 | Exact branch state inspected at the start of Session 19 |
| PR #6 — senior B0/B1/B5 review and integration | https://github.com/eduapexia-hub/apexia/pull/6 | Merged senior decision and evidence/control integration; merge `d566cc0e131516f15b9daa64260b0355e2167b5a` |
| PR #7 — original outer recovery ZIP | https://github.com/eduapexia-hub/apexia/pull/7 | Merged exact original ZIP blob `ece4e3319d260a6042824e47d23b0df22887d893`; merge `e353c70107c4ac6c09a49a9698e434b992dad515` |
| Recovered historical authority register | `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/authorities.json` | 214 unique historical authority/host rows with complete legacy parser values; exact 214/214 field comparisons against current corpus subset |
| Current authority catalogue | `public/data/jobs/authorities.json` | 268 rows partitioned 214 corpus / 40 named-no-URL / 14 research-added |
| Historical CSV export | `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/historical_214_parser_register.csv` | 214 data rows × 28 columns |
| Recovery source manifest | `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovery_source_manifest.json` | 14 core extracted-file SHA-256 values independently recomputed and matched in Session 19; original 443 MB archive checksum/CRC remain manifest-reported |
| Senior B0 review | `docs/project-control/evidence/B0-RECOVERED-HISTORICAL-BASELINE/SENIOR_REVIEW.md` | Formal B0 historical-source recovery acceptance with qualifications and the explicit residual identity/family/route limitations |
| Session 19 report | `docs/project-control/session-reports/SESSION-2026-11-27-19-senior-B0-recovery-verification-and-B1-transition.md` | Repository/merge verification, independent row/hash results, catalogue population interpretation, no-changes and B1 handover |

**Decision boundary:** B0 historical-source recovery is COMPLETED WITH QUALIFICATIONS. This does not close CF-M5-07, B2, B6 or G-02. B1/R1 remains PARTIAL / OPEN under PC-B-001 and PC-B-005. Do not treat 268 catalogue records, 25 discovery candidates, or their arithmetic sum as a verified unique-website/recruiter total.


## B1 source-universe evidence — Senior Session 21 (2026-11-27)

- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.6_MASTER_SOURCE_UNIVERSE_LEDGER.csv` — 495-row consolidated source-observation ledger; source IDs and source-evidence filenames point to the full source CSVs.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.6_KNOWN_GAPS_AND_SCOPE_DISPOSITIONS.csv` — open source-index, route, identity and scope gaps.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.6_MASTER_SOURCE_UNIVERSE_LEDGER_README.md` — counts, crosswalk, stage status and acceptance boundary.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.5_CANDIDATE_IDENTITY_CROSSWALK.csv` and `B1.5_SHARED_HOST_ALIAS_AND_ENTITY_REGISTER.csv` — exact/alias matches, shared hosts, duplicates and non-merges.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1_SHARED_RECRUITMENT_ROUTE_MAP.csv` and `B1.4_PSU_AND_SPSE_ROUTE_VERIFICATION.csv` — official shared routes and PSU/SPSE route status.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.3_IGOD_SECONDARY_DIRECTORY_TRIAGE.csv` — 105 secondary directory observations and crosswalk dispositions.
- `evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.4_PEIR_JOINT_VENTURE_SCOPE_SUPPLEMENT.csv` — four minority-share JVs held outside the State-owned PSU count.


## B1 formal closeout — Senior Session 23 (2026-11-27)

- B1 evidence package: docs/project-control/evidence/B1-SOURCE-UNIVERSE-LEDGER/README.md
- B1.1 consolidated observations: docs/project-control/evidence/B1-SOURCE-UNIVERSE-LEDGER/B1_SOURCE_UNIVERSE_LEDGER.csv
- J-SOURCE-001 raw source: docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY.csv (preserved); normalized working copy: docs/project-control/evidence/J-SOURCE-001/DEPARTMENT_DISCOVERY_NORMALIZED.csv
- B1.2 official source coverage matrix: docs/project-control/evidence/B1-SOURCE-UNIVERSE-LEDGER/B1.2_OFFICIAL_SOURCE_COVERAGE_MATRIX.md and B1_OFFICIAL_SOURCE_COVERAGE_MATRIX.csv
- B1.3 primary candidates and secondary IGOD triage: B1.3_NEW_OFFICIAL_INDEX_CANDIDATES.csv; B1.3_IGOD_SECONDARY_DIRECTORY_TRIAGE.csv and associated READMEs
- B1.4 shared recruitment route map and PSU/SPSE route matrix: B1_SHARED_RECRUITMENT_ROUTE_MAP.csv; B1.4_PSU_AND_SPSE_ROUTE_VERIFICATION.csv; B1.4_SHARED_RECRUITMENT_ROUTE_VERIFICATION.md
- B1.5 identity crosswalk and alias/shared-host/non-merge register: B1.5_CANDIDATE_IDENTITY_CROSSWALK.csv; B1.5_SHARED_HOST_ALIAS_AND_ENTITY_REGISTER.csv; B1.5_IDENTITY_DEDUP_AND_ALIAS_RECONCILIATION.md
- B1.6 master ledger and known gaps: B1.6_MASTER_SOURCE_UNIVERSE_LEDGER.csv; B1.6_KNOWN_GAPS_AND_SCOPE_DISPOSITIONS.csv; B1.6_MASTER_SOURCE_UNIVERSE_LEDGER_README.md
- Session 23 report: docs/project-control/session-reports/SESSION-2026-11-27-23-senior-B1-formal-closeout.md

**Disposition:** B1 phase COMPLETE WITH QUALIFICATIONS; PC-B-001/PC-B-005 remain open; G-01 remains not passed; B2 not started.


**B1 integration:** PR #9 merged into jobs/m5-primary-recovery at 01a1cc8ea54b5064a4029565c259e919faea8e07 (reviewed PR head 874c0e6d0d4d897c3da769c9d2e791cc2dfa858b). B1 remains COMPLETE WITH QUALIFICATIONS; PC-B-001/005 remain open; G-01 remains not passed; B2 not started.

### P4 population clarification — Session 24
Recovered P4 readiness denominator is 145 hosts (62 parseable, 46 no-answer, 21 list-not-found, 16 needs-browser). The 62-row M5 assignment register is the parseable subset. This supersedes interim Session 24 wording that the 145 population was not located.

- Public-label source adjudication register (7 historical/current label deltas, findings/confidence/reversal conditions): `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_PUBLIC_LABEL_ADJUDICATION.csv`.

- Hostless canonical 50-row first-pass B1 crosswalk: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_HOSTLESS_50_RECONCILIATION.csv` (20 exact-name candidate links, 30 no crosswalk match; no host promotion).

- Hostless university host map (28 WBSCHE directory-linked candidate hosts): `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_HOSTLESS_28_UNIVERSITY_HOST_MAP.csv`; integrated 50-row hostless crosswalk now has 28 university host candidates, 20 B1 candidate-name links and 2 unmatched identities.
- MAKAUT/Murshidabad B2 evidence addendum: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`.

- University recruitment-route register (28 hostless university identities; 13 direct routes verified, 1 partial, 13 open): `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_UNIVERSITY_RECRUITMENT_ROUTE_REGISTER.csv`.

- Shared Municipal Service Commission route map (21 DAs + Chandannagore): `B2_SHARED_MUNICIPAL_ROUTE_22.csv`; high-severity acronym collision report: `CONFLICT-002-WBMSC-ACRONYM-COLLISION.md` (Municipal `mscwb.org` / advertised `www.mscwb.org`, Medical Services Corporation `wbmsc.gov.in`, and distinct Madrasah `wbmsc.com`).

- Shared WBMSC Municipal recruitment route: `B2_SHARED_MUNICIPAL_ROUTE_22.csv` (22 rows; 21 DAs + Chandannagore; 13 of 21 in 2026 Ad #02); `CONFLICT-002-WBMSC-ACRONYM-COLLISION.md` (Municipal Commission domain vs distinct Madrasah Commission).

- Population clarification: shared route register covers all 21 official UDMA-listed DAs plus Chandannagore (22 rows); 13/21 are named in 2026 Ad #02, eight not named (two hosted; six hostless).

- Non-corpus 54-row B0 audit reconciliation: `B2_NONCORPUS_54_RECONCILIATION.csv` (40 named-no-URL + 14 research-added; 54 exact structural links; 38 candidate URL leads, not verified hosts).

- Full 145-host P4 structural reconciliation: `B2_P4_145_HOST_RECONCILIATION.csv` (145 unique; 145 exact single canonical and historic host matches; 62 parseable/assignments, 83 nonparseable but structurally linked).

- Family taxonomy comparison (P4 platform vs historical parser vs M5 reader): `B2_FAMILY_TAXONOMY_RECONCILIATION.md`.

- Canonical population structural accounting (268/268; 214 historic + 54 B0 non-corpus; source/identity adjudication still open): `B2_CANONICAL_POPULATION_RECONCILIATION.md`.

## B2 Session 25 independent rechecks and adjudications

- `evidence/B2-IDENTITY-RECONCILIATION/B2_INDEPENDENT_268_B1_CANDIDATE_CROSSWALK.csv` — 268-row canonical crosswalk with B1 candidate associations.
- `B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv` — independent 214-row historic field validation.
- `B2_INDEPENDENT_62_ASSIGNMENT_AUDIT.csv` — independent assignment/canonical slug-host-name recheck.
- `B2_INDEPENDENT_145_P4_HOST_RECHECK.csv` — independent P4 host-to-canonical recheck.
- `B2_INDEPENDENT_54_NONCORPUS_AUDIT.csv` — independent 54-row B0 non-corpus join.
- `B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv` — route normalization and corrected 36/1/7 counts.
- `B2_UNRESOLVED_186_PRIMARY_CANDIDATES.csv` — primary B1 unmatched candidates carried forward.
- `B2_24_ALIAS_HOST_REVIEW.csv` — row-level alias/shared-host/non-merge review.
- `B2_DUPLICATE_NAME_GROUPS.csv` — duplicate normalized-name group (WBBPE host records).
- `B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv` — five candidates mapping to two canonical rows, source rechecks and qualified dispositions.
- `B2_CONFLICT_REGISTER_INDEPENDENT.csv` — independent conflict register, including B2-CONFLICT-019 multi-match and B2-CONFLICT-020 route-count correction.
- Updated `CONFLICT-001-MAKAUT-MURSHIDABAD.md` — current official host/recruitment-route adjudication.
- `session-reports/SESSION-2026-11-27-25-senior-B2-independent-recheck-and-conflict-adjudication.md` — full Session 25 report.
### Session 25 additional source-recheck and validation artifacts

- `B2-IDENTITY-RECONCILIATION/B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv` — five multi-match candidates with source-specific entity/host-role findings.
- `B2-IDENTITY-RECONCILIATION/B2_INDEPENDENT_145_P4_HOST_RECHECK.csv` — independent 145-host canonical join.
- `B2-IDENTITY-RECONCILIATION/B2_INDEPENDENT_54_NONCORPUS_AUDIT.csv` — independent B0 row-audit join for all 54 non-corpus rows.
- `B2-IDENTITY-RECONCILIATION/B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv` — 36 normalized-different / 1 equivalent / 7 missing-current-route; 44/44 register-status match.
- `B2-IDENTITY-RECONCILIATION/B2_24_ALIAS_HOST_REVIEW.csv` — repaired 24-row/16-column review, source B1 confidence preserved, B2 confidence 19 HIGH / 4 MEDIUM / 1 LOW.
- `B2-IDENTITY-RECONCILIATION/B2_CONFLICT_REGISTER_INDEPENDENT.csv` — 20 unique conflict rows including multi-match and route-count correction.

## B2 Session 26 — source recheck of two hostless route records

- `evidence/B2-IDENTITY-RECONCILIATION/B2_HOSTLESS_TWO_ROUTE_SOURCE_RECHECK.csv` — source recheck for High Court/district judiciary recruitment route and WBPHIDCL recruitment; candidate hosts/routes identified with direct-fetch limitations; no canonical promotion.


## B2 Session 27 — independent integrity audit and recovered historical material

- `evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION27_INDEPENDENT_CSV_INTEGRITY_AUDIT.md` — ten CSV row-count/key-uniqueness and field reconciliation results; route and hostless partition corrections.
- Recovered historic B0 package is available in current branch at `evidence/research-recovery-20261124/01_B0_historical_recovery/`. Availability finding supersedes older branch-level unavailability statements; exact original 13 + 2 dispute IDs/definitions remain unrecovered from inspected files.

## B2 Session 27 — WBBPE extra-host risk recheck
- `evidence/B2-IDENTITY-RECONCILIATION/B2_WBBPE_LOOKALIKE_HOST_RECHECK_SESSION27.md` records a first-party migration notice for the retired WBBPE hosts and two additional lookalike/content hosts observed during research. Neither extra host has current first-party linkage/ownership or recruitment-route authority; they remain unverified candidates, not official hosts. Alias row B1-ALIAS-001 was updated; no canonical promotion.

## B2 Session 27 — HMC current host/recruitment route
- `evidence/B2-IDENTITY-RECONCILIATION/B2_HMC_CURRENT_HOST_ROUTE_RECHECK_SESSION27.md` — Howrah District official pages link to `myhmc.in`; HMC-issued 2025 recruitment corrigendum on `myhmc.in` verifies current recruitment/notice host. `hmcgov.in` migration/redirect remains unverified.

## B2 Session 27 — university recruitment route rechecks
- `evidence/B2-IDENTITY-RECONCILIATION/B2_UNIVERSITY_ROUTE_RECHECK_SESSION27.md` records Jadavpur, Sanskrit College, DHU, SRMUJ and Dakshin Dinajpur route rechecks. University route register tally updated to 16 direct verified (one host-qualified), 2 partial, 9 open, 1 integrity concern. SRMUJ `.org` directory host vs `.ac.in` first-party recruitment host remains alias-unresolved; no canonical promotion.

## B2 Session 28 — final closeout package
- B2_SENIOR_ACCEPTANCE_REPORT_SESSION28.md — senior closeout disposition; formal B2 acceptance withheld, unresolved gates and stop boundary.
- B2_RESIDUAL_UNCERTAINTY_AND_PROPOSED_EXCEPTION_REGISTER.csv — 24 residual identity/host/route/taxonomy/candidate/alias/runtime/gate items; no owner-approved exception.
- B2_FINAL_REPRODUCIBLE_VALIDATION_RESULTS.md — independent audit results for 20 CSVs / 1,756 rows; zero failures; limitations.
- validate_b2_final_integrity.py — standard-library reproduction script (not locally executed in Session 28).
- SESSION-2026-11-27-28-senior-B2-final-audit-and-acceptance-disposition.md — Session 28 report and stop boundary.


## B2 Session 29 — current official-source rechecks (2026-11-28)

- `B2_SESSION29_SOURCE_RECHECK.md` — dated first-party rechecks for MAKAUT/Murshidabad, WBTDCL, WBCSC, WBMSC and WBSEC.
- Updated `B2_24_ALIAS_HOST_REVIEW.csv` rows B1-ALIAS-005/008/009/012; residual register R-014/R-015/R-018/R-019; Conflict 001/002 reports.
- Evidence commit: `57b3bb96fd6f2442a45dc0694b0fa3baebf9ef36` on B2 branch. No canonical/assignment/reader/app/database/security/deployment/production change.


## B2 Session 29 — post-edit integrity audit

- `B2_SESSION29_POST_EDIT_CSV_VALIDATION.md` — fresh quote-aware audit of all 20 B2 CSV registers after Session 29 edits; 1,756 rows, expected counts/widths/keys/cross-register comparisons passed with zero failures at SHA `a816ec055fc4503321784de80240a43f15cc49cb`. Python reproduction script and app/reader/CI/DB/deployment tests not claimed.


## B2 Session 29 — final post-edit integrity audit

- `B2_SESSION29_POST_EDIT_CSV_VALIDATION.md` — full 20-register quote-aware audit after WBMSC public-label refinement; exact SHA `e9c72a784c3cae8829d0afd47705a3e57cfa3d6e`; 1,756 rows; zero failures; includes hostless overlap and canonical/P4 population checks.


## B2 Session 30 — historical 13+2 recovery and row-level adjudication

- `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION30_HISTORICAL_13_2_RECOVERY_AND_ROW_LEVEL_ADJUDICATION.md` — source paths inspected and recovery result; original 13+2 identifiers remain unrecovered; B0 binary workbook/ZIP leads remain unparsed.
- `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROW_LEVEL_FAMILY_ADJUDICATION_SESSION30.csv` — 19 family discrepancy rows with separate family/reader dispositions.
- `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv` — 44 route-delta rows with route/recruitment/identity dispositions and next actions.
- `docs/project-control/session-reports/SESSION-2026-11-28-30-senior-B2-historical-dispute-and-row-level-adjudication.md` — session record.


## B2 Session 31 — historical recovery, route capture and validation (2026-11-28)

- B2_SESSION31_B0_BINARY_RECOVERY_SCAN.md — four workbooks and three ZIP archives parsed; WAVE_STATE aggregate 13+2 summary recovered, but original row-level source files/IDs remain missing.
- B2_ROW_LEVEL_ROUTE_CAPTURE_ADJUDICATION_SESSION31.csv — 28 P4 candidates; 9 robots-permitted route captures with hashes and row-level content dispositions; 19 routes skipped under fail-closed robots policy.
- route-captures/run-46057763348/manifest.json and saved response/robots bodies — exact request results, response hashes and capture limitations.
- B2_SESSION31_VALIDATION_RESULTS.md — two B2 CSV validators PASS (20 files / 1,756 rows), 215 M5 offline unit tests PASS, and route-capture integrity PASS.
- SESSION-2026-11-28-31-senior-B2-historical-recovery-and-route-capture.md — full senior session report. Final successful validation Actions run: https://github.com/eduapexia-hub/apexia/actions/runs/46060170354 (includes 24-row residual, WORK_REGISTER, four latest-capture WordPress HTML profiles, 15-row family/reader addendum and 14-row non-corpus identity addendum checks).

- B2_ROW_LEVEL_FAMILY_READER_ADJUDICATION_SESSION31.csv and B2_SESSION31_WORDPRESS_READER_CONTRACT_REVIEW.md — four verified HTML reader profiles; eleven P4-only family rows remain unresolved (M5-FA-055 route captured but family unresolved).

- B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION31.csv and B2_SESSION31_NONCORPUS_IDENTITY_REVIEW.md — 14 source-backed non-corpus identity/host dispositions; 40/54 remain open.


## B2 Session 33 — historical recovery and identity adjudication (2026-11-28)

- `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION33.csv` — six source-first rows for Harichand Guruchand University, Hindi University, Mahatma Gandhi University, Murshidabad University, Netaji Subhas Open University and Rabindra Bharati University. Cumulative 26/54 reviewed; 28 remain.
- `CONFLICT-001-MAKAUT-MURSHIDABAD.md` — fresh 19-Nov-2026 Murshidabad Registrar notice and dual-directory host evidence; identity/route mismatch strengthened; canonical/assignment correction remains owner-approval gated.
- `B2_CONFLICT_REGISTER_INDEPENDENT.csv` — source pointers extended for Conflict 001.
- `B2_RESIDUAL_UNCERTAINTY_AND_PROPOSED_EXCEPTION_REGISTER.csv` and `WORK_REGISTER.csv` — R-003 and B2 progress updated to 26/54, 28 open.
- `scripts/b2_historical_deep_scan.py` and isolated workflow files — read-only recursive archive scan harness. Verified run 46063052170: 3 archive layers, 33 path leads, 403 matching lines, 0 errors. No original family_reconciliation/adjudication_register/db_watch_config/host_profiles artifact recovered. AB0 handoff references wbssc-group-d.revisionNote, but the note file is absent; do not map it to the 13+2 population.
- Full report: `docs/project-control/session-reports/SESSION-2026-11-28-33-senior-B2-historical-recovery-and-identity-adjudication.md`.
- No canonical/assignment/host/alias/reader changes; B2 remains IN_PROGRESS / NOT ACCEPTED; B3 not started.


## B2 Session 34 — UDMA/municipal identity adjudication (2026-11-28)

- `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION34.csv` — six rows: ADDA, Bakreswar DA, Birsingha DA, Burdwan DA, Chandannagore MC and Changra Bandha DA. Cumulative 32/54 reviewed; 22 remain.
- `SESSION-2026-11-28-34-senior-B2-historical-scan-and-UDMA-identity-adjudication.md` — UDMA shared MSC route, ADDA content-integrity warning and expired recruitment, BDA dynamic recruitment page, Chandannagore expired school-teacher notice.
- `B2_SESSION33_HISTORICAL_DEEP_SCAN.md` — successful recursive archive scan inventory, 33 path leads, 403 matches, 0 errors; original 13+2 source artifacts still absent.
- No canonical or assignment changes; B2 remains IN_PROGRESS / NOT ACCEPTED.


## B2 Session 35 — identity-key reconciliation and six university reviews (2026-11-28)

- `B2_SESSION35_NONCORPUS_IDENTITY_KEY_RECONCILIATION.csv` — maps Session 32 key `kalyani-university` to canonical crosswalk key `university-of-kalyani`; prior evidence and canonical ID preserved.
- `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION35.csv` — six source-first rows for University of Gour Banga, Vidyasagar University, Raiganj University, West Bengal State University, Rani Rashmoni Green University and Sidho-Kanho-Birsha University; host/route uncertainty retained.
- `B2_SESSION35_VALIDATION_RESULTS.md` — quote-aware structural receipt: 54/54 crosswalk and independent audit keys match; 32 prior unique canonical-key reviews; six new unique rows; 38/54 reviewed; 16 remaining; zero canonical/assignment changes.
- `SESSION-2026-11-28-35-senior-B2-identity-key-reconciliation-and-six-university-adjudications.md` — full session report and disposition.
- Historical scan repair commit `e74cf4fdc928d1c1f7f75da01e247d152c864c8b`; Actions run 46065625731 SUCCESS with 3 archives, 33 candidate paths, 403 matches, 5 contexts, 0 errors. Original 13+2 row-level records remain unrecovered.


- Session 35 extended validation receipt: `B2_SESSION35_VALIDATION_RESULTS.md`; GitHub Actions run 46066194768 SUCCESS on candidate SHA `4f93275ff153d2c2b1e0565698f4d3b0ca7fccdf` (20 CSV files/1,756 rows, 215 offline tests, route capture, four WordPress profiles, family addendum and Session 31–35 identity continuity all PASS). Evidence commit `d80c2a2ea69dc285e04d31cb49f67c14f66be996`.


## B2-D — source-review and evidence-integrity audit (Senior Session 57)

- docs/project-control/evidence/B2-D-SOURCE-REVIEW/B2D_METHOD_AND_GAPS.md — scope, methodology, non-substitution rules, historical 214 register recovery, 13+2 blocker and acceptance criteria.
- docs/project-control/evidence/B2-D-SOURCE-REVIEW/B2D_SOURCE_REVIEW_AND_WORKBOOK_RECOVERY_AUDIT.md — generated audit report: 54/54 source-review reconciliation; 183 recorded URLs / 72 hosts; historical 214 JSON/CSV/hash/current-cohort verification; four-workbook scan and missing original dispute artifacts.
- docs/project-control/evidence/B2-D-SOURCE-REVIEW/b2d_source_review_integrity.py and test_b2d_source_review_integrity.py — read-only validator and eight focused tests.
- .github/workflows/b2d-source-review-integrity.yml — exact PR #10 B2-D validation workflow; run 46153820568 PASS on candidate SHA 9b0c26bd1c3da0836cdaf93c8bad01b3fcc72c1f.
- docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/authorities.json and historical_214_parser_register.csv — recovered historical 214 parser source and derived register; JSON SHA-256 14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27.
- docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_NONCORPUS_54_SOURCE_REVIEW_COVERAGE_SESSION48.csv and Sessions31–37 row-level CSVs — 54 prior source-review records; B2-D validates their recorded provenance/structure, not 183 new live fetches.
- Original 13 family + 2 listing dispute records remain unrecovered; family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json are absent from the preserved B0 recovery package. See B2D_METHOD_AND_GAPS.md before any replacement method.
- Full session report: docs/project-control/session-reports/SESSION-2026-11-28-57-senior-B2-D-source-review-and-evidence-integrity.md.


## B2-D owner-approved replacement disposition — Senior Session 58

- docs/project-control/evidence/B2-D-SOURCE-REVIEW/B2D_REPLACEMENT_DISPOSITION_METHOD.md — bounded recovery/disposition rules, authority, non-substitution and acceptance boundary.
- docs/project-control/evidence/B2-D-SOURCE-REVIEW/B2D_REPLACEMENT_RECOVERY_DISPOSITIONS.csv — 15 synthetic recovery IDs (13 family + 2 listing); original substantive fields explicitly NOT_RECOVERED / UNKNOWN.
- docs/project-control/evidence/B2-D-SOURCE-REVIEW/b2d_replacement_disposition_integrity.py and test_b2d_replacement_disposition_integrity.py — deterministic validator and five focused tests.
- .github/workflows/b2d-source-review-integrity.yml — extended exact-PR workflow.
- Final exact-head GitHub Actions run 46155905479 SUCCESS on 54d9735572aa2c4e696a13e7274f7d1d48888c07; original audit 8/8 tests PASS; replacement validator 15/15; replacement tests 5/5. Earlier implementation run 46155561898 also PASS.
- docs/project-control/session-reports/SESSION-2026-11-28-58-senior-B2-D-owner-approved-replacement-disposition.md — complete session report and handover.
- Limitation: original 13+2 substantive disputes remain unknown; R-001/R-002 carry forward. B2-D complete with qualifications only; B2-E NOT STARTED.


## B2-E security and technical validation — Senior Session 59

- docs/project-control/evidence/B2-E-SECURITY-TECHNICAL/B2E_SECURITY_AND_TECHNICAL_VALIDATION_REPORT.md — complete scope, security corrections, exact-SHA validation, failed-run chronology, qualifications and relay handover.
- docs/project-control/evidence/B2-E-SECURITY-TECHNICAL/B2E_DEPENDENCY_AND_SECURITY_FINDINGS.csv — fixed reader-boundary findings and open Wrangler development dependency finding SEC-B2E-001.
- docs/project-control/evidence/B2-E-SECURITY-TECHNICAL/validate_b2e_security_technical.py and app/jobs/_tests/m5/test_b2e_security_technical.py — deterministic scope/security validator and 11 focused tests.
- .github/workflows/b2e-security-technical-validation.yml — read-only exact-PR-SHA workflow, full M5 regression, B2-C/D revalidation and npm audit.
- Exact candidate 9a027855c7c98dc3de0a01ee4f0aef61dbe9e440; Actions run 46157736831 SUCCESS: 291 M5 tests, B2-C 10 tests, B2-D 8 tests, replacement 5 tests; production-only npm audit 0 high+ findings.
- Full npm audit: 8 dev-tool dependency findings (1 moderate / 7 high). Wrangler major upgrade deferred; SEC-B2E-001 remains open for owner/B2-G review.

- Post-evidence/control exact-head rerun: Actions run 46158309467 SUCCESS on 5765526d0b54713aa146dc9eafa0d442e2fb95b1. It revalidated the report/inventory/control synchronization together with the complete 291-test M5 suite and B2-C/D checks. The subsequent c3b3a8b0702a9d4471beabafbe21fb535b903ae9 commit contains relay documentation only.


## B2-F runtime/deployment preflight — Senior Session 60

- `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_RUNTIME_DEPLOYMENT_PREFLIGHT.md` — architecture, Supabase/persistence limits, B2-F checklist and blockers.
- `.github/workflows/b2f-static-export-validation.yml` — exact-PR-head static build, route/bank, bundle and local HTTP validation; contents: read only.
- `scripts/b2f-static-export-smoke.py` — loopback-only HTTP checks for 13 generated static paths.
- [Actions run 46159989223](https://github.com/eduapexia-hub/apexia/actions/runs/46159989223) PASS on `7afc79acacf6bba929d3e8854e4cbe630870b3c5`; artifact [15269401773](https://github.com/eduapexia-hub/apexia/actions/runs/46159989223/artifacts/15269401773).
- Local static export is not Cloudflare edge/browser, Supabase, persistence or production acceptance. Those remain blocked.
