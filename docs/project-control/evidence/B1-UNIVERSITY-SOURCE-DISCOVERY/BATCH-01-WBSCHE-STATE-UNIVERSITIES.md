# B1 Source Discovery — Batch 01: WBSCHE State Universities

**Checked:** 2026-11-26 (Asia/Kolkata)  
**Scope:** 31 state universities listed by the West Bengal State Council of Higher Education (WBSCHE), cross-checked against the 31 `category = state university` records in `public/data/jobs/authorities.json`.  
**Status:** DISCOVERY EVIDENCE ONLY — no canonical data changed.

## 1. Primary directory and population check

WBSCHE's official university directory is https://wbsche.wb.gov.in/universities. The page identifies WBSCHE as a statutory body under the Department of Higher Education, Government of West Bengal, established on 29 July 1994. It lists:
- 31 State Universities;
- 11 Private Universities;
- 1 Deemed-to-be University;
- 6 Universities under the purview of the department.

The current Apexia authority JSON contains exactly 31 `state university` records. Of these, 28 have `source_url = null`; three already have source URLs:
- Alipurduar University — `https://alipurduaruniversity.ac.in/`;
- Rabindra Bharati University — `https://rbu.ac.in/`;
- Rani Rashmoni Green University — `https://ranirashmonigreenuniversity.ac.in/`.

All 31 records currently retain `origin = named-no-URL`. Treat this as historical record-origin provenance, not as a current URL-null flag: three records now have a source URL. Do not rewrite `origin` to hide that history.

**Important:** a WBSCHE directory link is authoritative evidence that the Council listed that URL for the named university at the time of review. It is not by itself proof that the linked host is still safe, live, canonical or the correct recruitment route. The RRGU link below demonstrates why every destination requires an independent check.

## 2. Directory-linked state-university register

| # | Apexia authority slug | Canonical name | WBSCHE-linked website | Existing canonical source URL | Senior disposition |
|---:|---|---|---|---|---|
| 1 | `university-of-calcutta` | University of Calcutta | https://www.caluniv.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 2 | `jadavpur-university` | Jadavpur University | https://www.jaduniv.ac.in/ | — | Directory link failed cache retrieval; alternate `jadavpuruniversity.in` has a recruitment archive, but domain relationship remains unconfirmed |
| 3 | `rabindra-bharati-university` | Rabindra Bharati University | https://www.rbu.ac.in/ | https://rbu.ac.in/ | Existing source URL; directory/canonical host variant appears consistent; recruitment route not reviewed |
| 4 | `presidency-university` | Presidency University | https://www.presiuniv.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 5 | `west-bengal-state-university` | West Bengal State University | https://www.wbsu.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 6 | `university-of-kalyani` | University of Kalyani | https://www.klyuniv.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 7 | `vidyasagar-university` | Vidyasagar University | https://www.vidyasagar.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 8 | `university-of-burdwan` | University of Burdwan | https://www.buruniv.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 9 | `bankura-university` | Bankura University | https://www.bankurauniv.ac.in/ | — | Official recruitment archive found; direct page retrieval had cache miss, search index exposes recruitment records |
| 10 | `sidho-kanho-birsha-university` | Sidho Kanho Birsha University | https://www.skbu.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 11 | `kazi-nazrul-university` | Kazi Nazrul University | https://www.knu.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 12 | `university-of-gour-banga` | University of Gour Banga | https://www.ugb.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 13 | `university-of-north-bengal` | University of North Bengal | https://www.nbu.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 14 | `cooch-behar-panchanan-barma-university` | Cooch Behar Panchanan Barma University | https://www.cbpbu.ac.in/ | — | First-party recruitment page verified: https://www.cbpbu.ac.in/recruitment.php |
| 15 | `diamond-harbour-women-s-university` | Diamond Harbour Women's University | https://www.dhwu.ac.in/ | — | Direct page returned 403; recruitment route not verified |
| 16 | `sanskrit-college-university` | Sanskrit College & University | https://www.sansuniv.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 17 | `raiganj-university` | Raiganj University | https://www.raiganjuniversity.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 18 | `makaut` | MAKAUT (Maulana Abul Kalam Azad University of Technology) | https://www.makautwb.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 19 | `rani-rashmoni-green-university` | Rani Rashmoni Green University | https://www.rrgu.org/ | https://ranirashmonigreenuniversity.ac.in/ | **UNSAFE DIRECTORY LINK:** `rrgu.org` currently serves unrelated spam-like content. The existing `.ac.in` site identifies the university and publishes current notices/employment items; retain the existing `.ac.in` candidate and never send users to `.org` |
| 20 | `netaji-subhas-open-university` | Netaji Subhas Open University | https://www.wbnsou.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 21 | `baba-saheb-ambedkar-education-university` | Baba Saheb Ambedkar Education University | https://bsaeu.in/ | — | First-party homepage reviewed; current notices are visible, but no recruitment route established in the reviewed content |
| 22 | `harichand-guruchand-university` | Harichand Guruchand University | https://harichandguruchanduniversity.com/ | — | Direct page returned 502; recruitment route not verified |
| 23 | `hindi-university` | Hindi University | https://www.hindiuniv.org.in/ | — | Legacy directory domain cross-links to `hindiuniv.ac.in`; current recruitment page verified at https://www.hindiuniv.ac.in/category/recruitment/ |
| 24 | `kanyashree-university` | Kanyashree University | https://www.kanyashreeuniversity.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 25 | `murshidabad-university` | Murshidabad University | https://www.murshidabaduniversity.ac.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 26 | `biswa-bangla-biswabidyalay` | Biswa Bangla Biswabidyalay | https://www.biswabanglabiswabidyalay.org/ | — | Directory-listed; directory spelling is “Biswabidalay”; direct site/recruitment route not yet reviewed |
| 27 | `mahatma-gandhi-university` | Mahatma Gandhi University | https://www.mguwb.org.in/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 28 | `sadhu-ramchand-murmu-university-of-jhargram` | Sadhu Ramchand Murmu University of Jhargram | https://srcmuj.org/ | — | Directory-listed; direct site/recruitment route not yet reviewed |
| 29 | `dakshin-dinajpur-university` | Dakshin Dinajpur University | https://www.dduniv.ac.in/ | — | Official homepage is reachable at https://dduniv.ac.in/ and its menu exposes Notices & Circulars → Recruitment; page-level recruitment content not yet verified |
| 30 | `alipurduar-university` | Alipurduar University | https://www.alipurduaruniversity.ac.in/ | https://alipurduaruniversity.ac.in/ | Existing source URL; homepage exposes Job Openings, but the linked page could not be retrieved |
| 31 | `darjeeling-hills-university` | Darjeeling Hills University | https://www.dhuniv.in/ | — | WBSCHE-listed host timed out; candidate operational site https://dhu.edu.in/ has current notices/recruitment, but the domain relationship is not confirmed |

## 3. Recruitment-route findings

The following are first-party route observations, not proof that the universities conduct competitive examinations. Most are university-employer recruitment, contractual engagement, project posts, guest faculty or re-employment.

| University | Route | Senior finding | Evidence status |
|---|---|---|---|
| Cooch Behar Panchanan Barma University | https://www.cbpbu.ac.in/recruitment.php | Page has a Recruitment section and Employment Notification table. It lists a walk-in interview for two project staff (last date 10.08.2026) and a Junior Research Fellow vacancy (last date 20.07.2026), plus older project/faculty posts | VERIFIED first-party recruitment publisher |
| Hindi University | https://www.hindiuniv.ac.in/category/recruitment/ | Page lists 2026 engagement of an Office Executive (contractual), recruitment of Registrar & OSD Examinations, Finance Officer recruitment and earlier employment notifications | VERIFIED first-party recruitment publisher |
| Rani Rashmoni Green University | https://ranirashmonigreenuniversity.ac.in/ | Homepage exposes a Career menu and notices including Ad for Re-employment (27.05.2026), Engagement of Internal Auditor (07.05.2026) and Notification for employment (10.12.2025) | PARTIALLY VERIFIED route on current `.ac.in` site; Career submenu itself returned cache miss |
| Bankura University | https://www.bankurauniv.ac.in/view-details-announcement-pages/11 and https://www.bankurauniv.ac.in/view-page-details-sub-category/job-openings/121 | Official-domain indexed pages list 2026 special-lecturer walk-in recruitment and numerous historical teaching, non-teaching and project posts | PARTIALLY VERIFIED by official-domain search index; direct archive open returned cache miss |
| Jadavpur University | https://jadavpuruniversity.in/type-notifications/recruitment/ | Official-domain indexed recruitment archive lists 2026 Registrar and Finance Officer employment notifications, Office Assistant walk-in on 27.11.2026, guest faculty and project posts | PARTIALLY VERIFIED by official-domain search index; direct route timed out and WBSCHE directory's `jaduniv.ac.in` domain could not be opened |
| Darjeeling Hills University | https://dhu.edu.in/notices/ | First-party notices include 03.11.2026 Research Assistant/Research Intern and Visiting Lecturer advertisements, 19.09.2026 contractual Controller of Examinations engagement and Guest Faculty posts. The Research Assistant/Intern application deadline was 21.11.2026; selection interview is listed for 28.11.2026 | PARTIALLY VERIFIED on candidate `.edu.in` domain; WBSCHE-listed `dhuniv.in` relationship remains unverified |
| Alipurduar University | https://alipurduaruniversity.ac.in/ | Official homepage exposes Job Openings navigation; linked route could not be fetched | PARTIAL; no recruitment notice inspected |
| Dakshin Dinajpur University | https://dduniv.ac.in/ | Official homepage navigation exposes Notices & Circulars → Recruitment | PARTIAL; recruitment listing not inspected |
| Baba Saheb Ambedkar Education University | https://bsaeu.in/ | Current notices reviewed; no recruitment route established in the inspected page | UNVERIFIED role; do not infer absence |

## 4. Directory-link integrity and domain adjudication

### 4.1 Rani Rashmoni Green University — unsafe WBSCHE link

WBSCHE links the university to `https://www.rrgu.org/`. On 2026-11-26 that domain displayed unrelated, spam-like content (generic document-upload/payment pages and unrelated national-scheme/political posts). Do not use or publish this directory-linked domain. The current `https://ranirashmonigreenuniversity.ac.in/` site identifies itself as Rani Rashmoni Green University, describes itself as UGC-approved, has a university logo and current notices, and exposes Career/employment items. The canonical JSON already points to the `.ac.in` site. Preserve the mismatch as a directory-integrity issue; do not overwrite the canonical URL with `.org`.

### 4.2 Hindi University — legacy domain cross-link

WBSCHE lists `https://www.hindiuniv.org.in/`. The older site identifies Hindi University, West Bengal and its navigation links to `www.hindiuniv.ac.in` for current home, notices, employment/placement news and other sections. The `.ac.in` recruitment page lists current 2026 employment/recruitment notices. This is evidence that the domains are related, with `.ac.in` serving current recruitment content. Preserve both domains and the cross-link evidence; do not infer a canonical host edit without B2 reconciliation.

### 4.3 Jadavpur University — domain mismatch unresolved

WBSCHE lists `www.jaduniv.ac.in`, which returned cache-miss errors in the senior browser. The current `jadavpuruniversity.in` site has an official-domain recruitment archive and identifies Jadavpur University, but no successful cross-domain redirect or first-party link from the WBSCHE-listed host was obtained. Keep `.in` as a candidate operational domain, not a canonical host adjudication.

### 4.4 Darjeeling Hills University — domain mismatch unresolved

WBSCHE lists `www.dhuniv.in`, which timed out. The current `dhu.edu.in` site identifies Darjeeling Hills University, has a notices page, states UGC Section 2(f) recognition, and publishes 2026 recruitment/engagement notices. No cross-link/redirect between the two domains was established. Keep `.edu.in` as a candidate operational domain pending confirmation.

## 5. Population boundaries

- The 31 State Universities above map to the 31 current Apexia `state university` records. This is a directory-to-corpus name/link cross-check, not a complete source universe.
- WBSCHE separately lists 11 Private Universities and one Deemed-to-be University. Keep these outside the 31 state-university population and adjudicate separately if their public-employer relevance is established.
- WBSCHE also lists six Universities under departmental purview: Bidhan Chandra Krishi Viswavidyalaya; West Bengal University of Animal and Fishery Sciences; West Bengal National University of Juridical Sciences; Uttar Banga Krishi Viswavidyalaya; West Bengal University of Health Sciences; Aliah University. These form the next B1 source-discovery batch and must not be silently added to the 31 state-university denominator.

## 6. B1 disposition

**Batch 01 result:** 31 state-university identities reconciled by name against the existing 31-record category; 28 missing source URLs now have WBSCHE directory-linked candidates; three source URLs already exist. Recruitment routes are independently supported for CBPBU and Hindi University, supported by the current first-party site for RRGU, and partially supported for Bankura, Jadavpur and Darjeeling Hills. Alipurduar and DDU expose recruitment navigation but their detailed routes remain unverified. The RRGU directory link is unsafe; Jadavpur and Darjeeling domains remain unresolved.

No canonical source URL, host, alias, role or family was changed. Do not import the 28 candidates into `authorities.json` until B0/B2 population reconciliation and host/source adjudication are permitted.

**Next B1 batch:** inspect the six universities under departmental purview listed by WBSCHE, reconcile them against the 268-row corpus, and keep their identity population separate from the 31 state universities. Then continue other statutory/departmental authority directories.
