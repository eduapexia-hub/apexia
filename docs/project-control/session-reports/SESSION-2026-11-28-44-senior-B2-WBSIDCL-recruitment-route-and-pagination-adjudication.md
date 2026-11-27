# Senior Session 44 — WBSIDCL recruitment-route and pagination adjudication

- Date: 2026-11-28 (Asia/Kolkata)
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Scope: B2 only; no B3 work, no application submission, no canonical or assignment change.
- Existing PR #10 remains the B2 integration vehicle; no merge performed.

## 1. Why this investigation was necessary

The Session 30/31 disposition for M5-FA-057 described the P4 notice-circular page as a mixed notice page with no recruitment observed, but that conclusion was based on the first captured page and did not include all pagination or the site's separate Recruitment menu. Session 44 expands the evidence without rewriting earlier records.

## 2. Robots-first capture

Final capture workflow [run 46073053845](https://github.com/eduapexia-hub/apexia/actions/runs/46073053845) succeeded. It checked `https://www.wbsidcl.in/robots.txt` first; response was HTTP 404 (no published robots rules), which the existing capture policy treats as no published rules. It then made same-origin HTTPS GET requests only.

- 13 route entries captured.
- 12 returned HTTP 200.
- One route, `/index.php/others/downloads/recruitment`, returned HTTP 404 and is not accepted as a route.
- No external origins fetched.
- No WordPress API probes, authentication, form submissions, application submissions, proxy, TLS bypass or retries.
- 2 MiB response cap retained.

The final run captured:
- Notice-board pages 1, 2 and 3 at `/index.php/others/downloads/notice-circular`, `?start=10` and `?start=20`.
- The Consultant (Task Force) notice detail and PDF attachment.
- The Technical Advisor (Electrical) notice detail and PDF attachment.
- The 02.04.2025 corrigendum detail and PDF attachment.
- The dedicated `/index.php/recruitment` page, the 2026 retired-officers notice detail and PDF attachment.
- The `/index.php/others/downloads/recruitment` negative route (404).

## 3. Pagination and content census

The notice-circular page is paginated, not a single flat page:
- Page 1: 10 notice items.
- Page 2: 10 notice items.
- Page 3: 8 notice items.
- Total: 28 notice items.
- Page 3 shows Start/Previous but no Next/End; it is the terminal page in the current listing.

The page-3 notice items include two recruitment-related notices. Page 1 and page 2 did not show recruitment-related items in their captured notice titles. This closes the specific page-1-only pagination gap, but does not prove that all historic notices ever published by the authority have been archived.

## 4. Recruitment notices adjudicated

### 4.1 Consultant (Task Force) — historical 2025

- Advertisement No. WTL/MSMET-TF/ADVT/25-01, dated 02.05.2025.
- 74 positions: 60 district-level, 12 zonal-level and 2 headquarters-level.
- Purely temporary and contractual through a third-party agency, Webel Support Multipurpose Service Co-operative Society Limited.
- Last date: 25.05.2025, 24:00 hours.
- Status on 28.11.2026: CLOSED / HISTORICAL.

The 13-page PDF was text-extracted directly with pypdf; SHA-256 `81f54dd9af9e4c870b36f1ee8be805b67ee47783a66fd304d7ae867f74b15bdf`. Capture run: 46071721110.

### 4.2 Technical Advisor (Electrical) — historical 2025

- Advertisement No. 01/ESTB/WBSIDCL of 2024-2025, published 12.02.2025.
- One post, temporary and contractual.
- Walk-in interview: 05.03.2025; registration 11:00–12:00; interview from 12:30.
- Initial engagement: six months, extendable; age limit 65 as of 01.01.2025.
- Status on 28.11.2026: CLOSED / HISTORICAL.

The three-page scanned PDF was OCR-extracted using Tesseract at 200 dpi. OCR uncertainty is explicitly retained. SHA-256 `c4e6937e3bf9628914ede5ec804a4546af6e353c6c39d9e604a9df87f56a5d84`. Capture run: 46072156865.

### 4.3 Retired Government Officers — 2026, now closed

- Memo No. SB2/4098B/26-27, dated 14.10.2026.
- Contractual engagement as Investor Handholding & Technical Support Officers.
- One-year tenure, renewable upon satisfactory service.
- Eligible retired officers from specified departments at Deputy Director / Deputy Secretary rank or above.
- Applications by CV and supporting documents were due by 04.11.2026.
- Status on 28.11.2026: CLOSED; deadline has passed.

The one-page PDF was text-extracted directly with pypdf; SHA-256 `451ca5342df0765cce78bc01999a71f133f8fe6336998b35051139fe95032861`. Capture run: 46073053845.

### 4.4 Corrigendum correctly excluded from recruitment

The 02.04.2025 corrigendum modifies an RFP for setting up Power Textile manufacturing/processing units at Ashokenagar and Kalyani Integrated Textile Parks. It extends an RFP submission deadline to 04.04.2025 and changes EMD payment mode. It is procurement, not recruitment. The one-page scanned PDF was OCR-extracted; SHA-256 `7fecea6e7fed1bb341218569fa507241caa0c09536cb38a5af4acb134c94e997`. Capture run: 46072156865.

## 5. Correct route-role disposition

M5-FA-057 now has three distinct route roles:
1. Historical root `https://www.wbsidcl.in/`: general entry.
2. P4 notice-circular route: mixed notice board with 28 current-listing items and two historical recruitment notices on page 3.
3. Dedicated recruitment route `https://www.wbsidcl.in/index.php/recruitment`: one 2026 retired-officers engagement notice, now closed.

The similar-looking `/index.php/others/downloads/recruitment` path returned 404 and is not accepted. These paths are not merged as aliases. No canonical identity, host or assignment change is made.

Added `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION44.csv`; Session 30/31 history remains unchanged. The prior "no recruitment observed" disposition is superseded by this expanded page and route evidence.

## 6. Offline extraction and provenance validation

GitHub Actions [PDF extraction run 46074515160](https://github.com/eduapexia-hub/apexia/actions/runs/46074515160) passed:
- Four PDF extraction/provenance tests passed.
- Embedded-text extraction for the Consultant and 2026 retired-officers PDFs.
- Tesseract OCR for the scanned Technical Advisor and RFP corrigendum PDFs.
- Per-file source capture run IDs are recorded correctly.
- OCR/no-OCR limitations are recorded per PDF.
- No network access in extraction code; all PDFs came from already captured repository evidence.

## 7. Disposition and remaining work

M5-FA-057 route-role and current-listing pagination questions are evidence-adjudicated. No current open vacancy is confirmed as of 28.11.2026. This does not close all 44 route differences or establish a complete historic archive.

B2 remains IN_PROGRESS / NOT ACCEPTED. R-001/R-002 remain BLOCKED pending original historical dispute recovery or owner-approved replacement methodology; R-003 remains OPEN. M5 remains NOT ACCEPTED. B3 NOT STARTED; M6 CLOSED.
