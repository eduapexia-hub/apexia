# Senior Session 50 — B2F live recovery, R-018 candidate verification and validation boundary recheck

**Date/timezone:** 2026-11-29, Asia/Kolkata  
**Role:** Senior project controller / developer  
**Task:** Resume B2F from the Session 49 relay; verify exact live branch/PR/CI/preview and validation database state; continue only within approved non-production scope.  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2f-r018-hardening-2026-11-29`  
**Starting HEAD:** `55d869e2a9186b2cd04783421c39bc5fa543d21d`  
**PR #13:** OPEN / DRAFT / UNMERGED, stacked on PR #12.  
**PR #12:** OPEN / DRAFT / UNMERGED.  
**Ending HEAD:** This session's control-record commit (see GitHub branch head; no application or database change in this session).

## 1. Operating instructions and handover recovered

Read the complete Library copy of `ApexJobMasterGPT.md` (Version 2.0, 136 lines), the session archive README, Session 49 full report, and current state, acceptance gates, blockers, roadmap, work register, decisions and session log. The master protocol requires evidence-led recovery, exact-SHA verification, validation/production separation, explicit approval for destructive or hosted changes, and a new append-only report plus index update each meaningful session.

Session 49's open items were treated as leads, not assumed current facts. No unexplained work was overwritten. No junior task was started because the authoritative queue contained no READY assignment relevant to this B2F closure.

## 2. Live GitHub state independently rechecked

- Branch `senior/b2f-r018-hardening-2026-11-29` HEAD at session start: `55d869e2a9186b2cd04783421c39bc5fa543d21d`.
- PR #13 head matches that SHA; base is `senior/m5-b2f-acceptance-2026-11-29` at `e5214702397edeb8da295342fd034efb7231cd7d`. PR #13 is OPEN, DRAFT, UNMERGED and mergeable.
- PR #12 is OPEN, DRAFT, UNMERGED; head `e5214702397edeb8da295342fd034efb7231cd7d`, based on PR #11's `senior/m5-b2f-supabase-audit-2026-11-29`.
- Latest branch-head M5 workflow run #77 (`46285534736`) completed SUCCESS on exact SHA `55d869e2a9186b2cd04783421c39bc5fa543d21d`: Python M5 reader suite 227/227; anonymous PostgREST checks; candidate build; M4/M3/M2B regression. The authenticated Stage 1/Stage 2 job was intentionally SKIPPED on this R-018 branch to avoid creating more immutable fixtures.
- Latest branch-head push-security workflow run #68 (`46285534751`) completed SUCCESS on exact SHA `55d869e2a9186b2cd04783421c39bc5fa543d21d`; its workflow job and Edge Function type-check completed successfully. Prior run #67 on source commit `c7d2691f6d248f6f66f5fc3663be9025007b8e97` explicitly records 13/13 Deno tests plus Edge Function type-check PASS; subsequent branch-head run #68 also passes.
- Cloudflare check `141418748344` completed SUCCESS on exact SHA `55d869e2a9186b2cd04783421c39bc5fa543d21d`; preview URL: https://fec60eba.apexiawb.pages.dev and branch preview https://senior-b2f-r018-hardening-20.apexiawb.pages.dev. This is a preview only, not production.
- PR description is stale relative to later CI evidence (it still names older run numbers/heads). The branch control records are also stale at Session 49 and need the updates in this report.

## 3. Validation-only Supabase recheck

Project identity was confirmed by the connected Supabase project list:
- Validation: `apexia-b2f-validation`, ref `pvrkpqtajiitmogvorwz`, ACTIVE_HEALTHY, PostgreSQL 17.12.
- Production ref `grpljrehqhauydoxvgwx` was not queried or modified in this session.

Read-only validation checks:
- Migration ledger contains 11 migrations, including `20261129161814_r018_push_rate_limits_validation_20261129`.
- `public.push_rate_limits` exists with RLS enabled.
- No Edge Functions are deployed in the validation project.
- `m5_stage1_cards` contains 3 rows and `m5_stage2_enrichments` contains 3 rows overall.
- Exact-key query for the three pending Session 49 fixture hashes returned 3 matching Stage 1 rows and 3 matching Stage 2 rows.
- `m5_stage1_immutable` and `m5_stage2_append_only` both remain enabled (`tgenabled='O'`).

One initial read-only count query used the wrong column name (`card_sha`) and failed without changing data. Schema inspection established the actual fields `card_sha256` and `stage1_card_sha256`; the corrected read-only query above succeeded. No fixture cleanup, trigger toggle, SQL write, DDL, migration, or function deployment was performed.

**Approval boundary:** The exact three-pair cleanup remains unexecuted. The earlier request was for explicit approval to disable only the two named immutability triggers temporarily, delete only those exact pairs, re-enable both triggers, and verify zero rows plus both enabled. The current broad instruction to continue B2F does not replace that specific destructive-action approval.

## 4. Trusted-IP ingress research

- Current Supabase changelog was checked; relevant 2026 breaking changes include CLI v3 hosted/local command behavior and Data API exposure defaults. No relevant change was found that alters the R-018 design.
- Cloudflare's official HTTP-header documentation states that `CF-Connecting-IP` is sent on Cloudflare-edge-to-origin traffic and describes Worker/subrequest caveats: https://developers.cloudflare.com/fundamentals/reference/http-headers/
- Supabase's official observability documentation confirms API Gateway logs run through Cloudflare and include `cf-connecting-ip`, but the official material retrieved does not explicitly guarantee that hosted Edge Function ingress strips/overwrites a caller-supplied copy before Deno receives it: https://supabase.com/docs/guides/observability/advanced-log-filtering
- Community discussion is not accepted as authoritative ingress proof. The hostile-header echo probe must be run against the validation function endpoint before relying on this header for rate-limit identity.
- Existing code's fail-closed behavior when the header is missing remains appropriate. Do not fall back to caller-controlled XFF/X-Real-IP.

No Edge Function was deployed or invoked. A validation endpoint probe would be an external hosted action and requires separate explicit approval under the master protocol.

## 5. Gate status after recheck

- **R-018 code/security candidate:** CI PASS on current branch head; 13-test/type-check evidence exists on the immediately preceding code-bearing SHA and current head security workflow passes. The application feature flag remains hard-off.
- **R-018 database dependency:** validation-only migration/ACL/concurrency evidence remains PASS; no function deployed.
- **G-09:** prior Auth-issued JWT/PostgREST integration passed, but this new run's three exact immutable fixture pairs remain in validation. Current cleanup state is therefore not clean; G-09 closure for this rerun remains blocked pending approval and verification.
- **G-10:** latest exact branch-head M5/M4/candidate-build workflow passes on `55d869e2a9186b2cd04783421c39bc5fa543d21d` (run #77); security workflow run #68 also passes. Authenticated Stage1/Stage2 job is intentionally skipped on this branch.
- **G-11:** PARTIAL / OPEN. Trusted encrypted backup and isolated PostgreSQL 17 restore/rollback still require a trusted computer/operator; external consumer inventory, lifecycle/monitoring and consented real student-delivery evidence remain incomplete. Runtime/cron success is not delivery proof.
- **G-12:** COMPLETE only for the independent risk-report deliverable.
- **G-13:** NOT ACCEPTED. The exact authoritative O1–O7 checklist is not present in the accessible repository records; do not invent the wording or self-accept.
- **Overall:** B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; M6 CLOSED. No production change, merge or deployment.

## 6. Work performed

Read-only recovery and verification only. No application source, tests, migrations, database rows, triggers, Edge Functions, secrets, production settings, PR merge state or deployment configuration were changed. This report and the related project-control/index updates are documentation-only.

## 7. Next actions and prerequisites

1. Obtain the owner's explicit approval for the exact three-pair validation-only fixture cleanup. Then perform the narrowly guarded transaction and independently verify 0/0 rows and both triggers enabled.
2. Obtain separate explicit approval for a validation-only Edge Function deployment and hostile `CF-Connecting-IP` spoofing probe. Verify the function's observed header is the actual client address, never the forged value; otherwise keep rate limiting disabled/fail-closed and redesign.
3. Complete hosted/mock function integration for RPC failure, missing IP, subscription ownership, subscribe conflict, heartbeat, unsubscribe, CORS and outbound endpoint revalidation. Keep `R018_PUSH_ENABLED=false` until these pass.
4. Complete G-11 backup/restore with the trusted-computer runbook, external consumer inventory, monitoring/lifecycle and a consented real delivery test.
5. Locate the authoritative O1–O7 checklist and obtain explicit owner decisions. Only then prepare the separate M5 acceptance decision and final B2F seal review.
6. Keep PR #12/#13 draft and unmerged; do not begin B2G until B2F is genuinely sealed.

**Handover:** Resume from the final branch head containing this report and control-record update. Production project `grpljrehqhauydoxvgwx` remains untouched.


## 8. Additional R-018 integration finding from source review

- Inspected the actual candidate Edge Function, security helper/tests, browser client and hard-off config.
- **New integration blocker:** `app/push/client.ts` hardcodes `PUSH_FN` to the production Supabase project URL (`grpljrehqhauydoxvgwx`). Therefore, if `R018_PUSH_ENABLED` were enabled in a validation/preview build, the subscribe/heartbeat/unsubscribe browser requests would target production rather than `apexia-b2f-validation`. This has not been exercised because the feature flag remains `false`.
- Do not enable the flag or deploy the UI. Before validation integration, make the function URL environment-selectable with an explicit validation value in preview and a separately verified production value; do not rely on an implicit production fallback. Add build/runtime assertions proving the validation preview cannot target production.
- This is a source-review finding only; no code was changed. It joins the existing hosted integration and trusted-ingress blockers.

## 9. Final handover addendum

The exact branch code SHA verified in CI was `55d869e2a9186b2cd04783421c39bc5fa543d21d`; Session 50 documentation/control commits followed. The branch is documentation-only ahead of that code SHA. B2F remains NOT SEALED; B2G BLOCKED; production untouched.
