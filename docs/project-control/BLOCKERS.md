## Session537 — O7 current-head infrastructure issue resolved; product blockers retained (17 December 2026)

The exact current PR #35 event head `f6791b0cbd188f7927e7b7f09e9f33f5a94c4d63` passed Actions [49906038175](https://github.com/eduapexia-hub/apexia/actions/runs/49906038175), SUCCESS 6/6. The former Docker Hub image-pull failure is no longer the current O7 infrastructure blocker. This closes only automated O7 CI evidence, not the final M5 QA gate. Manual/device/deployed/privacy checks remain NOT RUN / UNVERIFIED.

Remaining M5 blockers are unchanged: O1/O2 source-reader/state/field coverage partial; O3 representative adjudicated classifier ground truth and per-class accuracy open; O5 approved immutable persistence plus authoritative production schema/migration/recovery evidence blocked (F9.3-010 remains a production DDL/ACL/RPC/migration HARD BLOCKER); O6 exact archive/browser-only host scope and historical-record contract unresolved. CF-M5-07 G0 remains OPEN; F9.3-007/011 OPEN; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED. A green integrated workflow does not close a gate it did not directly establish.

**M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

---

## Session536 — O7 automated CI blocker resolved on exact candidate; QA residuals retained (17 December 2026)

- The former Docker Hub image-pull infrastructure blocker is resolved for the current PR candidate: [49905292385](https://github.com/eduapexia-hub/apexia/actions/runs/49905292385) completed SUCCESS 6/6 on exact code SHA `4b99b0d108deb4836885f88d9b038ca63e82b472`.
- PostgreSQL 17 migration/concurrency job PASS on disposable PostgreSQL 17.12; B2G-7.3 network-disabled/read-only synthetic adapter job PASS. Data API, mail lifecycle, M5 Python readers and web regression also PASS.
- O7 automated current-candidate CI evidence is PASS. Final M5 QA closeout remains OPEN for manual/device/deployed/privacy items NOT RUN / UNVERIFIED. This is not production schema validation or rollout authorization.
- Remaining M5 blockers are unchanged: O1/O2 partial coverage; O3 adjudicated ground truth/accuracy; O5 approved immutable persistence and production schema/recovery evidence; O6 exact archive/browser-only host scope. CF-M5-07 G0 OPEN; F9.3-007/011 OPEN; F9.3-010 production DDL/ACL/RPC/migration hard blocker; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---
## Session534 — current-head CI and configuration reclassification (17 December 2026)
- Actions 49890196999 passes all 6/6 integrated jobs on PR #35 event head `ae35134b490a7e2e80350632edbebac55e4855c9` (merge ref `a1eef10472d7fee2000a4a8f7c7a4af1da147c46`); O7 automation evidence is current-head evidence.
- The anonymous Data API job log shows both public Actions variables present, nine no-row route/projection responses HTTP 200 and the negative-control route HTTP 401. This is reachability only, not a security pass.
- Update `M5-SUPABASE-CONFIG-483`: PARTIAL, not wholly blocked; Actions public configuration works. Cloudflare Pages configuration and Supabase Edge Function secrets are not verified. F9.3-007/011 remain OPEN; F9.3-010 remains a production DDL/ACL/RPC/migration HARD BLOCKER.
- No other blocker is cleared. CF-M5-07/G0, CF-M5-11/O1, CF-M5-12/O3, CF-M5-15/O5, O6/WP-M5.7 and B2G-8.3 remain open/partial/blocked; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See Session534 report.

---

## Session533 — exact CI and O4 state enumeration update (17 December 2026)

- Session532 exact test candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` passed integrated Actions 49887746048, six of six jobs. O2 remains PARTIAL / OPEN because only two captured sources have the additional assertions and both are partial / zero Stage 1.
- O4 passes only for the frozen P4 readiness snapshot: 145/145 hosts have an explicit state and all 62 parseable P4 hosts join to the 62-row assignment overlay. This does not resolve the 50 NOT_ASSESSED source rows or any freshness, reader, identity or route blocker.
- No existing blocker is cleared by the scoped O4 pass. CF-M5-07/G0, CF-M5-11/O1, CF-M5-12/O3, CF-M5-15/O5, F9.3-007/010/011, O6/WP-M5.7, B2G-8.3 and deferred B2-F G-11 remain in their recorded open/blocked/deferred states.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. See Session533 report.

---

## Session531 — CF-M5-11 updated evidence / O1 remains open (17 December 2026)

- The CF-M5-11 description was stale: current committed M5 evidence contains four source-bound WordPress HTML fallback fixtures/profiles plus two custom ASP/JSP source-capture readers/tests, in addition to S3WaaS.
- Residual coverage is material: both custom ASP/JSP sources remain PARTIAL / zero Stage 1; custom HTML has only a historical-only SHG capture/no verified reader and 13 NOT_ASSESSED assignments; both NIC assignments are NOT_ASSESSED with no source capture/reader.
- Four WordPress profiles are HTML fallback only; three additional WordPress-labelled rows have explicit blocked/out-of-scope/archive dispositions. Real WordPress EMPTY evidence is absent; existing EMPTY/UNRECOGNISED examples are synthetic.
- CF-M5-11 remains PARTIAL / OPEN and O1 remains PARTIAL / NOT PASSED. The P4 family labels are reconstructed pending CF-M5-07.
- Do not repeat this fixture inventory absent a change trigger. Do not acquire sources or create profiles from missing evidence without a finite approved scope.

---

## Session530 — O3 holdout evidence disposition (17 December 2026)

- Current 139-row classifier fixture is a fixed regression corpus, not an independent accuracy holdout. Nine WBMSC admit-card/call-letter examples were used in subsequent classifier rule work; do not label them as held out.
- Review of 114 committed route-HTML captures and registered source dispositions found no defensible new independent holdout. Remaining candidates are duplicate/repeat snapshots, blocked routes, historical-only archives, non-recruitment content, or insufficiently small samples.
- O3 / CF-M5-12 remains PARTIAL / OPEN. To advance, a future session needs separately authorised source evidence and an independently adjudicated, provenance-pinned holdout, frozen before tuning.
- CF-M5-07 G0, F9.3-007/011, F9.3-010, B2G-8.3, O6 and B2-F G-11 retain their recorded open/blocked/deferred states. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session525 — additional CF-M5-07 recovery-source lead (16 December 2026)

- Supabase read-only schema and Storage filename checks did not identify a formal crosswalk/adjudication source.
- All 84 retained Actions artifacts were enumerated; no matching recovery/register artifact was found.
- A draft/unpublished GitHub release, `B2G-4.1 Recovery Archive`, contains a 340,708,326-byte `apexia-termux-recovery.tar.gz` asset with GitHub-reported SHA-256 `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`. Only metadata is readable in the current connected session. The archive's contents are NOT INSPECTED; do not state that it contains the crosswalk and do not make the draft release public.
- **Disposition:** new recovery lead / retrieval blocked; G0 remains OPEN. Continue only after an owner-authorised private read path is available. The 19 parser/family rows and seven public-label rows remain distinct from the formal 13+2.

---

## Session505 — M5-FA-023 raw-capture blocker revalidated (16 December 2026)

- Repeated a robots.txt-only preflight from the current runtime for `msduniv.ac.in` and `murshidabaduniversity.ac.in`. Both failed DNS resolution before HTTP (curl exit 6). The rendered retrieval service also did not return either robots.txt body.
- No robots/access policy, origin status, response headers, redirect chain, raw Results/General route body or SHA-256 was obtained. Do not infer host outage, robots permission or domain alias from this failure; do not bypass access controls.
- Official rendered pages and Gazette evidence remain SOURCE REVIEWED only. Domain relationship remains unproven. M5-FA-023 remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN.
- Next: use a network-enabled approved environment to check site policy and perform the bounded raw capture; then document a reversible adjudication. B2 / CF-M5-07 / Conflict001 OPEN; M5 NOT ACCEPTED; M6 CLOSED.

---

## Session 504 — B2 / M5-FA-023 route evidence strengthened; raw custody remains blocked (16 December 2026)

- Current rendered Results Notice corroborates results/review/marksheet-only route scope. Separate General Notice includes current Guest Teacher selection/interview notices, supported by a linked Registrar selection notification dated 15-Dec-2026. General Notice is a recruitment-bearing mixed-purpose candidate, not a validated reader.
- A 04-Sep-2024 Murshidabad University Registrar notice hosted at msduniv.ac.in supports institutional continuity before the 2026 legal rename. WBSCHE still lists murshidabaduniversity.ac.in; no redirect, alias or domain-transfer proof was found.
- Raw robots.txt preflight on both domains failed at DNS resolution before HTTP (curl exit 6). No headers/body/status/redirect/hash or robots policy was obtained. This is an environment blocker, not proof the sites are unavailable.
- Keep M5-FA-023 unchanged at NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN. Do not edit authorities.json, M5_FAMILY_ASSIGNMENTS.csv or host profiles until raw custody and dated reversible adjudication are recorded. Conflict001 / B2 / CF-M5-07 OPEN.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No production or PR lifecycle change.
---

## Session 503 — B2 evidence advanced; adjudication still open (16 December 2026)

- Conflict001 / M5-FA-023 now has Gazette-backed legal-name evidence and direct rendered-page route-scope review. The historical P4 Results Notice route is a results/marksheet surface; General Notice is a distinct mixed-purpose recruitment-bearing candidate.
- Domain relationship between msduniv.ac.in and murshidabaduniversity.ac.in remains unresolved. No raw response body, HTTP status/headers, SHA-256 or pagination test was obtained, so formal capture/reader disposition is still outstanding.
- Do not change authorities.json, M5_FAMILY_ASSIGNMENTS.csv, family assignments or host profiles yet. The row remains NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN; Conflict001, B2 and CF-M5-07 remain OPEN.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No production or PR lifecycle change.

---

## Session 502 — CF-M5-13 decision dependency resolved; evidence blockers retained (16 December 2026)

The owner confirmed O1–O7 exactly as written under CF-M5-13. D-M5-R10-OWNER-CRITERIA-502 records the decision; **CF-M5-13 is CLOSED as an owner-decision dependency only**. This does not close O1–O7 or the wider M5 gates.

- O1/O2 remain PARTIAL; reader family/host denominator and source-bound fixture coverage remain incomplete.
- O3 has rule-contract implementation/tests, but representative classifier accuracy, adjudicated ground truth and per-class metrics remain OPEN.
- O4 is a bounded state-label meta-check, not complete host/family identity or reader verification.
- O5 remains PARTIAL; CF-M5-15 / WP-M5.6 / R8 still lack an approved immutable Stage 1/Stage 2 contract and real database/recovery validation. F9.3-010 continues to block production DDL/ACL/RPC/migrations.
- O6 remains OPEN / NOT IMPLEMENTED; no archive-reader module/test is evidenced.
- O7 has current-candidate automated 6/6 evidence at `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; final M5 test inventory and unavailable manual/device/deployed/privacy checks still require explicit reporting.
- F9.3-007 and F9.3-011 remain OPEN for API hostile-path/security and least-privilege/caller disposition. B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No production change or PR lifecycle action was authorised/performed.

---



---

## Session 501 — current-candidate CI blocker narrowed; acceptance blockers remain (16 December 2026)

The pre-request configuration issue is resolved on candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`: Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) 6/6 and standalone [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) PASS. The underlying gates are not resolved: F9.3-007 hostile-path/API security and object coverage remain open; F9.3-010 remains a hard blocker for production DDL/ACL/RPC/migrations; F9.3-011 requires owner API-contract and object/caller/least-privilege disposition. R1–R8, CF-M5-13, CF-M5-15, B2G-8.3, manual/device/accessibility/data-rights and G-11 retain open/partial/blocked/deferred statuses. M5 NOT ACCEPTED; M6 CLOSED. No production change. See Session501 report and R10 revision 0.6.

---
## Session 500 — current-head API reachability verified; security findings remain open (15 December 2026)

- Fixed the workflow configuration using Variables-first / existing Repository Secrets fallback in both standalone and integrated probe jobs. No credential values were read or changed.
- Exact PR candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`: integrated run [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) **SUCCESS 6/6**; standalone probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) **SUCCESS**.
- Current-head anonymous Jobs probe: nine positive routes/projections HTTP 200; negative control HTTP 401; relation checks HEAD/`limit=0`, no relation row bodies; unique no-match RPC returned empty array. Reachability is confirmed; it is not a security pass.
- Coverage boundary: the HTTP probe directly exercised only three of the eight flagged SECURITY DEFINER views (`authority_public`, `source_public`, `notice_public`) and only `jobs.search(q text)` among the seven flagged SECURITY DEFINER functions. The other five views and six functions remain untested over HTTP; trigger functions are not to be invoked as part of a probe. Fresh Supabase Security Issues still report 8 critical views, 7 anon- and 7 authenticated-executable SECURITY DEFINER functions, leaked-password protection disabled, `pg_net` in `public`, two mutable search paths and 20 RLS-enabled/no-policy tables. Project remains ACTIVE_HEALTHY / PG17.11; migration list remains empty.
- **F9.3-007 remains OPEN** for hostile-path/API security and object-contract acceptance. **F9.3-010 remains OPEN / HARD BLOCKER** for production DDL/ACL/RPC/migrations pending authoritative schema-only baseline and provenance. **F9.3-011 remains OPEN** for view/function exposure and least-privilege dispositions.
- No production SQL, grants, RLS, Data API settings, migration, deployment, provider, data or credential mutation. M5 remains NOT ACCEPTED; M6 remains CLOSED.
- The read-only object-level disposition for all eight Jobs views and seven SECURITY DEFINER functions is now in `JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md` (Session500 addendum). Three views and one function were directly exercised over HTTP; five views and six functions remain untested at the HTTP layer. The owner API-contract choice remains open; this design is not production authorization.

---
## Session 499 — Data API settings and current-head security gate (15 December 2026)

- Fresh PR #32 candidate `357a3c690d4ec9d83b0b6e997b63e5ea635693ae`: integrated run [49608276870](https://github.com/eduapexia-hub/apexia/actions/runs/49608276870) **5/6 PASS**; sole failure is the anonymous Data API preflight. Standalone [49608276835](https://github.com/eduapexia-hub/apexia/actions/runs/49608276835) also stops before HTTP. Both env values are empty in the fresh run; logs say no request was sent. B2G-7.3 [49608276774](https://github.com/eduapexia-hub/apexia/actions/runs/49608276774) PASS.
- Owner dashboard screenshots: exposed schemas `graphql_public`, `jobs`, `public` (3/3); `net` and `extensions` absent; 25/54 tables and 7/9 functions exposed; automatic exposure of new tables ON. Data API Enabled is owner-reported; confirmation screenshot not attached. Owner confirms no external RPC consumers; only Apexia itself uses RPC.
- **F9.3-011 remains OPEN.** Supabase Advisor reports eight critical SECURITY DEFINER views in `jobs`; anon/auth have SELECT on all eight. Their projections contain contact/notes, memo, parser/watch URL, TLS/deep-link and related operational metadata. Seven SECDEF functions have anon/auth EXECUTE; two are enabled trigger functions and must be preserved. Ordinary-return functions require separate intention/exposure review. No production privilege or API setting changed.
- Additional Advisor items: `pg_net` in public, leaked-password protection disabled, mutable search paths on `jobs.bump_live_version` and `public.touch_syllabus_map`, and 20 RLS-enabled/no-policy tables. Keep separate from any narrowly scoped ACL migration.
- **F9.3-007 OPEN:** no current-head HTTP result; the probe is blocked before request, not a route-level failure or pass. Historical reachability remains historical only.
- **F9.3-010 OPEN / HARD BLOCKER** for production DDL/ACL/RPC/migration until authoritative schema-only and migration provenance baseline exists; application migration list remains empty.
- **Next:** verify the two exact names are in the repository Actions **Variables** tab (not Secrets or Environment variables). Owner screenshot must hide values. Then run a fresh approved PR event and re-evaluate HTTP reachability. No Data API setting or privilege changes without F9.3-010 and specific approval.

---
## Session 498 — live-head and configuration reconciliation (15 December 2026)

- Current PR #32 HEAD `dc98d79328f63893b3a3d12065ee6fde1f03cce9`; Session497 → this start is docs-only.
- Integrated Actions [49592702433](https://github.com/eduapexia-hub/apexia/actions/runs/49592702433) 5/6 PASS. The sole failure is the anonymous Data API **preflight**, which says required URL and modern publishable-key Variables are missing and no HTTP request was sent. Standalone [49592702407](https://github.com/eduapexia-hub/apexia/actions/runs/49592702407) is blocked identically. Historical row-free route reachability at Actions 48971269926 remains prior-candidate evidence only.
- Primary project has an active legacy anon key but no modern `sb_publishable_` key returned; no key value recorded. Application migration registry/list is empty.
- Session468 owner evidence confirms `jobs` is exposed. `net`/`extensions` exposure, per-function controls and external RPC clients remain unverified. Do not claim the entire exposed-schema list is unknown.
- Secondary validation project is INACTIVE; no restore or data dump. Disposable PG17 CI contract passed.
- Library manual mismatch identified in Session498 but not corrected: repository manual is 326 lines; Library mirror is 159 lines. Until a verified replacement is completed, use repository-root manual at current PR head.
- **F9.3-011 OPEN; F9.3-010 HARD BLOCKER for production DDL/ACL/RPC; F9.3-007 historical reachability confirmed / security acceptance open.** M5 NOT ACCEPTED; M6 CLOSED; B2-F G-11 deferred. No production or credential change.

---
## Session 497 — extension EXECUTE and Data API configuration blockers (15 December 2026)

- **F9.3-011 OPEN.** Live PG17.11 matrix covers 76/76 extension routines. Anon/auth have schema USAGE on net/extensions and EXECUTE on 12/12 net and 48/49 postgres-owned extensions routines. API exposure is conditional on managed settings, still UNKNOWN.
- anon/auth lack cron/vault schema USAGE; they lack vault EXECUTE too. Two vault SECURITY DEFINER secret functions are service_role-executable only among checked client roles.
- Owner split: 49 postgres-owned / 27 supabase_admin-owned. Role metadata reports supabase_admin superuser, postgres non-superuser; actual extension upgrade actor unknown.
- Project metadata lacks managed Data API settings; key listing returned no modern active sb_publishable_; Actions Variables empty.
- [Integrated run 49587657460](https://github.com/eduapexia-hub/apexia/actions/runs/49587657460) 5/6; probe pre-HTTP. [Standalone 49587657592](https://github.com/eduapexia-hub/apexia/actions/runs/49587657592) confirms empty Variables/no request.
- Reuse Sessions494–496 caller evidence; external clients, API config and final object dispositions open. F9.3-010 hard production DDL/ACL/RPC blocker. No production change. M5 not accepted; M6 closed.

---
## Session 495 — role-level evidence for Phase-15 digest calls (15 December 2026)

- Read-only `pg_stat_statements` output includes normalized INSERT/CTE statement families calling `extensions.digest` under database role `postgres` (entries with calls=5 and calls=1; stats_since 2026-11-15 19:12:33+00 and 13:59:37+00) and verification SELECT families under `supabase_read_only_user` (entries with calls=13, 6, 5 and 1, stats_since 15–16 Nov 2026). These match the Phase‑15 publisher/verification SQL shapes and the GitHub publication artefacts.
- **Qualification:** pg_stat_statements aggregates normalized query families; it corroborates roles/time windows but cannot attribute every individual call to one file, hash or exact execution event, and is not a full audit log.
- Both `extensions.digest(text,text)` and `extensions.digest(bytea,text)` remain postgres-owned pgcrypto members; EXECUTE currently true for anon, authenticated, service_role, supabase_read_only_user, dashboard_user and postgres.
- Per-file invocation identity, external consumers, extension update path and actual managed PostgREST schema allowlist remain unresolved. F9.3-011 OPEN; F9.3-010 HARD BLOCKER; F9.3-007 OPEN. No production change.

## Session 494 — direct SQL consumers of postgres-owned extensions (15 December 2026)

- **F9.3-011 — OPEN.** A PR-tree scan found four explicit `extensions.digest(...,'sha256')` callsites in Phase‑15 publish/verify SQL; these are real source consumers of existing pgcrypto functions and are now mapped with exact blob SHAs. Runtime execution/role history and extension update path remain unknown.
- Live PG17.11 catalogue confirms `extensions.digest(text,text)` and `extensions.digest(bytea,text)` are postgres-owned pgcrypto members; anon/authenticated/service_role currently have EXECUTE. Current object ACLs are not changed by default-privilege changes.
- Four unqualified `gen_random_uuid()` calls in Supabase step SQL resolve to `pg_catalog.gen_random_uuid()` with current effective path `{pg_catalog,public,extensions}`, not the separate `extensions.gen_random_uuid()` pgcrypto member.
- No checked-in supabase/config.toml, postgrest.conf or API allowlist exists in PR tree. Managed API exposed-schema setting unavailable through connected project controls; effective PostgREST exposure remains UNKNOWN.
- F9.3-010 remains OPEN/HARD BLOCKER for production DDL/ACL/RPC; F9.3-007 OPEN. No production privileges, API settings, or runtime changes. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Session 493 — postgres function creator boundary (15 December 2026)

- **F9.3-011 — OPEN.** Synthetic PG17 contract tests global postgres default-function revoke across schemas: existing extension function retains its ACL, future postgres-created extension function loses inherited PUBLIC EXECUTE, and future supabase_admin-created function follows its separate creator defaults. Candidate `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`; Actions [49574474560](https://github.com/eduapexia-hub/apexia/actions/runs/49574474560) passes PG17.
- Live PG17.11 catalogue: 49 postgres-owned extension-member functions in extensions (pgcrypto36, uuid-ossp10, pg_stat_statements3); 48 anon/auth EXECUTE. Those roles have schema USAGE. Global postgres default change affects future functions there as well as public/Jobs.
- PostgREST exposed-schema membership remains UNKNOWN; schema USAGE is not proof. Bounded public/Jobs routine-body/dependency/default-expression checks found no direct extension calls, but no whole-repo or external-client inventory. Do not claim no consumers.
- Preserve is_owner_admin() (21 policy refs), apexia_current_profile_role() (profile self-update), provider-owned auth.uid(), four application triggers and separate provider triggers.
- Actions 49574474560 is 5/6 PASS; PG17, web, M5 Python294, B2G-7.3 and mail/push pass. Sole failure is anonymous API probe blocked before HTTP because public URL/current sb_publishable_ Variables are absent; no request sent.
- **F9.3-010 OPEN / HARD BLOCKER** for production ACL/DDL/RPC: no app migration registry or authoritative CLI schema-only baseline. **F9.3-007 OPEN:** no current-head HTTP probe; external Jobs consumers/API architecture unknown.
- No production ACL/default ACL, SQL/DDL/DML, RLS, function/trigger, schema-exposure/API setting, deployment, provider, data or secret mutation. PR32 OPEN/DRAFT/UNMERGED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Session 492 — least-privilege/default-ACL contract delta (15 December 2026)

- **F9.3-011 — OPEN; test evidence advanced, production remediation not approved.** Exact PR #32 candidate `767022839f8fbf2c2af9e26d233a837d9c571ec4` / Actions `49562541296` passed a new disposable PostgreSQL 17 contract for the exact 25 public MAINTAIN relation names, preserving other table privileges and service_role MAINTAIN; it also exercises synthetic future-object defaults and inverse behavior in a transaction ending ROLLBACK. This validates the narrow test contract only, not the complete least-privilege package.
- **Global function-default nuance:** schema-specific default EXECUTE revokes do not remove PostgreSQL's inherited global PUBLIC EXECUTE on newly created functions. The synthetic PG17 contract reproduced that behavior and demonstrated the need for a separate global default-privilege revoke. Such a global revoke affects postgres-created functions across schemas, including Jobs; map creation paths/callers and explicit grants before considering any production candidate. Existing functions are not retroactively changed by this default-ACL operation. Provider-owned supabase_admin/supabase_auth_admin defaults must remain untouched.
- **Direct existing objects:** the new synthetic test revokes only MAINTAIN from anon/authenticated on the exact 25 relations and confirms the other seven privileges remain. It does not establish that all remaining privileges are necessary; perform object/column consumer review and separately disposition TRUNCATE, REFERENCES, table DML, sequences, views and functions.
- **F9.3-010 — OPEN / HARD BLOCKER for production DDL/ACL/RPC.** Application migration registry is still empty; no Supabase CLI schema-only baseline, psql/pg_dump checkout or migration provenance exists. The disposable PG17 fixture is not a production schema baseline.
- **F9.3-007 — OPEN.** Current candidate API job failed closed before HTTP because repository Variables `NEXT_PUBLIC_SUPABASE_URL` and a current `sb_publishable_` key are missing; log says no request sent. No current-head HTTP result. External/partner Jobs consumers remain UNKNOWN and Jobs API architecture is unresolved.
- Exact Actions `49562541296`: 5/6 PASS (PG17 contract, web regression, mail lifecycle, M5 Python 294, B2G-7.3 synthetic); anonymous API probe only failure, before HTTP. Overall workflow failure; do not report 6/6.
- No production grants/revokes/default ACL, SQL, migration, RLS, API setting, deployment, provider or data operation occurred. PR #32 remains OPEN/DRAFT/UNMERGED; PR #33 unchanged.
- **Next:** map postgres-owned global function-creation paths across schemas and dependencies; test explicit-grant design on disposable PostgreSQL 17. No production change until F9.3-010 baseline and separate owner approval.

---

## Session 491 live catalogue and least-privilege delta (15 December 2026)

- **F9.3-010 — OPEN / HARD BLOCKER for production DDL, ACL, RPC or schema changes.** Supabase application migration list is empty; `to_regclass('supabase_migrations.schema_migrations')` is false. The separate `auth.schema_migrations` table has 85 internal Auth entries and is not the application history. This environment did not provide a local checkout + Supabase CLI/pg_dump/psql to produce the required current schema-only dump. Live catalogue checks are bounded evidence only; the 28-Nov snapshot is not a verified migration chain.
- **F9.3-011 — OPEN.** Current live catalogue re-confirms 104 non-owner MAINTAIN ACL tuples: service_role on 27 Jobs relations and 27 public tables; anon and authenticated each on the same 25 public tables. It also confirms postgres-owned future-object defaults in public (48 expanded entries) and Jobs (11), including broad anon/auth public table, sequence and function defaults. Object-level disposition is documented in the Session491 manifest; nothing has been revoked or applied.
- **Jobs Data API — SECURITY ACCEPTANCE OPEN.** Current effective anon/auth SELECT exists on 3 Jobs base tables and all 8 SECURITY DEFINER Jobs views; public SELECT exists on 26/27 base tables. The views include contact/notes, memo, parser/watch and other operational projections. RLS is enabled on all base tables but does not make table-level ACLs or SECURITY DEFINER view semantics least-privileged. No row values were queried.
- **Functions/triggers — OPEN.** Seven SECURITY DEFINER functions are executable by anon/auth; policy helper and trigger dependencies require object-by-object treatment. Four application triggers were confirmed and must be preserved. Two mutable-search_path functions are trigger routines requiring fixed-path review. No function ACL was changed.
- **Provider/Auth items — separate OPEN findings.** Security Advisor also reports leaked-password protection disabled and pg_net installed in public. These require separate provider/configuration and dependency decisions, not inclusion in an application ACL migration. Provider-owned defaults remain out of scope.
- **Jobs API owner choice — OPEN.** External/partner consumers remain UNKNOWN. No implicit choice between private/static-only and curated public API has been made.
- **Current-head API probe — BLOCKED BEFORE HTTP.** Actions 49541201476 and 49541201542 stopped because required public URL and current `sb_publishable_` GitHub Variables are absent; logs state no request sent. Historical exact-head row-free reachability evidence remains historical, not a new current-head result.
- No production SQL, grants/revokes, default ACLs, RLS, view/function, exposed-schema, secret, deployment or provider configuration was changed. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.

---

## Session 489 final exact-CI disposition (12 December 2026)

Implementation SHA `d10399b925d945111ac7536a4794c29f3b57ba99`; push run `48996545912`: **5/6 jobs pass, overall workflow FAILURE**. M5 Python 292/292 PASS. The anonymous Jobs API job failed closed before HTTP because the current public URL/publishable-key GitHub Variables are absent; the job log states no request was sent. No secret was reused or changed. This does not constitute a successful API probe.

---

## Session 489 — R7 / classifier evidence update (12 December 2026)

CF-M5-12 is advanced but NOT closed. A 71-row provisional single-pass manual sample from six existing capture hosts/four reconstructed P4 labels matches its fixed regression 71/71. It is not representative accuracy or inter-rater evidence; no real Admit card positive exists, and Panel/Cancellation/Corrigendum each have only two examples. CF-M5-07 family/authority identity remains reconstructed. Next: wider non-cherry-picked holdout, real Admit card example, wider approved family coverage; new retrieval requires separate authority. No new requests were made in Session489.

# Session 488 — M5 R8 production persistence schema mismatch

## Blocker delta

- **R8 / WP-M5.6 — CONFIRMED PRODUCTION SCHEMA GAP; ACCEPTANCE BLOCKED.** Read-only full-schema table inventory and pg_catalog check found no m5_stage1_cards or m5_stage2_enrichments table in production project grpljrehqhauydoxvgwx (ACTIVE_HEALTHY, PostgreSQL 17.11).
- **Migration history — OPEN.** Supabase production migration-list interface returned an empty list. Do not infer that no manual objects exist; reconcile the actual production catalogue and authoritative migration history before any DDL.
- **Existing tables are not substitutes.** Production has public.notifications_posts (published display model), public.feed_items (legacy intake inbox with raw JSONB), public.sources (source registry) and jobs.job_notices (separate Jobs operational/API object). Do not repurpose or alter them for M5 Stage 1/Stage 2.
- **Validation migration boundary — STRICT.** Migration 20261129125309_m5_stage1_stage2_persistence.sql is explicitly validation-only. Session31 records owner approval and execution only on apexia-b2f-validation. A current validation DB recheck returned “possibly not accessible”; no retry was made. Historical validation is not production approval.
- **Required before production persistence:** explicit production-specific owner approval; authoritative schema/migration baseline; backup/restore/rollback proof; a reviewed immutable Stage 1 / append-only Stage 2 contract; clean PostgreSQL validation; a trusted server-side runtime and secret boundary; actual DB/PostgREST read-back and failure/retry tests.
- No SQL/DDL/DML, grants/revokes, RLS/policy, migration apply, deployment, credentials, user data or production setting changes occurred. No row values were read.

## Session 483 — current candidate API configuration blocker; R10 v0.1 underway

- The latest PR #32 integrated run at `8722e9f050851005c2b1db7ea7c75d58338e0393` completed 5/6 jobs PASS. The anonymous Jobs API probe exited before requests because the required GitHub Actions repository Variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` were not configured. Its log explicitly reports **no request sent**. Do not treat this as route-level HTTP evidence or security pass.
- `lib/supabase.ts` no longer uses source-committed URL/key fallbacks. It requires explicit HTTPS project URL and modern `sb_publishable_` browser key; login reports actual configuration. DB-backed features stay unavailable until configured; local study profile stays local.
- Owner reports old Supabase keys deleted/revoked. PR #34 contains placeholders in tracked `.env.example`; the old historical Git object still exists and must remain revoked. PR #34 is open/draft/unmerged; no history rewrite or merge.
- To clear the API configuration gate, owner must create a modern Publishable key in Supabase and set URL/key in GitHub Actions Variables and Cloudflare Pages public environment values. Server-only `SUPABASE_SERVICE_ROLE_KEY`, `APEXIA_FEED_KEY`, `BREVO_API_KEY` belong in Supabase Edge Function Secrets only. Never paste values into chat, commit them or use `NEXT_PUBLIC_` for server secrets.
- M5 R10 working crosswalk v0.1 is published at `M5_R10_CROSS_PACKAGE_ACCEPTANCE_MATRIX_SESSION482.md`; not complete. Legacy A–P and G-03…G-10/G-12/G-13 definitions still need canonical recovery. M5 remains NOT ACCEPTED.
- Brevo/275/day/yellow-gold source configuration confirmed; production mail v4/push v3 unchanged; no provider send. B2G-8.3 remains open, B2-F G-11 deferred and F9.3-010 blocks production DB/ACL/RPC.

**Next:** secure configuration by owner, then exact-head API probe and integrated CI; continue R10 evidence joins. No production DB, deployment, provider, merge or M6 operation.

---

## Session 482 — 9.5 accepted; 9.6 recorded; R10 next

- Pending-owner-review blocker for B2G-9.5 is closed by D-B2G-038: OWNER-ACCEPTED — ACCEPT WITH EXPLICIT QUALIFICATIONS. Sole-owner review is not independent.
- B2G-9.6 product-track disposition is technically complete with qualifications; see `reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md`.
- M5-R10 remains IN PROGRESS / NOT COMPLETE. One crosswalk must reconcile legacy A–P, B0–B8, R0–R9, G-01…G-13, B2G-5…9, unknowns and deferrals.
- Brevo / 275/day cap / yellow-gold source configuration confirmed. Production mail v4 remains deployed; atomic reservation candidate is not deployed. Fresh credentials and live provider delivery remain unverified after owner-reported key deletion.
- PR #34 is the draft `.env.example` placeholder cleanup. Old exposed credential remains revoked; history is not rewritten.
- F9.3-010, Jobs API hostile-path/consumer/API contract/full least-privilege, retention/data-rights/provider, device/accessibility, B2G-8.3 and B2-F G-11 remain open/deferred as recorded.
- No production DB, deployment, secret, provider, mail/push, paid-service, merge or M6 operation occurred.

**Next:** complete bounded R10 crosswalk using existing evidence; do not reopen 9.3/9.4 absent a concrete trigger.

---

## Session 481 — no second-reviewer blocker; owner review is the 9.5 gate

D-B2G-037 sets the project owner as the sole final reviewer and acceptance authority. The prior requirement for a genuine second-person reviewer at B2G-9.5 is superseded. No external reviewer nomination, GitHub review request or second-person approval is required or to be sought.

**B2G-9.5 is READY FOR OWNER REVIEW / NOT STARTED / NOT PASSED.** Use `docs/project-control/reviews/B2G-9.5_OWNER_REVIEW_PACKET_2026-12-12.md`. Obtain the owner's explicit disposition; do not mark it complete merely because D-B2G-037 exists.

This policy changes reviewer count only. It does not waive technical evidence, manual testing, deployed verification, security/privacy requirements or production safeguards. F9.3-010 remains a hard blocker for production DDL/SQL/migration/ACL/RPC. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.

## Session 480 — 9.4 complete; next is 9.5 independent review

B2G-9.3 is owner-accepted/sealed with qualifications for development progression under D-B2G-036. B2G-9.4 exact-SHA integrated CI completed SUCCESS at `0e2e94ed49c92b41ae6fcd3894a05116edacc236` (Actions 48974218163, six of six jobs). No further 9.3 loop/re-audit is justified absent a demonstrable regression or changed invariant.

**Next work:** B2G-9.5 genuine independent review, then B2G-9.6 product disposition and R10/M5 cross-package acceptance. The same implementation session cannot self-certify as independent reviewer.

**Release blockers remain, but do not reverse the development seal:** F9.3-010 blocks production DDL/SQL/migration/ACL/RPC until the authoritative production schema-only baseline and provenance are produced. Production mail v4/push v3, Jobs API hostile-path and owner contract, complete least-privilege/default-ACL, retention/data-rights and deployed/provider checks remain release gates. Owner-approved manual/device/accessibility checks are deferred to the final M5 audit and remain NOT RUN/UNVERIFIED. M5 remains NOT ACCEPTED; M6 not eligible. No production changes.

# Session 480 — current progression and remaining release blockers (12 December 2026)

- **F9.3-010 — HARD BLOCKER for production DDL/ACL/RPC changes.** Production migration list is empty and no authoritative migration history exists. The current execution runtime still has no local repo checkout, Supabase CLI, psql, pg_dump, PostgreSQL server or Docker/Podman. Session 478 executed the candidate SQL on a clean synthetic PostgreSQL 17 fixture, but that does not establish the production schema baseline or migration provenance. Obtain an authorised CLI-enabled environment and create/reconcile a fresh read-only production schema-only baseline before any production DDL.
- **F9.3-011 — OPEN.** Session 478's synthetic PostgreSQL 17 contract confirms the narrow candidate mail/push registry revokes and service-role-only RPC boundaries in the fixture. The 104 non-owner MAINTAIN tuples, broad postgres-owned defaults for future public objects, complete Jobs API ACL/exposure and owner API architecture decision remain unresolved. No production grants/default ACLs changed.
- **F9.3-007 — REACHABILITY CONFIRMED / SECURITY ACCEPTANCE OPEN.** Exact PR #32 candidate `${sha}`, Actions 48971269926 and standalone probe 48971269923, passed the row-free probe: nine anonymous Jobs routes/projections HTTP 200 and negative control HTTP 401. No row values were returned/read. External/partner consumers remain UNKNOWN; full hostile-path review and owner API contract selection remain open.
- **F9.3-003 / F9.3-009 — SOURCE + SYNTHETIC PG17 CONTRACT PASS; PRODUCTION ACTION OPEN.** Both existing candidate migrations executed on a disposable clean PostgreSQL 17 fixture. Mail UTC reservation/cap and competing requests; push bucket validation, rollover and competing requests; selected ACL/RPC boundaries all passed. This is not full production-schema compatibility or CLI migration provenance. Production baseline, deployed versions, owner decisions and rollout remain blocked/open.
- **F9.3-004 / F9.3-006 — OPERATIONAL/MANUAL GATES OPEN.** Owner/associate inbox monitoring is confirmed, but mailbox test, case/identity/escalation/response/fulfilment are not evidenced. Responsive, keyboard, screen-reader, contrast, 200% zoom, no-JS and device tests remain unrun.
- **F9.3-008 — SOURCE AND EXACT-CANDIDATE CI PASS; DEPLOYED OPEN.** Actions 48971269926 passed all four jobs, including 32/32 mail lifecycle/content tests, 4/4 push validation and full web regression. Production mail v4/provider delivery remains unchanged/unverified.
- **PR stack:** PR #32 remains OPEN/DRAFT/UNMERGED at `${sha}`. PR #33 remains OPEN/DRAFT/UNMERGED/non-mergeable on a stale base. No rebase, retarget, merge or close was performed.
- **Overall:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED; 9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

**Next action:** obtain an authorised local repo + Supabase CLI + PostgreSQL 17 environment and produce the read-only current schema-only baseline. No production DDL, ACL, RLS, function, deployment or schedule change until baseline reconciliation and separate explicit owner approval.

---

# Session 476 — Jobs API reachability confirmed; baseline and remediation remain blocked

- **F9.3-007 — REACHABILITY CONFIRMED / ACCEPTANCE OPEN.** Exact PR #32 HEAD `c94a2bd72fea91879faa2845c549384d12e493fc`, Actions 48956124042, returned HTTP 200 for nine anonymous Jobs Data API routes/projections; the `jobs.watch_config` negative control returned HTTP 401. The probe used HEAD/limit=0 for relations and a unique no-match search RPC. No row bodies were returned or inspected. This establishes route-level reachability, not exploitability, data disclosure, a breach or security acceptance.
- **F9.3-011 — OPEN.** HTTP evidence confirms the anonymous Data API accepts the tested Jobs routes/projections, consistent with existing catalogue/role ACL evidence. No grants, views, functions or schema settings were changed. External/partner consumers remain UNKNOWN; private/static-only versus curated-public API remains an owner contract decision.
- **F9.3-008 — SOURCE CANDIDATE PASS / DEPLOYED OPEN.** Exact PR #33 HEAD workflow passed; content-safety source controls were reviewed. PR #33 remains non-mergeable and production mail v4 remains deployed.
- **F9.3-010 — OPEN / HARD PRODUCTION DDL BLOCKER.** Migration listing remains empty. Current runtime has no local checkout, Supabase CLI, `psql`, `pg_dump`, PostgreSQL server or Docker/Podman. A CLI-generated full schema-only baseline and clean PostgreSQL 17 validation were not produced.
- PR #33 still records base SHA `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d` while the target PR #32 branch resolves to `c94a2bd72fea91879faa2845c549384d12e493fc`; GitHub reports mergeable=false. No rebase/retarget/merge/close.
- No production, deployment, ACL, migration, data, provider, billing or PR lifecycle change occurred. See Session 476 report.

---

# Session 475 — object-level least-privilege and default-ACL delta (12 December 2026)

- **F9.3-011 — OPEN.** Read-only live catalogue query confirms 104 non-owner direct MAINTAIN tuples: service_role on 27 Jobs +27 public relations; anon and authenticated on the same 25 public tables. All tuples are granted by postgres, have no grant option; the 25 public tables have RLS enabled. No maintenance SQL or HTTP operation was attempted.
- **F9.3-011 — future-object defaults.** postgres-owned public defaults grant anon/authenticated all eight table privileges, sequence SELECT/UPDATE/USAGE and function EXECUTE for future public objects. This is an existing baseline policy, distinct from the 12 extra postgres self-grantee default tuples. Narrow only after migration/consumer review and disposable future-object tests.
- **F9.3-010 — OPEN / production DDL blocked.** All 47 snapshot Postgres-owned default tuples remain; 12 extra public postgres self-default entries are enumerated (function 1, sequence 3, table 8). 48 supabase_admin public defaults are provider-managed and must be preserved. CLI schema-only baseline and migration provenance remain absent.
- No production SQL, ACL/default-ACL, RLS, function, schema, API setting, maintenance operation, deployment or PR lifecycle change occurred. See Session 475 report.

---

# Session 474 — ACL/default-privilege baseline delta

- **F9.3-011 — OPEN; additional database maintenance grants found.** The 28-Nov snapshot's 777 direct table/sequence privilege tuples are all present live. Live adds 104 MAINTAIN tuples: service_role on 27 Jobs relations and 27 public tables; anon and authenticated each on 25 public tables. Those 25 public tables are RLS-enabled and include mail_log, push_log and push_subscriptions.
- **F9.3-010 — OPEN / production DDL blocked.** Seven schema ACL tuples, 29 function EXECUTE tuples and all 47 snapshot Postgres-owned default-privilege tuples match. Live also has 12 additional Postgres-grantee default-ACL tuples and 48 supabase_admin default-ACL tuples excluded by the snapshot. MAINTAIN appears in future-object defaults, but 104 current object-level MAINTAIN tuples are not represented in the snapshot's per-object GRANT section. Provenance/timing remains unverified.
- PostgreSQL 17 defines MAINTAIN as permitting maintenance operations such as VACUUM, ANALYZE, CLUSTER, REFRESH MATERIALIZED VIEW, REINDEX and LOCK TABLE. No direct maintenance statement or HTTP operation was attempted; do not claim API exploitability or misuse.
- Preserve provider-managed defaults; do not stamp/replay the snapshot. See Session 474 report and Session 473 baseline manifest addendum. No production change occurred.

---

# Session 473 — production migration-baseline structural reconciliation

- **F9.3-010 — OPEN / production DDL blocked.** The 28-Nov schema-only reconstruction has strong bounded public/Jobs structural parity with the current live catalog: 46 tables, 8 views, 7 sequences, 46 matching table column-name sets/counts, 9 function signatures, 45 policy identities, 161 constraint names and 17 explicit snapshot indexes all present; RLS-enabled table identities match (46); all four app triggers in snapshot were observed live.
- **Qualification:** this is structural identity/name parity only. It does not prove constraint/column/index/view/function definitions, ACL/default-privilege equivalence, historical migration order, extension/provider objects or sequence/data state. Snapshot expressly excludes provider-managed extension objects and `supabase_admin` default ACLs. It contains 220 GRANT statements / 2 REVOKEs whose current semantic equivalence has not been compared.
- **Production migration history remains absent:** `list_migrations` returns []; `supabase_migrations.schema_migrations` absent. Do not stamp or apply the 28-Nov snapshot, B2F validation archive or 10-Dec candidates.
- See `PRODUCTION_MIGRATION_BASELINE_RECOVERY_MANIFEST_SESSION473_2026-12-12.md` and Session 473 report. No production change occurred.

---

# Session 472 — Jobs API consumer and production baseline blocker delta

- **F9.3-007 — CONFIRMED anonymous HTTP reachability; security acceptance OPEN.** The row-free Actions `48949985733` remains exact evidence; nine anonymous route/projection checks returned HTTP 200 and the restricted `jobs.watch_config` negative control returned HTTP 401. Hostile-write, authenticated, abuse/rate-limit and full API-surface assessment remain open.
- **F9.3-010 — OPEN / production DDL blocked.** Live migration list is empty and the production `supabase_migrations.schema_migrations` table is absent. The 28-Nov production-catalog snapshot is not a historical migration chain. The B2F recovered SQL chain is validation-only; the 10-Dec mail/push SQL files are unapplied candidates. Do not replay, stamp or apply.
- **F9.3-011 — OPEN.** Anonymous/authenticated SELECT remains on three Jobs base tables and eight owner-privileged legacy views; `jobs.search` remains SECURITY DEFINER/client-executable. Trigger-function direct EXECUTE and `public.mail_log`/`push_log`/`push_subscriptions` grants require object-specific review; preserve helper-policy and trigger dependencies.
- **Consumer contract remains unresolved.** First-party Jobs browser search uses static generated JSON; external/partner consumers remain UNKNOWN. The older B2F curated-v2 design and newer Session 469 private/static-only design are both proposals, neither an owner-approved production choice.
- No SQL, schema, grants, RLS, Data API settings, functions, deployments, providers, data or PR lifecycle changes occurred. See Session 472 report.

---

# Session 471 — Jobs API HTTP confirmation and safe-probe correction

## Blocker delta

- **F9.3-007 — CONFIRMED ANONYMOUS HTTP REACHABILITY; security acceptance OPEN.** Production HTTP checks using the anonymous publishable key and no bearer token returned HTTP 200 for Jobs base relation/field probes, public views and `jobs.search`; restricted `jobs.watch_config` returned HTTP 401. Exact row-free confirmation: Actions `48949985733` at SHA `57337afe570dbbb036b3dd84ecc20cf457a06170`.
- **Probe-method correction:** earlier success `48646292140` used Range 0-0 on three base-table GET requests, returning one projected sample row to the runner. It did not log values, but it was not row-free. Session 471 changed relations to HEAD + limit=0. Intermediate syntax-failure runs `48949681977`, `48949726888`, `48949872976` were corrected before the passing run.
- **F9.3-011 — OPEN.** Three Jobs base relations, eight owner-privileged SECURITY DEFINER views and anon/auth `jobs.search` remain selectable/executable. Do not blanket-revoke policy/trigger-dependent public functions.
- **F9.3-010 — OPEN / production DDL blocked.** Production migration listing empty. Do not replay B2F validation SQL or hand-author production migrations. Reconstruct live schema baseline, validate CLI-generated migrations on clean PostgreSQL 17, prepare rollback and get specific owner approval.
- **PR stack:** PR #33 remains OPEN/DRAFT/UNMERGED with a base SHA older than current PR #32 head. No rebase/retarget/merge/close action.
- No production schema, grants, RLS, Data API Exposed Schemas, function, deployment, Cron, provider, data or secret mutation. Other F9.3 owner, deployed-runtime, manual accessibility, data-rights and independent-review gates remain open.
---

## Preserved historical records

# Session 470 — Jobs API direct anonymous base-table access and HTTP probe status

## Session 470 blocker delta

- **F9.3-007:** role-level evidence now includes direct anonymous SELECT on `jobs.job_sources` (215 rows), `jobs.job_notices` (7 published rows) and `jobs.jobs_live_version` (1 row). Table/column metadata shows operational source and notice fields are selectable. This is PostgreSQL role simulation/catalog evidence, not an HTTP response. The anonymous HTTP probe is committed but has no Actions run/status on candidate `42b0f3a663f63349aeb0e65bb105b0c14786da70`; local direct HTTP was blocked by DNS.
- **F9.3-011:** all three direct base-table grants coexist with the eight SECURITY DEFINER views and anonymous `jobs.search` already recorded. The source/notice tables have broader column visibility than the curated B2F validation-only grant pattern. Do not replay B2F SQL; no production migration baseline or owner-approved exact remediation exists.
- **First-party consumers:** bounded review reconfirms static `/jobs/search.json` search generation and no direct Jobs view/RPC use in checked Jobs page/build paths. External/partner clients are UNKNOWN; this is not a complete consumer census.
- **HTTP runner:** the probe and workflow integration are source-committed; no current-candidate workflow run exists in GitHub Actions queries. Do not count HTTP as passed. Workflow execution is the next test dependency.
- **F9.3-010:** production migration registry remains empty. Any production ACL/DDL/schema action remains blocked pending authoritative baseline recovery and explicit owner approval.
- **Concurrent stack:** PR #33 is open/draft and based on an older PR #32 SHA; it was not altered. Reconcile before any future merge.
- No production SQL/ACL/RLS/Data API setting/function/deployment/data mutation occurred. All other F9.3 owner, deployed-runtime, manual accessibility, data-rights and independent-review gates remain open as previously recorded.

---

- **Do not blanket-revoke all seven anon-executable SECURITY DEFINER functions.** is_owner_admin() is referenced by multiple RLS policies including Storage objects; apexia_current_profile_role() is referenced by the profiles own-update policy. Revoking execute without replacing/testing those policy dependencies can break access control.
- handle_new_user() and prevent_profile_role_escalation() are trigger-only; preserve their triggers while reviewing direct execute. jobs.bump_live_version() is a trigger function on jobs.job_notices and has mutable search_path.
- mail_sent_today() and push_sub_count() are aggregate count functions with no catalog policy/trigger dependencies found; inspect UI/worker consumers before restricting.
- F9.3-011 remains OPEN pending consumer inventory, baseline, owner-approved least-privilege implementation and tests.

---

# Session 469 blocker delta — Jobs Data API

- **F9.3-007:** Security Advisor explicitly identifies jobs.search(q text) as anon-callable through /rest/v1/rpc/search; eight Jobs views remain SECURITY DEFINER findings. Advisor route mapping is not a captured anonymous HTTP request. External consumers unknown. Gate PARTIAL/OPEN.
- **F9.3-011:** Object-by-object least-privilege design recorded. Recommended target: private operational jobs schema plus existing static public artifacts. No production grants, revokes, RLS, view/function or Exposed Schemas changes. Owner approval and consumer inventory required.
- **F9.3-010:** Production migration registry empty; schema baseline not authoritative. Blocks production DDL/ACL/schema changes. Do not replay validation-only B2F SQL or hand-author production migrations.
- **CI:** exact PR #32 head 83859da0965493a20e924cbc4a11af2e7669e268 passed Actions 48632752034; both jobs SUCCESS. Does not close deployed database/HTTP/manual gates.

---

# Blocker classification and action boundaries — Session 467 (historical chronology retained)

Do not treat every open item as a blocker for every milestone. Record the exact action blocked and the frozen criterion failed. Older P0/P1 labels are provisional until impact, reachability and active-scope mapping are revalidated.

### Active B2G-9.3 items — Session 467 current disposition

- **F9.3-003 — push unsubscribe/rate-limit:** PR #32 contains endpoint/key-matched source unsubscribe and a separate hashed-bucket rate-limit RPC/table candidate; push type-check/Deno tests pass exact-head CI. Production v3 still lacks unsubscribe and the new table/RPC. Candidate SQL is unapplied/not CLI or clean-DB validated. Push delivery remains disabled; retention, account ownership and account-wide cleanup remain owner-decision gaps. Do not deploy unchanged.
- **F9.3-004 — data rights/fulfilment:** owner and associate inbox monitoring is already confirmed. Mailbox delivery/access test, case register, identity verification, response target/escalation and complete export/delete fulfilment remain unverified. Do not ask owner to reconfirm or publish an untested SLA.
- **F9.3-005 — scheduled delivery disclosure:** four production Cron jobs remain active and target mail v4/push v3. PR #32 corrects disabled/inactive claims and unsupported Never miss/removal promises; exact-head CI 48547797519 passed all steps. Retained zero-send samples do not prove provider success or failure. Individual delivery remains unverified/not guaranteed; no provider send test was performed.
- **F9.3-006 — manual accessibility:** real responsive/mobile, keyboard-only, screen-reader, contrast, 200% zoom, no-JS and supported-device verification remains unrun; CI source assertions do not substitute.
- **F9.3-007 — deployed security:** OwnerGate and owner RLS checks pass source/catalog review. Broad anon/auth grants and eight SECURITY DEFINER `jobs` views need API-schema and hostile-path review. Anonymous HTTP exposure was not proven; no exploit is claimed.
- **F9.3-008 — deployed mail lifecycle:** production mail-lifeline v4 remains old while the branch pending/sent/failed implementation is not deployed. Active schedules target production v4; no provider delivery test.
- **F9.3-009 — cross-day retry/global cap:** PR #32 preserves `created_at`, adds `last_attempt_at` and an advisory-locked UTC daily `reserve_mail_daily_slot` before provider send; mocked RPC/source CI passes. Production lacks that column/RPC. Candidate SQL was hand-authored via GitHub API, not CLI/clean-DB parsed/executed or real-concurrency tested. Stale-pending/provider reconciliation remains open. No production deployment until baseline reconciliation and specific approval.
- **F9.3-010 — production migration safety:** Supabase migration listing is empty; new mail/push RPC relations are absent. Two production-candidate migrations exist only in PR #32 and are not CLI-generated or DB-validated. Reconstruct authoritative baseline before DDL; do not replay validation-only R-018 or B2F staging migrations.
- **F9.3-011 — least privilege/view risk:** production metadata confirms broad anon/auth grants incl. TRUNCATE/REFERENCES on mail_log/push_subscriptions/push_log and client execution on mail_sent_today(); RLS has no policies. PR #32 candidate migrations revoke client table grants and old helper execution, retaining service-role use. Eight jobs SECURITY DEFINER views/functions and PostgREST exposure remain unverified. No direct HTTP exploit demonstrated; candidate ACL changes unapplied.
- **Production/source divergence:** deployed mail v4 and push v3 are active; four active Cron schedules target them. PR #32 corrects the UI copy; per-user delivery/provider success remains unverified and deployed source/function mismatches remain open.
- **Data counts are narrow:** one profile with no checked alert/location values, zero push subscriptions and one mail_log row with no pending/failed rows. Do not infer complete historical/backup/provider/browser deletion.
- **Exact-head CI:** Actions [48547797519](https://github.com/eduapexia-hub/apexia/actions/runs/48547797519) SUCCESS at `2032052718d0a5e3503beadf8e74b1b731bf36d0`; both jobs/all steps passed including mail/push tests, TS/build and 8.3–8.6 regression. It does not execute SQL or establish production readiness.
- **No production action:** no DB/schema/RLS/ACL/RPC/Auth/functions/schedules/secrets/providers change or mail/push send occurred. Migrations remain source candidates; manual/device/data-rights and owner gates remain open.


### Package boundaries

- 9.3: responsive/accessibility/privacy/security checks on the frozen user-facing surface and its in-scope defects.
- 9.4: integrated exact-SHA build/regression across B2G-2…9 and M2B/M3/M4 consumers.
- 9.5: independent review and defect disposition.
- 9.6: B2G product-track result.
- Migration history is a prerequisite to production DDL, not a generic reason to reopen sealed 9.0–9.2 or repeat full audits.

No production schema, grant, RLS, RPC, Auth, secret, function, data, deployment or deletion action occurred in Session 464.

---

## Session 462 — production mail security and runtime blockers confirmed

- **Production function stale — P0:** active `mail-lifeline` is still version 4. Read-only source retrieval confirms pre-send insert with no explicit status (table default marks sent), no provider-failure transition, and malformed RPC count becomes zero. Session 461/462 corrected source is NOT deployed.
- **mail_log ACL/RLS — P0:** production RLS enabled, no policies; unique `ref_key` constraint exists; status NOT NULL defaults to `sent`; no status check constraint. anon/authenticated have all table privileges including DELETE/INSERT/SELECT/UPDATE/TRUNCATE/REFERENCES/TRIGGER. No production hardening applied.
- **mail_sent_today RPC — P0:** production function is SECURITY DEFINER, search_path public, callable by anon/authenticated/service_role. Supabase security issues flag it as publicly executable.
- **Migration state — P1:** Supabase migration listing for active project returned empty despite repository migration files. Must reconcile before DDL. Separate B2F validation project is inactive; staging-only migration is not production approval.
- **Daily cap concurrency — OPEN:** per-invocation check not an atomic global reservation.
- **Pending/provider recovery — OPEN:** crash can strand pending; accepted provider plus failed finalization needs reconciliation; no automatic retry policy.
- **Retention/data rights — OPEN:** approved retention, provider log propagation, complete account export/delete and operational request handling not evidenced.
- **Manual/deployed — OPEN:** real browser/device/assistive tech, privacy, provider/mailbox and deployed function validation not run.

Automated CI is now PASS (run 48502085319; Node 61 assertions; Deno 19/19; TS/build; adjacent B2G suites), but this does not close the above production and operational blockers.

---

## Session 462 full CI result

- **Automated source/build/regression gates — PASS:** Actions 48500854617 SUCCESS at exact SHA `aead21f`; npm ci, TypeScript, production build/static export, Node truthfulness guard (61 assertions), Deno mail lifecycle/fake-client (16/16), B2G-8.3 (6/6), B2G-8.4 network (28/28) and admin (16/16), B2G-8.5 (10/10), B2G-8.6 (2/2). See report for build details.
- **F9.3-008 deployed Supabase behavior remains OPEN:** fake-client orchestration tests do not verify actual Supabase query builder, unique index, grants/RLS, deployed function or provider.
- **Daily cap concurrency OPEN:** per-invocation count check is not an atomic global reservation.
- **Pending recovery/provider reconciliation OPEN:** stale pending and provider-accepted/finalization-failed paths need explicit operational policy.
- **Retention/data-rights/export-delete OPEN:** no approved retention or complete propagation/fulfilment evidence.
- **Manual/deployed acceptance OPEN:** browser/device/assistive technology, privacy, deployed DB/function/provider/mailbox not verified.

---

## Session 462 final-head CI confirmation

Focused CI run 48500453846 SUCCESS on final PR #30 HEAD `165f021175556d2840549bbc3714fa20cd5849b6`; Node truthfulness guard and Deno lifecycle/mail-log fake-client tests passed. This closes only the focused automated source-test gate. It does not close deployed Supabase query/RLS, global cap concurrency, stale pending recovery, provider reconciliation, retention, data-rights/export-delete or full build/runtime/device/accessibility blockers.

---

## Session 462 — B2G-9.3 mail-log lifecycle blockers

- **F9.3-008 — SOURCE + FAKE-CLIENT CI PASS; deployed DB behavior OPEN:** claim/retry/finalization orchestration extracted; tests cover pending insert, sent/pending duplicate suppression, failed-only retry, concurrent single-winner claim, lookup/insert/retry-update/finalization errors and missing rows. Actions 48500203820 SUCCESS at exact SHA `5eb86c6`. This is not proof of deployed Supabase query semantics, unique constraint, RLS/grants or live Edge Function.
- **Daily cap concurrency OPEN:** per-invocation count-check is not an atomic global reservation; simultaneous invocations may race.
- **Pending recovery OPEN:** crash after pending claim can strand a row; stale lease/timeout/recovery policy not defined.
- **Provider reconciliation OPEN:** provider acceptance followed by finalization failure can leave pending; no reconciliation/monitoring workflow.
- **Security/retention/data rights OPEN:** production ACL/RLS/RPC hardening, approved retention, provider propagation, complete export/delete and operational request fulfilment remain unverified.
- **Broader acceptance OPEN:** full typecheck/build/regression, deployed/runtime, browser/device/accessibility and mailbox/provider validation not run.

---

## Session 461 — B2G-9.3 mail lifecycle validation blockers

- **F9.3-008 / P1 — source correction expanded, execution OPEN:** malformed/null/non-integer/negative/unsafe `mail_sent_today()` results now fail closed rather than being treated as zero. Deno tests expanded; focused Deno 2 PR workflow added. Exact workflow execution has not yet been verified; Node/TS/build/regression and deployed mail provider remain untested.
- **Daily cap concurrency remains OPEN:** current count-check is per invocation, not an atomic global reservation; concurrent Edge Function invocations can exceed the cap. No DB RPC/schema change without separate review/approval.
- **Pending-state recovery remains OPEN:** process crash can leave pending row; no stale-pending recovery/lease policy. Provider-accepted plus failed finalization can also leave pending for reconciliation.
- Historical pre-send rows marked sent cannot be safely reclassified. Retention/provider logs/account deletion/data-rights and production ACL/RPC hardening remain separate open gates.

---

## Session 459 clarification — production ACL assessment

- The restrictive B2F ACL migration is explicitly validation-project-only and not approved for production; it is not the production baseline. Do not call its absence a production migration failure.
- Live `mail_log`: RLS enabled/no policies; broad anon/auth table grants. Under the observed no-policy RLS posture, grants alone do not prove recipient-row access. The live `mail_sent_today()` SECURITY DEFINER RPC has public EXECUTE and returns an aggregate count; review whether this public aggregate is necessary and whether abuse/rate controls are appropriate.
- No production grant/RLS/function change is authorized or performed. Keep F9.3-008 open for least-privilege review, aggregate RPC review, send-state correctness and retention/provider propagation.

---

## Session 459 — live mail-log lifecycle and ACL blockers

- **F9.3-008 / P1 — mail-log retention and delivery-state correctness OPEN.** Live `mail_log` has RLS enabled/no policies, while anon/authenticated retain broad table grants. This is a least-privilege hardening concern; no direct row exposure was proven. Deployed `mail-lifeline` v4 inserts instant/digest log rows before provider send; default status is `sent`; failure path does not update status, and unique ref keys can suppress retries. Define pending/sent/failed semantics and retry/idempotency tests on the PR branch only.
- **Retention decision remains OPEN.** No approved purpose/period/scope, pruning or deletion path; no provider-log/backup retention evidence. Do not auto-prune or infer a period.
- **Data-rights and complete deletion remain OPEN.** mail_log has no user foreign key in inspected schema; no account-wide cascade can be assumed. Operational mailbox test, restricted case register, identity verification, SLA/no-SLA, escalation and tested fulfilment remain outstanding.
- **Deployed ACL qualification:** RLS enabled and no mail_log policies were observed. Broad grants do not by themselves establish row access under RLS. Require a reviewed least-privilege proposal and approved security validation; do not mutate production grants.
- Exact-head Node/TS/build/regressions/Actions/browser/device/a11y/mail delivery/provider/mailbox/export-delete checks remain NOT RUN or unverified.

---

## Session 455 — additional lifecycle and validation blockers

- **Local data inventory expanded:** `lib/learnProgress.ts` writes `apexia-progress-legacy-backup-*` copies before replacing existing canonical progress. This key family must be included in any future export/erase scope. Test-history display slicing (30) is not storage deletion; study-day and mistake caps are application write limits, not an approved retention policy.
- **Profile schema/deployment alignment OPEN:** current onboarding upsert includes extended fields; older `supabase/schema.sql` profile declaration is narrower; the schema-only reconstruction contains extended fields plus historical `signup_city`/`signup_region`. No deployed migration, historical row or provider-log state was inspected. Do not infer deployment or perform cleanup.
- **Stale source documentation corrected:** `lib/student.ts` no longer claims local stores merge into Supabase after login; three regression assertions added. Source edit committed; repository guard itself remains NOT RUN.
- **All operational gates remain OPEN:** push retention decision, monitored mailbox delivery test, named backup, restricted case system, identity verification, SLA/escalation, complete export/delete, provider/deployed lifecycle and exact-candidate runtime/manual validation.

---
## Session 453 — source truthfulness and lifecycle blockers

- **Login/account-sync overclaims REMEDIATED IN SOURCE:** Login now describes local study profile vs sign-in, local history and absent full sync/export/delete; removed cross-device vault/first-to-know/guaranteed alert claims. Dashboard/contact claims also corrected. 25/25 focused exact-source content meta-check PASS; repository guard runtime and UI/device validation NOT RUN.
- **F9.3-003 push retention OPEN / OWNER DECISION:** Step 531 defines endpoint/key/target/timestamp subscription and push_log tables without retention policy. R-018 24h cleanup belongs to validation-only rate-limit buckets; not push registry/log or production retention. No auto-pruning period may be inferred. Full push_log writers, external/deployed lifecycle and retention basis unverified.
- **F9.3-004 operational data-rights channel OPEN:** Contact page now truthful that no verified monitored request channel/form exists. SOP Session 452 is draft only. Owner-supplied inbox and collective backup coverage are owner-confirmed, but mailbox test, named handler, restricted case system, identity verification, SLA/escalation and secure fulfilment remain open.
- **Complete export/delete BLOCKED:** Device-local study data, account profile/auth, push registry, provider/log/backup lifecycle not comprehensively mapped or tested; no complete account-wide export/delete controls or proven workflow.
- **Runtime/acceptance gates OPEN:** repository Node guard, TypeScript/build/test/CI, browser/device/a11y, deployed DB/RLS/function and mailbox delivery remain NOT RUN / UNVERIFIED. No seal.

---
## Session 452 — data-rights SOP draft and operational blockers

- **F9.3-004 remains OPEN / NOT OPERATIONAL:** Session 452 drafted a handling SOP at `docs/b2g/B2G-9.3_DATA_RIGHTS_REQUEST_HANDLING_SOP_DRAFT_SESSION452_2026-12-10.md`. It is for owner review only; inbox access/delivery, named backup, restricted case system, approved identity verification, response/completion target, escalation and secure fulfilment remain unverified/unapproved. Do not publish a live request channel or SLA.
- **Complete export/deletion remains BLOCKED:** SOP explicitly distinguishes limited Supabase onboarding profile fields from browser/device-local study data and unlinked push registry rows. Complete Auth/app/provider/log/backup/local-device lifecycle and fulfilment tests are not established; do not claim account-wide export/delete or delete data.
- PR #30 source/control docs remain OPEN/DRAFT/UNMERGED; exact ending head must be reconciled after all sequential commits. No runtime, mailbox, live DB or deployed tests were run in Session 452.

---
## Senior Session 448 — retention and data-rights decision blockers (2026-12-10)

- **F9.3-003 / P1 — retention policy OPEN:** inspected `push_subscriptions` stores endpoint and subscription keys, targets and timestamps; no auth-user ownership field appears in the inspected migration. The inspected Edge Function implements endpoint+key-matched unsubscribe but no age-pruning path. `push_log` is also defined without a retention rule in the inspected migration; rate-limit RPC backing-state lifecycle is not yet fully inventoried. Do not infer deployed state or delete rows. Proposal: `docs/b2g/B2G-9.3_PUSH_RETENTION_AND_DATA_RIGHTS_WORKFLOW_PROPOSAL_SESSION448_2026-12-10.md`.
- **F9.3-004 / P1 — operational request channel OPEN:** exact Contact page says the in-app Help/Contact form is future work and official email will be published at launch. No monitored destination, named operator/backup, identity verification, restricted case register, response target or secure fulfilment process is evidenced. Do not publish a fictional contact address or response SLA.
- **Account export/deletion — BLOCKED on complete data map:** local browser stores cannot be remotely cleared by server-side account deletion; push registry rows currently lack account linkage in inspected migration. No account-wide deletion or export promise until server/provider/local-device scope and identity linkage are verified.
- **Validation carry-forward:** repository Node guard, TypeScript/build/regression, browser/device/a11y, live DB/RLS/function/config and deployed retention behavior remain NOT RUN / UNVERIFIED. PR #30 exact-head run/status queries returned zero records; no workflow was dispatched.
- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED.

---

## Session 445 addendum — F9.3-004 contact channel

Exact-head `app/contact/page.tsx` (blob `194a7e6b457b5ea54538743490db8c2284cbc6ed`) describes the Help/Contact form as future work and says official email will be published at launch. No operational data-rights request channel is evidenced. Do not rely on a contact fallback in the privacy policy until a monitored channel and request process exist.

---
## Session 445 — B2G-9.3 account-data lifecycle blockers

- **F9.3-001 / P1:** IPAPI city/region collection and profile storage have no visible onboarding disclosure/choice; provider terms, purpose, retention/deletion and deployed behavior remain unverified. Owner disposition required before changing collection.
- **F9.3-002 / P1:** plaintext localStorage PIN is only a UI convenience lock; server-side OwnerGate/RLS is the security boundary. Correct UI wording; do not change auth/RLS without separate approval.
- **F9.3-003 / P1:** endpoint/key-matched unsubscribe exists in Edge Function, but PushSetup has no in-app remove action; subscription rows are not user-linked in inspected migration and no retention/account-deletion cleanup is evidenced. Define UX and retention before implementation.
- **F9.3-004 / P1:** policy claims broad profile/progress sync and Dashboard/Settings export/delete; inspected code supports only limited onboarding profile upsert, and app route inventory has no Settings route/dashboard export/delete UI. Contact-based request workflow remains unverified.
- **F9.3-005 / P1:** source copy remediated in Session 444; 17 assertions authored and source meta-check 17/17 PASS, but repository Node guard/TS/build/runtime NOT RUN.
- **F9.3-006 / P2:** responsive, keyboard, screen-reader, contrast, 200% zoom, no-JS and device checks NOT RUN.
- **F9.3-007 / P2:** deployed RLS, Edge Function configuration/version, live auth/logging and production security state UNVERIFIED.
- Inventory: `docs/b2g/B2G-9.3_ACCOUNT_DATA_AND_PRIVACY_LIFECYCLE_INVENTORY_SESSION445_2026-12-10.md`; report Session 445. B2G-9.3 remains open.

---
## Session 444 — F9.3-005 source-copy remediation

- **F9.3-005:** PushSetup no longer promises “Never miss” or free live exam alerts. It now states that browser subscription registration is available but exam-alert delivery is disabled; success copy reports registration only. Five source assertions added to `scripts/assert-b2g92-truthfulness.mjs`. **Status: SOURCE COPY REMEDIATED / ASSERTIONS AUTHORED / NOT EXECUTED.** Exact-candidate Node/TS/build/browser/live push validation remains open. This is the narrowly qualified B2G-9.2 reopen permitted by Session 443; other D-B2G-035 scope remains preserved.

---
## Session 443 — B2G-9.3 privacy/security/accessibility findings (2026-12-10)

| ID | Severity | Finding | Status / action |
|---|---|---|---|
| F9.3-001 | P1 Privacy | Onboarding fetches IPAPI city/region and stores signup_city/signup_region on signed-in profile; no visible consent/opt-out in inspected flow; privacy policy/provider/retention disclosure incomplete. | OPEN / UNVERIFIED; remove unless justified or add prior disclosure/choice, minimization, provider and retention/deletion plan; no live data action. |
| F9.3-002 | P1 Security | Admin PIN is plaintext localStorage + client comparison/sessionStorage unlock; bypassable; OwnerGate Supabase owner role is actual security boundary. UI copy implies PIN protects desk. | OPEN; label as convenience lock or remove; verify deployed owner auth/RLS separately. |
| F9.3-003 | P1 Privacy/Security | Push subscriptions retain endpoint, subscription keys, target slugs and timestamps; Edge function supports unsubscribe/delete but inspected UI lacks management action; no retention pruning/deletion-on-account-removal evident. | OPEN / UNVERIFIED; add accessible manage/remove path and reviewed retention/deletion lifecycle; no DB/schema change without approval. |
| F9.3-004 | P1 Privacy/Truthfulness | Privacy policy claims email connection syncs “this data” and data can be exported/deleted at any time via Dashboard/Settings/contact; onboarding upsert is a subset, student data remains local in inspected module; self-service controls not confirmed. | OPEN / PARTIAL; inventory sync and management routes, align policy, verify/implement controls. |
| F9.3-005 | P1 Truthfulness | PushSetup promises free alerts/“Never miss”; Edge function rejects news/reengage/test delivery with 503 push_delivery_disabled, only subscribe/heartbeat/unsubscribe supported. | OPEN / CONFIRMED SOURCE CONFLICT; correct copy/status; consider narrow B2G-9.2 reopen for concrete overclaim. |
| F9.3-006 | P2 Accessibility/Responsive | No 320/360/390px, keyboard, screen reader, contrast, 200% zoom, no-JS, physical Android checks. | NOT RUN; exact-candidate automated/manual QA required. |
| F9.3-007 | P2 Security/QA | Source hardening visible (OwnerGate, push body cap, endpoint host allowlist, Origin check, rate limit) but deployed RLS/function/config/logging/secret exposure not verified. | UNVERIFIED; inspect source and approved test environment only; no live probing. |

Session 443 report is evidence. B2G-9.3 remains OPEN / NOT ACCEPTED / NOT SEALED. P1s must be fixed or owner-dispositioned; unknowns cannot be marked PASS.

---
## Senior Session 442 — B2G-9.2 carry-forward qualifications / 9.3 entry gates (2026-12-10)

- Full inventory-driven truthfulness scan across all UI/data/content-state/freshness/source/officialness/exhaustiveness/offline/sync/saved-state claims remains incomplete. Qualified 9.2 seal does not represent exhaustive audit; narrowly reopen on concrete defect.
- Repository npm run check:b2g92-truthfulness was not executed in a full checkout. 12 checks are authored; fetched-source meta-checks and package registration were reviewed. Exact-candidate TypeScript/build/regression are NOT RUN; carry to 9.4.
- Browser/device/accessibility and live email/Supabase/service behavior NOT RUN.
- B2G-9.3 privacy/security entry gates: IPAPI-derived city/region lookup and Supabase profile persistence (purpose, disclosure/consent, minimization, third party, retention, deletion); admin PIN boundary; push subscription lifecycle/retention/deletion. No privacy clearance.
- Owner accepted B2G-9.2 qualified closure under D-B2G-035; these remain visible qualifications, not silently waived passes.

---
## Senior Session 438 — active blockers (2026-12-10)

### B2G-9.1
- **External independent senior review — OPEN:** Session 432 owner-performed second review is recorded, but the project acceptance gate still requires an external independent senior review. Obtain that review or an explicit owner-approved exception/waiver.
- **Final owner acceptance — OPEN:** qualified exit matrix is ready; B2G-9.1 remains NOT SEALED.
- **F07 #48 PSC JE identity — SOURCE-READY / OWNER DECISION REQUIRED:** PSC Advt. 09/2022 is Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination 2022, not SAE. Proposed rename/cycle packet exists; no canonical mutation.
- **F07 #37/#57 WBMSC — SOURCE-READY / OWNER DECISION REQUIRED:** Session 437 exact source capture; no cycle/post/role mutation.
- **Other source-ready held rows:** #1, #15, #17, #19, #21, #50 and #41 (outside 37-row denominator); no canonical mutation.
- **Current 37-row disposition:** 16 cycle-bound; 9 evidence-open (#18/#20/#22/#23/#24/#34/#35/#36/#46); 9 source-ready held (#1/#15/#17/#19/#21/#37/#48/#50/#57); 3 contradicted (#5/#40/#42).
- **Notice/PDF custody:** three filename/body mismatches; Purulia Memo 3158 memo/application/listing dates remain distinct; four additional Bankura official PDFs lack local byte hashes. WBMSC Session 437 portal PDF text was recovered, but raw bytes/SHA/Git blob were not retained; 09/2025 NKDA original remains unverified.
- D-B2G-032 remains exactly bounded to 35 approved rows; 24 held rows remain excluded.

### B2G-8.3 (cross-stream)
- Production signing key/pinned key and Cloudflare secret not configured; no production deployment authorized.
- Physical Android/browser offline lifecycle, multi-tab/update/rollback and real-device quota validation not performed.
- Allowlist-specific compressed transfer size and supported-device storage budget not measured.
- Release-wide snapshot atomicity not proven; current cache is lazy per-resource.
- Bounded owned-cache eviction/retry and post-write body/marker read-back not implemented/proven.
- B2G-8.4/8.5/8.6 remain sealed and must not be reopened. B2-F G-11 remains deferred.

---

## Senior Session 437 — remaining B2G-9.1 blockers (2026-12-09)

- **F07 #37 and #57 — SOURCE-READY / OWNER DECISION REQUIRED:** exact issuer-authored WBMSC Advertisement 12/2025 and 02/2026 PDF text is now captured. #37 is the Changrabandha SAE Civil cycle; #57 has a 02/2026 Computer Assistant cycle under 13 named Development Authorities. No cycle/post/role records were applied. The separate 09/2025 NKDA original remains unverified.
- **Current 37-row disposition:** 16 cycle-bound; 10 evidence-open; 8 source-ready held within the denominator; 3 contradicted/no-positive-role. #41 remains an additional source-ready held edge outside the denominator. The six earlier Session 429 held rows remain unapplied.
- **WBMSC PDF custody — QUALIFIED:** portal text for 12/2025 and 02/2026 was retrieved from exact Commission application-portal URLs, but raw PDF bytes were not retained; no SHA-256/Git blob values are claimed.
- **Authority identity — NO NEW ENTITIES:** all 13 Development Authorities in the 02/2026 ad map to existing authority records (10 exact names; three first-party UDMA spelling variants). No aliases or canonical authority mutations were made.
- **Post/role modelling — OPEN:** Computer Assistant is absent from the 348-post catalogue. The 12/2025 ad's SAE Civil scope must not be broadened to Electrical/Mechanical. Requiring-body text is not treated as appointing-authority proof; no employer/appointing edges are added.
- **Bankura PDF byte custody — OPEN:** two original DCPU notices (1342/DCPS/BNK and 1343/DCPS/BNK) and House Father UR/ST panel attachments were visually inspected but not downloaded into the runtime; no hashes are claimed.
- **Three filename/body mismatches** remain in the 13-PDF owner upload manifest; original filenames remain preserved for custody.
- **Purulia Memo 3158** remains a documented distinction: PDF body memo date 16-11-2026, application start 17-11-2026, source-page posted/listing date 19-11-2026. Keep all three distinct.
- **Residual semantic/source review** remains, including post-specific employer/appointing authority and unresolved source/identity rows.
- **Independent review:** owner-performed second review does not replace the required external independent senior review.
- **Overall:** B2G-9.1 remains IN PROGRESS / NOT SEALED; PR #28 remains OPEN / DRAFT / UNMERGED.

Session 437 source capture: `docs/b2g/B2G-9.1_WBMSC_SOURCE_CAPTURE_SESSION437_2026-12-09.csv`; owner packet: `docs/b2g/B2G-9.1_SESSION437_WBMSC_CYCLE_OWNER_DECISION_PACKET.md`; disposition: `docs/b2g/B2G-9.1_CURRENT_CYCLE_GAP_DISPOSITION_SESSION437_2026-12-09.csv`. Validator now checks the new source capture and 16/10/8/3 counts; exact push 48372783709 and PR 48372803193 PASS at code candidate 7863a83c7b58534da9ce717670a6834883187c72 (contract PASS; B2G-1 24 checks / 6 warnings / 0 failures; B2G-9.1 validator PASS; Jobs build 688 pages / 732 sitemap URLs). Later descendants are documentation-only through head current PR #28 head at handoff (retrieve exact SHA from PR metadata; all descendants after tested code candidate are project-control/report-only).

---

## Senior Session 434 — remaining B2G-9.1 blockers (2026-12-09)

- **House Father panel scope — RESOLVED AT SOURCE LEVEL:** Bankura's official Counsellor/House Father panel page lists separate House Father UR and ST PDFs; both were visually inspected. Each shows four candidates, one selected and three empanelled, valid up to 08-02-2028. The original 1343/DCPS/BNK notice confirms House Father has two posts (ST-1, UR-1). The two attachment bytes have not been retrieved or hashed.
- **Additional PDF byte custody — OPEN:** two original four-page notices (1342/DCPS/BNK and 1343/DCPS/BNK) and the two House Father UR/ST one-page attachments were visually inspected from official Bankura pages but not downloaded into the runtime. No SHA-256 or Git blob values are claimed for these four PDFs. The 13 owner-uploaded PDFs remain byte/hash matched.
- **DCPU memo prefix — CORRECTED:** official Bankura pages and PDF images show 1342/DCPS/BNK and 1343/DCPS/BNK, both dated 11-12-2025. The earlier DPCS transcription is corrected in the lineage and custody manifest.
- **Three filename/body mismatches** remain in the 13-PDF owner upload manifest; the original names are preserved for custody, and body identity controls evidence mapping.
- **Purulia Memo 3158** remains a documented listing/body discrepancy: PDF body memo date 16-11-2026, application start 17-11-2026, source-page posted date 19-11-2026. Keep all three distinct.
- **12 evidence-open F07 cycle gaps** remain; 16/37 cycle-bound, 3 contradicted/no-positive-role, 6 source-ready held within the denominator, 12 evidence-open; #41 is source-ready outside the denominator.
- **Six source-ready held F07 edges** (#1/#15/#17/#19/#21/#50) remain unapplied; #41 is the additional held row outside the denominator. KPS #30/#31 remain held pending a canonical historical WBSSC entity and separate owner approval.
- **Independent review:** owner-performed second review is not an external independent senior review.
- **Residual semantic/source gaps:** MVI detailed 2024 scheme/confirmed occurrence; Miscellaneous Services post-specific employer/appointing authority; WBHRB host provenance; WBMSC original binary advertisements and post-specific appointment mappings.

Session 434 source capture: `docs/b2g/B2G-9.1_BANKURA_DCPU_NOTICE_AND_PANEL_SOURCE_CAPTURE_SESSION434_2026-12-09.csv` (6 rows / 17 columns). Final candidate `dfc85a40b96297f0500fe56e95df760327731285` passed push 48355302124 and PR 48355322868; all workflow stages passed. B2G-1 24 checks/6 warnings/0 failures; B2G-9.1 validator PASS; Jobs build 688 pages/732 sitemap URLs. The intervening comment-escaping failure was corrected; no outstanding CI blocker remains.

---

## Senior Session 433 — remaining B2G-9.1 blockers (2026-12-09)

- **KPS acronym conflict — RESOLVED:** owner confirms repository `kps` means Krishi Prayukti Sahayak and is distinct from the WBPRB KPS examination. Do not apply WBPRB authority, police cycle, post or syllabus data to this row. Existing WBSSC-conducted / WBPSC-finalized evidence remains. The remaining detailed 2016 subject/scheme gap is separate and still open. F07 #30/#31 remain held: #30 requires a canonical historical WBSSC entity and separately approved successor-finalising role; #31's PSC alias/duplicate-edge action is coupled to that change.
- **12 evidence-open F07 cycle gaps** remain; historical 37-row disposition is 16 cycle-bound, 3 contradicted, 6 source-ready held and 12 evidence-open. #41 is source-ready outside the denominator.
- **Six source-ready held F07 edges** (#1/#15/#17/#19/#21/#50) remain unapplied within the 37-row denominator; #41 is the additional held row outside it. No new owner approval for these rows was given in Session 433.
- **House Father panel evidence remains missing:** the uploaded Counsellor PDF body does not include a House Father panel. Recover the correct issuer document or retain the edge unbound.
- **Notice body alignment remains partial:** three uploaded filenames do not match PDF bodies; Purulia Memo 3158 body date 16-11-2026, application start 17-11-2026 and source-page publication 19-11-2026 remain distinct.
- **Independent review:** owner-performed second review is received, but it is not an external independent senior review.
- **Residual source/semantic gaps:** MVI detailed 2024 scheme/confirmed occurrence; Miscellaneous Services post-specific employer/appointing authority; WBHRB domain cross-link; WBMSC original binary advertisements and post-specific appointment mappings; other 12 F07 evidence-open cycle gaps.

Validator repair: exact push run 48351230910 and PR run 48351249358 SUCCESS at `ab880bb35e514f372343d69b55ac7d10dc21032e`; 24 B2G-1 checks / 6 warnings / 0 failures; Jobs build 688 pages / 732 sitemap URLs. This is source/audit integrity, not complete semantic acceptance or runtime proof.

---

## Senior Session 432 — remaining B2G-9.1 blockers (2026-12-09)

- **12 evidence-open F07 cycle gaps** remain; historical 37-row disposition is 16 cycle-bound, 3 contradicted, 6 source-ready held and 12 evidence-open. #41 is source-ready outside the denominator.
- **Seven held F07 edges** (#1/#15/#17/#19/#21/#41/#50) remain source-ready; no additional held-edge canonical changes are authorized by the owner review notes.
- **Notice PDF body alignment is partial:** all seven files are retrieved and archive/branch hash parity passes, but three filenames mismatch their bodies; the “Counsellor and House Father” source PDF only identifies Counsellor; Purulia Memo 3158 body date (16-11-2026) contradicts existing memo metadata (26-11-2026). PDF application start is 17-11-2026; existing 19-11-2026 is source-page posted/listing date, not application start. Keep the fields separate.
- **Panel memo metadata:** Bankura panel bodies disclose Memo 1342/DPCS/BNK and 1343/DPCS/BNK, both dated 11-12-2025; current lineage memo fields are blank. Panel expiry 08-02-2028 is explicit; effective start is not explicit in the PDF.
- **KPS owner-review conflict:** repository kps is Krishi Prayukti Sahayak; PSC recommendation says WBSSC conducted and WBPSC finalized. Owner note assigns KPS to WBPRB; clarification required before any role change.
- **MVI:** Technical 18/2024 and Non-Technical 17/2024 must remain separate. Official notices found are indicative; detailed 2024 scheme and confirmed occurrence not located. Use explicit not-published/not-confirmed status rather than guessed data.
- **ICDS:** direct recruitment 08/2019 scheme recovered; keep separate from AWW/Case Worker promotion selection under Notification 1128-SW/O/3E-16/15.
- **Miscellaneous Services:** Advt. 13/2024 lists 19 posts and says vacancies will be announced later; no post-specific appointing authority mapping in the ad. Do not emit post/employer/appointment edges until individually sourced.
- **Forest:** WBFS and WBSFS are separate services; distinct post mappings must be retained (WBFS/Assistant Divisional Forest Officer vs WBSFS/Forest Ranger), not collapsed into a generic post.
- **HRB host provenance:** hrb.wb.gov.in is an issuer-owned historical host candidate per owner-supplied signed Board document; wbhealthprotal.org currently self-asserts official status but no government cross-link/redirect was found; wbhrb.in remains unverified.
- **WBMSC 2025 original binary ads:** owner supplied direct URLs for 09/2025 and 12/2025; official binary fetch unavailable in this pass. Continue post-specific employer/appointing-authority mapping.
- **Independent review distinction:** owner second-review input is received per owner instruction; no external independent senior review is claimed.
- **CI scope:** existing workflow validates source snapshot/audit integrity only; it does not establish every source fact or application runtime.

No canonical data mutation, alias merge, role change, cycle addition, post/employer/appointing-authority edge change, PR merge or deployment in Session 432. PR #28 remains OPEN/DRAFT/UNMERGED.

---

## Senior Session 425 — remaining B2G-9.1 blockers (2026-12-09)

- **37 exact-cycle/notice gaps:** mapped one-to-one in a 37-row candidate ledger; canonical cycle IDs/authority links remain unbound.
- **Owner decision:** 59-row F07 role proposal has exact JSON pointers and readiness classification; 35 rows are ready for owner decision, 24 remain held. No canonical action applied.
- **Partial source adjudication:** 147 LOW-confidence and 95 lexical-only rows have review coverage, but partial/unresolved evidence remains.
- **PDF custody:** seven vacancy notice PDF bodies and SHA-256 hashes remain unverified; official CDN retrieval was attempted but unavailable through current access.
- **Independent review:** no second human reviewer.
- **CI scope:** exact snapshot/audit integrity only; not full application runtime or independent source-truth adjudication.

---

## Senior Session 424 — remaining B2G-9.1 blockers (2026-12-09)

- **37 F07 exact-cycle/notice gaps** remain. Session 424 added exact cycle candidates for PSC Fire Operator 2018, Forest Service 2018, WBPRB 2019/2023/2024, PSC 2023/2024 and other families, but no canonical cycle IDs or cycle-authority links are created.
- **Remaining low-confidence source work:** 61 of the original 147 LOW-confidence semantic rows remain untouched in Session 424; 46 of the 95 lexical-only exam-post rows remain untouched.
- **WBPRB post boundaries:** Fire Engine Operator-cum-Driver, Leading Fireman and Station Officer (Fire), and Probation-cum-After Care Officer need exact issuer/appointing-authority evidence.
- **WBBPE/WBSSC boundary:** Headmaster/Headmistress and Librarian replacement issuers remain unresolved; five mismatch candidates need exact row-level canonical proposals.
- **Formflix role correction:** official High Court 2024 LDA notice establishes Formflix as e-admit-card portal. Canonical `conducting` role needs owner-approved correction to portal role for bounded cycle; no mutation applied.
- **Municipal and utility cycles:** WBMSC first-party main-domain advertisement originals remain outstanding; power-OE/JE families remain composite across WBSEDCL/WBSETCL and require exact cycle splitting.
- **Notice PDFs:** seven vacancy notice PDF bodies/hashes not verified.
- **Independent review:** no second human reviewer.
- **Canonical remediation:** 53 alias duplicates, 36 contradiction/scope candidates, 10 eligibility relation-type candidates and F07 role errors remain proposal-only pending explicit owner approval.
- **CI scope:** Actions validates exact snapshot and audit artifacts only; it does not establish every source truth or application runtime.

---

## Senior Session 423 — remaining B2G-9.1 exit blockers (2026-12-09)

- **37 F07 cycle/notice gaps:** exact issuer notice/cycle binding remains open. Session 423 improved statutory context for #5 but did not reduce the 37/59 denominator.
- **WEBCSC original notices:** official webcsc.org copies of Advt. 01/2025 and 02/2025 and exact bank/post/cycle scope remain unrecovered. Co-operation Department Rules 104A–106/152 support statutory remit only.
- **525-edge semantic closure:** all rows have triage and proposal records, but 147 are LOW confidence; 95 exam-post records are lexical-only; 320 proposal rows remain scoped source-review (candidate classes overlap the semantic confidence population). Exact primary-source adjudication remains required.
- **Canonical relation/identity corrections:** 53 alias duplicates and 36 contradiction/scope candidates are proposal-only. Owner approval is required before any alias, relation, relation-type or identity mutation; no canonical changes performed.
- **Notice PDFs:** seven notice-vacancy rows pass metadata checks, but PDF body review and SHA-256 capture are outstanding.
- **Independent review:** no second human review has occurred.
- **CI scope:** exact snapshot/audit-integrity workflow passes; it does not replace primary-source verification, application build/runtime, accessibility/security or independent review.

---

## Senior Session 422 — cooperative and health-board evidence (2026-12-09)

- **WBMSC / co-operative family:** Official UDMA Order 127(Law) scopes WBMSC recruitment to ULBs, Development Authorities and UDMA organisations. Issuer-authored WEBCSC Advt. 01/2025 and 02/2025 copies identify co-operative-bank/society recruitment. Copies are third-party-hosted; official webcsc.org originals and exact bank/post/cycle mapping remain outstanding. F07 #5 remains contradicted/composite; no canonical replacement.
- **HRB historical host:** Current Board site states wbhealthprotal.org is its only official website. Six post families have official archive advertisements, but hrb.wb.gov.in alias/redirect provenance remains unproven. wbhrb.in remains unresolved. No host merge.
- **F07 cycle gaps:** 37/59 exact-cycle/notice-unbound remain. Session 422 did not reduce the denominator.

---

## Senior Session 421 — semantic reconciliation exceptions (2026-12-09)

- **Legacy relation semantics remain partially unverified:** 525 rows now have triage dispositions, but the 95 exam-post lexical matches and many authority-post associations lack exact per-cycle source evidence. Do not treat the inventory as acceptance.
- **Alias duplication:** 46 PSC legacy-host pairs and 7 WBSSC old-host pairs duplicate current-host identities. Preserve legacy evidence; no canonical alias/edge mutation approved.
- **High-confidence relation contradictions:** 12 DLSA/WBSLSA-to-Panchayat edges (P&RD identifies DLSCs), two WBERC-to-utility edges (utility employers are WBSETCL/WBSEDCL), eight non-Group-D WBGDRB edges and two WBSSC post-family edges. Record remediation proposals; do not delete/replace without approved canonical change.
- **Role/portal ambiguity:** Formflix and WBPRMS are application portals for bounded workflows, not generic employers or exam-conducting bodies. PSC/PRB/WBMSC/WEBCSC/WBCSC/HRB links require exact cycle and role scope.
- **F07 exact-cycle gap:** 37 of 59 exam-authority edges remain unbound to exact cycle/notice. The 525-edge inventory does not reduce this denominator.
- **Source-level gap:** PDF body/hash verification remains outstanding for the seven notice-vacancy records.

---

## Session 420 — B2G-9.1 notice-vacancy lineage qualifications

- **PDF-level evidence not complete:** all seven official Bankura/Purulia district notice pages were located and their listed titles/memo/date windows align with committed source URLs. The direct CDN PDF opens failed in this retrieval session; no document-body review or SHA-256 capture was completed. Preserve this qualification.
- **Notice/vacancy kind taxonomy — RESOLVED:** `notices.kind=recruitment` classifies the notice document, while `vacancy.kind=application-window` classifies the vacancy listing/detail type. `app/jobs/_gen/build.mjs` explicitly uses the latter for application-window sections/status. The four recruitment-to-application-window mappings are expected; no normalisation is needed.
- **Shared notice slug:** the two Purulia CMOH records share `notice_slug` but have distinct `notice_key`, memo, source URL and vacancy IDs. Existing relation keys disambiguate them; tests/contract should protect this.
- **No vacancy-post lineage:** all seven vacancy objects have empty `posts`; `vacancy_post` remains empty. Do not synthesize joins without exact post-level evidence.

---

## Session 419 — B2G-9.1 source and semantic-review blockers

- **WBMSC primary notice provenance:** MKDA Advertisement 17/2025 and prior municipal SAE/FSO/Mazdoor/Junior Assistant copies remain third-party-hosted. The official 2019 Development Authority rules support the general WBMSC route for Development Authority SAE roles but do not replace the missing first-party exact-cycle PDF or prove KMC/ULB-specific cycles. Required: official WBMSC archive/PDF or a first-party issuer/UDMA locator with exact advertisement identity.
- **PSC SAE family:** F07 #48 remains unresolved. PSC Advt. 09/2022 is Junior Engineer, not SAE; no first-party SAE-labelled notice was recovered. Required: exact official PSC SAE notice/result/rules or an evidence-backed disposition; do not infer from acronym.
- **Legacy edge semantics:** 525 authority-post/exam-post rows now pass structural endpoint/uniqueness checks only. Every pair still needs evidence-backed semantic scope review; no blanket promotion from structural validity.
- **Notice-vacancy lineage:** seven existing notice-vacancy links require exact source/notice/vacancy lineage review. Vacancy-post remains empty; do not synthesize joins.

---

## Session 391 — B2G-9.0 technical gate qualifications (2026-12-09)

- 9.0 inventory gate is technically complete and ready for owner acceptance. **No current blocker to inventory completion.** 9.1 remains gated pending owner disposition.
- Qualification: exact Next static export per-path inventory is not retained in the repo; only the prior exact-CI aggregate (2,024 HTML) is recorded. The 44 app URLs are mapped to source patterns/expected export paths and exact allowlist; individual rendered/HTTP success is not claimed.
- No 9.0 tests or runtime/browser/device/HTTP/accessibility/privacy/security checks were run. All surfaces have a Senior B2G-9.4 test owner; actual tests are downstream.
- Follow-up findings: TestPlayer autosave wording vs component-state answers (9.2); onboarding IP city/region request and privacy disclosure (9.3); admin local PIN vs server owner gate (9.3); push subscription retention/unsubscribe/account mapping (9.3); device-local progress/preferences and delete/reset disclosures (9.3); Jobs no-JS search limitation and static freshness semantics (9.2/9.3).
- 38 Life Engine routes are intentionally excluded from Jobs sitemap by `feeds.mjs`; `/desk` is intentionally unlinked owner shortcut; LearnJourney JSON endpoint has a mapped consumer. No confirmed orphan component.
- Report: session-reports/SESSION-2026-12-09-391-senior-B2G9-0-complete-product-surface-traceability-inventory.md.

---

## Session 390 — B2G-9.0 inventory carry-forward (2026-12-09)

- **B2G-9.0 exit remains OPEN:** source entry inventory is 37 page files + one JSON route handler; 44 non-Jobs sitemap routes still need exact Next build-output reconciliation; dynamic concrete route params and all visible component consumers remain incomplete.
- **Search/detail:** search index target existence passes (662 rows, 0 missing) and Jobs sitemap target existence passes (688/688), but search result semantics/aliases and detail-source/freshness provenance are not fully reviewed. Four register records share one route by design; seven notice fragments map to vacancy detail.
- **State/privacy:** 12 client state surfaces mapped. Complete storage API read/write/reset/delete caller audit and privacy-policy crosswalk remain open. Onboarding optionally requests city/region from ipapi.co during signed-in profile sync; privacy/consent disposition pending.
- **Truthfulness candidate for B2G-9.2:** TestPlayer copy says answers auto-save as tapped, but inspected source only persists result history after submission; in-progress answers appear to be component state only. Must be independently reconciled and explicitly dispositioned before truthfulness closure; no fix in 9.0 inventory.
- **PWA boundary:** worker remains network-only; LiveBoard's 60-second sessionStorage snapshot is not offline content; no Cache Storage content reads/writes.
- B2G-9.0 remains IN PROGRESS / INVENTORY PARTIAL; 9.1 gated. B2G-8.6 qualified seal D-B2G-030 stands; B2G-8 overall and M5 remain unaccepted; B2-F G-11 deferred; M6 ineligible.
- Report: session-reports/SESSION-2026-12-09-390-senior-B2G9-0-client-state-and-persistence-inventory.md.

---

## Session 386 disposition — B2G-8.6 accepted qualifications and B2G-9.0 entry (2026-12-09)

- **Closed for 8.6 acceptance:** exact automated CI and static artifact audit; run 48237461428 passed all 14 steps and 62/62 explicit tests.
- **Carry-forward / NOT RUN:** no-JS browser; fresh browser CWV/HTTP/network and resource/memory/storage measurements; Android/browser install/standalone; rendered accessibility/zoom/keyboard/screen-reader/contrast; offline/API retry/input preservation/storage/SW lifecycle/multi-tab/push/deep-link. Admin JS chunk remains a performance warning.
- **B2G-9.0 entry:** product-surface inventory/traceability is now authorized. No identity/cycle/relation adjudication or canonical-data changes in 9.0.
- B2G-8 overall, M5 and M6 statuses unchanged; B2-F G-11 remains deferred. PR #25/#26 remain draft/unmerged; no deployment/cache enablement/DB/auth/secrets/billing.

---

## Senior Session 385 — remaining B2G-8.6 qualifications (2026-12-09)

Automated technical blockers are cleared on exact candidate 7b0470b (run 48237461428 SUCCESS, all steps 1–14 pass). Remaining items are qualifications / owner disposition, not hidden CI failures:

- No-JavaScript browser execution/rendered fallback remains NOT RUN.
- Fresh browser CWV/LCP/CLS, HTTP waterfall, third-party requests, image/font transfer, decoded-memory and device-storage evidence remains NOT RUN; historical baseline dated 2026-11-20.
- Physical Android/browser installability/standalone launch, rendered zoom/accessibility, keyboard/screen reader/computed contrast, offline/API retry, storage, worker lifecycle/multi-tab, push/deep-link remain NOT RUN (carry from 8.5 D-B2G-029).
- Admin JS bundle warning: 1,911,989 raw / 773,993 gzip / 692,283 Brotli; existing bundle gate passes with WARN(admin) 1,867 KB. Keep visible for follow-up performance work.
- B2G-8.6 awaits explicit owner acceptance. No PR merge or B2G-8 overall seal authorized by this technical completion.

---

## Session 384 — current rerun status

- Stale B2G-8.3 offline notice expectation corrected in test-only commit 7b0470b. Current exact run 48237461428: setup/npm ci/TypeScript PASS, build IN_PROGRESS, later gates pending.
- Previous run 48237067468 had full build/route/bundle/audit passes (2,024 HTML, 67 JS, 1 CSS, 0 missing refs) but failed one stale wording assertion (5/6); later suites skipped. Rerun exact candidate before counting inherited suite passes.
- No-JS browser and fresh CWV/HTTP evidence NOT RUN; 8.5 manual qualifications carry.

---

## Session 384 addendum — B2G-8.3 stale assertion

- Run 48237067468 passed build, route/bank, bundle, audit fixture and full static artifact audit (2,024 HTML routes, 67 JS chunks, 1 CSS, 0 missing references).
- Workflow stopped at B2G-8.3 suite: 5/6 pass; one test still expected old PwaSetup offline notice wording. Runtime copy is truthful and no longer uses that old string. Test updated to current copy in commit 7b0470b.
- Network UX, AdminEditors and installability suites were skipped, not passed. Await exact rerun.
- Performance warning: admin JS chunk 1,911,989 raw / 773,993 gzip; admin.html referenced estimate 1,021,796 gzip. Bundle gate passed; no browser CWV measured.

---

## Senior Session 384 — B2G-8.6 blocker update (2026-12-09)

- Current exact run 48237067468, candidate `e6ff51bbeee51e9c06da8d260a5c58a5664c2e19`: build IN_PROGRESS after setup/npm ci/TypeScript PASS; audit and inherited suites pending.
- Intermediate run 48236783051 passed fixture regression but audit was cancelled when Brotli quality 5 optimization was pushed; inherited suites skipped. Prior run 48234137643 cancelled during earlier audit.
- Audit v2 now memoizes shared assets, separates inline JS from external JS totals, fixes Brotli quality 5 and emits full generated HTML inventory. Await exact run output before acceptance.
- No-JS browser execution and fresh CWV/HTTP waterfall remain NOT RUN. 8.5 manual qualifications remain NOT RUN.
- Historical 37 source entries / 13 named smoke paths are distinct; full generated HTML count is pending exact build audit.

---

## Session 383 audit metric finding — 2026-12-09

- **Per-route combined-size estimate has a source-level double count:** inline JavaScript is already included in HTML raw/gzip and is added again to JS totals before calculating `totalReferencedRaw/Gzip`. Global HTML and external JS/CSS inventory totals are not affected by this specific issue. Treat per-route combined totals as PROVISIONAL until corrected and regression-tested after run 48234137643 reaches terminal status. Do not cancel or mutate the current run.

---

## Senior Session 383 — B2G-8.6 blocker update (2026-12-09)

- **Exact CI still running:** run 48234137643; steps 1–8 PASS, step 9 audit IN_PROGRESS, steps 10–13 PENDING. Do not claim a terminal pass/fail.
- **Potential static-audit runtime bottleneck:** per-route loop recompresses/re-hashes shared JS/CSS. This is a hypothesis only; allow the 40-minute job timeout before changing code. If it times out, memoize per-file measurements without reducing coverage.
- **Generated-route denominator OPEN:** 37 source entries are documented from Sessions 344/355; only 13 named export paths are checked by current script. Full generated HTML reconciliation still required.
- **No-JS execution NOT RUN:** source/HTML inspection cannot prove no-JavaScript usability.
- **Fresh browser performance NOT RUN:** no current CWV/HTTP waterfall/third-party request evidence; committed baseline dates 2026-11-20.
- **Carry-forward NOT RUN:** B2G-8.5 Android/browser, accessibility/zoom/keyboard/screen reader, offline/API retry, storage, worker lifecycle, push/deep-link and no-JS checks.

---

## Senior Session 382 — B2G-8.6 blocker status (2026-12-09)

- **Exact CI not terminal:** run 48234137643 still IN_PROGRESS. Steps 1–8 PASS; static audit step 9 IN_PROGRESS; inherited regression steps 10–13 PENDING. Do not treat as a failure or a pass until terminal.
- **Fresh browser performance baseline OPEN:** both committed metrics are dated 2026-11-20; assert-perf does not measure the current build or actual third-party requests.
- **Static audit metrics PENDING:** code reviewed; it measures HTML/JS/CSS compression and discovered local JS/CSS references, not browser/network/device performance or images/fonts. Await exact run output.
- **Route denominator OPEN:** existing check validates 13 named routes; complete generated HTML route count and coverage still need reconciliation.
- **No-JS/freshness/privacy review OPEN:** source review started; no browser execution.
- **Carry-forward from 8.5 — NOT RUN:** Android/browser install/standalone, rendered zoom/reflow/safe-area, keyboard/focus, TalkBack/desktop reader, computed contrast, offline/API retry/input preservation, storage, worker lifecycle/multi-tab, push/deep-link and no-JS checks.
- PR #26 OPEN/DRAFT/UNMERGED; PR #25 OPEN/DRAFT/UNMERGED. B2G-8.6 IN PROGRESS/NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Senior Session 381 — B2G-8.6 initial blockers and evidence gaps (2026-12-09)

- **Fresh browser performance baseline OPEN:** `PERF_BASELINE.json` and `PERF_M2B_LOCAL.json` measurements are dated 2026-11-20. Existing `assert-perf.mjs` reads committed measurements and supplies an empty third-party list; it is not a current network/browser measurement. Do not claim current LCP/CLS/third-party request results from it.
- **Static export audit ADDED / CI PENDING:** deterministic exact-build inventory now measures HTML/JS/CSS raw, gzip and Brotli, SHA-256 and missing local JS/CSS references. This does not measure HTTP transfer, runtime decode/memory, LCP/CLS or device quotas.
- **Route/bundle checks:** existing `check:routes` checks 13 named static routes and question-bank integrity; `check:bundle` checks top 8 JS raw chunks and practice HTML. Full route denominator and coverage need review in 8.6.
- **Cache/offline boundary:** current worker has no fetch handler or Cache Storage content reads/writes; it only deletes the exact legacy namespace at activation and preserves push. No offline resource allowlist or cache-versioned content pipeline exists. This is intentional fail-closed safety; do not implement cache writes under 8.6 without separate owner approval.
- **Service-worker transition regression:** test now checks activation rejection when exact legacy-cache deletion fails; exact CI run 48234137643 pending at checkpoint.
- **Carry-forward from 8.5 — NOT RUN:** Android/browser install/standalone, rendered zoom/reflow/safe-area, keyboard/focus, TalkBack/desktop reader, computed contrast, offline/API retry/input preservation, storage, worker lifecycle/multi-tab, push/deep-link and no-JS manual tests.
- PR #26 OPEN/DRAFT/UNMERGED; PR #25 OPEN/DRAFT/UNMERGED. No production/deployment/DB/schema/RLS/auth/secrets/billing changes. B2G-8.6 IN PROGRESS/NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Senior Session 380 — B2G-8.5 qualified closure and 8.6 handoff (2026-12-09)

- **B2G-8.5 closure decision:** OWNER ACCEPTED / SEALED WITH QUALIFICATIONS under D-B2G-029, based on exact successful source/CI evidence and the owner's explicit instruction to proceed. This does not waive or pass the manual matrix.
- **Carried qualifications — NOT RUN:** physical Android/browser installability and standalone launch; rendered landscape/large-text/200% zoom/safe-area/notice overlap; keyboard/focus; TalkBack/desktop screen reader; computed contrast; offline/API failure/reconnect/retry/input preservation; storage/clear-data/reinstall; service-worker lifecycle/multi-tab; push/deep-link; no-JS routes. These remain visible for later B2G-8 and product closeout; execute where feasible during 8.6 or retain as NOT RUN.
- Exact CI blocker CLOSED: Actions run 48232456888 SUCCESS at `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`; 10 focused source assertions, inherited suites, TypeScript, production build and repository assertions PASS.
- **Next active work:** B2G-8.6 performance/integrity/regression. Entry is owner-authorized by this qualified 8.5 close; exact-SHA baseline, route/offline asset completeness, version transitions, no-JS fallback, bundle/asset budgets, performance and regression checks remain to be scoped and executed.
- PR #25 OPEN/DRAFT/UNMERGED; no merge/deployment/production/DB/schema/RLS/auth/secrets/billing action. B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Senior Session 379 — B2G-8.5 current blockers (2026-12-09)

- **Layout source remediation:** install prompt max-height now accounts for measured notice-stack height and top/bottom safe-area insets; no-notice fallback accounts for bottom safe area. Source regression assertions added.
- **Exact CI blocker CLOSED for source candidate:** run `48232456888` SUCCESS at `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`; 10 B2G-8.5 source tests, inherited network UX/AdminEditors suites, TypeScript, production build and repository assertions PASS. Manual device/browser gates remain open.
- **Still NOT RUN:** actual Android/browser install UI and standalone launch; narrow/landscape/large text/200% zoom/safe-area rendered layout; concurrent banner/install prompt overlap; keyboard/focus; TalkBack/desktop screen reader; computed contrast; offline/API failure/reconnect/retry/input preservation; storage/clear/reinstall; service-worker lifecycle/multi-tab; push/deep-link; no-JS routes.
- **Disposition:** PR #25 OPEN/DRAFT/UNMERGED; B2G-8.5 IN PROGRESS/NOT SEALED. B2G-8.4 qualified seal preserved; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Senior Session 367 — B2G-8.4 TestsEditor request-order update (2026-12-09)

- **Source remediation:** attached-question reads now have independent error state and generation guards; stale responses after test selection changes/unmount are ignored.
- Added a source-contract assertion for the selected-test request lifecycle and retry wiring.
- Candidate `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766` has **no exact-candidate Actions run discoverable yet**; focused tests, TypeScript and build are PENDING. Session 366 CI success does not validate this later candidate.
- **Still OPEN:** rendered React/browser delayed-response tests; safe non-production API fault injection; durable storage orphan recovery; native Bengali/Hindi review; offline/reconnect and service-worker lifecycle; B2G-8.5 device/accessibility; B2G-8.6 performance/regression; dependency vulnerability triage (8 reported previously).
- No live DB/schema/RLS/auth/secrets/billing/production deployment/merge actions. PR #24 OPEN/DRAFT/UNMERGED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. B2G-8.4 remains IN PROGRESS / NOT SEALED.

## Senior Session 366 — B2G-8.4 nested editor retry-order update (2026-12-09)

- **Source defect remediated:** manual chapter/lesson retry requests now share generation guards with selection effects, check captured subject/chapter IDs after awaits, and are invalidated by effect cleanup/unmount.
- **Automated gate PASS at exact code/test SHA** `e3821d1d72e25ecdaa1d4062ff22c58dbc566261`; Actions run `48146684143` SUCCESS: network UX 28/28, AdminEditors 15/15, TypeScript, production build, 1,300/1,300 pages and repository assertions PASS.
- **Still OPEN:** rendered delayed-response React/browser validation; safe non-production API fault injection; durable orphan-storage cleanup/recovery; native Bengali/Hindi review; browser offline/reconnect and service-worker update/multi-tab validation; B2G-8.5 Android/browser/installability/accessibility; B2G-8.6 performance/regression.
- Dependency install reports 8 vulnerabilities (1 moderate, 7 high); no uncontrolled dependency upgrades. No production DB/schema/RLS/auth/secrets/billing/deployment/merge actions.
- B2G-8.4 remains IN PROGRESS / NOT SEALED; PR #24 OPEN/DRAFT/UNMERGED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Senior Session 364 — B2G-8.4 AdminEditors initial-load correction (2026-12-09)

- Five editor empty-state conditions were missing their initial `loaded` gate. The UI could transiently announce no rows before its first request completed. Corrected all five; verified seven total `EmptyNotice` conditions now require `loaded` or selected-chapter `lessonsLoaded`.
- Regression test enumerates all seven conditions. Exact Actions run #183 (`48137696265`) SUCCESS on `be21011aac728b46a4f9d3748a5a89369564f220`: network 28/28, AdminEditors 12/12, TypeScript, production build, 1,300/1,300 static pages and repository assertions PASS.
- **Still OPEN:** actual rendered React interactions and browser/API fault injection; nested subject/chapter request ordering and shared load-error behavior; native Bengali/Hindi content review; durable orphan-storage cleanup recovery; Android/browser installability/accessibility; performance/regression. No live Supabase writes or production tests.
- PR #24 remains OPEN / DRAFT / UNMERGED. B2G-8.4 remains IN PROGRESS / NOT SEALED. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## B2G-8.4 — Session 361 status and remaining blockers

- **Automated source/build gate: PASS at exact HEAD `649f168ae98c02821116170ffd955817afe3c5e2`.** Push run 48125440377 and PR run 48125455507 focused-and-build jobs SUCCESS: 28/28 tests, TypeScript, production build, 1,300/1,300 static pages and repository assertions PASS.
- **Newly hardened:** PushSetup operation-specific heartbeat/subscription failures, retry and duplicate POST guards; login OTP and OwnerGate auth unavailable/denied states; stale live-data disclosure and refresh announcements; LiveBoard strict DB/feed errors and retained stale data; manifest/shard cache eviction and retries for mock series; static-only disclosure when live supplements fail; admin question-bank count retry; Practice result duplicate-write guard; PWA registration/update failure retry.
- **Still OPEN:** AdminEditors nested create/update/import/delete action inventory, busy/disabled state, duplicate mutation guard, failure retention and retry semantics. OwnerGate/admin count improvements do not close all editor child actions.
- Native Bengali/Hindi copy review requires genuine native reviewer evidence.
- No live API fault injection, browser online-with-failed-request, offline/reconnect, service-worker update/waiting/multi-tab, no-JS, component/E2E or device runtime validation.
- B2G-8.5 Android/browser/installability/accessibility checks and B2G-8.6 performance checks remain downstream and unperformed.
- `npm ci` reports 8 vulnerabilities (1 moderate, 7 high); separate triage required.
- PR #23 remains OPEN/DRAFT/UNMERGED. B2G-8.4 NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. Worker remains network-only, with no Cache Storage reads/writes.

## B2G-8.4 — Session 360 status and remaining blockers

- **Automated source/build gate: PASS at exact HEAD `fbf0e5cd33e1db0a7a61884c2f98c155db44e9aa`.** Actions run 48118871169 (run 56): 17/17 focused source-contract tests, TypeScript no-emit, production build and 1,300/1,300 static pages PASS.
- **Implemented source areas:** truthful PWA offline live-region copy; daily quiz failure/retry with mounted-session IST date pin; practice cache-claim correction; live exam/test failure-vs-missing and same-slug retry; owner resources, DbPublic and LiveStrips strict read/error/retry states; syllabus and BlueprintInspector retry; LearnJourney retry; LiveBoard fallback/session-snapshot provenance; strict livepool error propagation; onboarding local-save vs remote-sync outcome and duplicate finish guard; DbExamExtras null render guard.
- **Still OPEN:** nested child/form and route-local inventory; stale-data labeling on failed refresh; all mutation/duplicate-submit and focus/busy/status behavior; final PushSetup heartbeat/subscription operation-specific feedback review; native Bengali/Hindi copy review; live browser/service-worker update/multi-tab tests; B2G-8.5 Android/browser/installability/keyboard/screen-reader/contrast/200% zoom/reflow/reduced-motion gates; B2G-8.6 performance/regression gates.
- Static source tests are not runtime/component/E2E evidence. No manual/browser/device test was performed.
- `npm ci` reported 8 dependency vulnerabilities (1 moderate, 7 high); triage separately.
- PR #23 remains OPEN/DRAFT/UNMERGED. Do not merge/deploy. B2G-8.4 NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. Worker stays network-only; no Cache Storage reads/writes.

### B2G-8.4 — Session 355 route-level audit addendum

- 37/37 route entry files enumerated; nested child/form retry semantics remain OPEN.
- /exams/live and /tests/live map request failure to missing/unpublished; /daily-quiz maps sampler rejection to empty questions; /practice copy suggests device cache/offline availability despite network-only SW; /resources lacks catch for published resource fetch; /syllabus-prototype has no retry.
- See B2G-8.4 contract §9. Implementation must preserve route/input state and distinguish empty from unavailable.

### B2G-8.4 — Session 355 shared-component audit addendum

- LiveBoard can fall back to SYSTEM_ITEMS after live DB/feed failure; UI must distinguish fallback/static data from live updates. Its 60-second sessionStorage value is not Cache Storage and is not an offline guarantee.
- DbPublic/LiveStrips silently swallow database errors and can make failure look like no published rows.
- LearnJourney/BlueprintInspector lack explicit retry controls; onboarding must distinguish local profile save from remote sync; push errors must remain separate from page connectivity.
- Full route-by-route loading/error/empty/retry/input-preservation inventory remains OPEN. See B2G-8.4 contract §8.

## B2G-8.4 — Session 355 design baseline and remaining blockers (2026-12-08)

- **Design contract:** COMPLETE WITH QUALIFICATIONS — source inventory and UX state/copy/accessibility/test design only. No UI implementation or runtime proof.
- **Connectivity truth:** navigator.onLine is a hint, not proof the origin/API/Supabase is reachable; request-level failure handling and retry behavior require route/component inventory.
- **Accessibility:** current PwaSetup offline notice has no explicit role=status/aria-live/aria-atomic; keyboard/screen-reader/zoom/reduced-motion validation remains open.
- **Lifecycle:** updatefound/waiting/controllerchange/update-ready/activation failure/multi-tab/rollback UX is not implemented or validated.
- **Cache boundary:** partial/expired/corrupt/quota/stale/saved states are NOT APPLICABLE / NOT IMPLEMENTED while B2G-8.3 worker remains network-only. Do not claim cached offline availability.
- **Remaining 8.4:** route-level loading/error/empty/retry/input-preservation inventory; approved EN/BN/HI copy; implementation and deterministic tests.
- **Downstream:** 8.5 device/installability/accessibility; 8.6 performance/regression/qualified close. B2G-8 not sealed.

## B2G-8.3 — Session 354 disposition (2026-12-08)

- **Safety interlock / containment:** CLOSED WITH QUALIFICATIONS — OWNER ACCEPTED in Session 353. The network-only worker prevents new service-worker cache reads/writes; this is containment, not offline delivery.
- **Offline-cache feature:** NOT COMPLETE / NOT SEALED. No resource is admitted; trust-root authenticity, release manifest/snapshot binding, validators, measured budgets, staged commit/rollback/quota recovery and browser/Android validation remain unresolved or unimplemented.
- **Current evidence limits:** 5/5 focused mocked Node tests are inherited, not rerun in Session 354. No full build, Actions, browser/device, accessibility/performance or offline runtime proof. Cloudflare branch preview is not production/runtime proof.
- **Next work:** B2G-8.4 UX state/copy/accessibility inventory. While worker remains network-only, do not display or imply cached/expired/partial snapshots. Any cache-enabling work requires separately reviewed scope/security approval.
- B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## B2G-8.3 — Session 348 update (2026-12-08)

- **Independent trust anchor — OPEN / SECURITY CRITICAL.** Same-origin manifest+digest and a key embedded only in a replaceable same-origin worker cannot defend against compromised-origin/deployment substitution. No key was created. Keep cache writes disabled pending accepted threat boundary or independently anchored verifier.
- **Path eligibility — OPEN.** 762 public blobs / 22,218,709 Git bytes; static location does not establish semantic eligibility. No path allowlist.
- **Transfer/device budgets — OPEN.** Git blob sizes are not HTTP transfer, decoded size or Cache Storage quota.
- **Cache pipeline/runtime — OPEN.** Worker remains network-only; staging, commit, quota recovery and browser/Android validation not implemented/run.
- See Session 348 assessment and report.

## B2G-8.3 — Session 347 remaining implementation blockers (2026-12-08)

- **Trusted release-manifest authenticity/key custody — OPEN.** No approved signing-key custody, release-signing workflow or independent trust root exists. A manifest and digest served from the same compromised origin do not independently authenticate one another. No key was generated or stored. Required: define a zero-cost trust root and explicit compromise limitations before enabling resource caching.
- **Measured resource inventory and numeric byte budgets — OPEN.** The referenced blueprint JSON contains 17,144,211 UTF-8 text characters and is excluded from precache. Complete compressed/decoded sizes for all candidate static, lesson, test and bank resources and supported-device storage measurements are not available. Required: exact resource inventory and measurements before setting budgets.
- **Full cache implementation/runtime proof — OPEN.** Current worker is intentionally network-only. No lesson/topic, seed-test, bank-shard or hashed-build-asset cache pipeline exists. Browser/Android Cache Storage, offline, multi-tab, quota, update/rollback, accessibility and performance tests remain NOT RUN.
- **Independent review — OPEN.** Session 347 was performed by the sole senior; no independent human review was available/performed.
- **Impact:** Offline saved-page/lesson capability is not promised. Existing live features continue to require network; push behaviour is retained at source level. Do not claim B2G-8.3 complete or enable caching until the gates above are evidenced.

## B2G-7.3 — Session 340 final review gate

- All executable gates PASS: 97/97 per-case, 12/12 global, H0–H6 (H6 scope-qualified), 74/74 tests, 5/5 legacy CSV parity.
- Exact tested SHA `5ce88423cd35964f0c323ad9073dbddec7c410d2`; Actions run `48022165810` SUCCESS.
- Final independent human review request packet prepared: `docs/b2g/B2G-7.3_FINAL_INDEPENDENT_HUMAN_REVIEW_REQUEST_SESSION339_2026-12-08.md`.
- **ONLY FORMAL BLOCKER:** natural-person independent review of current exact branch tip and owner acceptance after review. PR #18 review API currently reports 0 submitted reviews / 0 threads.
- Do not self-certify, seal, merge, or advance B2G-8 before formal review/acceptance.

## B2G-7.3 — Session 339 H0–H6 pass; independent review is final blocking gate (2026-12-08)

- **SEMANTIC-ORACLE:** 97/97 per-case + 12/12 global PASS.
- **H0/H1/H2/H3:** PASS within pinned Node/test-only synthetic adapter scope.
- **H4:** PASS — pinned legacy Jobs JSON baseline and 5/5 static CSV projections byte-identical; `--check` read-only; no-diff guard passes.
- **H5:** PASS — pre-commit and post-commit injected failures restore previous output; staged atomic replacement works in disposable root.
- **H6:** PASS WITH SCOPE QUALIFICATION — path traversal/symlink guard, SHA-256 attestation, sentinel cleanup, read-only container/workspace, writable tmpfs, Docker `--network=none`; namespace check only lo/zero routes. Checkout and image pull precede isolation.
- Exact tested SHA `5ce88423cd35964f0c323ad9073dbddec7c410d2`; Actions run `48022165810` SUCCESS; 74/74 tests.
- **FINAL-BLOCKER:** independent human review of exact final HEAD outstanding; PR #18 review endpoints show zero reviews/threads. Owner acceptance follows review. Do not seal or advance B2G-8.

## B2G-7.3 — Session 338 global semantic assertions passed; H4–H6 open (2026-12-08)

- **SEMANTIC-ORACLE:** 97/97 A01–A30 per-case assertions PASS and 12/12 canonical global assertions PASS on exact SHA `c9d7b004427a924a86e64daedf4ace819e6225fb`; Actions run `48020178519` SUCCESS; 61/61 tests passed.
- **GLOBAL-ASSERTION-SOURCE:** recovered from Session 326 / oracle `globalAssertions`; Session 337's incomplete-lookup discrepancy corrected.
- **H2:** pure semantic execution PASS within test-only synthetic adapter.
- **H3:** namespace/provenance/hierarchy PASS within test-only synthetic fixture scope.
- **H4:** pinned legacy output parity NOT VERIFIED.
- **H5:** failure injection, staged atomic output and rollback NOT IMPLEMENTED / NOT VERIFIED.
- **H6:** disposable-root containment, input/output hashes, cleanup attestation and hard network isolation NOT VERIFIED. Hosted Actions is not proof of OS-level network isolation.
- H0/H1 source hash/attestation checklist needs independent confirmation. Exact-current-HEAD independent human review and owner acceptance outstanding.
- B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated.

## B2G-7.3 — Session 337 per-case semantic oracle complete; invariant source discrepancy (2026-12-08)

- **PER-CASE-ORACLE:** 97/97 assertions A01–A30 implemented and passed on exact SHA `8c945f41022da0ad22ea70cdf356841a14386651`; Actions run `48019192596` SUCCESS.
- **GLOBAL-INVARIANTS-SOURCE:** prior Session 332 relay said 12 global invariants; canonical coverage matrix `globalInvariants` is empty; governing contract §8 enumerates ten validation targets. Exact source defining twelve invariants not located. Gate is UNRESOLVED / NOT VERIFIED. Do not invent definitions or claim PASS.
- H3 namespace/provenance/hierarchy cross-case validation partial; H4 legacy parity not verified; H5 failure injection/rollback not implemented; H6 disposable-root/hash/cleanup/network isolation not verified.
- Exact-current-HEAD independent human review and owner acceptance outstanding.
- B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated.

## B2G-7.3 — Session 336 semantic oracle A18–A24 (2026-12-08)

- **SEMANTIC-PREDICATES:** 76/97 per-case requirements (A01–A24) now have executable predicates and passed on exact SHA `d5e6212d83d7ff3bc28635f4c03469924ff07d06`; Actions run `48018764642` SUCCESS.
- **REMAINING-ORACLE:** 21/97 per-case predicates remain NOT IMPLEMENTED / NOT EXECUTED (A25–A30); 12 global invariants remain incomplete.
- A18–A24 covers retained-byte identity boundaries, partial inspection coverage, state distinctions, namespace IDs, non-official study claims, editorial-only mappings and authority role capacities.
- H3 partial; H4 legacy parity, H5 failure injection/rollback, H6 disposable-root/hash/cleanup/network isolation remain open/not verified.
- Exact-current-HEAD independent human review outstanding. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated.

## B2G-7.3 — Session 335 semantic oracle A09–A17 (2026-12-08)

- **SEMANTIC-PREDICATES:** 55/97 per-case requirements (A01–A17) now have executable predicates and passed on exact SHA `a7e7656ba9387c14a1fb0e2a630b534f6268c1ae`; Actions run `48018308706` SUCCESS.
- **REMAINING-ORACLE:** 42/97 per-case predicates remain NOT IMPLEMENTED / NOT EXECUTED; 12 global invariants remain incomplete.
- A09–A17 covers namespace separation, life application window non-inference, legacy preservation, unresolved item provenance, hierarchy parent semantics and unresolved conflicting versions.
- H3 partial; H4 legacy parity, H5 failure injection/rollback, H6 disposable-root/hash/cleanup/network isolation remain open/not verified.
- Exact-current-HEAD independent human review outstanding. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated.

## B2G-7.3 — Session 334 semantic oracle A01–A08 (2026-12-08)

- **SEMANTIC-PREDICATES:** 24/97 per-case requirements (A01–A08) now have executable predicates and passed on exact SHA `433c1209d2455e51afc8fe4bca813fdd95866161`; Actions run `48015140692` SUCCESS.
- **REMAINING-ORACLE:** 73/97 per-case predicates remain NOT IMPLEMENTED / NOT EXECUTED; 12 global invariants remain incomplete.
- **WORKFLOW:** now runs all `tests/b2g73/*.test.mjs` files. The run remains test-only and does not establish production build, generator, DB, deployment or OS-level network isolation.
- H3 semantic coverage partial; H4 legacy parity, H5 failure injection/rollback, H6 disposable-root/hash/cleanup/network isolation remain open/not verified.
- Exact-current-HEAD independent human review outstanding. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated.

## B2G-7.3 — Session 333 oracle/fixture reconciliation and CI (2026-12-08)

- **A05-E01:** clarified the count as four cycle-targeted links; the fixture has five total links because one separately supports event identity.
- **A24-E01:** clarified five distinct role capacities as the event issuer plus four explicit AuthorityRoleLinks; no fifth synthetic edge is invented.
- **GUARD-RUN:** Actions run `48014535889`, exact SHA `5335adb169270a68671b4bd24c311e413955c584`, final job SUCCESS; two new fixture/oracle guard tests added.
- **LIMIT:** 14 authored harness tests are not the 97 semantic predicates. 97 per-case predicates and 12 global invariants remain incomplete.
- H3 semantic matrix partial; H4 legacy parity, H5 failure injection/rollback, H6 disposable-root/hash/cleanup/network isolation not complete or not verified.
- Exact-current-HEAD independent human review remains outstanding; PR #18 review endpoints currently show zero reviews/threads.
- B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated.

## B2G-7.3 — Session 332 runtime correction / first green test-only CI (2026-12-08)

- **RUNTIME:** initial exact run `47996196869` exposed 3 failures / 9 passes. Corrected the optional legacyRelations comparison, A29 `from`/`to` lineage parsing, and cross-Version evidence span/locator validation.
- **GREEN-RUN:** exact code SHA `c171d43266f1bc982dfba429c73e0e3c71e31ef0`; GitHub Actions push run `47998336224`; Node 22.23.5; 12 tests passed / 0 failed.
- **SCOPE:** green run proves the current 12 test cases only. It does not prove 97 semantic oracle requirements or 12 global invariants.
- **SEMANTIC-ORACLE:** full A01–A30 predicate implementation/execution remains OPEN; prior coverage matrix count of fully implemented semantic assertions=0 is not upgraded by structural inventory.
- **H3/H4/H5/H6:** comprehensive namespace/provenance/hierarchy checks, legacy parity, failure injection/rollback, temp-root/hash/cleanup and OS-level network isolation remain NOT COMPLETE / NOT VERIFIED.
- **INDEPENDENT-REVIEW:** exact-current-HEAD human independent review remains outstanding; AI review does not satisfy it.
- B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated.

## B2G-7.3 — Session 331 fixture/oracle integrity test expansion (2026-12-08)

- **TEST-SUITE:** expanded to 12 authored Node test cases, including preservation of source/version/locator/span/evidence/role/hierarchy/legacy records across all 30 fixture inputs and unique/complete 97 oracle assertion IDs.
- **SEMANTIC-ORACLE:** these integrity checks do not implement expected transformations; fully implemented semantic oracle assertions remain 0; A18/A27/A29 are partial targeted tests only.
- **RUNTIME:** no Node/Actions run yet; latest code commit `578d877231a54ea6882961d01bc6ed709845ac65` has no returned push workflow run.
- H4 parity, H5/H6 failure rollback, temp-root/hash/cleanup and hard network isolation remain NOT VERIFIED. B2G-7.3 IN PROGRESS / NOT SEALED.

## B2G-7.3 — Session 330 oracle coverage inventory (2026-12-08)

- **ASSERTION-MATRIX:** added `docs/b2g/B2G-7.3_EXECUTABLE_ORACLE_COVERAGE_MATRIX_SESSION329_2026-12-08.json` mapping 30 cases / 97 per-case assertion requirements to current test status.
- **COVERAGE:** A18/A27/A29 are only partial targeted tests authored, NOT RUN. Remaining requirements are explicitly not implemented as executable semantic assertions. Executed=0; fully implemented semantic assertions=0.
- **GLOBAL-INVARIANTS:** executable coverage not implemented.
- Matrix is a gap inventory, not semantic proof. H2 remains NOT RUN; H4–H6 incomplete; B2G-7.3 IN PROGRESS / NOT SEALED.

## B2G-7.3 — Session 329 test runtime workflow (2026-12-08)

- **RUNTIME-WORKFLOW:** added read-only GitHub Actions workflow `.github/workflows/b2g73-synthetic-tests.yml` to run only `node --test tests/b2g73/evaluate-b2g73-fixture.test.mjs` on Node 22; no npm install/build/generator/DB/deploy/billing.
- **WORKFLOW-RUN:** no run returned for PR #18 HEAD `23359e90c1592fa5c2105ce82ba08ac6282389ec`; test execution remains NOT RUN.
- **NETWORK-ISOLATION:** GitHub-hosted runner is not hard network-isolated; OS-level no-network proof NOT PROVEN.
- **COST:** no paid service configured, but account-side Actions free allowance/cost state NOT VERIFIED.
- Semantic oracle coverage, H4 parity and H5/H6 rollback/cleanup remain incomplete. B2G-7.3 IN PROGRESS / NOT SEALED.

## B2G-7.3 — Session 328 provenance regression coverage (2026-12-08)

- **PROVENANCE-REFS:** adapter now checks Artifact/Version, Version/Span, EvidenceLink Version/Locator/Span and AuthorityRoleLink evidence references. Cross-version span references produce review diagnostics.
- **A18:** same valid SHA-256 on independently retained versions produces an artifact identity reconciliation candidate only; both version and locator records remain. NOT_PROVEN pair remains protected from deduplication.
- **A27:** test verifies custody-only version has no own locator/span; evidence associated with a different version remains attached to that version.
- **A29:** lineage detector supports fixture's `from`/`to` edge keys; test checks cyclic lineage rejection while preserving aligned three version/locator/span records.
- **EXECUTION:** regression suite authored but NOT RUN. No GitHub Actions workflow run available for current commit.
- **ORACLE:** 97 per-case requirements and 12 global invariants not yet fully executable; semantic coverage incomplete.
- **H4/H5/H6:** legacy parity, failure injection/rollback and disposable-root/hash/cleanup not complete. OS-level network isolation NOT PROVEN.
- **REVIEW:** exact current implementation HEAD review not recorded. B2G-7.3 IN PROGRESS / NOT SEALED.

## B2G-7.3 — Session 327 initial implementation follow-up (2026-12-08)

**Owner approval:** received for isolated adapter/harness, synthetic A01–A30 execution, namespace/provenance/semantic validation, legacy parity, failure injection and rollback only. Explicitly excluded: production schema freeze, canonical mutation, DB/Supabase migration, consumer switch, deployment, billing/paid services.

- **INITIAL-ADAPTER:** test-only pure reference adapter now exists, but only implements a partial contract. No production use.
- **EXECUTION:** Node suite and semantic fixtures NOT RUN in this session; no runtime attestation.
- **ORACLE-PREDICATES:** 97 per-case assertions and 12 global invariants not yet fully translated to executable checks.
- **H3:** namespace/provenance/hierarchy validation PARTIAL / NOT RUN.
- **H4:** pinned legacy output baseline and parity NOT RUN.
- **H5:** failure injection/rollback NOT IMPLEMENTED / NOT RUN.
- **H6:** temp-root containment, hash attestation and cleanup NOT IMPLEMENTED / NOT RUN.
- **NETWORK-ISOLATION:** OS-level hard isolation NOT PROVEN; code-level purity is not sandbox proof.
- **IMPLEMENTATION-REVIEW:** exact-HEAD review of adapter/harness not yet recorded.

Session 327 report records PASS (source inspection only), CONDITIONAL, FAIL (none observed; no execution), and NOT VERIFIED separately. B2G-7.3 remains IN PROGRESS / NOT SEALED.

## B2G-7.3 — Session 324 adversarial review corrections (2026-12-08)

**Status: OPEN / BLOCKING H2 and implementation.** AI review verdict CONDITIONAL; formal human independent review remains outstanding.

- **A18 positive dedup fixture:** currently one retained SourceVersion with two Locators; it does not test two independent byte-retained observations with equal hashes reconciled to one Artifact. Correct fixture and retain the no-byte-identity negative pair.
- **Machine-readable oracle:** A01–A30 expected outputs remain prose plus `expectedDisposition` strings/invariant IDs. Add a complete structured expected-output oracle before H2.
- **A27 version isolation:** explicitly prove that a locator/EvidenceSpan belonging to a different SourceVersion cannot locate the retained custody-only version.
- **A29 version alignment:** remove or explain parallel SourceVersion sets; align lineage edges, locators and spans.
- **H4 parity:** inventory is bounded and no full pinned output baseline/H4 execution exists.
- **Network isolation:** static dependency checks/fetch sentinel are not OS-level network isolation; use a network-disabled sandbox or state NOT PROVEN.
- **Human review:** GPT-6 AI review is not a natural person and does not satisfy the Session 321 independent-person requirement. Obtain a named human reviewer on corrected exact HEAD.
- **Owner implementation decision:** still separate and exact-scope; no adapter/schema/DB/runtime implementation authorized.

See Session 324 report. B2G-7.3 remains IN PROGRESS / NOT SEALED.

## B2G-7.3 — independent review scope / SHA not reconciled (Session 323, 2026-12-08)

**Status: OPEN / BLOCKING implementation.** The review SHA supplied in chat (`29850e115ea707c31bf75d2afbf2211c10c7d342`) is 106 commits behind current PR #18 HEAD `5dcf396c6b9899ea2126cb4429535cadbb71f3b4`. The intervening design additions include the final independent-review packet and structured fixtures/harness/adapter contracts. A review of the older SHA is limited historical evidence and cannot be upgraded to a review of current HEAD. Required: completed independent report with reviewer identity/role, independence statement, exact SHA, findings and final verdict; if only older SHA reviewed, obtain delta review through current HEAD. After that, a separate owner implementation decision is required. Do not implement adapter/schema/DB/runtime while blocked. See Session 323 report.

## Senior Session 322 — live independent-review gate recheck (2026-12-07)

- **INDEPENDENT-REVIEW:** PR #18 has no requested reviewer, zero submitted reviews and zero inline review threads. Session 321 packet is present, but review is NOT PERFORMED. Implementing senior cannot self-certify; 7.2 exception remains 7.2-only.
- **OWNER-IMPLEMENTATION-DECISION:** separate exact-scope owner decision remains required after review and correction; no adapter/schema/DB/runtime implementation is authorized by the existing design-direction approval alone.
- **SEMANTIC-EXECUTION:** no adapter exists; A01–A30 semantic execution, legacy parity, failure injection and rollback remain NOT RUN.
- **CI-EVIDENCE:** no combined status entries were returned for PR #18 HEAD; do not claim CI pass.

## Session 321 — independent review gate (2026-12-07)

- **INDEPENDENT-REVIEW:** packet prepared, but no independent reviewer has completed the design review. Implementing senior must not self-certify. The B2G-7.2 exception is 7.2-only.
- **OWNER-IMPLEMENTATION-DECISION:** after review, separate owner decision must name exact implementation scope before code/schema/DB/runtime work.
- **SEMANTIC-EXECUTION:** no adapter implementation; A01–A30 remain NOT EXECUTED.


## Session 320 — adapter and semantic execution blockers (2026-12-07)

- **PURE-ADAPTER-NOT-IMPLEMENTED:** Interface and A01–A30 assertion oracle are specified, but no executable adapter/reference function exists.
- **INDEPENDENT-REVIEW:** Structured fixtures and provisional interface require independent review before semantic implementation/testing.
- **OWNER-IMPLEMENTATION-DECISION:** Architecture approval does not authorize schema freeze, adapter implementation, DB migration, runtime integration or consumer switch; separate exact owner decision remains required.
- **H2-H5:** semantic execution, legacy parity and failure-injection/rollback remain NOT RUN.


## Session 319 — structured fixture / semantic execution blockers (2026-12-07)

- **FIXTURE-INPUT:** Original A01–A30 `input` fields are human-readable descriptions. Session 319 created a separate structured synthetic input draft; original vectors unchanged.
- **SEMANTIC-ADAPTER:** Structured inputs are not yet semantic test execution. A reviewed pure adapter/reference interface and assertions are still required before H2.
- **TEST-FORMAT-ONLY:** Structured fixture format is not a production schema; no schema freeze or implementation approval implied.
- **INDEPENDENT-REVIEW:** remains outstanding; 7.2 exception does not apply.


## Session 318 — harness execution blockers (2026-12-07)

- **ADAPTER-NOT-IMPLEMENTED:** H2 semantic fixture execution cannot begin honestly until an executable reviewed adapter/reference contract exists. Do not mark A01–A30 executed from structural checks.
- **TEMP-ROOT-HARNESS:** H0/H3/H4/H5/H6 are specified only; no staging manifest, temp root, deterministic run or cleanup attestation exists.
- **LEGACY-PARITY:** Existing snapshots and generated outputs must remain byte-identical; no staged parity run has been performed.
- **INDEPENDENT-REVIEW:** still outstanding; B2G-7.2 exception is scoped only to 7.2.


## Session 317 — newly confirmed B2G-7.3 blockers (2026-12-07)

- **OUTPUT-BOUNDARY:** Jobs generator deletes `ROOT/public/jobs`; feeds writes tracked vacancies CSV/RSS/sitemap and removes the retired Jobs sitemap. Any future parity run must confine these effects to a disposable staged root.
- **LIFE-ROOT:** Life generator resolves root from its module location and has no root override; it needs a repository-shaped disposable copy.
- **BUILD-NETWORK:** `npm run build` invokes `scripts/gen-syllabus-map.mjs`, which attempts Supabase REST retrieval and writes JSON/SQL outputs. Do not use as an offline QA command.
- **CANDIDATE-TEST-PORTABILITY:** `syllabus-engine-phase15/candidate-tests.mjs` writes under `/home/user/` and imports `./APEXIA_PHASE15_VARIABLE_DEPTH_VALIDATOR.mjs`; that exact case-sensitive path is absent from the pinned tree (lower-case validator files exist elsewhere). Do not run as-is.
- **NO-B2G73-CI:** Six workflow files exist at pinned tree; none is a dedicated B2G-7.3 fixture/adapter workflow.
- All are design/validation blockers only; no production action authorized or performed.


## Session 316 — B2G-7.3 open gates (2026-12-07)

- **Semantic validation:** A01–A30 are structurally valid design vectors, but no executable semantic harness or adapter exists; do not call the 10/10 structural pass a semantic test pass.
- **Harness safety:** existing `syllabus-engine-phase15/candidate-tests.mjs` uses hard-coded `/home/user/` paths. A reviewed temporary-root, no-network, no-write-outside-root harness contract is required before execution.
- **Review/authority:** independent review is outstanding; separate owner approval is required before schema freeze, adapter/runtime/DB changes or consumer switching.
- **Inventory:** Session 315 is explicitly bounded, not exhaustive; remaining source-level consumer/write paths and generated-output ownership require investigation.


## Session 295 — B2G-7.1 closure blockers (2026-12-07)

The technical normalization/custody package is ready for independent review and owner decision, but **B2G-7.1 remains NOT SEALED**. Outstanding:
- Independent review not performed.
- Owner acceptance of the qualified closure recommendation pending.
- Seven B4C candidates without overlay rows remain REVIEW_REQUIRED/UNVERIFIED; no inferred adjudication.
- Nine family index outcomes PARTIAL and five BLOCKED; family/cycle completeness not established.
- Source-byte custody remains incomplete for 34 official observations, seven unsuccessful attempts and ten third-party discoveries.
- Recruitment-cycle and stage/paper/component/subject/topic denominators remain NOT FROZEN.
- Separate repository hygiene: accidental Session 293 report copy on `main` awaits explicit owner approval before deletion (Session 294).

Do not start 7.2 until qualified 7.1 closure is accepted.

## Session 294 — default-branch publication cleanup (2026-12-07)

OPEN / OWNER DECISION REQUIRED: one Session 293 documentation report was accidentally committed to default `main` because the create-file call omitted an explicit branch argument. Exact commit `27b5b9d3c34c6ec42b19ce5d5ff4cec54b4dde9f` changes only `docs/project-control/session-reports/SESSION-2026-12-07-293-senior-B2G7-1-provenance-lineage-and-retained-hash-review.md`. An identical copy now exists on the development branch (commit `f7b8932c8498ff81235f362c3aa79f08855a6003`). No further main writes. Do not delete the accidental main copy until explicit owner approval; deletion is a destructive GitHub file operation. See Session 294.

## Session 293 — B2G-7.1 remaining residuals (2026-12-07)

Resolved: role/provenance/custody-state mapping is internally consistent across all 51 source observations; 146-link candidate/overlay/family crosswalk published; 69 candidate IDs and 35 family slugs map without mismatch; both retained PDF byte counts and SHA-256 digests independently match the repository checksum manifest.

Still OPEN: seven candidate IDs have no append-only overlay row and must remain without inferred adjudication; final review of all lineage/version/supersession residuals; consolidated 7.1 acceptance report; independent review and owner acceptance. Do not begin 7.2 extraction until 7.1 closure is properly accepted.

## Session 292 — B2G-7.1 residual reconciliation (2026-12-07)

Resolved in derived views: three duplicate source evidence IDs are now represented by unique occurrence keys; original source ledger remains unchanged; register and custody keys match 88/88. No evidence was deduplicated or upgraded.

Still OPEN: complete row-level role/provenance adjudication; custody attempt/result/next-action review; exact version/supersession/companion lineage; independent byte-level SHA-256 verification of the two retained assets before extraction; independent review. A separate duplicate `B2G7-0-SOURCE-281` work-register row was observed but not modified; track as a control-register cleanup item. 7.1 remains IN PROGRESS / NOT SEALED.

## Session 291 — B2G-7.1 structural normalization findings (2026-12-07)

- **Original source-ledger CSV structure:** 50/51 nonblank rows conform to the 14-column header; one P&RD Gazette record contains an unquoted comma in the title and shifts the remaining columns. Six blank lines are present. The normalized projection repairs the title alignment without modifying the source ledger; the source defect remains recorded for future source-file remediation review.
- **Custody evidence:** most indexed/inspected/downstream/third-party observations do not have retained source bytes. Seven recorded custody attempts remain non-retained. Existing repository PDFs have checksum values in `SHA256SUMS.txt`, but Session 291 did not re-hash them.
- **Lineage/roles:** 35 index observations are not cycle-specific source documents. Family/candidate mapping is an annotation only; no cycle denominator or topic denominator is frozen.
- **Independent review:** still outstanding. B4/R4 PARTIAL; B5/R5 OPEN.

**Next:** complete one structural reconciliation of all 88 normalized records, especially candidate/family joins, source role and provenance classification, custody status, and cross-references to append-only adjudications. Then deliver the 7.1 package review. No 7.2 extraction or new acquisition outside existing approval.

## Session 290 — B2G-7.0 residuals transferred to downstream work (2026-12-07)

B2G-7.0 is CLOSED WITH QUALIFICATIONS under D-B2G-022. The following are no longer reasons to keep reopening 7.0; they are explicit carry-forward items for B2G-7.1 and later gates:

- 9 partial and 5 blocked outcomes in the 35-family index review; WBMSC issuer-index access remains blocked.
- New family leads from WBPSC, WBBPE, WBCSC, WBHRB, courts and other issuers require reconciliation to the 69-row B4C candidate inventory.
- B4/R4 remains PARTIAL; B5/R5 remains OPEN; distinct cycle and stage/paper/subject/topic denominators remain NOT FROZEN.
- Original issuer bytes and SHA-256 custody are incomplete; historical report-only, index-only and downstream evidence remain qualified.
- WBSSC originating notices/schemes, WBHRB original/scheme details, WBMSC primary documents, KPS, P&RD bulletin/issuer-host lineage, employer-specific co-operative routes and some court/district routes remain unresolved.
- Independent review remains outstanding.

**Next owner of work:** B2G-7.1 source-register and evidence-custody normalization. Do not start bulk extraction or canonical/schema changes by implication. Do not reopen 7.0 for routine leads; only material contradiction or broken invariant justifies reopening.

## Session 289 update — B2G-7.0 35-family review residual blockers (2026-12-07)

**Review pass completed; family/cycle completeness remains OPEN.** The exact 35 family slugs have a documented index-review disposition (21 match, 9 partial, 5 blocked). Five WBMSC-led families remain blocked because the official WBMSC root/index and direct issuer locator are inaccessible. Nine partial families retain issuer/route coverage gaps: co-operative/WEBCSC, P&RD/DLSC, WBSSC legacy 2016 archive, four multi-employer court families, KPS and Upper Primary TET. The 21 match rows also contain additional cycle/post leads requiring reconciliation against B4C-001…069 before any denominator change.

**Next required action:** create a family-lead-to-candidate reconciliation matrix; identify duplicates, distinct cycles, post streams, frameworks, eligibility tests, promotion/limited-departmental routes, indicative/draft items and unresolved leads. Then independently reconcile the distinct recruitment-cycle denominator and only afterward freeze stage/paper/component/subject/topic denominator. No B2G-7.0 seal or B2G-7.1 start until acceptance gates and independent review pass.

Full report: `docs/project-control/session-reports/SESSION-2026-12-07-289-senior-B2G7-0-35-family-official-index-review.md`.

## Session 288 update — B2G7-0-SOURCE-01 / KPS, co-operative and P&RD portal (2026-12-07)

**Status OPEN / SOURCE IDENTIFICATION INCOMPLETE.** B4C-065 Krishi Prayukti Sahayak remains UNVERIFIED; bounded searches of official WBPSC and Agriculture Department domains did not locate an issuer-hosted cycle notice or scheme. B4C-068 remains UNVERIFIED; official co-operative rules establish employer-specific recruitment processes but no exact employer/post/notice was recovered, and no universal co-operative exam may be inferred. For B4C-033/069, official portal lineage is now established from legacy `wbprd.wb.gov.in` to `prd.wb.gov.in` (S288-PNRD-PORTAL-001), but the Secretary GP 2024–25 bulletin remains unrecovered and `pnrdblob.blob.core.windows.net` issuer control remains unverified. Do not open/promote the Azure Blob absent proof of issuer control.

B2G-7.0 entry gate remains NOT MET; 35-family official-index completeness, independent review and cycle/stage/paper/subject/topic denominator remain outstanding. Full report: `docs/project-control/session-reports/SESSION-2026-12-07-288-senior-B2G7-0-KPS-cooperative-PNRD-portal.md`.

## Session 287 update — B2G7-0-SOURCE-01 / WBSSC and P&RD (2026-12-07)

**Status OPEN / PARTIAL DOWNSTREAM CORROBORATION; ORIGINAL DOCUMENTS AND SCHEME OPEN.** B4C-028 official Memo 1956 confirms originating Special Educator Notification 1702/7002/CSSC/ESTT/2025 (09.09.2025), but original notice and full scheme/syllabus remain unrecovered. B4C-029 official Clerk Memo 2037 and Group-D Memo 2036 confirm one NTS Notification 1803/7014/CSSC/ESTT/2025 (09.10.2025) with separate post streams; original notice and detailed post-wise schemes remain unrecovered. B4C-057 official 114-page tainted-candidate list confirms the 3rd RLST NT 2016 exam and post labels, but is not the original Advertisement 01/NT/2016 or scheme; it remains REVIEW_REQUIRED.

P&RD official notifications index page 226 shows only a 2012 contractual retired-employee GP Secretary/Nirman Sahayak item in the relevant search context, not the target 2024–25 bulletin. Exact official-site search did not locate the target bulletin or establish Azure Blob issuer control. Do not open/promote the Azure Blob without proof of issuer control.

B2G-7.0 entry gate remains NOT MET; 35-family official-index completeness, independent review and cycle/stage/paper/subject/topic denominator remain outstanding. Full report: `docs/project-control/session-reports/SESSION-2026-12-07-287-senior-B2G7-0-WBSSC-PNRD-source-followup.md`.

## Session 286 update — B2G7-0-SOURCE-01 / WBMSC B4C-036–048 (2026-12-07)

**Status OPEN / BLOCKED ON ACCESSIBLE ISSUER EVIDENCE.** Within the exact Session 276-approved scope, the WBMSC issuer root (`mscwb.org` / `www.mscwb.org`) and frozen B4C-040 direct download locator remained inaccessible to the available reader. Exact-identifier searches scoped to the issuer domain and WBMSC application/document host returned no matching first-party originals. Search results from third-party hosts remain discovery-only and cannot upgrade candidate evidence. No original bytes/hash or source custody metadata was obtained; no candidate status or denominator changed.

B4C-036–048 remain unresolved/review-required at the same statuses in the base inventory and append-only overlay. Do not substitute third-party copies or infer syllabus/scheme. Revisit only if an accessible official issuer route, issuer-controlled document endpoint or owner-provided original becomes available. B2G-7.0 entry gate remains NOT MET; 35-family index review and independent cycle/stage/paper/subject/topic denominator remain outstanding.

Full report: `docs/project-control/session-reports/SESSION-2026-12-07-286-senior-B2G7-0-WBMSC-primary-source-recovery-attempt.md`.

## Session 285 update — B2G7-0-SOURCE-01 (2026-12-07)

**Status OPEN / IN PROGRESS — official GNM downstream corroboration and issuer-domain correction only.** Verified WBHRB issuer portal is `https://www.hrb.wb.gov.in/`; its homepage identifies the Board and labels itself “Only Official Website”. Session 279's attribution of `wbhealthprotal.org` as the official HRB archive/homepage is not substantiated and is corrected append-only; do not rely on that archive as primary evidence unless independently authenticated. B4C-063 Pharmacist 10/2023 original ad/scheme was not recovered from the verified portal and remains REVIEW_REQUIRED. B4C-062 GNM 7/2025 now has official downstream Memo 278 evidence confirming ad identity/date, CBT dates and scorecard fields, but the original ad/full scheme/syllabus remains unresolved; B4C-062 remains REVIEW_REQUIRED. B4C-064 official portal index confirms multiple medical recruitment routes but does not resolve the family lead.

Remaining blockers unchanged: WBSSC originating notices/schemes; WBMSC B4C-036–048 first-party documents; WBHRB B4C-062 original ad/scheme, B4C-063 original ad/scheme and B4C-064 exact family member notices; WBPSC detailed schemes/KPS; P&RD exact bulletin-host/district/post notices; co-operative employer-specific routes; source-byte custody; bounded 35-family official-index completeness; independent review; cycle/stage/paper/subject/topic denominator. B2G-7.0 entry gate remains NOT MET.

## Session 283 update — B2G7-0-SOURCE-01 (2026-12-07)

**Status OPEN / IN PROGRESS — official downstream cross-reference only.** WBSSC Memo 1956 confirms the originating Special Educator 1st SLST 2025 notification identity (Memo 1702/7002/CSSC/ESTT/2025, 09.09.2025) and applicable rules, but not the original notification contents or full selection scheme/syllabus. B4C-028 remains REVIEW_REQUIRED. WBPSC MVI Technical 18/2024 remains indicative-only; KPS exact primary source remains unresolved. Co-operative Rules 2011 are a framework, not a universal exam. WBMSC first-party access and WBHRB original notices remain open. The 35-family official-index review and cycle/stage/paper/subject/topic denominator remain outstanding.

## Session 280 update — B2G7-0-SOURCE-01 (2026-12-07)

**Status OPEN / IN PROGRESS — official downstream cross-reference only.** WBSSC Commission-hosted Clerk and Group-D preliminary-interview PDFs dated 05.11.2026 both cite originating 1st SLST (NTS) 2025 Notification 1803/7014/CSSC/ESTT/2025 dated 09.10.2025. This corroborates one NTS notification identity and separate post streams; it does not verify original notice contents or detailed scheme. Official portal lists 1st SLST(SPL EDU) 2025 as a separate Special Educator track, but originating notice/scheme remains uninspected. No original bytes/hash retained.

Remaining blockers unchanged: WBSSC original NTS and Special Educator notices/schemes; WBMSC B4C-036–048 first-party documents; WBHRB GNM 7/2025 and medical-family exact notices; WBPSC detailed schemes/KPS; P&RD exact bulletin-host/district/post notices; co-operative employer-specific routes; source-byte custody; bounded 35-family official-index completeness; independent review; cycle/stage/paper/subject/topic denominator. B2G-7.0 entry gate remains NOT MET.

## Session 279 update — B2G7-0-SOURCE-01 (2026-12-07)

**Status OPEN / IN PROGRESS — partial issuer-index and locator inspection only.** Official WBHRB archive and homepage notice index corroborate Pharmacist Grade III 10/2023 cycle identity (B4C-063), but linked original/follow-up PDFs could not be retrieved and no scheme/byte/hash proof is claimed. B4C-062 GNM 7/2025 official original was not recovered in the bounded archive review; secondary copies remain discovery-only. B4C-057 3rd RLST NT 2016 original advertisement copy was found on a third-party host only and cannot be promoted to primary evidence. B4C-040 WBMSC direct issuer locator remains inaccessible. Evidence ledger and append-only overlay contain the exact findings and custody failures.

Remaining blockers: WBMSC B4C-036–048 first-party documents; WBHRB GNM 7/2025 and other medical-family exact documents; WBSSC Special Educator/NTS originating notices and 2016 issuer original; WBPSC detailed schemes/KPS; P&RD bulletin-host ownership and district/post notices; co-operative employer-specific evidence; original-byte custody; bounded 35-family official-index completeness; independent review; cycle/stage/paper/subject/topic denominator. B2G-7.0 entry gate remains NOT MET.

## Session 278 update — B2G7-0-SOURCE-01 (2026-12-07)

**Status remains OPEN / IN PROGRESS — partial official-source inspection only.** Two exact district-judgeship cycles are now evidenced through official Bankura 01-2024 and Purba Medinipur 01/DRC/2025 notifications under B4C-066/067; they are bounded examples, not an exhaustive court-family denominator. Official WBSSC downstream evidence confirms the 3rd RLST NT 2016 label and Clerk/Group-D streams, but the original recruitment scheme remains unresolved. Official Co-operative Rules confirm multiple employer-specific/statutory pathways, not a common exam. Four evidence rows and one pending-independent-review adjudication were appended.

Still open: WBMSC B4C-036–048 first-party artifacts; WBHRB B4C-062–064 first-party notices; WBPSC detailed 2024 schemes and exact KPS cycle; WBSSC Special Educator/NTS originating notices and 2016 original scheme; P&RD exact bulletin-host control and district/post notices; co-operative employer-specific evidence; original-byte custody for inspected documents; bounded 35-family official-index completeness; independent review and cycle/stage/paper/subject/topic denominator. No raw bytes or SHA-256 were claimed. B2G-7.0 entry gate remains NOT MET.


## Senior Session 277 — approved B2G-7.0 primary-source acquisition (2026-12-06)

**B2G7-0-SOURCE-01 — partially executed; evidence custody and source coverage remain open.** Owner approval is recorded. Session 277 inspected official WBPSC indicatives, WBSSC portal/NTS process notices, City Civil Court Notification 01-2024 and P&RD statutory rules. B4C-056 is now recommended as a bounded verified recruitment claim subject to independent review. Remaining gaps include original bytes/hash for every inspected source, WBPSC detailed schemes, WBSSC originating notices/special educator scheme, P&RD bulletin issuer-host verification, WBMSC and WBHRB first-party artifacts, 3rd RLST 2016 official source, KPS/co-op/court/district-family resolution, and 35-family official-index completeness. Status: OPEN / IN PROGRESS — APPROVAL GRANTED, PARTIAL SOURCE INSPECTION. Preserve review-required/unverified statuses for unresolved candidates. Do not freeze denominator or advance 7.0 gate.

## Senior Session 276 — B2G-7.0 source-acquisition scope preparation (2026-12-06)

**B2G7-0-SOURCE-01 — owner source-acquisition decision outstanding.** Impact: exact primary-source custody and official-index completeness are required to resolve candidate identity, recruitment/eligibility/framework populations and a defensible cycle denominator. Evidence: Session 275 diagnostic and Session 276 request at docs/b2g/B2G-7.0_SOURCE_ACQUISITION_APPROVAL_REQUEST_2026-12-06.md. Required action: owner explicitly approves, declines or narrows the one-time manual/read-only issuer-source scope. Owner is decision authority; senior executes only the approved boundary. Status: OPEN / NOT AUTHORIZED. No URL retrieval or document download until approval. If not approved, preserve REVIEW_REQUIRED/UNVERIFIED/BLOCKED and do not freeze the denominator.

## Session 275 — B2G-7.0 denominator blockers reaffirmed (2026-12-06)

The Session 275 diagnostic confirms no entry-gate closure. Blocking issues: 16 recruitment candidates remain review-required; nine recruitment/family leads remain unverified or unresolved; candidate identity and route distinctions need exact employer/post/grade/class/branch/district and recruiting/conducting authority; recruitment advertisement and syllabus/scheme/corrigendum sources are not consistently separated or retained; additional cycles may be absent from the 35-family historical crosswalk; raw issuer source custody is sparse. No external retrieval is authorized by this diagnostic. Required next: repository-only adjudication, then a narrowly scoped source-acquisition request for separate owner approval, then source-backed denominator work.

## Senior Session 274 — roadmap dependencies and stop conditions (2026-12-06)

The new B2G-7/8/9 + M5 R0 decomposition is published at `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`. It does not resolve existing blockers:
1. B2G-7.0 cycle/route denominator remains unfrozen; 16 recruitment candidates review-required and 9 leads unverified in the Session 273 classification; route populations and employer/post/branch lineage require adjudication.
2. Official syllabus source custody remains sparse; historical report inspection is not retained source bytes; third-party sources remain qualified.
3. External source retrieval requires separate explicit owner approval; no network acquisition is authorized by this plan.
4. B2G-8 implementation is blocked until current PWA inventory, offline/freshness contract and security review are complete; new runtime/hosting/deployment/cost requires separate approval.
5. B2G-9 integration depends on upstream B2G-7/8 contracts and evidence; it cannot repair or conceal upstream denominator gaps.
6. M5 R0.7 reproducibility dossier depends on final exact candidate/evidence; R10 still requires full matrix and explicit owner acceptance.
All existing M5 B2/R2–R9 blockers remain; B2F G-11 remains deferred/open/not sealed; M5 NOT ACCEPTED; M6 closed.

## B2G-7.0 Session 273 addendum — source locator adjudication

Append-only overlay published: `docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv`. It records WBCS 2025 supersession (B4C-006), recruitment-notice vs syllabus-source split (B4C-016), three branch-specific KMC SAE advertisements sharing one PDF, and shared WBSSC/P&RD/co-operative/WBMSC/court portal locators that must not be treated as duplicate cycles. This is not a full 69-row adjudication and does not freeze the denominator. Remaining cycle/route sufficiency, review-required/unverified evidence and exact source custody remain open.

## B2G-7.0 Session 273 — source inventory and denominator blockers

Session 273 inventoried repository-held syllabus/scheme evidence. B2G-7.0 remains ENTRY GATE NOT MET. Current blockers:

1. **WBCS 2025 supersession:** B4C-006 points to the April 2025 two-paper PDF, later cancelled by PSC Notice 1. Gazette Notification 695 and PSC Notice 2 govern WBCS 2025. Preserve B4C-006 and publish an append-only supersession adjudication before denominator use.
2. **Source custody gap:** only WBCSC 27th SET 2025 notice and WBSSC Rules 2025 are retained as issuer PDFs + extracted text in `docs/m3/notices/`; these are respectively an eligibility test and a selection framework, not direct recruitment-cycle syllabus sources. Several full official syllabus inspections (Misc 13/2024, Forest 2018, Fire Operator 2018) survive as reports/transcriptions, but raw PDFs are not retained in the repository.
3. **Cycle mapping gap:** 35/35 families have a candidate/lead, but only 21 families have a verified bounded recruitment candidate; 9 families have review-required-only recruitment evidence and 3 have unresolved/unverified recruitment leads. This does not prove family completeness.
4. **Route population gap:** eligibility tests, promotion selection, limited departmental exams, frameworks, indicative notices, drafts, related-ad lineage and direct recruitment must be separate denominator populations.
5. **Candidate adjudication:** 16 recruitment candidates remain review-required and 9 unverified leads remain. Third-party issuer copies cannot be promoted to first-party without evidence or an explicit qualified disposition.
6. **Syllabus denominator:** F1 register reports 0 topics/35 families; cycle-aware collections remain empty; family-level source_url is null 35/35. No cycle→stage→paper→subject→topic denominator can yet be frozen.
7. **B5 starter mismatch:** 21 academic curriculum/programme/course-index/revision leads have no verified recruitment-cycle mapping; exclude from recruitment syllabus coverage unless a specific eligibility/reference relationship is established.

Next: create append-only B4C adjudication overlay; resolve route and lineage populations; map exact recruitment notice vs scheme/syllabus vs corrigendum/result sources; adjudicate unresolved candidates; only then freeze denominator and author detailed B2G-7 plan. External acquisition requires separate owner approval. See Session 273 and `docs/b2g/B2G-7.0_EXISTING_SYLLABUS_EVIDENCE_INVENTORY_2026-12-06.md`.


## B2G-7.0 Session 272 — denominator remains open

The Session 272 69-row B4/R4 candidate inventory is a deduplicated documentary aid, not a complete cycle denominator. It deliberately includes verified bounded claims, review-required records, frameworks, statutory pathways, indicative notices, related-ad lineage, one explicit draft exclusion and unresolved family leads. Do not count framework/indicative/draft/unresolved rows as verified cycles. Remaining blockers: map every candidate to the 35 family records; establish family-to-cycle/employer/post/authority scope; resolve duplicates, related notice lineage and route splits; identify families with no exact cycle evidence; inventory existing cycle-specific syllabus artifacts; derive source-backed stage/paper/subject/topic denominator. B4/R4 PARTIAL; B5/R5 OPEN; B2G-7.0 ENTRY GATE NOT MET. No external retrieval or source acquisition authorized by this session. See Session 272 and `docs/b2g/B2G-7.0_CYCLE_CANDIDATE_RECONCILIATION_SESSIONS100-120_2026-12-06.md`.

## Session 270 — B2G-6 owner design acceptance and B2G-7 entry blockers

B2G-6.8 internal documentary consistency review is complete. Overall B2G-6 is ready for OWNER DESIGN REVIEW only; owner acceptance pending and no independent senior review occurred. It is not runtime-ready. B2G-7 readiness 7.0 remains BLOCKED until M5 B5/R5 source/denominator reconciliation, exact 21-row lead register verification/disposition, exam/cycle/stage/paper/topic denominator, syllabus-specific issuer evidence protocol, B2G-7 detailed plan and separate owner approval for acquisition. Do not begin syllabus content collection. No source fetch/network/runtime/Actions/account/DB/secrets/deployment/billing action.

## Session 269 — B2G-6.7 decision boundary (2026-12-06)

Recommended current posture is manual owner-reviewed evidence intake with static versioned evidence packages, only where acquisition is separately approved. No scheduled/on-demand network capture, Actions, Worker/Cron, DB persistence or automatic publication is authorized. Owner design acceptance remains pending. Runtime remains blocked by P0 transport/source admission/durable review-publication gaps and unknown account headroom; M5 remains NOT ACCEPTED and separate M6 closed.

## Session 268 — B2G-6.6 feasibility boundary (2026-12-06)

The offline model is complete, but $0 feasibility remains NOT ESTABLISHED. No approved pollable source-route denominator, per-source cadence/pagination/detail fan-out, measured payload/CPU, retention, DB/audit growth, reviewer load or owner-account quota headroom is known. Published quota ceilings are not available headroom; GitHub Actions remains prohibited for Tier 2. Any future runtime option is blocked pending separate owner scope approval and all P0 transport/source-admission/persistence/review gates. No account access, provisioning, payment method, billing, Actions, network or runtime action occurred.

## Session 267 — B2G-6.5 residual-risk confirmation (2026-12-06)

B2G-6.5 records but does not close the major security blockers. P0: no connection-time DNS resolution/pinning/peer verification or safe redirect enforcement; no real host/publisher ownership and tenant admission; no durable authenticated review, atomic persistence and revision-bound publication barrier. P1: hostile parser/prompt injection controls, archive integrity/freshness, rate/DoS, privacy/secret redaction and owner-account quota headroom remain unproven. No security test, source request, network, Actions, runtime, DB, secret, deployment or billing action occurred. B2G-6.6 must quantify workload and published quota ceilings without assuming account headroom.

## Session 266 — B2G-6.4 closeout and B2G-6.5 carry-forward (2026-12-06)

B2G-6.4 documentary evidence semantics are specified, but the following remain deliberately unproven and gate any implementation: real publisher ownership and independence adjudications; actual source freshness/availability; secure transport and host admission at runtime; durable evidence storage and authenticated human review; account-specific $0 headroom. These are not resolved by this document. B2G-6.5 must model SSRF/DNS rebinding, redirects/private IPs, hostile content/prompt injection, archive poisoning, impersonation/compromise, duplicate laundering, parser/supply-chain risks, data leakage and rate/DoS. No Actions/network/runtime/DB/secrets/deployment/billing/paid resources.

# Session 260 — post-seal blocker / qualification disposition (2026-12-06)

B2G-5 is **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS** under Option A. The scope-hierarchy conflict for G5 is resolved: B2G-5 is offline-only; scheduled Worker/Cron/network runtime is outside G5 and remains subject to the M5 v2 M6/M7 boundary.

- **B2G5-B01 Scope hierarchy:** **CLOSED FOR G5 SCOPE** by D-B2G-019. This does not authorize scheduled runtime; M5 v2 governs and G5 excludes Worker/Cron.
- **B2G5-B02 Batch atomicity:** **CARRY-FORWARD QUALIFICATION / OPEN FOR LIVE RUNTIME.** Offline model and fake-REST tests only; no live whole-batch transaction, durable commit marker, cross-process concurrency or durable recovery proof.
- **B2G5-B03 Secure transport:** **CARRY-FORWARD QUALIFICATION / OPEN FOR NETWORK RUNTIME.** Policy/threat model only; no actual HTTPS client, DNS/peer pinning, SSRF-safe fetch boundary, size caps or robots/rate enforcement.
- **B2G5-B04 Zero-cost capacity:** **CARRY-FORWARD QUALIFICATION / NOT ESTABLISHED.** Published free-tier limits recorded; owner account usage and workload headroom unknown. No provisioning or billing.
- **B2G5-B05 Generated-output push drift:** **RESOLVED FOR EXACT CANDIDATE** by successful exact-head runs 111/112; run 112 pushed generated output e392d16. No force-push.
- **B2G5-B06 Durable review/publication integration:** **CARRY-FORWARD QUALIFICATION / OPEN.** Offline lifecycle and canonical revision checks pass; actor authentication, reviewer authorization, durable audit/evidence and publication API/UI absent.
- **B2G5-B07 End-to-end pipeline:** **OWNER-ACCEPTED WITH QUALIFICATIONS.** Exact-head run 112: 77/77 Python tests and configured acceptance workflow PASS. No live transport or production persistence.

No independent senior reviewer participated. CI and internal review are not represented as independent review. No production runtime was built or approved. See D-B2G-019 and Session 260 report.

**Next work:** B2G-6 Watchdog Tier 2 walled-host/corroboration strategy, read-only inventory/design only; GitHub Actions remains prohibited for Tier 2 absent separate owner authorization. M5 remains not accepted; M6 closed; B2F G-11 deferred.

---

# Session 259 blocker reconciliation — 2026-12-06

- **B2G5-B05 Generated-output push drift:** latest exact candidate `21ec9003344850449e4404916c446fd9609caae4` completed run 112 SUCCESS; generated output `e392d16c78b32fd992b85df31c332db44a3fb42c`. Prior run 109 push race remains historical and is superseded by successful exact-head runs 111 and 112.
- **B2G5-B06 Durable review/publication integration:** Session 258 canonical initial/correction SHA-256 checks remain; Session 259 adds test evidence that same-as-published correction hashes are rejected and invalid/no-op attempts do not mutate pending revision state. Authentication, reviewer permissions, durable evidence/audit and publication UI/API remain OPEN.
- **B2G5-B07 End-to-end pipeline:** latest exact-head run 112 passed 77/77 Python tests and configured offline integration/regression gates. No live source transport or production persistence.

Exact candidate `21ec9003344850449e4404916c446fd9609caae4`; run 47633450799 / run 112 SUCCESS; generated-output commit `e392d16c78b32fd992b85df31c332db44a3fb42c`; artifact 15981016179. See Session 259 report. All other B2G-5 blockers B01–B04 remain unchanged; B2G-5 remains open.

---

# Session 258 blocker reconciliation — 2026-12-06

- **B2G5-B01 Scope hierarchy — OPEN / BLOCKS SCHEDULED RUNTIME:** unchanged. B2G-0 Worker/Cron proposal conflicts with M5 v2 M6/M7 boundary; no owner scope decision recorded.
- **B2G5-B02 Batch atomicity — OPEN / BLOCKS LIVE PERSISTENCE:** unchanged. Offline in-memory manifest/recovery tests do not prove a database transaction, durable commit marker, cross-process concurrency or whole-batch visibility.
- **B2G5-B03 Secure transport — OPEN / BLOCKS NETWORK RUNTIME:** unchanged. Offline policy only; no DNS/socket/peer pinning/HTTP client or end-to-end robots/rate enforcement.
- **B2G5-B04 Zero-cost capacity — NOT ESTABLISHED:** published free-tier limits exist; actual account usage and source workload headroom remain unknown.
- **B2G5-B05 Generated-output push drift — RESOLVED FOR EXACT CANDIDATE 212b94f:** run 109 failed only because it attempted to push from an older checkout; run 111 on exact candidate 212b94f completed SUCCESS and pushed generated Life output commit b31858b. No force-push.
- **B2G5-B06 Durable review/publication integration — OPEN:** Session 258 closes the revision-format consistency gap (initial and correction hashes canonical SHA-256). Actor authentication, reviewer permissions, durable evidence/audit and publication UI/API remain unimplemented.
- **B2G5-B07 End-to-end pipeline — IN PROGRESS / OFFLINE ONLY:** run 111 passed 77/77 Python tests and configured acceptance checks, including the capture/family-reader/batch/review offline vertical slice. No live source transport or production persistence.

Exact candidate `212b94f206c07c0e47534ce5e5444388c596819f`; run 47632844948 / run 111 SUCCESS; generated-output commit `b31858bf1ad1d1eb514a2d45fc6f238169889cd5`; artifact 15980696126. See Session 258 report. B2G-5 remains open; B2F G-11 deferred; M5 not accepted; B2G-6/M6 not started.

---

# Current B2G-5 blockers — Session 248

- **B2G5-B01 Scope hierarchy — OPEN / BLOCKS SCHEDULED RUNTIME:** M5 v2 places Worker/Cron scheduling in M6/M7; B2G-0 Tier 1 runtime remains a proposal. Owner scope direction unresolved.
- **B2G5-B02 Batch atomicity — CONFIRMED OPEN / BLOCKS LIVE PERSISTENCE:** fake-REST failure injection against existing M5SupabasePersister shows all Stage 1 rows and a partial Stage 2 set can remain after response loss. Retry resumes idempotently, but there is no whole-batch transaction/commit marker; COMPLETE_EMPTY is a no-op with no durable poll record. No DB transaction, durable journal, distributed lock, cross-process concurrency or whole-batch visibility proof.
- **B2G5-B03 Secure transport — OPEN / BLOCKS NETWORK RUNTIME:** offline URL/path/redirect/DNS-answer policy hardened and threat model documented; no HTTP client, DNS resolution, socket pinning, peer validation, streamed caps, timeout, robots or rate enforcement.
- **B2G5-B04 Zero-cost capacity — NOT ESTABLISHED:** published free-tier matrix exists; owner account usage/headroom and source workload inputs remain unknown.
- **B2G5-B05 Generated-output push drift — RESOLVED FOR RUN 47576704621 AND PREVIOUS ELEVEN ACCEPTANCE RUNS:** latest exact-SHA run fast-forward-pushed generated output commit 02bba01...; no force-push. Twelve successful runs do not prove indefinite cross-run determinism.
- **B2G5-B06 Durable review/publication integration — OPEN:** approval/publication/correction audit events now bind exact revision hashes and capture references, but actor authentication, reviewer permissions, durable evidence/audit and publication UI/API remain unimplemented.
- **B2G5-B07 End-to-end pipeline — IN PROGRESS:** offline vertical slice reuses M5 source_capture, family_reader and Stage 1/Stage 2; family-reader states map to COMPLETE_ITEMS, COMPLETE_EMPTY, PARTIAL or MALFORMED with strict counts; incomplete paths fail closed; batch recovery/replay and capture-linked, revision-bound review evidence tested. No production integration.

Latest combined evidence: Actions run **47576704621** SUCCESS on tested SHA **71990f4227372f33162af0111cc81643931798d8**; **75/75 Python tests**; full B2G-4.6 acceptance workflow PASS; generated output commit **02bba010d17fa3087e9bf9f7e3925e8a67db76e1**; artifact **15956239275**. PR #15 OPEN/DRAFT/UNMERGED. No network polling, DNS/socket/HTTP, Worker/Cron, live DB/schema/SQL/write, secret, deployment, billing or paid resource.

---













## Session 241 — additional B2G-5 design blockers (2026-12-06)

Exact-source review further confirms: (1) current capture origin validation accepts HTTP and does not resolve/reject private/link-local/loopback/metadata IPs or prevent DNS rebinding; (2) same-origin redirects do not prove safe destination IP; (3) discovery and REST reader network safety depends on injected fetcher; (4) some fetcher tuple forms omit redirect evidence; (5) persistence success responses are unbounded and service-role destination is not pinned to an approved project; (6) process-local pacing is not a global per-host rate limit. A shared transport boundary and offline adversarial tests are prerequisites before runtime.

Snapshot lifecycle must keep incomplete/blocked/unrecognised/error polls from creating disappearance events. Batch persistence requires transaction/commit visibility and crash/retry recovery. See Session 241 and architecture review.

## Session 240 — B2G-5 runtime implementation blockers (2026-12-06)

B2G-5 remains design-only. Runtime implementation is blocked by:
1. **Scope hierarchy conflict:** B2G-0 Tier 1 proposal includes Worker/Cron; M5 v2 baseline explicitly moves scheduling/Worker/Cron out of M5 to M6/M7. No runtime decision may silently override M5 v2.
2. **Persistence atomicity:** current `persistence.py` uses sequential Stage 1 and Stage 2 REST requests. It is retryable per key but not an all-or-nothing batch transaction; partial persisted rows can remain after later failures.
3. **Transport security:** source capture safeguards differ across readers; shared SSRF/DNS/private-IP/redirect/scheme/size/content-type/rate limits are not yet demonstrated end-to-end.
4. **Cost feasibility:** Cloudflare Worker CPU/subrequest and Supabase storage/egress usage for representative workload are unmeasured; account-specific plan/project/quota headroom is not verified. Free-tier verdict NOT ESTABLISHED.
5. **Publication lifecycle:** stable business notice identity, dedupe/correction/supersession, human review and publish state are outside the current M5 reader/persistence contract.

No Worker/Cron/Supabase resource/schema/write/secret/deployment/paid service/Actions dispatch until gates and separate approval. B2F G-11 remains deferred. See Session 240 and `docs/b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md`.

## Session 239 — B2G-4 qualified acceptance; B2G-5 constraints (2026-12-06)

B2G-4 no longer has an owner-acceptance blocker. It is OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS. The five unresolved limitations remain visible: physical Android/browser; manual keyboard/screen-reader; 200% zoom/reflow; live HTTP/Cloudflare preview; snapshot atomicity NOT_PROVEN_NON_ATOMIC.

B2G-5's immediate design blockers/constraints are: (1) existing `app/jobs/_watch/` and M5 persistence overlap must be mapped before proposing components; (2) current Supabase adapter's service-role and multi-request/partial-failure behaviour requires threat-model and transaction/idempotency review; (3) Worker/cron/Supabase cost and free-tier feasibility is unverified for the owner's account; (4) source-fetching SSRF, redirect, response-size, parser and untrusted-content boundaries need explicit design. No live resource, credential, DB/schema/write, scheduled job or deployment until separate owner approval. Strict zero-budget boundary. B2F G-11 remains deferred.

Report: `docs/project-control/session-reports/SESSION-2026-12-06-239-senior-B2G4-owner-acceptance-and-B2G5-watchdog-tier1-bootstrap.md`.

## Session 238 — B2G-4.6 technical gate disposition (2026-12-06)

No remaining automated code/test blocker is known for the defined B2G-4.6 technical gate. Actions run 47562112030 (run #35) SUCCESS on exact source candidate `4fd62816115788a4e20cbd353144bf002e9b3916`; generated-output/current head `71008b781c8cf5ff33c050db32268fd39a07b303`. Cross-route suite 7,727 assertions; 658 detail routes; 662 search results; 732 sitemap paths; route reconciliation 688/688/688; seven notice fragments; 13,843 links zero broken/missing; frozen manifest 10/10 before/after; protected inputs unchanged; diff-check PASS. See Session 238 report.

**Remaining closure conditions, not code failures:** explicit owner acceptance of B2G-4 qualified closure; manual Android/browser/keyboard/screen-reader/200% zoom/live HTTP/unknown-route/Cloudflare checks remain unrun; snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. Do not mark overall B2G-4 SEALED or start B2G-5 before owner acceptance. B2F G-11 remains deferred.

## Session 236 — B2G-4.4 blocker disposition (2026-12-06)

No remaining code/test blocker is known for the defined B2G-4.4 technical exit gate. B2G-4.4 TECHNICAL PASS. Actions run 47559031311 SUCCESS on source candidate aaef783f772295e2b1c301867fae5015756ab8f8; generated output head at acceptance f82d3c9d31e7b40f01bf2435ed69bb0a3dea144f. PR #15 OPEN/DRAFT/UNMERGED. B2G-4.4 suite: 6,531 assertions across 35 exam-family and 348 post routes; B2G-4.3 regression 2,419 assertions; 124 Node tests + 33 M2B + 10 B2G-4.2 fixtures; token contract 65 tokens/10 status pairs/min contrast 8.45:1; Jobs 688 pages; Life 38 pages/30 rules/8 windows; 13,843 links zero broken/missing; 688 expected/generated/sitemap routes; seven notice fragments; ten frozen snapshot artifacts exact before/after; protected canonical inputs unchanged; diff-check PASS. Artifact 15948774199, SHA-256 206e2a5b526f3279e44fa4548ea854dcc589b2e30a05fda998459a327fbd4afb. Full report: docs/project-control/session-reports/SESSION-2026-12-06-236-senior-B2G4-4-exam-post-detail-technical-pass-and-B2G4-5-handover.md.

B2G-4.5 is active; overall B2G-4 remains open until 4.5 and 4.6 pass and owner explicitly accepts 4.6. Retained non-blocking qualifications: no manual device/browser/accessibility/live HTTP/Cloudflare preview; snapshot atomicity NOT_PROVEN_NON_ATOMIC. B2G-4.2 remains owner-accepted/sealed; B2F G-11 deferred.

## Session 235 — B2G-4.3 technical blocker disposition (2026-12-06)

No remaining code/test blocker is known for the defined B2G-4.3 technical exit gate. Final Actions run 47556941873 SUCCESS; 2,419 authority-profile assertions across 268 routes; full regressions, Jobs/Life generation, route/sitemap/link reconciliation, frozen-input checks and diff-check passed. PR #15 application/generated-output head at acceptance: `938cfb432a37c0977dac341443a36e18d65904ad`, OPEN/DRAFT/UNMERGED. See Session 235 report.

B2G-4.4 is the active next work item. Overall B2G-4 remains open until 4.4, 4.5 and 4.6 pass and the owner explicitly accepts the 4.6 closure. No B2G-5 yet.

Retained qualifications, not blockers to the defined B2G-4.3 offline technical gate: physical Android/browser/manual keyboard/screen-reader/200% zoom/reflow, live HTTP/unknown-route and Cloudflare preview not run; snapshot atomicity NOT_PROVEN_NON_ATOMIC. B2G-4.2 remains owner-accepted/sealed with those qualifications. B2F G-11 remains deferred. No production, main, DB, data, secrets, billing, paid services, merge or deployment.


## Session 234 — B2G-4.2 closed with owner acceptance (2026-12-06)

No remaining code/test blocker is known for B2G-4.2's defined technical exit gate. Owner accepted the technical pass; B2G-4.2 is SEALED WITH QUALIFICATIONS. Retained qualifications: physical Android/browser/keyboard/screen-reader/200% zoom/reflow and live HTTP/unknown-route checks not run; snapshot atomicity NOT_PROVEN_NON_ATOMIC. PR #15 remains OPEN/DRAFT/UNMERGED. B2G-4.3–4.6 remain planned; overall B2G-4 is not closed. B2G-4.3 is explicitly deferred to the next session/agent.

## Session 233 — B2G-4.2 technical blockers cleared; owner acceptance pending (2026-12-05)

The prior environment blocker is resolved by owner authorization to use GitHub Actions. Dedicated workflow .github/workflows/b2g42-acceptance.yml runs on GitHub-hosted Node 22/Python 3.12. Final run 47552213792 is SUCCESS; see Session 233 report.

No remaining code/test blocker is known for the defined B2G-4.2 technical exit gate. Vacancy/notice fixtures, generated output, Jobs/Life generation, M4 and B2G-2 regressions, route/sitemap/link checks, frozen-input checks and whitespace check passed. PR #15 final head: f47f5267702384ff6f11c21b4faf26d9928b8271; OPEN/DRAFT/UNMERGED.

Remaining qualifications:
- Owner acceptance is pending; do not seal B2G-4.2 without explicit approval.
- Physical Android/browser/keyboard/screen-reader/200% zoom and live HTTP/unknown-route tests were not run.
- Snapshot atomicity remains NOT_PROVEN_NON_ATOMIC as a separate pipeline qualification.
- Cloudflare Pages preview is separate from Actions; no production deployment was initiated.
- B2G-4.3, 4.4, 4.5 and 4.6 remain planned; B2G-4 overall is not closed.

## B2G-4.2 Session 231 — owner-approved acceptance gate attempt

Current PR #15 exact head `869568a62d7ba2eb41ba7a028d1a74e676336552`, OPEN/DRAFT/UNMERGED. Exact-head Actions runs/status both empty; no dispatch. Fresh shallow clone into disposable `/tmp/apexia-b2g42-acceptance` failed with `Could not resolve host: github.com`. Individual source inspection is available, but no full repo runtime checkout. This is an environment blocker, not a technical pass. Isolated helper 10-assertion PASS and source review remain narrow evidence. Required next: owner-run exact SHA disposable checkout; freeze JSON/CSV/NUMBERS hashes; syntax/focused/M4/Life/Jobs/B2G2-M2B suites; Jobs generator immediately followed by Life generator; route/sitemap/internal-link/seven-detail/output checks; data parity and complete clean diff. B2G-4.2 IN PROGRESS / NOT ACCEPTED / NOT SEALED. Report Session 231. No Actions, merge, push, deploy, data/output/production/archive mutation.

## Session 230 blocker update (2026-12-04)

Source review strengthened confidence in helper/template contract but has NOT removed the primary acceptance blocker: no exact-head full checkout and full Jobs/Life generator + regression/output acceptance run. Do not interpret source review or isolated 10-fixture PASS as a full pass. Required clean disposable exact-SHA validation, route/sitemap/link parity, frozen artifact and NUMBERS hash preservation, full diff review and clean status remain open. Browser/device/accessibility/live HTTP/Cloudflare preview remain qualifications. B2G-4.2 stays IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Session 222 validation update (2026-12-04)

Focused source/helper fixture now PASS: copied exact remote helper/test files in isolated local directory; Node v22.16.0 syntax checks both PASS; 10 assertions PASS. **Remaining blocker:** no full repository checkout validation; generator integration/build.mjs syntax, Jobs then Life generation, route/sitemap/link/output and frozen data/NUMBERS checks remain NOT RUN. Do not seal B2G-4.2 yet.

## Senior Session 222 — B2G-4.2 validation blocker (2026-12-04)

- First implementation committed to PR #15 branch: helper for HTTPS source-link projection and recorded notice state; vacancy detail template uses paired notice href fallback and separates recorded state from derived status; ten fixture assertions added.
- **BLOCKER:** Node runtime, fixture test, syntax, Jobs generator, Life generator, full regression, route/sitemap/link/output review have not yet been run against exact candidate. No technical PASS/seal claim.
- **Safe validation required:** clean/disposable checkout; Jobs generator clears `public/jobs`, so run Life Engine generator immediately after; compare frozen data/NUMBERS and all output.
- Browser/device/accessibility/live HTTP/Cloudflare evidence remains outstanding; current preview after commits not checked.

## Senior Session 221 — current B2G-4 status (2026-12-04)

- **B2G-4.1:** OWNER-ACCEPTED / QUALIFIED CLOSURE. Session 221 route inventory and contract evidence recorded in `docs/project-control/session-reports/SESSION-2026-12-04-221-senior-B2G4-1-qualified-closure-and-B2G4-2-continuation.md`.
- **B2G-4.2:** OWNER-AUTHORIZED / IN PROGRESS / NOT SEALED. Implement sourced vacancy/notice details only; retain explicit missing/unknown/conflicting semantics and validated links; no inferred eligibility/deadline/post relationships.
- **Candidate/source blocker:** Remote project-control history still has an older Session 214 checkpoint reporting B2G-3.2 implementation pending and B2G-4 not started. The Session 221 archive has a dirty recovery candidate not proven integrated to remote HEAD. Reconcile exact source/candidate before modifying app files; preserve archive dirty worktree.
- **Evidence qualifications:** browser/device/accessibility/live HTTP/Cloudflare and snapshot atomicity unverified. Do not claim them PASS.
- PR #15 remains OPEN/DRAFT/UNMERGED; main and production unchanged. Zero budget; no Actions, paid resources, DB/schema/auth/secrets/billing or deployment/merge actions.

## Current blockers and next gates — Session 211 (2026-12-03)

- **B2G-2.7 / 2.8 / 2.9:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS. No further B2G-2 implementation gate remains open. Do not repeat checks absent new evidence or a defined trigger.
- **Application commit:** `ca55c2920b526ee00169d4dfcadb90a8950bc311` is local-only and unpushed. Do not claim the remote branch contains integrated application output.
- **Branch reconciliation:** Session 211 docs publication is based on remote history, while the owner's local branch contains the application commit. After docs publication, refs diverge. Next senior must fetch and inspect the graph; do not merge/cherry-pick/rebase/push/force-push without deliberate review and required approval.
- **Snapshot atomicity:** NOT_PROVEN_NON_ATOMIC. Ten Git blob hashes match, but same-transaction atomic generation is not proven. No future snapshot refresh until complete generator, coherent source capture, deterministic staging/atomic publication/rollback and DB restore rehearsal are completed and approved.
- **Browser/accessibility/performance:** Playwright/Chromium checks NOT RUN: a11y tree, keyboard, responsive overflow, offline and axe/performance. Physical Android, screen-reader and 200% zoom remain open. Do not claim WCAG 2.2 AA or p95 performance.
- **Next planned work:** B2G-3 Jobs hub and search; begin with blueprint/roadmap audit and scoped plan.
- PR #15 remains OPEN / DRAFT / UNMERGED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 NOT ACCEPTED.
- Zero paid spend; no Termux-Ubuntu route; no production/DB/secrets/Actions/deploy/merge/PR-close or application push without separate owner approval.
- Full evidence/handover: `docs/project-control/session-reports/SESSION-2026-12-03-211-senior-B2G2-7-exact-candidate-validation-qualified-seal-and-full-handover.md`.

---

## Current blockers and next gates — Session 209 (2026-12-02)

- **B2G-2.7 IN PROGRESS / NOT ACCEPTED.** Owner-run Jobs generator succeeded in disposable detached worktree at e821b999efd825ac90ac65908fd5cf27367e3012: 688 pages, no dangling relation slugs, counts match NUMBERS. Canonical public/data/jobs/** and docs/NUMBERS.json unchanged.
- The first Jobs-only generator run removed the existing public/jobs/life/** subtree and Life assets. Investigation proves this is an expected intermediate effect, not retirement: Jobs generator recursively clears public/jobs; app/jobs/life/_gen/build-life.mjs explicitly must run after it and rebuilds Life routes/assets. **Immediate next command in same preserved sandbox:** node app/jobs/life/_gen/build-life.mjs.
- Preserve $HOME/apexia-b2g2-7-sandbox; it is dirty and contains the useful first-run diff. Main checkout $HOME/apexia-b2g1-work was reported clean and untouched. Never reset/clean/delete sandbox or run generator in main checkout.
- After Life generation: run npm run check:b2g1-snapshot; verify all ten manifest artifacts, canonical data bytes, feeds/sitemap, shared assets, Jobs/Life links, full route inventory and generated output. No hand edits to generated HTML.
- First run git diff --check found trailing whitespace at line 34 in 28 generated authority pages. Cause not yet established; inspect source template and fix narrowly only if justified, otherwise record bounded warning.
- **B2G-2.8:** exact-SHA runtime suite and browser/device/keyboard/screen-reader/200% zoom validation still pending.
- **B2G-2.9:** docs and explicit owner acceptance required before B2G-2 seal.
- B2G-1 remains sealed with qualifications under D-B2G-006; waiver B2G-1-only. B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.
- Full handover/evidence: docs/project-control/session-reports/SESSION-2026-12-02-209-senior-B2G2-7-controlled-generator-investigation-and-handover.md.

---
## Current blockers and next gates — Session 208 (2026-12-02)

- **B2G-2.6:** complete with validation qualification. Source-level category-chip target corrected to 44px; nine regression tests committed; two-pass source check 10 PASS / 0 FAIL. Browser/Android/keyboard/screen-reader/200% zoom runtime is not run and remains for 2.8.
- **B2G-2.7:** next hard task. Generated `public/jobs/**` output is stale relative to current generator/data and corrected 2.4 shell. Generator removes/recreates the output tree. Require exact clean worktree and disposable checkout before running; compare every route and asset; prove canonical JSON/CSV/NUMBERS/relations are byte-identical. Do not hand-edit generated HTML.
- **B2G-2.8:** run token, core component + break-it, layout, domain and accessibility test commands on one exact clean-checkout SHA; perform one focused correction/recheck round only if needed; include browser/device validation where available.
- **B2G-2.9:** documentation and explicit owner acceptance remain after validation.
- **B2G-1:** SEALED WITH QUALIFICATIONS under D-B2G-006 / Session 201; waiver is B2G-1-only.
- **B2F G-11:** DEFERRED / OPEN / NOT SEALED. **M5:** NOT ACCEPTED.

---

## Current blockers and next gates — Session 207 (2026-12-02)

- **B2G-2.5:** complete with validation qualification. Eight Node tests and the opt-in runner are committed; Node execution is deferred to B2G-2.8 exact-SHA validation. No implementation defect was identified in the two-pass source/data review.
- **B2G-2.6:** next task — accessibility and responsive hardening, including source/keyboard/landmark/contrast/reduced-motion review and device/browser evidence where available.
- **B2G-2.7:** generated-output integration is a known hard integration task. Current `public/jobs/**` is stale relative to the frozen data/current generator/2.4 source shell. Run only in a clean/disposable checkout; inspect all generated routes/assets and verify canonical data byte identity. No manual generated HTML edits.
- **B2G-2.8:** run the token, core component + break-it, layout and domain Node commands on one exact clean-checkout SHA; perform one focused correction/recheck round only if a failure is found.
- **B2G-1:** sealed with qualifications under D-B2G-006 / Session 201. Its independent-review waiver is not transferable to other milestones.
- **B2F G-11:** DEFERRED / OPEN / NOT SEALED. **M5:** NOT ACCEPTED.

---

## Historical Session 200 — pre-Session-201 seal checkpoint (superseded)

Owner approved D-B2G-005. B2G-1 is now the immutable, integrity-pinned static Jobs snapshot plus its validated static consumers. The following are **removed from B2G-1 blockers and transferred to B2G-2 as hard prerequisites before any future refresh/replacement**: complete clean-checkout generator; source-approved same-transaction relations + NUMBERS capture; deterministic staging/atomic publication/rollback; database-level restore rehearsal.

**Closed/verified for frozen B2G-1:** F03; F07; ten-file manifest integrity (10/10 current branch blob hashes); Session 195 exact-head offline validator (22 PASS / 6 WARN / 0 FAIL), five static CSV parity, freshness and vacancy projection parity; Session 169/PR preview build evidence with unchanged application tree through current docs-only HEAD; Session 170 file-integrity tamper/restore; Session 197 restricted source capture, row-set parity and cleanup.

Data warnings are accepted as explicit null/unverified dispositions, not promoted to facts: register denominator/currentness; 35 exam family URLs null; 59 legacy authority edges compatibility-only; unresolved PSC details null; 336/348 post URLs null (12 enrichments preserved); vacancy_post zero only in frozen snapshot; 50 departments/238 post_department edges withheld. External third-party consumers cannot be enumerated; no public artifact path, schema or byte changes were made, and no claim is made that external consumers do not exist.

**ONLY REMAINING B2G-1 SEAL BLOCKER: independent review.** PR #15 review count 0; review-thread count 0. Self-review is not independent. Obtain one independent reviewer approval or a documented findings disposition. Do not reopen F03/F07 or the transferred generator/recovery work for B2G-1. See Session 200 report.

---

## Session 199 — F03/F07 removed from active blockers; true remaining gates isolated (2026-12-02)

**CLOSED:** F03 family-source semantics/HTML consumer and F07 cycle-scoped role model/consumers. Session 150 contract + Session 151 exact candidate runtime/HTML evidence, Session 169 Cloudflare-tested application tree, Session 195 exact-head validator and current exact-head Cloudflare success support closure. Current source fields remain intentionally null where family-wide or exact-cycle first-party evidence is absent. The 59 legacy associations remain compatibility-only; no blanket conversion is required. Session 196 closes the bounded six-PSC semantic triage. Do not repeat broad F03/F07 research absent new first-party evidence or concrete contradiction.

**Still genuine B2G-1 blockers under the original plan:**
1. Full clean-checkout source generator and complete primary field lineage are not established (external untracked q.py dependency; NUMBERS generator absent; some authority/exam/register transforms unresolved).
2. Cross-artifact atomicity is not established: Session 197's 15-table capture is coherent within one statement, but committed relations and NUMBERS are not proven to derive from that same transaction.
3. Database-level restore/recovery has not been rehearsed; Session 170 is only a committed-file manifest corruption/restoration test.
4. Independent review is absent (PR #15 has no submitted review/review threads).
5. Third-party consumer/trust inventory is not established; residual register/post/vacancy provenance remains explicitly limited.

**Senior recommendation / OWNER DECISION REQUIRED:** approve a frozen-static-snapshot scope for B2G-1 and move full reproducible generator, shared-transaction publication and DB restore rehearsal to B2G-2 as a hard prerequisite before any future source refresh. Do not silently waive the original acceptance plan. See Session 199 report. B2G-1 remains NOT ACCEPTED / NOT SEALED until the owner chooses this scope or retains the original gates.

---

## Session 196 — bounded PSC six-record triage closed; residuals retained (2026-12-02)

The finite research/triage pass for `sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services`, and `forest-service` is now COMPLETE based on existing Session 93–147 evidence. Do not treat this as canonical correction or F03 closure. Residuals remain: MVI Technical detailed scheme/actual result unknown; ICDS syllabus unknown; Forest Service subject/post labels partially unsupported; cycle-level representation and family-scope exam source_url contract not approved; F07 exact role/cycle diff and consumer migration open. Preserve explicit nulls; no broad repeat research. The six validator warnings should be interpreted as semantic/canonical residuals, not absence of a bounded review. See Session 196 report.

---

## Session 195 — exact-head validation; six warnings retained (2026-12-02)

Owner-run exact-head validation at `8b086f63574873249a3ed8b23dfd503e7dc371ee` passed 22 checks with 6 warnings and 0 failures; all five static CSV projections were byte-identical, freshness semantics passed, and the final worktree was clean. This closes only the offline exact-head validation task. The following six substantive warnings remain OPEN and unwaived: (1) UDMA register evidence proves identity/listing only, not denominator/currentness; (2) six PSC-linked exam semantic reviews remain; (3) 59 legacy exam_authority edges remain compatibility-only with no exact cycle-scoped role evidence; (4) 35/35 exams lack first-party source_url; (5) 336/348 posts lack public first-party source_url, with 8 review, 1 candidate-only and 6/27 internally untraced without external source records; (6) vacancy_post has zero edges in the checked snapshot, not proof of live/current absence. Other source-capture security, lineage, reproducibility, atomicity/rollback, consumer, independent-review and Cloudflare acceptance gates remain separate and open unless independently evidenced closed. No warning or gate is waived. See Session 195 report.

---

## Session 185 follow-up — historical exporter recovered (2026-12-02)

A recursive search of the tracked Git tree located `docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py` (blob SHA-1 `40bdb46b93f9c536c012fc140768993ff9d66ed2`). This supersedes the initial statement that the relation exporter script itself was absent. The script is tracked, but imports `q.q` from the external, untracked absolute path `/home/user/apexia_kit/tools`; the helper is not in the repository. No attempt was made to execute it or access its credentials/database.

The historical script contains explicit SQL for departments (then withheld), post_department (then withheld), authority_post, exam_post, exam_authority, register_member, vacancy, notices, notice_vacancy, authority_contact and research_added_evidence. It confirms notice kind comes from `jobs.job_notices.kind`, not `kind_family`. It also confirms authority_contact and research_added_evidence are selected from `jobs.authority`.

**Notice identity is now historically mapped:** unique notice slug becomes notice_key; a colliding slug gets `slug + '-' + first 8 SHA-1 hex characters of normalized memo or title`. Vacancy-to-notice matching uses normalized non-empty memo against vacancy.notice_ref; title matching is used only if the notice memo is empty. Ambiguity aborts; derived pairs must exactly equal the database notice_vacancy pair set. Output is sorted by notice_key then vacancy_slug.

**Exporter defects/omissions:** the script does query jobs.vacancy_post(vacancy_slug, post_slug); it omits exam_cycles/exam_cycle_authority; it computes exported_on with `datetime.date.today()`; q.py connection/transaction/read-only semantics cannot be inspected; and it writes directly to the destination. Therefore the script is historical SQL evidence, not a safe executable capture path or proof of atomicity. The historical exporter query and its emitted snapshot both report zero vacancy_post rows; this is evidence for the 2026-11-22 snapshot only, not current live state.

Tracked `docs/m4/evidence/reconciliation/regen_public_posts.py` (blob SHA-1 `29ef20e0bf3f6ecb7b90019b5e262f0db1eaa037`) explicitly selects all 348 post rows using `slug,name,group_code,department_slug,source_url` from `jobs.post`. This confirms the 215 populated department_slug values are direct post-table fields, not rows derived from withheld post_department. Its credential path is external and the script was not run. M5 `build_register.py` builds family assignments, not public registers.json.

The contract and project-control records are amended to reflect this recovery. Relation SELECT lineage is historically verified for the queries present in the script, but runtime/live-currentness/transaction proof, vacancy_post, cycle sources, authority/exam/register primary JSON export lineage and the department withholding decision remain open. No generator, test, DB/SQL/capture, canonical mutation, Cloudflare, Actions, deployment, billing, merge or PR-close action occurred.

## Session 185 — full generation projection blockers (2026-12-02)

- **HIGH / OPEN — source lineage not fully verifiable:** the historic relation exporter/query helper is absent from tracked source and the NUMBERS generator is absent. The new field map is a source-reviewed candidate matrix; most DB-column-to-public-field transformations remain inferred. Do not implement a captured-data generator or claim verified lineage until exact SQL or equivalent independently reviewed derivations are recovered.
- **HIGH / OPEN — withheld department reference exposure:** 215/348 public post records contain non-null `department_slug` while `departments` and `post_department` arrays remain withheld. No canonical change made. Resolve explicitly before regeneration/publication.
- **HIGH / OPEN — exam-cycle source contract:** pinned 19-table schema has no cycle or cycle-authority tables, while renderer consumes both arrays. Empty arrays do not prove source completeness. Require separately versioned evidence-backed supplemental source or explicit no-population disposition.
- **MEDIUM / OPEN — notice edge identity:** `notice_vacancy` table has `notice_slug` / `vacancy_slug`; public relation also carries `notice_key`. Define unique lookup and fail closed on slug collision.
- **MEDIUM / OPEN — projection transforms:** contact_source path, exam JSONB-to-text conversion, authority role/authority_slugs array serialization, notice kind vs kind_family, register ordinal tie handling and relation sort/deduplication are not proven against the missing exporter.
- **Scope note:** the 14-table NUMBERS descriptor and required-column validator remain unchanged. No mechanical expansion to 19 tables. `watch_config` is a separate NUMBERS dependency; `vacancy_post` is required for the public relation even when empty.

No database/capture approval is implied. Existing B2G-1 data/provenance, F03/F07, atomicity, reproducibility, rollback/recovery, live schema, external consumer and acceptance blockers remain open.

## Session 183 — minimum NUMBERS projection added; runtime pending (2026-12-02)

The source-bundle validator now requires the minimum additional columns referenced by the 90-entry DB-labelled NUMBERS SQL inventory (89 table-query statements plus one literal constant). The map is `NUMBERS_REQUIRED_COLUMNS`; a self-consistent omission test removes `jobs.authority.confidence` and recomputes dependent hashes/snapshot ID. Static query-to-column mapping and its limitations are documented in `docs/b2g/B2G-1_NUMBERS_MINIMUM_SOURCE_PROJECTION_2026-12-02.md`. **Runtime validation PENDING** at the Session 183 implementation checkpoint. This is only a minimum NUMBERS metric projection, not the full relations/public artifact source projection. Do not claim capture readiness or run DB access. Existing live schema, source completeness, transaction, authenticity, reproducibility, atomicity and owner-approved capture blockers remain OPEN.

## Session 182 — fixture validator runtime passed; live capture still blocked (2026-12-02)

Owner-run exact-HEAD Termux evidence at `e266b68c9154192012b815f9637a7c15dd5f5bba`: four Node syntax checks PASS; source-bundle suite **28/28 PASS**; final worktree clean. The fixture-only validator now checks manifest fingerprints against an independently pinned canonical descriptor for the 14 NUMBERS source tables. This closes the fixture mechanics runtime gap only. The descriptor is not a live or complete database-schema fingerprint: it excludes FKs, indexes, policies, triggers, functions, grants, independent sequences, extensions and other DB objects. Current live schema, actual read-only/repeatable-read capture, transaction proof, authenticity, complete source coverage, reproducibility and atomicity remain OPEN. Capture contract remains NOT OWNER-APPROVED / NOT EXECUTABLE; no DB connection or capture. See Session 182 report.

## Session 179 — fixture-only prototype guard; runtime pending (2026-12-02)

The prototype validator now rejects every status except `fixture-only`, including `captured` even when the unkeyed snapshot ID is recomputed. The regression test was strengthened accordingly. This prevents the current mechanics validator from being mistaken for a capture verifier.

**Runtime validation PENDING** at exact code/test HEAD `9f06cdcf5770176ec20681b397e1ac7a59854e7f`; previous 26/26 evidence at b5176c0 does not cover this change. Schema fingerprint remains HIGH/OPEN and must be independently defined/computed. No database capture.

## Session 178 — schema trust and fingerprint blockers (2026-12-02)

- **HIGH / OPEN — schema fingerprint is not independently computed.** The validator only compares two 64-hex values supplied by the manifest. No canonical schema representation, independently pinned expected fingerprint, migration-derived fingerprint or live catalog fingerprint computation exists. The pinned migration blob SHA identifies the file, not the current live schema.
- **HIGH / OPEN — snapshot digest is not authenticity.** Snapshot ID is an unkeyed SHA-256. A manifest editor can change `status` to `captured` and recompute the digest. Current status-tampering test checks only stale-digest detection. No capture approval or provenance authentication is implemented.
- **MEDIUM / OPEN — incomplete schema conformance.** Column names and PK arrays match the 14-table contract, but SQL types, nullability, defaults, unique/check/FK constraints and indexes are not validated. PK value types are not bound to PostgreSQL types.
- **MEDIUM / OPEN — capture metadata is declarative.** UTC syntax and declared repeatable-read/read-only/same-connection/single-transaction fields are checked, but actual transaction behavior, source database identity and exporter commit existence cannot be proven by this offline validator.

The 26/26 synthetic fixture suite passed in owner-supplied fresh-session Termux validation at `b5176c0e4c3f6f504204ab2fb03b8efed8fe8cc8`; this closes fixture mechanics runtime only. It does not reduce live schema, source snapshot, provenance, reproducibility or capture-approval blockers. No database access or capture.

## Session 175 — allowlist hardening; revised test run pending (2026-12-02)

The source-bundle validator now enforces the 14-table column allowlists from the Session 173 contract and pins bundle status in the snapshot ID. Added two negative cases; suite is now 26 tests. **The revised 26-case suite has NOT been run** in this environment: raw GitHub source retrieval failed due DNS resolution, and no PR workflow runs exist for the latest commit. The earlier 24/24 result applies only to the earlier validator.

Owner's broad engineering authorization is acknowledged for safe offline work. It does not supply the exact database environment, explicit 14-table/column capture scope, demonstrable read-only capture route, transaction proof, private local storage/retention or no-write/no-schema-change guarantees required by the proposal. No DB connection/capture was made. B2G-1 remains NOT ACCEPTED / NOT SEALED.

## Sessions 171–173 — source generation and coverage blockers (2026-12-02)

- Clean-checkout generation remains NOT REPRODUCIBLE: untracked external query helper and absent NUMBERS generator.
- Atomicity remains NOT PROVEN: multiple source reads have no demonstrable shared transaction; relations and NUMBERS timestamps differ.
- The 90 DB-labelled metric queries are inventoried, not re-executed. 20 watch_config metrics have no committed source rows; authority/post/exam snapshots omit query-relevant fields; departments/post_department are withheld.
- Historical and file-derived NUMBERS metrics retain provenance gaps.
- Session 173's private bundle is design-only and not owner-approved. Session 174 validates synthetic bundle mechanics only; it does not reduce any live source-data blocker.

## Session 174 — fixture validator added; substantive data blockers unchanged (2026-12-02)

Fixture-only private source-bundle validator and synthetic suite are implemented; local result 24/24 PASS. This proves only offline validator mechanics. The schema fingerprint and repeatable-read/read-only/single-transaction metadata in fixtures are synthetic declarations, not observed database facts.

**No blocker is closed by this test:** atomic source snapshot remains NOT PROVEN; clean-checkout generation remains NOT REPRODUCIBLE; owner-approved capture remains NOT APPROVED; watch_config and omitted authority/post/exam fields remain incomplete; departments/post_department remain withheld; historical/file-derived NUMBERS provenance, exam/post provenance, F03/F07 semantics, vacancy_post, external consumers, rollback/recovery, independent review and owner acceptance remain OPEN. Do not connect to Supabase/PostgreSQL, run SQL, inspect credentials or capture data without the exact explicit owner approval described in Session 173. B2G-1 NOT ACCEPTED / NOT SEALED.

## Session 169 — exact-head Cloudflare and snapshot guard PASS (2026-12-02)

Owner-supplied Cloudflare log cloned exact HEAD `2e694e281915941b1afcb5e1fda5f452c238538c`. Both pre-build and post-build manifest checks PASS for all ten committed artifacts. Next.js compile/lint/types, 1,300 static pages/export, R18, gallery, editable reasoning export 88/88, asset validation and branch preview publication all PASS. Cloudflare reports deployment success. This supersedes Session 168's runtime-pending status.

**Still OPEN:** atomic source snapshot (`NOT_PROVEN_NON_ATOMIC`), clean-checkout generation reproducibility, rollback/recovery rehearsal, source/provenance and F03/F07 semantics, 238 withheld post_department relationships, zero vacancy_post edges, external consumer inventory, independent review and owner acceptance. The preview is not production-main. npm audit reports 8 advisories (1 moderate, 7 high); do not run forced fixes. See Session 169 report.

## Session 168 — snapshot integrity guard status (2026-12-02)

The repository now contains a committed ten-file snapshot integrity manifest and deterministic Node guard, wired into npm build before and after the build. This protects against accidental changes to the committed artifact bytes and detects build-time mutation. **It does not close atomicity or generation reproducibility:** manifest status is explicitly `NOT_PROVEN_NON_ATOMIC`; legacy relations exporter still depends on untracked external q.py/workspace and writes directly; NUMBERS generator remains untracked. Cloudflare runtime validation is PENDING for implementation checkpoint `29adb73df30886555cc1fba5c58b7d43612f851f`. Rollback rehearsal not run. Do not mark snapshot/recovery gate PASS yet.

## Session 167 — exact current data-gap reconciliation (2026-12-02)

This entry supersedes older blocker wording where counts or Cloudflare status have changed. Exact-head read-only inspection at `83b12ee77b2e6be957282a993c81984a500bfe47` confirms:
- Cloudflare/export runtime is no longer pending: Session 166 owner-supplied log passed exact tested app SHA `80208e30ccf74d3ba0f9bd66ac5bf0eacf9da19a`; later commits to current head are project-control-only. Do not treat this as production deployment or B2G-1 acceptance.
- WB-DA research-added evidence pointers are 13/13 present. Remaining warning is UDMA source qualification (identity/listing only; no statewide denominator/currentness). The broader 14-row research evidence map separately has one null URL for `ceowestbengal-wb-gov-in`.
- The six PSC-linked exam rows have bounded Session 136 dispositions (five correction proposals; MVI Technical 18/2024 safely remains evidence-limited with unsupported fields null), but canonical rows remain unchanged. Validator wording “require review” is stale/incomplete; semantic remediation remains OPEN.
- Post external-source ledger for the 27 untraced posts: 12 VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY, 6 without external-source rows. This is distinct from 336/348 public post source_url nulls (321 internally traced / 27 untraced).
- 35/35 exam family source_url null; 59 legacy exam_authority edges compatibility-only and 0 verified cycle-scoped role edges; 7 vacancies and 0 vacancy_post edges; 50 departments / 238 post_department DB-counted but public arrays withheld.
- Snapshot atomicity remains OPEN: relations exported 2026-11-22; NUMBERS generated 2026-11-21T06:45:56Z with source commit f6844f1 and database unknown; no shared manifest. Rollback/recovery remains OPEN / NOT TESTED. External consumer inventory remains UNKNOWN. Independent review and owner acceptance remain OPEN.

No canonical mutation or test execution occurred in Session 167. See `SESSION-2026-12-02-167-senior-B2G-1-current-data-warning-reconciliation.md`.

## Session 155 — lesson overlay blocker disposition (2026-12-01)

The former Cloudflare build blocker was traced to the intentional source-preservation guard rejecting a changed shared root-layout component. This was not a Cloudflare credits/quota/billing failure. All 88 preserved lesson URLs already have editable source routes. The frozen overlay has been removed from the build path; the archive remains read-only. A new assertion requires all 88 source-generated pages to exist and their main lesson markup to match the archived baseline, with current root-layout assets and source-owned mobile header CSS.

**Implementation committed:** `d1300889b61513fddc64a885f9b42c506036e40f`. Node syntax and 88-route fixture checks PASS. Actual Next build and exact-head Cloudflare preview remain PENDING; latest Cloudflare bot comment reports BUILD FAILED for application implementation commit `d1300889b61513fddc64a885f9b42c506036e40f`. Current PR head `ea231ceda232481a79214c192534003d2a26116e` differs only by seven project-control paths, so the failed build applies to the unchanged application tree. The log's exact failure cause is not available here. This blocker is not closed until the exact failure is diagnosed and a subsequent build succeeds. This blocker is not closed until the actual exact-head build succeeds and the 88-page assertion passes.

Other B2G-1 blockers remain unchanged and open: six substantive data warnings, 238 withheld post_department relationships, zero vacancy_post edges, unresolved vacancy/post evidence, snapshot atomicity/provenance, rollback/recovery, external consumers, independent review and owner acceptance.

## Session 154 live-head refresh — 85a86bc (2026-12-01)

GitHub PR #15 is OPEN / DRAFT / UNMERGED at `85a86bc88df3fe5849dad61e43080f615cb6fa0b`. Compare from tested candidate `58a2eaf439ae357683350ba45bae23c3ee7c91ec` is 24 commits across eight paths, all project-control documentation; no application/test/canonical-data paths changed. Cloudflare bot for this exact head reports **Build in progress** at last check (previous head `550ced9` had failed); do not infer success until a completed exact-SHA result is observed. Combined status and workflow-run collections are empty; PR review collection is empty. Rollback/recovery and snapshot/consumer/independent-review/owner-acceptance gates remain open.

Correction to Session 154 interpretation: commit 58a2eaf439ae357683350ba45bae23c3ee7c91ec changes only a validator comment; it does not change validator logic or emitted warning text. The exact-candidate output already correctly reports the UDMA source qualification. The earlier Session 154 wording that called this a validator-output/logic correction was inaccurate and is superseded. The 13/13 evidence_url pointers are present; the warning remains due solely to source qualification.

## Session 154 — exact-candidate validation and current preview (2026-12-01)

- Exact candidate `58a2eaf439ae357683350ba45bae23c3ee7c91ec` owner-run Termux rerun **PASS**: seven Node syntax checks, exam/cycle contract, data-foundation 20 checks / 6 warnings / 0 failures, freshness, five CSV byte-parity checks, isolated 688-page build, generated About assertion.
- Candidate-to-live-PR-head compare: 8 commits / 8 paths, all project-control docs only; current head `550ced9fffa5b2ddcc8b2e0dd14b110fe05c6fe9`. No app/test/canonical data changes since tested candidate.
- Cloudflare bot reports **Build failed** for exact current head `550ced9fffa5b2ddcc8b2e0dd14b110fe05c6fe9`; no current-head CI status/workflow runs or submitted reviews. Preview is not accepted.
- Remaining: branch-only rollback/recovery rehearsal; snapshot atomicity/provenance; external consumer inventory; six warnings and withheld/unlinked relationship populations; independent review; owner acceptance.

## Session 154 follow-on — WB-DA warning disposition (2026-12-01)

All 13 research-added WB-DA canonical evidence_url pointers are present. The remaining validator warning is due to source qualification, not missing pointers: the UDMA table lists 21 names while nearby narrative wording may imply 22 including KMDA; capture footer is 2025-10-10; current operational status and statewide completeness are not proven. Validator output correction committed at 58a2eaf439ae357683350ba45bae23c3ee7c91ec; exact-SHA rerun is required. No canonical data changed.

## Session 154 — verified live-head disposition (2026-12-01)

- Tested candidate `05658d01e058571797aa2343cf4b06d5f3fb9fab` is 24 commits behind current PR head `d26b15e039afb9973e6ff79936e18660129183da`; GitHub compare shows exactly nine changed paths, all docs/project-control. No app/test/canonical-data paths changed, so candidate runtime results remain applicable to current app/data tree (not a test rerun at current SHA).
- PR #15 OPEN / DRAFT / UNMERGED. No combined status checks, Actions workflow runs, or submitted reviews. Cloudflare's only returned bot result is a failure for older commit `0cf505e`; current-head preview is UNVERIFIED.
- Six validator warnings remain open/unwaived; 238 department relationships remain withheld; `vacancy_post` remains zero; snapshot atomicity and rollback remain unproven; external consumers remain unknown.
- Required next: bounded rollback/recovery rehearsal in a disposable local worktree (no production action); explicit snapshot provenance/atomicity disposition; close only evidence-backed warning subitems; request/obtain genuine independent review; recheck preview for exact current head without triggering Actions/deployment.

## Session 153 validation update — 2026-12-01

- Exact candidate `05658d01e058571797aa2343cf4b06d5f3fb9fab` owner-run Termux validation now PASS: contract, freshness, static CSV read-only parity (5/5), isolated Jobs build (688 pages, no dangling slugs, NUMBERS counts match), About disclosure assertion; data-foundation validator 20 checks / 6 warnings / 0 failures.
- This evidence is not GitHub Actions CI, not independent review, and not validation of a later application change. The six substantive warnings remain unwaived.
- Current PR #15 head observed `c2d576465b22d62287fec77e54337a80f81a6a66`, OPEN/DRAFT/UNMERGED. Current-head Cloudflare preview success is not established. Rollback rehearsal, snapshot atomicity, third-party consumers, independent review and owner acceptance remain OPEN.
## Session 153 — B2G-1 residual blockers (2026-12-01)

- New About-page evidence disclosure correction is implemented on candidate `05658d01e058571797aa2343cf4b06d5f3fb9fab`; focused and generated-page tests are added but NOT RUN. Session 151 PASS evidence applies only to earlier candidate `1ce43c3...`.
- Rollback/recovery remains OPEN / NOT TESTED. PR #15 is unmerged; no scratch-branch rehearsal has occurred.
- Snapshot atomicity/provenance remains OPEN: relations exported 2026-11-22; NUMBERS generated 2026-11-21; no shared manifest or reproducible in-repository complete snapshot generator established.
- External/third-party consumers remain UNKNOWN. Internal JSON/HTML/search/CSV/RSS/sitemap consumers are mapped in Session 153.
- `build.mjs` deletes/recreates `public/jobs/`; the committed `.gitignore` does not ignore the whole tree. Use only a disposable/clean checkout for build validation.
- Current-head Cloudflare preview success, independent review and owner acceptance remain OPEN. After the Session 153 project-control sync, Cloudflare bot reported a preview build IN PROGRESS for branch HEAD `a013e7e6384bde3c9460b28c7fd7d7b72241574c`; no successful result is recorded.
- Six Session 151 data warnings remain substantive and unwaived; 238 post_department relationships remain withheld; vacancy_post remains 0.

No source, relationship, vacancy, department or denominator invention; no waiver; no production/database write, deployment, Actions run or merge.

## Session 152 — F15 exporter safety disposition (2026-12-01)

- **F15 read-only parity: PASS** at candidate `1ce43c36d8c7b52f312878b82c28c1714cb535ab`; all five CSV projections byte-identical in owner-run `--check`.
- **F15 write guard: PASS by source review.** Write requires both explicit flags; no write-mode invocation was made and no regeneration is authorised.
- **Rollback/recovery remains OPEN / NOT TESTED.** PR #15 remains unmerged; no scratch-branch revert rehearsal has been performed.
- Snapshot atomicity, external consumer/trust, current-head Cloudflare preview, independent review and owner acceptance remain open. B2G-1 NOT SEALED.

## Session 151 — exact-HEAD validation update (2026-12-01)

- **F03/F07 implementation validation: CLOSED / PASS** for candidate `1ce43c36d8c7b52f312878b82c28c1714cb535ab`. Owner-run syntax, focused contract, five CSV parity, freshness, full validator (20 pass / 6 warnings / 0 failures), 688-page build and five generated HTML assertions all passed. See Session 151 report.
- Session 150's pending-validation statement is superseded by this later evidence; historical Session 150 report is not rewritten.
- Six validator warnings remain substantive: UDMA denominator/status qualification; six PSC-linked content reviews; 59 legacy exam-authority edges remain compatibility-only and zero verified cycle-role edges; 35 exam source_url nulls; 336 post source_url nulls with unresolved ledger groups; zero vacancy_post edges.
- Additional open blockers: 238 withheld post_department relationships; no atomic relations/NUMBERS snapshot manifest; external consumer/trust inventory unknown; rollback/recovery evidence incomplete; no current-head Cloudflare preview success; no independent review; no owner acceptance.
- PR #15 OPEN / DRAFT / UNMERGED. No Actions statuses/runs or independent reviews on the current head. Latest bot failure refers to older commit `55ff70b`; current preview result remains unverified.
- No gate waiver, source invention, production/DB write, Actions run, deployment, merge or PR closure. B2G-1 NOT SEALED.

## Session 150 — F03/F07 implementation status (2026-12-01)

- **Implementation candidate created:** `1ce43c36d8c7b52f312878b82c28c1714cb535ab`; owner-run exact-SHA validation pending.
- **F03:** family-level HTTPS source consumer implemented; null disclosure implemented; all 35 source_url values remain null. No cycle notice or authority homepage was substituted.
- **F07:** additive `exam_cycles[]` / `exam_cycle_authority[]` contract implemented as empty arrays; 11 controlled roles and exact-primary verification threshold added. Legacy 59 `exam_authority` rows and parallel `authority_slugs` unchanged; UI labels them role-unverified. No cycle/authority rows populated without exact evidence.
- **Runtime blocker:** Termux syntax, focused contract test, exporter parity, freshness test, full validator, static build and generated HTML assertions still need to pass at exact candidate SHA.
- Other mandatory gates remain open: 336 post source gaps; vacancy_post zero and unreadable attachments/conflicts; 238 withheld post_department edges; snapshot atomicity; trust/external consumer inventory; rollback/recovery; Cloudflare successful preview; independent review and owner acceptance.
- No waiver, source invention, production write, DB/Supabase action, Actions run, deployment, merge or PR closure. B2G-1 NOT SEALED.

## Session 149 — bounded closure status (2026-12-01)

- **Closed with exact-HEAD evidence:** WB-DA 13-row identity/listing evidence_url patch (canonical commit `8c1c9da0a856ff94e99f586588088660d4101bd0`); exact-head Termux syntax/exporter/freshness/data-foundation validation (18 checks, 6 warnings, 0 failures; five CSV projections byte-identical). UDMA source supports identity/listing only; denominator and operational-status limits remain.
- **Closed bounded research:** Session 136 six PSC-linked dispositions; do not repeat broad searches. MVI Technical remains null-preserving pending detailed first-party ad/scheme/actual occurrence.
- **Still mandatory/open:** F03 (35 exam source URLs null; HTML consumer ignores field; family/cycle contract approval needed); F07 (59 edges still conducting, 37 unbound, role-aware consumer/validator/legacy crosswalk and additive contract needed); 336 post source_url nulls; vacancy_post zero edges, two unreadable attachments and department conflicts; 238 withheld post_department edges; snapshot atomicity; external consumer/trust; rollback/recovery; Cloudflare preview failed at `e43ade7`; independent review and owner acceptance.
- **No waiver:** no source invention, no inferred vacancy/department edges, no blanket role conversion, no authority-homepage substitution, no production writes, no merge/deploy. B2G-1 remains NOT SEALED.

## Session 147 — F03 exam source URL/consumer blocker

All 35 exam source_url values remain null. A populated source_url would currently appear in exams.csv but not in the HTML exam page, which hardcodes “no official link”. Authority homepage URLs are not exam evidence. Several canonical exam families span multiple employers/cycles; do not set a scalar family URL from one cycle notice. Required: owner-approved family-vs-cycle field semantics, cycle-level evidence for composites, and conditional HTML consumer update. See Session 147 audit. No code/canonical changes.

## Session 146 — WB-DA evidence-pointer blocker

The 13/13 null canonical `evidence_url` blocker now has an exact 13-row proposal: populate only those WB-DA research-added rows with the official UDMA history page. Proposal CSV/MD: `docs/b2g/B2G-1_WBDA_13_EVIDENCE_URL_PATCH_PROPOSAL_SESSION146_2026-12-01.csv` and companion. Source supports exact listed identity, not operational status or statewide denominator. Raw HTML is not archived; page last updated 2025-10-10. **AWAITING OWNER APPROVAL / NOT APPLIED.** Do not modify the CEO row, 8 original-source members, WB-DA membership, register totals or any other field.

## Session 145 — F07 alias and host identity refinement

PSC legacy domain `wbpsc.gov.in` is supported only as alias/legacy-host provenance by first-party Announcement 122/2024; do not count 12 relation rows as 12 independent conductors. WBSSC old and current websites are the same Commission's hosts; old site is a notice publisher for 2nd SLST(AT) 2025 and official continuing host, not a second conductor. Current site identity is supported, but three current-host legacy edges still lack exact cycle/role binding. This resolves domain identity classification only, not the underlying 59-cycle relationship problem. Remaining 37 ledger rows unbound. No canonical/code changes.

## Session 144 — F07 cycle-evidence coverage

The 59-edge machine-readable ledger now makes per-edge evidence gaps explicit. Reconciled 59/59 legacy edges with zero mismatches; 30 evidence artifact pointers resolve. Four exact first-party URLs support bounded scope/role dispositions (P&RD DLSC 2024, PSC KPS 2016 finalisation, WBSEDCL MPP/2025/04); KPS PSC legacy domain is alias-only. **54/59 rows remain unbound to exact cycle/notice.** Do not treat candidate cycle IDs or role notes as approved canonical identifiers/roles. Next: exact notice binding for remaining edges and owner-reviewed additive cycle/role contract. See Session 144 ledger and report. No canonical/code changes.

## Session 143 — F07 consumer compatibility blocker

F07 is blocked not only by cycle/notice evidence but by public consumer semantics. At current code, every `exam_authority` relation is rendered as a conducting body, regardless of role. Authority profiles list all linked exams as “Examinations run”; exam pages render all linked authorities under “Run by”; the conduct directory counts any linked authority. The validator also requires exact parity with legacy `exams.authority_slugs`. A role-string-only change is ineffective and an edge-only deletion breaks parity. Required before canonical migration: owner-approved additive cycle-scoped relation model, role-aware UI/validator, explicit alias handling, legacy crosswalk and rollback. Evidence: `docs/b2g/B2G-1_F07_CONSUMER_COMPATIBILITY_AUDIT_SESSION143_2026-12-01.md`. No code/canonical mutation. F07 HIGH/OPEN.

## Session 142 — owner-approved post source patch and exact-SHA validation (2026-12-01)

The explicit owner-approval blocker for the exact 12-row source_url proposal and Session 141 field semantics is resolved. The approved 12 values were applied in data commit `54399477938b8fad95a826f5813cdffc1f35efaf`; compare confirms only posts.json and posts.csv changed, 12 additions/12 deletions each. Owner-run exact-SHA Termux validation: three syntax checks PASS; all five static CSV projections byte-identical; enhanced validator 18 checks passed, 6 warnings, 0 failures. Twelve of 348 posts now have source_url; 336 remain null. Focused freshness regression was not rerun in Session 142; Session 140 PASS remains separate evidence for unchanged code/test.

This closes only the approved 12-row source_url implementation/validation subtask. F03/F07, 13 null WB-DA evidence URLs, remaining 336 post provenance gaps, vacancy_post zero edges, department reconciliation/withholding, snapshot provenance, external consumer compatibility, trust, rollback/recovery, Cloudflare preview/build and independent acceptance remain open. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. No merge, deployment, production/DB/Actions/billing/secret action.

## Session 141 — post source_url approval boundary (2026-12-01)

- The 12-row source_url proposal has been rechecked against issuer sources. Exact URL evidence and limitations are recorded in Session 141 report.
- **Still blocked on owner decision:** explicit approval of the exact 12 source_url values and the field's v1 meaning (one first-party source supporting post identity/scope; not a current-open or live-monitoring claim). Upper Primary uses statutory Rules 2025; WBBPE PDF bytes timed out, though official indexed text confirms the notice. Do not mutate canonical posts.json until both decisions are explicit.
- Existing eight REVIEW_REQUIRED, one CANDIDATE_ONLY and six no-external-source records remain excluded. All 348 canonical source_url values remain null.
- F03/F07, vacancy/post, snapshot, external consumer, trust, rollback, Cloudflare preview and independent acceptance remain open.

## Session 140 — freshness runtime verification disposition (2026-12-01)

- **Freshness runtime gate: PASS for exact SHA `f4d16562055e4e34af0650a0fe85818d1fb4a2de`.** Owner-run in isolated Termux archive checkout; Node v24.22.3; four exact Git blob hashes verified; all four syntax checks passed; focused regression output: `B2G-1 freshness semantics: PASS`. Original local checkout preserved; no branch reset/overwrite.
- This closes only the focused freshness syntax/regression blocker. Session 135's validator/parity results remain applicable to the unchanged nine-file scope; six warnings are not waived.
- Snapshot pairing, F03, F07, post provenance, vacancy/post, external consumer, trust, rollback/recovery, Cloudflare preview and independent acceptance remain open. No canonical changes.
- B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN.

## Session 139 — freshness implementation verification (2026-12-01)

- **Freshness implementation:** present on current PR head. Four current blob SHAs and exact behavior are recorded in Session 139 report. Snapshot export date, NUMBERS generation timestamp and site build date are distinct; no-live-DB/no-live-site-monitoring and rebuild-does-not-refresh disclosures are present; application-window status remains build-date-derived.
- **Runtime verification:** OPEN. The actual Node syntax checks and `node app/jobs/_tests/assert-b2g1-freshness.mjs` have not yet run against current branch HEAD `cfd1b74f3df66831f7677e2640b4b4424c224920` (the four application/test blobs remain unchanged from code candidate `6121e8048b92229868a88b67c791778d628ce943`). No GitHub Actions run or commit status checks were found. Session 135's 18-check validator and five CSV parity results remain applicable to the unchanged exporter, validator and canonical/NUMBERS inputs (nine exact blob matches against tested SHA `24f15e7...`); they do not validate the new freshness helper/build UI or focused test.
- **Snapshot pairing:** remains OPEN; relations export `2026-11-22` and NUMBERS generated `2026-11-21T06:45:56Z` lack a shared atomic snapshot manifest.
- All previously recorded F03, F07, post-source, vacancy/post, unreadable-attachment, department, external-consumer, trust and rollback gaps remain open as recorded in Session 137/138. No canonical changes or gate waivers.
- B2G-1 remains NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN.


- **Snapshot pairing:** relation data export (`2026-11-22`) and count snapshot (`2026-11-21T06:45:56Z`, database metadata unknown) have no shared manifest/snapshot ID. Build-time count checks do not prove an atomic source snapshot. A future export-bundle manifest is required before claiming atomic snapshot provenance; no canonical metadata added.
## Session 138 — freshness and consumer compatibility (2026-12-01)

- **Freshness:** OPEN. `relations.meta.exported_on=2026-11-22`, `NUMBERS.meta.generated_at=2026-11-21T06:45:56Z`; build reads committed JSON/NUMBERS snapshots, not live DB. Current stale banner displays build date, not data export date; helper comments are misleading. Exact narrow correction proposal and tests in `docs/project-control/session-reports/SESSION-2026-12-01-138-senior-B2G-1-freshness-consumer-compatibility.md`; no patch applied.
- **Consumers:** repository-internal paths mapped; external/third-party CSV/API consumer inventory unknown and remains open. Keep v1 field names/types/IDs, CSV headers/order, serializer and relation keys stable.
- **F15:** exporter `--check` is read-only; writes require `--write` + `--confirm-static-csv-overwrite`. The normal site build is not read-only; it rebuilds generated pages and feeds.
- **F16:** Session 98 owner-approved snapshot semantics and Memo 990 correction remain resolved; do not reopen.
- No canonical/app/production/DB changes. B2G-1 remains unaccepted/unsealed. See `docs/project-control/session-reports/SESSION-2026-12-01-138-senior-B2G-1-freshness-consumer-compatibility.md`.

## Session 137 — bounded cross-gate dispositions (2026-12-01)

- **Validation:** Session 135 owner-run results on `24f15e7...` remain applicable: current branch compare shows 55 documentation-only changed paths and zero code/data paths. No repeat Termux run unless code/data changes.
- **F03:** Session 136's five high-confidence cycle dispositions and MVI Technical null-preserving disposition stand. No owner response to the narrow MVI index check is recorded; it is optional and non-blocking. No broad repeat research.
- **Post provenance:** 12 VERIFIED / 8 REVIEW_REQUIRED / 1 CANDIDATE_ONLY / 6 no external source among 27 internally untraced; all 348 public source_url fields remain null. Exact 12-row patch and v1 field semantics require owner approval; no mutation.
- **F07:** 59/59 exam_authority edges still `conducting`; proposed cycle/notice-scoped role contract is not owner-approved and consumer compatibility is not closed.
- **Vacancy/post:** 7 vacancies/notices, 0 applied vacancy_post edges; 12 candidates across 5 vacancies, 7 new post identities. Memo 3158 and original AYUSH Memo 5863 attachments remain unreadable; two department conflicts unresolved; 238 post_department endpoints remain withheld.
- **Acceptance:** trust/provenance projection, consumer compatibility, rollback and independent acceptance remain open. No gate waived. See `docs/project-control/session-reports/SESSION-2026-12-01-137-senior-B2G-1-bounded-cross-gate-review.md`.

## Session 120 — court stenographer F03/F07 blockers

- `hc-steno` merges High Court Appellate Side, City Civil Court and district judgeship cycles with different schemes. High Court 2024 has two shorthand phases only; City Civil Court 2024 has English MCQ100 qualifying + dictation400 + typing100 + PT + Computer Operation; Jhargram 2024/25 has dictation200 + typing100 + PT30.
- Grade-specific speeds differ: High Court 120/30; City Civil Court 80/30; Jhargram Grade-II 100/40 and Grade-III 80/30.
- F07: City Civil Court authority exists but is missing from hc-steno row; Jhargram District Court identity absent (do not substitute Jhargram district administration); High Court Formflix role not proven for paper application. All 59 conducting edges still need review. No canonical changes.

## Session 119 — SLST F03/F07 blockers

- Current `slst` canonical stages (PT, Subject Paper, Interview) and subjects (PT GK/current affairs/English/arithmetic; Mains subject/pedagogy) do not describe 2nd SLST (AT) 2025. Official scheme is OMR 60 MCQ / 60 marks / 90m / no negative + academic 10 + experience 10 + oral interview 10 + lecture demonstration 10.
- Official detailed subject syllabus/equivalence is still stated as forthcoming; answer-key page lists 11 IX-X and 36 XI-XII subject keys but is not a detailed syllabus.
- Upper Primary is a distinct route under Rules 2025 (TET weightage 40; written 25; academic 10; oral 15; lecture demonstration 5; experience 5), not the 2nd SLST AT 2025 IX-X/XI-XII cycle.
- 1st SLST SPL EDU 2025 and 1st SLST NTS 2025 are separate families. Historical 2016 cycle remains separate.
- F07: `westbengalssc-com` conducts; `old-westbengalssc-com` notices/legacy host only, but canonical edge currently says conducting. Regional Commissions have separate verification/counselling/recommendation functions under Rules 2025. No canonical changes.

## Session 118 — WBMSC F03/F07 blockers

- First-party Ad 09/2025 (NKDA): 11 post categories; written MCQ + Personality Test; marks/duration/subjects not given; syllabus expressly deferred. Do not assign generic GK/English/Arithmetic.
- First-party Ad 12/2025 (Changrabandha Development Authority): written OMR 200 (100×2, −1 wrong, 90m) + Personality Test 40; post-specific syllabi differ for AE Civil, SAE Civil and Draftsman. Not automatically within KMC/municipal SAE scope.
- Draft Ad 14/2025 KMC AE Mechanical is marked DRAFT and undated; not accepted as final recruitment scheme.
- `wbmsc-services` is a catch-all record, not a universal WBMSC exam/syllabus. Split by employer/advertisement/post/cycle after contract and consumer review. F07 role candidates: NKDA/Changrabandha employer, WBMSC conducts, ApplyThruNet portal, UDMA requisition context. No canonical changes.

## Session 117 — municipal F03/F07 blockers

- WBMSC Ad 04/2025 official notification and addendum direct download endpoints identified, but browser retrieval failed (cache miss); WBMSC root returned HTTP 406. One-page issuer-authored mirror contains only identity/vacancy/eligibility/duties, not selection scheme or syllabus. Scheme remains unresolved; conflicting secondary closing dates/stage summaries are not accepted as proof.
- UDMA Order 127(Law), 03-03-2025 (first-party), establishes WBMSC as the channel for ULB recruitment and differentiates requisition paths: municipalities/NAAs via DLB; municipal corporations/development authorities via UDMA.
- KMC Mazdoor 2025 cycle role candidate: KMC employer, WBMSC conducts, ApplyThruNet application portal; UDMA/DLB are requisition context. Existing municipal-mazdoor exam edge only lists WBMSC; cycle-aware role model required.
- Mazdoor 2020, 2022, 2025 schemes remain separate; Paribesh Bandhu 05/2025 is a distinct post, not a Mazdoor alias. No canonical changes.

## Session 116 — WBHRB cycle blockers

- Staff Nurse GNM 2025: initial academic/experience/interview scheme but subsequent official-notice copies confirm CBT held and score normalized to 85 before interview shortlisting; Bengali/Nepali dictation gate. Need official archive originals/final marks rule.
- Pharmacist Grade III 2023: academic 75 + experience 10 + interview 15; preliminary exam conditional only. Do not assume it was held.
- Current `hrb-services` merges multiple medical/nursing/pharmacy posts and adds generic GK. Medical Officer, Homoeopathic MO and Physiotherapist need separate cycle evidence. No common scheme supported.

## Session 115 — power utility F03/F07 blockers

- `power-je` merges WBSEDCL and WBSETCL; official cycles have distinct section distribution. Current generic subjects (Core Engineering, GK, Reasoning, English) are not accurate for the examined cycles. Civil not verified by the new evidence.
- `power-oe` merges WBSEDCL 2017 (written 100 + CPT 20 + viva 30) and WBSETCL 2026 (CBT 85 + interview 15); distinct schemes and subjects.
- F07: exam relationships list WBERC and WBSEDCL, omit WBSETCL; WBERC is the electricity regulator but its authority record says employer. Need role-by-role diff and evidence; no canonical changes.

## Session 114 — WSSC Group C/D cycle and rules blockers

- 2016 3rd RLST (NT): Clerk and Group D have different marks and components; actual 2016 syllabus PDF not recovered despite notification referring to WBSSC website.
- 2025 Non-Teaching Staff Rules supersede prior rules and change score structure; do not treat them as proof of a completed 2025 recruitment cycle. 2025 syllabus is determined by Central Commission and is not contained in rules.
- Existing `wssc-group-cd` generic row omits Clerk academic score and typing/computer component, does not distinguish 2016/2025, and has incomplete Group D post taxonomy. First-party original notice/Gazette URLs not recovered.

## Session 113 — High Court / district judiciary cycle blockers

- High Court LDA 2024 has first-party verified three phases: OMR screening 100 (not carried), competitive written 300, viva 100. Generic `hc-ldc` “Written + Typing” is inaccurate for this cycle.
- City Civil Court LDA 2025 is a separate district-judiciary scheme: preliminary MCQ, descriptive English + Bengali/Hindi, Personality Test + Computer Proficiency (OS Ubuntu). Do not conflate computer proficiency with typing.
- City Civil Court Summon Bailiff 2025 has its own 100-mark written + Personality Test 30 scheme. City Civil Court 2024 Stenographer/Group-D date notice does not establish detailed scheme.
- Broad `hc-ldc`, `hc-clerical`, `hc-groupd` rows need cycle-/judgeship-specific split and consumer review; no canonical edits yet.

## Session 112 — municipal SAE cycle blocker

KMC SAE Advt. 01/2023 Civil, 02/2023 Electrical and 05/2023 Mechanical specify 200-mark OMR + 40-mark Personality Test, branch-specific AICTE diploma-level syllabi, and no GK component. Existing `municipal-sae` generic interview + GK is unsupported for these cycles. Need cycle-aware branch records, first-party original URL and consumer/contract review before canonical changes. Source copy is third-party hosted.

## Session 111 — municipal Junior Assistant blocker

- Advt. 1/2022 KMC Junior Assistant (21 posts) explicitly defers method/syllabus; generic Written Exam + Typing Test and GK/English/Arithmetic are not evidenced for that cycle.
- Advt. 15/2024 KMC Junior Assistant (200 posts) secondary reporting confirms offline MCQ written tests on three February dates; typing and full scheme remain unverified.
- Current `municipal-ja` “Clerk under Municipalities” scope may conflate KMC Junior Assistant with district/municipal LDC recruitment. Need cycle identity, first-party scheme, and consumer review before canonical edits.

## Session 110 — municipal cycle and post-identity blockers

- FSO: Advt. 21/2018 expressly defers method/syllabus; Advt. 3/2022 has a distinct confirmed detailed scheme. First-party originals and cycle-aware representation unresolved. Do not project 2022 scheme backward.
- Mazdoor: Advt. 11/2020, 4/2022 and 04/2025 are distinct cycles with different/unknown selection schemes. Advt. 4/2022 secondary copy states Read & Write + Field Test; 2025 scheme remains unresolved. No common written/interview subject template.
- Paribesh Bandhu Advt. 05/2025 is separate from Conservancy Mazdoor; canonical `municipal-mazdoor.posts_covered` cross-includes it. Resolve entity/umbrella mapping and consumers before canonical patch.
- WBMSC official host returned HTTP 406; all inspected notice copies in Session 110 are third-party-hosted. Do not assign mirror URLs as canonical source_url.

## Session 109 — F03 municipal FSO and Mazdoor provenance gaps

- `municipal-fso`: WBMSC Advt. 3/2022 issuer-authored signed copy inspected via third-party mirror. KMC FSO cycle, written 300 + Personality Test 60, negative marking and detailed GS/Food Science syllabus contradict the generic canonical row/post label. Candidate patch is documentation-only. **Blocker:** recover original first-party WBMSC/application-archive PDF and decide cycle-aware identity/consumer representation before canonical edit; do not assign mirror URL as canonical source_url.
- `municipal-mazdoor`: first page of Advt. 04/2025 found; 675 KMC posts and basic eligibility confirmed, but no selection/syllabus pages. Keep distinct from Advt. 11/2020; 2025 scheme unresolved.
- F03 remains HIGH / OPEN; no canonical changes or runtime tests.

## Session 93 — F03 ICDS Supervisor 2019 source update

- **F03 ICDS title/scope/stages RESOLVED:** PSC first-party records identify the 2019 Female Only AWW/CW examination and explicitly show Written Examination results leading to Viva-Voce. Generic Preliminary/Mains sequence is unsupported. Subject/syllabus remains OPEN pending original detailed notice. Evidence: docs/b2g/B2G-1_F03_ICDS_SUPERVISOR_2019_SOURCE_RECHECK_SESSION93_2026-12-01.md.
- F03 remains HIGH / OPEN for remaining flagged exams and full 35-exam source coverage. No canonical change or runtime test.

## Session 93 — F03 Forest Service 2018 source update

- **F03 forest-service title/scope/stages RESOLVED:** PSC detailed Advertisement 14/2018 directly establishes combined WBFS + WBSFS examination, exact 2018 title, preliminary objective MCQ → main conventional written → personality test, and 10 WBFS / 172 WBSFS vacancies. Existing Forest Ranger / Deputy Conservator post labels are unsupported by this ad. Paper-wise subjects remain OPEN pending applicable rules/syllabus. Exact evidence: docs/b2g/B2G-1_F03_FOREST_SERVICE_2018_SOURCE_RECHECK_SESSION93_2026-12-01.md.
- KPS F03 written structure and authority succession subfindings remain as previously recorded; KPS subject split/DV stage secondary-only.
- F03 as a whole remains HIGH / OPEN because other flagged exams and full 35-exam source coverage remain incomplete. No canonical change or runtime test.

## Session 93 — KPS succession evidence update (2026-12-01)

- **F07 KPS evidence subtask RESOLVED:** 2017 Repealing Act section 3 transfers WBSSC selection/appointment processes to PSC; WBAT O.A. 536/2018 confirms original WBSSC Advertisement 04/2016 and PSC taking charge; official PSC result 06-10-2018 explicitly says conducted by erstwhile WBSSC and finalized by WBPSC. Candidate cycle-aware relation proposal is documented. Canonical model/edge application remains blocked on role vocabulary, cycle-aware contract and exact owner approval.
- **F03 KPS evidence subtask PARTIALLY RESOLVED:** 150-mark written scheme (120 MCQ + 30 English précis) and exact 2016 cycle are primary-source supported. Part I subject breakdown and document-verification stage are only corroborated by a third-party copy of the detailed notice; do not publish as primary verified until official copy recovered.
- Historical WB Staff Selection Commission has no distinct authority row in current authorities.json. Do not reuse westbengalssc.com / wbsschelpdesk.com; those identify the separate Central School Service Commission.
- Other F03/F07 issues and all B2G-1 acceptance gates remain open. No canonical changes or runtime tests. B2G-1 NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred.

## Session 92 — F07 first-party source recheck (2026-12-01)

- PSC migration: official 01-02-2024 notice supports one PSC authority identity; legacy wbpsc.gov.in is host history, not a second Commission.
- GP/PS: P&RD Order 5198 (28-08-2023) confirms district-level DLSCs for GP/PS/ZP recruitment; existing DLSA/WBSLSA conducting edges remain unsupported. Exact district/cycle notices still required.
- Power: WBSETCL REC/2026/04 directly evidences its own JE Electrical Grade-II and Office Executive recruitment/selection; WBERC's official section 86 functions are regulatory. Separate WBSEDCL cycles remain distinct. No canonical edge change.
- KPS succession remains HIGH / OPEN: original WBSSC advertisement, WBAT judgment and PSC final result still need direct inspection and exact 2016 cycle reconciliation.
- No runtime tests rerun; all other B2G-1 gates remain open. B2G-1 NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred.

## Session 91 — F07 role vocabulary and edge inventory (2026-12-01)

- **F07 HIGH / OPEN:** full read-only inventory reconciles 59 `exam_authority` edges across 35 exams; all 59 roles remain `conducting`. Created a documentation-only role vocabulary and complete per-exam disposition proposal at `docs/b2g/B2G-1_AUTHORITY_ROLE_VOCABULARY_AND_EDGE_DIFF_PROPOSAL_2026-12-01.md`.
- Proposed role distinctions include exam conductor, recruiting/appointing authority, employer, issuing department, selection committee, application portal, regulator, successor/finalising authority, notice publisher and historical authority. Cycle/notice scope and exact first-party evidence are required. PSC legacy host, KPS succession, GP/PS committees, power utilities, High Court portal, HRB/WBBPE/WBSSC aliases and co-operative employer scope are individually dispositioned.
- **No canonical edge/schema mutation is approved or applied.** Exact edge diff and contract changes still require primary evidence, consumer impact review and explicit owner approval. No runtime tests rerun.
- B2G-1 NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred.

## Session 90 — F03/F07/F16 follow-up (2026-12-01)

- **F16 MEDIUM / PARTIALLY RESOLVED / OPEN:** official Purulia notice index continues to list Memo 990 dates 05-11-2026–19-11-2026 and a separate Corrigendum Order. Exact searches for Memo 1018/06-11-2026 did not recover the order's primary-hosted bytes; official page retrieval remains unavailable. Secondary source reports BAMS→BHMS correction only. Actual corrigendum not inspected; do not infer whether deadline changed and do not patch canonical state.
- **F03 HIGH / OPEN:** official PSC detailed sources reconfirm JE Advt. 09/2022 title, Miscellaneous Services Advt. 13/2024 19 post categories/three-stage scheme, and combined Forest + Sub-Ordinate Forest Service 2018 title. MVI Technical detailed scheme and Forest original advertisement still needed; full 35-exam source coverage not complete.
- **F07 HIGH / OPEN:** read-only branch parse reconfirms 59/59 exam_authority roles are `conducting`. Need approved role vocabulary and cycle-scoped edge diff; no canonical edge patch.
- PR #15 remains OPEN / DRAFT / UNMERGED at unchanged base; no runtime tests rerun. B2G-1 NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred.

## Session 89 — F16 and F03 follow-up (2026-12-01)

- **F16 MEDIUM / PARTIALLY RESOLVED / OPEN:** official Health Department original Memo 990 PDF recovered; confirms 05-11-2026–19-11-2026 application dates and 18-11-2026 registration deadline. Original notice has BHMS qualification vs BAMS selection-score wording discrepancy. Official Purulia index lists separate corrigendum attachment and still shows original dates. Actual corrigendum PDF remains uninspected; Memo 1018/BAMS→BHMS is secondary-only. Do not apply public_state correction until primary corrigendum review, contract confirmation and exact owner approval.
- **F03 HIGH / OPEN:** MVI Technical 18/2024 vs Non-Technical 17/2024 distinction confirmed by PSC; detailed Technical advertisement/scheme not recovered in official-source search. No canonical exam changes.
- PR #15 verified OPEN / DRAFT / UNMERGED at head 40dbde6291763e18505a3e863f60ef957e36ce96 at Session 89 start. Runtime validation not rerun. B2G-1 NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred.

## Session 88 — F16 and F03 update (2026-12-01)

- **F16 MEDIUM / PARTIALLY RESOLVED / OPEN:** official Purulia recruitment listing confirms Memo 990 window 05-11-2026–19-11-2026 and a separate Corrigendum Order attachment. Memo 1039 is a separate 19-11-2026–03-12-2026 cycle. Exported snapshot date is 2026-11-22; Memo 990 still has public_state=closing-soon although its end_date was 2026-11-19. Generated UI derives status from date; notices.csv exposes stored public_state. Exact narrow proposal is closing-soon→closed in both internal/public notice projections, preserving dates, but do not apply until official corrigendum PDF is inspected and owner approves the exact canonical correction. See B2G-1_F16_NOTICE_STATE_DISPOSITION_2026-12-01.md.
- **F03 HIGH / OPEN:** official PSC indicative Advertisement 18/2024 proves MVI Technical is a distinct direct-recruitment post/cycle; official 2025 calendar separately lists MVI Non-Technical Advt 17/2024 and Technical Advt 18/2024 with distinct test dates. Detailed MVI Technical advertisement/scheme still required; no canonical exam changes. See exam semantic review and Session 88 report.
- All prior F07, provenance, department, vacancy, contract, compatibility, trust/evidence and rollback blockers remain open. B2G-1 NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred.

## Session 87 — B2G-1 acceptance review (2026-12-01)

- **Runtime:** Session 86 owner-provided handover reports five PASS commands; full validator 18 checks / 7 warnings / 0 failures at code SHA `695eda0cca629964ad060b9a8d5fad247f004c83`. Session 86 report is reconstructed from handover; raw terminal output is not archived. Runtime PASS does not equal acceptance.
- **F16 MEDIUM / OPEN:** official Purulia Memo CMOH/Samiti/990 end date 2026-11-19; stored `closing-soon` was already stale at export date 2026-11-22. Memo 1039 is a separate recruitment cycle. `public_state` snapshot/current semantics and official corrigendum capture remain open. No mutation.
- **F03 HIGH / OPEN:** six PSC exam rows independently rechecked; cycle/title/scope corrections remain proposal-only. Full 35-exam audit, KPS original scheme and MVI 2024 technical detailed source still required.
- **F07 HIGH / OPEN:** 59/59 `exam_authority` edges remain `conducting`; candidate role vocabulary and cycle/notice scope require owner approval. No bulk edge patch.
- **WB-DA evidence:** official UDMA Development Authority Information page matches all 13 research-added WB-DA identities. All 13 canonical `evidence_url` values remain null; prepare exact source-link patch. Preserve total=21, named=8 and 21 members. Separate CEO record is outside WB-DA.
- **Provenance:** 35/35 exam and 348/348 post `source_url` fields remain null; 321/348 posts internally traced, 27/348 untraced. External post ledger: 12 VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY, six without external source record.
- **F04/F10:** 50 department-table rows, 46 authority-category rows, 53 IGOD observations and 40 corpus blocks remain distinct; hidden `post_department` population 238 DB rows / 0 public rows remains withheld.
- **F05:** zero vacancy_post edges; 12 candidate edges/seven candidate new post identities not applied; two attachments unreadable; two department-context conflicts remain.
- Public data contract, consumer compatibility, evidence/trust linkage and rollback assessment remain open. B2G-1 NOT ACCEPTED; B2G-2 blocked. B2F G-11 deferred.

## Session 85 — co-operative recruitment source/scope blocker (2026-12-01)

- Six co-operative post rows remain UNTRACED; all have `source_url: null`. Five are currently tagged Group C without first-party cadre proof; officer-cadre row has no group code.
- Official WBCS Act Section 94(5)/Fifth Schedule gives general Commission selection scope, but Chapter XIIIA has overriding effect. The 09-07-2026 Calcutta High Court judgment held Section 94/2011 Rules did not govern recruitment by the respondent CCE. Verify each actual employer's CCE status before assigning WEBCSC.
- The explicit Central Co-operative Bank/State Co-operative Bank row names entity types in the CCE definition; do not automatically assign WEBCSC. Generic other rows lack employer identity.
- The composite coop-bank exam still has an unsupported MSCWB edge, but no global deletion/substitution is authorized until employer/cycle scope is established.
- No canonical changes. B2G-1 remains NOT ACCEPTED; B2G-2 blocked.

## Session 84 — B2G-1 exporter runtime gate (2026-12-01)

- F15 source correction committed at `695eda0cca629964ad060b9a8d5fad247f004c83`: exporter now serializes arrays/objects with legacy Python JSON spacing; validator enforces exact serialized cell parity and includes a spaced-array regression assertion.
- Runtime remains NOT VERIFIED. Owner-run syntax checks for both files, static CSV `--check`, fixtures-only validator and full enhanced validator remain required on the updated pinned overlay.
- Do not run `--write`; do not edit canonical JSON or generated CSVs to force parity.
- All Session 83 data/provenance/semantic/department/vacancy/F16 blockers remain open. B2G-1 NOT ACCEPTED; B2G-2 blocked.

## Session 83 — B2G-1 current blocker disposition (2026-12-01)

- F03 HIGH: six PSC exam content/cycle corrections proposed; full 35-exam semantic review and owner approval remain.
- F07 HIGH: authority-role model/edge proposal prepared; co-op bank MSCWB→WEBCSC, KPS WBSSC→PSC, GP/PS, power JE/OE and High Court portal roles require cycle-scoped disposition.
- Post provenance: external ledger 12 VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY; six/27 internal-untraced co-operative roles still have no external source record; all 348 public source_url fields null. Special-education original WBSSC notice now recovered, but generic row still requires split from WBBPE primary stream.
- F04/F10: department count populations and hidden 238-row post_department endpoints remain unreconciled; departments withheld.
- F05: 12 candidate vacancy_post edges/seven candidate new post identities not applied; two official attachments unreadable.
- F16: notice public_state semantics/freshness unresolved.
- F15: guarded exporter and enhanced validator await owner-run Termux checks on pinned SHA.
- Data contract, consumer compatibility, trust/evidence and rollback gates remain open.

## Session 81 — remaining B2G-1 acceptance blockers (2026-12-01)

- F03 HIGH: six PSC exam cycle/content rows require source-backed corrections; full 35-exam audit still open.
- F07 HIGH: all 59 exam_authority edges use conducting; coop-bank→MSCWB and KPS WBSSC→PSC succession require cycle-level role correction; GP/PS, power and High Court portal issues remain.
- Post provenance: 21 external source records (12 exact VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY); six/27 internal-untraced rows have no external source record; all 348 public source_url fields null.
- F04/F10: department context conflicts and hidden 238-row post_department population remain unreconciled; departments withheld.
- F05: 12 candidate vacancy_post edges and seven candidate new post identities not applied; two source attachments unreadable.
- F16: stale notice public_state semantics unresolved.
- F15 and enhanced validator/static exporter require owner-run Termux checks; contract, compatibility, trust and rollback gates remain.

## Session 80 addendum — external post-source count update (2026-12-01)

Sixteen of 27 historical internal-untraced posts now have separate official external source records (Child Helpline 3, school 4, college 3, WBSETCL 1, WBHIDCO 1); 11/27 remain without external evidence. The internal trace classification and 348 null public source_url values are unchanged. Owner-run enhanced validator remains pending.

## Session 80 addendum — external post source coverage (2026-12-01)

- Ten of 27 historical internal-untraced post rows now have official external source evidence; 17/27 remain without external source records.
- All 348 public post rows still have null `source_url`; 321 internal corpus traces are not first-party verification. No canonical post changes applied.
- The validator now checks the external source audit ledger; owner-run Termux check pending.

## Session 80 addendum — PSC exam content/cycle issues (2026-12-01)

- F03 HIGH / OPEN: six PSC-linked exam records require cycle/title/stage/subject/post corrections; exact first-party evidence and proposed disposition are documented. No canonical exam row edited.
- `sae-psc` title/subject mismatch; `mvi` combines distinct technical/non-technical cycles; `icds-supervisor` omits female-only AWW/CW scope; `kps` omits original WBSSC and two-part written scheme; `misc-services` post coverage incomplete vs 19-post 2024 ad; `forest-service` omits Sub-Ordinate service.
- Full 35-exam source and semantic audit remains open; do not assume the other 23 records are verified.

## Session 80 addendum — vacancy/post and status issues (2026-12-01)

- F05 remains OPEN: 0 canonical vacancy_post edges. 12 candidate edges/7 new post identities documented, but none applied; vac-003 and vac-005 remain unresolved due unreadable official attachments.
- F04/F10 remain OPEN: staff-nurse and additional-inspector-bcw-td have apparent department-context conflicts; hidden post_department contains 238 DB edges and public export contains 0.
- F16 MEDIUM / OPEN: vac-007 public_state was stale at snapshot export date 2026-11-22; vac-006 is now expired as of 2026-12-01 although state=open was valid at export.
- Do not patch canonical posts, relations or notice state until role/department semantics and owner approval are resolved.

## Senior Session 80 — B2G-1 open-item disposition (2026-12-01)

- **Runtime:** Session 79 corrected validator PASS applies to prior version; Session 80 enhanced validator and F15 exporter need owner-run Termux check.
- **First-party provenance:** 35/35 exams and 348/348 posts still lack public source_url. Internal corpus trace is 35/35 exams and 321/348 posts; 27 posts remain untraced.
- **WB-DA:** all 21 current names match official UDMA enumerated list; named=8 historical subset reconciled. UDMA page count narrative conflicts with its 21-row table; 13 relation evidence_url pointers remain null. Keep denominator qualified.
- **Departments:** 50/46/53/40 are different populations; prior 47 remains untraced; exact 50-row DB identity export unavailable; keep departments/post_department withheld.
- **Authority semantics:** 59/59 exam_authority edges role=conducting; confirmed candidate misassignments documented in semantic review. F07 HIGH / OPEN; no relation patch without owner approval.
- **Vacancy-post:** still zero edges; source attachments require readable primary evidence before mapping.
- **F15:** guarded exporter implemented; exact-byte check pending; write mode must not be run without separate approval.
- **Data contract, consumer compatibility, evidence/trust model and rollback plan remain open.

B2G-1 remains IN_PROGRESS / NOT ACCEPTED. B2G-2 must not start until all B2G-1 gates pass and owner/senior acceptance is recorded. See Session 80 report.

## Senior Session 80 — B2G-1 open-item disposition (2026-12-01)

- **Runtime:** Session 79 corrected validator PASS applies to prior version; Session 80 enhanced validator and F15 exporter need owner-run Termux check.
- **First-party provenance:** 35/35 exams and 348/348 posts still lack public source_url. Internal corpus trace is 35/35 exams and 321/348 posts; 27 posts remain untraced.
- **WB-DA:** all 21 current names match official UDMA enumerated list; named=8 historical subset reconciled. UDMA page count narrative conflicts with its 21-row table; 13 relation evidence_url pointers remain null. Keep denominator qualified.
- **Departments:** 50/46/53/40 are different populations; prior 47 remains untraced; exact 50-row DB identity export unavailable; keep departments/post_department withheld.
- **Authority semantics:** 59/59 exam_authority edges role=conducting; confirmed candidate misassignments documented in semantic review. F07 HIGH / OPEN; no relation patch without owner approval.
- **Vacancy-post:** still zero edges; source attachments require readable primary evidence before mapping.
- **F15:** guarded exporter implemented; exact-byte check pending; write mode must not be run without separate approval.
- **Data contract, consumer compatibility, evidence/trust model and rollback plan remain open.

B2G-1 remains IN_PROGRESS / NOT ACCEPTED. B2G-2 must not start until all B2G-1 gates pass and owner/senior acceptance is recorded. See Session 80 report.
 
## Senior Session 79 — corrected validator runtime evidence (2026-12-01)

The owner-run corrected full validator now PASSes: 14 checks, 4 warnings, 0 failures, exit 0; fixtures also PASS, exit 0. This closes only the pending runtime-execution evidence item. It does not close the four warnings: 35/35 exam source_url missing; 348/348 post source_url missing; WB-DA total/named/member semantics unresolved; vacancy_post has zero edges. Retain 27 historical untraced post identities, department count disagreement 50/46/47 and withheld departments, F15 missing static exporter, source lineage, evidence/trust and rollback/implementation gaps. B2G-1 remains IN_PROGRESS / NOT ACCEPTED. See Session 79 report.

## Senior Session 78 — B2G-1 six-download audit and validator expansion (2026-12-01)

Read-only audit extended from the three core entity CSVs to all six public downloads listed by the Jobs build. At data SHA `d8cad70001b9a48d4de221022497d0d78c292a06`: authorities 268/268, exams 35/35, posts 348/348, notices 7/7 (row-order check; public stable ID absent), registers 4/4 (members array parsed as JSON), and vacancies 7/7 (byte-for-byte match to pure `feeds.mjs` builder). Zero residual differences across all six. Validator now covers all six, including no-write vacancy builder comparison; corrected Termux execution is pending. F15: original `m1c_exports.py` is absent; five static CSVs lack maintained in-repo regeneration path. No canonical or generated file writes, build, DB, production, Actions, billing, deployment or merge. B2G-1 remains IN_PROGRESS / NOT ACCEPTED. Report: `session-reports/SESSION-2026-12-01-78-senior-B2G-1-six-download-audit-and-validator-expansion.md`.

## B2G-1 Session 77 — export-contract correction (2026-12-01)

- Session 76's initial header failures were false positives: authorities/posts CSVs are ordered public projections, not full JSON mirrors.
- All 41 raw exam differences are exactly the legacy `cell()` newline-to-` | ` serialization; they existed in the initial M1b export. Exact-SHA projection/cell audit: 268/268 authorities, 35/35 exams, 348/348 posts; zero residual differences.
- F11 reclassified as resolved by the declared serialization contract; F13/F14 closed as expected projections. F15 remains OPEN: original `apexia_kit/tools/m1c_exports.py` is absent from current repo tree; all-three-CSV regeneration lacks a maintained in-repo generator.
- Corrected validator and fixtures are committed; corrected Termux runtime execution is still pending. Do not claim PASS until complete output and exit code are captured.
- Other B2G-1 blockers remain: 35/35 exams and 348/348 posts lack source_url; 27 historical post rows remain untraced; WB-DA denominator semantics unresolved; departments 50/46/47 and withheld; vacancy_post empty; evidence/source model and rollback plan open.
- Report: `session-reports/SESSION-2026-12-01-77-senior-B2G-1-export-contract-audit-and-validator-correction.md`. B2G-1 remains IN_PROGRESS / NOT ACCEPTED.

## B2G-1 Session 76 — exact-snapshot execution blockers (2026-12-01)

- Fixture-only regression command PASS on Node.js v24.22.3; full offline validator executed against pinned SHA `d8cad70001b9a48d4de221022497d0d78c292a06` and returned BLOCKED (8 passed, 4 warnings, 16 failures).
- **Schema mismatch:** authorities JSON contains `name_bn` and `contact_source` absent from authorities.csv; posts JSON contains `department_slug` absent from posts.csv.
- **B2G1-F11:** exam JSON/CSV strict parity remains failed with 41 differences (25 stages, 12 subjects, 4 posts_covered).
- Warnings remain: 35/35 exams and 348/348 posts lack source_url; WB-DA denominator semantics unresolved; vacancy_post relation population is empty. Departments remain withheld.
- Session 74 reported authority whitespace-only differences and posts parity PASS; reconcile that historical result with Session 76's header failures against exact snapshot history. Do not silently overwrite the earlier evidence.
- No source repair, CSV regeneration, canonical edit or consumer change is approved by this execution. B2G-1 remains IN_PROGRESS / NOT ACCEPTED.
- Report: `session-reports/SESSION-2026-12-01-76-senior-B2G-1-exact-snapshot-validation.md`.

## B2G-1 Session 75 — validator execution gate (2026-12-01)

- Added a standalone read-only offline validator and synthetic regression fixtures; documented command and interpretation in `docs/b2g/B2G-1_OFFLINE_VALIDATION.md`.
- **Execution remains NOT RUN / NOT VERIFIED.** The known exam CSV parity failure remains an expected blocker; no source repair or regeneration was performed.
- Next: execute against exact candidate SHA with recorded Node version/output/exit code, then resolve provenance, register denominator, department and compatibility/rollback gates. No Actions/Codespaces route used.
- B2G-1 remains IN PROGRESS / NOT ACCEPTED.

## B2G-1 Session 74 blockers — 2026-12-01

- **B2G1-F11 (HIGH):** exam JSON/CSV parity fails: 41 field differences across 35 records (stages 25, subjects 12, posts_covered 4). No export regeneration or canonical edit until generator and fixture correction is reviewed.
- **B2G1-F12 (MEDIUM):** WB-DA total=21, named=8, members=21; register denominator semantics unresolved.
- All 35 exam and 348 public post rows have null source_url; historical post reconciliation lists 27 untraced rows. Source lineage remains incomplete.
- Department discrepancy remains 50 DB / 46 NUMBERS / 47 handover; department data stays withheld. Vacancy-post relation remains 0.

B2G-1 remains IN PROGRESS / NOT ACCEPTED. Full details: docs/b2g/B2G-1_ROW_LEVEL_AUDIT_2026-12-01.md.
## B2G-1 data-foundation blockers / open findings — 2026-12-01

B2G-1 inventory has identified ten open findings (see `docs/b2g/B2G-1_DATA_FOUNDATION_FINDINGS.csv`). High-impact items include missing exam/post provenance, authority host/route gaps, absent vacancy-post links, notice identity semantics and unresolved department counts (50 DB / 46 NUMBERS / 47 prior handover). No canonical data change or department publication is allowed while these remain unresolved. B2G-1 is IN PROGRESS, not sealed. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## B2G-0 disposition — 2026-12-01

B2G-0 is SEALED for documentation/reconciliation only. Its reconciliation report lists unresolved data/model and architecture discrepancies that remain future work, not B2G-0 blockers. B2G-1 may now be scoped. B2F G-11 remains owner-deferred, OPEN and NOT SEALED; no criteria waived. Strict $0 budget, no Actions runs, no production changes and no merge/deploy without explicit approval remain active.



## Senior Session 71 — native Termux PG17 build route rejected (2026-12-01)

PostgreSQL 17 upstream requirements explicitly list Flex, Bison and Perl as required build tools; the owner’s native Termux inventory lacks all three. ICU is optional only with `--without-icu` (loss of ICU collation support); zlib should be retained for compressed backup archives. Official Termux PostgreSQL recipe uses Android-specific patches/host-built zic and explicitly refuses on-device builds as unsafe; official Termux build docs describe host-build/NDK setup and note some packages cannot be built on-device. Installing the missing tools would not address the unsupported build architecture. **Do not continue native Termux PG17 compilation or install packages for this purpose.** Next candidate: synthetic-only PG17 client verification in existing Cloud Shell, after no-billing/no-project path and mobile usability are checked. No production data/credentials without separate review and explicit owner approval. No Termux changes, DB access, export or transfer. G-11 remains OPEN/BLOCKED.


## Senior Session 71 — native Termux dependency preflight blocker (2026-12-01)

Read-only native Termux inventory: aarch64; clang/gcc/make/pkg-config/tar/bzip2/gzip present; flex/bison/perl missing; ICU not detected; Readline 8.2, zlib 1.3.1, OpenSSL 3.6.5, libxml2 2.15.4 reported. Device filesystem showed 98 GB available, not an app quota or proof of build capacity. No package update/install or source build. Combined with official Termux PostgreSQL package recipe's explicit on-device-build refusal, this does not support an immediate native PG17 build. Next action is research-only: release-tarball build dependencies, ICU optionality and Android/Bionic linker/portability requirements. Do not install Flex/Bison/Perl or download source before that review. G-11 remains OPEN/BLOCKED.
## Senior Session 71 research addendum — Termux on-device build is not supported by official PostgreSQL recipe (2026-12-01)

Official Termux PostgreSQL package recipe includes Android-specific adaptations (unnamed POSIX semaphores, host-built patched zic, linker checks and Android libraries) and explicitly aborts when building on-device. Official Termux build documentation describes host-build/NDK setup and warns that not all packages can be built on-device. PostgreSQL upstream source builds require GNU make, C11 compiler, tar/compression tools, Flex, Bison and Perl; optional features require additional libraries. Do not run Termux's PostgreSQL package build script on the phone. A direct upstream PG17 compile inside Termux is not yet proven; first do a read-only dependency inventory only. No source download, package install/update, compilation, DB connection or project-data transfer occurred. Sources: https://github.com/termux/termux-packages/blob/master/packages/postgresql/build.sh ; https://github.com/termux/termux-packages/wiki/Build-environment ; https://github.com/termux/termux-packages/wiki/Building-packages ; https://www.postgresql.org/docs/current/install-requirements.html .

## Senior Session 71 — native Termux PG17 client feasibility (2026-12-01)

Owner returned to native Termux successfully. Current installed Termux build is F-Droid `0.119.0-beta.3`, `aarch64`; no PostgreSQL tools are installed. Native package metadata offers PostgreSQL/libpq 18.7 only in the inspected results. Do not install PG18 or assume its dump will restore safely to PG17. Investigate upstream PG17 source-build portability/dependencies on Android/Bionic ARM64 before any installation. Ubuntu/PRoot PG17 route remains discontinued under D-B2F-G11-003; do not repeat the unsafe package simulations or service-start experiments. Colab remains blocked (PG17 binaries absent); Cloud Shell is an awkward mobile fallback; Codespaces repeatedly failed; Actions are hard-stopped at $0; both Supabase Free slots are occupied; Neon rehearsal is synthetic native-snapshot only; Box has no binary archive and is not immutable. No production data/credentials may enter a third-party runtime without separate privacy review and explicit owner approval. No package install/update, source build, DB connection, export, encryption, Box transfer or restore has occurred. G-11 OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Senior Session 70 — G-11 Colab blocked; Cloud Shell candidate (2026-11-30)

Owner-run Colab diagnostic returned BLOCKED: pg_dump, pg_restore and psql are absent; supported architecture, 107.6 GiB free disk and gpg checks passed. No package install or workaround was attempted. Colab is no longer a viable PG17 client route. Google Cloud Shell is the preferred zero-cost candidate based on official docs: free for Google Cloud account holders, Debian-based interactive shell, sudo/root, 5 GB private HOME, 50-hour default weekly quota, and apt package installation support. PostgreSQL publishes PG17 client packages for supported Debian releases. Cloud Shell has not been activated or tested. Owner-only action: open https://shell.cloud.google.com/; do not create projects/resources, enable billing, add payment or start a trial; stop if prompted. Senior next performs read-only OS/package discovery and a simulation-only package plan. No install, Supabase/Neon connection, production data, credentials, archive, Box transfer or restore is authorized by this candidate assessment. Production data in any third-party runtime requires separate privacy review and explicit owner approval. G-11 remains OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Senior Session 69 — G-11 client runtime remains unverified (2026-11-30)

The Colab notebook is now a sanitized, one-cell, read-only capability check. It has NOT been run; no PG17 client, encryption utility or usable disk capacity is verified in Colab. No package installation or runtime workaround is approved. If the owner later elects to run it, use a private free CPU runtime only and return the compact result line; stop on BLOCKED. This does not authorize a database connection or any project-data processing. Production data in Colab/Neon/other third-party runtime requires separate privacy review and explicit owner approval. No trusted production export, encrypted independent archive, pg_dump/pg_restore rehearsal, Box ciphertext transfer or rollback proof exists. G-11 remains OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Senior Session 66 — Neon candidate and remaining G-11 blockers (2026-11-30)

Neon Free is a newly identified candidate for an isolated synthetic PostgreSQL 17.12 restore test (officially documented 1 GB/project, 100 CU-hours/project/month, 2 CU maximum; quota exhaustion suspends compute). No Neon account is connected and no project was created. The provider is not Supabase and cannot prove managed Auth/Storage/Realtime/Edge Function recovery. No production data may be transferred to Neon without separate explicit owner approval and data-processing/privacy review. Remaining gates: connected provider/account inspection; synthetic PG17.12 restore and extension compatibility; trusted production export path; value-level secret/PII review; owner-controlled encryption/key custody; actual archive size and Box upload/retrieval; independent retention; complete managed-service recovery and rollback.



## Owner communication / notebook output correction — Session 65

The Session 64 notebook was committed but NOT RUN. The later request for the owner to run it and send output contradicted Session 64's own report and is withdrawn. Do not classify missing notebook output as an owner blocker. See `session-reports/SESSION-2026-11-30-65-senior-owner-involvement-and-notebook-output-correction.md`. Senior must pursue agent-owned research first and minimize owner action.
## Senior Session 64 — private Colab preflight artifact (2026-11-30)

Created `tools/backup-restore-preflight/colab_pg17_runtime_preflight.ipynb`. This is a committed, NOT RUN, read-only runtime capability check: OS/architecture/RAM/disk, PostgreSQL binary presence and cached APT package candidate only. It does not install/refresh packages, start services, connect to projects, access secrets, mount Drive, download/export/decrypt data, or invoke Actions.

Official Colab FAQ confirms free compute is non-guaranteed/dynamic, private account VM, idle deletion, max 12h depending on availability, sharing exposes notebook code/output/comments, and Drive mount grants code access to Drive. Managed runtimes prohibit unrelated web services, remote proxies and containerization to circumvent policy. No PostgreSQL server use is assumed approved; any future test must be separately reviewed as synthetic-data-only, interactive, loopback-only with no external service/tunnel, and stopped if policy is unclear. Colab AI must not be used with project data. Kaggle's official notebook docs describe Docker-based notebook containers and saved/versioned outputs; not selected for sensitive restore until privacy/output handling is resolved.

No account/runtime creation or execution, package installation, Supabase access, production export, encryption, Box transfer, Actions run, restore, rollback, billing/secret change, merge or deployment. Full report: `docs/project-control/session-reports/SESSION-2026-11-30-64-senior-B2F-G11-Colab-preflight-artifact.md`. G-11 remains PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
## Senior Session 63 — G-11 zero-cost restore-route feasibility (2026-11-30)

A non-executing feasibility review was completed. Owner's screenshot shows Actions $0.00/$0.00 and Usage blocked: do not run Actions. Supabase Free allows two active projects and both verified slots are occupied by production and the live validation project; do not pause/reset/repurpose validation. PRoot PostgreSQL route remains discontinued under D-B2F-G11-003. Box is a retention candidate only (10 GiB account capacity verified previously; official Free Personal per-file ceiling 250 MB; no upload). Google Colab Free and Kaggle Notebooks are unvalidated research candidates only, not approved runtimes. Colab free compute is dynamic, non-guaranteed, idle-terminated and limited to at most 12 hours depending on availability; policy prohibits file hosting and containerization to circumvent controls. No project data or credentials were sent to either service.

Smallest blockers: no validated safe isolated PG17 restore runtime; no trusted production export runtime/path; ciphertext size and Box binary upload not rehearsed; secret/PII redaction review incomplete; actual owner-controlled encryption/key custody not rehearsed. No Actions, notebook, Supabase, production, Box, billing, secret, workflow, export, restore, merge or deployment action occurred. Full report: `docs/project-control/session-reports/SESSION-2026-11-30-63-senior-B2F-G11-zero-cost-restore-route-feasibility.md`. G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
## B2F-BACKUP-001 update — 2026-11-30 (Senior Session 62: Android/Termux route frozen)

## Senior Session 62 — Termux/Ubuntu continuity correction (2026-11-30)

The owner has already completed the Android/Termux + Ubuntu 24.04.5 ARM64 PRoot setup and more than one day of related work (owner-reported duration). Do not ask the owner to reinstall Termux, PRoot-Distro, Ubuntu, PGDG source/key, or baseline utilities; do not repeat initial setup or prior diagnostics.

Sessions 49–52 document the full prior PG17 investigation. Session 50 achieved an exact-version-pinned **simulation only** of 0 upgrades / 24 new / 0 removals for PG17.12 server+client and standalone sysusers/tmpfiles. Sessions 51–52 inspected package/helper scripts: `create_main_cluster=off` prevents default cluster creation, but the package still requests `invoke-rc.d postgresql start 17`; the policy query was confounded by missing init script/runlevel and did not prove safe suppression. Session 52's explicit senior decision was **do not install PostgreSQL 17 in this PRoot environment; stop further package-script experiments and use a different zero-cost isolated PG17 route**. Session 54 reiterates not to repeat PRoot package experiments or Codespaces setup.

Session 61's proposed generic client-only simulation command is withdrawn. The Library file `Pasted text.txt` records that `apt-get -s install --no-install-recommends postgresql-client-17` proposed 4 upgrades, 71 new packages, 0 removals, including `postgresql-17` server, full systemd, cron, DBus, network/service components and upgrades to libc6/libc-bin/libsystemd0/libudev1. This is simulation-only and unsafe; do not execute. The earlier pinned 0-upgrade simulation does not supersede the Session 52 no-install decision and was not a client-only plan.

Standing instruction: do not ask for further Termux commands or revisit the PRoot server route unless materially new evidence resolves the specific service-start/rollback issue. Any distinct portable client concept must be researched without installing packages or connecting to production, and must be separately justified and approved before any owner action. Prefer the already documented split hosted restore design only if $0 compute, quota, encryption, independent retention and isolated restore gates are proven. No paid resource, payment method, workflow run, production access or data export is authorized by this continuity note.

Full history and exact handover: `docs/project-control/session-reports/SESSION-2026-11-30-62-senior-B2F-G11-Termux-history-reconciliation-and-route-freeze.md`. Read Sessions 49, 50, 51, 52, 54, 61 and 62 before proposing any Android/Termux work.

- Immediate next step is repository-level evaluation of the previously designed split hosted restore route; do not ask owner to reopen Termux or repeat setup. Do not trigger Actions until free allowance and hard-stop are verified.
## B2F-BACKUP-001 update — 2026-11-30 (Senior Session 61)

A client-only PostgreSQL 17 route is now a viable candidate for further safety review: official PostgreSQL docs confirm client utilities run independently of the server, and PGDG lists an ARM64 PostgreSQL 17.12 client package. This is distinct from the rejected PostgreSQL server install in PRoot. **No installation has occurred.** The exact `apt-get -s install --no-install-recommends postgresql-client-17` simulation and client package-script review are the next gates. Reject any plan that adds server/systemd/service packages, upgrades core libraries or removes packages.

Supabase recommends direct connections for pg_dump; Free direct connections are IPv6-only unless an IPv4 add-on is enabled. Shared pooler session mode supports IPv4. Phone/PRoot IPv6 reachability is unknown; no paid add-on. GPG AES256 round-trip/tamper rejection was rehearsed only on a non-secret model-container fixture; Android GPG and final key custody are unverified. Box manual encrypted-file upload is a candidate, but actual account max upload size must be checked. No production connection/export, project data read, encryption, upload, workflow, restore or rollback. G-11 remains OPEN/BLOCKED.

## B2F-BACKUP-001 addendum — 2026-11-30 (Senior Session 53)

Owner's existing GitHub billing screenshot recovered from Library: Free $0/month; Actions compute $7.70/$12 included, Actions billable $0, storage 0/0.5 GB, overall included usage $8.14, no payment due, allowance reset in one day. Detailed stop-usage budget setting is not shown. Supabase organization `apexia` is Free; validation project is healthy on PostgreSQL 17.12, DB ~15 MB, Storage 0 buckets/objects. Supabase Storage could be encrypted temporary staging only, not independent off-site backup (same organization/account). User has no Dropbox account; Dropbox is unnecessary for staging. Do not restore over the live validation DB. No bucket/upload/workflow/production DB access or settings changes. See Session 53 report addendum.

## B2F-BACKUP-001 update — 2026-11-30 (Senior Session 53)

A GitHub-hosted Ubuntu 24.04 runner with a PostgreSQL 17 service container is a technically plausible isolated restore-test candidate. The repository is private. Current GitHub Free documentation lists $12/month included compute and 500 MB artifact storage; actual remaining allowance and effective zero-dollar stop-usage setting are not verified. Existing workflow artifacts have 14-day retention and are not durable backup storage. Dropbox Basic is 2 GB only if the user's actual plan/quota confirms it; no account connection or upload was verified. **No workflow has been added or run.** Next: owner read-only check of included Actions compute, artifact/storage usage and hard-stop budget; confirm an independent free storage destination and available capacity; then design a disabled-by-default workflow for separate review. No production export or database access occurred.

## B2F-BACKUP-001 update — 2026-11-30 (Senior Session 52)

The PostgreSQL 17 helper is now fully inspected: `create_main_cluster=off` skips default cluster creation, but `configure_version()` still requests `invoke-rc.d postgresql start 17`; the no-systemd stop path also invokes `invoke-rc.d`, and package `prerm` calls it. The policy query returned 101 but also reported no `/etc/init.d/postgresql` and no determinable runlevel, so it does not independently prove that `policy-rc.d` would block a real package-triggered service action. The executable root-owned policy file remains exactly `exit 101` and unchanged. **Decision: do not install PG17 in this PRoot environment on current evidence.** Stop package-script experiments here and assess a different zero-cost isolated PG17 restore route. No install, service, cluster, database access, dump, encryption, restore or rollback. G-11 remains OPEN/BLOCKED; production untouched.

## B2F-BACKUP-001 update — 2026-11-30 (Senior Session 51)

PostgreSQL 17.12 package maintainer scripts and rollback behaviour have now been inspected without installation. The supported automatic-cluster skip is `create_main_cluster=off`, read by `pg_conftool` in `create_main_cluster()`; however, `configure_version()` still calls `invoke-rc.d postgresql start 17`. The existing executable `/usr/sbin/policy-rc.d` returns 101 and /run/systemd/system is absent. The common-package postinst generates `/etc/postgresql-common/createcluster.conf`; the exact preconfiguration/ucf ordering and standalone helper scripts still need review. PostgreSQL 17 `prerm` attempts a stop; `postrm purge` can delete cluster data, so purge is prohibited as rollback. The exact-version APT simulation is 0 upgrades / 24 new / 0 removals; required `libpq5` candidate is 19.0 and its version constraints remain to be checked. No installation, cluster, service, dump, encryption, restore or rollback has occurred. Next: inspect package version constraints and standalone helper/common postinst scripts. G-11 remains OPEN/BLOCKED; production untouched.

## B2F-BACKUP-001 update — 2026-11-30 (Senior Session 50)

The exact-version-constrained PostgreSQL 17.12 install simulation now resolves to 0 upgrades, 24 new packages and 0 removals. This is a promising plan but remains unexecuted. Inspection of downloaded `postgresql-common` shows it generates createcluster.conf and contains guarded service-start paths; the version-specific PostgreSQL 17 postinst has not yet been inspected, so automatic cluster creation is not ruled out. Existing `policy-rc.d` with `exit 101` is unchanged. Next action: download PostgreSQL 17 package only and inspect its maintainer scripts/template. No backup, encryption, restore or rollback evidence exists; G-11 remains OPEN/BLOCKED.


## B2F-BACKUP-001 update — 2026-11-30 (Senior Session 49)

The owner has no computer access and is testing a zero-cost Android route. Termux + Ubuntu 24.04 PRoot is operational; PGDG ARM64 offers PostgreSQL 17.12. However, current install simulations still propose four core-library upgrades and full `systemd`, so PostgreSQL was not installed. Native Termux provides only PostgreSQL 18.7, which is not an acceptable substitute. The next bounded action is a simulation using `systemd-standalone-sysusers` and `systemd-standalone-tmpfiles`; see Session 49 report. No backup, export, encryption, restore or rollback has occurred. G-11 remains OPEN/BLOCKED. Production untouched.

# Blockers and Open Risks

Statuses are not closure claims. A blocker remains open until the stated evidence is reviewed and its status is updated by the senior.

| ID | Severity | Area | Current blocker | Impact | Smallest safe next action | Owner | Status |
| B2F-BACKUP-001 | CRITICAL | B2F backup / recovery | No verified encrypted production logical dump, isolated PostgreSQL 17 restore or rollback drill exists. Android Termux/Ubuntu 24.04 PRoot investigation found that `create_main_cluster=off` suppresses cluster creation but PG17 configuration still requests `invoke-rc.d postgresql start 17`; the policy query returned 101 but was confounded by missing init script/runlevel, so safe service blocking is unproven. Session 52 therefore rejects PG17 installation in this PRoot environment on current evidence. CLI dump excludes managed Auth/Storage schemas and extension-managed schemas. | Production DDL/security remediation cannot safely proceed without recoverable application-database backup; full platform recovery remains incomplete until Auth/Storage/configuration are covered. | Stop PRoot package experiments; assess a different zero-cost isolated PostgreSQL 17 restore route. Before export, confirm read-only scope, encrypted local storage, checksum, exclusions and independent restore destination. | Owner-authorised operator + Senior | OPEN — no backup, encryption, restore or rollback evidence; production untouched |
| B2F-SEC-002 | CRITICAL | Production API exposure | Eight legacy SECURITY DEFINER Jobs views, three direct Jobs base-table grants, client-executable `jobs.search`, and client grants on three service-only public tables remain in production. Validation anon published/draft HTTP filter and Stage1/Stage2 denial passed; fixtures cleaned. Production Edge Functions feed-fetcher v8, mail-lifeline v4 and push-lifeline v3 are active and source matches repo; five cron schedules and key triggers are present; recent 24h logs show 48/48, 49/49 and 49/49 HTTP 200 respectively. | Production contact/notes and operational source/notice metadata may remain exposed; student/owner JWT, service-role persistence REST, external/legacy consumers, end-user delivery, public push abuse controls and production backup are not proven. | Complete Auth-issued student/owner JWT and Stage 1/Stage 2 REST write/read-back; inventory external/legacy consumers; review public push subscribe/heartbeat abuse controls; then obtain production backup/restore, independent review and explicit production-specific approval. | Senior + owner-authorised operator | IN PROGRESS — validation anon row filter and persistence denial verified; production cron/function HTTP responses observed read-only; external consumers and authenticated REST remain OPEN; production unchanged |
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
| R-012/R-013 | CRITICAL | Persistence | Owner-approved contract, validation-only Stage 1/Stage 2 tables, SQL integrity/read-back tests and 9/9 offline adapter tests pass; real anon PostgREST published/draft filtering passes and anon SELECT on both persistence tables is denied (HTTP 401); synthetic fixtures cleaned; authenticated JWT/REST harness is implemented but skipped pending secure validation secret | Persistence is not yet end-to-end or production-ready; no Auth-issued student/owner JWT or service-role Stage1/Stage2 REST write/read-back evidence yet | Owner must add repository Actions secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` using the validation project's service-role key only; then run the prepared JWT/REST integration harness; reconcile production compatibility and retain backup/restore gate | Senior + Owner | IN PROGRESS — validation anon row filter and persistence denial verified; authenticated REST awaits one protected GitHub secret; B2F not sealed |
| R-015/R-017 | CRITICAL | Operations | No complete live lifecycle evidence; offline tests do not prove source universe or persistence | Cannot claim unattended operational engine | Keep M5/M6 boundary; define only approved M5 scope | Senior + Owner | OPEN |
| R-016 | HIGH | Test evidence | GitHub Actions run #63 (`46272313786`) passed on exact candidate SHA `28ad177`: M5 220/220; M4 feeds/vacancy 30/30; Life Engine 189/189; M2B composites 31/31; roles 6/6; full build, bundle and route checks; anon PostgREST smoke. Authenticated JWT/persistence REST harness compiled but its live step was skipped because the protected secret is absent. | Exact-SHA candidate regression/build evidence is complete; authenticated REST and operational continuity are tracked separately under R-012/R-013/R-019, B2F-SEC-002 and B2F-BACKUP-001 | Retain raw artifacts and exact run link; do not infer B2F seal or production approval from G-10 PASS | Senior | CLOSED — G-10 candidate regression/build scope passed on exact SHA; other B2F blockers remain OPEN |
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

| R-018 | MEDIUM | Public push subscription abuse controls | Production `push-lifeline` has `verify_jwt=false` and intentionally public `subscribe`/`heartbeat` modes that write through service_role; deployed source matches repository | No function-level rate limit or abuse control was verified in source; hosting/network-layer controls are unknown | Review payload validation, origin policy, per-IP/device rate limits, deduplication and monitoring; preserve public subscribe contract until an approved replacement exists | Senior + Owner | OPEN — read-only source review only; no production change |
| R-019 | HIGH | Secure validation CI credential | Authenticated student/owner JWT and Stage1/Stage2 service-role PostgREST integration harness is ready; CI skipped the authenticated step because `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` is absent | Cannot prove real authenticated RLS and persistence REST writes/read-back without a protected validation service-role key | Owner adds GitHub repository Actions secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` using the `apexia-b2f-validation` service-role key only; never use production key or paste into chat | Owner | OPEN — single secure credential setup required |

## B2F-BACKUP-001 update — 2026-11-30 (Senior Session 54)

Owner authorised the split approach: Supabase Storage for encrypted temporary staging and a disposable GitHub-hosted PostgreSQL 17 runner for restore verification. Owner reports GitHub Support confirmed a recurring Android/mobile Codespaces setup issue; treat Codespaces as unavailable and do not repeat Android retries or PRoot PostgreSQL package experiments. This is a design decision only: no bucket, upload, export, workflow or database operation occurred. The validation project is live B2F state and must not be overwritten by a restore. Same-organization Supabase Storage is not independent off-site retention. Actual organization Storage headroom, encrypted dump size, current Actions compute/storage headroom and zero-dollar stop-usage setting remain unverified. Production export still requires a reviewed exact schema/data manifest and final explicit approval. G-11 remains OPEN/BLOCKED.


## B2F-BACKUP-001 update — 2026-11-30 (Senior Session 55)

Owner reiterates both services are personal/free-tier accounts with no payment method/banking details and accepts quota stop/throttle as the expected free-tier boundary. GitHub screenshot was recovered in Session 53; it did not show budget stop setting and its $7.70/$12 included Actions compute figure may be stale. Existing M5 workflow was re-reviewed: editing it can trigger the full regression/build suite; do not use it for a PG17 probe. Candidate-only workflow_dispatch has a default-branch availability limitation while PR #12 must remain unmerged. No workflow modified/run, no Storage operation, no production query/export. Continue design only until Storage org quota, archive size, encryption/key custody, exact export manifest and approval, independent encrypted retention and safe runner trigger are resolved. G-11 remains OPEN/BLOCKED.

## B2F-BACKUP-001 addendum — 2026-11-30 (Senior Session 56)

A documentation-only G-11 backup/restore runbook and unresolved export-scope manifest template were added at `docs/project-control/B2F_BACKUP_RESTORE_DESIGN.md`. It requires a separately approved read-only production catalog query set before export; distinguishes application DB objects from Supabase-managed Auth, Storage bytes, extensions, Edge Functions, secrets, configuration and external services; and defines encryption, independent retention, isolated PostgreSQL 17 restore, verification and teardown evidence. No Stage A query, dump, encryption, upload, restore, rollback, workflow or production operation occurred. The blocker remains OPEN / CRITICAL.


## B2F-BACKUP-001 addendum — 2026-11-30 (Session 56 Stage A proposal)

Prepared `docs/project-control/B2F_G11_STAGE_A_READ_ONLY_QUERY_PROPOSAL.md` with nine read-only catalog SELECTs and explicit output/sensitivity/limitation notes. Not executed. A separate owner approval is required for these exact Q1–Q9 statements before any production catalog inspection. Approval would not authorise export or any write. B2F-BACKUP-001 remains OPEN / CRITICAL.
\n\n## B2F-BACKUP-001 — Senior Session 57 Stage A execution update (2026-11-30)\n\n- Q1–Q9 catalog-only SELECTs were executed against production project `apexia Project` (`grpljrehqhauydoxvgwx`); all returned. Redacted aggregate inventory recorded in the Session 57 report and G-11 runbook addendum. No application row contents, Auth identities, Storage bytes, credentials or secrets queried. No writes issued; validation project untouched.\n- **Control qualification:** the connector's Q1 identity result showed both executing/session role as `postgres`, not a separately restricted read-only role. Stage A is PARTIAL / QUALIFIED, not PASS; a strict read-only execution boundary is still required.\n- **Stage B blocker:** no trusted export path/client and no approved object-level include/exclude manifest.\n- **Stage C blocker:** current organization-wide Supabase Storage headroom, archive size, independent free retention capacity, Actions allowance and effective $0 stop-usage control are unverified/unavailable through connected tools.\n- **Stage D–F blockers:** no cost-cleared isolated PG17 workflow, no backup artifact, no restore verification and no rollback/teardown evidence. No M5 workflow was modified or run.\n- Owner approval across A–F does not waive the standing zero-cost boundary or missing technical preconditions. Stop before any export/upload/workflow/restore if those cannot be verified. G-11 remains PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED. Report: `session-reports/SESSION-2026-11-30-57-senior-B2F-G11-stage-A-catalog-inventory.md`.\n\n\n### Stage A read-only transaction revalidation — 2026-11-30\n\nAfter the initial query batch, Q1–Q9 were each rerun with the exact SELECT statement enclosed in `BEGIN TRANSACTION READ ONLY; ... COMMIT;`. A separate probe confirmed `transaction_read_only=on` while the connector role remained `postgres`. All nine wrapped queries returned successfully: Q1 1 row; Q2 12 schemas; Q3 114 relation objects; Q4 7 extensions; Q5 136 routines; Q6 51 policies; Q7 31 roles; Q8 29 default-privilege records; Q9 1 publication record. This enforces a read-only transaction boundary despite the elevated role and supersedes the earlier concern that no read-only execution boundary had been verified.\n\n**Correction:** the inventory contains **12**, not 11, non-system schemas. Q3 returned 114 catalog relation objects. The initial Stage A summary/report wording is corrected by this addendum. The object-level include/exclude manifest is still not complete; Stage A remains PARTIAL / OPEN until classification and dependencies are documented. No application rows, Auth identities, Storage object bytes, credentials or secrets were queried; no writes occurred.\n

## B2F-BACKUP-001 addendum — 2026-11-30 (Senior Session 58)

The repository was recovered through Session 57; the user-supplied handover ended at Session 53. Supplementary production catalog inventory was collected inside explicit READ ONLY transactions. The inventory reports 12 non-system schemas, 114 relation objects, 46 public/jobs application base tables, eight jobs views, seven installed extensions, 136 routines (13 SECURITY DEFINER), 17 enabled user triggers, 19 custom types and 71 foreign keys. Database size is 37,828,275 bytes (~36 MB); public/jobs base-table storage is ~22 MB.

The object-level classification identifies four public-table FKs to auth.users and the custom auth.users on_auth_user_created trigger calling public.handle_new_user. These dependencies must be resolved before defining an export allowlist. Full inventory: docs/project-control/B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md. The inventory is not owner-approved for export; column-level sensitivity and exact include/exclude decisions remain open.

Box is selected as the independent-retention candidate. Account metadata reports 10 GiB capacity and 0 used; the backup vault and seven subfolders are verified with zero collaborations and no current shared link returned. The ChatGPT-to-Box binary attachment route is limited to 50 MB. No encrypted backup has been created or uploaded.

The production database remains unchanged. No dump/export, encryption, checksum, Storage operation, Actions workflow, restore, rollback, secret/billing change or deployment occurred. GitHub Actions hard-stop/current headroom and organization-wide Supabase Storage headroom remain unverified. G-11 remains PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.


### Session 58 follow-on — column metadata risk findings

A read-only information_schema.columns inventory returned 535 column definitions across 54 public/jobs relations (46 tables and eight views). No row values, defaults, function bodies or secret values were read. Sensitive/operational candidates include public.profiles, attempts, follows, lesson_progress, email_jobs, mail_log, push_subscriptions, audit_logs, push_log, editorial blueprint upload/version tables, site_settings.value JSONB, jobs.authority.contact, jobs.job_notices.payload, jobs.job_sources.diag_detail, jobs.jobs_audit.detail, jobs.watch_config.methods/TLS configuration, feed_items.raw and resources.storage_path.

This is a schema-based risk classification, not proof of values. Do not inspect values in site_settings, push_subscriptions, jobs.watch_config, Vault or cron commands without a separate approved redaction/recovery procedure. Exact export allowlist and owner approval remain outstanding; no row export occurred. B2F-BACKUP-001 remains OPEN / CRITICAL.


### Session 58 follow-on — Auth recovery scope and CLI filtering

Official Supabase docs clarify that the default Supabase CLI db dump excludes managed auth, storage and extension-created schemas; its default schema dump omits data and custom roles unless explicit flags are used. A separate current Supabase Auth migration KB (updated 2026-11-23) states that the full auth schema, including users and hashed passwords, can be migrated through a full dashboard backup or SQL export/import via pg_dump/psql; there is no universal auth-only script. User Management docs describe exporting auth.users and auth.identities via SQL Editor CSV.

This means Auth must be an explicit separate export/import workstream, not silently assumed to be in the public/jobs dump. The four public FKs to auth.users require matching UUIDs before public data is restored; the auth.users on_auth_user_created trigger must be recreated after public.handle_new_user. Auth export contains highly sensitive identities/password hashes. Different destination signing keys invalidate existing tokens and require reauthentication; do not copy asymmetric signing-key private material.

No Auth rows, password hashes, identities, sessions, MFA data, signing keys or provider secrets were read. Exact Auth scope and restore method remain unapproved. References: https://supabase.com/docs/reference/cli/supabase-db-dump ; https://supabase.com/kb/troubleshooting/migrating-auth-users-between-projects ; https://supabase.com/docs/guides/auth/managing-user-data .


### Session 58 follow-on — export manifest proposal prepared

The owner-review proposal is available at docs/project-control/B2F_G11_EXPORT_MANIFEST_PROPOSAL.md (commit 9e905a00c374dd459b51548c1b5f076432089ed4). It enumerates application public/jobs tables, Auth export/import, managed Storage/Realtime/extension/cron/Vault treatment, roles/RLS/functions/triggers and sensitive-data handling. It is NOT APPROVED FOR EXPORT. No row-value read or export is authorized by this proposal. Exact owner approval, zero-cost Actions hard stop, approved read-only export credential/path, encryption/key custody, Box transfer and isolated PG17 restore remain blockers.


## B2F-BACKUP-001 addendum — 2026-11-30 (Senior Session 59: owner approval recorded)

Owner explicitly approved the G-11 export manifest on 2026-11-30. The manifest now records OWNER APPROVED SCOPE — EXECUTION GATES OPEN and the full 27-table Auth archive scope. This removes owner scope approval as a blocker, but does not clear execution gates.

Read-only Auth metadata: 27 base tables / 275 columns; sensitive field names include password hashes, confirmation/recovery tokens, OAuth client_secret, flow-state tokens, MFA factor secrets/challenge OTP, refresh/session tokens, SCIM token hashes and WebAuthn credentials. No values were read. Read-only Storage metadata: one public resources bucket, 20 MiB limit, PDF/PNG/JPEG/WebP MIME allowlist, zero objects, four bucket-scoped policies. Box active 10 GiB / 0 used; seven vault subfolders; no backup artifact.

Remaining critical blockers:
1. GitHub Actions current usage and enforceable $0 hard-stop setting are not verified. No Actions workflow may run.
2. Supabase organization apexia was verified Free using organization ID wuybwxrpvosubgrekkdt; list_projects shows only production and apexia-b2f-validation. Organization-wide Storage usage/headroom is not exposed by the connected metadata calls and remains unknown. Do not create a bucket/project.
3. No approved least-privilege production export credential/path; do not alter production roles/grants yet.
4. No tested PG17 client-only export process, encryption/key custody or Box binary transfer/retrieval.
5. No isolated PG17 restore/rollback environment. Do not restore into the live validation project.
6. Existing candidate M5 workflow latest run #46303021099 failed at preserved-lesson source guard because components/PushSetup.tsx changed; separate code/lock review required.

No dump/export, row-value scan, encryption, checksum, upload, restore, rollback, workflow run/change, secret/billing change, production write or deployment occurred. G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.


### Session 59 follow-on — cron and Edge Function metadata

Read-only cron.job metadata query excluded the command column and returned five active schedules: apexia-feed (*/30 * * * *), apexia-mail-instant (15,45 * * * *), apexia-mail-digest (30 2 * * *), apexia-push-news (5,35 * * * *) and apexia-push-reengage (30 3 * * *), all database postgres / role postgres. No command bodies were read.

Supabase Edge Function metadata: feed-fetcher v8 ACTIVE, mail-lifeline v4 ACTIVE and push-lifeline v3 ACTIVE; all verify_jwt=false. Deployment source hashes are in B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md and the approved export manifest. No function source or secret values were read; no cron/function configuration changed.


## Senior Session 67 — updated G-11 blockers (2026-11-30)

Neon Free account and synthetic PG17.12 project are now connected/created. Native manual snapshot -> separate branch restore passed for a two-row synthetic fixture; restored view, JSONB rows, indexes and constraints verified. Both compute endpoints were suspended after test. This does not satisfy G-11: no pg_dump/pg_restore archive, production export, encryption/key custody, checksum, Box upload/retrieval, full production schema/extension compatibility, Supabase-managed Auth/Storage/Realtime/Functions/cron/Vault/control-plane recovery or rollback rehearsal. Production-data transfer to Neon still requires separate explicit authorization and privacy review. Project quota settings and account's refusal of custom suspend timeout are recorded in Session 67 report. G-11 remains PARTIAL / OPEN / BLOCKED.


## Senior Session 68 — Box and export blockers (2026-11-30)

Box Free Individual is a plausible off-site ciphertext destination but not immutable retention: account profile 10 GiB/2,431 bytes used; official plan limit 250 MB per file and one saved version. Box MCP binary path is limited to user-attached files <=50 MB; prefer Box Android/web UI for ciphertext <=250 MB, subject to actual Account Settings confirmation. Vault private; no collaboration/public link; no artifacts uploaded. Supabase Free has no automatic backups. Supabase CLI db dump uses pg_dump in a container and excludes auth/storage/extension-created schemas by default; no currently verified, policy-compliant zero-cost runtime can produce the full archive. Colab is an unrun candidate; production data processing there requires specific privacy review and explicit owner approval. Do not repeat PRoot package work, retry Codespaces, run Actions, use live validation as restore target, create/pause/delete Supabase projects, or transfer production data to Neon. G-11 remains OPEN/BLOCKED.


Session 68 follow-on: Colab is only a possible interactive native-client runtime for synthetic rehearsal; no runtime has been executed. Do not use Docker, database server, tunnel, proxy, remote desktop, public service or background worker. Keep notebook private, no saved/shared outputs, no Drive mount for project data and no Colab AI. Production-data processing on Google's infrastructure requires separate privacy review and explicit owner approval. Box manifest template file id `2624875269099`; no production artifact.


## Senior Session 72 — owner-directed G-11 deferral (2026-12-01)

G-11 is DEFERRED / OPEN / NOT SEALED at owner direction because the available PostgreSQL 17 export/restore paths are not sufficiently mobile-friendly and verified at $0. Do not treat this as a pass, waiver or closure. Remaining: production application data archive; separate sensitive Auth recovery; Storage object bytes (prior inventory found zero objects in `resources`, recheck before any future export); encrypted archive and key custody; integrity/checksum; independent Box ciphertext transfer/retrieval; isolated PG17 `pg_restore`; Supabase-managed service recovery; rollback. Existing GitHub catalog/source/runbook evidence and Box documentation register are not a full backup. No production data movement or database operation occurred in Session 72. Session report: `session-reports/SESSION-2026-12-01-72-senior-G11-deferral-safe-preservation-and-next-stage-handover.md`.

## Session 94 — F16 and PSC syllabus retrieval update

- F16: official Purulia page's corrigendum link now resolves to exact PDF URL `https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17945590181881.pdf`; two retrieval attempts timed out. PDF content remains NOT INSPECTED; Memo 1018/BAMS→BHMS is secondary-only. F16 PARTIALLY RESOLVED / OPEN; no canonical date/state change.
- F03 Miscellaneous 13/2024: official PSC syllabus index lists scheme/syllabus uploaded 25-04-2026 and exact PDF URL `https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement`; link-follow timed out. Cycle-specific paper contents remain unverified.
- F03 MVI Technical 18/2024: not present in the inspected PSC syllabus index listing; this bounded absence does not prove no detailed ad/syllabus exists elsewhere.
- All other F03/F07/provenance/vacancy/department/contract/compatibility/trust/rollback/runtime blockers remain open. B2G-1 NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred.


## Session 95 — F03 Miscellaneous Services 13/2024 PDF retrieval blocker closed for this cycle

- **RESOLVED (bounded):** official PSC syllabus index and full two-page Advt. 13/2024 scheme/syllabus PDF inspected. Extracted stages, marks, papers and syllabus are recorded in docs/b2g/B2G-1_F03_MISC_SERVICES_13_2024_SYLLABUS_INSPECTION_SESSION95_2026-12-01.md.
- **F03 remains HIGH / OPEN:** this closes only the PDF retrieval gap for the 2024 Miscellaneous cycle; full 35-exam first-party source coverage and cycle-normalisation remain open. Do not patch the undated umbrella row.
- **F16 remains MEDIUM / OPEN:** official Purulia Memo 990 corrigendum URL is known but the official PDF still times out. Memo 1018/BAMS→BHMS is secondary-only; no canonical change.
- No canonical mutations or runtime tests in Session 95.


## Session 96 — Purulia F16 corrigendum primary evidence closed

- **RESOLVED (bounded):** owner-uploaded official five-page PDF inspected. Page 1 is Memo CMOH/Samiti/1018 dated 06.11.2026; pages 2–5 are original Memo 990 dated 02.11.2026. It directs BAMS→BHMS under Mode of Selection for Ayush Doctor Sl. Nos. 2 (Mobile Medical Unit — Tribal Dominated Population) and 5 (Lymphatic Filariasis). Both original eligibility clauses already require BHMS. All other terms remain unchanged; no application/registration date extension is stated.
- Original application dates 05.11.2026–19.11.2026 and registration deadline 18.11.2026 remain. Memo 1039 is separate. Evidence: `docs/b2g/B2G-1_F16_PURULIA_CORRIGENDUM_INSPECTION_SESSION96_2026-12-01.md`.
- **F16 overall remains MEDIUM / PARTIALLY RESOLVED / OPEN:** stale Memo 990 `public_state=closing-soon` at export date 2026-11-22 is a separate contract/approval issue. Proposed narrow correction to `closed` remains unapplied pending owner approval and contract confirmation. No canonical changes or runtime tests.
- F03/F07/provenance/vacancy/department/contract/compatibility/trust/rollback/runtime blockers remain. B2G-1 NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred.


## Session 97 update — F16 public_state

The owner screenshots resolve the apparent Purulia date conflict: Memo 990, Memo 1039 and Memo 3158 are separate notices with 19 Nov, 3 Dec and 7 Dec end dates respectively. At the 22 Nov export, only Memo 990 had ended; its `closing-soon` snapshot value should be `closed`. Existing validator behaviour supports snapshot-at-export semantics; live UI status is derived separately at build time. Remaining blocker is owner approval for the proposed contract interpretation and exact Memo 990 two-JSON-field correction plus generated CSV update. Evidence: `docs/b2g/B2G-1_F16_PURULIA_PUBLIC_STATE_SCREENSHOT_REVIEW_SESSION97_2026-12-01.md`. No canonical change made.


## Session 98 update — F16 Purulia public_state blocker RESOLVED

Owner approved snapshot-at-export semantics and the narrow correction. Memo 990 now has `public_state=closed` in internal relations, public JSON and regenerated CSV; dates and later separate notices remain unchanged. Five static CSV projections independently reconstructed and exact-parity checked. The F16 stale-state discrepancy is resolved. Remaining B2G-1 blockers are the broader F03/F07/provenance/vacancy/department/contract/runtime acceptance items and exact-SHA owner-run validator/build; this does not seal B2G-1. Evidence: `docs/b2g/B2G-1_F16_PURULIA_PUBLIC_STATE_CORRECTION_SESSION98_2026-12-01.md`.


## Session 99 — Termux checkout identity / OAuth continuity

Owner confirms Termux↔GitHub OAuth is already configured. Do not request credentials or repeat OAuth setup. OAuth does not automatically update the extracted local checkout. Current Termux checkout root, SHA and dirty state are UNKNOWN because the owner's Git command ran from `/` and failed; owner has not run the read-only location search. Before further local checks, locate and verify the repository root, explicitly cd, then capture root/HEAD/branch/status. Reconcile local files against GitHub before repeating validator. Owner-supplied validator reports 18 PASS / 7 warnings / 0 failures and CSV parity PASS, but results are not SHA-pinned. Handover: `HANDOVER-NEXT-SENIOR-B2G-1-SESSION99-2026-12-01.md`.


## Session 100 — F03 PSC cycle distinctions (2026-12-01)

- PSC exam rows must be cycle-scoped: Judicial Service 2023 vs 2024 uses different criminal-law/evidence statutes; WBCS 2024 vs 2025 uses materially different preliminary schemes; Audit & Accounts open recruitment and limited departmental promotion are distinct routes.
- Clerkship 2023 and Food SI 2022 stages/subjects are now directly supported by exact PSC sources. Fire Operator 15/2018 stage sequence is supported, but subjects remain unverified.
- MVI Technical 18/2024 is separately identified from Non-Technical 17/2024; detailed Technical scheme remains unverified after bounded official-source search.
- No canonical changes or runtime tests. F03 remains HIGH / OPEN; complete 35-exam source coverage and cycle-aware model remain open. See Session 100 report and updated semantic review.


## Session 101 — F03 police-cycle conflation (2026-12-01)

- `prb-constable` conflates WBP Constables 2024 (one written exam → PMT/PET → interview) and KP Constables/Lady Constables 2024 (preliminary → PMT/PET → final written → interview).
- `prb-si` conflates WBP SI UB/AB 2024 and KP SI/Inspectress/Sergeant 2023. Their post scopes and cycle identities differ even though the broad stage sequence is similar.
- Exact first-party WBPRB/WB Police evidence is documented in Session 101. Keep canonical rows unchanged pending cycle-aware contract, consumer review and explicit approval. F03 HIGH / OPEN; no runtime tests.


## Session 102 — F03 SLST/SET cycle and entity semantics (2026-12-01)

- Generic `slst` record does not match the verified 2nd SLST (AT) 2025 selection structure: OMR 60, academics 10, experience 10, oral interview 10, lecture demonstration 10. Do not assume PT/Mains or generic GK/English subjects for this cycle; subject syllabus requires cycle-specific official evidence. Upper Primary route under 2025 Rules is distinct from the 2nd SLST (AT) IX-X/XI-XII advertisement.
- Generic `set` record's two-paper outline is broadly aligned, but entity type must distinguish eligibility testing for Assistant Professor from direct recruitment.
- No canonical mutation or runtime test. F03 HIGH / OPEN; see Session 102 report.


## Session 103 — F03 ICDS/MVI cycle identity (2026-12-01)

- ICDS generic row conflates direct recruitment Advt. 8/2019 with separate AWW/CW promotion selection under Notification 1128-SW/O/3E-16/15; stage sequences differ. Requires separate cycle scope.
- MVI Technical Advt. 18/2024 must not inherit Non-Technical 32/2019 or 17/2024 scheme/stage claims. Technical detailed scheme remains unverified; absence from the inspected index is not proof of non-existence.
- No canonical changes. F03 HIGH / OPEN. See Session 103 report.


## Session 104 — F03 Forest Service and SAE-PSC evidence update (2026-12-01)

- Forest Service 2018: full PSC-hosted syllabus inspected. Subject/syllabus evidence subgap CLOSED for this cycle, including Preliminary subjects, Main compulsory/optional subjects, WBFS/WBSFS optional-subject counts, service-specific Personality Test marks. Cycle-aware schema still needed; do not flatten stage/service detail.
- SAE-PSC: PSC 09/2022 evidence confirms Junior Engineers Civil/Mechanical/Electrical, engineering-only 200-mark written paper plus 100-mark interview. GK/English generic written-subject labels are unsupported; proposal remains unapplied.
- No canonical mutation. F03 HIGH / OPEN overall; B2G-1 not accepted/sealed. See Session 104 report.


## Session 105 — F03 TET/SLST entity conflation (2026-12-01)

- `primary-tet` currently appends interview/viva and aptitude to a Primary TET eligibility exam; WBBPE TET-2022 guide says it is eligibility only and does not itself confer appointment. Separate recruitment from eligibility test.
- `upper-primary-tet` conflates TET with SLST recruitment and includes IX-X/XI-XII posts; official WBSSC evidence shows TET is a weighted component in the 1st SLST 2016 Upper Primary recruitment merit. Exact historical Upper Primary TET cycle/syllabus remains unresolved.
- No canonical mutation. F03 HIGH / OPEN; see Session 105 report.


## Session 106 — F03 Excise/Warder cycle detail (2026-12-01)

- Excise Constable 2019: separate qualifying Preliminary (Bengali/Nepali + GA/Reasoning) and Final Written (GA/GK, English, Math, Reasoning); PMT/PET qualifying; interview 10; final merit excludes preliminary marks.
- Warder/Female Warder 2023: written 90, qualifying PMT/PET, interview 10; final merit = written + interview. Current broad record needs cycle title/marks/negative-marking semantics.
- No canonical mutation. F03 HIGH / OPEN. See Session 106 report.


## Session 107 — exam-family modelling blockers (2026-12-01)

- `gp-ps`: district/drive/post-specific rules and cycles required; DLSC role must not be conflated with department/conducting authority. Secretary (GP) bulletin is a single post-specific example.
- `coop-bank`: generic record conflates society-run, Commission-covered, credit-structure-entity and group-specific routes; employer/post/cycle not identified, so common syllabus/authority cannot be asserted.
- `municipal-mazdoor`: 2020 notice defers syllabus to later notification; 2025 original scheme not recovered. Third-party-hosted 2020 copy has qualified provenance.
- F03 HIGH / OPEN; F07 HIGH / OPEN. See Session 107 report. No canonical changes.


## Session 108 — Fire Operator syllabus subgap closed (2026-12-01)

PSC-hosted Fire Operator 15/2018 scheme recovered and fully extracted; written 80 (English 20, GS 40, Arithmetic 20), Madhyamik standard. Original advertisement copy and official result support PMT/endurance/personality sequence and 80/10/10 merit split. Detailed evidence in Session 108 report. No canonical changes; F03 overall remains HIGH / OPEN.


## Session 122 — F07 59-edge audit checkpoint (2026-12-01)

- Exact snapshot confirms 59/59 exam_authority edges still use the generic role conducting. A numbered preliminary disposition for all 59 is in docs/b2g/B2G-1_F07_59_EDGE_REVIEW_SESSION122_2026-12-01.md.
- This is inventory/triage, not evidence closure: generic authority homepage candidates are explicitly not exam-specific evidence. Every edge still needs exact cycle/notice scope, first-party source location and evidence grade before acceptance.
- Priority unresolved cases: co-op employer/CCE/group jurisdiction; district Panchayat selection committees; KPS WBSSC→PSC succession; duplicate/legacy domains; High Court vs district judiciary and Formflix portal; WBHRB/WBBPE alternate domains; WBMSC employer/cycle; WBERC regulator and missing WBSETCL; composite WBP/KP and WBSSC cycles.
- No canonical relationship mutation. F07 remains HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.

## Session 122 — domain identity blockers after primary-source recheck

- WBBPE alternate authority slug wbbeprimary-org maps exactly to wbbeprimary.org. Do not confuse it with wbbpeprimary.org or the two domains discontinued by official Notice 1082/WBBPE/2025 (wbbpe.org and wbbprimaryeducation.org). Exact official status/redirect for wbbeprimary.org remains unresolved.
- WBSSC old.westbengalssc.com is still expressly used by the current official portal for 2nd SLST(AT) 2025 notices and carries active 2026 notices. It is not a second Commission/conductor; it is a cycle-specific official notice host. Preserve this distinction in the relationship model.
- WBHRB host identity remains unresolved: wbhealthprotal.org claims only official status; hrb.wb.gov.in timed out on direct retrieval; wbhrb.in failed direct retrieval and the purported Memo 1902 warning is available only via a third-party copy. Original Board memo/redirect evidence required before changing either edge.

## Session 123 — co-operative authority scope clarified, edge remains open

- Official Rules 104A–106 and Appendix clauses 1/6/7 establish Commission-reportable, society-run, CCE-autonomous and Group-D Board selection routes.
- Current MSCWB relationship is unsupported for co-operative recruitment; WEBCSC is not a universal replacement.
- Exact employer, CCE status, post group, notice and Commission reportability remain unverified for the generic composite row. Six co-operative post rows still lack external source records.
- Do not delete/replace the canonical edge until cycle-level evidence, approved role contract, exact diff, consumer review and explicit approval exist. F07 HIGH / OPEN; no canonical changes.

## Session 124 — Panchayat authority contradiction confirmed

- P&RD Order 5198 (28-08-2023) and Notification I/488949/2024 (27-02-2024) establish district DLSCs for covered Panchayat recruitment.
- DLSA South 24 Parganas and WBSLSA are not those selection committees; current graph relationships are contradicted for the stated `gp-ps` scope.
- Need district/post/cycle-specific employer and DLSC mapping; do not globally assign P&RD or WBPRMS as exam conductor. No canonical changes; F07 HIGH / OPEN.

## Session 125 — KPS authority identity/succession clarified

- WBAT O.A. 536/2018 and PSC's 06-10-2018 result establish former West Bengal Staff Selection Commission as original KPS 2016 conducting body and PSC West Bengal as successor/finalizer.
- Former Staff Selection Commission must not be confused with present West Bengal Central School Service Commission (`westbengalssc-com`). No distinct former-authority row exists in current authority table.
- Exact authority identity/repeal metadata and cycle-aware original-conductor / successor roles need approved contract and exact diff. PSC legacy domain is not a second conductor. No canonical changes.

## Session 126 — judicial recruitment authority / portal scope

- Bankura 2024 notice identifies District Judge/DRC; City Civil Court 2024 notice is Registrar-issued; Dakshin Dinajpur 2026 notice identifies its DRC. High Court is not the universal conducting body for district judiciary recruitment.
- Formflix is first-party verified for High Court LDA 2024 Appellate/Original Side only; not established for all district clerical/Group-D/stenographer cycles.
- `hc-clerical`, `hc-groupd`, `hc-ldc`, `hc-steno` are composite families requiring establishment/district/cycle split; DRC and employer identities are cycle-specific. No canonical changes.

## Session 127 — power utility authority mismatch

- WBSEDCL MPP/2025/04 and WBSETCL REC/2026/04 confirm distinct direct recruitment cycles by separate companies.
- Current `power-je`/`power-oe` records merge both employers; WBSETCL identity exists but is missing from exam-authority relationships.
- WBERC is statutory regulator under Electricity Act section 86, not employer/conductor for these utility recruitments; authority master role metadata is also mislabeled as employer. No canonical changes until cycle split and role contract are approved.

## Session 128 — WBHRB current host and composite-cycle blocker

- Current WBHRB first-party website `wbhealthprotal.org` self-identifies as “Only Official Website”; existing authority identity is not linked to `hrb-services` exam row.
- `hrb.wb.gov.in` and `wbhrb.in` lack recovered first-party migration/redirect evidence; keep UNVERIFIED, do not call fraudulent or count as separate conductors.
- Board archive lists distinct GDMO, MO Specialist, HMO, Physiotherapist, Pharmacist and Staff Nurse advertisements. HMO/Physio source PDFs currently 404; exact schemes remain open. Split exam by advertisement/cycle.

## Session 129 — WBBPE alternate host and recruitment portal

- Official WBBPE Notice 1082/WBBPE/2025 replaces `wbbpe.org` and `wbbprimaryeducation.org` with `wbbpe.wb.gov.in`; it does not name `wbbeprimary.org`.
- `wbbeprimary.org` hosts Board-branded material but no first-party WBBPE link/redirect recovered; keep UNVERIFIED, do not label fraudulent or official without proof.
- Official WBBPE 19-01-2026 notice points Primary Teacher Recruitment 2025 call letters to `wbbpeonline.com`; separate recruitment portal, not TET 2022. Original 2025 recruitment notices and exact TET cycle source still need binding.


## Session 130 — WBMSC employer/cycle boundary

- WBMSC is the Commission-level recruiter for covered ULB/Development Authority cycles; the named ULB/DA is the employer. UDMA/DLB are requisition/administrative routes, not default conducting bodies.
- Ads 09/2025 (NKDA), 12/2025 (Changrabandha DA) and 02/2026 (13 DAs) are distinct cycles; do not transfer schemes or employer identities between them.
- UDMA says examination is conducted “where necessary”; avoid assuming a universal written-test stage.
- Ad 09/2025 source copy remains secondary-mirror hosted; Ads 12/2025 and 02/2026 are portal-hosted issuer-authored copies. Recover first-party mscwb.org notice URLs before treating source hosting as fully verified.
- wbmsc.gov.in is WBMSCL (West Bengal Medical Services Corporation Ltd.), not WBMSC; no alias relationship.
- No canonical changes until exact cycle/role contract and owner-approved before/after diff.


## Session 131 — MVI Technical 18/2024 F03 gap

- WBPSC first-party indicative notice establishes direct recruitment to MVI (Technical), Transport Department, but defers all detailed terms.
- Official annual calendar assigns a tentative test slot 16-11-2025; the same document says all dates are tentative. Do not mark the test as held based on the calendar alone.
- Separate MVI Non-Technical 17/2024; do not inherit the 32/2019 Non-Technical scheme.
- Detailed ad, eligibility, vacancies, actual test notice/occurrence, technical scheme/syllabus and result remain open. Official index searches did not surface them; direct index fetch timed out.
- No canonical changes. F03 remains HIGH / OPEN.


## Session 132 — WBCS source conflict resolved

- PSC Notice 1 (14-08-2025) expressly cancels the April 2025 two-paper scheme PDF due to P&AR Notification 695 (17-06-2025).
- Gazette Notification 695 sets one 200-mark/200-MCQ/2.5h preliminary paper; PSC Notice 2 confirms this notification applies from WBCS 2025, while WBCS 2024 remains under 2014 scheme.
- Do not treat the cancelled April two-paper PDF as the active WBCS 2025 scheme. Semantic review corrected in Session 132.
- Cycle-level source mapping and full F03 acceptance remain open; no canonical changes.


## Session 134 — B2G-1 takeover and validation blockers (2026-12-01)

- **F03 HIGH / OPEN:** Miscellaneous Services 13/2024 scheme evidence is already complete in Session 95; do not repeat. MVI Technical 18/2024 remains unresolved: official indicative ad only; calendar's 16-11-2025 slot is tentative, not proof of occurrence; detailed advertisement/scheme/result not recovered. Current `mvi` canonical row still combines Technical and Non-Technical; no edit authorized/applied.
- **F07 HIGH / OPEN:** all 59 current `exam_authority` edges still use `conducting`; cycle-specific role taxonomy and exact edge diff remain proposals, not applied.
- **Runtime gate OPEN:** no owner-run validation for the enhanced candidate is recorded. Old local snapshot 2d99 is stale for approved Session 98 `relations.json`, `notices.json`, `notices.csv`; use the seven-file exact-SHA overlay in `docs/b2g/B2G-1_SESSION134_TERMUX_VALIDATION_OVERLAY.md`. It requires existing authenticated `gh` CLI and stops safely if unavailable. No tokens, package installs or Actions.
- Supplied Session 133 handover is not represented by a Session 133 report in the repository archive (indexed through 132); reconcile only when an actual report is supplied/recovered.
- B2G-1 remains NOT ACCEPTED / NOT SEALED; B2G-2 remains BLOCKED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## Session 135 validation disposition (2026-12-01)

Owner-run offline validation now passes on exact SHA `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8` (18 checks, 6 warnings, 0 failures; syntax/fixtures and five CSV byte-parity checks pass). This removes the owner-run execution evidence gap for this candidate, but does not resolve the six warnings: missing canonical register evidence URLs; six PSC exam-cycle semantic reviews; 59/59 generic conducting roles; missing first-party exam/post source URLs; absent vacancy_post population. F03/F07 remain HIGH / OPEN and B2G-1 remains NOT ACCEPTED / NOT SEALED. See Session 135 report.


## Session 136 — F03 six-exam loop breaker (2026-12-01)

The six PSC-linked semantic-review records now have bounded dispositions. Five have evidence-based identity/cycle decisions; only MVI Technical 18/2024 lacks detailed scheme/actual occurrence evidence. Keep unsupported fields null, do not inherit Non-Technical MVI 32/2019, and do not repeat broad searches. One optional owner check against four official PSC indexes is documented. This is not a B2G-1 acceptance waiver; remaining F03 exam/post source coverage and F07/other gates continue independently. Evidence note: docs/b2g/B2G-1_F03_SIX_PSC_EXAM_RECORDS_BOUNDED_DISPOSITION_SESSION136_2026-12-01.md.

## Post-validation preview check — 2026-12-01

PR #15 remains OPEN / DRAFT / UNMERGED at head `b12479118c78f0aa001546d0c01774031d9f51a7`. Cloudflare's bot comment identifies this exact commit and reports **Build in progress**; this is not preview success. GitHub combined status and PR-triggered workflow-run queries returned no results; PR review query returned no submissions. Current-head preview and independent review remain OPEN.


## Session 156 — Cloudflare reasoning export / parity assertion blocker

- Cloudflare build at `e8051f712fae78fb3f33bfb20b5d51d67f8cf6b4` passed install, Next.js compile/type/lint, 1,300 static pages, export, R18 and gallery gate; failed only at editable reasoning parity for `/learn/reasoning.html`.
- Diagnostic: archived first main 81,760 chars; generated first main 360 chars. Inspected `app/loading.tsx`; it returns the exact spinner/loading main. The assertion helper currently selects the first `<main>`, so this may be a false mismatch caused by a streamed global loading fallback preceding the actual page main. Full generated document has not yet been inspected; do not assume lesson content is missing.
- Diagnostic-only commit `b6159d7964e489567a5eab0fe3a38f960e14febb` retains exact parity and reports full document length, all main lengths/openings and verbatim archived-main presence. Await Cloudflare preview/log for this exact head.
- If archived main appears as a later rendered main, adjust only the selector to identify the actual content main while preserving exact byte equality. If absent, trace/fix application static rendering. Never bypass the parity gate or alter the preserved baseline.
- B2G-1 remains NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED. No production, canonical data, database, billing, secrets, Actions or deployment changes.


## Session 170 — recovery rehearsal disposition

- **Isolated manifest/tamper/restore rehearsal: PASS** at exact tested SHA `2e694e281915941b1afcb5e1fda5f452c238538c`. Ten-artifact clean check passed; intentional `authorities.json` corruption failed closed with exact expected/actual Git blob hashes; restoring the tracked artifact returned the manifest check to PASS; disposable checkout ended clean.
- This verifies artifact-integrity detection and tracked-file restoration in a disposable clone. It does **not** test historical DB restore, atomic snapshot generation, or clean-checkout exporter reproducibility.
- Atomicity and reproducible generation remain OPEN; no change to canonical data or production state. B2G-1 remains NOT ACCEPTED / NOT SEALED.


## Session 171 — generation reproducibility audit findings

- **Relations exporter not clean-checkout runnable:** imports untracked external `/home/user/apexia_kit/tools/q.py`; default output is outside the repository; transaction semantics cannot be inspected; uses wall-clock date metadata; writes directly to final destination rather than staging the full artifact set.
- **NUMBERS generator missing:** `apexia_kit/tools/gen_numbers.py` is not tracked. Current `docs/NUMBERS.json` records database `unknown`, generator timestamp 2026-11-21 and source commit `f6844f1`.
- **Mixed inputs:** 138 entries / 11 identities = 90 DB-backed SQL metrics, 14 explicitly historical entries and 33 file-sourced/derived entries. Several file references point to absent historical or absolute workspace paths.
- **Build assertion scope:** `assert-numbers.mjs` validates arithmetic identities and selected committed-file counts; it does not regenerate the 138 entries or query the DB.
- **No safe source snapshot:** single-transaction semantics, full reproducibility and atomic publication are not established. Do not recreate missing helpers by guesswork or run historical seed scripts.
- Next bounded step: map all 90 DB-backed metric IDs and SQL to exact source tables, identify which tables are absent from current public snapshots, then draft a versioned offline input contract. No DB credentials or production access required for that mapping.


## Session 172 — DB metric source coverage

The 90 DB-labelled NUMBERS queries are now inventoried in `docs/b2g/B2G-1_NUMBERS_DB_QUERY_INVENTORY_2026-12-02.csv`. They reference 14 unique `jobs.*` tables; one metric is a literal constant query with no table. The largest uncovered area is `jobs.watch_config` (20 metrics; no committed row snapshot). Other partial coverage: authority query columns `url_found_by`, `confidence`, `read_url`; post `source_file` / `exam_link_state`; exam `variants`; exam_post `evidence_file`; departments (50) and post_department (238) remain intentionally withheld as rows. Their relation metadata carries counts only. Do not expose withheld data or infer fields. Next: design a private offline input contract that can carry the required fields without publishing withheld rows.


## Session 173 — source snapshot contract proposal

A private/offline source snapshot contract has been drafted at `docs/b2g/B2G-1_OFFLINE_SOURCE_SNAPSHOT_CONTRACT_PROPOSAL_2026-12-02.md`. It pins the schema-only reference blob, lists the 14 source tables, proposes one read-only repeatable-read capture, private JSONL bundle, deterministic offline transforms, withheld-data boundary and one-commit publication/rollback. **NOT OWNER-APPROVED / NOT EXECUTABLE.** The 2026-11-28 schema reconstruction is structural evidence only, not proof of current live schema. No database access is permitted until the owner explicitly approves the capture boundary. If approved, prototype fixture-only offline generation first.


## Session 176 — source-bundle test correction awaiting runtime confirmation

The owner-run test at exact pre-fix head `6d0bd51c37e88373de9cbb05879c9d491d502750` failed in the non-canonical JSONL test after 15 prior cases passed. Root cause was a faulty test setup: it reversed a one-column object (which remains canonical) and did not recompute snapshot_id after changing the table hash. Corrected in `53333914da46bf4b3015ac98433400b9d033b0b7` to use a multi-column fixture and recompute all dependent manifest metadata. **Must rerun exact post-fix suite; no pass claimed yet.** This is a synthetic test defect, not a DB/OAuth/memory failure. No live capture or production action.


## Session 180 update

Session 179 runtime validation is now PASS at exact HEAD `d7b74b12da077cb020a48dc5fdf0c5ed558e94b0` (26/26 synthetic tests; clean worktree). The fixture-only status hardening is validated. HIGH schema-fingerprint design gap remains open; no capture/authenticity or production schema proof. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## Session 181 blocker update

The manifest-supplied-equal-fingerprint weakness has a fixture-validator mitigation committed: independently pinned descriptor and exact fingerprint comparison. Runtime validation is pending. A separate live-schema comparison, actual capture verifier, transaction proof, schema constraints beyond the descriptor's declared scope, and owner-approved capture route remain OPEN. Do not mark the live-schema gate closed.


## Session 184 — fixture runtime gap closed; full generation projection remains open

Owner-supplied exact-head Termux validation at `93c76136fe04c1dd52b6bd22f24baa11fc612d45`: four syntax checks PASS; source-bundle fixture suite **29/29 PASS**; final worktree clean. This closes only the Session 183 minimum NUMBERS projection validator runtime gap. Still open: full relations/public artifact source projection, deterministic generator, live schema comparison, approved capture boundary, transaction proof, provenance, relationship semantics, withheld department/post_department handling, atomic publication, rollback/recovery and independent review. Capture proposal remains NOT OWNER-APPROVED / NOT EXECUTABLE. Do not use live DB/SQL or expose withheld rows.

## Session 186 — offline relation projection reconciliation (2026-12-02)

**Evidence reviewed:** tracked exporter docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py (blob 40bdb46b93f9c536c012fc140768993ff9d66ed2), pinned schema-only migration (blob b5cf29aae63cc21d15372d62198e318718a2d7b0), and committed public/data/jobs/relations.json (export metadata date 2026-11-22). No script execution, DB connection, credentials, network capture or canonical data mutation.

### Corrected exporter finding
The historical exporter DOES initialize vacancy_post with q("select vacancy_slug, post_slug from jobs.vacancy_post order by 1,2"). The earlier Session 185 statements that it omitted this query / would raise a KeyError are incorrect and superseded. The pinned schema confirms exactly these two non-null columns. The committed snapshot has vacancy_post=[], db_counts.vacancy_post=0 and public_counts.vacancy_post=0; this is a coherent historical 2026-11-22 observation, not proof of current live state. build.mjs requires the array to remain present and empty for its current zero-edge page wording.

The exporter still omits exam_cycles and exam_cycle_authority; no such tables exist in the pinned 19-table schema. It still relies on external /home/user/apexia_kit/tools/q.py, whose connection/read-only/transaction behavior is not reviewable here; uses datetime.date.today() rather than a snapshot-bound timestamp; and writes directly to its output path. It is historical query evidence, not an executable safe capture workflow or atomic generator.

### Offline notice reconciliation
A pure offline check against committed JSON found 7 notices and 7 vacancies; one duplicated notice slug (the two Purulia CMOH records) is correctly distinguished by unique 8-hex SHA-1 suffixes in notice_key; all 7 derived vacancy-to-notice matches are unique; derived (notice_slug, vacancy_slug) pairs exactly equal the 7 committed notice_vacancy source-pair projections; no duplicate notice keys or ambiguous matches; notice_vacancy is ordered by (notice_key, vacancy_slug).

This validates the current committed snapshot against the historical deterministic rule; it does not re-run SQL or prove live currentness. The normalization rule is whitespace-collapse, trim, lowercase; match non-empty notice memo to vacancy notice_ref, falling back to title only for notices with empty memo; fail closed on ambiguity or set mismatch.

### Offline ordering observations
Current committed arrays are sorted by the historical query keys for authority_post, exam_post, exam_authority, vacancy, vacancy_post, authority_contact and research_added_evidence. notices is ordered by slug; the duplicate-slug pair is present, but the SQL only orders by slug, so its relative order is not guaranteed by SQL. register_member is ordered by (register_key, ordinal); current 70 rows have no ordinal ties, but the query does not specify a tertiary key. A safe replacement should add stable tie-breakers (notice_key for notices after deriving keys; authority_slug for register members) and include tie fixtures.

### Remaining source/owner gates
- posts.department_slug is directly selected from jobs.post; 215 current post records carry non-null values while departments and post_department remain withheld. Do not choose a public treatment without explicit owner ruling.
- The 19-table schema has no cycle tables; cycle arrays remain explicit empty arrays unless a separately governed, evidence-backed supplemental file is approved.
- Primary JSON lineage for authorities, exams and registers remains incomplete; the public post SELECT is separately recovered but depends on external secrets and was not executed.
- Contact JSON path/contact_source, exam JSONB-to-text/array serialization, snapshot-bound metadata, and deterministic all-array sort/tie policy remain to be completed.

**Disposition:** relation SQL coverage is now confirmed for vacancy_post as well as the previously documented SELECTs. The 2026-11-22 notice and vacancy_post snapshots pass offline consistency checks. The full generation contract is still not accepted; no generator or runtime test was implemented in this audit. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Owner ruling — post.department_slug (2026-12-02)

**APPROVED:** Preserve the existing `posts.department_slug` field as direct post metadata in the public post projection. Keep the `departments` and `post_department` datasets/arrays withheld exactly as previously ruled. This is an explicit scope distinction: a nullable scalar field carried by each post row is permitted; publishing department records, labels/details, or the withheld 238-edge relationship dataset is not. Do not derive, enrich, validate against, or materialize department entities from this field. Preserve nulls where the source field is null; preserve non-null values exactly as supplied by the post source, subject to ordinary schema/type validation. Do not claim the value establishes a verified FK/relationship while the department catalogue and relation set remain withheld. Add regression assertions that the public post projection retains the field and that no department/post_department arrays or records are emitted. This approval does not authorize any live DB access or canonical data mutation; the current committed posts.json already contains the field. Owner approval recorded from explicit instruction in the 2026-12-02 conversation.

## Session 188 — approved department metadata boundary regression (2026-12-02)

Implemented a focused addition to `app/jobs/_tests/assert-b2g1-data-foundation.mjs` (commit `e31a10bf320da8f86e99db8246c729ee00d6cce9`, blob `a324dd1acdf79f9d6518941b55b4fefb39fa251b`). The helper `postDepartmentPolicyErrors` now requires every public post row to carry an explicit `department_slug` property whose value is either null or a non-empty string; it also requires both `departments` and `post_department` to remain explicit empty arrays, both withholding flags to remain present, and both public counts to remain zero. Synthetic fixtures cover allowed populated/null scalar values, rejection of a missing field, and rejection of a published post_department edge. The full validator applies these assertions to the committed snapshot.

The public JSON/CSV data were not changed. Existing posts CSV remains a deliberately narrower declared projection and does not gain department_slug; this decision preserves the JSON post metadata contract, not an expansion of the CSV download schema. No department entity or relation is materialized. The code was reviewed from the committed source and brace-balanced; **Node syntax, fixture execution and full validator have NOT RUN on this exact head**. Owner Termux validation is still required before claiming PASS. No database, credentials, capture, deployment, billing, Actions or merge was used.

Disposition: owner policy resolved; regression implementation committed; exact-head runtime validation pending. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## Session 189 — primary JSON export lineage remains open (2026-12-02)

Tracked historical source recovery did not close current primary JSON export lineage:
- Historic `gen_authorities.py` emits a 214-row corpus artifact with a different schema; it is not the current 268-row public DB projection.
- Historic `exams.py` research output provides 35 identities/56 source-row references but not the current DB JSONB/text/array serializer.
- Historic M1 registers document four corpus registers/members; M5 `build_register.py` writes family assignments, not public `registers.json`.

**HIGH / OPEN:** exact current DB-to-public mappings remain unresolved for `authorities.json`, `exams.json`, and `registers.json`, including contact JSON path/contact_source, role and authority_slugs serialization, exam JSONB-to-text formatting, and register member grouping/order. Do not implement a generator using inferred mappings. Continue tracked-tree/commit-history recovery; if no exact exporter exists, create an explicit owner-reviewable deterministic projection contract before implementation. No DB or capture is authorized.


## Session 190 — no primary JSON exporter recovered; snapshot matches are not lineage

Tracked historical trees/path history inspected so far contain no primary JSON exporter for authorities, exams or registers. Cross-artifact consistency: 4/4 register arrays match register_member ordering and 35/35 exam authority sets match exam_authority sets, but neither proves the original export transform. Authority contact JSON extraction/contact_source derivation, exam JSONB rendering and null/empty rules remain UNKNOWN. Keep generator implementation on hold; do not promote inferred transforms. See Session 190 report.


## Session 191 — unresolved field transformations remain a generator blocker

The field-level matrix classifies authority contact JSONB paths and contact_source as UNKNOWN; exam JSONB-to-string rules and null/empty handling as UNKNOWN; authority role array delimiter/order as unproven; and register grouping as SNAPSHOT-CONSISTENT only. No inferred transform may be treated as verified. The exact field matrix is in the Session 191 report and projection contract. Do not implement the generator until these are either evidenced or covered by an explicit owner-approved deterministic contract.

## Session 192 — table inventory closed; projection implementation still blocked

All 19 pinned jobs tables now have a documented public/withheld/internal disposition. This does not close export lineage: authority/exam/register primary JSON transforms remain unresolved, relation exporter capture remains unsafe/unapproved, and internal tables must not be published without a separate owner decision. See Session 192 coverage matrix.

## Session 193 — public-view evidence narrows, but does not close, source mapping blockers

Pinned schema defines authority_public, exam_public, post_public, register_public, notice_public and vacancy_public. This provides source-column/view lineage only within the pinned schema reconstruction. It does not prove live view parity or artifact capture. Remaining unknowns: authority JSONB contact expansion to four public strings, roles array join exactness, authority view row-filter parity, exam JSONB-to-string serialization, and safe capture/provenance. register_public's aggregation lacks a secondary stable tie-breaker. See Session 193 report.

## Session 194 — live capture security gate remains CLOSED

No approved least-privilege read-only capture identity exists. Historical archive warns that production legacy Jobs views were SECURITY DEFINER and broadly granted; validation-only security remediation uses reduced v2 views that omit contact JSONB. Do not use anon/authenticated or service_role as an assumed safe export path. Require owner authorization, live ACL/RLS/view verification, SELECT-only principal, consistent snapshot, approved field transforms, provenance, atomic staging/rollback and independent review. No live status inferred from historical evidence.

## Session 197 — one-time source access blocker closed; remaining acceptance blockers unchanged (2026-12-02)

**Closed for this one-time capture:** restricted read-only access to the actual source Jobs tables. Capture was performed through a temporary NOLOGIN/NOBYPASSRLS role and a fixed allowlist SECURITY DEFINER function owned by that role; the notebook runner's own BYPASSRLS identity was not used for direct base-table reads. A single statement captured 15 approved tables; exact counts and live-to-branch parity are in Session 197. All temporary roles, schema/function, grants and policies were removed and verified absent. The saved notebooks are audit artifacts only.

**Not closed:** this does not establish a reusable ongoing read-only credential or the repository's clean-checkout generator/atomic publication. F03/F07, 12 post source_url DB-vs-canonical enrichment differences (preserve Session 141 canonical URLs), remaining 336 post source_url nulls, 35 exam source_url nulls, 13 WB-DA evidence URLs, withheld 50 departments/238 post_department links, vacancy/post candidates and unreadable attachments, rollback/restore, current exact-head Cloudflare and independent owner acceptance remain open. B2G-1 remains NOT ACCEPTED / NOT SEALED; B2G-2 remains BLOCKED.


## Session 198 — correction to Session 197 WB-DA residual (2026-12-02)

Session 197's report lists 13 WB-DA evidence URLs as still null. This is stale: owner-approved Session 148 applied the exact 13-row patch, Session 149 validated it, Session 167 reconciled it, and the current PR-branch `public/data/jobs/relations.json` independently contains 13/13 populated WB-DA `research_added_evidence[].evidence_url` values. The remaining WB-DA blocker is source qualification only: UDMA supports identity/listing, not statewide denominator/current operation. The one separate null in the 14-row research-added evidence array is `ceowestbengal-wb-gov-in`, outside WB-DA. Preserve Session 197 as historical; this addendum supersedes only that residual claim. No canonical change.


## Session 201 disposition — B2G-1 seal blockers (2026-12-02)

The independent-review sign-off is **waived by owner decision D-B2G-006 for B2G-1 only**; it is no longer a blocker to the frozen-snapshot seal. Do not state that an independent review occurred. B2G-1 is SEALED WITH QUALIFICATIONS; B2G-2 is UNBLOCKED / READY TO START.

The following are retained as explicit qualifications or future-refresh prerequisites, not reasons to reopen the sealed frozen-snapshot scope: six Session 195 warnings; unproven historical atomicity/reproducibility; unknown exhaustive external consumer inventory; null/unverified source and cycle fields; legacy compatibility-only authority edges; withheld department data; zero vacancy_post in the dated snapshot; unreadable attachments; and WB-DA/PSC evidence limits. They must not be silently upgraded to verified.

Before any future snapshot refresh/replacement: complete clean-checkout generator, coherent approved same-transaction relations + NUMBERS capture, deterministic staged atomic publication/rollback, and database-level restore rehearsal. Keep these mandatory. Reopen B2G-1 only on new first-party evidence, reproducible regression, material security/data-integrity issue, scope change or scheduled independent audit. No repetitive broad re-review absent such a trigger.



## Senior Session 202 — B2G-2 execution status (2026-12-02)

B2G-2 is **UNBLOCKED / READY TO EXECUTE** under owner-approved D-B2G-013 and `docs/b2g/B2G-2_DESIGN_SYSTEM_ACCEPTANCE_PLAN.md`. No B2G-2 implementation blocker is currently established because implementation has not started; the first bounded task is 2.1 UI/repository audit. Record actual blockers only when evidenced during that audit or later gates.

Unchanged independent gates: B2F G-11 remains DEFERRED / OPEN / NOT SEALED and prevents overall B2/M5 acceptance under the current project governance. No frozen B2G-1 snapshot refresh/replacement until all four generator, coherent capture, atomic staging/publication/rollback and database restore prerequisites pass. Preserve zero-cost and no-production-change boundaries.

## Senior Session 203 — B2G-2.1 findings and next gate (2026-12-02)

B2G-2.1 found no blocker to continuing. Later gates must account for:
- canonical Jobs is generated static HTML; preserve routes and no-JS contracts;
- existing Jobs tokens/primitives/page CSS should be reused; root Tailwind and legacy skeleton styles are separate;
- standard package build does not explicitly run the Jobs generator; establish a controlled source→output workflow before CSS edits;
- M4 accessibility/responsive evidence is historical; no current candidate browser tests were run; Playwright/axe are not declared in package dependencies;
- no local worktree/browser environment was available.

Next: B2G-2.2 token contract and semantic usage map. Preserve frozen B2G-1 artifacts and four future-refresh hard prerequisites.

## Senior Session 204 — B2G-2.2 disposition (2026-12-02)

No new blocker to proceeding. Retained qualifications:
- Node validator `npm run check:b2g2-tokens` is committed but not executed via Node in a local checkout; equivalent source-level checks passed at candidate SHA `ad06935e98f6f7e13815924a5da1db75d28b9448`.
- Generated Jobs CSS bundle is intentionally unchanged; source-to-public output integration and route/data diff review belong to B2G-2.7.
- Historical greyscale proof and exact neutral-blend derivation recipes were not found; values retained, no unsupported formulas claimed. Greyscale status distinction remains B2G-2.6 follow-up.
- Browser/screen-reader/physical Android validation remains for 2.6/2.8.

Next: B2G-2.3 component API/variant inventory. No cost, production, data, security or dependency blocker encountered.

## Senior Session 205 — B2G-2.3 disposition (2026-12-02)

No blocker to continuing. Qualifications:
- `npm run test:b2g2-components` is committed but not executed in a local Node checkout.
- Generated `public/jobs/assets/jobs.css` remains unchanged until B2G-2.7 integration; new unknown-status style is source-only at present.
- Greyscale status-shape rendering remains a B2G-2.6 visual/accessibility follow-up.
- Trusted raw HTML slots (`folder.body`, `bottomSheet.body`, generator-owned `authorityRow.officialLinkHtml`) must remain generator-controlled and must never receive untrusted HTML.

Next: B2G-2.4 shared layout/navigation. No new cost, production, data or dependency blocker.

## Senior Session 206 — B2G-2.4 disposition (2026-12-02)

No blocker to proceeding. Qualifications:
- `npm run test:b2g2-layout` is committed but not executed via Node in a local checkout.
- Generated public Jobs pages/CSS have not yet been regenerated; source shell changes will be integrated in B2G-2.7.
- Actual no-horizontal-overflow behavior at 320/360/390px and screen-reader landmark behavior remain B2G-2.6/2.8 checks.
- Mobile nav is intentionally visible and wrapping, not hidden behind a hamburger; preserves no-JS operation.

Next: B2G-2.5 Jobs-domain component/data-contract reconciliation. No new cost, data, security or production blocker.

## Session 207 — B2G-2.7 generated-output integration gate (2026-12-02)

**Required before B2G-2.7 acceptance:**
- Current `public/jobs/sites/index.html` is stale: it reports 28 conducting examinations and 240 publishing jobs, while frozen `relations.json` currently has 0 `exam_cycle_authority` edges; current generator source uses verified cycle-scoped edges only.
- Current `public/jobs/notices/index.html` is built on 2026-11-23 and labels the 2026-11-26 deadline “Closing soon”; current Asia/Kolkata build date 2026-12-02 must derive it as Closed.
- Generated public HTML still nests footer inside main and lacks B2G-2.2 token, B2G-2.3 unknown-status and B2G-2.4 layout/nav changes.
- Do not hand-edit `public/jobs/**`, promote 59 legacy `exam_authority` edges to verified, or change canonical data to make old output appear consistent.
- Use a clean candidate; run the generator once after confirming its destructive output behavior; review every generated route/count/status/source/canonical/search/RSS/asset diff; verify B2G-1 JSON/CSV/NUMBERS/relations unchanged; run no-JS/link/route/accessibility checks.

This is a planned integration gate, not a blocker to B2G-2.6. Keep current generated output explicitly labelled stale until 2.7 reconciliation.


### B2G-4.2 validation blocker update — Session 223 (2026-12-04)
Live data pairing/source-link coverage is confirmed for all seven vacancy records, but exact full repository candidate runtime validation remains outstanding: helper/build syntax, focused and existing Jobs regressions, Jobs generator followed immediately by Life Engine generator, generated route/metadata/sitemap/link checks, frozen data/NUMBERS comparison, exact SHA/clean-worktree/full-diff review. Browser/Android/accessibility/Cloudflare preview remain unrun. GitHub Actions runs/status queried for recorded candidate SHAs returned none. Do not seal B2G-4.2 or claim technical PASS until these are evidenced. Session 222 report contains current scope.


### B2G-4.2 Session 224 — bounded helper runtime result
The isolated exact helper/test runtime gate is now PASS (Node v22.16.0; both syntax checks; 10 fixture assertions), and generator source inspection found no issue in escaping/source-link/status-disclosure integration. This closes only the isolated helper fixture gate. The decisive full exact-candidate checkout and existing Jobs regression suites, Jobs generator followed immediately by Life Engine generator, generated route/sitemap/internal-link/frozen-data parity checks and rendered vacancy-page inspection remain outstanding. Browser/Android/accessibility/Cloudflare checks remain explicit NOT RUN qualifications. Do not seal B2G-4.2 before those gates are evidenced. See Session 224 report.

### B2G-4.2 Session 225 — acceptance-path confirmation
The standard package build is not the B2G-4.2 generator acceptance gate: it does not call the standalone Jobs static generator or Life Engine generator. Required full candidate execution is explicit Jobs generator then immediately Life Engine generator, with generated route/output and frozen canonical data/NUMBERS parity review. Live PR #15 head is `c49623ac62904566b8f89c4ab64c516147b5cd5a`, open/draft/unmerged; no workflow run found and none dispatched. Full runtime still outstanding. Do not seal before exact candidate output and route/data checks. See Session 225 report.

## B2G-4.2 Session 226 — grouped acceptance review
Candidate `c49623ac62904566b8f89c4ab64c516147b5cd5a` package script does not invoke Jobs or Life Engine generators. Jobs generator recursively removes/rebuilds `public/jobs`; require a clean disposable checkout and immediate Life Engine generator afterward. GitHub Actions runs and combined status returned none for the candidate; no workflow dispatched. Exact runtime checkout remains unavailable. This is a verified tooling/environment limitation, not a technical pass. B2G-4.2 stays IN PROGRESS / NOT ACCEPTED / NOT SEALED. Next: exact-SHA clean checkout; syntax/focused/existing Jobs tests; Jobs→Life generation; route/page/sitemap/link checks; frozen data/NUMBERS hash parity; generated page review and clean diff. See Session 226 report.


## B2G-4.2 Session 227 — generator/test discovery
Life Engine generator path confirmed as `app/jobs/life/_gen/build-life.mjs` (blob `16ace1edb2aa0c69b8271c7f40e9853d4e08480c`). Must run after `app/jobs/_gen/build.mjs` because Jobs generator recursively clears `public/jobs`; Life generator restores `public/jobs/life/**` and assets. Exact B2G42 fixture, M4 vacancy detail, route reconciliation, internal-link and Life Engine unit tests identified/pinned in Session 227. No runtime tests or generators executed; GitHub connector does not provide filesystem runtime, prior container git DNS failed. Need clean exact-head checkout, frozen data hashes, tests, Jobs→Life generators, route/sitemap/page/link parity, output review, data unchanged and clean diff. Status remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## B2G-4.2 Session 228 — exact-head runtime blocker

Exact PR #15 head 25af0145f838c28f423bd7672011087214d0d027: current Actions runs 0 and combined statuses 0; no dispatch. Standard npm build does not execute standalone Jobs/Life generators or B2G-2.2–2.6 suites. Jobs generator recursively clears public/jobs; must run in a clean disposable exact-head checkout and immediately follow with Life generator. Test paths/blobs pinned in Session 228. Runtime checkout attempt failed because container cannot resolve github.com; GitHub connector supports source inspection, not Node/Python execution of a complete checkout. No full candidate tests/generators run. Required: exact SHA clean runtime, data/NUMBERS hashes, syntax+focused+existing suites, Jobs→Life generation, route/page/sitemap/link parity, rendered output and clean diff. B2G-4.2 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. See Session 228.

## B2G-4.2 Session 229 — current-head reconciliation

Current PR #15 head is 892ceee7b27cae7d88ec528ad2062227ab352113, not the prior Session 228 checkpoint 25af014...; PR remains OPEN/DRAFT/UNMERGED. Standard npm build omits Jobs/Life generators and B2G-2.2–2.6 suites. Jobs generator recursively clears public/jobs; use clean disposable exact-head runtime and immediately run Life generator. Container cannot resolve github.com; no full candidate runtime/generator run. Next gate remains hash frozen data/NUMBERS, syntax+focused+existing tests, Jobs→Life generation, route/page/sitemap/link checks, rendered output review, data parity and clean diff. B2G-4.2 IN PROGRESS / NOT ACCEPTED / NOT SEALED. See Session 229.

## B2G-4.2 Session 232 — test-harness repairs, runtime gate still open (2026-12-05)
At candidate `ca038a735c568f1c9b8def82eacb0336b9e9ca34`, found and repaired (1) a literal escaped newline in `scripts/assert-b2g2-design-tokens.mjs` causing JS syntax failure, removing duplicate assertions, and (2) hardcoded `/tmp/m2b-comp` in M2B break-it runner, replaced with `mkdtempSync(join(tmpdir(), ...))` plus cleanup. Changes are at exact head `2f21224f3e1131088af5ec56a6e38a389cca61c4`; report Session 232.
**Source retrieval/updated blobs verified; no Node runtime tests or generators executed.** Full acceptance still requires disposable exact-head Termux checkout; frozen JSON/CSV/NUMBERS hashes; changed-script syntax and focused/previous regression suites; Jobs generator immediately followed by Life Engine; route/sitemap/internal-link/detail/output inspection; frozen data parity; full diff/clean status. Browser/device/accessibility/HTTP/Cloudflare remain unverified. Snapshot atomicity remains NOT PROVEN. B2G-4.2 IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED. PR #15 OPEN/DRAFT/UNMERGED; no main/production/data/DB/secrets/Actions/deploy/merge mutation. See Session 232 report.


## Session 245 — B2G-5 blockers
- **B2G5-B01 Scope hierarchy — OPEN/BLOCKS SCHEDULED RUNTIME:** B2G-0 Worker/Cron proposal conflicts with M5 v2 M6/M7 scheduling boundary; reconcile before runtime.
- **B2G5-B02 Batch atomicity — OPEN/BLOCKS LIVE PERSISTENCE:** sequential REST requests; no whole-batch transaction/visibility/recovery proof.
- **B2G5-B03 Secure transport — OPEN/BLOCKS NETWORK RUNTIME:** policy helper lacks actual DNS pinning/peer checks and complete streamed/decompressed transport safeguards.
- **B2G5-B04 Zero-cost capacity — NOT ESTABLISHED:** official quotas and a workload formula are documented in B2G-5.7 matrix, but owner account usage/headroom and source-level workload inputs remain unverified.
- **B2G5-B05 Generated-output push drift — RESOLVED FOR CURRENT ACCEPTANCE:** prior non-fast-forward was superseded by exact-candidate successful runs 47570981167, 47571158454 and 47571371947; generated output commits 271106c..., 9f07f66... and 7a84a2a... were fast-forward pushed. No force-push. Cross-run generated-output determinism remains unproven; retain as a qualification, not an active push blocker.
Plan: `docs/b2g/B2G-5_SUBMILESTONE_DELIVERY_PLAN.md`. No live resource/DB/schema/write/secret/network/deploy/paid service authorized.


## Session 246 — scope boundary and new offline contract test status

B2G-5.1 scope conflict remains unresolved at owner-decision level: M5 v2 says scheduling/Worker/Cron belong to M6/M7; B2G-0 presents Tier 1 runtime as a proposal. Scope memo recommends offline contract/prototype work under G5 and no scheduled runtime until explicit scope direction. No runtime authorization inferred. New identity contract suite was added to workflow; Actions run 47570362874 was QUEUED at last check, so test result is pending. Existing B2G5-B02 atomicity, B03 real transport security, B04 owner account/workload headroom and B05 generated-output drift blockers remain open.


### Session 246 offline test fixture correction

Actions run `47570362874` failed one identity test because it expected a zero-item `FETCH_ERROR` poll to raise. Contract correctly permits zero items for an incomplete/error state; the poll remains non-complete and cannot imply no notices. Test corrected at `8ed6721d0722e1eeaab74f311872a6b7322c3f56`. Re-run exact candidate; test PASS pending. No application/runtime defect confirmed from this failure.


## Senior Session 247 — B2G-5 offline contract integration (2026-12-06)

PR #15 remains OPEN/DRAFT/UNMERGED. Tested code/workflow candidate `55f535642b3e2f1a36b3d07e8b1d96417a91d220`; final verified branch head after Actions-generated output commit: `7a84a2a12c317e074977495ec3c86be061c2669f`.

B2G-5.2 identity/provenance/completeness and B2G-5.4 snapshot diff are hardened offline contracts. Added B2G-5.5 deterministic batch manifest/idempotency/prepared-commit/recovery in-memory simulation and B2G-5.6 explicit human-review/correction/supersession/withdrawal lifecycle model. Five Python suites ran **37/37 PASS** in Actions run `47571371947`; the complete B2G-4.6 acceptance workflow also passed all steps. Generated-output push succeeded as commit `7a84a2a...`; artifact `15953593006`. The previous non-fast-forward output-push blocker is resolved for this candidate; cross-run reproducibility is still not independently proven.

Limitations: 5.5 is an in-memory simulation, not DB atomicity proof; 5.6 has no auth/durable audit/publication integration. 5.1 owner scope direction remains unresolved; 5.3 real transport security is not implemented; 5.7 account-specific zero-cost headroom NOT ESTABLISHED; 5.8 not started. No network fetch, Worker/Cron, live DB/schema/write, secret, deployment, paid resource or billing action. B2G-4 remains accepted sealed with qualifications; B2F G-11 deferred/open/not sealed; M5 not accepted; G6/M6 not started. See Session 247 report.


### Session 247 — B2G-5.7 published limits reviewed

Official Cloudflare, Supabase and GitHub free-tier documentation has been summarized in `docs/b2g/B2G-5.7_ZERO_COST_CAPACITY_AND_WORKLOAD_MATRIX_2026-12-06.md`. Published ceilings are documented, including Workers 100,000 requests/day, 10 ms CPU, 50 subrequests/request and five Cron triggers/account; Supabase Free two active projects, 500 MB DB/project, 1 GB storage, 500,000 Edge Function invocations and inactivity pausing; and GitHub Actions public/private allowance distinctions.

**B2G-5.7 remains BLOCKED / NOT ESTABLISHED.** These are published limits, not the user's account usage/headroom. Source polling frequency, pagination, retries, capture bytes, retention, actual project usage, shared quotas and applicable Supabase egress meter remain unverified. No account access, usage query, billing/setting change, provisioning, network poll or runtime action.


## Session 252 — batch ledger API boundary hardening / validation pending

Offline B2G-5.5 model now validates public commit/state/recovery lookup IDs and strict boolean fault injection; adversarial fixtures added. Exact test head `88deeb2111ca65832f079fe5b2693c0550307f91`. Actions push-run lookup returned no workflow at last check; tests NOT RUN / NOT VERIFIED. Exact-SHA Actions acceptance is the immediate verification gate. This does not resolve B2G5-B02 whole-batch DB atomicity, B2G5-B01 scope, B2G5-B03 real transport, B2G5-B04 account/workload headroom or B2G-5 seal gates.

## Senior Session 262 — B2G-6 planned gates / unchanged blockers (2026-12-06)

B2G-6 plan: `docs/b2g/B2G-6_SUBMILESTONE_DELIVERY_PLAN.md`, gates 6.1–6.8 and B2G-7 readiness 7.0. No blocker was resolved by planning. Carry forward B2G5-B01 scope hierarchy/Worker-Cron runtime boundary; B2G5-B02 live DB batch atomicity/durable recovery; B2G5-B03 production-safe transport; B2G5-B04 account-specific zero-cost capacity/headroom; B2G5-B05 generated-output cross-run determinism qualification as recorded. All remain open/qualified per latest control evidence. B2G-6 remains read-only design only; Actions/network/runtime/DB/secrets/deployment/billing forbidden absent separate approval. M5 not accepted; B2F G-11 deferred; M6 closed.


## Session 265 — B2G-6.3 disposition and carry-forward (2026-12-06)

B2G-6.3 documentary policy is complete with qualifications. No host admission decision was made and no allowlist/enforcement exists. The following remain open and must not be inferred resolved by policy text:
- B2G5-B03 / secure transport: no connection-time DNS resolution/peer pinning, SSRF-safe HTTP transport, streaming/decompression limits or redirect enforcement.
- B2G5-B04 / zero-cost capacity: owner account/workload headroom unknown.
- B2G5-B02 / persistence: no live whole-batch atomicity or durable recovery.
- B2G5-B06 / review/publication: no authenticated actors, durable audit/evidence or publication integration.
- No Tier 2 runtime, scheduled execution, Actions, network capture or production allowlist authorized.

Next: B2G-6.4 documentary independent corroboration/evidence model. B2F G-11 remains deferred/open/not sealed; M5 not accepted; separate M6 closed.


## Session 265 — B2G-6.3 disposition and carry-forward (2026-12-06)

B2G-6.3 documentary policy is complete with qualifications. No host admission decision was made and no allowlist/enforcement exists. The following remain open and must not be inferred resolved by policy text:
- B2G5-B03 / secure transport: no connection-time DNS resolution/peer pinning, SSRF-safe HTTP transport, streaming/decompression limits or redirect enforcement.
- B2G5-B04 / zero-cost capacity: owner account/workload headroom unknown.
- B2G5-B02 / persistence: no live whole-batch atomicity or durable recovery.
- B2G5-B06 / review/publication: no authenticated actors, durable audit/evidence or publication integration.
- No Tier 2 runtime, scheduled execution, Actions, network capture or production allowlist authorized.

Next: B2G-6.4 documentary independent corroboration/evidence model. B2F G-11 remains deferred/open/not sealed; M5 not accepted; separate M6 closed.



## B2G-7 readiness — Session 271 (2026-12-06)

**B2G7-01 — Recruitment-cycle and syllabus denominator — OPEN / BLOCKS 7.0 EXIT.** B4/R4 is PARTIAL. The 35 rows in `public/data/jobs/exams.json` are family-level records, not a verified list of distinct exam/recruitment cycles. Stage/paper/subject/topic populations cannot be counted from family summary strings. Required: reconcile official issuer cycles, employers, conducting authorities, posts, notices, stage and paper structure; preserve unknown/unpublished states.

**B2G7-02 — 21-row starter lead scope/currentness — PARTIALLY DISPOSITIONED.** Exact 21-row CSV recovered at `docs/project-control/evidence/research-recovery-20261124/03_official_additions_and_syllabus/public_syllabus_sources_2026-11-24.csv`. Session 271 triaged all 21 as academic curricula/programme pages/course indexes/revision delta, not 21 recruitment-exam syllabi. No linked pages/PDFs fetched; currentness, supersession and cycle mapping remain NOT VERIFIED. Derived register: `docs/b2g/B2G-7.0_SOURCE_LEAD_SCOPE_DISPOSITION_2026-12-06.csv`.

**B2G7-03 — Detailed plan and acquisition approval — OPEN.** Author the B2G-7 detailed plan after the cycle denominator and lead crosswalk are reconciled. External source acquisition requires separate explicit owner approval; the general approval to proceed with proposals does not authorize retrieval.

No content collection or runtime action is authorized. See Session 271 and B2G-7.0 readiness report.


## Session 281 — B2G-7.0 primary-source qualification

- **B2G7-01 / cycle and syllabus denominator remains OPEN / BLOCKING.** B4C-040/047/048 gained secondary-hosted issuer-authored discovery copies only. None is issuer-primary verified; all remain REVIEW_REQUIRED. B4C-048's three post streams belong to one advertisement, not three cycles. B4C-047's copy says syllabus will follow; B4C-040's copy says scheme/date will follow.
- Official WBMSC original PDFs/direct-download remain inaccessible through this retrieval channel. No raw bytes, SHA-256 or metadata custody established.
- 35-family official-index completeness remains NOT PERFORMED; independent cycle/stage/paper/subject/topic denominator remains NOT FROZEN.
- Next: continue exact Session 276-approved primary-source candidates; do not promote secondary copies or seal 7.0 based on them.

## Session 281 — B2G-7.0 primary-source qualification

- **B2G7-01 / cycle and syllabus denominator remains OPEN / BLOCKING.** B4C-040/047/048 gained secondary-hosted issuer-authored discovery copies only. None is issuer-primary verified; all remain REVIEW_REQUIRED. B4C-048's three post streams belong to one advertisement, not three cycles. B4C-047's copy says syllabus will follow; B4C-040's copy says scheme/date will follow.
- Official WBMSC original PDFs/direct-download remain inaccessible through this retrieval channel. No raw bytes, SHA-256 or metadata custody established.
- 35-family official-index completeness remains NOT PERFORMED; independent cycle/stage/paper/subject/topic denominator remains NOT FROZEN.
- Next: continue exact Session 276-approved primary-source candidates; do not promote secondary copies or seal 7.0 based on them.


## Session 282 — B2G-7.0 WBHRB GNM bounded evidence update

- B4C-062 now has issuer-primary downstream evidence for one Staff Nurses Grade-II GNM Advertisement 7/2025 cycle and a CBT held 31.12.2025–01.01.2026 (official Memo 278, 16.02.2026). The original advertisement, complete selection scheme, question distribution and syllabus are still not verified.
- This narrows the cycle-identity uncertainty but does not close B2G7-01. Keep B4/R4 PARTIAL; B5/R5 OPEN; 35-family index review NOT PERFORMED; stage/paper/subject/topic denominator NOT FROZEN.
- Next: retrieve original WBHRB Advertisement 7/2025 and full scheme/syllabus; continue remaining approved candidate sources. Do not promote B4C-062 to fully VERIFIED or seal B2G-7.0 on this downstream notice alone.


## Session 296 — accepted 7.1 residuals and 7.2 acquisition boundary (2026-12-07)

B2G-7.1 is owner-accepted sealed with qualifications. Carried residuals: seven candidates without overlay rows; 9 partial / 5 blocked family outcomes; incomplete raw-byte custody for non-retained observations; cycle/family/stage/paper/subject/topic denominator remains unfrozen; no independent review was performed (owner-approved exception for 7.1 only). These are not 7.1 reopen blockers under the accepted qualified closure, but remain downstream evidence/coverage risks.

B2G-7.2 is contract/inventory design only. External source acquisition/download and bulk syllabus extraction remain gated by exact bounded scope/method approval; Session 276's prior finite scope is not automatically extended. Canonical schema/data, DB, runtime, Actions, secrets, deployment, billing and paid resources remain out of scope.


## Session 297 — B2G-7.2 acquisition gate

7.2-A read-only inventory and 7.2-B extraction contract/rubric/20 synthetic fixtures are documented; 7.2-C finite 17-group official-source proposal published. External acquisition/download is blocked pending exact owner approval under the existing contract; Session 276's one-time scope is not expanded. After approval, exact manual/read-only targets only; stop on inaccessible, login/anti-bot or host-ownership ambiguity. No broad crawl, paid service, bulk automation, canonical schema/data, DB/app/runtime/Actions/deployment/billing. 7.2 remains IN PROGRESS / NOT SEALED. The 69 candidates are not cycle denominator; 21 B5 curricula leads are not recruitment-exam syllabi absent verified link; no page-level extraction exists.


## Session 298 — B2G-7.2-D source custody and extraction residuals

The owner-approved 17-group source/index check pass is complete as a bounded inspection, not as full source acquisition or syllabus extraction. No new original bytes were retained, so no new byte-size, MIME, page-count or SHA-256 evidence exists. Page-level syllabus extraction remains not done.

Residuals:
- WBPSC Audit & Accounts 10/2024 and MVI Technical 18/2024 / Non-Technical 17/2024: detailed scheme/syllabus not located in bounded official index pass.
- WBSSC NTS and Special Educator 2025: portal and downstream references corroborate route/notice identity; originating complete notices and scheme/syllabus custody remain open.
- City Civil Court 01-2024 main ad was not re-acquired in this pass; earlier repository inspection remains qualified; exam notice 12397 was text-inspected only.
- Bankura 01-2024 and Purba Medinipur 01/DRC/2025 official index listings confirmed; original PDF bytes not retained.
- HRB GNM 7/2025: exact cycle/ad identity supported by prior official downstream memo; complete official syllabus/ad bytes not acquired; third-party copy remains discovery-only.
- HRB Pharmacist 10/2023 and B4C-064 exact MO/Homoeopathic MO/Physiotherapist candidate identities not located.
- WBMSC ACQ-11..13 issuer access blocked; no first-party source custody.
- P&RD Secretary GP 2024–25 target not found on official notification index page 1 of 345; Azure Blob issuer control unverified and not accessed.
- WBPSC KPS exact cycle/notice not located.
- Seven 7.1 no-overlay candidates B4C-037/039/041/042/043/064/065 remain unadjudicated.
- No new official source artifact qualified for page-level extraction; 7.2-E QA/residual report next. Any extra source search, alternate host, retry or issuer-host confirmation requires new exact scope authorization.


## Session 299 — B2G-7.2-E QA residuals

The 17-group register passes structural and cross-artifact QA with qualifications: 17 unique ACQ IDs, 15 columns, all raw-byte retention false, hashes blank, extraction not done, and seven residual candidates preserved. This validates the record's internal consistency, not source authenticity, freshness, cycle completeness or syllabus coverage.

Still open:
- No new original issuer bytes retained; no page-level syllabus/scheme extraction.
- WBPSC 2024 detailed schemes and exact KPS source not located in bounded pass.
- WBSSC originating notices and full scheme/syllabus custody remain open.
- HRB GNM full source/syllabus, Pharmacist 10/2023 and exact unresolved MO/Homoeopathic MO/Physiotherapist mappings remain open.
- WBMSC exact primary artifacts blocked; P&RD Secretary GP bulletin and Azure Blob control unresolved.
- Seven no-overlay candidates remain unadjudicated; 9 partial / 5 blocked family outcomes remain.
- Independent 7.2 review and cycle/stage/paper/subject/topic denominator remain outstanding.
- Any further external source retrieval/retry/alternate host or wider index pass requires new exact owner scope.



## Session 300 — one official syllabus extraction; residuals unchanged

ACQ-09 HRB Staff Nurses Grade-II GNM 7/2025 now has a directly linked official issuer-hosted CBT syllabus PDF and 12 source-verbatim headings extracted from page 1. Original PDF bytes were not retained, so byte custody/hash remains open. This does not establish detailed subtopic coverage, full selection scheme, or a complete cycle/topic denominator.

Remaining open: 16 of 17 acquisition groups still lack page-level syllabus extraction or are notice-only; WBPSC 2024 schemes/KPS, WBSSC originating docs/schemes, HRB Pharmacist 10/2023 and exact unresolved HRB candidate mappings, WBMSC primary artifacts, P&RD bulletin/host control, and seven no-overlay candidate adjudications remain unresolved. Independent review and cycle/stage/paper/subject/topic denominator remain outstanding. Further acquisition requires new exact owner scope.


## Session 301 — next source follow-up approval gate

A new exact 12-group follow-up proposal has been published from existing residuals: docs/b2g/B2G-7.2_NEXT_BOUNDED_OFFICIAL_SOURCE_FOLLOWUP_PROPOSAL_OWNER_APPROVAL_2026-12-07.md. **PENDING OWNER APPROVAL — NO NEW EXTERNAL SOURCE CHECK OR RETRIEVAL AUTHORIZED.** If approved, execute one manual/read-only/$0 pass on NP-01..12 only and stop on blocked/access/host ambiguity; if declined, continue repository-only residual disposition. The current 7.2-D/7.2-E deliverables are complete with qualifications, but 7.2 overall remains IN PROGRESS / NOT SEALED due 16 unextracted/notices-only groups, original-byte custody gap, cycle/topic denominator not frozen and independent review outstanding.
## B2G-7.3 Sessions 313–315 consolidated blocker status (2026-12-07)

- **IDENTITY-01:** OWNER-APPROVED WORKING DIRECTION — route-specific Cycle; optional RecruitmentEvent only for exact evidence-backed common originating event. Detailed schema remains draft.
- **SOURCE-02:** DESIGN DRAFT PUBLISHED — SourceArtifact/Version/Locator/EvidenceSpan and role/scope links; no implementation.
- **OFFICIALITEM-03:** DESIGN DRAFT PUBLISHED — evidence kind, verification, extraction and disposition separated; 231 unresolved OfficialItems remain.
- **COMPAT-06:** PARTIALLY ADVANCED — bounded 3,442-blob tree/path inventory and principal consumer matrix; exhaustive source-content search and generated-output parity remain open.
- **FIXTURE-07 / HARNESS-09:** OPEN — 30 synthetic vectors published; not executed. Existing candidate test script has hard-coded `/home/user/` paths; a safe temporary-root harness is required.
- **GENERATOR-RISK-10:** CONTROL DOCUMENTED — Jobs build deletes/rebuilds generated pages; syllabus-map generator fetches Supabase and writes files; editor has live DB write/publish; none run.
- **REVIEW-08:** OPEN / REQUIRED — independent review not obtained; 7.2-only exception does not carry forward.
- **ARCHIVE-05:** CORRECTED BRANCH QUALIFICATION — Session 312 report is valid on current PR #15 base; stale PR #16 fork snapshot contains CSV content. Preserve valid PR #15 report; do not overwrite.


## B2G-7.3 — Session 326 remaining blockers

- **ORACLE-SEMANTIC-COMPLETENESS:** 97 machine-readable assertion requirements now cover A01–A30, but these are not executable predicates or computed expected output snapshots. Human reviewer must assess sufficiency/correctness; implementable executable oracle/test logic still to be built with reviewed adapter.
- **HUMAN-INDEPENDENT-REVIEW:** Must review exact corrected HEAD and artifacts in Session 326 report. GPT-6 review is not human sign-off. Reviewer natural person other than implementing senior; report exact SHA, independence, reviewed files, PASS/CONDITIONAL/FAIL/NOT VERIFIED and conditions.
- **CA-05-COMPATIBILITY:** Session 315/317 consumer and output inventory is bounded, not exhaustive; full repository symbol/path search and runtime legacy parity remain open.
- **CA-06-NETWORK-ISOLATION:** OS-level network-disabled sandbox NOT VERIFIED. Fetch sentinel/static checks are not hard isolation; no semantic harness execution until this is resolved or scope redesigned with explicit limitation.
- **OWNER-IMPLEMENTATION-DECISION:** Separate explicit owner approval required after human review for exact adapter/harness scope. No schema, canonical data, DB, runtime, consumer switch or production mutation authorized.

Session 326 report provides human-review scope and owner review response template. B2G-7.3 remains IN PROGRESS / NOT SEALED.


## Session 341 — B2G-7.3 closure disposition (2026-12-08)

The prior HUMAN-INDEPENDENT-REVIEW blocker is closed **by owner-approved exception only**, not by completion of an independent review. Owner reviewed and accepted the B2G-7.3 package and explicitly approved proceeding without a second reviewer. Record status: WAIVED BY OWNER — NOT PERFORMED. PR #18 still has zero reviews and zero threads. No independent-review claim is made.

The technical evidence and remaining qualifications are retained in Session 341 and D-B2G-026. Bounded compatibility coverage, limited legacy projection parity, synthetic-only scope and H6 pre-isolation checkout/image acquisition remain qualifications. No production adoption/schema/data/DB/consumer/deployment/merge or M5 acceptance follows from this closure.

B2G-8 is no longer blocked by B2G-7.3, but its own plan, dependencies and entry gates must be recovered before work is selected. B2-F G-11 remains DEFERRED; M5 NOT ACCEPTED.


## B2G-8.0 — Session 342 inventory blockers / open questions

- Route/data sensitivity map incomplete: 37 app route/page entry files identified, but public-static, user-local/personalized, authentication/admin, network-dependent and unknown classes are not yet reconciled.
- Service worker currently applies runtime network-first caching to all same-origin GETs except /api, /admin and /auth; explicit route allowlist and private/user-specific data boundaries are not established.
- /login, /dashboard and /desk are not excluded by the worker path regex. This is a review requirement, not proof that sensitive server data is cached.
- Freshness, max age, cache entry cap, eviction/quota recovery, status/content-type/cache-control validation and partial/corrupt cache recovery are not visible in inspected worker.
- Update lifecycle uses skipWaiting and deletes old caches on activation; safe update/rollback and multi-tab behaviour unverified.
- Install icons exist but actual PNG dimensions/maskable safe zone and browser/device installability are not verified.
- Offline banner wording may overstate coverage; registration failure is silent and no explicit update UX is visible.
- No runtime/browser/device/build tests were run. Keep B2G-8.0 open; do not implement before route classification and 8.1/8.2 contracts.


## B2G-8.3 Session 351 — dataset/asset and producer-chain blockers (2026-12-08)

- All 13 public Jobs data files inspected; no dataset admitted. Notices JSON/CSV and vacancies CSV are network-only under 8.1 live/current notice/deadline/status policy. Search index mixes multiple classes and requires versioned generation binding. Other data files need source provenance, schema/identity/freshness, response validation and trusted manifest.
- Nine static asset candidates (640,803 Git bytes) remain NOT_ADMITTED; current URLs are unversioned and exact build-manifest identity, hashes/lengths, HTTP transfer and device measurements are open.
- Additional generated payloads `/jobs/search.json`, `/jobs/search-terms.json`, `/jobs/life/data/catalogue.json` require separate manifest/class/freshness validation. Life catalogue schema/build timestamp observed but corpus/rules/build provenance not independently proven.
- Life Engine candidate profile, attempts and milestones in localStorage key `apexia.life.profile.v1` are NEVER CACHE.
- Jobs generator source identified; no release-wide deterministic manifest/snapshot binding all data, relations, rule/corpus inputs, generated pages/search/Life catalogue and static assets is proven.
- Same-origin manifest/digest/key does not anchor against compromised-origin/deployment substitution. No signing key created; trust-root/key custody remains OPEN.
- Actual transfer/decoded/device budget, schema/identity/timestamp/hash/header validation, staged commit/pointer, rollback, quota recovery, browser/Android Cache Storage/offline/update, accessibility/performance and independent review remain OPEN/NOT RUN.
- Interim worker remains network-only. No path/resource admitted. B2G-8.3 IN PROGRESS / NOT SEALED.


## B2G-8.3 — Session 352 blocker disposition (2026-12-08)

**Resolved by containment, not feature completion:** keeping the worker network-only and Cache Storage reads/writes disabled removes the active cache pipeline's immediate trust, quota, partial-write and stale-response exposure. This avoids introducing an untrusted cache path while no independent trust anchor, resource allowlist or measured budgets exist.

**Still OPEN / NOT CLEARED for offline-cache delivery:** separately anchored trust/authenticity and key custody; deterministic release manifest/snapshot binding; semantic per-resource allowlist and schema/identity/freshness/response validation; measured HTTP transfer/decoded/device storage budgets; staged commit, active pointer, failure injection, quota recovery and previous-known-good rollback; browser/Android offline/update/multi-tab validation; full build/regression/CI, accessibility/performance; independent review.

No cache resource is admitted. No budget or authenticity claim is made. Full B2G-8.3 remains NOT SEALED. Recommended split disposition (safety interlock complete with qualifications; offline-cache product incomplete) requires explicit owner acceptance before any qualified seal is recorded. See Session 352 report. PR #20 OPEN/DRAFT/UNMERGED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.


## B2G-8.3 — Session 353 owner-approved disposition (2026-12-08)

Owner accepted the qualified split closure. The safety interlock/containment baseline is CLOSED WITH QUALIFICATIONS while the worker remains network-only and Cache Storage reads/writes stay disabled. This is not offline-cache feature delivery: overall B2G-8.3 remains NOT SEALED / NOT ACCEPTED as an offline-cache milestone. All trust, manifest, allowlist, validation, budget, staged commit/quota/rollback, browser/Android, full build/CI, accessibility/performance and independent-review gates listed in Session 352 remain OPEN or NOT RUN. No cache resources admitted. Do not enable cache or claim offline readiness without separate approved implementation and evidence. See Session 353 owner acceptance report.


## B2G-8.5 — Session 356 validation blockers

- Manual Android install/launch/update, browser installability, airplane mode, reconnect, storage pressure, clear-data/reinstall, keyboard, TalkBack/screen reader, contrast, 200% zoom/reflow, reduced-motion and push/deep-link tests are NOT RUN; require supported devices/browser and evidence capture.
- Source gap: PwaSetup offline notice lacks explicit role=status / aria-live=polite / aria-atomic=true. Fixed-position install/offline pills and nowrap install label require rendered zoom, focus, viewport and contrast validation.
- B2G-8.4 is design-only/not implemented; 8.5 cannot validate the planned request-specific retry/recovery UX yet.
- Do not claim installability/accessibility PASS from source/manifest presence. See Session 356 checklist/report. B2G-8.5 NOT SEALED.


## B2G-8.4 — Session 358 residual UX and validation blockers (2026-12-08)

- **B2G84-TESTS-NOT-EXECUTED:** Nine static source-contract tests exist but no exact-head Node execution, typecheck, lint or build result. Cloudflare is only reported IN PROGRESS; Actions/status query empty. Run narrow test in isolated runtime and capture output.
- **B2G84-SILENT-LIVE-ERRORS:** DbLearnLibrary, DbPyqList, LiveStrips notice/exam strips, DbCurrentAffairs and some shared livepool fetchers still swallow request failures and render as empty/absent. Audit all callers and helper contracts before adding retry UX; preserve successful empty semantics and seed fallback.
- **B2G84-TEST-ASSERTION-QUALITY:** Syllabus source test matches incidental state setter tokens rather than proving retry does not reset selection/filter state. Tighten assertions; static checks remain weaker than component/runtime tests.
- **B2G84-DATE-AND-ACCESSIBILITY:** Daily quiz date-key/midnight behavior, retry busy state, focus handling, duplicate request protection, live-region semantics and rendered browser/screen-reader/reflow behavior not validated.
- **B2G84-AGGREGATE-CONSUMER:** fetchExamHubData has a separate catch/null contract and is not covered by the direct live exam route error UI; review its consumers before changing shared API semantics.

B2G-8.4 remains IN PROGRESS / NOT VALIDATED / NOT SEALED. Session 358 report is the current source audit. PR #23 remains OPEN/DRAFT/UNMERGED. No code/runtime validation claimed.


## B2G-8.4 — Session 359 validation and remaining seal blockers (2026-12-08)

- **B2G84-BUILD-PENDING:** GitHub Actions run `48114157476` at SHA `3178e68ad9be74158419083d721540b61eec22b2`: npm ci, 9/9 focused tests and TypeScript pass; production build was still in progress at last query. Retrieve final logs/result; no pass may be claimed yet.
- **B2G84-REMAINING-LIVE-COMPONENTS:** DbLearnLibrary/DbPyqList/DbTestsSection/DbCurrentAffairs/DbExamExtras, LiveStrips, LearnJourney and LiveBoard still contain silent request failure, missing retry, or ambiguous fallback/empty behavior. Strict shared helper contracts require caller audit first.
- **B2G84-LIFECYCLE-UX:** waiting-worker detection, update-ready state, activation failure, multi-tab and safe reload UX not implemented. Do not add skipWaiting/client claim or Cache Storage reads/writes.
- **B2G84-ONBOARDING-PUSH:** local profile vs remote sync status and push subscription/heartbeat errors need distinct truthful feedback; do not conflate with page connectivity.
- **B2G84-NESTED-FORMS-MANUAL:** nested form/mutation preservation and busy/focus/deduplication audit incomplete. Browser/Android, screen-reader, keyboard, 200% zoom/reflow, reduced-motion, offline/reconnect and performance checks not run.

B2G-8.4 remains IN PROGRESS / NOT SEALED. See Session 359 report. PR #23 remains OPEN/DRAFT/UNMERGED.


### Session 359 validation status update

The earlier pending-build blocker is **CLEARED**: workflow run `48114157476` SUCCESS on code SHA `3178e68ad9be74158419083d721540b61eec22b2`; npm ci, 9/9 focused tests, TypeScript and production build all pass. Six subsequent commits through `c19d0a1` are documentation-only. Cloudflare PR preview for latest docs HEAD was still in progress. All other implementation/manual blockers above remain OPEN; this is not a B2G-8.4 seal.
\n\n## B2G-8.4 — Session 362 AdminEditors nested mutation audit (2026-12-08)\n\n- **HIGH / OPEN — AdminEditors duplicate mutation control:** Exams, Lessons, Questions, Tests, Notices and Current Affairs CRUD, nested subject/chapter creates, row deletes, question attach/detach, bulk import and bulk test generation lack consistent synchronous in-flight guards and per-operation busy/disabled feedback.\n- **HIGH / OPEN — CSV partial-import recovery:** bulk import clears the CSV source if any row succeeds, even when other rows fail; retry can duplicate successful rows and failed input is lost. Preserve failed-row payload and make retry success-aware/idempotent.\n- **HIGH / OPEN — bulk test generation partial writes:** test creation and question-link insertion are separate; link failure may leave a published test without its expected questions, with no compensation/reconciliation status.\n- **MEDIUM / OPEN — resource storage cleanup:** upload record failure and resource deletion use fire-and-forget storage cleanup; failures are not surfaced/retryable and may leave orphan objects.\n- **MEDIUM / OPEN — admin list read states:** several nested list loaders do not expose failures/retry and can render unavailable data as empty.\n- Required next: implement guarded operations, preserve inputs, explicit partial outcomes/cleanup retry, accessible busy/status, and deterministic failure/duplicate tests. Exact audit: Session 362 report; source blob `2c50a9e1cafa775d336af82bf4236c2f2a394121` at PR #23 source HEAD `f6ad095a19396a3f63ed73349eabd44ca0f087fc`.\n\nB2G-8.4 NOT SEALED; PR #23 OPEN/DRAFT/UNMERGED. Native BN/HI review and browser/API/device/accessibility/performance gates remain open. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.\n

## Session 363 remediation outcome — AdminEditors (2026-12-08)

The Session 362 source-level AdminEditors blockers have been **REMEDIATED AT SOURCE LEVEL** on exact tested code SHA `1ba01b96dfef24ad6b95c46edae0d1b0f221e5e9`: duplicate/busy guards for seven save handlers, row deletes, nested subject/chapter creation, CSV import, bulk test generation and question-link changes; failed-row-only CSV retry payload; compensating cleanup for incomplete generated tests; explicit storage cleanup results and retry; load failure/retry/loaded-empty states for all seven editors; accessible status/error announcements. Exact Actions run `48135043358` SUCCESS (network UX 28/28, AdminEditors source-contract 12/12, TypeScript, production build, 1,300 static pages and repository assertions PASS).

**QUALIFICATION / STILL OPEN:** no rendered React interaction or live API fault injection; storage retry is component-state based rather than a durable cleanup queue; native Bengali/Hindi review remains open; browser/Android/accessibility/performance gates remain pending for 8.5/8.6. Preserve the original Session 362 findings as history; this addendum records remediation, not a retroactive claim that those earlier observations were wrong.

B2G-8.4 remains IN PROGRESS / NOT SEALED. PR #24 OPEN/DRAFT/UNMERGED. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Session 365 — nested editor stale-response race (2026-12-09)

A source review found that subject/chapter changes could leave older nested list requests active; late results could overwrite the currently selected chapters/lessons. Remediated with effect lifecycle cleanup and active guards in both nested effects, plus a source-contract regression test. Initial run #192 failed only because the new test expected two cleanup paths while the implementation correctly has four (normal and no-selection branches); corrected assertion is at candidate `e0d99096b1d2f0b861901f234b304a2c5767f117`; exact-head Actions run #194 `48139885920` SUCCESS (network 28/28, AdminEditors 13/13, TypeScript, production build, 1,300 pages and repo assertions).

**Still open:** LessonsEditor has a shared `loadError` for subject/chapter/lesson reads; a successful sibling read may clear another list's error. Need separate scoped error state and deterministic delayed-response runtime test. Browser/API fault injection, native BN/HI review, durable cleanup recovery and 8.5/8.6 gates remain open. B2G-8.4 NOT SEALED.


## Session 365 addendum — nested list error isolation (2026-12-09)

The previously recorded LessonsEditor shared-error coupling is corrected at source: subject/chapter/lesson requests now use separate error state; only a matching successful request clears its error; retry UI aggregates outstanding errors. Candidate `0a82ec09719361ab84923d6c28d5f460b580704b`; run #216 `48141169333` has focused tests (network 28/28, AdminEditors 14/14) and TypeScript PASS; build/repository assertions subsequently PASS in run #216: TypeScript, production build, 1,300/1,300 pages and repository assertions SUCCESS. Run #213's two failures were stale test assumptions about the old shared error state and were corrected; preserve that failed run in history.

Runtime delayed-response/browser/API validation, native BN/HI review, durable resource cleanup and downstream device/accessibility/performance remain open. B2G-8.4 NOT SEALED.



## B2G-8.4 — Session 368 exact-CI result and corrected-candidate gate (2026-12-09)

- **B2G84-EXACT-CANDIDATE-CI — OPEN:** run `48148736606` on `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766` installed locked dependencies and passed network UX 28/28, but AdminEditors passed 15/16. The failing test expected six direct single-error retry controls; TestsEditor correctly combines list and attached-question errors in one control. TypeScript/build were skipped. Correction committed as `01f08e10163d6c091c28f5fbb013c69b410d182b`; exact corrected-candidate run not yet returned. Do not mark CI green until focused suites, TypeScript, production build and repository assertions pass at that exact commit.
- **B2G84-REACT-RUNTIME — OPEN:** no rendered delayed-response React/component/browser proof for LessonsEditor retry/selection and TestsEditor attached-question switching. Static source-contract checks are not runtime evidence.
- **B2G84-API-FAULT-INJECTION — OPEN:** non-production list/read, upload/delete and partial database/storage failure injection not performed.
- **B2G84-DURABLE-ORPHAN-CLEANUP — OPEN:** component-local retry does not survive page abandonment/reload; no durable cleanup queue/record was added because that may require owner-reviewed schema/RLS work.
- **B2G84-NATIVE-LANGUAGE — OPEN:** genuine Bengali and Hindi review not evidenced.
- **B2G84-LIFECYCLE-AND-DOWNSTREAM — OPEN:** offline/reconnect/service-worker update lifecycle; B2G-8.5 Android/installability/accessibility/physical-device; B2G-8.6 performance/regression remain unrun.
- **B2G84-NPM-AUDIT — OPEN:** prior install reported 8 vulnerabilities (1 moderate, 7 high); no uncontrolled upgrade performed.

PR #24 remains OPEN / DRAFT / UNMERGED. B2-F G-11 remains DEFERRED; M5 remains NOT ACCEPTED. See Session 368 report.


## B2G-8.4 — Session 369 qualified-seal disposition (2026-12-09)

**B2G-8.4 is SEALED WITH QUALIFICATIONS under owner decision D-B2G-028.** The prior source-contract and exact-candidate CI blockers are resolved at final SHA `0da1fcec95907fe0451d845418fc079e70007aa2`, Actions run `48151872322` SUCCESS (network 28/28; AdminEditors 16/16; TypeScript/build; 1,300 pages; repository assertions; snapshot manifest 10/10). This is source/build evidence only.

Carry-forward items remain OPEN / NOT RUN and must not be reported as PASS: rendered React/browser delayed-response tests; non-production API fault injection; durable orphan-storage recovery (current retry is component-local); native Bengali/Hindi review; offline/reconnect/service-worker update lifecycle; B2G-8.5 device/installability/accessibility/physical-device matrix; B2G-8.6 performance/integrity/regression; npm audit triage (prior 8 vulnerabilities: 1 moderate, 7 high); independent second-person review unavailable/not performed. Snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. Cloudflare branch preview not verified complete at last check.

These are visible qualifications, not silent waivers. PR #24 remains OPEN/DRAFT/UNMERGED. B2-F G-11 DEFERRED; M5 NOT ACCEPTED. See D-B2G-028 and Session 369 report.


## B2G-8.5 — Session 370 source reconciliation (2026-12-09)

- **SOURCE-RECONCILIATION:** Session 356's offline notice live-region gap is now fixed in the current 8.4 source: `role=status`, `aria-live=polite`, `aria-atomic=true`. Treat this as PASS — SOURCE ONLY; TalkBack/desktop screen-reader behavior remains NOT RUN.
- **INSTALL-PILL-REFLOW:** fixed-position/centred install pill and nowrap label remain a rendered viewport/200% zoom/text scaling/landscape/safe-area risk. Contrast and focus obscuration are NOT RUN.
- **INSTALLABILITY:** Android/browser install prompt, standalone launch, maskable icon safe-area and update/reopen tests NOT RUN.
- **NETWORK-LIFECYCLE:** real airplane mode, online-but-origin/API-failure, reconnect, endpoint retry/input preservation, storage pressure, clear data/reinstall, service-worker waiting/update/multi-tab and push/deep-link tests NOT RUN.
- **ACCESSIBILITY:** keyboard order/visible focus, TalkBack and desktop screen reader, computed contrast, 200% zoom/reflow and reduced motion NOT RUN.

B2G-8.5 remains IN PROGRESS / NOT SEALED. Execute the exact Session 356 checklist with named device/browser/OS and captured evidence. Do not infer manual PASS from source inspection or the 8.4 Actions build.

## B2G-8.5 — Session 371 carry-forward

- **Exact-head CI not executed:** GitHub Actions lookups for push and pull_request at package commit `a6a50273ab1f057da79545e7b948e42cc20e9aa2` returned no runs. Six new source checks, TypeScript and production build remain NOT RUN.
- **Rendered layout/a11y NOT RUN:** narrow portrait, landscape, 200% zoom, enlarged text, safe-area, keyboard/focus, TalkBack/desktop screen reader and computed contrast require real browser/device evidence.
- **Install lifecycle NOT RUN:** install UI/standalone launch/icon safe area/update/reinstall, offline/reconnect/API failure, storage pressure, push/deep-link and no-JS matrix remains open.
- Source remediation committed: wrapping/constrained install panel, safe-area bottom offset, 44px touch targets and labelled dismiss/group. These changes do not close manual acceptance.
- Owner/device access is the only likely external prerequisite for physical tests; continue source/CI work meanwhile. B2G-8.5 remains IN PROGRESS / NOT SEALED.


## B2G-8.5 — Session 372 exact-head CI and remaining manual gates

- **AUTOMATED-BUILD — IN PROGRESS AT CHECKPOINT:** run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333), exact SHA `7a57d672c09c653b485a71c394f6ea0590855c56`. npm ci, seven B2G-8.5 source checks, inherited 8.4 network UX/AdminEditors suites and TypeScript completed successfully; production build/repository assertions still running.
- **CONTRAST — SOURCE CORRECTION PRESENT:** Install button foreground changed to `#654000`; calculated ratio against `#FFB300` is ≈5.12:1. Browser-rendered computed contrast remains NOT RUN.
- **DEVICE-AND-RENDERED-A11Y — OPEN / NOT RUN:** physical Android/browser install, standalone launch, icon safe area, portrait/landscape, enlarged text/200% zoom, keyboard/focus, TalkBack/desktop screen reader and rendered contrast.
- **NETWORK-AND-LIFECYCLE — OPEN / NOT RUN:** airplane mode, origin/API failure while online, reconnect/retry/input preservation, storage pressure/clear-data/reinstall, push/deep-link, no-JS and service-worker update/multi-tab lifecycle.

B2G-8.5 remains IN PROGRESS / NOT SEALED. Keep all manual items NOT RUN until reproducible evidence is recorded.


## B2G-8.5 — Session 372 automated blocker resolved

**AUTOMATED-BUILD: CLOSED / PASS** at exact candidate `7a57d672c09c653b485a71c394f6ea0590855c56`, Actions run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333) SUCCESS: 7/7 B2G-8.5, 28/28 network UX, 16/16 AdminEditors, TypeScript, production build, 1,300 pages, R18/gallery/editable reasoning 88/88 and snapshot manifest 10/10. Subsequent 11 commits to current PR head are documentation-only. This resolves automated source/build execution only.

**Still OPEN / NOT RUN:** physical Android/browser installability/standalone launch; rendered portrait/landscape/200% zoom/safe-area; keyboard/focus/TalkBack/desktop screen reader; rendered contrast; airplane-mode/origin/API failure/reconnect; storage/clear-data/reinstall; push/deep-link/no-JS and service-worker multi-tab lifecycle. B2G-8.5 remains IN PROGRESS / NOT SEALED.


## B2G-8.5 — Session 372 automated blocker resolved

**AUTOMATED-BUILD: CLOSED / PASS.** Run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333) **SUCCESS** at exact tested SHA `7a57d672c09c653b485a71c394f6ea0590855c56`: B2G-8.5 7/7; inherited B2G-8.4 network 28/28; AdminEditors 16/16; TypeScript; production build; 1,300/1,300 static pages; R18, gallery, editable reasoning 88/88 and snapshot manifest 10/10 assertions PASS. Snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. Current PR #25 head `1309fcff49bcd72f46238f25a7e59995488a464d` is 30 documentation/control-record commits ahead; GitHub compare confirms no application/test/workflow changes after the tested candidate. Manual/device/browser accessibility/installability/network/storage/push/no-JS gates remain NOT RUN; B2G-8.5 IN PROGRESS / NOT SEALED.


## B2G-8.5 — Session 373 non-text contrast remediation and exact-head validation

The prior Install and Dismiss control borders (#B28700) calculated below 3:1 against their adjacent gold backgrounds. Both borders are now #654000; source-color calculations are approximately 5.12:1 against #FFB300 and 5.75:1 against #FFC400. An eighth source assertion covers both. These are source calculations, not rendered browser evidence.

Exact current candidate: e7b5b53f8c6a7900fc6d0724ec75482529a738e1. Actions run 48158453887: npm ci, B2G-8.5 source suite (8 tests), inherited network UX and AdminEditors suites PASS; TypeScript and production build remain in progress at checkpoint. Do not call the current candidate fully validated until the run completes successfully.

Still OPEN / NOT RUN: physical Android/browser installability and standalone launch; rendered portrait/landscape/200% zoom/safe-area/reflow; keyboard/focus and TalkBack/desktop screen reader; rendered text/non-text contrast; airplane-mode/API failure/reconnect/retry; storage/clear-data/reinstall; service-worker waiting/activation/multi-tab; push/deep-link and no-JS. B2G-8.5 remains IN PROGRESS / NOT SEALED. See Session 373 report.

### Session 373 exact-head CI disposition

**AUTOMATED SOURCE/BUILD: PASS** at exact application candidate e7b5b53f8c6a7900fc6d0724ec75482529a738e1, Actions run [48158453887](https://github.com/eduapexia-hub/apexia/actions/runs/48158453887) SUCCESS: npm ci, eight B2G-8.5 source tests, inherited network UX/AdminEditors suites, TypeScript, production build and repository assertions all passed. Current PR #25 head 4432875a631a8f1c1e2153e8a55b44de25772029 is six documentation-only commits ahead; application/test/package/workflow tree is unchanged from tested candidate.

**Still OPEN / NOT RUN:** physical Android/browser installability and standalone launch; rendered portrait/landscape/200% zoom/safe-area/reflow; keyboard/focus and TalkBack/desktop screen reader; rendered text/non-text contrast; airplane-mode/API failure/reconnect/retry; storage/clear-data/reinstall; service-worker waiting/activation/multi-tab; push/deep-link and no-JS. B2G-8.5 remains IN PROGRESS / NOT SEALED. See Session 373 report.


### Session 374 — exact CI blocker closed; manual acceptance remains open

**Closed:** Exact application candidate `e7b5b53f8c6a7900fc6d0724ec75482529a738e1` Actions run [48158453887](https://github.com/eduapexia-hub/apexia/actions/runs/48158453887) SUCCESS: npm ci, eight B2G-8.5 source tests, inherited network UX/AdminEditors suites, TypeScript, production build and repository assertions PASS. Current PR #25 head `b4b39d701b7df2daaf3e37b0e8250cb78aeb6c5d` is 12 docs/control-only commits ahead; application/test/package/workflow source unchanged.

**Still OPEN / NOT RUN:** named Android/browser installability and standalone launch; rendered narrow/landscape/large-text/200% zoom/safe-area/reflow; keyboard/focus; TalkBack/desktop screen reader; rendered contrast; airplane-mode/origin/API failure/reconnect/retry/input preservation; storage pressure/clear-data/reinstall; worker waiting/activation/multi-tab; push/deep-link and no-JS route checks. B2G-8.5 remains IN PROGRESS / NOT SEALED. Do not infer device/browser acceptance from CI or preview. See Session 374.


### Session 375 — source gaps reconciled; runtime/manual gate remains open

Session 356 checklist has stale source findings: current source now includes offline status live-region semantics, responsive/wrapping install prompt with safe-area and 44px controls, contrast assertions, visible focus indicator and reduced-motion override assertions. Do not continue calling these absent in source. However, these tests do not prove rendered/browser/assistive-tech behavior.

Still OPEN / NOT RUN: Android/browser install and standalone/update/deep-link; narrow/landscape/large text/200% zoom/safe-area/reflow and fixed-notice stacking; keyboard/focus; TalkBack/desktop screen reader; actual computed contrast; airplane/offline/origin/API failure/reconnect/retry/input preservation; storage pressure/clear/reinstall; worker waiting/activation/multi-tab; push and no-JS route. B2G-8.5 IN PROGRESS / NOT SEALED. Session 375 details.


### Session 376 — fixed-position PWA status stack risk (UNVERIFIED / MANUAL)

Current `components/PwaSetup.tsx` positions offline, registration-error, update-ready/failure and update-active banners using hard-coded top offsets (8/64/120px) while text/control height varies with viewport and zoom. Simultaneous states may overlap or obscure page content/focus at narrow widths or 200% zoom. This is a source-derived risk hypothesis, not a confirmed rendered defect. Required: reproduce with named browser/device, trigger concurrent states, capture screenshot and keyboard-focus observations; if confirmed, refactor to responsive stack and retest exact SHA. All actual device/browser manual gates remain NOT RUN; B2G-8.5 not sealed. See Session 376 report.


### Session 377 — status-banner overlap source remediation; exact CI pending

Fixed-position top status messages now use one responsive measured stack, with ResizeObserver height measurement, vertical gap, viewport wrapping and install prompt displacement; fixed 8/64/120px offsets removed. Added ninth source assertion. This addresses the source-derived collision risk but does not prove rendered behavior or screen-reader announcement order. Exact Actions run 48231321251 at SHA dffc36bab1f71d913bfae869a93b2036da72b440 was PENDING at checkpoint. Await exact run result; old run 48158453887 does not cover this app change. Manual/browser/device matrix remains NOT RUN. B2G-8.5 not sealed. See Session 377.


### Session 378 — exact current-head CI and manual runtime gate

Install prompt sizing follow-up bounds its content height/max-height and enables internal vertical overflow when shifted below measured notices. Source regression assertion added. Exact Actions run 48231321251 remains PENDING/empty jobs for an earlier candidate; no workflow run surfaced for latest PR head `a76d588648c43c80849f8ea5f5d27226301ef4fe`. New source/test/build validation NOT VERIFIED. All actual browser/device/assistive-tech/rendered/network/storage/worker/push/no-JS checks NOT RUN. B2G-8.5 remains not sealed. See Session 378.


## B2G-9.1 — Session 430 closeout blockers

- **Owner second review — PENDING:** Session 428/430 review packet is prepared; no reviewer outcome has been recorded. Do not self-certify independent review.
- **Cycle evidence — PARTIAL / OPEN:** 12/37 historical exact-cycle gaps remain evidence-open; six source-ready rows within the denominator and one outside it remain held under the owner's 24-row exclusion boundary. Three contradicted rows have no positive role.
- **PDF custody — OPEN:** seven original notice PDF bodies and SHA-256 hashes remain unverified. Session 430 attempted web retrieval and runtime access; CDN access failed and runtime DNS resolution failed. No bytes/hash are claimed.
- **Semantic qualifications — OPEN:** six PSC-linked exam-family semantic warnings remain; 35/35 exam and 336/348 post public first-party source_url gaps remain visible; legacy v1 edges are compatibility-only, not verified role evidence.
- **Do not expand scope:** D-B2G-032 authorizes exactly 35 rows. Keep all 24 held rows excluded, including the seven Session 429 source-recovery candidates, unless a new bounded owner decision is recorded.
- Exact PR run 48267282430 is successful; automated integrity/build is not a substitute for semantic source acceptance, PDF custody or owner review. B2G-9.1 remains IN PROGRESS / NOT SEALED.


## B2G-9.1 — Session 431 current blockers

- **Owner second review — PENDING:** the applied 35-row migration review packet is prepared; no independent owner review disposition has been recorded.
- **Additional owner decision — PENDING:** seven held F07 edges have bounded source candidates (#1, #15, #17, #19, #21, #41, #50). They remain excluded from D-B2G-032 and no canonical records were added. Bankura and Murshidabad Judgeship authority identities require explicit approval before creation.
- **Cycle disposition:** 16/37 historical gaps cycle-bound; 3/37 contradicted/no-positive-role; 6/37 source-ready held within denominator; 12/37 evidence-open; #41 is an additional source-ready row outside the denominator.
- **PDF custody — OPEN:** seven original vacancy notice PDF bodies and SHA-256 hashes remain unverified. No bytes/hashes claimed.
- **Semantic/provenance — OPEN:** six exam-family warnings and broader source URL gaps remain; 147/147 LOW and 95/95 lexical-only review coverage does not mean all relationships are accepted.
- **Automation — GREEN:** push 48267265734 and PR 48267282430 SUCCESS; 24 B2G-1 checks / 6 warnings / 0 failures; 688-page build / 732 sitemap URLs. Automated integrity is not semantic acceptance.
- **Scope:** D-B2G-032 authorizes exactly 35 rows. Keep remaining held rows excluded unless a new bounded owner decision is recorded. B2G-9.1 remains IN PROGRESS / NOT SEALED.



## B2G-9.3 — Session 446 location-removal disposition

- **F9.3-001 — SOURCE REMEDIATED:** Owner approved removing IP-derived city/region collection while retaining optional user-selected district. Onboarding no longer calls IPAPI or writes `signup_city` / `signup_region`; three source assertions added; exact-source meta-check 20/20 PASS.
- **Historical/deployed qualification remains:** Existing Supabase columns/rows were not inspected or deleted; other write paths, deployed version and runtime behavior remain unverified. No SQL/schema/RLS/auth/production change.
- **Validation:** repository Node guard, TypeScript/build, Actions, browser/device/accessibility and live DB/RLS remain NOT RUN / UNVERIFIED.
- **Other B2G-9.3 blockers remain:** F9.3-002 Admin PIN security-boundary copy; F9.3-003 push unsubscribe UI and retention; F9.3-004 accurate policy/data-rights process; F9.3-005 runtime check of push truthfulness; F9.3-006/007 responsive/accessibility and deployed security/runtime evidence. B2G-9.3 remains IN PROGRESS / NOT SEALED. See Session 446 report.


## B2G-9.3 — Session 447 disposition

- **F9.3-002 — SOURCE COPY CORRECTED:** Admin PIN is labelled browser-local convenience lock, not an owner credential/security boundary. PIN remains plaintext localStorage; actual auth/server-side enforcement and deployed RLS/API state remain unverified. No security mechanism changed.
- **F9.3-003 — CURRENT-BROWSER REMOVE UX SOURCE IMPLEMENTED:** Global UI exposes management for an active browser subscription; calls existing endpoint+key-matched unsubscribe before browser unsubscribe; offers re-registration. No Edge Function/SQL/DB changes. Retention schedule/pruning, account linkage, account-wide cleanup, stale-row handling and deployed behavior remain OPEN/UNVERIFIED.
- **F9.3-004 — POLICY COPY CORRECTED:** Unsupported full-progress sync and self-service export/delete claims removed. Policy discloses missing complete export/deletion controls and missing verified monitored data-rights request channel. Actual request workflow and data-rights fulfilment remain OPEN.
- **Evidence:** 41/41 exact-source meta-check PASS (37 source guard assertions + two harness/command checks); repository Node guard itself, TypeScript/build, Actions, browser/device/a11y, live DB/RLS/function and production checks NOT RUN.
- **F9.3-001 source path remains remediated with historical/deployed qualifications; F9.3-005 runtime remains open; F9.3-006/007 manual/deployed gates NOT RUN. B2G-9.3 remains IN PROGRESS / NOT SEALED. See Session 447 report.


## B2G-9.3 — Session 449 owner contact and operational readiness

- **Data-rights destination — OWNER-SUPPLIED:** `edu.apexia@gmail.com`.
- **Primary monitor — OWNER-CONFIRMED:** project owner states they will monitor this inbox.
- **Operational verification — OPEN:** mailbox access/delivery has not been tested; no backup monitor, approved acknowledgement/completion targets, escalation or holiday coverage recorded. Keep policy disclosure unchanged; do not publish as verified operational channel or promise response times yet.
- **Fulfilment — OPEN:** identity verification, restricted case storage, full server/provider/storage/log/backup/browser data map, and tested export/deletion workflow are not established. An inbox does not imply export/delete capability.
- **Push retention — OPEN:** no automatic pruning or guessed period; Option A is recommended but not yet explicitly owner-approved. Current-browser unsubscribe remains. Rate-limit RPC backing implementation and complete writer/deleter inventory remain unverified; indexed code search with no result is not proof of absence.
- No SQL/schema/RLS/Auth/Edge Function/production/data deletion or privacy-policy copy change. B2G-9.3 not sealed. See Session 449 report.


## B2G-9.3 — Session 450 rate-limit source trace

- Found `supabase/migrations/20261129161814_r018_push_rate_limits_validation_20261129.sql`: it defines `push_rate_limits` and `consume_push_rate_limit`; each RPC call deletes rate-limit rows older than 24 hours by `window_started_at`.
- **Scope warning:** migration explicitly says VALIDATION PROJECT ONLY and prohibits replay/deployment to production. Do not treat this as deployed production behavior or as a retention policy for push_subscriptions / push_log.
- Inspected push-lifeline calls RPC but has no push_log write/prune; Step 530 contains no push logic; complete writer/deleter inventory and deployed state remain open.
- No live DB, production or provider queried. No data or code changed. Owner contact operational gates remain open as recorded in Session 449. B2G-9.3 not sealed.


## B2G-9.3 — Session 451 inbox coverage and push lifecycle inventory

- Owner supplied `edu.apexia@gmail.com`, confirmed self as primary monitor, and confirmed associates regularly check the inbox in owner's absence. Backup coverage owner-confirmed, collective/unnamed; no individual backup recorded.
- Operational gates still open: mailbox access/delivery test, approved response targets/escalation, secure intake/identity/case handling, complete data map and tested export/deletion fulfilment. Keep privacy policy unchanged until gates pass.
- Exact branch source/path inventory reviewed: push-lifeline, shared validation and Deno test source, PushSetup, Step 531, R-018 validation-only migration, Contact/Privacy, account-data inventory and recursive Git tree. No other tracked push/cleanup/cron path names found in bounded search; not proof of absence from deployed/external systems. Deno tests not run.
- Current-browser push unsubscribe only; no retention/pruning/account-wide cleanup. Push retention remains undecided; Option A not explicitly owner-approved. No code/SQL/schema/RLS/Auth/production/data changes. B2G-9.3 not sealed.


## Session 454 — expanded data lifecycle and closure blockers

- **Full lifecycle remains PARTIAL / P1:** local study data is distributed across profile/follows/study-days/test-history/mistakes/lesson-progress versioned and legacy browser keys; no comprehensive app export/erase routine. Account deletion cannot clear other browsers/devices.
- **Supabase lifecycle PARTIAL:** magic-link auth and limited profile upsert are source-observed; progress tables/RLS in schema do not prove app writer/sync, populated data or deployed policy. Auth/provider logs/backups and delete propagation unverified.
- **Push registry/log retention OPEN:** endpoint/key/targets/timestamps stored; inspected registry has no auth-user linkage, push_log lifecycle incomplete and no retention rule. R-018 24h rate-limit cleanup is validation-only and unrelated. No auto-pruning or deletion absent owner-approved purpose/period/scope and evidence.
- **Provider/hosting/browser backup map OPEN:** Supabase Auth/database/backups/logs, hosting logs, email/auth provider, historic IP-derived location, browser/device storage and backup restore/deletion propagation require evidence.
- **Data-rights operations OPEN:** owner email/associate coverage is owner-confirmed but delivery test, named handler/backup, restricted case register, identity verification, response target/no-SLA, escalation and secure fulfilment remain unverified.
- **Runtime/deployed acceptance OPEN:** Node guard, TS/build/tests/CI, browser/device/a11y, deployed DB/RLS/function/Auth and mailbox/export/delete tests NOT RUN.
- New source map/ledger: `docs/b2g/B2G-9.3_EXTENDED_DATA_LIFECYCLE_MAP_AND_CLOSURE_LEDGER_SESSION454_2026-12-10.md`; Session 454 report indexed. No production/data/security/destructive change.


## Session 456 — additional B2G-9.3 lifecycle findings

- **Local data map still partial:** added ranking pilot answers/timestamps, ranking application answers/timestamp, last-visit timestamp, site settings, Admin PIN/session unlock, PWA/push prompt dismissal and public LiveBoard session cache. No complete device-local export/erase mechanism was found in inspected components.
- **Admin profile export scope:** Admin Students source reads up to 1,000 profile rows and generates a subset CSV; it still selects/exports historical signup_city/signup_region columns. Current onboarding no longer writes those fields, but historical values/deployed population were not inspected. CSV is not a complete account export.
- **Mail recipient records:** mail-lifeline writes `mail_log.to_email` for test/instant/digest sends. Retention, provider log lifecycle and deletion/propagation remain unverified.
- **Further source work:** inspect Supabase client/auth storage configuration, all mail_log writers and SQL/RPC/retention jobs, and reconcile admin export least-privilege/handling.
- **No operational or runtime closure:** mailbox/delivery, named handler/backup, restricted case system, identity verification, export/delete dry-run, deployed provider/Auth/DB/RLS, Node/TS/build/tests/CI and browser/device/a11y remain open or NOT RUN. No live rows or secrets queried; no data deletion or production action.
- Report/addendum: Session 456 report and `docs/b2g/B2G-9.3_SESSION456_ADDITIONAL_DATA_LIFECYCLE_AND_ADMIN_EXPORT_INVENTORY_2026-12-10.md`. B2G-9.3 remains NOT ACCEPTED / NOT SEALED.


## Session 457 — Auth and mail-log lifecycle blockers

- **Auth persistence — UNVERIFIED:** Supabase client has no explicit auth storage/persistence/storageKey override. Confirm installed SDK version and actual browser persistence/sign-out behavior in a controlled test without exposing tokens.
- **No account deletion workflow evidenced:** ownerSignOut is sign-out only; generic dbDelete is row-level content/admin CRUD. No Auth admin delete-user or orchestrated account deletion identified in inspected paths. Continue complete dependency map before design.
- **Mail-log retention — OPEN:** Step 527 stores recipient email, subject, ref, status and timestamp; mail-lifeline writes test/instant/digest rows; no prune/delete path visible in inspected function.
- **ACL reconciliation — P1 REVIEW:** Step 527 documents RLS/no policies/service_role-only, while the schema-only reconstruction grants broad table privileges to anon/authenticated for mail_log and other tables with RLS enabled. Reconcile source artifacts with authoritative migrations and deployed ACL/RLS via approved read-only review; do not infer production state or replay reconstruction.
- No live data, tokens, secrets, deployed ACL/RLS, provider logs or retention jobs queried. Runtime, build, CI, browser/device/a11y and data-rights operational gates remain open. See Session 457 report/addendum.


## Session 458 — Admin Students location minimization disposition

- **SOURCE-MINIMIZED:** Admin Students no longer selects/searches/displays/exports historical `signup_city` / `signup_region`; optional user-selected district remains. Historical stored values were not deleted or inspected.
- Added four regression assertions; guard output label 61; package command registered. Fetched-source meta-check 8/8 PASS only; repository Node guard, TS/build/tests/Actions and browser/admin export runtime NOT RUN.
- Admin Students remains a privileged subset CSV, not complete account export. Deployed profile rows/columns, ACL/RLS and historic values remain unverified. Do not infer deletion or production state.
- Report/addendum: Session 458. B2G-9.3 remains NOT ACCEPTED / NOT SEALED; mail-log retention/ACL, auth lifecycle, operational data-rights, full export/delete and runtime/deployed gates remain open.


## B2G-9.3 — Session 460 mail-lifeline correction

- **F9.3-008 delivery-state source defect — SOURCE CORRECTED:** instant/digest now claim `pending` before provider send, then set `sent` or `failed`; a unique-key collision can retry only a row currently marked failed, using a conditional failed→pending update. Lifecycle helper and Deno tests were added; npm command `test:b2g93-mail-lifecycle` registered.
- **Validation remains OPEN:** Deno test command not run; Node guard, TypeScript/build, exact-head Actions, broader regression and deployed delivery not run. PR #30 exact-head Actions returned zero records.
- **Residual correctness risks:** daily-cap count is local to one invocation and is not an atomic cross-invocation reservation; a crash can leave a pending row with no automatic stale-claim recovery; status finalization failure after provider acceptance can leave pending state; historical rows previously pre-marked sent are not automatically classified or retried.
- **Retention/data-rights remain OPEN:** no retention period, pruning, provider-log policy, historical deletion, account-wide export/delete or push lifecycle change. No production DB/ACL/RLS/function mutation. Do not apply the B2-F staging-only security migration.
- B2G-9.3 remains IN PROGRESS / NOT SEALED. See Session 460 report.

## B2G-9.3 — Session 463 cross-day mail retry accounting

- **F9.3-009 — P1 / OPEN:** daily-cap accounting undercounts cross-day failed-row retries. countReservedMailSlots filters sent/pending/unknown by current-day created_at; claimMailLog retries an old failed row by changing only status, preserving its prior-day created_at. The sending invocation increments only its local counter; later invocations on the same day exclude the successful retry from the cap query. Production mail_log has created_at only; no attempted_at/sent_at column.
- **Global cap remains non-atomic:** concurrent invocations can still reserve/send beyond the configured cap. Refreshing count after skipped claims does not create a transactional global reservation.
- **Required correction:** add a separately recorded attempt/reservation timestamp or append-only attempt ledger and a service_role-only atomic quota reservation transaction. Do not rewrite created_at. Add a regression for prior-day failed retry followed by a second invocation on the same UTC day.
- Current exact-head run 48504464082 at 7e21aa8... completed SUCCESS: both mail-lifecycle and web-regression jobs passed, including TypeScript, production build and B2G-8.3–8.6 regressions. Earlier run 48502085319 also passed at an older candidate.
- Production read-only snapshot: mail_log RLS enabled/no policies; anon/auth broad table grants; status default sent/no status check; only created_at; mail_sent_today SECURITY DEFINER EXECUTE true for anon/auth/service_role; migration list empty; deployed mail-lifeline v4 remains old. No production mutation.
- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. No schema/RPC/ACL/deployment change until migration history, project-specific design, isolated validation and explicit approval.

## B2G-9.3 — Session 463 migration-history reconciliation blocker

- **F9.3-010 — P1 / OPEN:** the active production project has no supabase_migrations schema or schema_migrations table (to_regclass returns NULL; the schema itself is absent), and list_migrations returns an empty array. The repository contains 13 SQL migration files, but no production migration ledger exists to establish which, if any, were applied.
- The repository's 2026-11-28 schema-only reconstruction explicitly says it is a current schema snapshot, NOT a reconstructed historical migration chain. It creates mail_log with status default sent, enables RLS, and grants all table privileges to anon/authenticated/service_role; this resembles the live catalog but does not prove the file was applied to production.
- The 2026-11-28 B2F staging security remediation explicitly says apply only to isolated validation and NOT approved for production. It revokes anon/auth mail_log grants, grants a narrow owner-only read policy, and changes mail_sent_today to SECURITY INVOKER/revokes anon execute. Do not apply or replay it against production.
- **Required correction:** produce an authoritative live schema/ACL/function baseline, map each repository migration's intent and target, then create a reviewed production migration plan from that baseline. Do not invent migration history or replay reconstruction/staging files.
- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. No migration, schema, grant, policy, RPC or deployment change was made.
 
## B2G-9.3 — Session 463 mail_log table-level ACL exposure

- **F9.3-011 — P1 / OPEN:** read-only has_table_privilege checks confirm anon and authenticated have SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES and TRIGGER on public.mail_log. RLS is enabled with no policies, which default-denies normal row operations; PostgreSQL explicitly states TRUNCATE and REFERENCES are not subject to RLS. A direct PostgREST/HTTP TRUNCATE path was not demonstrated, but the grants are excessive and leave a table-level operation outside RLS protection.
- **Required correction:** revoke all mail_log privileges from anon and authenticated, then grant only the minimum required to service_role and any separately reviewed owner-only view/RPC. Verify ACLs after the change. Do not rely on RLS alone to constrain TRUNCATE/REFERENCES.
- Production changes remain blocked by F9.3-010 (no migration registry), project-specific review, isolated validation and explicit approval. No grant/policy/schema change was made.


## M5 B2 / CF-M5-07 — Session 506 five-URL acquisition result (16 December 2026)

- Owner-approved exact five-URL read-only attempt executed once per URL. Raw HTTP requests all failed DNS resolution before HTTP; no response status/headers/body/redirect/hash or robots decision exists. Rendered retrieval could display only Results Notice and General Notice; robots files and legacy-domain root remained inaccessible.
- Disposition: RAW CAPTURE BLOCKED BY CURRENT RUNTIME DNS; route scope SOURCE REVIEWED only. This is not evidence of origin outage or permission to bypass access controls.
- Required next: same exact raw captures from a network-enabled approved environment after policy check, plus first-party evidence of the two domains' formal relationship. No retries from this runtime, no proxy/bypass, no canonical mutation.
- M5-FA-023, Conflict001, B2 and CF-M5-07 remain OPEN. See Session506 report.


## Session518 addendum — CF-M5-07 public-label field reconciliation (16 December 2026)

The seven historic/current public-label field differences are classified in the Session518 report and R10 matrix revision 1.1. The historic generator derived `publicLabel` from lifecycle status; current `public_label` is a separate corpus designation while `status` preserves lifecycle. Six legacy and one merger-pending states remain intact. This is not a canonical-data correction and does not close CF-M5-07. The `wbbeprimary-org` Official designation remains unsupported under the existing WBBPE Session129 first-party evidence review and is held for a dated reversible owner adjudication. The remaining family/listing and M5-FA-023 identity issues keep CF-M5-07 / R-002 OPEN.

---

## Session534 final-tip CI infrastructure blocker (17 December 2026)
- Latest PR #35 HEAD `e6a0d2fafdfb6d3761680d4c66921dd0c22f393a`; Actions [49897895349](https://github.com/eduapexia-hub/apexia/actions/runs/49897895349) completed FAILURE, with four jobs SUCCESS and two pre-test failures.
- Docker Hub returned HTTP 429 while pulling `postgres:17` (clean PostgreSQL 17 contract job) and `node:22.23.5-bookworm-slim` (B2G-7.3 adapter job). Both test suites are NOT RUN on this head. No assertion failure observed.
- Previous parent docs head ae35134 had a 6/6 integrated pass; application/test/workflow source paths remain unchanged. Do not transfer previous run's job conclusions to the current run.
- O7 current-tip CI closeout remains infrastructure-incomplete. No retry or workflow modification was initiated. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
