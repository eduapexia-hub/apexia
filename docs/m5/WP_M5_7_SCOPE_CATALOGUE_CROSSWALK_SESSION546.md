# WP-M5.7 / O6 — Session546 P4-to-catalogue metadata crosswalk

**Status:** SOURCE META-CHECK / PROPOSAL EVIDENCE ONLY — NOT A HOST ADJUDICATION — NOT AN O6 PASS  
**Date:** 17 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R7-WP-M5-7-CATALOGUE-CROSSWALK-546`  
**PR #35 starting HEAD:** `4033468450d023772fba00e5cbba3cbbe2c25b87`  
**P4 readiness blob:** `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`  
**Current authority catalogue blob:** `49b08381ec2af26409c3714860d9a094c4295b2d`

## Purpose

Session545 enumerated the 16 P4 NEEDS-BROWSER hosts as a finite review-candidate set. This addendum joins those rows by exact host string to the current 268-authority catalogue and records the existing catalogue name, slug, role and lifecycle status beside the P4 family label and listing URL.

This is a structural host-key join, not proof of legal identity, current recruitment function, archive-reader eligibility, technical family or browser-only status. The catalogue `source_url` is an authority identity/source URL; it is not interchangeable with the P4 listing URL.

## Result

All **16/16** NEEDS-BROWSER P4 hosts have an exact host-string match in the current authority catalogue. All 16 P4 rows have sample_items = 0.

| Host | Current authority slug | Current catalogue name | Roles | Catalogue status | P4 family label | P4 listing URL | P4 items |
|---|---|---|---|---|---|---|---:|
| `durgapurmunicipalcorporation.org` | `durgapurmunicipalcorporation-org` | Durgapur Municipal Corporation | employer, notices | active | custom-asp-jsp (P4 only) | https://durgapurmunicipalcorporation.org/news/admin/uploads/02ff1_Recruitment-of-Honorariu | 0 |
| `icdswbportal.org` | `icdswbportal-org` | Directorate of ICDS, West Bengal | employer, notices | active | nic-portal (P4 only) | https://icdswbportal.org/employment-login | 0 |
| `igod.gov.in` | `igod-gov-in` | National Integrated Government Online Directory — West Bengal | master | active | nic-portal (P4 only) | https://igod.gov.in/sector/11/organizations | 0 |
| `mscwb.org` | `mscwb-org` | West Bengal Municipal Service Commission | conducts, notices, apply | active | custom-html (P4 only) | https://mscwb.org/Recruitment | 0 |
| `nbstc.in` | `nbstc-in` | North Bengal State Transport Corporation | employer, notices | active | custom-html (P4 only) | https://nbstc.in/notice.php | 0 |
| `north24parganashealth.org` | `north24parganashealth-org` | North 24 Parganas district health recruitment site | employer, notices | declared | nic-portal (P4 only) | https://north24parganashealth.org/uploads/document-upload/17717804628126.pdf | 0 |
| `sundarbanaffairswb.in` | `sundarbanaffairswb-in` | Sundarban Affairs Department | notices | active | custom-html (P4 only) | https://sundarbanaffairswb.in/home/notice | 0 |
| `wbbeprimary.org` | `wbbeprimary-org` | West Bengal Board of Primary Education (alternate domain) | notices | legacy | custom-html (P4 only) | https://wbbeprimary.org/homehtml/WBBPE_NOTICE/Notification%20for%20State%20Wide%20Merit%20 | 0 |
| `wbbme.org` | `wbbme-org` | West Bengal Board of Madrasah Education | conducts | active | wordpress (P4 only) | https://wbbme.org/notice/high-madrasah-alim-and-fazil-examination-result-2021/ | 0 |
| `wbbpeonline.com` | `wbbpeonline-com` | WBBPE online application portal | apply | declared | custom-html (P4 only) | https://www.wbbpeonline.com/ | 0 |
| `wbhidcoltd.com` | `wbhidcoltd-com` | West Bengal Housing Infrastructure Development Corporation (HIDCO) | employer, notices | active | custom-html (P4 only) | https://www.wbhidcoltd.com/assets/frontend/pdf/HIGC_Lottery_Result.pdf | 0 |
| `wbldc.in` | `wbldc-in` | West Bengal Livestock Development Corporation Ltd | employer | declared | custom-html (P4 only) | https://wbldc.in/employment-initiatives/ | 0 |
| `wbmsc.com` | `wbmsc-com` | West Bengal Madrasah Service Commission | conducts, notices | merger-pending | custom-asp-jsp (P4 only) | https://wbmsc.com/hm7/index.php | 0 |
| `wbprms.in` | `wbprms-in` | West Bengal Panchayat Recruitment Management System | apply, notices, conducts | active | custom-html (P4 only) | https://wbprms.in/notice/postlist | 0 |
| `webscte.co.in` | `webscte-co-in` | West Bengal State Council of Technical and Vocational Education and Skill Development | conducts, notices | active | custom-html (P4 only) | https://webscte.co.in/assets/pdf_2020/Counseling%20Notice%20-%20Special%20Online%20Counsel | 0 |
| `wsmscsl.com` | `wsmscsl-com` | Webel Support / manpower support portal | employer, notices | active | custom-html (P4 only) | https://wsmscsl.com/career | 0 |

## Scope implications — review flags only

- IGOD (`igod.gov.in`) is catalogued with role `master`; it is a government directory, not a recruitment-listing role in the current metadata. Do not treat its directory page as a reader feed without separate source-role evidence.
- WBBME (`wbbme.org`) is catalogued as `conducts`; the P4 route is an examination-results notice path. It needs recruitment-scope review rather than automatic archive-reader inclusion.
- WBBPE online (`wbbpeonline.com`) is catalogued as `apply`; the P4 route is a portal root. Application-role metadata does not prove a notices/archive source.
- WBMSC.com is marked `merger-pending`; preserve this lifecycle qualification and do not infer current institutional ownership from the hostname.
- WBBE Primary (`wbbeprimary.org`) is marked `legacy`; its P4 route is a historical notification path, not proof of a current live feed.
- North 24 Parganas Health and WBBPE online are marked `declared`; source disposition remains to be evidenced.
- Other catalogue roles (employer, notices, apply, conducts) are useful review hints, not route-level source proof. Several P4 paths are direct PDF, login, directory or generic pages.

## Decision and limits

1. Keep the 16 hosts as a finite **review** set, not an implementation or admission list.
2. Do not infer a new family assignment from P4 family labels. Retain exact P4 and catalogue values side by side.
3. Keep the 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND populations outside this browser-candidate set; keep the 62 LIST-PARSEABLE hosts in the server-side reader stream.
4. Any capture or source fetch requires its own exact finite approval. This metadata crosswalk authorises no network activity, login, PDF retrieval, browser automation, robots bypass or off-origin navigation.
5. This work does not resolve CF-M5-07's formal 13+2 IDs, the 19 parser/family comparison set, the seven public-label comparison set or M5-FA-023 / Conflict001.

**O6 remains OPEN / NOT IMPLEMENTED.** This improves source-scope traceability only. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
