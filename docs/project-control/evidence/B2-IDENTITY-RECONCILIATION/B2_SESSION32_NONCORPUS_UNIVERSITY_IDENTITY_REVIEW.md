# B2 Session 32 — non-corpus university identity/host batch

**Review date:** 2026-11-28 (Asia/Kolkata)  
**Population:** B2 non-corpus 54-row register  
**Prior evidence:** Session 31 had six + eight university/authority identity rows reviewed (14/54).  
**Session 32 batch:** six additional university rows.  
**Cumulative evidence-reviewed:** 20/54; **remaining open:** 34/54.  
**Boundary:** evidence dispositions only; no canonical host/source URL, assignment, alias or reader changes.

## Row-level results

| Authority | Identity / host disposition | Recruitment route observation | Open qualification |
|---|---|---|---|
| Jadavpur University | Identity confirmed by first-party university documents. Current first-party domain candidate `jadavpuruniversity.in`; WBSCHE lists `jaduniv.ac.in`, and WBHED directory surfaced `jadavpur.edu`. | Dedicated recruitment archive lists multiple 2026 notices, including 10-Dec Guest Faculty, 27-Nov Office Assistant and 03-Nov Registrar/Finance Officer employment notices. | No redirect/canonical link among the current and directory domains was established. Keep domain transition open. Archive pagination and old domain relationships need verification. |
| University of Calcutta | Identity and `caluniv.ac.in` host confirmed by first-party homepage and WBSCHE/WBHED directory entries. | Homepage shows 2026 notices and a Research Fellow advertisement for an ICMR project; no dedicated recruitment listing route established in inspected navigation. | Host is strong; route remains unverified. Do not turn general notices into a recruitment feed without route-specific evidence. |
| The University of Burdwan | Identity and `buruniv.ac.in` host confirmed by first-party site, WBSCHE and Purba Bardhaman District Government link. Root redirects to `/Demo/index_bucc.php`. | Homepage shows current university notices but no Recruitment-labelled route was found in the inspected content. | Host is strong; recruitment route remains open. |
| University of Kalyani | Identity and `klyuniv.ac.in` confirmed by first-party site and WBSCHE. | Dedicated `/recruitment/` table exposes structured fields and eight pages. It lists active/expired status, expiry dates, downloadable notices and cancellations. | `kums.klyuniv.ac.in` is a linked application/management portal, not a host alias. One Director DODL item is labelled Active despite expiry 27-Nov-2026, already passed on review date; lifecycle must use explicit expiry and preserve stale source status as a data-quality exception. |
| University of North Bengal | Identity and `nbu.ac.in` primary host confirmed by first-party homepage and WBSCHE. Recruitment service route is `local.nbu.ac.in/qls/recruitment.aspx`, whose footer says developed and maintained by CIRM, NBU. | Custom recruitment page exposes categories: Faculty, Administrative, Research/JRF, Other, Corrigenda, Cancellation and All Recruitment Notifications. | This is a distinct service subdomain, not a proven alias. Page last updated 19-Jan-2026; no records were extracted in the web reader. Need direct robots-compliant capture and pagination/data endpoint analysis. |
| Presidency University | Identity and `presiuniv.ac.in` host confirmed by first-party pages and WBSCHE. | Announcement route contains current recruitment notices: PU_RECR_AP_32-26 (45 Assistant Professor posts listed; deadline 17-Dec-2026) and PU_RECR_AP_33-26 (Controller of Examinations and Secretary Faculty Council (Science); deadline 03-Dec-2026). | Announcement route is mixed content. Need document extraction, route completeness/pagination and recruitment-vs-general-announcement classification before reader acceptance. |

## Interpretation

1. Six additional identity rows now have evidence-backed dispositions; cumulative reviewed population is 20/54. The 34 remaining rows are not treated as negative findings.
2. Five rows (Jadavpur, Calcutta, Burdwan, Kalyani, Presidency) have current first-party host evidence. NBU has first-party identity/primary-host evidence plus a university-maintained recruitment subdomain.
3. Jadavpur has a meaningful domain transition conflict: current first-party pages and recruitment archive use `jadavpuruniversity.in`, while WBSCHE still lists `jaduniv.ac.in` and WBHED surfaced `jadavpur.edu`. Identity equality does not prove redirects or aliases.
4. Kalyani provides the clearest structured recruitment index in this batch: eight pages, explicit status/date/expiry/download columns and cancellation notices. Its status labels can be stale relative to expiry dates.
5. North Bengal appears to use a custom ASP.NET recruitment UI. Categories include cancellations and corrigenda, which must not be lost in a vacancy-only parser.
6. Presidency's current announcement route has genuine live recruitment advertisements but is mixed with other announcements. Classification is a requirement, not a cosmetic enhancement.
7. Calcutta and Burdwan host identity can be adjudicated without claiming a recruitment reader. Recruitment-route verification remains separate.

## Source URLs checked 2026-11-28

- Jadavpur recruitment archive: https://jadavpuruniversity.in/type-notifications/recruitment/
- Jadavpur first-party institutional PDF: https://jadavpuruniversity.in/storage/2023/09/Vision-Mission-Leadership.pdf
- Calcutta official homepage: https://www.caluniv.ac.in/
- Burdwan official homepage: https://www.buruniv.ac.in/
- Purba Bardhaman District Government Burdwan utility: https://purbabardhaman.nic.in/public-utility/the-university-of-burdwan/
- Kalyani recruitment index: https://klyuniv.ac.in/recruitment/
- Kalyani management/application portal: https://kums.klyuniv.ac.in/
- North Bengal recruitment service: https://local.nbu.ac.in/qls/recruitment.aspx
- North Bengal main site: https://www.nbu.ac.in/
- Presidency announcements: https://www.presiuniv.ac.in/web/announcement.php
- Presidency Assistant Professor announcement: https://www.presiuniv.ac.in/web/webannoncement1811202611.php
- Presidency Controller/Secretary announcement: https://www.presiuniv.ac.in/web/webannoncement1811202621.php
- WBSCHE state university directory: https://wbsche.wb.gov.in/universities
- WBHED university education directory: https://banglaruchchashiksha.wb.gov.in/university_education

## Validation and next actions

- The six-row Session 32 CSV contains unique authority slugs and preserves all six separate outcomes. The original 54-row B0 crosswalk remains unchanged.
- No canonical/assignment/source-route/reader family/app/DB/security/deployment/production changes.
- No automated tests were run for this research-only batch.
- Next: inspect Kalyani all eight pages and attachments; inspect NBU route data and pagination; verify Jadavpur domain transition; inspect Presidency announcement documents and classification; identify Calcutta/Burdwan recruitment route candidates; continue the remaining 34 non-corpus rows.
- Historical 13+2 dispute recovery and all 268-row adjudication remain independent, open B2 obligations.

**Disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.
