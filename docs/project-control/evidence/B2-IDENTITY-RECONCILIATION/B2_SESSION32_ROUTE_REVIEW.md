# B2 Session 32 — Independent review of Session 31 P4 route captures

**Review date:** 2026-11-28 (Asia/Kolkata)  
**Source capture:** GitHub Actions run 46057763348; immutable capture set on the B2 branch  
**Review method:** inspect all nine captured HTML bodies and extract embedded anchors; independently re-open public official pages where available. This is evidence review only, not route promotion or reader acceptance.

## Scope and integrity boundary

Reviewed the nine HTTP 200 bodies referenced by `B2_ROW_LEVEL_ROUTE_CAPTURE_ADJUDICATION_SESSION31.csv`: M5-FA-017, 035, 040, 046, 055, 057, 058, 059 and 062. The original response files remain unchanged. Embedded links were extracted from the preserved HTML. Public page checks below were performed on 2026-11-28.

No request was made to any route skipped by the Session 31 robots-first runner. No robots policy was bypassed. No route pagination was crawled beyond the pages explicitly opened for this review. No canonical authority, host, alias, assignment, reader family, source route or runtime configuration was changed.

## Row-level independent disposition

| ID | Preserved capture / P4 route | Independent findings | Session 32 disposition |
|---|---|---|---|
| M5-FA-017 | `https://icdsrecruitmentpsbdn.in/notifications.php` | Captured page identifies the Office of the District Magistrate & Collector, Paschim Bardhaman ICDS Cell. It exposes notifications and Worker/Helper application links, but explicitly labels the portal as trial mode and submitted applications as testing only. The live public root and registration page repeat the trial-mode warning. | **DO NOT ACCEPT AS LIVE RECRUITMENT SOURCE.** Keep as trial/test portal evidence only. Requires explicit official operational confirmation and a live non-test recruitment notice before any reconsideration. |
| M5-FA-035 | `https://sudawb.org/Emp-Notice` | Captured body contains an employment notice table and 13 linked PDF attachments; the public page identifies SUDA under the Department of Urban Development & Municipal Affairs, Government of West Bengal. The page labels the list as current-year employment notices and shows municipal/agency engagements. The checked page lists notices with last dates through 10-Apr-2026; no current open deadline was established on 28-Nov-2026. The captured anchors include an Employment Archive link. | **RECRUITMENT/EMPLOYMENT LISTING PROFILE CONFIRMED; LIVE VACANCY NOT CONFIRMED.** Strong route candidate for a source-specific HTML listing profile, subject to item/attachment parsing, employer attribution, archive separation and completeness checks. No reader accepted. |
| M5-FA-040 | `https://wbfdc.com/notification.php` | Captured News & Notification table contains four records, all 2024 GI-registration / honey product / sale-centre information. Public page content corroborates this non-recruitment content. The corporation homepage currently surfaces tender/quotation notices on a separate lane; that does not turn this notification route into a recruitment source. | **NON-RECRUITMENT CORPORATE NOTIFICATION PAGE.** Do not use this route as a recruitment listing. Preserve only as corporate-notice evidence if that content is separately in scope. |
| M5-FA-046 | `https://wbiwd.magicoweb.com/Recruitment_Rules?language=en` | Captured page is titled Recruitment Rules and exposes a departmental navigation tree. The same host home page identifies the Irrigation & Waterways Department, Government of West Bengal, but the host is a vendor-domain subdomain and the captured page contains placeholder/dummy material. No vacancy list or current recruitment notice is present. | **REFERENCE/RULES PAGE ONLY; VENDOR-HOST RELATIONSHIP QUALIFIED.** Do not classify as a job listing or infer an independent government-owned host. Require first-party cross-link/contract/ownership proof and a distinct vacancy route before promotion. |
| M5-FA-055 | `https://www.wbsetcl.in/career.php` | Captured page identifies West Bengal State Electricity Transmission Company Limited as a Government of West Bengal enterprise. It links to multiple detailed notifications and application routes. Independent current page check confirms REC/2026/04 dated 25-Nov-2026 and a recruitment notification for five post types; its PDF gives online registration from 25-Nov-2026 and deadline 15-Dec-2026. The page also lists other 2026 recruitment and apprentice notices. The exact P4 route uses `www.wbsetcl.in`, while the canonical register host is `wbsetcl.in`; a redirect/canonical alias proof was not captured. | **CURRENT RECRUITMENT LISTING PROFILE CONFIRMED.** Highest-confidence live recruitment candidate in this batch. Keep `www` route host distinct pending redirect/canonical/official-link proof; review notification PDFs, application destination, cycle/status extraction and pagination before reader acceptance. |
| M5-FA-057 | `https://www.wbsidcl.in/index.php/others/downloads/notice-circular` | Captured Notice/Circular route is a mixed corporate notice register dominated by tenders, RFPs and administrative notices; its HTML exposes pages `?start=10` and `?start=20` plus Next/End controls (three-page pagination). A separate first-party Recruitment route exists at `https://www.wbsidcl.in/index.php/recruitment`; it contains an October 2026 contractual engagement notice for retired Government officers, with application deadline 04-Nov-2026 (already passed at review date). | **P4 ROUTE IS NOT THE RECRUITMENT ROUTE.** Preserve the P4 notice-circular route as mixed notice/tender content. Record the separate recruitment path as a route lead only; it is an official recruitment page but the captured 2026 notice is closed. Do not silently replace the P4 route or accept a reader. |
| M5-FA-058 | `https://wbstcb.bank.in/pages/audited_financial_results_of_wbscb` | Captured route is an audited-financial-results page, not recruitment. The bank has a separate official Notices section; the current notices listing includes an old June-2024 Cooperative Intern notice, while the recent notices are auction/financial/circular content. | **NON-RECRUITMENT FINANCIAL PAGE.** Keep P4 route non-recruitment. The separate Notices page is a possible mixed-notice lead, not proof of a current recruitment listing or reader. |
| M5-FA-059 | `https://wbtdcc.org/WBTDCC/Page/notice` | Captured notice board is a mixed statutory-corporation notice table. It includes a January-2026 contractual Junior Engineer notice, a February-2026 System Administrator final merit-list notice, and a July-2026 cancellation of the contractual Junior Engineer engagement; recent entries are tenders/administrative matters. The current public page confirms the cancellation and no current open vacancy was established. | **MIXED NOTICE BOARD WITH HISTORICAL RECRUITMENT RECORDS; NO LIVE VACANCY CONFIRMED.** Preserve as a mixed notice route. A job-specific extractor would need notice-type classification, cancellation/closure handling and cycle-aware history. No current vacancy acceptance. |
| M5-FA-062 | `https://www.westbengalssc.com/otr/recruitment/` (captured root/cycle-linked route) | Captured body identifies WBSSC and includes 2025 SLST Assistant Teacher and Non-Teaching Staff cycles, current-cycle notice links and an explicit referral to the old site for 2nd SLST(AT), 2025 information. Independent current route check confirms separate candidate portals and the old-site instruction; cycle-specific old-site vacancy PDFs remain linked. | **RECRUITMENT LANDING / CYCLE-NOTICE PROFILE CONFIRMED.** Keep current and legacy cycle routes distinct; do not collapse old-site cycle notices into the new portal host or infer that every cycle is open. Reader acceptance requires cycle-aware URL and notice-link handling, and explicit current/open/closed status. |

## Cross-cutting technical findings

1. **Nine captures do not equal nine readers.** Only two pages (SUDA and WBSETCL) show strong employment-listing content; WBSSC is a recruitment landing/cycle-notice route. Other pages are trial, reference, mixed, or non-recruitment.
2. **Pagination is proven only where observed.** WBSIDCL's Notice/Circular route exposes three pages. No crawl of those pages is represented here. The other routes have not passed a systematic pagination/archive completeness check.
3. **Route and host are separate.** M5-FA-055 uses the `www` host while the canonical row uses the apex host. M5-FA-046 uses a vendor subdomain. Neither relationship is silently normalised.
4. **Notice semantics matter.** Tenders, cancelled engagements, merit lists, trial applications, historical-cycle documents and live vacancies must remain distinct.
5. **No current vacancy claims are inferred from a route's title.** SUDA's last dates are historic by this review date; WBTDCC's relevant JE engagement is explicitly cancelled; WBSTCB's Cooperative Intern item is from 2024; WBSIDCL's 2026 engagement deadline has passed.
6. **No code or canonical data was changed.** This review is an evidence-only continuation of B2.

## Public official pages independently checked on 2026-11-28

- SUDA employment notices: https://sudawb.org/Emp-Notice
- SUDA employment archive: https://sudawb.org/Emp-Archive
- WBSETCL careers: https://www.wbsetcl.in/career.php
- WBSETCL REC/2026/04 notice PDF: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf
- WBSIDCL recruitment: https://www.wbsidcl.in/index.php/recruitment
- WBSIDCL Notice/Circular page 2: https://www.wbsidcl.in/index.php/others/downloads/notice-circular?start=10
- WBSIDCL Notice/Circular page 3: https://www.wbsidcl.in/index.php/others/downloads/notice-circular?start=20
- WBSSC candidate recruitment portal: https://www.westbengalssc.com/otrgrpcd/recruitment/
- WBSSC Assistant Teacher cycle portal: https://www.westbengalssc.com/otr/recruitment/
- WBSTCB notices: https://www.wbstcb.bank.in/notices
- WBFDCL News & Notification: https://wbfdc.com/notification.php
- WBFDCL home (separate tender content): https://wbfdc.com/
- Irrigation & Waterways Department portal: https://wbiwd.magicoweb.com/home
- Paschim Bardhaman ICDS trial portal: https://icdsrecruitmentpsbdn.in/
- WBTDCC notice board: https://wbtdcc.org/WBTDCC/Page/notice

## Remaining actions from this batch

- Obtain and inspect the linked SUDA employment PDFs, establish notice-specific recruiting employer and dates, and determine whether the live-year list has archive/hidden pagination.
- Inspect WBSETCL REC/2026/04 PDF and application endpoint end-to-end, then check for pagination/older-cycle stop conditions and www/apex host relationship.
- Review WBSSC new/old route boundaries and cycle-specific page links without merging the host identities.
- Inspect WBSIDCL recruitment route as a distinct route record; separately test the three-page mixed notice pagination and do not classify tender rows as vacancies.
- Inspect WBTDCC recruitment attachments for cancellation/final-result lifecycle; preserve mixed notice semantics.
- Keep the other four rows (ICDS, WBFDCL, IWD rules, WBSTCB audited results) at their qualified non-reader dispositions.
- Do not modify canonical data or accept any reader until source-specific contract and completeness evidence is sufficient.
