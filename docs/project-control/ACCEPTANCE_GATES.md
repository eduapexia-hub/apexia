## Latest B2F gate review — 2026-11-29 (Senior Session 52)

- R-018 browser endpoint source blocker is resolved on exact candidate SHA `5f97146164e83d65f48739f618c4305a6236cab4`: explicit environment/project allowlist, no production fallback, and fail-closed behavior when missing or mismatched. Feature flag remains false.
- Push-security run #82 PASS: 14/14 Deno tests and Edge Function type-check. Candidate run #89 PASS on the same exact SHA: M5 227/227; M4 30/30; M3 189/189; M2B break-its 31/31; roles 6/6; anonymous PostgREST; full Next.js build; 1,300 static pages; 595-file source lock; bundle, routes and question-bank checks. Cloudflare Pages check 141425112367 completed SUCCESS on the exact SHA; commit and branch preview URLs are recorded in Session 52. Preview only, not production; manual browser smoke was not completed.
- Validation-only database recheck: exact Stage1/Stage2 fixture counts 0/0; both immutable triggers enabled; 11 migrations including R-018; rate-limit table/RPC present with service-role-only execute; no Edge Functions deployed.
- Authenticated JWT/Stage1/Stage2 CI job was intentionally skipped on the R-018 branch; prior run #65 remains its evidence. No new fixtures created.
- **G-09 PASS** for defined validation persistence/JWT/PostgREST/fixture-cleanup scope. **G-10 PASS** for exact candidate source/build/regression scope on `5f97146164e83d65f48739f618c4305a6236cab4` (runs #89 and #82). **G-11 PARTIAL / OPEN** (backup/restore, external consumers, lifecycle/monitoring, end-user delivery). **G-12 COMPLETE** for risk-report deliverable only. **G-13 NOT ACCEPTED**; authoritative O1–O7 list and owner decisions remain absent.
- R-018 hosted function integration, validation-only deployment and trusted-IP/hostile-header probe remain open and require separate explicit approval. Keep `R018_PUSH_ENABLED=false`.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** See [Session 52 report](session-reports/SESSION-2026-11-29-52-senior-B2F-R018-endpoint-isolation-and-CI.md).

## Latest B2F gate review — 2026-11-29 (Senior Session 51)

- Owner-approved cleanup executed only in validation project `pvrkpqtajiitmogvorwz`: exactly 3 Stage 2 rows and 3 Stage 1 rows deleted for the three previously identified hashes. Independent read-only verification: 0 matching rows in both tables; `m5_stage1_immutable` and `m5_stage2_append_only` both enabled (`tgenabled='O'`).
- The cleanup prerequisite for the related G-09 rerun is resolved; full G-09 acceptance is not inferred from cleanup alone.
- No production project query/change; no Edge Function deployment/invocation; `R018_PUSH_ENABLED=false`. The hardcoded production endpoint in `app/push/client.ts` must be fixed and preview isolation proven before any validation feature enablement.
- Trusted `cf-connecting-ip` ingress provenance and separately approved hostile-header validation remain open. G-11 PARTIAL / OPEN; G-13 NOT ACCEPTED pending authoritative O1–O7 checklist and owner decisions.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** See [Session 51 report](session-reports/SESSION-2026-11-29-51-senior-B2F-approved-fixture-cleanup.md).

## Latest B2F gate review — 2026-11-29 (Senior Session 50)

- Exact current R-018 branch HEAD `55d869e2a9186b2cd04783421c39bc5fa543d21d`: run #77 (`46285534736`) PASS with 227/227 M5 tests, anonymous PostgREST, full candidate build and M4/M3/M2B regression; authenticated Stage1/Stage2 fixture-creating job intentionally skipped.
- Push-security run #68 (`46285534751`) PASS on the same exact head; run #67 on code-bearing SHA `c7d2691...` records 13/13 Deno tests and Edge Function type-check PASS.
- Cloudflare check `141418748344` PASS on exact head; branch preview only.
- Validation DB read-only recheck: three exact pending fixture pairs still exist (3 Stage1 + 3 Stage2); both immutability triggers enabled. No cleanup executed. No Edge Function deployed. R-018 feature flag remains hard-off.
- Trusted `cf-connecting-ip` ingress overwrite guarantee is not explicit in official Supabase material retrieved; validation spoofed-header probe remains necessary and requires separate approval.
- G-09 current rerun cleanup remains blocked; G-10 exact-head regression/build PASS; G-11 PARTIAL / OPEN; G-12 complete for risk-report deliverable only; G-13 NOT ACCEPTED pending authoritative O1–O7 checklist and owner decisions.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** See [Session 50 report](session-reports/SESSION-2026-11-29-50-senior-B2F-live-recovery-and-validation-recheck.md).

## Latest B2F gate review — 2026-11-29 (Senior Session 49)

- R-018 source-lock issue resolved without weakening the guard: protected `components/PushSetup.tsx` and `lib/push.ts` restored byte-for-byte; R-018 browser code moved to `app/push/`; `R018_PUSH_ENABLED=false` keeps new UI disabled until matching function deployment/integration. Source lock verified across 595 files in candidate build.
- Full M5/M4 candidate run #70 / `46284724965` PASS on source-identical app SHA `37efdee...`: 227 M5 tests; M4/M3/M2B regression; anonymous PostgREST; full Next.js build; count, gallery, bundle, route and bank checks. Bank: 31 subjects, 51,027 entries, 0 duplicate IDs. Admin chunk warnings remain but budget gate passed.
- Push security run #61 / `46284876219` PASS on current PR head `aed99ef...`: 9/9 Deno tests and Edge Function type-check. Run #71 / `46284876274` completed PASS: M5 227/227, M4 regressions, anonymous PostgREST and full candidate build. Documentation-only branch head `f3a2f8c...` is rechecked by runs #72/#73 (in progress at this addendum). Cloudflare Pages branch preview succeeded on `aed99ef...` (preview only; no production deployment).
- Validation JWT/Stage 1/Stage 2 PostgREST integration passed on run #69 / `46284410643`; three exact synthetic Stage 1/2 fixture pairs remain in validation DB pending owner-approved cleanup. Each has exactly one matching row per table; both immutability triggers are enabled. Resource/Auth cleanup verified. Do not claim current rerun fully clean until these rows are removed and zero-row verification is recorded.
- R-018 migration/ACL/concurrency PASS in validation only. Trusted-IP ingress provenance and hosted function integration OPEN; no Edge Function deployed/invoked.
- G-09: prior JWT/PostgREST checks PASS; current rerun cleanup pending. G-10: PASS for full M5/M4 candidate regression/build on `37efdee...` / run #70. G-11 PARTIAL / OPEN. G-12 complete for risk-report deliverable only. G-13 NOT ACCEPTED; O1–O7 owner decisions and explicit M5 acceptance pending.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** Production untouched. See [Session 49 report](session-reports/SESSION-2026-11-29-49-senior-B2F-R018-frozen-source-safe-regression.md).

## Latest B2F gate review — 2026-11-29 (Senior Session 48)

- R-018 student-facing unsubscribe control is implemented on the Notifications page and calls the existing server-first unsubscribe helper. It is candidate-only and must not be released before the matching Edge Function is deployed and integration-verified.
- PR #13 exact head `dbf72908ccd99499e913bcd9ef2f0018d39ab7b2`: run #53 / `46284190712` passed 9/9 Deno tests and Edge Function type-check. Cloudflare Pages preview build on this SHA was IN_PROGRESS at report time.
- R-018 validation migration and DB ACL/concurrency checks PASS only in `apexia-b2f-validation`; no Edge Function deployed/invoked. Trusted-IP ingress provenance remains OPEN.
- Full M5/M4 regression on the final R-018 candidate, hosted/mock function integration, backup/restore, external consumers, monitoring/lifecycle and real student delivery remain OPEN. G-13 O1–O7 owner decisions and explicit M5 acceptance remain NOT ACCEPTED.
- G-09 PASS only for its prior defined validation scope; G-10 PASS only on earlier exact SHA `7829316...` / run #65; G-11 PARTIAL / OPEN; G-12 complete for risk-report deliverable only.
- **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED.** See [Session 48 report](session-reports/SESSION-2026-11-29-48-senior-B2F-R018-unsubscribe-ui-and-candidate-verification.md).

## Latest B2F gate review — 2026-11-29 (Senior Session 47: R-018 validation migration)

- Owner-approved migration `20261129161814_r018_push_rate_limits_validation` applied only to `apexia-b2f-validation`; migration ledger now has 11 entries. Table/RPC ownership, RLS/no policies, no direct client/service_role table privileges and service_role-only RPC EXECUTE independently verified.
- Concurrent test: 8 simultaneous calls at limit 3 => 3 allowed / 5 denied; invalid argument rejection and expired-window reset passed; synthetic test bucket rows cleaned (0 remaining).
- Matching SQL artifact added to isolated R-018 branch. No Edge Function deployed. Production untouched.
- **G-09 PASS** for prior accepted validation/JWT/PostgREST/fixture-cleanup scope. This R-018 database test is supplemental and does not expand G-09 to production.
- **G-10 PASS only on exact prior SHA** `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` / run #65. Full M5/M4 regression/build has not yet run on current R-018 candidate.
- **G-11 PARTIAL / OPEN.** Database dependency is applied/verified. R46-01 is resolved in the candidate with a bounded streaming reader and chunk-cancellation test; run #46 passed 9/9 Deno tests and Edge Function type-check. Trusted-IP provenance, hosted/mocked Edge Function integration, unsubscribe UI, backup/restore, external consumers, lifecycle/monitoring and real student delivery remain open.
- **G-12 COMPLETE for independent risk-report deliverable only. G-13 NOT ACCEPTED**; O1–O7 owner decisions and explicit M5 acceptance remain pending.
- PR #12 and PR #13 remain OPEN / DRAFT / UNMERGED. No Edge Function deployed; production untouched.

**B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.** See [Session 47 report](session-reports/SESSION-2026-11-29-47-senior-B2F-R018-validation-migration-and-verification.md).

## Latest B2F gate recheck — 2026-11-29 (Senior Session 45: R-018 source hardening)

- **G-09 PASS** for the defined validation/JWT/PostgREST/fixture-cleanup scope (Sessions 41–43; run #65). This does not establish production compatibility.
- **G-10 PASS only on prior exact implementation/test SHA** `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` / run #65. PR #13 adds separate Deno evidence (8/8 tests + type-check PASS on head `abe9966884db139464b44a6650631492380d5df8`); full M5/M4 regression/build has not yet run on the new R-018 source candidate.
- **G-11 PARTIAL / OPEN.** R-018 source hardening is prepared on PR #13, but validation SQL dependency is not applied; validation has no deployed Edge Functions; no hosted function, real push delivery or unsubscribe UI is proven. Backup/restore, external/legacy consumers, lifecycle/monitoring, production compatibility and credential hygiene remain open.
- **G-12 COMPLETE for independent risk-report deliverable only.** **G-13 NOT ACCEPTED**; authoritative O1–O7 checklist and owner decisions remain absent.
- PR #12 remains OPEN / DRAFT / UNMERGED at `e5214702397edeb8da295342fd034efb7231cd7d`. PR #13 remains OPEN / DRAFT / UNMERGED at final control head `b357798ff5423ca8063b1feaa39226bb837f1366`; Deno-tested implementation SHA `abe9966884db139464b44a6650631492380d5df8` is followed by 22 control-record-only commits. Cloudflare Pages preview check run `141406606724` was IN_PROGRESS at report time.
- Validation project `pvrkpqtajiitmogvorwz`: no `push_rate_limits` table or `consume_push_rate_limit` RPC and no deployed Edge Functions. No migration/write/deployment in Session 45. Production untouched.
- R-019 is CLOSED after validation-only Actions secret setup and authenticated integration pass in run #65. R-018 remains OPEN pending owner approval for validation-only migration and complete integration tests.

**B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.** See [Session 45 report](session-reports/SESSION-2026-11-29-45-senior-B2F-R018-push-hardening-and-gate-recheck.md).

## Latest B2F gate recheck — 2026-11-29 (Senior Session 44: G-11)

- G-09 PASS for validation/JWT/PostgREST/fixture-cleanup scope (Session 43); G-10 PASS on exact SHA `7829316...` (run #65, five jobs).
- **G-11 PARTIAL / OPEN.** Fresh read-only production evidence: five active cron jobs; 1,022 successful scheduled executions / 0 failures in seven days; three active Edge Functions; 146 function-edge invocations in 24 hours (48 feed, 49 mail, 49 push); 24/24 enabled sources checked within 24 hours. This is scheduler/runtime evidence, not student delivery proof.
- Delivery not verified: zero push subscriptions and 1,555 news push-log records with aggregate sends 0; one profile with zero opted-in email addresses; one historical test-email log row only. No student email/push delivery established.
- R-018 remains open: deployed public subscribe/heartbeat lacks evident rate limiting, payload-size guard, endpoint allowlist/ownership validation and explicit unsubscribe path; operational push tables have RLS/no policies but broad client grants. Shared internal invocation credential appears as literal cron command text; no value recorded. No production changes.
- Backup/restore remains unperformed; no encrypted off-site dump or isolated PostgreSQL 17 restore. External/legacy consumers remain unenumerated. Production security advisor findings remain unresolved (8 SECURITY DEFINER views, 7 anon + 7 authenticated SECURITY DEFINER function findings, two mutable search paths, pg_net in public, leaked-password protection disabled, 20 RLS/no-policy INFO).
- G-12 COMPLETE for independent risk-review report deliverable only. G-13 NOT ACCEPTED pending authoritative O1–O7 checklist and owner decisions.
- **B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.** See Session 44 report.

## Latest B2F gate recheck — 2026-11-29 (Senior Session 43)

- Owner-approved exact validation-only cleanup completed in project `pvrkpqtajiitmogvorwz`. One exact Stage 1 fixture and its one exact Stage 2 enrichment were deleted; only the two named immutability triggers were temporarily disabled and then re-enabled. A separate read-only query confirmed Stage 1 count 0, Stage 2 count 0, `m5_stage1_immutable` enabled and `m5_stage2_append_only` enabled. Production project `grpljrehqhauydoxvgwx` received no SQL or changes.
- **G-09 PASS for the B2F validation/JWT/PostgREST/fixture-cleanup scope.** Authenticated JWT and Stage 1/Stage 2 REST evidence passed in run #65 on exact SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`; exact fixture cleanup and trigger restoration now independently verified.
- **G-10 PASS** on exact SHA `7829316...`; all five jobs in run #65 passed.
- **G-11 PARTIAL / OPEN:** trusted encrypted backup and isolated PostgreSQL 17 restore/rollback, lifecycle/monitoring, external/legacy consumers, end-user delivery and R-018 push-abuse review remain open.
- **G-12 COMPLETE for independent risk-review report deliverable only.** **G-13 NOT ACCEPTED:** authoritative O1–O7 checklist and owner decisions remain absent.
- **B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.** See Session 43 report. Production untouched.

## Latest B2F gate recheck — 2026-11-29 (Senior Session 42)

- Run #65 / `46272954725`, attempt 2, passed all five jobs on exact implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`. Authenticated anon/student/owner JWT matrix and Stage1/Stage2 REST write/read-back/idempotency/immutability evidence passed. Current PR #12 head `63aed434...` is 22 commits ahead with project-control/session-report paths only.
- G-09 PARTIAL / OPEN: exact Stage1 card and Stage2 enrichment fixture rows remain in validation. Both named immutability triggers are enabled. The exact cleanup transaction was not executed; explicit owner approval and subsequent zero-row verification remain required.
- G-10 PASS on exact SHA `7829316...`.
- G-11 PARTIAL / OPEN: no encrypted backup or isolated PostgreSQL 17 restore/rollback drill; external/legacy consumers, end-user delivery, lifecycle/monitoring and R-018 push-abuse review remain open.
- G-12 COMPLETE for independent risk-review report deliverable only.
- G-13 NOT ACCEPTED: authoritative O1–O7 checklist and explicit owner decisions remain absent.
- Fresh production advisor still reports eight SECURITY DEFINER Jobs views and seven anon/auth callable SECURITY DEFINER functions among other findings; production remains untouched. Validation advisor reports 15 deny-by-default no-policy INFO findings and one authenticated owner-helper warning.
- **B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.** See Session 42 report.

## Latest B2F gate recheck — 2026-11-29 (Senior Session 41)

- Run #65 attempt 2 succeeded on exact implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388`: all five jobs passed.
- G-09 authenticated evidence now passes: real anon/student/owner JWT visibility matrix, student write denial, owner write success, Stage 1/Stage 2 service-role REST write/read-back/idempotent retry, immutable UPDATE/DELETE denial. Secret presence was confirmed by GitHub Actions without exposing the value.
- G-09 remains PARTIAL / OPEN because one exact synthetic Stage 1/Stage 2 fixture pair remains in validation tables. Cleanup requires explicit owner approval for the narrowly scoped trigger-toggle/delete transaction and post-cleanup zero-row verification.
- G-10 PASS on exact SHA `7829316...`.
- G-11 PARTIAL / OPEN; G-12 COMPLETE for independent report deliverable only; G-13 NOT ACCEPTED pending authoritative O1–O7 checklist and owner decisions.
- **B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED. Production untouched.** See Session 41 report.

## Latest B2F gate recheck — 2026-11-29 (Senior Session 40)

- Live PR #12 head is `401a9a8d7b4c0b0977a33acf9b0a23c94bea1cf7`. Compare from implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` shows ten commits and only seven project-control/report paths changed; no code, migration, harness or test source changed after `7829316...`.
- No exact-SHA CI success for `7829316...` was independently established in this session. G-10 therefore remains PASS only on previously recorded SHA `28ad177...`; current implementation/test SHA verification remains pending.
- Validation project read-only recheck confirms ten migrations, resources policy split and preserved owner-write policy; resources, Stage 1 and Stage 2 tables are empty.
- G-09 PARTIAL / OPEN; G-11 PARTIAL / OPEN; G-12 COMPLETE for Session 39 independent risk report only; G-13 NOT ACCEPTED pending authoritative O1–O7 and explicit owner decisions.
- **B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED. Production unchanged.** See Session 40 report for exact evidence and next actions.
# M5 Acceptance Gates

## Latest B2F gate review — 2026-11-29 (Senior Session 39)

Independent review report: [Session 39 report](session-reports/SESSION-2026-11-29-39-senior-B2F-G09-G11-G12-G13-independent-review.md). This update supersedes earlier B2F overlay status where exact candidate SHA or evidence has since changed; it does not waive canonical M5 gates.

| Gate | Current disposition | Latest evidence / next action |
|---|---|---|
| G-09 | PARTIAL / OPEN | Validation resources policies and anon PostgREST checks pass; all three validation tables are at zero rows. Auth-issued student/owner JWT and Stage 1/Stage 2 service-role REST tests remain skipped pending protected validation secret. Harness is fail-closed to the exact validation project and cleanup-verified; seven offline guard tests added, awaiting CI on current HEAD. |
| G-10 | PASS on SHA `28ad177ee3085c2582ff835c5f01a9e92e6dec6e`; current candidate rerun PENDING | Run #63 passed the prior tested SHA. Current candidate implementation/test SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` adds validation guard code/tests and has no reported CI status yet. Current branch HEAD `3a4a244ee46ae1e3c7db9c4af7c315620e22cc05` is seven documentation/control-record-only commits ahead; do not carry forward PASS to the implementation SHA until rerun. |
| G-11 | PARTIAL / OPEN | Five production cron jobs and three ACTIVE functions remain; recent 24h function-edge request counts/latencies rechecked. Backup/restore/rollback, full lifecycle, monitoring, end-user delivery, external consumer inventory and R-018 abuse controls remain open. |
| G-12 | COMPLETE — independent risk-disclosure report produced | Session 39 records G-01–G-13 dispositions, evidence, uncertainty and deferred risks. This does not accept M5 or pass other gates. |
| G-13 | NOT ACCEPTED | Explicit owner M5 acceptance and O1–O7 decisions remain pending. Exact O1–O7 checklist wording was not found in accessible project-control records; owner must provide/identify the authoritative list and decide it explicitly. |

**B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED. Production unchanged.**


## Latest B0 recovery / B1 additions update — 2026-11-27 (Senior Session 18)

The recovered historical 214-row parser baseline is ACCEPTED WITH QUALIFICATIONS. It matches all 214 current `origin=corpus` rows on host, slug, name, entry/source_url and lifecycle status; 14 core extracted source files independently match the supplied SHA-256 manifest. B0's historical source-recovery deliverable is now COMPLETED WITH QUALIFICATIONS, not BLOCKED for missing artifact.

This does **not** pass G-02 or CF-M5-07: 13 family + 2 listing decisions, 19 literal old-parser/M5-family label differences (separate denominator), seven historical/current public-label differences and M5-FA-023 remain open. The 214 historical parser field is not operational reader proof, and the 62-row P4-derived assignment register remains reconstructed. G-02 stays FAIL and B2/B6 stay open/partial.

The separate 54-row audit maps exactly to the 54 current non-corpus records but is not 54 verified websites. Twenty-five new exact-host candidates (22 district-court sites, two special-court sites, one WBKVIB site) are accepted for B1 discovery only. Twenty-one public syllabus-source rows are accepted as B5 starter leads only. No canonical data changed. M5 NOT ACCEPTED; M6 CLOSED.


## Latest B1/B2 evidence update — 2026-11-26 (Senior Session 15)

WBSCHE's six universities under departmental purview are absent from the 268-row authority corpus. First-party employment/recruitment routes and domain limitations are documented in B1 Batch 02. B2 has a high-priority identity conflict: M5-FA-023 maps `msduniv.ac.in` to MAKAUT, but official evidence identifies Murshidabad University. The 62-row slug matches are syntactic only. No canonical data changed. B0 remains BLOCKED; B1 remains IN_PROGRESS; B2 remains OPEN. No M5 acceptance gate is closed by this evidence.


## Latest B1 evidence update — 2026-11-26 (Senior Session 14)

WBSCHE's directory identifies 31 State Universities matching the current 31-record Apexia state-university category. Twenty-eight have missing `source_url` values; directory-linked candidates and route/source qualifications are recorded in the B1 Batch 01 report. This is a discovery result only: no canonical URLs/hosts/roles were changed, and it does not close source-universe completeness gate G-01. The RRGU directory link is unsafe/repurposed; Jadavpur and Darjeeling domain relationships remain unresolved. B1 remains IN_PROGRESS; B0 remains BLOCKED; B2 remains OPEN; M5 remains NOT ACCEPTED.


## Latest B0 recovery update — 2026-11-26 (Senior Session 13)

B0 remains BLOCKED: the original 214-authority parser crosswalk and associated provenance artifacts were not found in the 19 reachable GitHub branch trees or the relevant path histories. The 62-row P4-derived assignment CSV is not a substitute. Gates A and B remain OPEN/FAIL for closure; the 13 family and 2 listing disagreements are not adjudicated. B2 global population reconciliation remains OPEN. No replacement was created and no canonical data changed. Evidence: `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md`.


## Latest evidence update — 2026-11-26 (Senior Session 12)

J-SOURCE-003 / PR #5 is accepted with qualifications for 18 direct IGOD E051 entries and merged at `56d85cd127a41dfea307d94be6c065db01cd7056`. This contributes one bounded source-discovery batch only. G-01 remains PARTIAL / FAIL FOR COMPLETENESS CLAIM; G-02 remains FAIL; G-03 remains FAIL. The 268/145/62 populations are not reconciled, the original 214-authority crosswalk remains unavailable, and no canonical source-family or recruitment-role assignments were changed. The source review and limitations are in `docs/project-control/evidence/J-SOURCE-003/SENIOR_REVIEW.md`. All other gate states remain unchanged; M5 is NOT ACCEPTED and M6 remains CLOSED.


**Current verdict:** M5 NOT ACCEPTED. M6 CLOSED.

## B2F security/runtime acceptance overlay — 2026-11-29 (Senior Session 34; supersedes Session 33's initial proposal)

This is an owner-directed operational overlay, not a redefinition of the canonical M5 A–P work register. Production remains unchanged. The eight Jobs SECURITY DEFINER views, three directly readable Jobs base tables, `jobs.search` RPC, three service-only public-table client grants and seven SECURITY DEFINER function advisor findings are documented in `docs/project-control/B2F_PRODUCTION_SECURITY_COMPATIBILITY_REMEDIATION_PLAN.md`. The compatibility investigation found no dependency in the reviewed static Jobs browser path, but external/legacy consumer inventory remains open. Policy-aware restriction of `is_owner_admin()`, preservation of service-role Edge Function calls and trigger behaviour must be validated before rollout. Backup/restore, REST/JWT, exact-SHA regression and independent review remain OPEN. B2F NOT SEALED; B2G BLOCKED.  
**Rule:** Evidence state, implementation state and owner acceptance are separate. No gate is passed by activity count or a green build alone.

| Gate | Required evidence | Current status | Reason / next action |
|---|---|---|---|
| G-01 Scope and authority population | Approved in-scope source universe; 268/145/62 reconciliation; exclusions and denominator | PARTIAL / FAIL FOR COMPLETENESS CLAIM | Independent source-universe discovery is not complete; original crosswalk missing |
| G-02 Canonical source identity | Authority ↔ host ↔ source route crosswalk with aliases, shared-host and conflicts | FAIL | Historical 214 parser baseline recovered with qualifications; detailed 214/145/62 identity, alias and route crosswalk still incomplete; 13 family + 2 listing decisions, 19 literal old-parser/M5-family differences, seven public-label differences and M5-FA-023 unresolved |
| G-03 Official recruitment-source coverage | Evidence-backed route/disposition for all in-scope bodies and source families | FAIL | 62 assignments reconstructed; only partial reader/source evidence; 83 historical non-parseable hosts need disposition |
| G-04 Reader family correctness | Each applicable route has correct evidence-backed family/profile or explicit non-reader state | PARTIAL | Four WP profiles; 5 custom dispositions (no end-to-end custom reader); NIC 2 uninspected; S3WaaS issues |
| G-05 Pagination and archive completeness | First and later pages, stop conditions, duplicates, errors, declared-total reconciliation | PARTIAL / FAIL FOR GLOBAL COMPLETENESS | WBCSC ASP.NET pagination incomplete; Bankura 42-page discrepancy; Alipurduar conflict; all-family coverage absent |
| G-06 Classification accuracy | Frozen independently labelled real notice sample; per-class precision/recall and FP/FN | FAIL | No representative labelled dataset; real-world accuracy unknown |
| G-07 Exam/recruitment-route inventory | Distinct exam/post/route/cycle records with official source and verified fields | FAIL | 35 existing exam rows, all `source_url=null`; completeness not established |
| G-08 Official syllabus coverage | Official sources mapped by stage/paper/subject/topic, gaps explicit | FAIL | Topics missing from corpus for all 35 records; 17 PASS / 18 PARTIAL stage-subject checks |
| G-09 Stage 1/Stage 2 persistence | Owner-approved contract, actual deployed schema/migrations, permissions and non-production proof | PARTIAL / OPEN | Validation-only migration and SQL integrity/read-back/role matrix passed; real anon PostgREST published/draft filtering and Stage1/Stage2 anon denial passed; fixtures cleaned. Auth-issued student/owner JWT and Stage1/Stage2 service-role REST harness is ready but CI skipped it because protected secret `APEXIA_B2F_VALIDATION_SERVICE_ROLE_KEY` is absent. Owner must add validation-only secret; production compatibility and independent review remain open |
| G-10 Integration and regression | Full suite and relevant M4 checks on exact final candidate SHA; error/boundary tests | PASS — B2F candidate regression/build scope | GitHub Actions run #63 on exact SHA 28ad177ee3085c2582ff835c5f01a9e92e6dec6e: M5 220/220; M4 feeds/vacancy 30/30; Life Engine 189/189; M2B composites 31/31; roles 6/6; npm run build, assert-numbers/perf/R18/gallery/preserved-source, bundle and static route/question-bank checks passed. Real anon PostgREST smoke passed; run #62 separately proved published/draft HTTP filtering. Authenticated JWT/persistence REST job compiled but was skipped because protected service-role secret is absent. PR diff contains no UI/list source changes; prior M4 T12 remains carried forward.
| G-11 Operations and continuity | Approved lifecycle boundary, freshness/error/monitoring/recovery evidence, continuity records | PARTIAL | Candidate CI and durable relay records operate; real anon PostgREST row-filter and persistence denial tests pass. Production cron schedules/triggers are active; deployed Edge Function source matches repo; recent 24-hour logs show feed-fetcher 48/48, mail-lifeline 49/49 and push-lifeline 49/49 HTTP 200 with no warning/error-level function logs. This proves HTTP/runtime response, not end-user delivery. Full live lifecycle, student/owner JWT, service-role persistence REST, backup/restore/rollback and monitoring remain open |
| G-12 Risk disclosure and independence | All gates reported with evidence; unresolved risks and deferred work visible; senior independent review | NOT COMPLETE | Final gate report not produced |
| G-13 Owner acceptance | Explicit owner decision on M5 criteria/exceptions and a separate M5 acceptance record | NOT ACCEPTED | M4 authorization is not M5 acceptance; owner confirmation of O1–O7 pending |

## Acceptance rules

1. Every gate is reported PASS, PARTIAL, FAIL or NOT APPLICABLE with exact evidence and rationale.
2. The final test result must identify the exact candidate commit.
3. Reader tests do not prove source-universe completeness.
4. Exam and syllabus coverage are independent gates from authority/reader coverage.
5. Persistence cannot pass based only on local contracts or repository SQL; the deployed schema and approved contract must be proven.
6. A junior's submission cannot pass a gate without independent senior review.
7. M5 acceptance requires a separate explicit owner decision, recorded durably.
8. M6 cannot start until M5 is accepted and the owner separately authorises it.

## Legacy M5 directive reconciliation

The 23-Nov-2026 M5 A–P execution directive contains additional evidence groups (62-assignment terminal outcomes, archive/live-failure reconciliation, historical titleless/unclassified audits, Stage 1/2 counts, quota/cadence feasibility, break-it matrix, M4 .mjs regressions, T12 evidence and preview smoke tests). These are being mapped to G-02 through G-11 / R2, R6, R7, R8 and R9 in MASTER_ROADMAP.md. They are not silently treated as dropped; nor do they create a unilateral scope change. Any deferral or exception requires explicit owner approval. A branch-preview build pass alone does not pass G-10 or G-11.


**G-01 / R1 update (2026-11-27):** B1.1–B1.6 evidence stages are complete, with a 495-observation ledger, source-route map and identity/alias crosswalk. G-01 remains **NOT PASSED**: PC-B-001 and PC-B-005 remain open, 26 IGOD results are unenumerated, the dynamic Panchayat lower tiers and full PSU census are not established, and the 268/145/62 reconciliation remains a separate B2/CF-M5-07 dependency. No exhaustive recruitment-site coverage is claimed.


## Senior Session 23 — B1 phase seal versus global acceptance gates (2026-11-27)

The owner explicitly authorised sealing B1 after a full B1.1–B1.6 audit. B1 is now **COMPLETE WITH QUALIFICATIONS** as a bounded evidence phase. This does **not** pass G-01: the global source universe remains non-exhaustive, PC-B-001 and PC-B-005 remain open, the 268/145/62 identity reconciliation is still a separate B2/CF-M5-07 dependency, and no exhaustive recruitment-site coverage is claimed. G-02 through G-13 are unchanged. M5 remains NOT ACCEPTED; M6 remains CLOSED. B2 is next but NOT STARTED in Session 23, per owner instruction.


## Session 49 latest R-018 helper verification — 2026-11-29

- New injectable `enforcePublicRateLimit()` unit coverage: missing trusted IP fails closed before RPC; RPC error/throw returns 503; denied bucket returns 429 and stops; shared and heartbeat limits use the expected distinct buckets and 600-second window.
- Push-security runs #66/#67 (`46285352245` / `46285357421`) on `c7d2691...`: **13/13 Deno tests and Edge Function type-check PASS**.
- M5 227 tests, M4 regression and anonymous PostgREST pass on run #76 (`46285357428`); candidate build and Cloudflare preview on `c7d2691...` still IN_PROGRESS at this addendum. No function deployment or DB writes.


## Session 50 additional R-018 integration finding — 2026-11-29

- Source review found `app/push/client.ts` hardcodes the production Supabase Edge Function URL. Enabling the hard-off flag in a validation preview would direct browser requests to production. This is a blocker to hosted validation integration; require explicit environment-specific URL configuration and a fail-closed preview assertion before any enablement. No code changed; production untouched.
