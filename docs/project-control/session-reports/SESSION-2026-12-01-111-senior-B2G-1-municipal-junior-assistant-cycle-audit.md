# Senior Session 111 — WBMSC Junior Assistant cycle audit
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `4bf034c0fa4284e557930ee5dd3b1aa791697401`  
**PR #15:** Open / draft / unmerged at start; no merge.

## Research and findings
### Advt. 1 of 2022 — Junior Assistant under KMC
A two-page issuer-authored WBMSC advertisement copy dated 14-03-2022 identifies 21 Junior Assistant vacancies under Kolkata Municipal Corporation, requires Higher Secondary (with a Madhyamik-only qualification/age proviso for certain reserved/ex-serviceman cases) and lists working knowledge of computer applications as desirable. It explicitly states: “The method of recruitment and Syllabus will be notified later on” on the WBMSC website. Therefore, the canonical `municipal-ja` generic Written Exam + Typing Test and GK/English/Arithmetic cannot be assigned to this 2022 cycle from the advertisement. Copy: https://fr.scribd.com/document/567674692/emp-notice-wbmsc-web-03-direct-i-dated-14032022. The document is issuer-authored but third-party hosted; first-party original not recovered.

### Advt. 15/2024 — Junior Assistant under KMC
Secondary reporting identifies a separate 200-post KMC Junior Assistant cycle, Advertisement 15/2024, with written tests held on 03, 17 and 24 February 2024; it describes the test as offline MCQ. Source: https://jobsandhan.com/mscwb-junior-assistant-answer-key/. This is secondary reporting, not a first-party scheme/notice. It does not establish a typing test or complete syllabus/marks. Do not treat it as confirmation of the 2022 cycle or infer a typing stage.

### Implications for canonical record
Current `municipal-ja` label is “Junior Assistant / LDC (Municipalities)”, stage “Written Exam, Typing Test”, subjects “General Knowledge, English, Arithmetic”, post “Clerk under Municipalities”. Available evidence points to KMC-specific Junior Assistant cycles, not a universal municipal LDC template. 2022 explicitly defers method/syllabus; 2024 has a written MCQ cycle but the secondary source does not verify typing or complete syllabus. The current generic record needs cycle identity and scope review; no canonical patch applied.

## Source-host status
The WBMSC advertisement copy is hosted on Scribd; direct first-party legacy host mscwb.org previously returned HTTP 406. Search surfaced a current WBMSC government-domain recruitment-notice index, but the page could not be retrieved to establish original historical PDFs. Do not assign third-party URL as canonical source_url.

## Actions / non-actions
- Added documentation-only finding and candidate correction.
- No canonical JSON/CSV, generated exports, application code, database/schema, production, security/RLS, deployment, billing, Actions, secrets or PR merge.
- No runtime tests or owner Termux validation.

## Next work
Continue F03 across remaining unreviewed rows; recover first-party WBMSC notices and subsequent schemes for 2022/2024 Junior Assistant; distinguish KMC Junior Assistant from district/municipal LDC recruitment. Continue F07 and all other B2G-1 evidence/acceptance gates.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 open/unmerged.
