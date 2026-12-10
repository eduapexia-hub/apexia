# Senior Session 443 — B2G-9.3 privacy, security, responsive and accessibility source audit

**Date:** 2026-12-10  
**Milestone:** B2G-9.3  
**Disposition:** IN PROGRESS / NOT ACCEPTED / NOT SEALED  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Live PR head at session start:** `b259c5e5f6a2ba1d78162504561f534370268219`  
**Base:** `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`

## 1. Bootstrap and governing contract
Read Library `ApexjobmasterGPT.md`, current Session 442 seal report, live PR #30 metadata and the canonical `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`. B2G-9.3 is defined as phone-first responsive layouts, navigation, forms, keyboard/screen-reader, contrast, 200% zoom, no-JS fallback, privacy boundaries, safe external links, untrusted content and error disclosure; rank defects and distinguish source review from automated/manual evidence. No production penetration or live external testing without separate approval.

## 2. Source files inspected (read-only)
- `components/OnboardingWizard.tsx` (blob `d12742104f1a223af243e78cd887d41de56cc57e`)
- `app/privacy/page.tsx` (`bdef3d31bc773cbf79c0b606a7026113c24fd612`)
- `components/OwnerGate.tsx` (`d98e2430f589363d0995d68f77549e29d628e381`)
- `app/admin/page.tsx` (`171c417441911cff6cb50ce2ab604506be481250`)
- `components/PushSetup.tsx` (`56776b9a969675b9ee16593eb8643fc44d52461c`)
- `supabase/functions/push-lifeline/index.ts` (`f993a97c81a1eae2534744da4b26915f03d1dc5d`)
- `supabase/functions/push-lifeline/_shared/validation.ts` (`9ee242ba61333122a725d97e32ede3286adafe52`)
- `supabase/step531_push.sql` (`d662c791112d56485e5d2f3f09debd702c93dd6a`)
- `lib/student.ts` (`dcd464b6e90b006a7afca2126e9b28c011d94f31`)
- `public/sw.js` (`f3884875244cd4ba56a4869c7f59fe63d2e0bab3`)
- `public/_headers` (`7cdd926d302f1ef5e706a9ca123df10ac94dfdc3`)
- `supabase/step14_bridge_policies.sql` (`2c50ba5d5e56c591c2fd8e1a345ecdf1db812d72`)

These are exact fetched source blobs on the branch, not runtime or deployed configuration evidence.

## 3. Findings

### F9.3-001 — IP-derived city/region collection, third-party disclosure and retention (P1 privacy; UNVERIFIED)
On onboarding completion for a signed-in user, client code fetches `https://ipapi.co/json/` and upserts `city`/`region` into the Supabase `profiles` row as `signup_city`/`signup_region`. It is described in code as an optional area lookup, but no visible consent/disclosure or opt-out is in the inspected onboarding flow. Privacy policy lists account details, learning activity and basic device/browser information, but does not explicitly name IP-derived approximate location, the IPAPI provider, or profile retention/deletion lifecycle. No provider contract, privacy terms, retention policy or deployed schema confirmation inspected. Do not label compliant/cleared.
**Recommendation:** remove this lookup/storage unless product owner confirms a necessary purpose; otherwise disclose before request, establish consent/choice and minimization, document provider and retention/deletion, and test refusal/timeout/error behavior. Any behavior change is privacy-sensitive and should be separately reviewed.

### F9.3-002 — Admin local PIN is plaintext localStorage and not a security boundary (P1 security; code evidence)
`app/admin/page.tsx` stores PIN as raw `apexia-v1-admin-pin` in localStorage and compares it client-side; sessionStorage `apexia-admin=1` marks unlocked. This is bypassable by a user with browser devtools/script access and vulnerable to local-site-script exposure. Separately, `components/OwnerGate.tsx` requires Supabase owner role before AdminStudio mounts, and its comment correctly says DB/API permission is the security boundary. This means the PIN is an extra UI gate, not owner authentication or protection of privileged backend operations. Existing copy says it “protects this desk on this device” and implies secure owner account protection.
**Recommendation:** remove/deprecate local PIN or change UI wording to explicitly call it a convenience lock only; retain server-enforced owner gate/RLS/Edge-function auth as actual boundary. Review privileged AdminBridge actions and deployed RLS/Edge Function configuration separately. No live security test or hosted RLS inspection performed.

### F9.3-003 — Push subscription deletion and retention lifecycle not surfaced/proven (P1 privacy/security; UNVERIFIED)
`supabase/step531_push.sql` stores browser endpoint, subscription JSON keys, target exam slugs and created/last-seen timestamps in `push_subscriptions`, RLS enabled with no client policies and writes intended only through service-role Edge Function. `push-lifeline/index.ts` has subscribe/update, heartbeat and endpoint+key-matched unsubscribe/delete flows, bounded body, allowlisted push endpoint hosts and hashed rate-limit key. The inspected `PushSetup.tsx` exposes opt-in and “Later”, but no in-app manage/remove subscription action was found in the inspected component. No age-based retention/pruning or deletion-on-account-deletion is evident in the schema/function excerpt. Push delivery modes are explicitly disabled in the inspected function, so this is a subscription registry, not proof of working alert delivery.
**Recommendation:** provide accessible disable/unsubscribe management (also remove browser subscription), document what endpoint/key/targets are retained and why, establish and implement reviewed retention/deletion including abandoned subscriptions/account removal, and test idempotent deletion plus failure states. Do not run live DB tests or migrations without approval.

### F9.3-004 — Privacy policy data-sync and deletion guarantees need route/feature verification (P1 truthfulness/privacy; PARTIAL)
Policy says “Connecting an email syncs this data securely to your account” and data can be viewed/corrected/exported/deleted “at any time from your Dashboard/Settings, or by contacting us”; inspected onboarding sync upserts a subset of profile fields only, while inspected `lib/student.ts` keeps profile, follows, streak, test history, mistakes and progress in localStorage. No account export/delete/settings route was confirmed in the inspected files. This is not enough to conclude deletion/export absent across the entire repo, but the policy promise is unverified and may overstate sync scope or self-service controls.
**Recommendation:** inventory all sync/management routes and actual data categories; align policy wording with implemented sync, retention, export and delete; add verified account deletion/export controls or clearly explain request-based process. Do not delete user data or alter auth/schema.

### F9.3-005 — Push-alert user-facing copy conflicts with server capability (P1 truthfulness/security; confirmed source conflict)
`PushSetup.tsx` advertises “Free phone alerts when your followed exam publishes an update” and “Never miss your exam’s news”; the inspected Edge Function explicitly disables `news`, `reengage`, and `test` delivery (503 `push_delivery_disabled`) and says subscribe/heartbeat/unsubscribe only. It returns success for subscription registration, not alert-delivery readiness. The policy must distinguish stored subscription registration from active alert sending.
**Recommendation:** update prompt text and completion state to say subscription registered, alert sending currently disabled/not yet available; no guarantee of alert delivery. Coordinate with B2G-9.2 narrow reopen if this is confirmed user-facing overclaim; Session 442 already permits narrow reopen on concrete defect.

### F9.3-006 — Responsive/accessibility and no-JS gates not run (P2 QA evidence gap)
The source inspection included onboarding/Admin UI and common legal page but did not run static test suites, axe, Playwright, keyboard/screen-reader, contrast measurements, 200% zoom, 320px viewport, Android physical device or no-JS checks. No accessibility conformance or responsive pass is claimed.
**Recommendation:** exact-candidate checks at 320/360/390px and 200% zoom; keyboard-only focus/order/escape/submit/error/status; screen-reader labels/live announcements; contrast audit; no-JS route behavior; external-link target/rel; safe handling of untrusted titles and error messages. Run automated suites only in a clean exact checkout when runtime is available.

### F9.3-007 — Error/status disclosure and owner boundary (P2 QA/security; source-level)
OwnerGate correctly reports auth/profile verification unavailable vs denied and requires role owner. PushSetup distinguishes alert-service failure from page connectivity and reports heartbeat independently. Push function limits body to 8KiB, restricts endpoint hosts, checks Origin and validates subscription fields; however production configuration, auth, logs/retention, RLS and deployed function version are not confirmed. Admin UI exposes detailed live bridge/publish messaging; backend protection relies on actual RLS/service-role isolation, not interface gating.
**Recommendation:** review log minimization/error disclosure, deployed auth/RLS and rate-limit RPC security; keep secret values out of client/logs; verify no service-role material is bundled. Source review only; no live probing.

## 4. Severity disposition / immediate next
- P1 privacy/security/truthfulness findings F9.3-001 through F9.3-005 require remediation or explicit owner disposition before 9.3 acceptance.
- P2 QA evidence findings F9.3-006/007 require exact-candidate automated/manual validation or documented limitation and independent review.
- No application code, policy, SQL, DB, auth/RLS, secret, production or deployment changes made in Session 443.
- B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 exact-SHA validation and 9.5 independent review remain later.
- Owner decision is not requested for this read-only audit; any proposed privacy-data collection removal, auth/RLS/schema change, live test or deployment requires a separate approval.

## 5. Next senior action
Prepare a bounded source-level remediation plan for P1 findings with minimal UI/policy changes only where safe and no schema/auth/production action. Start with push alert capability copy and privacy-policy accuracy; route IP-derived geo collection and admin PIN UX to a reviewed owner-safe change proposal; map push subscription deletion UX/retention without touching live records. Then exact-checkout automated/accessibility tests and full surface inventory. Preserve each finding and its status in the blocker register; do not seal 9.3 until gates are evidenced and P1 defects are fixed or owner-dispositioned.
