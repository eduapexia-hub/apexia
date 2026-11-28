# B2 Session 32 — notice-link and recruitment-document follow-up

**Checked:** 2026-11-28 (Asia/Kolkata)  
**Parent review:** `B2_SESSION32_ROUTE_REVIEW.md`  
**Purpose:** deepen review of embedded notice/application links for the strongest recruitment candidates and the mixed WBTDCC notice board. This is evidence-only; no route/reader acceptance.

## 1. WBSETCL REC/2026/04 — document-level verification

Official career page: https://www.wbsetcl.in/career.php  
Official detailed notification: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf

The 14-page notification is explicitly titled Employment Notification REC/2026/04, dated 25-Nov-2026. It states online registration opened 25-Nov-2026 at 11:00 and closes 15-Dec-2026 at 23:55. It identifies five direct-recruitment posts and gives vacancy totals:

| Post | Vacancies |
|---|---:|
| Special Technical Assistant | 40 |
| Junior Engineer (Electrical) Grade-II | 100 |
| Junior Surveyor | 2 |
| Office Executive | 20 |
| Linesman | 40 |
| **Total** | **202** |

The document also contains post-specific qualifications, age limits, pay levels and category-wise vacancy tables. This proves the route is not merely a generic careers landing page: it links to a current, detailed recruitment notice with structured fields and a separate online application destination.

The official career page's “Click here to apply online” target is a Digialm-hosted application portal. Direct page retrieval returned HTTP 403 in the review tool. This is an access limitation only; it is not evidence that the application service is down or invalid. No login, registration or submission was attempted.

**Disposition refinement:** highest-confidence live recruitment source in this nine-route batch; notice-document extraction is feasible. The application handoff remains an external destination and was not runtime-tested. Keep the www/apex hostname distinction unresolved pending redirect/canonical proof.

## 2. SUDA — two linked notice PDFs inspected

Official employment list: https://sudawb.org/Emp-Notice  
Official employment archive: https://sudawb.org/Emp-Archive

The page currently labels itself “List of Employment Notice (Published in current year)” and exposes 13 employment notices. It shows a footer “Last Updated on 21-11-2026”, but the displayed application deadlines range only through 10-Apr-2026. The update timestamp therefore must not be treated as evidence of current open vacancies.

Two linked PDFs were opened:

- https://sudawb.org/uploads/employment/5517.pdf — Balurghat Municipality Memo 5517/G-8 dated 14-Mar-2026; one contractual Medical Officer (Gynecologist) post; application deadline 10-Apr-2026. The notice is issued by the Chairman, Balurghat Municipality. This confirms SUDA acts as a distribution/listing surface for a municipal employer, not necessarily the recruiting authority for each item.
- https://sudawb.org/uploads/employment/MMOH%20recruitment%20notification%2012.02.202626.pdf — Kamarhati Municipality walk-in interview notice dated 12-Feb-2026 for one Municipal Medical Officer of Health post; interview 23-Feb-2026. The notice identifies the Municipal Councillors' Office, Kamarhati and the Chairman, Kamarhati Municipality.

A third linked Purulia PDF was opened but yielded no readable text in the review tool; no claims are made about its contents.

**Disposition refinement:** SUDA's employment listing role is independently corroborated by actual employer-issued recruitment notices. It is a useful aggregator/notice-index candidate, but current vacancies are not established on 28-Nov-2026. A source-specific extractor must preserve the actual recruiting municipality/agency as employer, the PDF notice URL, notice date, deadline, and current/closed status; do not attribute every vacancy to SUDA itself.

## 3. WBSIDCL Recruitment — attached notice confirms expired engagement

Official route: https://wbsidcl.in/index.php/recruitment/421-sb2-4098b-26-27  
Official attachment: https://wbsidcl.in/attachments/article/421/WBSIDCL_Advertisement_Notice_F.pdf

The one-page attachment confirms Memo SB2/4098B/26-27 dated 14-Oct-2026, seeking retired Government officers for contractual Investor Handholding & Technical Support Officer engagement. Application instructions specify CV submission by 04-Nov-2026. This is a genuine engagement notice, but its deadline had passed by the review date. It remains a separate recruitment-page route, not the captured P4 Notice/Circular route.

## 4. WBSSC legacy-cycle attachment

The current WBSSC candidate portal explicitly directs candidates seeking notices for 2nd SLST(AT), 2025 to the old website. One linked old-site PDF is a 10-page category-wise requisition data workbook for Assistant Teacher (IX-X), supplied by the West Bengal Board of Secondary Education. This confirms the old site carries cycle-specific supporting documents. It is not by itself a current vacancy announcement, and its data must remain attached to the 2025 cycle and source issuer.

Old-site PDF: https://old.westbengalssc.com/sscorg/wbssc/download/notice/Assistant%20Teacher(IX-X)%20Category%20wise_13_June_2025.pdf

## 5. WBTDCC cancellation attachment limitation

The preserved WBTDCC HTML maps notice number 687/WBTDCC/E:17/15-16 (row 182) to attachment `/OLD_WBTDCC/app/webroot/notice_file/file1784792085.pdf`. The public notice-board row explicitly states “Engagement of Contractual Junior Engineer is cancelled.” Direct PDF retrieval was not accessible in the review tool, so the cancellation statement is supported by the first-party notice-board row and captured HTML mapping, not by an inspected attachment body. Retain that limitation.

## 6. Updated evidence conclusion

- WBSETCL: confirmed current live recruitment notice, 202 vacancies, deadline 15-Dec-2026; application handoff untested due 403 retrieval restriction.
- SUDA: confirmed employment aggregator/listing through two actual municipality-issued notices; all examined deadlines expired by 28-Nov-2026; archive and remaining PDFs require work.
- WBSIDCL: distinct recruitment route confirmed; one contractual engagement notice expired 04-Nov-2026.
- WBSSC: current/legacy cycle split confirmed; old-site PDF is WBBSE category-wise requisition data for the 2025 Assistant Teacher cycle, not a fresh vacancy announcement.
- WBTDCC: first-party notice board marks the Junior Engineer engagement cancelled; attachment body not retrievable in this review.
- No canonical or route assignment changes, reader implementation or acceptance, no application interaction, no robots bypass and no production operation.
