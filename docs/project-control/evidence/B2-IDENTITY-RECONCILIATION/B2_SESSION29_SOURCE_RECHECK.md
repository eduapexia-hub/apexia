# B2 Session 29 — Current official-source and host-relationship rechecks

**Check date:** 2026-11-28 (Asia/Kolkata)  
**Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**Starting HEAD:** `73a4816da1ccc1292a04d53c3ace4d1adf69dbc6`  
**Scope:** B2 identity, host, official-route and alias evidence only. No canonical data changes.

## 1. MAKAUT / Murshidabad University — Conflict 001

**Evidence-level adjudication: identity/host/route mismatch CONFIRMED; canonical correction remains approval-gated.**

- WBSCHE's official State University directory separately lists MAKAUT at `makautwb.ac.in` and Murshidabad University at `murshidabaduniversity.ac.in`: https://wbsche.wb.gov.in/universities (opened 2026-11-28).
- MAKAUT's first-party Career page identifies the university and displays recruitment notices, including a Training Placement Officer notice with a 04-12-2026 deadline: https://makautwb.ac.in/page.php?id=211.
- Murshidabad Maharaja Krishnanath University's first-party General Notice page lists a 19-11-2026 Guest Teacher walk-in interview and related recruitment/selection notices: https://msduniv.ac.in/General-notice.aspx.
- This confirms `msduniv.ac.in` is a Murshidabad University host, not MAKAUT. The General Notice route is recruitment-relevant; the P4 Results Notice route is a separate lane.

**Disposition:** preserve canonical and assignment values pending separate explicit owner approval. Keep both Murshidabad host observations until redirect/canonical alias evidence is captured.

## 2. WBTDCL — B1-ALIAS-005

- Official Department of Tourism page identifies WBTDCL and lists `https://www.wbtdcl.com/` as its website/online-booking link: https://www.wbtourism.gov.in/contact-us.
- Government of West Bengal page identifies WBTDCL as a Tourism Department unit: https://wb.gov.in/departments-details.aspx?id=D171020182119249&page=Tourism.
- Direct HTTPS opening of `https://www.wbtdcl.com/` returned 404 on 2026-11-28.
- `https://wbtdcl.wbtourismgov.in/` is WBTDCL-branded and exposes tourism booking/service content. No direct official cross-link/redirect or recruitment route was established in this check.

**Disposition:** entity attribution supported; exact host alias/canonical relationship and recruitment relevance remain unverified. Keep both records; no merge or host promotion.

## 3. Co-operative Service Commission — B1-ALIAS-008

- Live `https://webcsc.org/` identifies the West Bengal Co-operative Service Commission, provides its Kolkata address/contact and displays 2025 recruitment advertisements/notices and application links.
- Direct access to `https://webcsc.org.in/` was unavailable; no first-party cross-link/redirect was found.

**Disposition:** `webcsc.org` is the currently evidenced Commission host; .org.in remains unverified.

## 4. Madrasah Service Commission — B1-ALIAS-009 / Conflict 002

- Official recruitment notification dated 10-03-2026 at `https://wbmsc.com/2026/notice_recruitment_hm_nt.pdf` identifies the West Bengal Madrasah Service Commission and names `www.wbmsc.com` as its official website.
- On 2026-11-28, `https://www.wbmsc.com/` and `https://wbmsc.co.in/` root pages displayed generic CentOS-WebPanel test pages.
- A Commission verification letter is hosted at `https://srv1.wbmsc.co.in/trf23/29717.pdf`; document-host use does not establish root alias or current recruitment route.

**Disposition:** preserve distinct Municipal Service Commission, Medical Services Corporation and Madrasah Service Commission identities. Record root availability exception and keep .co.in alias unverified.

## 5. State Election Commission — B1-ALIAS-012

- `https://portal.wbsec.org/` identifies the State Election Commission and presents GEMS login.
- `https://portal.wbme.org/` identifies the same Commission and presents public election-results/contesting-candidate services.
- Both show the Commission's Kolkata address/contact; no redirect/canonical link/cross-link between the hosts was evidenced.

**Disposition:** same-body attribution supported; distinct service endpoints, not proven aliases. Preserve both.

## 6. Validation boundary

These checks do not complete adjudication of all 268 identities, 50 hostless rows, 42 source-URL gaps, 24 alias groups or 44 route deltas. The original 13-family + 2-listing dispute IDs/definitions remain unrecovered and distinct from the 19 family/44 route populations. No canonical authority, assignment, source route, reader/family, app, DB, migration, security, Cloudflare, deployment or production data was changed. B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; B3 not started; M6 closed.


### WBMSC public-label register refinement

The `B2_PUBLIC_LABEL_ADJUDICATION.csv` WBMSC row was refined to separate the Official domain identity (supported by the 10-03-2026 Commission recruitment PDF naming www.wbmsc.com) from the current root availability exception (generic server test page on 2026-11-28). The Commission document on srv1.wbmsc.co.in is not treated as proof that wbmsc.co.in is an alias. The label's evidence status remains VERIFIED for the stated identity claim; operational availability and merger/successor semantics remain qualified.
