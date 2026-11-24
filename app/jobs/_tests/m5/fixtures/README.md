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
