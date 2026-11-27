# B2 Conflict 002 — Municipal Service Commission vs Medical Services Corporation vs Madrasah Service Commission acronym/domain collision

**Severity:** HIGH  
**Status:** DISTINCT LEGAL IDENTITIES VERIFIED; shared-route evidence retained; Madrasah main-host availability exception and alias uncertainty open  
**Date discovered:** 2026-11-27 (Asia/Kolkata)  
**Affected records:** all 21 Development Authorities + Chandannagore Municipal Corporation route records; canonical `wbmsc.com` (Madrasah Service Commission) and `wbmsc.gov.in` (Medical Services Corporation) identities  
**Evidence register:** `B2_SHARED_MUNICIPAL_ROUTE_22.csv`

## 1. The collision

The acronym/domain strings are collision-prone across **three distinct bodies**:

- **West Bengal Municipal Service Commission** — the Commission's 2026 recruitment advertisement states `www.mscwb.org`; the B1.5 identity register also lists `mscwb.org` as its domain candidate. The online application portal is `mscwbonline.applythrunet.co.in`. Direct capture of both main-site hosts and confirmation of the alias relationship remain pending.
- **West Bengal Medical Services Corporation Ltd (WBMSCL)** — canonical host `wbmsc.gov.in`; a corporation/employer, not the Municipal Service Commission.
- **West Bengal Madrasah Service Commission** — first-party site `www.wbmsc.com` / `wbmsc.com`; a distinct recruiting commission.

Do not merge any of these three. The Municipal Service Commission route must not be assigned to `wbmsc.com` or `wbmsc.gov.in`. The existing `wbmsc.com` and `wbmsc.gov.in` canonical records retain their own identities; Municipal Commission is a separate authority/recruiting route.

## 2. Primary-source recruitment-route evidence

### UDMA Order No. 127(Law), 3 March 2025
Official order URL: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf

The order reiterates that recruitment of personnel in Urban Local Bodies and Development Authorities is to be through the West Bengal Municipal Service Commission. It separately directs requisition channels:
- Municipal Corporations and Development Authorities → Department of Urban Development & Municipal Affairs (UDMA) → Commission.
- Municipalities and Notified Area Authorities → Director of Local Bodies → Commission.

This is shared route evidence, not proof that each authority maintains a separate recruitment website.

### West Bengal Municipal Service Commission Act, 2018
Official Gazette scan: https://udma.wb.gov.in/public/uploads/circular_pdf/WB_Municipal_Service_Commission_Act%2C_2018.pdf

Section 7 covers prescribed direct-recruitment categories in ULBs and UDMA organisations, including development authorities. Section 7(3) exclusions must be retained; the route must not be generalized to every post without checking the prescribed category and exclusions.

### 2026 Advertisement No. 02
Official advertisement PDF, hosted on the Commission application portal: https://mscwbonline.applythrunet.co.in/ApplicationDoc/02of2026.pdf

The advertisement identifies the **West Bengal Municipal Service Commission** and its website `www.mscwb.org`, and announces a Computer Assistant recruitment examination under **13 Development Authorities**:
1. Burdwan Development Authority
2. Jaigaon Development Authority
3. Sriniketan Santiniketan Development Authority
4. Gangasagar Bakkhali Development Authority
5. Tarapith Rampurhat Development Authority
6. Bakreswar Development Authority
7. Patharchapuri Development Authority
8. Furfura Sharif Development Authority
9. Tarakeswar Development Authority
10. Changrabandha Development Authority
11. Mukutmanipur Development Authority
12. Gazaldoba Development Authority
13. Mohabani Development Authority

The 13 are a **specific 2026 advertisement subset**, not the complete set of 19 hostless Development Authorities. Eight others have legal shared-route scope evidence but no specific vacancy advertisement located in this pass. The candidate name spellings `Tarakeswar/Tarkeshwar`, `Changrabandha/Changra Bandha`, and `Gazaldoba/Gazoldoba` are retained as alias comparisons rather than silently normalized.

The online portal is branded as the Municipal Service Commission and is facilitated by Webel Technology. Treat it as an application system, not a government authority or the Commission's primary host. The official advertisement's `www.mscwb.org` and the B1.5 `mscwb.org` domain candidate are recorded separately; their alias relationship is not independently verified.

## 3. Identity / route disposition

- All 21 UDMA-listed Development Authorities are included in the shared-route register; 19 are hostless and two have canonical hosts.
- 13 of the 21 are named in Advertisement No. 02 of 2026; eight are not in that advertisement.
- Chandannagore Municipal Corporation is included as a twentieth route record with the Municipal Corporation → UDMA → Commission requisition channel.
- Their individual authority hosts remain unverified. Do not create host URLs from the shared UDMA directory or the application portal.
- The common recruitment body is the **West Bengal Municipal Service Commission**, not the Madrasah Service Commission.
- The Commission's advertised official domain `www.mscwb.org` is recorded, but direct capture of the main site was unavailable in this session. The Commission-branded application portal and official advertisement were retrievable.

## 4. B2 decision and reversal path

**Evidence disposition:** shared statutory/recruitment route VERIFIED for the prescribed direct-recruitment scope; individual authority hosts UNVERIFIED; specific 2026 advertisement VERIFIED for 13 authorities; specific vacancy/notice UNVERIFIED for the other six and for Chandannagore in this advertisement.

Recommended data model:
- each development authority/municipal corporation remains its own authority identity;
- the Municipal Service Commission is the separate recruiting/conducting body;
- UDMA or Director of Local Bodies is the requisition channel depending on authority type;
- the Commission official host and vendor/application portal are separate route records;
- `wbmsc.com` remains the Madrasah Service Commission host, not Municipal Service Commission.

Reversal requires primary evidence changing statutory scope, the official Commission site/domain, or a Commission/UDMA notice clarifying exceptions or a different recruiting route.

## 5. Sources
- Official UDMA Order 127(Law), 03-03-2025: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf
- Official WBMSC Act, 2018: https://udma.wb.gov.in/public/uploads/circular_pdf/WB_Municipal_Service_Commission_Act%2C_2018.pdf
- Commission Advertisement 02/2026: https://mscwbonline.applythrunet.co.in/ApplicationDoc/02of2026.pdf
- Commission online application portal: https://mscwbonline.applythrunet.co.in/
- Distinct Madrasah Service Commission website: https://www.wbmsc.com/

## 6. Non-changes
No canonical authorities, source-route configuration, reader, parser, application code, DB/schema/migration, security, Cloudflare or production changes. B2 evidence only; B3 not started.


## Session 24 register validation
The linked `B2_SHARED_MUNICIPAL_ROUTE_22.csv` was independently parsed and validated at 22 unique rows: all 21 Development Authorities and one Chandannagore Municipal Corporation. The 2026 Advertisement No. 02 inclusion flag is **13/21 DAs**, with eight DAs not named: Asansol Durgapur, Birsingha, Digha Sankarpur, Haldia, Kolkata Metropolitan Development Authority, Midnapore Kharagpur, Newtown Kolkata and Siliguri Jalpaiguri. Haldia and KMDA already have canonical hosts; the other six are hostless. All eight retain legal shared-route scope under the order, but no specific vacancy ad is claimed for them in this pass. Name spellings are preserved, with aliases for Tarakeswar/Tarkeshwar, Changrabandha/Changra Bandha and Gazaldoba/Gazoldoba.


## Session 24 population correction — complete 21-DA list
The shared route register has been expanded to the full 21 Development Authorities shown in the official UDMA directory, plus Chandannagore Municipal Corporation (**22 rows**). Of the 21 DAs, **13** are named in Advertisement No. 02/2026 and **8** are not: Asansol Durgapur, Birsingha, Digha Sankarpur, Haldia, Kolkata Metropolitan Development Authority, Midnapore Kharagpur, Newtown Kolkata and Siliguri Jalpaiguri. Two of the eight (Haldia and Kolkata Metropolitan Development Authority) already have canonical hosts; the remaining six are hostless. This supersedes the prior §3/§4 wording that limited the register to 19 hostless DAs and described only six not in the ad. The 19 hostless DAs remain a subset of the full 21. Current register path: `B2_SHARED_MUNICIPAL_ROUTE_22.csv`.


## Session 24 three-body acronym collision correction
The B1.5 identity report explicitly identifies **three distinct bodies**: Municipal Service Commission (`mscwb.org` / advertised `www.mscwb.org`), Medical Services Corporation (`wbmsc.gov.in`), and Madrasah Service Commission (`wbmsc.com`). Conflict 002 now covers all three; the route CSV has separate alternate-domain and alias-status fields for the Municipal Commission. This supersedes the earlier two-body framing. Direct main-site capture/alias verification remains pending.


## Senior Session 29 — Madrasah Commission host availability recheck (2026-11-28)

- Official 10-03-2026 recruitment PDF at https://wbmsc.com/2026/notice_recruitment_hm_nt.pdf identifies the West Bengal Madrasah Service Commission and names www.wbmsc.com as its official website.
- Direct current opening of www.wbmsc.com and wbmsc.co.in returned generic CentOS-WebPanel test pages.
- A Commission verification letter is hosted at https://srv1.wbmsc.co.in/trf23/29717.pdf. This supports document-host use only, not alias or root-domain ownership.
- Municipal Service Commission's shared statutory route remains grounded in UDMA Order 127(Law) and Advertisement 02/2026; Medical Services Corporation remains the separate wbmsc.gov.in identity. Do not merge or cross-assign.

Disposition: distinct legal identities VERIFIED; advertised Madrasah domain identity supported by official PDF; current root availability exception and .co.in alias uncertainty remain open. No canonical or route changes.
