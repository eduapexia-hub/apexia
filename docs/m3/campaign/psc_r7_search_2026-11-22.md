# R7 checkpoint — PSC archive, search route (2026-11-22)

Route: site-restricted web search (`site:psc.wb.gov.in`) to find notices beyond page 1, then the fetch tool on the PDF URLs found.
Why: the `whats_new.jsp` list returns page 1 for every paging parameter (see R6 correction), so it cannot reach pages 2–256. Direct access from the sandbox (curl, Chromium) times out on the same egress; not a separate method.
Not used: residential or proxy routes, CAPTCHA, certificate bypass.

## Per exam (12 PSC-served records)
| # | Exam | What was found | Read this run | Status |
|---|---|---|---|---|
| 1 | clerkship | Advt 12/2024 (earlier run); announcement 26.10.2026 extending closing to 1 Nov 2026 | (earlier run) | RULE-BACKED (age CONFLICTING); window CLOSED |
| 2 | misc-services | Advt 13/2024 in three versions: (a) 25.04.2026 detailed advertisement: "not more than 39 years as on 01.01.2024 (born not earlier than 02.01.1985 and not later than 01.01.2004)"; (b) 20.05.2026 announcement: upper limit extended "up to 44 years as on 01.01.2024"; (c) 20.05.2026 detailed advertisement (rule source): 44 years, born not earlier than 02.01.1980 | (a) chunk 0; (b), (c) earlier run | RULE-BACKED; age CONFLICTING (see below) |
| 3 | wbcs | Advt 08/2024 detailed advertisement (`Ad_20251114122448_Advertisement_2024_Final.pdf`, 14.11.2025). CORRECTED 22 Nov 2026: the application closing date is 17 Dec 2025 (final reported deadline, senior-developer review); the 19–23 Dec 2025 text in the search-retrieved notice is an editing/certificate-upload period and is not the closing date. Earlier wording "closing extended from 9 Dec 2025 to 23 Dec 2025" (announcement 05.12.2025). | fetch FAILED twice | Window: closed on 23 Dec 2025 unless a later extension exists (not found). Age and qualification: NOT ACCESSIBLE this run |
| 4 | judicial-service | WBJS 9/2024 final programme and announcement (7 Nov 2026), earlier run | (earlier run) | NOT PUBLISHED as criteria source (indicative only in rule set) |
| 5 | audit-accounts | Indicative Advt 9/2025 only (earlier run) | (earlier run) | NOT PUBLISHED |
| 6 | icds-supervisor | ICDS 08/2019 results only (earlier run) | (earlier run) | CANNOT BE DETERMINED |
| 7 | fire-operator | Advt 15/2018 result lists (04.03.2024 recommendation; 05.03.2020 PMT schedule). Historical. | search snippet only | CANNOT BE DETERMINED for a current advertisement (none found) |
| 8 | kps | No KPS recruitment notice found (search returned police Sub-Inspector departmental results only) | — | CANNOT BE DETERMINED |
| 9 | mvi | Indicative Advt 17/2024 (Motor Vehicles Inspector, Non-Technical, 27.12.2024) and 18/2024 (Technical, 31.12.2024). Indicative: no criteria. | search snippet only | NOT PUBLISHED (detailed advertisement not found) |
| 10 | sae-psc | AE (Civil) Advt 13/2020 and AE (M&E) Advt 15/2022 (window 06–27 Dec 2022, closed). No SAE 2024+ notice found. | search snippet only | CANNOT BE DETERMINED |
| 11 | food-si | Advt 04/2023 (dated 22.08.2023; SI, Food & Supplies Grade-III, 2022 exam). Results announcement 29.04.2024. Court order stays the recruitment process (case WPST, order recorded in a PSC announcement dated 29.04.2024). | fetch FAILED twice | NOT ACCESSIBLE for criteria. Stay: status after April 2024 not verified. Do not treat as open. |
| 12 | forest-service | Forest Service and Sub-Ordinate Forest Service Exam 2018 (Advt 14/2018): results 2020. Historical. No 2024+ notice found. | search snippet only | CANNOT BE DETERMINED |

## Misc-services age history (not a choice between readings)
- Advt 13/2024, 25.04.2026 version: 20–39 as on 01.01.2024; birth clause 02.01.1985 to 01.01.2004. Under this version, born 01.01.1985 is 39 on 01.01.2024 but excluded by the birth clause; the same two-reading pattern applies to born 02.01.1984–01.01.1985.
- 20.05.2026 announcement: the upper limit is "extended up to 44 years as on 01.01.2024". This supersedes the 39 upper limit of the earlier version.
- 20.05.2026 detailed advertisement: 20–44 with birth clause 02.01.1980 to 01.01.2004. The birth clause and the 44 limit still differ for born 02.01.1979–01.01.1980. Not resolved by the announcement (which does not restate the birth range). Result stays CANNOT BE DETERMINED for that band only.

## Open
- G0 (PSC archive beyond page 1): still open for the exams not covered above. Search route used; further search queries are the next step.
- WBCS 08/2024 criteria: fetch failed twice; retry later.
- Food-SI 04/2023: fetch failed twice; stay status unverified.
