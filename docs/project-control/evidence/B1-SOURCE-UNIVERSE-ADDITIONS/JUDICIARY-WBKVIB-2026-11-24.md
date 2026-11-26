# B1 — Senior adjudication of 25 official website additions (2026-11-24 recovery)

**Source submission:** `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621`  
**Senior review date:** 27 November 2026 (Asia/Kolkata)  
**Disposition:** accepted as bounded B1 discovery evidence only; no canonical additions or role writes.

## 1. Count and reconciliation

The submitted CSV contains 25 rows, 25 distinct hostnames and zero exact hostname overlaps with the current 268-row `authorities.json` when normalised by lowercase hostname and removal of a leading `www.`.

| Source type | Rows | Disposition |
|---|---:|---|
| District judiciary | 22 | Officially listed district-court sites; keep recruitment role per site to be verified |
| Special courts | 2 | Officially listed Kolkata City Sessions and Presidency Small Causes court sites |
| Statutory board | 1 | West Bengal Khadi & Village Industries Board, official site and statutory identity |
| **Total** | **25** | Distinct sites absent from the 268 exact-host boundary |

The official eCourts West Bengal selector shows 25 individual court-site entries: 22 district courts plus Kolkata City Civil Court, City Sessions Court and Presidency Small Causes Court. City Civil Court is already represented in the current 268-row corpus; the other 24 court hosts appear in the submitted candidate CSV. The 25th addition overall is the separate WBKVIB host.

The current eCourts selector's indexed snapshot omits Alipurduar in one older crawl and includes it in the newer listing. The direct Alipurduar District Court page is current as of 23 November 2026 and identifies itself as the District Court of Alipurduar; its site exposes a Recruitments section and dated 2026 notices. Retain the selector snapshot variance as a retrieval/version note, not as a reason to drop Alipurduar.

## 2. Official-source verification

### Judiciary websites

Primary directory: `https://ecourts.gov.in/ecourts2.0/?p=dist_court/wb` — official eCourts West Bengal directory, maintained by NIC / Ministry of Electronics & IT. Individual district websites provide court-specific services and notices. The Supreme Court of India's e-Committee describes the District Courts Portal as a gateway to 688 individual District Court websites and states that individual sites carry judicial-officer lists, recruitment announcements, circulars, jurisdiction and court services: `https://ecommitteesci.gov.in/service/district-courts-portal/`.

Direct current Alipurduar sample: `https://alipurduar.dcourts.gov.in/`. The page labels itself District Court of Alipurduar, has a Recruitments navigation item, displays 2026 notifications and states content ownership by District Court, Alipurduar. Its footer reports Last Updated 23.11.2026. The displayed announcements include notices dated 14 October 2026, September 2026 and August 2026; this proves recent recruitment-related content, not that applications are still open on the review date.

The directory linkage is strong official-site evidence for all listed court subdomains. It does **not** prove that all 24 sites have an active vacancy at this moment, or that every district site is a separate legal recruiting authority. Preserve the 24 websites as separate site/route identities, then classify each notice issuer/employer/advertising authority and application destination independently.

### West Bengal Khadi & Village Industries Board

Primary site: `https://www.wbkvib.org.in/khadi/index.html`. The Board's own site states that it is a statutory body established under West Bengal Act XIV of 1959, began functioning on 1 April 1960, and operates under the Department of Micro, Small & Medium Enterprises and Textiles. Its Act is also available on the Board domain. This verifies the organisation and its own website. It does not yet establish a current recruitment listing/application route; keep that role unverified until a specific first-party notice page is reviewed.

Do not count `wbkhadi.com` as another Board website: the Board's site links it as an e-commerce marketplace.

## 3. CSV validation

Senior-side structure check:
- 25 data rows;
- 25 unique hosts;
- 25 unique entities in the submitted row labels;
- 0 exact host overlaps with the 268-row current source-host boundary;
- 22 judiciary + 2 special court + 1 board type counts;
- City Civil Court is excluded from additions because the exact host is already represented.

No semantic alias graph was executed by the junior's exact-host comparison. The count is therefore an exact-host candidate addition count, not a fully adjudicated count of independent legal entities or recruitment agencies. The official directory is the authoritative source for the directory relationship; direct captures are individually recorded only for the sample sites in the source handoff.

## 4. Integration rules

- Add these 25 records to the B1 evidence inventory only.
- Do not append them to `public/data/jobs/authorities.json`, any canonical register or search index during this review.
- Keep `site`, `authority`, `recruitment route`, `notice issuer`, `exam-conducting body` and `application host` as separate relationships.
- For court notices, preserve the actual district judgeship/committee issuer and the notice's exact source link. A central eCourts directory link does not establish the employer/issuing committee for a specific post.
- Do not infer a currently open application from a recent publication date or a menu item named Recruitments.
- Preserve the City Civil Court existing-corpus exclusion; do not duplicate it as an addition.

## 5. B1 next sequence

1. Incorporate this 25-host set as a separate, evidence-backed judiciary/board discovery batch.
2. Compare each host against all existing host aliases and routes, not only exact hostname, when B2 permits semantic reconciliation.
3. Classify whether each court site publishes recruitment notices itself, is merely a directory, or routes to a recruitment committee.
4. Capture a small representative sample of notices and document the recruitment/application roles; do not use sample evidence to infer every court's live vacancy status.
5. Keep the other unverified candidates in the 54-row and candidate lead registers separate; do not inflate the addition count with candidate domains.
