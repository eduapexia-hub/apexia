# Session 482 — B2G-9.5 owner acceptance and B2G-9.6 product-track disposition

**Date:** 12 December 2026  
**Work items:** `B2G9-5-OWNER-REVIEW-481`, `B2G9-6-PRODUCT-DISPOSITION-482`, `M5-R10-CROSSWALK-482`  
**Repository:** `eduapexia-hub/apexia`  
**PR #32 branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**Exact previously tested application candidate:** `0e2e94ed49c92b41ae6fcd3894a05116edacc236`  
**Integrated CI:** [Actions 48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163), SUCCESS, 6/6 jobs.  
**Owner outcome:** B2G-9.5 ACCEPT WITH EXPLICIT QUALIFICATIONS (D-B2G-038).

## 1. Owner review decision

The owner confirmed review of the B2G-9.5 packet, Session 480 and preceding repository review links, and approved the reviewed work. This is the sole-owner review under D-B2G-037, not an independent peer review. The decision authorizes progression to 9.6 and remaining M5 work; it does not accept M5, authorize M6, or waive any NOT RUN / UNVERIFIED or production-release gate.

## 2. Email requirements — source-confirmed

Read-only source inspection confirms the owner's remembered setup:
- Provider: Brevo, using `https://api.brevo.com/v3/smtp/email`.
- Provider credential name: `BREVO_API_KEY`; function request guard: `APEXIA_FEED_KEY`.
- Owner daily cap: **275 emails/day**.
- Brevo's published Free allowance is 300 email sends/day; 275 leaves 25 sends in reserve.
- Apexia yellow/gold HTML wrapper, pale-yellow background, gold border and brown/gold brand styling are present.
- Source sender identity: Apexia / `edu.apexia@gmail.com`.

Production `mail-lifeline` was inspected read-only as ACTIVE version 4 and contains Brevo, the 275 cap and gold/yellow template. Production v4 was not redeployed. PR #32 candidate contains newer atomic reservation/retry accounting, not deployed. Its stale comment claiming 250/day has been corrected to 275/day, triggering new CI.

No real recipient delivery, Outlook-rendering screenshot or Brevo API request was performed. CI tests use controlled/fake clients and do not prove provider delivery. Owner reports previous Supabase keys deleted/revoked; fresh publishable/server credentials and Edge Function secrets must be provisioned securely before live integration operation. The connector did not expose secret values. No credential values are to be placed in Git, `.env.example`, client bundles or Actions logs. No paid Brevo plan or cap increase is approved.

## 3. Public repository credential containment

At session start, public default branch `.env.example` contained a value matching Supabase's secret-key format. The owner reports the exposed key was deleted/revoked.

Separate security-cleanup draft PR #34 was created:
- Branch `security/remove-exposed-env-example-key-2026-12-12`.
- [PR #34](https://github.com/eduapexia-hub/apexia/pull/34).
- Replaces tracked environment values with non-operational placeholders.
- Does not rewrite history, generate keys or change runtime configuration.

The old credential must remain revoked. Historical Git objects remain; history rewriting is not attempted.

## 4. B2G-9.6 product-track disposition

**TECHNICAL COMPLETE WITH QUALIFICATIONS.** This is a product-track report, not M5 acceptance.

| Area | Evidence-backed result | Qualification |
|---|---|---|
| Integrated regression | Actions 48974218163 SUCCESS, 6/6 jobs | Applies to exact SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; final M5 candidate needs its own relevant validation. |
| Mail/push | Mail 32/32; push 4/4 | Production mail v4/push v3 unchanged; live delivery and fresh credentials unverified. |
| Email design | Yellow/gold Apexia template present in deployed v4 source and PR #32 | Actual Outlook rendering/delivery not tested. |
| Mail quota | Candidate atomic reservation and synthetic PG17 contract pass | Not production migration proof; F9.3-010 blocks production DB/ACL/RPC changes. |
| Jobs API | Nine row-free anonymous probes HTTP 200; restricted negative control HTTP 401 | Reachability is not security acceptance; hostile-path, external users, API contract and full least privilege open. |
| Privacy/data rights | Source changes and review evidence recorded | Historical/provider/backup deletion and operational fulfilment not verified. |
| Device/accessibility | Configured automated tests passed within their scope | Real Android/browser, keyboard, screen reader, contrast, no-JS and 200% zoom remain NOT RUN / UNVERIFIED. |
| PWA/offline | 8.4/8.5/8.6 qualified seals preserved | B2G-8.3 OPEN / NOT SEALED. |
| Syllabus/exam data | Prior B2G-7 records preserved | Denominator completeness not inferred; current 7.2/7.3 decisions and remaining coverage/handoff require R10 mapping. |
| Backup/restore | B2-F evidence history preserved | G-11 DEFERRED / OPEN / NOT SEALED. |

## 5. M5 and M6 status

M5 remains NOT ACCEPTED. R10 must map legacy A–P, B0–B8, R0–R9, G-01…G-13, B2G-5…9, unknowns, qualifications and deferrals. B2G-8.3 remains open. B2-F G-11 remains deferred. F9.3-010 remains a hard production DDL/SQL/ACL/RPC blocker. M6 remains CLOSED / NOT ELIGIBLE until explicit M5 acceptance and separate M6 approval.

## 6. Non-actions and next step

No Brevo request, email/push send, Supabase secret read/write, API-key generation, Edge Function deployment, Cron change, production database operation, data export/deletion, paid service, billing change, PR merge/close, branch rewrite or M5/M6 acceptance occurred.

**Next:** complete the bounded R10 cross-package evidence matrix from existing registers and accepted evidence. Reuse prior baselines and reopen only specific missing or contradictory rows.
