# M5 fixtures — recorded listing pages

Captured with curl (User-Agent "Mozilla/5.0 (Apexia M5 fixture capture)") on 2026-11-21T18:13Z (sandbox clock, UTC).
Stored unmodified. Checksums below. Re-capture is allowed; the tests depend on the recorded content, not on the live site.

| file | source URL | HTTP | state at capture | sha256 (first 16) |
|---|---|---|---|---|
| s3waas_alipurduar_recruitment.html | https://alipurduar.gov.in/notice_category/recruitment/ | 200 | EMPTY ("Sorry, no notice matched this category") | 20c6db8263fdc7e3 |
| s3waas_bankura_recruitment.html | https://bankura.gov.in/notice_category/recruitment/ | 200 | ITEMS (4 notices, table layout) | 5049d4521caf6274 |
| s3waas_bankura_recruitment_page2.html | https://bankura.gov.in/notice_category/recruitment/page/2/ | 200 | EMPTY ("no notice matched this category."); no pagination block | 05fd98087c3740bf |
Notes:
- P4 readiness (synthesis folder, P4_PARSE_READINESS.md) recorded 5 sample items for alipurduar.gov.in at probe time. At capture time it had none. Its item layout is therefore NOT verified by any fixture here.
- Bankura items include a cancellation notice and advertisements. Titles, dates and attachments are real publisher content and are used only as test inputs.
- Captured for WP-M5.2 on 2026-11-21 18:21Z (sandbox clock, UTC), one request, unmodified. Its URL is the next link on Bankura page 1.
- Bankura page 1 declares "Page - 1 of 42". Page 2 is empty and has no next link. The site's declared total does not match its own pages. Cause not established; recorded as a discrepancy, not resolved.


| wp_html_articles.html | SYNTHETIC: example.gov.in/notices/ | N/A | ITEMS (2 article cards; explicit terminal pagination nav) | 81f825ad355b2efd |
| wp_html_empty.html | SYNTHETIC: example.gov.in/notices/ | N/A | EMPTY ("No posts found."; explicit terminal pagination nav) | 06f6e439d83573e3 |

The two `wp_html_*` fixtures are hand-authored synthetic fixtures, not live captures and not evidence about any of the seven WordPress hosts. Their SHA-256 values are recorded above.


## WordPress source-table fixtures (25 November 2026)

The source capture bodies remain in `docs/m5/evidence/wordpress_host_captures/run-45478050982/`.

| Fixture | Assignment | Source URL | Source capture SHA-256 | Fixture-copy SHA-256 | Notes |
|---|---|---|---|---|---|
| `wordpress/scertwb_notifications_2026-11-25.html` | M5-FA-032 SCERTWB | https://scertwb.org/notifications/ | `59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8` | Preserved from capture text; see test pin | Subject/Date Published/Link; eight rows; the official www.scertwb.org file origin is explicitly allow-listed only for this profile. |
| `wordpress/wbtidcl_careers_2026-11-25.html` | M5-FA-060 WBTIDCL | https://wbtidcl.com/careers/ | `7c7adf551281d2b0c6e402efe53b6d06212ed329bd1b610fc8e20cb6c8318310` | `0443fdfd66f63850b98ea4c2af269cf829be02f884ffe2f304d50bf14cf5e2a9` | Repository text round-trip normalised the copy; the raw capture and original body hash remain separately in the evidence folder and Actions artifact. |

The raw capture SHA-256 is not interchangeable with the fixture-copy SHA-256. The Stage 1 parser fixture is deliberately pinned to the bytes committed under the fixture path; the original response hash remains in the capture manifest. Rows with blank attachment hrefs retain no attachment. Two WBTIDCL rows with the same title/description but different date cells are distinct source rows and must not be merged.

The table reader's single-page terminal flag is permitted only in a VERIFIED per-host profile containing the exact capture path/hash in `terminal_evidence`. Without this evidence, the parser does not claim pagination completeness.

| `wordpress/wbswc_job_opportunities_2026-11-25.html` | M5-FA-037 WBSWC | https://warehousingwb.com/documents/job-opportunities/ | `7690097a2e9aaf8755a816841e7123439a9537d937af2289784ccad44434a594` | Git blob `f36352e6d3fb76473c888a7e46aa24e4e85ac77f` | 27 table rows including header; 26 source records; Jobs is a published/displayed label (not application deadline); Summary is exact title; Details is the source PDF link. |

The separate P4 `/vacancy/` route was captured at run-45480588442 as well. It contains apparent demonstration/test rows (e.g. "dev", "ting ting", implausible numeric values and unrelated image attachments), so it is not registered as a recruitment reader target. WBSWC Notice and Tenders routes remain separate categories.

| `wordpress/calcuttatramways_career_2026-11-25.html` | M5-FA-006 CTC | https://www.calcuttatramways.com/career/ | `2544641440e28cf5b8d001aa7a94758d0b6d8c65fa4b8fb7d97c5421090acec4` | Git blob `0b510e02f50e83149d87c45ac3ffaf901184c511` | One descriptive notice link group with two same-origin PDF attachments; no displayed publication/closing date, so not evidence of a currently open vacancy. |


## WBMSC custom ASP/JSP capture — title-only classifier evidence (25 November 2026)

The official-source GET capture is stored at `docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html` (Git blob `43b9ebd917821a26622f9b91b080d4496b16915b`; raw response SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`). Its manifest is `docs/m5/evidence/custom_host_captures/run-45691273691/manifest.json` (Git blob `f786d176525986ff75bd06dda58df326ebfcf76c`). The manifest records a preceding robots request to `https://wbmsc.gov.in/robots.txt` returning HTTP 404 / `ROBOTS_NOT_FOUND_NO_RULES` (body SHA-256 `9481fb71e4a1b696cfd9664a0603901949dd18d3634f808ce30f137668852d19`), followed by the same-origin listing GET returning HTTP 200 from `https://wbmsc.gov.in/recruitment-notice.php`.

The capture contains 68 table records with Description, Recruitment No and Date columns. Session490 uses it only as title-level classifier evidence (including nine real Call Letter titles); the 68 relative PDF hrefs are preserved as source metadata and **were not fetched**. The listing was captured on 25-Nov-2026 and is not evidence that any vacancy remains current. WBMSC remains P4-reconstructed under `M5-FA-051`; its reader profile and pagination are NOT ASSESSED, and no Stage 1 cards were emitted. This capture does not settle family/authority identity or approve a parser.



## Session531 — current family fixture coverage cross-reference (17 December 2026)

The earlier carry-forward summary saying that no WordPress or custom fixtures existed is superseded by the source-bound evidence now in the tree. The following is a coverage inventory, **not** a declaration that all reader families or O1 have passed.

| Reconstructed P4 family label | Current committed source evidence | Important limit |
|---|---|---|
| S3WaaS (25 assignments) | Alipurduar EMPTY; Bankura ITEMS; Bankura page-2 EMPTY fixtures above | Two hosts only; Bankura's page-1 declared 42 pages are not reconciled by the empty page-2 response. |
| WordPress (7 assignments) | Four HTML fallback fixtures: SCERTWB, WBTIDCL, WBSWC and Calcutta Tramways; tests are in `app/jobs/_tests/m5/test_wp_html.py` | The other three are explicitly disposed as robots-blocked, P4-route scope mismatch, or document archive. Generic EMPTY/UNRECOGNISED fixtures are synthetic, not additional real-host listings. |
| Custom ASP/JSP (14 assignments) | WBCSC source capture + `test_custom_wbcsc_reader.py`; WBMSC source capture + `test_custom_wbmsc_reader.py` | Both real source results remain PARTIAL; WBCSC has enabled Next/Last postback controls and WBMSC has no positive terminal-page evidence. Both emit zero Stage 1 cards. |
| Custom HTML (14 assignments) | SHG (M5-FA-033) historical recruitment-page capture | Historical-only 2015–2020 notices; no verified current feed reader. The other 13 assignment rows are NOT_ASSESSED. |
| NIC portal (2 assignments) | No source capture/fixture/reader evidence in the current M5 tree | Both assignment rows remain NOT_ASSESSED. |

**Family-label caveat:** these five denominators derive from the reconstructed P4/M5 assignment overlay. They are useful for engineering coverage inventory only; they are not an owner-approved family/identity adjudication and must not be conflated with the 13+2 formal CF-M5-07 dispute set.

**Custom source-test locations:** WBCSC capture `docs/m5/evidence/custom_host_captures/run-45569485098/wbcsc-org-in/route-01.html` (manifest `run-45569485098/manifest.json`); WBMSC capture `docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html` (manifest `run-45691273691/manifest.json`). Source-bound reader tests validate retained rows and fail-closed behavior; the real captures do not establish pagination completion or publication eligibility.
