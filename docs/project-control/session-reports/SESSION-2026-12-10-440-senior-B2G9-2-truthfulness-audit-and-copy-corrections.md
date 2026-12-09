# Senior Session 440 — B2G-9.2 truthfulness audit and copy corrections

Date: 2026-12-10  
Workstream: B2G-9.2 — User-facing truthfulness and content-state audit  
Branch: `senior/b2g92-truthfulness-audit-2026-12-10`  
PR #30: OPEN / DRAFT / UNMERGED; stacked on B2G-9.1 relay branch. Latest reconciled pre-report branch SHA `98d9a7468ca12917575cedc61c594c82dcaaa9fe`; compare to PR base `47bab1fa22110675b8a7b606d8c0b65943d19d17`: 33 commits ahead / 0 behind, 14 changed files (3 app copy files, assertion script, package command, and project-control/report docs only). No canonical/generated/data/DB/production changes.  
Base: B2G-9.1 relay branch `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`  
Scope: audit user-facing claims against implementation; make narrow source-copy corrections and add a deterministic source assertion. No production/runtime claims.

## Relay and controls

Reviewed the Session 439 handover, B2G-9.0 surface and state inventory, B2G-9 master blueprint §9.2, current project-control records, and live source in `components/TestPlayer.tsx`, `components/OnboardingWizard.tsx`, `app/tests/page.tsx`, `lib/student.ts` and `app/dashboard/page.tsx`.

B2G-9.1 remains owner-accepted sealed with qualifications; not reopened. B2G-8.3 remains separately in progress/not sealed; 8.4–8.6 not reopened. B2-F G-11 deferred; M5 not accepted; M6 closed. No production, database/schema/auth/RLS, secrets, billing, deployment, merge, or PR close actions.

## Findings and corrections

### F-9.2-01 — Mock test claimed answer auto-save (HIGH truthfulness)

**Before:** Start-test rules said “Your answers auto-save as you tap. Do not refresh during the test.”  
**Source reality:** component state holds in-progress answer selection; the current implementation does not persist unfinished answers to browser storage. Test result/history is written to localStorage after submission. Moving between questions without using Save & Next / Mark for Review & Next can leave the current selection pending. Refresh/leave can lose unfinished work.  
**Correction:** Start-test rules now explain session-only answer holding, the save/advance controls, lack of device-storage persistence, and risk of losing unfinished work. No persistence feature was invented or added.

### F-9.2-02 — Onboarding overpromised exam-update completeness (MEDIUM)

**Before:** “nothing irrelevant, nothing missed” implied complete alert/deadline coverage.  
**Source reality:** target selection filters/personalizes supported surfaces; it cannot guarantee all updates are detected.  
**Correction:** wording now describes personalization and explicitly states it does not guarantee every update is detected.

### F-9.2-03 — Email-alert controls implied active delivery and guaranteed service (HIGH truthfulness)

**Before:** onboarding suggested alerts could email on every important publication, promised “No spam, ever” and one-tap unsubscribe, and said the alerts would switch on with the Email Lifeline sprint.  
**Source reality:** inspected component stores user preferences and profile sync state; live delivery, delivery guarantees and unsubscribe operation were not established by this code path.  
**Correction:** copy now labels these as saved preferences, says delivery is not active yet, and avoids guarantees about service/frequency/unsubscribe. Preference descriptions are phrased as future supported behavior.

### F-9.2-04 — IP-derived signup city/region data needs privacy/security review (ESCALATED, NOT FIXED)

**Observed:** signed-in onboarding optionally calls `https://ipapi.co/json/` with a 2.5-second abort, then sends returned city/region to the Supabase profile upsert. Failure is swallowed and profile sync continues.  
**Disposition:** no location lookup removal, consent/UI change, policy assertion, vendor-retention claim or endpoint change in this session. Carry to B2G-9.3 privacy/security QA: data minimization, user disclosure/consent, third-party request behavior, retention, purpose and deletion mapping. Do not claim this is privacy-cleared.

## Implementation

- `components/TestPlayer.tsx`: correct persistence disclosure.
- `components/OnboardingWizard.tsx`: qualify update completeness and email-alert delivery claims.\n- `app/tests/page.tsx`: qualify real-exam equivalence and disclose local-only test history.
- `scripts/assert-b2g92-truthfulness.mjs`: deterministic source assertions for the corrected disclosures and absence of the identified false copy.
- `package.json`: add `check:b2g92-truthfulness` command.

## Validation

- Source reviewed via GitHub file fetch at the new B2G-9.2 branch. PR #30 metadata confirms OPEN / DRAFT / UNMERGED, base B2G-9.1 branch, head SHA `98d9a7468ca12917575cedc61c594c82dcaaa9fe`.
- The ten assertions were evaluated against fetched exact-branch source files via V8 and **all 10 PASS**. GitHub compare confirms only the intended three UI-copy files, test assertion, package script and project-control/session documentation changed. The repository Node script itself has not been executed in a full checkout/runtime.
- TypeScript, full build, generated outputs, browser/device behavior, email service, Supabase runtime, and privacy/security review are **NOT RUN / NOT PROVEN**.
- No GitHub Actions workflow dispatched; no billing/quota risk incurred.
- No canonical data, frozen artifacts, generated Jobs/Life outputs or database records changed.

## Exit disposition

**B2G-9.2: IN PROGRESS / NOT SEALED.** Five bounded user-facing truthfulness copy corrections are implemented and a source assertion is added; the privacy escalation remains open, full app-wide claim audit and exact-candidate validation remain pending. Do not promote this bounded increment to complete.

## Next

1. Continue inventory-driven claim audit across source/freshness/officialness/exhaustiveness, saved state, syllabus coverage, vacancy relationships, offline status, profile sync, alert delivery, and content states.
2. Review exact source changes and run the new script in a permitted exact checkout; then TypeScript/build and relevant regressions within existing zero-cost boundaries.
3. Prepare B2G-9.2 exit matrix with critical-claim coverage, unresolved findings and manual/runtime qualifications.
4. Route IP lookup, admin PIN boundary and push subscription retention/deletion to B2G-9.3; avoid fixing privacy/security design in the truthfulness-only scope without its gate.
5. Keep 9.3–9.6 sequential and do not loop back into sealed 9.1/8.4–8.6.
