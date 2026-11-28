## Session 69 update — 2026-11-28

B2-F remains **IN_PROGRESS / BLOCKED / NOT ACCEPTED**. All remediation below is validation-project-only; production remains unchanged.

| Gate / blocker | Session 69 result | Disposition |
|---|---|---|
| Production schema-only reconstruction | Catalog-derived snapshot and exact structural fingerprints completed | PASS for current-state snapshot |
| Repository migration/schema provenance | Snapshot committed; production migration inventory still empty; historical chain not established | OPEN |
| Isolated schema deployment | Baseline deployed to existing Free validation project; pre-remediation structure and baseline ACL fingerprints matched | PASS |
| Object-level security remediation | Candidate ACL/RLS/view/function hardening applied and tested in validation | STAGING PASS; production OPEN |
| anon/student/owner/service_role runtime | SQL role + JWT-claim simulations passed; not real PostgREST/browser requests | PARTIAL |
| Stage1/Stage2 persistence | Existing stage outputs remain in-memory; no approved persistence contract | BLOCKED — owner contract required |
| Backup/restore/rollback | Schema-only snapshot and transactional DDL rollback tested; no full logical data backup or restore drill | BLOCKED |
| supabase_admin default ACLs | Connector role is not a member; ALTER DEFAULT PRIVILEGES denied | BLOCKED — owner-level capability required |
| Auth leaked-password protection | Prior audit reported disabled; no Auth configuration tool/action used | OPEN |
| Production remediation approval | No exact production SQL approval package plus backup/recovery proof | BLOCKED — no production writes |

Additional verified staging details: 15 public jobs views are SECURITY INVOKER; 7 curated v2 projections replace client use of the old uncurated views; anonymous DML on public tables is zero; the only remaining authenticated SECURITY DEFINER helper warning is `is_owner_admin()`; 13 no-policy RLS tables remain fail-closed with no client grants; health advisor has zero lints. Full details are in the Session 69 validation report.

Do not mark any production security issue resolved based on staging-only tests. Do not begin B2-G/H.

---

## Session 66 — B2-F security/runtime blockers (2026-11-28)

- **B2F-SEC-01 — Confirmed public jobs data surface (HIGH):** anon/auth can read all columns of policy-visible `jobs.job_notices` (7 rows) and `jobs.job_sources` (215 rows); eight owner-executed jobs views are also public SELECT surfaces. Required: curated projection/column-grant plan, complete consumer review, role tests and owner approval. No changes applied.
- **B2F-SEC-02 — Broad future public-schema ACLs (HIGH):** default privileges for both postgres and supabase_admin grant table/sequence/function access to anon/authenticated/service_role. Required: exact owner-context-specific default-ACL remediation and future-object regression test; preserve service_role workflows.
- **B2F-SEC-03 — Callable privileged RPCs (HIGH):** seven SECURITY DEFINER functions are callable by anon/authenticated; anon can call mail_sent_today() and push_sub_count(). Required: distinguish policy helpers, public search, trigger-only functions and owner/service counters; add internal authorization where needed and test all callers.
- **B2F-SEC-04 — Student test link access (HIGH):** student live-test client queries test_questions, but current deployed RLS policy is owner-only. Required: prove expected published-test read behavior with anon/authenticated JWT tests before adding a narrow policy.
- **B2F-OPS-01 — Deployed schema provenance (CRITICAL):** live migration ledger is empty; repository has two tracked migrations and multiple step SQL files, but no tracked jobs/job_notices DDL. Required: recover authoritative schema origin and reconcile actual deployed definitions; never fabricate migration history.
- **B2F-OPS-02 — Free backup/restore/isolated validation (CRITICAL):** Supabase Free has no automatic daily backups or development branches; no pg_dump/psql/Postgres/Docker is available in the current execution environment. Required: establish a zero-cost manual logical backup and disposable restore/test route; otherwise remain blocked.
- **B2F-OPS-03 — Runtime evidence (HIGH):** no exact-current-head B2-F build/preview run, browser-level anon/student/owner/service_role flow or persistence read-back. Required: exact SHA build + browser and real JWT role tests.
- **B2F-OPS-04 — Stage 1/2 persistence (CRITICAL):** M5 Stage 1/2 remain in-memory; live job_notices has no approved provenance/contract. Required: owner-approved contract and non-production idempotent write/read-back proof.

No production changes or paid services used. These blockers prevent B2-F seal and B2-G start.

### Session 65 application caller findings

- Checked-in app and Edge Function callers have been mapped; runtime behavior is still unverified. `mail_sent_today()` is called by owner Admin Studio and mail-lifeline Edge Function; `push_sub_count()` by owner Admin Students. Keep service_role paths and add internal owner/service-role checks before narrowing EXECUTE.
- Student `lib/livepool.ts` queries `public.test_questions`, but the live table has only owner RLS policy. Likely student live-test join failure; candidate SELECT only for published parent tests is documented, not applied.
- `site_settings` browser reads only `apex-v1`; narrow public SELECT to that key after confirming no other keys. No jobs view/RPC caller found in checked-in app source; external consumers remain unknown.

### Session 65 follow-up — RLS and column grants

- Confirmed 0/46 tables have FORCE RLS and 0/466 user columns have explicit column ACLs. Client column access is inherited from table-level grants; owner-executed views/functions remain a separate bypass concern.
- No global FORCE RLS change is recommended. Per-object view/column design and owner/service-role dependency tests remain prerequisites.

## B2-F — Session 65 object-level ACL follow-up (2026-11-28)

- Existing SEC-B2F-001/002/003 remain OPEN. Session65 completed the object-level review matrix, but not remediation.
- Additional exposure detail: `jobs.job_notices` and `jobs.job_sources` have direct anon/authenticated SELECT; the former filters published rows but exposes all columns, while the latter policy is `USING (true)` and exposes diagnostics, parser/watch URLs and provenance fields. Eight owner-executed jobs views also have client SELECT.
- Both postgres and supabase_admin have broad public default ACLs for new tables, sequences and functions. Candidate narrow defaults are documented, preserving service_role.
- Candidate matrix and commented-only SQL are in `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/`. No live change.
- **Status:** B2-F IN_PROGRESS / BLOCKED / NOT ACCEPTED. Free disposable DB validation, backup/restore/rollback, caller inventory, migration provenance, browser/auth and persistence remain open. Zero-budget rule blocks paid branch/test infrastructure; do not use production as destructive test target.

## B2-F / SEC-B2F-003 — broad public-schema default privileges (2026-11-28, Session 64)

- **Severity:** HIGH / BLOCKING before further public-schema object creation.
- **Observed:** `pg_default_acl` shows postgres and supabase_admin default grants in `public`: new tables receive all table privileges for anon/authenticated/service_role; new sequences receive SELECT/USAGE/UPDATE; new functions receive EXECUTE. Existing anon/authenticated grants include all seven table privileges on 25 of 27 public tables and SELECT on 26 of 27. Jobs schema defaults are narrower (service_role only).
- **Risk:** RLS still filters rows and no exploit is established, but broad object privileges enlarge the impact of policy mistakes and expose future public objects by default.
- **Candidate remediation:** narrow default privileges for both object-creating roles; explicitly re-grant only required per-table, per-sequence and per-function permissions. Must preserve public published-content reads, own-user data operations, owner/admin policy helper execution, and service-role server writes.
- **Status:** READ-ONLY FINDING / OPEN. No ACL/default privilege changes. Zero-cost constraint observed; no paid branch or external DB.

---

## B2-F / SEC-B2F-002 — schema/security dependency reconstruction (2026-11-28, Session 64)

- **Severity:** HIGH / BLOCKING pending object-level security disposition.
- **Evidence:** Read-only Supabase catalog reconstruction captured 46 base tables, 87 indexes, 45 policies, eight owner-executed jobs views, seven SECURITY DEFINER functions, two mutable-path functions, and four relevant triggers. All base tables report RLS enabled; 20 have no policies. Only three jobs base tables have explicit client SELECT policies; eight views are the remaining client-facing jobs read surface.
- **Dependency risk:** `public.is_owner_admin()` is referenced by owner/admin policies across many public tables; `public.apexia_current_profile_role()` is referenced by the authenticated profile update policy. Trigger-only routines have auth.users/profiles/jobs triggers and should not be confused with RPCs. Blind revokes/view conversions can break existing behavior.
- **Provenance:** Live public has 27 tables versus 18 in tracked `supabase/schema.sql`; nine live tables are absent and live profiles/syllabus_map are expanded. The 19-table jobs schema is absent from inspected repo SQL. Migration inventory empty.
- **Status:** Reconstruction PASS as read-only evidence; security remediation and provenance remain OPEN. No production changes. Zero-cost constraint observed.
- **Next action:** Continue in-project read-only ACL/default-privilege and view/function caller review; prepare candidate SQL only. No paid branch, external DB, or destructive production test.

---

## B2-F / COST-B2F-001 — zero-budget constraint on test isolation and remediation (2026-11-28, Session 63)

- **Severity:** HIGH / BLOCKING where a proposed verification path is billable.
- **Owner decision:** Total project monetary budget is zero. No paid Supabase development branch, upgrade, paid test environment, or other charge is authorised. The quoted branch cost was explicitly declined; no branch was created.
- **Execution rule:** Use existing/free resources only. Do not incur a charge, exceed an existing free allowance knowingly, weaken acceptance criteria, or claim unrun tests. If a required isolation/backup/restore/runtime test cannot be performed at zero cost, leave that gate BLOCKED and document the least-cost-free alternative.
- **Current status:** No new spend; Supabase branch inventory empty; production untouched. B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED.

---

## B2-F / SEC-B2F-001 — deployed Supabase public surface and migration provenance (2026-11-28, Session 62)

- **Severity:** HIGH / BLOCKING.
- **Observed:** eight SECURITY DEFINER `jobs.*_public` views are SELECT-granted to anon/authenticated; several include operational source/watch metadata. Seven SECURITY DEFINER functions are executable by anon/authenticated. Live ACLs do not fully match the tracked migration revoke intent. Empty migration inventory coexists with a populated 19-table jobs schema and `jobs.job_notices` (7 rows) for which no tracked DDL was found in inspected SQL.
- **Why not auto-fix:** SECURITY INVOKER conversion without client grants can break legitimate reads; blanket function revocation can break RLS helper policies; trigger functions and exposed RPCs have different semantics. Live migration provenance must be established before attempting a baseline or migration repair.
- **Smallest safe next action:** owner approves an object-specific security plan (views/projections, RPC functions, PUBLIC/anon/authenticated role matrix), and supplies/authorises recovery of original jobs schema DDL/migration source. Then test on disposable/non-production DB before any production migration.
- **Owner:** Project owner + senior.
- **Status:** OPEN / BLOCKED; read-only audit complete, remediation not authorised/performed.


---

# Blockers and Open Risks

Statuses are not closure claims. A blocker remains open until the stated evidence is reviewed and its status is updated by the senior.

| ID | Severity | Area | Current blocker | Impact | Smallest safe next action | Owner | Status |
|---|---|---|---|---|---|---|---|
| PC-B-001 / F-021 | CRITICAL | Official source universe | No exhaustive independent official-source inventory | Cannot claim all West Bengal government recruitment websites are covered | Reconcile official directories in bounded batches; retain exclusions and unknowns | Senior (owner-directed senior-only execution) | OPEN |
| CF-M5-07 / R-002 | CRITICAL | Authority/source crosswalk | Historical 214-row parser baseline recovered and B0 source-recovery deliverable accepted with qualifications; exact 214/214 match to current origin=corpus hosts/slugs/names/entry URLs/status. Residual 13 family + 2 listing decisions; 19 literal historical-parser/M5-family differences (separate denominator); 7 public-label differences; M5-FA-023 identity conflict. | Modern reader routing and global identity/route crosswalk cannot be declared complete; legacy parser enum is not an operational reader proof. | Build and adjudicate row-level historic parser ↔ observed family ↔ reader profile crosswalk; resolve each conflict with dated primary evidence and reversible decision; preserve old/current values. | Senior | OPEN — B0 historical recovery accepted; CF-M5-07 detailed reconciliation remains OPEN |
| R-003 | HIGH | M5 assignment data | 62-row register reconstructed from P4 | Cannot treat as canonical source map | Keep reconstructed flag; reconcile rows one-by-one after crosswalk recovery | Senior | OPEN |
| PC-B-002 | HIGH | Authority catalogue | 50 of 268 identity rows have null host; 42 have null source_url | 50 missing hosts and 42 URLs need classification (some may be named-only, shared-host or vendor/application records) | Determine the exact disposition of each row with official evidence; do not blindly fill | Senior (owner-directed senior-only execution) | OPEN |
| PC-B-003 / F-023 | HIGH | Exam provenance | All 35 current exam records have null source_url | No record-level official exam provenance | Verify exact current/official scheme, recruitment notification or exam page for each route | Senior (owner-directed senior-only execution) | OPEN |
| PC-B-004 | CRITICAL | Syllabus | Recorded topic coverage missing for 35/35 exam rows | Preparation data cannot claim full official syllabus | Extract official syllabus by route, cycle, stage and paper; retain gaps | Senior (owner-directed senior-only execution) | OPEN |
| R-005 | HIGH | Alipurduar | P4 sample five items vs captured fixture with no matching item table | Reader result unresolved | Obtain item-bearing permitted capture or explicit dated EMPTY-only evidence | Senior | OPEN |
| R-006 / CF-M5-19 | HIGH | Bankura | Page 1 says 42 pages but captured page 2 is empty and has no next link | Archive completeness unresolved | Reconcile live source evidence; otherwise keep limitation explicit | Senior | OPEN |
| R-007 | HIGH | WordPress | Four evidence-backed profiles; three non-reader/open dispositions | Seven P4 rows are not seven readers | Retain each profile/non-reader state; revalidate only with evidence | Senior | PARTIAL |
| R-008 / CF-M5-20/21/22 | HIGH | Custom sources | Five of 28 reconstructed assignments have dispositions; no custom reader verified end-to-end; WBCSC partial; 23 undispositioned | Custom-family coverage overstated if counts are treated as reader coverage | Bounded source captures; senior owns ASP.NET postback and parser decisions | Senior | OPEN |
| R-010 | HIGH | NIC | Two assignments, no NIC-specific reader evidence | Unknown reader coverage | Capture both official endpoints and disposition each | Senior (owner-directed senior-only execution) | OPEN |
| R-011 | HIGH | Classifier | No representative independent labelled sample | False positives/negatives unknown | Build frozen multi-family real-notice/negative sample and review labels | Senior (owner-directed senior-only execution) | OPEN |
| R-012/R-013 | CRITICAL | Persistence | In-memory Stage 1/2 only; deployed Supabase catalog/migrations unqueried | No operational M5 persistence proof | Read-only authorised inspection; owner approves contract before schema/write | Senior + Owner | BLOCKED |
| R-015/R-017 | CRITICAL | Operations | No complete live lifecycle evidence; offline tests do not prove source universe or persistence | Cannot claim unattended operational engine | Keep M5/M6 boundary; define only approved M5 scope | Senior + Owner | OPEN |
| R-016 | HIGH | Test evidence | Latest 211-test run on 5a63b1ec, not 362ca593 | Final candidate needs exact-SHA proof | Run full required suite on final candidate SHA | Senior | OPEN |
| PC-B-005 | HIGH | Scope | State-only vs central-government employers/portals serving West Bengal is not explicitly finalised in this record | Source universe denominator could shift | Maintain separate central-government discovery lane; seek owner scope decision before including it in the West Bengal state count | Owner + Senior | OPEN |
| PC-B-006 | HIGH | Project continuity | Project-control centre was absent before PR #2 | New sessions lacked one canonical control set | PR #2 merged; keep current-state and archive records updated | Senior | CLOSED — bootstrap merged; ongoing maintenance continues |
| PC-B-007 | HIGH | J-SOURCE-001 evidence quality | Historical review blocker: Food Processing corpus wording, incomplete exact crosswalk, insufficient alias evidence and stale PR metadata | J-SOURCE-001 register could not be accepted until corrected | Junior corrected the three permitted paths; senior applied two bounded evidence-wording corrections, independently reviewed and accepted; PR #3 merged at `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae` | Senior | CLOSED — J-SOURCE-001 accepted with qualifications 2026-11-26; residual discovery gaps remain under PC-B-001/B2 |
| PC-B-008 | MEDIUM | Cloudflare Pages preview/build integration | Original ENOENT root cause was traced to commit 7ba45ffb truncating the app tree; full tree restored at 858688166dc12d9c9418cc809422f5a920951f14. Cloudflare Pages check run 139765201979 on exact development HEAD 9aadc4be55508d1cceb81b0e65bf730b6f68601d reports completed SUCCESS (“Deployed successfully”) with commit preview https://6cfc81fa.apexiawb.pages.dev and branch preview https://jobs-m5-primary-recovery.apexiawb.pages.dev. | Prevent recurrence of missing-root-package failure; do not confuse preview with production | Preserve restored source tree; verify previews on subsequent updates and separately run app smoke/regression checks. | Senior | CLOSED for exact-head branch-preview build verification on 9aadc4be55508d1cceb81b0e65bf730b6f68601d; production remains unverified |

## Additional verification — 2026-11-26

- B0 / CF-M5-07 remains BLOCKED. Searches covered the audited branch, current development tree, main/M4 baseline, intact pre-truncation tree and selected retained work branches. The historical workspace archive cited in M5 progress notes is unavailable in this runtime; no original JSON or Git bundle was found in accessible Library results. Owner action: provide the non-secret original crosswalk file or sanitised Git bundle, or separately approve a replacement method.
- PC-B-008 is closed for latest-head Cloudflare branch-preview verification on 8943cfb4 only. It does not establish production deployment or M5 regression acceptance.
- New capture commits 31b756d, 2f77228 and c9ae801 add route-level evidence only. WBMSC page evidence improved; WBCSC still needs ASP.NET postback pagination proof; Siliguri remains robots-redirect blocked; Anagraha robots fetch timed out; SHG capture is historical; BMC P4 route remains civic-notice content with a separate unverified Notice path.


## Additional verification — 2026-11-26 (Senior Session 09)

- B0 remains BLOCKED. Complete recursive trees for five refs were inspected: development HEAD 9aadc4be55508d1cceb81b0e65bf730b6f68601d (2,772 blobs), main/M4 `39f0929b5b389dfee6036e9c20e69b67d5449327` (2,514), intact pre-truncation `0239c14c597f840345b99c860277a2b4395ecb97` (2,720), audit `55924701ece555411c59841dba9770cd59bc0558` (2,721), and M0 skeleton `fd4f229e049e81f4c5da1c3d3aba4bed4cd3c9f4` (2,519). No original 214-authority crosswalk / `data/authorities.json` was found.
- The only related development-tree materials remain `public/data/jobs/authorities.json` / CSV, `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`, `P4_PARSE_READINESS.md` and `M5_ASSIGNMENT_OVERLAYS.json`. The M5 assignment CSV is a labelled P4 reconstruction, not the original 214-row source.
- The old workspace archive path cited by M5 progress records was not accessible in this runtime; mounted /mnt/data contained no archive/bundle. Library search/continuation surfaced prompts, directives, progress records and the reconciliation script, but not the archive, original JSON or Git bundle.
- B0 owner action: provide the original crosswalk or a sanitised original Git bundle/object archive, or explicitly approve a separate replacement-crosswalk plan. No inferred replacement is permitted.
- Cloudflare check run 139765201979 is completed SUCCESS for exact HEAD 9aadc4be55508d1cceb81b0e65bf730b6f68601d; it is preview/build evidence, not production or M5 acceptance.


## Additional verification — 2026-11-26 (Senior Session 10)

- J-SOURCE-002 / PR #4 is merged and accepted with qualifications for one bounded 21-entry IGOD Boards / Undertakings batch. This reduces one discovery gap but does not close PC-B-001 / F-021; the full West Bengal official-source universe remains incomplete.
- The WB Government directory live page was not recovered in the junior task; the 2026-08-20 archive replay carries a 30-April-2022 last-updated footer. Keep the WBIDC/WBIIDC label–URL conflict visible; no canonical host assignment is made.
- Eleven direct destination attempts in the junior manifest remain recorded as unsuccessful; they are not negative recruitment findings. A separate senior browser check verifies WBIIDC identity only; its recruitment role remains unreviewed.
- B0 remains BLOCKED. No owner-approved replacement-crosswalk method is recorded. Do not promote the 62-row reconstruction or infer the missing 214-row parser/family crosswalk.


## Session 12 source-discovery update — 2026-11-26

- J-SOURCE-003 / PR #5 is accepted with qualifications and merged at `56d85cd127a41dfea307d94be6c065db01cd7056`. This closes only the bounded 18-entry E051 submission, not PC-B-001/R1/B1.
- Senior browser/search review recovered first-party recruitment/notice route evidence for several destinations whose junior fetch attempts failed. Exact URLs, evidence scope and retrieval limitations are in `docs/project-control/evidence/J-SOURCE-003/SENIOR_REVIEW.md`.
- The original 12 tool-fetch errors remain in the submission manifest as unresolved/non-negative. Some have supplemental route evidence, but no raw capture was added; other sources remain inaccessible or unlinked.
- NKDA identity is adjudicated in the senior overlay; no canonical host/family assignment or canonical data change was made.
- **B0 remains BLOCKED** pending recovery of the original 214-authority crosswalk/sanitized Git bundle or explicit owner approval of a separately documented replacement method. The 268/145/62 populations remain distinct. No junior work is queued under the owner's current direction.


## B0 recovery audit — 2026-11-26 (Senior Session 13)

- **Result:** BLOCKED; no original 214-authority source/crosswalk recovered.
- Senior scanned all 19 reachable GitHub branch trees (all untruncated); no `data/authorities.json`, `crosswalk_v2`, `family_reconciliation`, `adjudication_register`, `db_watch_config`, `host_profiles`, Git bundle/pack, or `jobs/m5-readers` branch was found.
- Relevant GitHub path-history queries on the current development branch and four other key refs returned zero commits for the original data/crosswalk paths.
- Current 268-row canonical JSON has no parser field. The current 62-row `M5_FAMILY_ASSIGNMENTS.csv` is a P4-derived reconstruction with 62 slug matches, but has no authority_id/corpus_id and does not adjudicate the 13 family / 2 listing conflicts.
- The Library M5_PROGRESS_REPORT describes an unpushed local `jobs/m5-readers@54ea50b` recovery chain and says original .git/bundles/reflogs were not found in that workspace. Its 62-row Option B reconstruction is not the original 214-authority crosswalk and is not a replacement approval.
- Full methods and evidence: `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md`.
- **Unblocking condition:** recover the original file/provenance-verifiable Git bundle, or obtain explicit owner approval for a separately labelled 214-row replacement with every conflict evidenced and reversible. No replacement was created.
- B2 remains OPEN but cannot be closed while B0 is unresolved. Continue B1 official-source discovery independently; do not change canonical data or family fields.


## B1 source discovery — Batch 01 (2026-11-26)

- WBSCHE's statutory university directory lists 31 State Universities; the current Apexia `state university` category also has 31 records. Twenty-eight current records have `source_url = null`; three already have source URLs.
- Senior recorded all 31 WBSCHE-linked website candidates in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md`. This is discovery evidence only; no canonical URL/host/role change was made.
- **Source-integrity warning:** WBSCHE's RRGU link `rrgu.org` currently serves unrelated spam-like content; do not use. The existing `ranirashmonigreenuniversity.ac.in` site is the current first-party candidate.
- Jadavpur (`jaduniv.ac.in` vs `jadavpuruniversity.in`) and Darjeeling Hills (`dhuniv.in` vs `dhu.edu.in`) domain relationships remain unresolved. Hindi University's legacy `.org.in` site cross-links to the current `.ac.in` site.
- Recruitment route evidence is strong for CBPBU and Hindi University, supported on the current site for RRGU, and partial for Bankura/Jadavpur/Darjeeling Hills. Do not infer that universities conduct competitive examinations from employer notices.
- B1 remains IN_PROGRESS. The next source batch is the six universities under departmental purview; private and deemed universities remain separate populations.


## B1 Batch 02 / B2 identity conflict — 2026-11-26 (Senior Session 15)

- WBSCHE lists six universities under departmental purview; none of the six has a matching authority record in the current 268-row corpus. The first-party source routes and current evidence status are in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md`.
- **High-priority B2 conflict:** `M5-FA-023` maps `msduniv.ac.in` to MAKAUT, but an official PDF hosted on that domain identifies Murshidabad University and gives the domain as its website. The corpus has separate `makaut` and `murshidabad-university` records with no host/source URL, plus a third MAKAUT-labelled `msduniv-ac-in` record. MAKAUT's first-party site is `makautwb.ac.in`.
- This invalidates treating all 62 slug matches as verified identity matches. It is a syntactic match only; M5-FA-023 needs B2 adjudication.
- Conflict record: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`; B0 recovery audit contains a post-audit correction.
- **No canonical changes:** do not edit the 268-row authority JSON, 62-row assignment CSV, host or family fields until B0 provenance and B2 row-level adjudication are complete.


## Additional verification — 2026-11-26 (Senior Session 16)

- Owner reports that a new B0 recovery handoff exists at `/var/tmp/apexia_scratch/junior-J-SOURCE-003/docs/project-control/evidence/research-recovery-20261124.zip`, described as containing a 214-row historical recovery, separate 54-row audit, AB0/BB0 review, original ZIPs, 25 candidate additions and syllabus research.
- The exact folder, ZIP and `SENIOR_REVIEW_PROMPT.md` are not present in this session's mounted runtime, conversation uploads or accessible Library. They are also not present at the same path in the current GitHub development tree.
- The only accessible Library ZIP is the older `APEXIA_M5_RECONCILIATION_PACKAGE.zip`; its 37 KB bundle contains only a five-commit `jobs/m5-readers` documentation delta and does not contain `data/authorities.json`, `crosswalk_v2`, `family_reconciliation`, `adjudication_register`, `host_profiles` or `db_watch_config` at its head. It is not a substitute for the newly reported handoff.
- B0 remains BLOCKED pending delivery and senior validation of the actual new package. This is an access limitation, not a rejection of the junior's reported recovery. Keep the 214-row recovery, 54-row audit, AB0/BB0 review, 25 additions and syllabus research as separate evidence populations. The three missing CAG files remain explicitly missing; no substitutes are invented.


## Additional verification — 2026-11-26 (Senior Session 17)

- Owner supplied a direct ZIP URL for the locally created `research-recovery-20261124.zip` and expected SHA-256 `0dc8db963532c53717b0b115c538870a1b69a2ade8bb3986b24050c7df4598a7`.
- Retrieval failed from this session: shell curl returned exit 6 (could not resolve host `8766-ibperpyuasgd8ztf6t0g6.e2b.app`), the container download route failed, and direct web fetch returned a cache-miss error. No bytes were received; the supplied SHA-256 is not verified.
- The claimed 214-row corpus, 54-row audit (including the owner's estimated validated count), AB0/BB0, original ZIPs, 25 candidate additions and syllabus research remain uninspected. Do not treat any claimed count as verified or merge any population. Three missing CAG files remain unresolved unless the actual archive contains them.
- **B0 / CF-M5-07 remains BLOCKED for evidence access and provenance review, not rejected.** Smallest next action: owner attaches the exact ZIP directly in chat, with `SENIOR_REVIEW_PROMPT.md` separately only if it is not inside the ZIP. Senior then verifies SHA-256 and archive integrity before content review.


## Senior verification — 2026-11-27 (Session 18)

- **B0 source recovery:** the junior recovery at `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621` supplies the recovered 214-row historical parser JSON, original generator, seed modules, name-resolution data, measured 214-host universe, corpus manifest and per-file source hashes. Senior independently reconciled all 214 rows to the current `origin=corpus` population on host, slug, name, source entry URL and lifecycle status; 14 core file hashes matched the recovery source manifest. B0 historical source recovery is ACCEPTED WITH QUALIFICATIONS and is no longer blocked by artifact absence.
- **Residual CF-M5-07 remains OPEN:** 13 family + 2 listing decisions; 19 literal legacy-parser/M5-family label differences; seven historical public-label differences; M5-FA-023 remains a high-priority identity conflict. Keep the 214 legacy parser field, 62 P4-derived reader-family assignments and operational reader-disposition separate. G-02 remains FAIL until row-level identity/family/route evidence is complete.
- **54-row audit:** exact 54/54 slug reconciliation to current non-corpus catalogue rows. 31 named-no-URL rows and 19 UDMA directory-membership-only rows remain unverified as standalone websites; the other four have individual partial evidence. Do not describe 40 as validated sites.
- **B1 additions:** 25 unique out-of-corpus exact host candidates accepted for discovery evidence only (22 district judiciary, two special courts, one WBKVIB site); eCourts lists 25 court sites including City Civil Court already in the 268 catalogue. The sites are not 25 confirmed active recruiting authorities.
- **B5:** 21 public syllabus-source rows accepted as starter leads only; B5 remains OPEN.
- **AB0/BB0:** preserve as research/design only; do not copy code, deploy or write data. AB0 conflicts with static export and B8 security/persistence boundary; BB0 needs XSS/URL hardening, full integrity manifests and source/view consistency work before any public placement.
- **CAG:** three referenced files remain absent; exact filenames are not in the submission. No substitutions.
- No canonical data, source URLs, host, family, aliases, roles, exams, syllabus data, parser/reader code, DB, migrations, app or deployment changed in Session 18.


## Senior Session 19 — B0 blocker supersession and residual boundary (2026-11-27)

- The earlier Sessions 13, 16 and 17 records stating that the original 214-row artifact was unavailable were accurate at their timestamps. They are preserved as historical records, not current status.
- PR #6 merged the senior evidence review and B0 recovery decision; PR #7 separately merged the exact original outer handoff ZIP. The current development tree contains the full 120-file recovery snapshot and outer ZIP.
- B0 is now **COMPLETED WITH QUALIFICATIONS** for historical 214-row source recovery. Session 19 independently rechecked 214/214 current `origin=corpus` matches across host, slug, name, entry/source_url and status, plus 14/14 core source-manifest hashes.
- The original 443 MB workspace archive itself is not included; its whole-archive SHA-256 and ZIP CRC remain manifest-reported. The generator was not rerun by senior. These qualifications remain open provenance limitations, but do not reinstate the missing-artifact blocker.
- **CF-M5-07 remains OPEN** for the modern identity/observed-family/reader/route crosswalk. Retain the 13 family + 2 listing decisions, 19 literal historical-parser/M5-family differences, seven historical/current public-label differences and M5-FA-023 conflict as separate unresolved items. G-02 remains FAIL, B2 OPEN and B6 PARTIAL.
- B1/R1 is PARTIAL / OPEN after B1.1–B1.6 evidence-stage completion; see Senior Session 21 update below. Continue only the explicitly open source-index, identity and scope gaps; do not convert name-only, directory-only or archived candidates into verified sites.


## Senior Session 21 — B1/R1 evidence update (2026-11-27)

- **PC-B-001 / F-021 remains OPEN.** B1.1–B1.6 evidence stages produced a 495-observation master ledger, route map, PSU/SPSE matrix and identity/alias crosswalk. Remaining gaps: eight IGOD Academy/Institution and 18 IGOD Others results not individually exposed in the static capture; dynamic P&RD lower-tier Panchayat selectors; Finance's 29-entry SPU list is not exhaustive; 186 primary and 44 secondary observations still need identity adjudication. Do not claim all West Bengal government recruitment websites are covered.
- **PC-B-005 remains OPEN.** Four PEIR minority-share JVs (10–26% Government share) are recorded separately. Central-government employers/institutions in West Bengal remain outside the state-government denominator pending explicit owner scope approval.


## Senior Session 23 — B1 phase closeout does not waive residual blockers (2026-11-27)

- **B1 phase:** formally SEALED as COMPLETE WITH QUALIFICATIONS under the owner's explicit instruction. This closes the bounded B1.1–B1.6 evidence deliverables only.
- **PC-B-001 remains OPEN:** 8 IGOD Academy/Institution and 18 IGOD Others results remain unexposed in static captures; P&RD has 20 visible names versus official 23 Zila Panchayat equivalents, 345 Block Panchayat equivalents and 3,339 Gram Panchayat equivalents; Finance's 29 SPU entries are not a complete PSU census; 186 primary and 44 secondary observations remain unmatched. The UDMA 121 candidate rows are a cross-index union (119 current English-page rows, 120 legacy English-page rows including Tamralipta, plus Old Malda on the Bengali directory), not one current roster. Thirteen explicit gap rows preserve these limitations.
- **PC-B-005 remains OPEN:** central-government employers/institutions in West Bengal remain a separate scope lane pending an owner decision. The B1 seal does not silently include or exclude this lane.
- These residuals are carried forward, not waived. They do not prevent the owner-authorised closure of the B1 evidence phase; they continue to qualify global R1 completeness and G-01. B2 has not started.


## Senior Session 24 — B2 activation and baseline (2026-11-27)

B2 is **IN_PROGRESS** under owner-authorised senior-only work; no juniors; B3 not started. Current baseline has 268 canonical rows, 214 recovered historic rows, and 62 hosts in the current inspected P4 readiness/assignment file. The separate 145-host population referenced in older work-register text was not located in this snapshot. Structural comparison: 214/214 historic corpus rows match canonical host/name/entry/source_url/status; 62/62 assignment hosts match canonical and historic. Discrepancy register records 19 historic-parser/M5-family deltas, 44 historic-entry/P4 listing route literal deltas (43 normalized) and 7 public-label differences. The 13 family + 2 listing carry-forward adjudications are distinct; original row IDs/definitions remain unrecovered. 50 canonical records have no host and 42 have no source_url. These counts are targets for evidence, not presumed defects.

B2 baseline evidence branch `senior/m5-b2-identity-reconciliation-2026-11-27`, draft PR #10 (unmerged). B2 is not complete; CF-M5-07 and G-02 remain open. M5 not accepted; M6 closed. No canonical data, app, reader, DB, migration or deployment changes.


### P4 readiness population clarification — Session 24
The checked/recovered P4 readiness snapshot is 145 hosts total: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER. The current 62-row assignment register is the parseable subset. The 145-host population was recovered; earlier interim wording to the contrary is superseded. The other 83 remain separate readiness states, not reader assignments.


### Expanded B2 checkpoint — Session 24
B2 is IN_PROGRESS, not complete. Additional registers cover the 50 hostless rows (28 university directory hosts, 20 B1 name matches, two unmatched), 28 university recruitment routes (13 verified, one partial, 13 open), 54 non-corpus rows linked to B0 audit (38 candidate URL leads unverified), and 22 shared Municipal Service Commission routes (21 DAs + Chandannagore; 13/21 in 2026 Ad #02). Conflict 002 protects the Municipal vs Madrasah Commission domain/acronym distinction; Conflict 001 has directory-host evidence. No canonical edits. Draft PR #10 unmerged; no B3; M6 closed.


### P4 structural join now closed — Session 24
The 145-host P4 population is crosswalked: 145 unique hosts, 145/145 exact single matches to canonical and historical host records. The 62 parseable assignments align; all 83 nonparseable states also link by host. This is structural evidence only; authority identity/host ownership, route correctness and reader validation remain open.


### Family taxonomy mapping still open — Session 24
P4 platform-family labels, historic parser enums and M5 reader families are distinct dimensions. 145-host comparison: 17 exact, 82 nonblank differences, 46 missing P4-family labels. Assignment `family_p4` matches P4 readiness 62/62. Do not bulk-map or treat literal differences as defects; source captures and a versioned mapping are still required for downstream conversion. See `B2_FAMILY_TAXONOMY_RECONCILIATION.md`.


### Canonical population structural accounting — Session 24
All 268 canonical records are structurally accounted: 214 corpus exact to historical name/host/source URL/status and 54 non-corpus exact to B0 audit. Public-label 207/214 exact; seven differences retained. This does not independently adjudicate legal identity, current host ownership or source routes; these remain open in B2.

## Senior Session 25 — B2 identity/reconciliation blockers (2026-11-27)

- The exact original **13 family + 2 listing dispute IDs and definitions** remain unrecovered. Do not map them to the 19 parser-taxonomy or 44 route-difference denominators.
- 44 route rows: independently validated 36 normalized differences, one normalized-equivalent pair, seven missing current routes. The prior 43-normalized count is superseded. Route candidates still require first-party source capture; differences are not automatically defects.
- 186 B1 primary and 44 secondary unmatched observations remain carry-forward; do not promote them as new canonical authorities.
- Host/route evidence remains incomplete for 50 hostless and 42 source_url-less canonical rows, including 38 candidate URL leads in the 54 non-corpus register that remain unverified.
- Five candidate-to-two-canonical multi-match relationships: four source-rechecked with qualified dispositions; WBTDCL host evidence remains inaccessible. Preserve all host records and routes until evidence supports reversible changes.
- 24 alias/shared-host groups reviewed; medium/low-confidence alternate hosts, portal authorization, redirects and some direct captures remain open.
- Conflict 001 is high-confidence identity/route mismatch; proposed canonical correction is deferred until B2 final evidence and independent review.
- B2 remains IN_PROGRESS; no canonical/app/reader/DB/migration/deployment changes. B3 remains locked; M6 closed.

## Senior Session 28 — B2 final disposition

The 20-register CSV integrity audit passed with 1,756 rows and zero failures. Original 13-family + 2-listing dispute IDs/definitions remain unrecovered; legal identity, host, route, family and alias adjudication remains incomplete. No exception is waived. B2 closeout documentation is complete but formal B2 acceptance is withheld; B2 remains IN_PROGRESS / NOT ACCEPTED and G-02/CF-M5-07 remains FAIL/OPEN. M5 is NOT ACCEPTED. B3 is not ready and has not started. No owner-approved exception, canonical promotion, reader/app, database/migration, deployment or production change.


## Additional verification — 2026-11-28 (Senior Session 29)

- Conflict 001 identity/host/route mismatch is now evidence-adjudicated using current WBSCHE, MAKAUT and Murshidabad first-party sources; canonical correction remains owner-approval gated.
- Alias rows B1-ALIAS-005/008/009/012 were rechecked. WBTDCL host alias/recruitment role remains open; webcsc.org.in is unverified; Madrasah Commission .com root has an availability exception and .co.in alias remains unverified; WBSEC portals are distinct service endpoints.
- B2 evidence commit `57b3bb96fd6f2442a45dc0694b0fa3baebf9ef36`; control/archive commit `a816ec055fc4503321784de80240a43f15cc49cb`.
- Original 13+2 disputes, full 268 legal identity adjudication, residual hostless/URL-less routes and reader-family/test obligations remain open. No canonical changes; B3 not started.


## Session 30 — B2 historical dispute and row-level adjudication update (2026-11-28)

- **CF-M5-07 / G-02 remains FAIL / OPEN.** Original 13 family + 2 listing IDs/definitions/source values remain unrecovered. Text history/B0 senior review records only counts; two binary B0 workbooks and ZIP packages are present but not parsed. Next: inspect preserved files or request original source artifact / owner-approved replacement scope.
- **19 family deltas:** row-level register separates four observed WordPress HTML profiles from reader acceptance and preserves blocked, scope-mismatch, archive and P4-only rows. Eleven rows still have only P4 family labels.
- **44 route deltas:** row-level register has 28 unfetched P4 candidates and 16 qualified evidence-specific states. Mixed notices/advertisements and partial pagination are not accepted as complete recruitment feeds.
- **No scope substitution:** 19/44 do not replace 13+2. No canonical/assignment changes. B2 remains IN_PROGRESS / NOT ACCEPTED; B3 not started.


## Senior Session 45 — WBSIDCL route evidence and validation status (2026-11-28)

- Session 44's M5-FA-057 route investigation is now independently rechecked: 28 listing items across 3 pages (10/10/8), terminal page confirmed, 13 route outcomes (12 HTTP 200, one 404), four PDF hashes/provenance/extraction records validated. This closes the specific page-1-only evidence gap for the current listing, not the full 44-route discrepancy population or historical archive.
- Session 45 added five exact evidence-integrity tests and repaired the PDF/OCR test environment and race-safe CI receipt push. GitHub Actions run 46120245668 passed: 236 full M5 tests + 5 targeted tests; B2 CSV 20/1,756 and final integrity PASS.
- **No blocker waived:** R-001/R-002 remain BLOCKED for the unrecovered original 13-family + 2-listing row IDs/definitions/source values; R-003 remains OPEN / NOT ADJUDICATED. The 19 family differences and 44 route differences are separate populations. G-02 remains FAIL; CF-M5-07 OPEN; B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 not started.
- Next independent work may continue on evidence gaps that do not substitute for the missing original 13+2 records. No canonical/assignment changes were made.



## Senior Session 46 — Alipurduar robots-204 fail-closed outcome (2026-11-28)

- M5-FA-001 had an earlier P4 sample count of five and a later empty cached snapshot. Three fresh robots-first attempts all received HTTP 204 with an empty body. The recruitment route was not requested because 204 is an unavailable/unknown robots state under the existing fail-closed policy.
- The row-level Session 46 addendum records both runs and confirms one request per run, no route GET, no external-origin fetch and no bypass. The current page content and five-item sample reconciliation remain unresolved; do not label the route empty, retired or unavailable.
- Four Session 46 policy/evidence tests and the full 243-test M5 suite passed in GitHub Actions run 46121138276. This closes only the evidence-recording/validation subtask, not M5-FA-001 content verification.
- Next independent route check is M5-FA-003 Bankura's 42-page declaration vs page-2 empty/unrecognised cached fixture. Keep page 1 and page 2 separate; do not infer a terminal page from the cached page-2 fixture.
- No R-001/R-002/R-003 or G-02/CF-M5-07 blocker is waived. B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 not started.



## Senior Session 47 — Bankura pagination discrepancy and robots-204 outcome (2026-11-28)

- M5-FA-003 cached page 1 has four rows and explicitly declares Page 1 of 42 with a page-2 link. Cached page 2 is an explicit EMPTY state (“No notice matched this category”) with no pagination controls. The existing parser's EMPTY result is accurate for page 2 only; it does not prove the 42-page archive is complete.
- Fresh capture run 46121631461 requested only robots.txt; HTTP 204 / 0 bytes caused both page routes to be skipped under the fail-closed policy. No route content was fetched and no robots bypass attempted.
- Session47 row-level CSV and three live-result tests added. Full validation run 46121742658 passed: 252 M5 tests + 3 Session47 + 4 Session46 + 5 Session45 targeted tests; B2/final integrity PASS.
- **Pagination completeness remains OPEN.** Recheck only after a valid robots policy response or owner-approved access method. Do not infer terminal page or crawl 42 pages from cached evidence.
- R-001/R-002 remain BLOCKED; R-003 OPEN / NOT ADJUDICATED; G-02 FAIL; CF-M5-07 OPEN; B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 not started.



## Senior Session 48 — non-corpus source-review coverage and residual correction (2026-11-28)

- Sessions 31–37 row-level review files reconcile to all 54 canonical non-corpus crosswalk rows: 53 exact key matches + one documented Kalyani historical-key mapping. The 54-row coverage matrix is `B2_NONCORPUS_54_SOURCE_REVIEW_COVERAGE_SESSION48.csv`; all source-review records preserve no canonical/assignment changes.
- R-003 remains NOT_ADJUDICATED for the full 268-authority population; the stale claim that ten non-corpus rows remain unreviewed is removed. The 214 historical corpus rows and row-specific identity/role/host exceptions remain qualified.
- R-005 now records SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS for the bounded 54. R-010 and R-011 remain open (family and route differences); R-022 is partially verified (offline tests pass, production runtime/deployment not accepted).
- GitHub Actions run 46123252863 passed: 258 M5 tests + 6 Session48 + 3 Session47 + 4 Session46 + 5 Session45 targeted tests; B2/final integrity PASS.
- No canonical/assignment change. R-001/R-002 remain blocked; G-02 FAIL; CF-M5-07 OPEN; B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 not started.



## Senior Session 52 — B2-A accepted with qualifications (2026-11-28)

- Junior B2-A submission `2e23d9ee3faec06302bda059e46ecfc0c2c2fc34` was independently reviewed; exactly five allowlisted files; no protected source/application/canonical/DB/security/deployment paths changed.
- Senior accepted B2-A with qualifications and selectively integrated its outputs under PR #10. The active B2 branch head after control synchronization is `2ba6fa07c9b76e3cccb3f891c4418dee22a3f52`; PR #10 remains OPEN / DRAFT / UNMERGED.
- The inventory now maps B2-A–H; B2-G remains blocked pending an independent reviewer and frozen complete package; B2-H remains blocked pending B2-G PASS and owner-authorised final integration/seal.
- This does not waive R-001/R-002/R-003/R-010/R-011/R-022, G-02 or CF-M5-07; B2 and M5 remain not accepted.
- Evidence: `docs/project-control/evidence/B2-A-SESSION49-RECOVERY/SENIOR_REVIEW_AND_B2A_SEAL.md`.


## Senior Session 57 — B2-D source-evidence blocker

- **R-001 / R-002 remain BLOCKED.** The 54-row source-review evidence-integrity sub-deliverable is now structurally verified (54/54 rows; 183 recorded URL references; 72 hosts; no malformed URL or source-file pointer errors). This does not recover the original 13 family + 2 listing dispute records.
- **Historical 214 register update:** the targeted B0_214 workbook and recovered JSON/CSV establish a 214-row historical parser register with exact SHA-256, JSON/CSV parity and exact current origin=corpus slug/host continuity. Earlier notes saying the 214 register itself was missing are superseded for that coarse register only. Current legal-identity evidence remains UNVERIFIED for all 214; detailed family mapping and original 13+2 remain open.
- **Missing source/config artifacts:** family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json are not present in the preserved B0 recovery package. The 443,860,271-byte original workspace archive was not copied into the package due unrelated/private content.
- **Owner action:** supply the four relevant original artifacts if available, or explicitly approve a bounded replacement adjudication method and its acceptance implications. Do not invent original IDs or substitute 19 family / 44 route differences.
- **B2-D:** IN_PROGRESS / BLOCKED / NOT ACCEPTED. The 54-row evidence-integrity sub-deliverable is verified with qualifications. Do not start B2-E until B2-D is accepted.


## B2-D historical-source limitations — Session 58

Owner-approved Option 2 is implemented and B2-D is COMPLETE_WITH_QUALIFICATIONS as a bounded recovery-disposition deliverable. Fifteen new synthetic recovery IDs (13 family + 2 listing) document that the original row-level records are unavailable in the preserved evidence; they do not recover or adjudicate original values. R-001 and R-002 therefore remain OPEN/BLOCKED as historical-source/content risks and must be carried into B2-G and the global G-02/CF-M5-07 review. The 19 family and 44 route discrepancy populations remain separate. See B2D_REPLACEMENT_DISPOSITION_METHOD.md and B2D_REPLACEMENT_RECOVERY_DISPOSITIONS.csv.


## B2-E security finding — Senior Session 59 (2026-11-28)

- **SEC-B2E-001 — OPEN / HIGH:** full npm audit found 8 vulnerabilities (1 moderate, 7 high) in the Wrangler development-tool dependency chain (Wrangler / Miniflare / Undici and transitive packages). The production-only audit passed with zero findings at the high-severity threshold. npm remediation points to Wrangler 4.169.0, a major breaking upgrade. No npm audit fix --force, package upgrade or lockfile rewrite was applied. Owner approval and a compatibility/build validation plan are required before upgrading. Carry this finding into B2-G.
- B2-E itself is COMPLETE_WITH_QUALIFICATIONS as a bounded offline reader-security/technical deliverable: exact-SHA run 46157736831 passed the 291-test M5 suite and B2-C/D validators/tests. See docs/project-control/evidence/B2-E-SECURITY-TECHNICAL/.
- This finding does not waive R-001/R-002/R-003/R-010/R-011/R-022, G-02 or CF-M5-07. No runtime, Supabase/RLS, deployment or production actions were performed. B2-F/G/H remain NOT STARTED; B2 overall and M5 remain NOT ACCEPTED.


## B2-F runtime/deployment blockers — Senior Session 60

- **B2F-STATIC-001 — VERIFIED / CLOSED:** Exact-SHA static export run 46159989223 passed on 7afc79acacf6bba929d3e8854e4cbe630870b3c5: 1,300 pages; route/bank integrity; bundle gate; loopback HTTP 13/13. This closes only local static preflight, not B2-F.
- **B2F-ENV-001 — BLOCKED:** Actual deployed Supabase catalog, migration history, grants and RLS policies have not been queried. Checked-in SQL is not proof of deployed state. Supabase integration is not connected. Next: owner connects the official integration; senior performs read-only inventory only. No token or secret requested.
- **B2F-RUNTIME-002 — BLOCKED:** Cloudflare bot reported a successful branch preview for the starting SHA, but no independent browser/runtime smoke has been captured. Current execution environment could not resolve the preview hostname. Local HTTP workflow covers generated files only, not Cloudflare edge/browser behaviour.
- **B2F-PERSIST-003 — BLOCKED:** M5 Stage 1/2 remain in-memory; no approved persistence contract or backup/restore/rollback evidence exists. `job_notices` was not found in inspected SQL; `feed_items` remains a separate legacy inbox. Do not create tables, repurpose columns, migrate or write data without separate owner approval.
- B2-F is IN_PROGRESS / NOT ACCEPTED. B2-G/H remain NOT STARTED. SEC-B2E-001 remains OPEN / HIGH.

- **B2E workflow boundary note:** runs 46159962864 and 46159993313 failed only because the B2-E validator correctly rejected later B2-F files outside its strict allowlist; regression steps were skipped. Prior B2-E exact-SHA passes remain valid. B2-E automatic workflow triggers are now manual-only on the active branch.


## B2-F runtime/deployment blockers — Senior Session 61 (2026-11-28)

- **B2F-ENV-001 — PARTIALLY RESOLVED / RECONCILIATION OPEN:** Supabase integration is now connected and read-only catalog/migration/grant/RLS queries succeeded for project `apexia Project`. The migration inventory is empty; live `jobs` schema includes `jobs.job_notices` (7 rows), not found in the previously inspected repository SQL. Reconcile deployed schema provenance and migration chain. No DB changes.
- **B2F-RUNTIME-002 — PARTIAL PASS:** Exact-head Cloudflare branch-preview HTTP smoke now PASS on `fb04230d3986c6f89a65a491eed3de3030f2bca6`; 13/13 paths/assets HTTP 200 in run 46163502678. Browser-level and authenticated/unauthenticated interaction tests remain BLOCKED.
- **B2F-SEC-004 — HIGH / OPEN:** Supabase security advisor reports 8 SECURITY DEFINER views at ERROR with anon/authenticated SELECT grants, seven SECURITY DEFINER functions executable by anon and authenticated, 20 RLS-enabled tables with no policies, two mutable function search_path warnings, pg_net in public, and leaked-password protection disabled. RLS/no-policy tables are fail-closed, but the view/function access model requires a reviewed security disposition. Do not alter production policies/grants/functions without explicit authorization.
- **B2F-PERSIST-003 — BLOCKED:** M5 Stage 1/2 remain in-memory; no approved persistence contract or non-production persistence proof. Do not infer a new table or repurpose `feed_items.raw`.
- **B2F-BACKUP-005 — BLOCKED:** Backup/restore/rollback staging drill not evidenced.
- **B2F-PERF-006 — OPEN / REVIEW:** Supabase performance advisor reports 24 unindexed foreign keys. Review against actual query patterns before any index migration.
- B2-F remains IN_PROGRESS / NOT ACCEPTED; B2-G/H NOT STARTED. No live DB changes or production deployment.
