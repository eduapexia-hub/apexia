# Senior Session 390 — B2G-9.0 client state, persistence and PWA boundary inventory (2026-12-09)

## Scope
Read-only source inspection of the dashboard, onboarding, student store, lesson progress, test player, language preference, push setup and live feed. Created `docs/b2g/B2G-9.0_CLIENT_STATE_AND_PERSISTENCE_INVENTORY_SESSION390_2026-12-09.csv` with 12 state surfaces. No source code, user data, remote database or service was changed or called.

## Verified storage and sync boundaries
- **Profile:** `lib/student.ts` stores `apexia-v1-profile` in localStorage. `OnboardingWizard` attempts a Supabase `profiles` upsert only when a signed-in user is available; local save occurs first and UI differentiates synced, local-only and failed-sync states.
- **Followed exams:** `apexia-v1-follows` in localStorage; onboarding also includes chosen targets in profile upsert. Push setup reads profile targets/follows for subscription payload. No independent durable follow-sync flow was established in this inspection.
- **Study days/streak:** `apexia-v1-study-days` localStorage, capped to 400 dates.
- **Lesson progress:** `apexia-learn-*`, `apexia-learn-last`, legacy `apexia-done-*` and backup keys in localStorage. `learnProgress.ts` differentiates opening from finished results and retains legacy records; no account sync identified.
- **Mistake notebook:** `apexia-v1-mistakes` localStorage, capped at 100; no account sync identified.
- **Test history:** `apexia-v1-test-history` and legacy `apexia-test-history` localStorage; result history is written after submission, not before.
- **In-progress test answers — candidate truthfulness defect:** `TestPlayer` copy says “Your answers auto-save as you tap. Do not refresh during the test.” The inspected implementation holds `ans` / `pendingSel` in component state; the only observed localStorage write in the component is test history after submission. No per-answer persistence was found in this component. Treat as a B2G-9.2 truthfulness/behaviour audit finding requiring a complete consumer/runtime check; do not silently change copy or behavior in this inventory-only phase.
- **Language:** `apexia-v1-lang` localStorage; device-local preference.
- **Push prompt dismissal:** `apexia-push-dismiss` localStorage timestamp; prompt suppression window is 10 days.
- **Push subscription:** browser PushManager subscription is POSTed with target IDs to the Supabase `push-lifeline` function. Server retention, deletion and account association semantics were not reviewed.
- **LiveBoard snapshot:** `apexia-liveboard` in sessionStorage; accepted only while younger than 60 seconds. UI explicitly describes it as a short-lived tab snapshot, not an offline-saved copy. It is separate from service-worker Cache Storage.
- **Jobs search:** search index is fetched on first input and held in JS memory in the inspected source; no persistent browser key observed.

## Privacy and architecture qualifications
- Local browser storage is device/browser-profile scoped, not cross-device persistence. No account sync was identified for study history, lesson progress, mistake notebook, language, push-prompt dismissal or LiveBoard snapshot.
- The onboarding flow makes an optional third-party `ipapi.co/json` request for city/region when signed in and attempting profile sync. This is an inventory observation; data handling/consent review remains open.
- Public Supabase publishable-key client and push function URL are application configuration, not evidence of authorization or retention policy. No secrets were accessed.
- Current service worker remains network-only; no Cache Storage content reads/writes. SessionStorage LiveBoard data must not be described as offline content.

## Durable artifact
`docs/b2g/B2G-9.0_CLIENT_STATE_AND_PERSISTENCE_INVENTORY_SESSION390_2026-12-09.csv` lists 12 state surfaces, source paths, storage layer/key, retention scope, sync evidence, consumer and qualifications.

## Remaining B2G-9.0 work
- Validate storage inventory against all storage API occurrences across the complete app/component/lib source tree, including test players, lesson components, admin and notification settings.
- Map every read/write caller and deletion/reset path; document account sync, local-only, browser-managed and session-only state distinctly.
- Review saved/favourite/desk/dashboard/notification navigation links and whether their labels imply persistence beyond the device.
- Trace privacy policy and consent disclosures to the actual profile, location, push and local-storage behavior.
- Finish dynamic page/sitemap/build-output reconciliation, detail source/freshness/learning links, shared component consumers, orphaned routes and test-owner assignments.
- Route the TestPlayer “auto-save” copy discrepancy into B2G-9.2 truthfulness/state audit for explicit disposition; no fix made here.

## Disposition
B2G-9.0 remains **IN PROGRESS — INVENTORY PARTIAL**. The 12-row state/persistence inventory is source evidence, not a privacy/security or runtime acceptance. B2G-9.1 remains gated. B2G-8.6 qualified seal D-B2G-030 unchanged; B2G-8 overall and M5 NOT ACCEPTED; B2-F G-11 DEFERRED; M6 ineligible.
