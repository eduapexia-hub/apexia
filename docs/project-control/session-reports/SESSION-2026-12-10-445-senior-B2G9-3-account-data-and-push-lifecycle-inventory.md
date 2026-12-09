

## Addendum — contact/data-rights channel (exact-head source read)

Inspected `app/contact/page.tsx` at blob `194a7e6b457b5ea54538743490db8c2284cbc6ed`. The page says its in-app Help/Contact form is “arriving with the student account sync” and that an official email will be published at launch. Thus no operational contact/request channel is evidenced by this page. F9.3-004 is stronger than merely “not verified”: the inspected page itself describes the form/email as future work. The policy must not rely on a contact fallback until a monitored channel and handling process are implemented.
# Senior Session 445 — B2G-9.3 account-data and push-lifecycle inventory (2026-12-10)

**Disposition:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED  
**B2G-9.2:** narrowly reopened for F9.3-005 only; D-B2G-035 qualified seal otherwise preserved  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Starting exact head:** `1eb2493c2daff3c2dfe4e77e88d78d91c3dec3a5`  
**Role:** Sole Senior / project controller  
**Work type:** read-only repository/source inventory; documentation and control-centre updates only

## 1. Instruction and continuity recovered

Read Library `ApexjobmasterGPT.md` in full (v2.0, 136 lines). Followed its requirements for live repository verification, evidence-qualified status, no unsupported acceptance claims, project-control updates and a new indexed session report. Recovered Session 443 and 444 reports, archive README, current state, roadmap, blockers, acceptance gates, work register and PR #30 metadata.

## 2. Live repository state

- Repository: `eduapexia-hub/apexia`.
- PR #30: OPEN, DRAFT, UNMERGED; branch `senior/b2g92-truthfulness-audit-2026-12-10`; base `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`; exact head at session start `1eb2493c2daff3c2dfe4e77e88d78d91c3dec3a5`.
- PR #29 (B2G-8 relay): OPEN, DRAFT, UNMERGED; branch `senior/b2g8-relay-recovery-2026-12-09`; head `94d05271779181fb623d51b2fe496c57824f194b`.
- B2G-8.3 remains IN PROGRESS / NOT SEALED despite implementation CI success at `68f777ae3408251a1d2126993bf301fa3c16569e`; release-wide atomicity, quota eviction/retry, post-write read-back, physical device/browser, compressed-size/storage and production trust gates remain open. B2G-8.4/8.5/8.6 remain owner-sealed with qualifications.
- B2G-9.3 remains the active continuation from Session 444. F9.3-005 copy is source-corrected; assertion code is authored but not executed. F9.3-001..004 and F9.3-006..007 remain open/unverified.
- B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## 3. Investigation and findings

Performed exact-head source reads of onboarding, login, dashboard, student storage, learning progress, privacy policy, admin PIN, OwnerGate, push setup, push Edge Function, push SQL, onboarding/student SQL and base schema. Inspected the complete `app/` route directory listing.

The complete source inventory and owner decision options are recorded in:
`docs/b2g/B2G-9.3_ACCOUNT_DATA_AND_PRIVACY_LIFECYCLE_INVENTORY_SESSION445_2026-12-10.md`.

Key findings:
- Local browser store includes profile, follows, study-day streak, test history, mistakes and lesson-progress state. Legacy keys/backups are intentionally retained; no comprehensive user export/delete control was found in inspected student modules.
- Login's email magic-link request does not itself merge local data. Onboarding writes a limited profile subset to `profiles`; no local progress/history/follows-to-table sync was evidenced in inspected modules.
- Schema source contains `lesson_progress`, `attempts`, `follows` and own-row RLS policies, but schema presence is not proof of deployment or application use.
- Signed-in onboarding calls IPAPI and stores returned city/region plus optional self-selected district. No visible pre-request consent/choice was found. Provider contract, retention and deployed behavior remain unverified.
- Push subscription table stores endpoint and keys, targets and timestamps but is not keyed to auth user in inspected migration. Edge Function supports matched unsubscribe/delete; PushSetup does not expose an in-app removal path. No age pruning/account-delete cleanup was found in inspected sources.
- Privacy policy promises broad sync and Dashboard/Settings export/delete. Route inventory has no Settings route; inspected Dashboard has no export/delete controls. Contact route exists, but no complete request workflow was verified.
- Admin PIN is plaintext localStorage and sessionStorage controls only a client-side UI lock. OwnerGate separately checks authenticated profile role. PIN must not be described as the security boundary.

Session 444's F9.3-005 correction remains present: PushSetup distinguishes subscription registration from disabled delivery. Exact-source meta-check was reported 17/17 PASS in Session 444; the repository Node guard, TS/build/runtime remain NOT RUN.

## 4. Owner-safe recommendations and approval boundaries

No privacy-sensitive behavior or security boundary was changed. The broad standing authorization to continue development does not substitute for a decision on the specific collection/auth/data-retention choices below.

1. Recommended default: remove the IPAPI city/region request and stop writing `signup_city`/`signup_region`; keep optional self-selected district only if its purpose is confirmed. Alternative is explicit pre-request choice, provider disclosure, minimization, retention/deletion and refusal/error design.
2. Admin PIN: minimum safe correction is copy that calls it a convenience-only local lock and states that server-side owner authorization/RLS is the security boundary. Removing it or changing auth/RLS requires separate scope.
3. Push: propose user-visible disable/remove control using existing matched unsubscribe operation plus browser subscription unsubscribe; separately define retention/pruning. No schema or live records touched.
4. Data rights: choose real export/delete workflows or a precise contact-request process; verify all linked/unlinked data before any deletion.

## 5. Exact work performed

- Read-only source and route inventory; no app/test/SQL/DB/auth/RLS/secret/production changes.
- Drafted detailed inventory and owner decision packet (linked above).
- Updated project-control state, roadmap, blockers, acceptance gates, work register, evidence index/session log and archive README; created this report and indexed it.
- No tests, Node script, TypeScript, build, browser, device, screen-reader, contrast, no-JS, live HTTP/push, database, Actions or deployment operation was run.

## 6. Evidence status

| Area | Status |
|---|---|
| Source identity and branch/PR state | VERIFIED by GitHub connector at session start |
| Local vs account data map | PARTIALLY VERIFIED — inspected modules only |
| IPAPI source behavior | VERIFIED IN SOURCE; consent/provider/retention/deployed state UNVERIFIED |
| Admin PIN behavior | VERIFIED IN SOURCE; deployed owner/RLS boundary UNVERIFIED |
| Push registry/unsubscribe contract | VERIFIED IN SOURCE; UI lifecycle and retention PARTIAL/OPEN |
| Privacy policy export/delete promises | CONTRADICTED by inspected route/UI inventory; contact request workflow UNVERIFIED |
| F9.3-005 correction | SOURCE COPY REMEDIATED; assertions authored; repository script/runtime NOT RUN |
| Responsive/accessibility/device | NOT RUN |
| External independent review | NOT PERFORMED |

## 7. Next action for Session 446

Obtain owner disposition on IP-derived location collection and Admin PIN treatment. Then continue the remaining route/contact request audit and implement only the approved minimal copy/UX changes. Add targeted assertions; run exact-candidate validation in a no-cost approved environment; perform manual responsive/accessibility checks. Preserve the P1/P2 findings and do not seal B2G-9.3 until evidence and owner acceptance gates are satisfied.

## 8. Boundaries preserved

No DB/schema/migration/live data, auth/RLS, secrets, billing, production, Cloudflare, deployment, Actions dispatch, PR merge/close, branch rewrite, or B2-F G-11 change. PR #30 and PR #29 remain open/draft/unmerged. No independent review is claimed.
