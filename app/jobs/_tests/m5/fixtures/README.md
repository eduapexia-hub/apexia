# M5 fixtures — recorded listing pages

Captured with curl (User-Agent "Mozilla/5.0 (Apexia M5 fixture capture)") on 2026-11-21T18:13Z (sandbox clock, UTC).
Stored unmodified. Checksums below. Re-capture is allowed; the tests depend on the recorded content, not on the live site.

| file | source URL | HTTP | state at capture | sha256 (first 16) |
|---|---|---|---|---|
| s3waas_alipurduar_recruitment.html | https://alipurduar.gov.in/notice_category/recruitment/ | 200 | EMPTY ("Sorry, no notice matched this category") | 20c6db8263fdc7e3 |
| s3waas_bankura_recruitment.html | https://bankura.gov.in/notice_category/recruitment/ | 200 | ITEMS (4 notices, table layout) | 5049d4521caf6274 |
Notes:
- P4 readiness (synthesis folder, P4_PARSE_READINESS.md) recorded 5 sample items for alipurduar.gov.in at probe time. At capture time it had none. Its item layout is therefore NOT verified by any fixture here.
- Bankura items include a cancellation notice and advertisements. Titles, dates and attachments are real publisher content and are used only as test inputs.
