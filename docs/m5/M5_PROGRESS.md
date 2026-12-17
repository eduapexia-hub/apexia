

## Session544 — WBMSC strict reader candidate (17 December 2026)

A bounded parser-hardening change was committed on PR #35: exact pinned URL, exact single table/header, strict four-cell and matching-link checks, same-origin PDF-only attachment URLs, fixed 68-row/serial contract, strict weekday round-trip date parsing, and a permanently incomplete pagination state for the one-page saved capture. Tests now call the shared family_reader.build_cards publication gate and preserve Session541's independent extraction of all 68 raw HTML rows. Duplicate target PDF rows 37 and 63 remain two distinct source observations.

Exact PR #35 head 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6 passed integrated Actions 50044910308 (6/6); M5 Python/offline suite passed 313/313. No PDF/source network access, reader registration, family assignment, canonical data change or Stage 1 publication. WBMSC remains SOURCE_CAPTURED_REVIEW_PENDING / NOT_ASSESSED; PARTIAL / pagination unproven / zero Stage 1. O1/O2 remain partial/open; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

# M5 progress log (append-only)

Branch `jobs/m5-readers`. Base `main` = `39f0929b5b389dfee6036e9c20e69b67d5449327` (verified via `git ls-remote` and clone; `origin/main` == base).

## 2026-11-24 — Pass A (recovery and baseline)
- Bootstrap script named in the directive (`APEXIA_SAFE_RECOVERY_BOOTSTRAP.sh`) is NOT present in the workspace or uploads. Its steps were performed by hand: clone of `origin` into `/home/user/m5_build/apexia`, then `git checkout -b jobs/m5-readers 39f0929...`. Recorded as a provenance limitation.
- Credential: project token read from `apexia_kit/secrets.env` at runtime, passed via environment, never written to a file or command line. Token value is not in the repository.
- Baseline raw output: `docs/m5/evidence/recovery_A/baseline_raw.txt`, `unittest_baseline_raw.txt`. Result: 32 tests OK; compileall exit 0.
- Checked-in M5 files: `reader_table.py` 7,017 B; `discovery.py` 5,704 B; `test_reader_table.py`; `test_discovery.py`; fixtures (3 HTML + README). Matches directive §1.
- Old-workspace artefacts (`contract.py`, `family_reader.py`, `wp_rest.py`, etc.) are NOT on main. They are leads only, not recovered into this branch.
- Preserved archive of the old workspace: `/home/user/preserved_archive/20261124T064927Z/` (tar + SHA256SUMS). Unversioned; not a Git backup.

## 2026-11-24 — Pass B batch 1 of 3 (rows 1–25)
- `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` written by `docs/m5/evidence/register_source/build_register.py 1`.
- Source: `P4_PARSE_READINESS.md` (sha256 `4e5d635d…ab8`, copied into the repo) and checked-in `public/data/jobs/authorities.json`.
- Every row labelled RECONSTRUCTED_FROM_P4; profile UNRESOLVED; pagination/layout NOT_MEASURED; no capture hash yet.
- Checks: 25 rows, unique host, unique slug, unique id.

## 2026-11-24 — Pass B batches 2 and 3 (rows 26–62)
- `build_register.py 2` → 50 rows; `build_register.py 3` → 62 rows. Final: s3waas 25, wordpress-rest 7, custom 28, nic 2 (= 62). Uniqueness of id, normalised host and slug: OK.
- Each batch committed separately (commits `0d1edb6`, `2885814`).

## 2026-11-24 — Pass C (shared contract, classifier, tests) — partial
- Read checked-in `reader_table.py` and `discovery.py` in full before changing them (directive §6). Gaps found: only first attachment kept; corrigendum matched "Amendment Act"; panel matched "Panel Door"; application matched tender titles; no label per attachment (fixed here).
- New: `app/jobs/_watch/contract.py` (SCHEMA_VERSION `m5-contract/1`; six kinds one-to-one; `classify_kind` shared by reader and Stage 2; Stage 1 card with checksum; Stage 2 refuses altered/missing cards).
- Changed: `reader_table.py` — imports the shared classifier; keeps every attachment with raw label and resolved URL; `attachment_url` kept for compatibility.
- New tests (offline, stdlib): `test_classification_cases.py`, `test_contract.py`, `test_register.py`. Full M5 suite: 63 tests (32 pre-existing + 31 new). See raw output in `docs/m5/evidence/final_pass_c/`.
- Break-it proof: `docs/m5/evidence/breakit/run_breakit.py` → `breakit_results.txt`. Five defects each FAIL, each restore PASSes, source checksums unchanged.
- Not yet done: WordPress REST readers and fixtures; S3WaaS profile expansion; custom profiles; NIC readers; archive adapter; M5_EXIT_REPORT; M5_COVERAGE.csv; handover entry; full Next build. M5 is OPEN.
- M6 feasibility: `docs/m5/M6_FREE_TIER_FEASIBILITY.md` (report only). Verdict NOT ESTABLISHED.


## 2026-11-25 — Recovery build checkpoint (branch `jobs/m5-primary-recovery`)
- Accepted M4 base: `39f0929b5b389dfee6036e9c20e69b67d5449327`. The recovery branch was independently compared with `main`: 7 commits ahead, 0 behind at checkpoint HEAD `02b8f9bffc85fa6df6ef28e55a8bd978ca0266fd`.
- The toolkit repository `eduapexia-hub/agent-toolkit` is now accessible. Its verified default branch contains environment bootstrap, restore, verify, persistence and intake scripts; it does not contain the missing M5 reader implementation. The Apexia product repository remains the product source of truth.
- Added `app/jobs/_watch/wp_rest.py` and `app/jobs/_tests/m5/test_wp_rest.py` (implementation commit `2f262942716110f11953e8f9f7209a81c266e7ef`). This is an injected-fetch, offline-testable REST reader; it discovers public types using their actual `rest_base`, follows same-origin pagination evidence, records stop/completeness states, captures source text and attachment links, and adapts eligible complete results through the shared Stage 1 contract.
- Extended the shared Stage 1 card to retain reader-native `source_fields` under the card checksum, and the WordPress adapter now preserves the original WP post JSON (including rendered body and publication/modified timestamps). The WP `date` and `date_gmt` values are not written into application start/end date fields. Commit: `fd46877a7e809cc25040d4f0cc646b4dd530c3f1`.
- Corrected pagination completeness where `X-WP-TotalPages` and `X-WP-Total` are absent but a same-origin `rel=next` chain is present. The final response without a next link now records `REL_NEXT_CHAIN_EXHAUSTED` / `rel-next-chain` as complete; a non-empty response without either headers or a next relation remains PARTIAL. Commit: `02b8f9bffc85fa6df6ef28e55a8bd978ca0266fd`.
- Added offline tests for REST discovery, custom types, empty and malformed responses, attachment links, duplicate items, pagination-header absence, cross-origin rejection, real shared-contract Stage 1 cards and rel-next-only completion. The test file currently contains 14 test methods.
- **Verification limitation:** these new tests have not yet been run against the complete recovered repository in a canonical shell in this session. Do not copy a prior conversational pass claim into evidence. Run `python3 -m unittest discover -s app/jobs/_tests/m5 -p 'test_wp_rest.py' -v` from the repository root and capture exact output before treating the suite as PASS.
- M5 remains OPEN. WordPress assignments are not source-profile validated; HTML fallback, attachment relation expansion/metadata, all S3WaaS/custom/NIC profiles, archive integration, 1,180-item classifier audit, 93/96 archive reconciliation, quota reconciliation, complete break-it matrix, M4 regressions, Gates A–P, preview and production-untouched proof remain outstanding.


## 2026-11-25 — WordPress HTML fallback page-reader slice
- Added `app/jobs/_watch/wp_html.py` and `app/jobs/_tests/m5/test_wp_html.py`; implementation commit `45b3ee10cae1c99efa4d90771b6fa853d9ab385f`.
- The parser reads captured HTML only. Its default item container is `article`; host-specific item/title/excerpt class profiles can be passed after the actual source structure is inspected. It retains headings, same-origin detail URLs, every recognised file link with label, and displayed/`datetime` publication-time evidence in `source_fields`.
- Publication time is not mislabelled as an application start/end date. A visible next-page link leaves a single-page result PARTIAL; cross-origin next links are not followed; titleless configured items make the page PARTIAL even when other items were read. Stage 1 cards are emitted only when an explicit pagination container shows no next page.
- Added synthetic-only fixtures `wp_html_articles.html` and `wp_html_empty.html`; SHA-256 prefixes and synthetic status are documented in `app/jobs/_tests/m5/fixtures/README.md`.
- Current HTML fallback tests: 9 test methods. They have not yet been run in the canonical project shell. Run `python3 -m unittest discover -s app/jobs/_tests/m5 -p 'test_wp_html.py' -v` from the repository root and retain exact output before declaring PASS.
- This is a page-reader foundation, not all seven WordPress host profiles, not multi-page traversal, and not live-source validation. M5 remains OPEN.


## 2026-11-25 — WordPress HTML pagination traversal slice
- Added `discover_listing(start_url, fetch, ...)` to `app/jobs/_watch/wp_html.py`; commit `30ad56c0824d602e048e9743ba9aba47722f5b80`.
- Traversal follows only source-provided `rel=next` or recognized pagination-container next links. It rejects cross-origin hops, detects URL loops, caps pages at 200, makes one fetch attempt per page, preserves already-read items after a later-page failure, and counts within-listing duplicate items.
- Completion requires pagination evidence and a terminal page. Missing pagination evidence, unrecognised pages, titleless item containers, loops, off-origin links, page bounds and fetch/HTTP errors all remain PARTIAL.
- Added six traversal tests; WordPress HTML test module now contains 16 test methods. Combined WordPress REST + HTML modules contain 30 test methods, not yet run in the canonical project shell.
- M5 remains OPEN. The next engineering slice is to centralize Stage 1 card publication behind one common family-reader adapter so REST and HTML cannot drift into separate publication paths, then add the REST/HTML dispatch/fallback orchestration.


## 2026-11-25 — Common WordPress Stage 1 gate and dispatch
- Added `app/jobs/_watch/family_reader.py` and `app/jobs/_tests/m5/test_family_reader.py`; commit `e784d505003a15e10ea5767a11975207d47d5d7e`.
- Both WordPress wrappers now delegate Stage 1 publication to the single family-reader gate. It requires a complete pagination state, absolute HTTP(S) listing/source/attachment URLs, authority/host identity, capture provenance, and valid reader-native source fields. It verifies Stage 1 checksums and produces Stage 2 records; any rejected item causes atomic rejection of the whole batch.
- Added parity tests (10 methods) for REST/HTML card shape, source-field retention, capture retention, empty listings, incomplete listings and invalid data.
- Added `app/jobs/_watch/wp_dispatch.py` and `app/jobs/_tests/m5/test_wp_dispatch.py`; commit `c0022d7dcd75d018f10dc7e6675114cdebb96d85`.
- Dispatcher uses REST only when API-index and public-type states are READY and the API root is same-origin with the listing. It uses HTML only when a host-specific profile is explicitly VERIFIED. It selects one complete reader, never merges a partial REST batch into HTML output, and does not contact skipped/unverified routes.
- Dispatcher tests: 9 methods. WordPress offline test modules currently contain REST 14 + HTML 16 + common adapter 10 + dispatcher 9 = 49 test methods. **None of these 49 has yet been verified in the canonical project shell during this recovery pass.**
- Current branch checkpoint: `c0022d7dcd75d018f10dc7e6675114cdebb96d85`; GitHub comparison to `main`: 16 ahead, 0 behind; merge base remains accepted M4 `39f0929b5b389dfee6036e9c20e69b67d5449327`.
- Next defect to address: `_links.wp:attachment` is currently represented as though the relation endpoint itself were a downloadable file. This must be corrected by resolving only the exact source-provided media relation, retaining relation failures as evidence, and extracting the actual media `source_url`; do not silently count a media API endpoint as a document download.


## 2026-11-25 — WordPress media attachment relation resolution
- Corrected `app/jobs/_watch/wp_rest.py`: `_links.wp:attachment[].href` is no longer counted as a downloadable document. It is retained separately as an attachment relation; direct file links in rendered post content remain in `attachments`.
- Added `resolve_attachment_relations(result, fetch)`, which follows only exact same-origin relation URLs and source-provided pagination links, performs one attempt per URL/page, extracts only valid absolute media `source_url` values, deduplicates file URLs, and preserves media response objects + page outcomes under `source_fields.wordpress_media_resolution`.
- HTTP denial, malformed media object/collection, missing `source_url`, off-origin relation, incomplete pagination, loop, page bound and fetch exception are explicit incomplete outcomes. They change an otherwise ITEMS result to PARTIAL. The common Stage 1 gate refuses to publish until all advertised media relations resolve or explicitly return an empty relation.
- Updated `wp_dispatch.py` to resolve REST media relations before common Stage 1 publication. A partial REST result may fall back to verified HTML, but the two readers are never merged.
- Expanded REST media tests and dispatcher integration tests. Latest test inventory: REST 22 + HTML 16 + family adapter 10 + dispatcher 10 = 58 methods. **No canonical-shell execution evidence exists yet; these counts are not test results.**
- Implementation commits: `313c63c0f664e2ecea1b3123cdb072d576ea5961` and `990bf510a716c43622d33b3f971879afce6e53a9`.
- Current branch HEAD: `990bf510a716c43622d33b3f971879afce6e53a9`. GitHub comparison: 19 ahead, 0 behind; merge base accepted M4 `39f0929b5b389dfee6036e9c20e69b67d5449327`.
- Next bounded slice: capture provenance. Record requested URL, HTTP status, safe response metadata, body length and SHA-256 per page for REST and HTML; attach page-level capture manifests to Stage 1 capture provenance. No claims about redirect/final URL unless the injected fetcher supplies it.


## 2026-11-25 — Per-page source capture provenance
- Added `app/jobs/_watch/source_capture.py` (`m5-source-capture/1`) with safe response-header allowlisting, body byte length/SHA-256, explicit bytes-vs-decoded-text labelling, caller/runner timestamp source, optional supplied final URL and redirect chain. Authorization, Cookie and Set-Cookie headers are excluded. Added fetch tuple normalizer for 2/3/4/5-field injected response shapes.
- Added capture manifests to every REST collection page and every media-relation page, including HTTP errors and malformed responses where a body was received. A supplied cross-origin final URL is recorded but the response is not parsed as a trusted page; the read remains PARTIAL.
- Added capture manifests to every HTML traversal page. Byte HTML is hashed before decoding; content-type charset is used when available, with a recorded UTF-8 replacement fallback if decoding fails. Supplied cross-origin final redirects are recorded and not parsed.
- Added page-capture aggregation in `family_reader.py`: listing-page capture manifests and WordPress media-relation page manifests are embedded into each Stage 1 `capture.page_captures`, so the card checksum covers capture provenance. No redirect destination is inferred where the injected fetcher does not supply one.
- Test inventory now: source-capture helper 7 + WordPress REST 23 + WordPress HTML 18 + family adapter 10 + dispatcher 10 = **68 test methods**. This is only a source inventory; no canonical project shell test execution has been evidenced and no PASS is claimed.
- Implementation commits: `b35b4201ab35d751581601bdb2e6ba56a5e0d083` (capture helper), `546319b34fb8abe4a134ac48f311a34fab88eb77` (tuple normalizer), `fa805145a2171a0d1d3d62d242be1a7b08cc169f` (REST/media page captures), `d3b7a1ee793567b3c00cbdd4ce1aaddad4cd856c` (HTML page captures), `fe5f0cfe445d94a885626361a4a7b59bc90b85be` (Stage 1 page-capture merge).
- Current branch HEAD: `fe5f0cfe445d94a885626361a4a7b59bc90b85be`. Compare to main: 25 ahead, 0 behind; merge base remains accepted M4 `39f0929b5b389dfee6036e9c20e69b67d5449327`.
- Next work: harden capture completeness and item-to-page provenance mapping (so each notice identifies its actual source page); then begin verified per-host WordPress profile inventory and source-specific fixtures. No live source coverage is claimed from synthetic profiles.


## 2026-11-25 — WordPress attachment resolver integration, hardening and verification
- Resumed from the live remote branch jobs/m5-primary-recovery, whose pre-change HEAD was ee749ab0777f4583b9beb6ebe43afb88c2b3d509 (27 commits ahead of main, 0 behind).
- Hardened app/jobs/_watch/wp_rest.py media relation traversal: persistent pagination totals, next-page bounds, empty intermediate pages, strict normalized origin checks, redirect-chain origin checks, invalid API root/attachment data handling, immutable deep-copy result.
- Updated app/jobs/_watch/wp_dispatch.py to preserve attachment resolution completeness/errors in attempt evidence. Added dispatcher integration coverage for fail-closed REST media relations and VERIFIED HTML-only fallback without merging partial REST results.
- Added 8 resolver regression tests, including total-header retention, page-bound violations, empty-page continuation, cross-origin intermediate redirects, invalid API root, malformed attachments and input immutability. Extended success coverage to assert Stage 1 includes the exact item-page and media-page capture manifests.
- Added .github/workflows/m5-reader-tests.yml for compileall + the complete offline M5 Python unittest suite. The first run passed all tests but failed artifact upload due to an invalid artifact name containing a backslash; the workflow was corrected and the next run succeeded.
- Verified final checkpoint: 8cf67ca47e80f6fef932915552f7c12a89e2ff31; branch jobs/m5-primary-recovery.
- GitHub Actions run 45475170433: CPython 3.13.18; compileall exit 0; full command python -m unittest discover -s app/jobs/_tests/m5 -p 'test_*.py' -v; 140 tests, 0 failures, 0 errors, 0 skips; OK. Duration 0.196 s.
- Raw output artifact: https://github.com/eduapexia-hub/apexia/actions/runs/45475170433/artifacts/14959191767, artifact ID 14959191767, SHA-256 ebc11ac3a3f44d86ba92aa1ae23bf14f448cfe0a04b913aea49155995a8a92de.
- This PASS applies to the 140-test offline M5 Python suite and compile check on this commit only. It does not establish live coverage for any of the seven WordPress hosts or close M5.
- Overall M5 remains OPEN/PARTIAL. The 62-row register is still reconstructed from P4 and the seven WordPress assignments remain unresolved. Next slice: source-verified per-host WordPress profile discovery and captures for Anagraha, Calcutta Tramways, SCERTWB, WarehousingWB, WBGDRB, WBLLROA and WBTIDCL.


## 2026-11-25 — Seven WordPress host route research leads
- Added docs/m5/evidence/wordpress_host_route_research_2026-11-25.md.
- Identified route leads for Anagraha (/all_notice), Calcutta Tramways (/career/), SCERTWB (/notifications/), WBSWC (/notice/, /tenders/, /documents/job-opportunities/), WBLLROA (/notifications/ and document pages), and WBTIDCL (/careers/).
- WBGDRB requires special identity/content review: /about identifies the Board, but indexed homepage material contains unrelated recruitment articles. No unrelated content or non-corpus portal was used as an alternative source.
- This is web route discovery only. No raw body/headers/HTTP capture or SHA-256 has been produced here; no /wp-json/ result is claimed. All seven WordPress assignment rows remain RECONSTRUCTED_PROFILE_OPEN / UNRESOLVED.
- Next: direct per-host captures and source-profile fixtures using the M5 runner; do not claim parser coverage from a route lead or synthetic fixture.


## 2026-11-25 — CTC link-group reader and four WordPress HTML profiles verified
- Added a narrow static link-group parser to `app/jobs/_watch/wp_html.py` for CTC Career page: exact descriptive notice anchor and two related same-origin PDF attachments; no publication/closing date is inferred.
- Fixed discovery aggregation by ensuring link-group reader output supplies the required content_state. The common Stage 1 dispatcher auto-selects a verified host profile only when the requested URL equals that profile's evidence.listing_url.
- Verified HTML profiles now registered for exactly four assignments: CTC (M5-FA-006), SCERTWB (M5-FA-032), WBSWC Job Opportunities (M5-FA-037), and WBTIDCL (M5-FA-060). Their capture URLs/hashes, fixture paths and content limitations are recorded in the profile registry and CSV.
- WBSWC canonical P4 /vacancy/ page was captured and rejected as demo/test data; the profile reads only /documents/job-opportunities/. Its Notice and Tenders routes are separate.
- Anagraha remains OPEN (robots timeout); WBGDRB remains OPEN (wrong/unrelated RRB NTPC content and category content); WBLLROA remains OPEN (document archive captured, no approved recruitment feed profile).
- Full suite on 7117df5: **178 tests passed**, zero failures/errors/skips, compileall passed; Actions run 45482882333; raw artifact ID 14962281811, SHA-256 825f880f0eb5f0902969eb814a570c7d188db173e5a092ba82d9530bad934fd0.
- The 62-row register is still reconstructed; profile verification does not close its original identity/crosswalk requirement. Overall M5 remains OPEN/PARTIAL.


## 2026-11-25 — Assignment register recovery, reproducibility and CI verification
- Audited the latest primary M5 branch rather than the earlier five-commit recovery bundle. The accepted M4 baseline remains the merge base; no M4/main files were changed.
- Found that the reconstructed 62-row register had four source-verified WordPress profile updates that the register builder could not reproduce. Its test still required every row to be UNRESOLVED. A rebuild would have erased the four profiles.
- Added source-pinned M5_ASSIGNMENT_OVERLAYS.json; restricted updates to reader/evidence fields; pinned the overlay to the accepted P4 source SHA; kept assignment identity, host and family protected.
- Added p4_listing_url_raw so the exact original P4 route text is retained independently of the effective reader route. The Anagraha 90-character truncated token remains preserved as raw evidence and unusable as a route.
- Corrected M5-FA-037: original P4 /vacancy/ remains preserved and marked demo/test content rejected; effective reader route is the evidence-backed /documents/job-opportunities/.
- Added reproducibility, profile-route, fixture-existence and capture-byte SHA-256 tests. The CI path filter now includes all docs/m5/** changes, so register/evidence/document updates cannot silently skip the full M5 suite.
- Corrected a SCERT checksum typo discovered by the new tests. The profile registry, overlay, CSV and capture file now agree on SHA-256 59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8.
- Verification code commit: eb515e73054814634184cf85f01eaed2b2274ecf. GitHub Actions run 45567345834 completed SUCCESS on CPython 3.13.18: compileall passed; full suite 184 tests, 0 failures, 0 errors, 0 skips; duration 0.264 s. Raw artifact: m5-reader-tests-eb515e73054814634184cf85f01eaed2b2274ecf, ID 15000925041, SHA-256 172d78e6a141cadb8d6f11dbf81912e06df3efb4e82979ddbb51681744fc6072.
- This closes the register reproducibility defect only. Four reader profiles are verified; their original assignment identity/crosswalk remains reconstructed. Three WordPress assignments, the other reader families, the original 13 family and 2 listing adjudications, Stage 2 schema, archive scope and M5 acceptance remain OPEN/PARTIAL.


## 2026-11-25 — Seven WordPress assignment dispositions recorded
- Added docs/m5/evidence/wordpress_host_captures/M5_WORDPRESS_DISPOSITIONS.json with a source/evidence ledger for all seven WordPress-labelled assignments.
- Four assignments remain VERIFIED_HTML_PROFILE: CTC (M5-FA-006), SCERTWB (M5-FA-032), WBSWC Job Opportunities (M5-FA-037), and WBTIDCL (M5-FA-060). Each points to a specific reader route and raw capture SHA-256, plus the existing fixture/profile registry.
- Three assignments now have explicit non-profile states, not fabricated readers: Anagraha (M5-FA-002) is BLOCKED_ROBOTS_UNAVAILABLE after two robots.txt timeouts and fail-closed route skips; WBGDRB (M5-FA-041) is P4_ROUTE_CONTENT_SCOPE_MISMATCH because the P4 page is an RRB NTPC article and the career archive contains unrelated recruiter content; WBLLROA (M5-FA-049) is DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED based on its association compendium, government-order document pages and public WordPress type inventory.
- The effective listing_url is now blank for the two rejected routes (WBGDRB and WBLLROA); the exact P4 strings remain in p4_listing_url_raw. Anagraha's P4 token remains raw-only because it is truncated and robots retrieval is unavailable.
- Added source_disposition to the 62-row register and extended the deterministic builder/overlay to reject host-identity changes, profile overwrites and any attempted use of a rejected/blocked route.
- Added offline tests for all seven host dispositions, evidence file existence and SHA-256 values, the Anagraha robots fail-closed state, WBGDRB content mismatch, WBLLROA document-archive scope and registry consistency.
- Verification commit: cdd4ce33c49a68d9914a83274bb7ee020b5a9206. GitHub Actions run 45568302334 completed SUCCESS: compileall passed; full suite **191 tests, 0 failures, 0 errors, 0 skips**; duration 0.394 s. Raw artifact ID 15001061552; SHA-256 759dec11f5b3d17c20fa490fb5150862d7007affacf89cc5009fa3cb8954b59e.
- This records all seven WordPress source dispositions, not completion of the original identity/family crosswalk or of M5. The four profiles remain reader-profile verified but assignment reconciliation open; three host dispositions remain non-profile/open.


## 2026-11-25 — WP-M5.6 repository schema reconciliation
- Inspected the checked-in Supabase schema, policy scripts, Step 515/517/530 SQL, and deployed \`feed-fetcher\` source.
- Repository objects: \`notifications_posts\` (published notice cards), \`sources\` (legacy source registry), and \`feed_items\` (legacy normalized candidate inbox, with \`raw jsonb\`). Step 515 defines \`feed_items\`; Step 530 adds \`is_reported\`.
- No \`job_notices\` table DDL was found in the inspected Supabase SQL set. Existing \`feed-fetcher\` writes normalized candidates to \`feed_items\`, not M5 Stage 1 JSON/checksum; it does not populate \`raw\`.
- Added \`docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md\` and updated CF-M5-15. This closes only the repository inventory portion. Actual deployed Supabase catalog/migration state and the authoritative Stage 1/Stage 2 persistence decision remain unavailable, so WP-M5.6 stays BLOCKED. No SQL migration or live write was made.


## 2026-11-25 — First custom-host reader candidate captured and gated
- Added a public-GER-only capture workflow for four P4-reconstructed candidates: WBCSC M5-FA-038, SHG/WBSCL M5-FA-033, Siliguri Municipal Corporation M5-FA-034 and WBMSC M5-FA-051. Capture job: 45570508473; raw evidence is under \`docs/m5/evidence/custom_host_captures/run-45570508473/\`. The capture workflow checks robots.txt before each listing route, follows same-origin redirects only, verifies TLS, disables environment proxies, makes one request per URL with a 1.05-second minimum interval, caps body size at 2 MiB and performs no WordPress API probe, form submission, login or retry.
- WBCSC M5-FA-038 was inspected in detail. Its captured NoticeBoard.aspx route returns an ASP.NET ListView with 15 visible items paired by control-ID suffix: serial, source-page date, PDF title and same-origin PDF URL.
- Added \`app/jobs/_watch/custom_wbcsc_reader.py\` and source-fixture tests bound to the raw capture SHA-256. It preserves the displayed date as source metadata, not application start/end dates; leaves description null; rejects off-origin attachments; and detects the DataPager controls.
- The page advertises enabled \`Next\` and \`Last\` postback controls and visible pages 2, 3 and 4. The M5 reader is GET/capture-only and does not submit ASP.NET ViewState/event-validation forms. It therefore reports \`PARTIAL\`, \`pagination_complete=false\`, and emits **zero Stage 1 cards**. Do not promote this to a verified reader until all pages are safely and deterministically traversed and tested.
- Updated the assignment overlay and register for M5-FA-038 to \`SOURCE_CAPTURED_PARTIAL_PAGINATION\`; profile remains UNRESOLVED and assignment/family reconciliation remains OPEN. Evidence ledger: \`docs/m5/evidence/custom_host_captures/M5_CUSTOM_HOST_DISPOSITIONS.json\`.
- The expanded capture configuration and custom parser passed the M5 offline suite: **205 tests, 0 failures/errors/skips**, plus compileall. The capture evidence itself is a separate run and must still be reviewed host by host before assigning outcomes.
- This advances WP-M5.4 reconnaissance only. It does not close any of the 28 reconstructed custom-family assignments, CF-M5-07, Stage 2 persistence or M5 acceptance.


## 2026-11-25 — Three custom-host capture outcomes audited
- Reviewed M5-FA-033, M5-FA-034 and M5-FA-051 from capture run 45570508473; detailed evidence and hashes are recorded in `docs/m5/evidence/custom_host_captures/run-45570508473/CAPTURE_AUDIT.md` and `docs/m5/evidence/custom_host_captures/M5_CUSTOM_HOST_DISPOSITIONS.json`.
- SHG/WBSCL M5-FA-033: route is a structured 14-row Employment Notice table, but every visible record is historical (publication dates 2015–2020; latest closing date 2020-03-24). Classified historical-only as captured; no reader or Stage 1 card.
- Siliguri Municipal Corporation M5-FA-034: robots request redirected cross-origin to `www.siligurismc.in`; redirect blocked and listing route skipped. Canonical host remains unverified.
- WBMSC M5-FA-051: robots request timed out; listing route skipped fail-closed. No body was captured; retry remains a separate future capture.
- No forms, downloads, off-origin routes or retries were used. No parser, fixture, source-family assignment or database change was made.
- The register overlay has no exact historical-recruitment-archive disposition yet; the reconstructed CSV remains unchanged until that state is explicitly supported and tested.
- **WP-M5.4 remains OPEN.** The three capture outcomes are accounted for, not three completed readers. WBCSC remains PARTIAL with zero Stage 1 cards; CF-M5-07 remains open.


## 2026-11-25 — Custom-host dispositions integrated into the 62-row register
- Extended `build_register.py` to accept the historical recruitment archive, cross-origin robots redirect and robots-fetch-timeout states. Non-reader states must have a blank effective `listing_url`; original P4 routes remain preserved in `p4_listing_url_raw`.
- M5-FA-033 is explicitly historical-only with a hash-pinned captured listing body. M5-FA-034 is blocked with the captured robots redirect response hash clearly distinguished from a listing-body hash. M5-FA-051 is blocked after a robots timeout and has no response hash.
- The checked-in register is regenerated for these three rows. All remain `profile_id=UNRESOLVED`, `decision_status=RECONSTRUCTED_PROFILE_OPEN`; family labels are unchanged and remain reconstructed.
- Added tests for dispositions, evidence-file SHA-256, blank effective routes, and rejection of missing/invalid hashes or an accidentally re-enabled historical route.
- Full M5 CI verification is triggered by this commit; do not treat the milestone as complete until that run passes.


### Verification — custom-host register milestone
- GitHub Actions run **45578045492** completed successfully on commit `673f027410942be94996a18b49dbc1f313d69a83`.
- Python 3.13 compileall passed; complete offline M5 suite: **208 tests, 0 failures, 0 errors, 0 skips**.
- Register reproducibility test passed, confirming the checked-in 62-row CSV matches the overlay-driven builder output.
- Test artifact: 15005745103. This verifies the register/state change only; it does not close WP-M5.4 or M5 acceptance.


## 2026-11-25 — M5-FA-005 source capture audited
- Added a single-assignment robots-first capture entry point and isolated workflow for Bidhannagar Municipal Corporation; capture run 45579037204. Two requests were made: robots HTTP 404 (policy state `ROBOTS_NOT_FOUND_NO_RULES`) and P4 route HTTP 200.
- Captured route title is `Notice - Bidhannagar Municipal Corporation`, but the page is a single civic/property-tax notice and municipal-services article; no recruitment/vacancy listing or pagination was observed. The route is rejected as `P4_ROUTE_CONTENT_SCOPE_MISMATCH`.
- The captured page exposes a separate navigation link `/index.php/important-links/notice`; this route was not fetched and remains an unverified source-derived route lead only.
- Added the hash-pinned outcome to the evidence ledger and register overlay, regenerated the CSV, and added route-rejection/evidence-hash tests. The original P4 URL is preserved in `p4_listing_url_raw`; effective `listing_url` is blank.
- No parser, profile or Stage 1 card created. The P4 family label remains reconstructed; CF-M5-07 remains open.
- Targeted capture workflow and its offline tests passed. The full M5 suite passed at **210 tests** on capture-runner commit `769a51197ebf56fd1353500705aaa06acbb359d5`; final register change test is run on the following commit and must be verified before this checkpoint is closed.


### Verification — M5-FA-005 register disposition
- Final register commit: `5a63b1ec60efd0ba5731af57358a314fe0cf5a8f`.
- GitHub Actions run **45579528522** completed SUCCESS: Python 3.13 compileall passed; complete offline M5 suite **211 tests, 0 failures, 0 errors, 0 skips**.
- The new FA-005 regression verifies the captured route SHA-256 and rejects any attempt to restore the P4 civic-notice URL as an effective reader route.
- The targeted capture workflow run **45579037204** completed SUCCESS and saved the robots and route bytes. The evidence audit records a route-content mismatch, not a verified reader.


## 2026-12-16 — WBMSC saved-capture structural and fixture parity review (Session 507)
- Reviewed only the exact captured WBMSC HTML at `run-45691273691`; no network request, PDF retrieval or source retry.
- Verified 68 sequential rows; all 68 match existing WBMSC classifier fixture rows across serial/title/recruitment reference/displayed date/attachment href (zero mismatches). The 68 hrefs resolve to 67 distinct relative PDF targets; source rows 37 and 63 share one target and both remain separate source rows.
- Page has no visible form or pager/next marker. Pagination terminal completeness remains unproven; no parser profile, reader promotion or Stage 1 output. All 68 PDFs uninspected.
- Dated correction: captured row 68 is 30-Jul-2014, not 06-Aug-2014 as stated in the prior disposition summary; correct visible date span is 30-Jul-2014 to 13-Mar-2026. Historical disposition JSON retained unchanged.
- Existing M5 offline Actions job: 294 tests passed on `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`; overall integrated run failed only at the separate anonymous Data API job. This session did not dispatch CI.
- Work ID `M5-R7-WBMSC-CAPTURE-FIXTURE-PARITY-507`; report at `docs/project-control/session-reports/SESSION-2026-12-16-507-senior-M5-R7-WBMSC-capture-fixture-parity-review.md`.


## 2026-12-17 — Session533: exact candidate CI and O4 state enumeration

- Verified Session532 exact source/test/workflow candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`: Actions run 49887746048 completed SUCCESS, all six jobs including the complete M5 Python reader/offline-contract suite.
- WBCSC/WBMSC source URL/null-field test assertions have exact-candidate CI evidence; O2 remains PARTIAL / OPEN because only two partial captures are covered and both remain zero Stage 1.
- O4 passes for frozen P4 readiness-state enumeration only: 145 unique P4 hosts with 145 explicit states (62 parseable, 83 non-parseable); the 62 parseable P4 hosts match the 62-row M5 assignment overlay exactly. No freshness, reader, recruitment-source, family identity or source-assessment conclusion is implied.
- Updated R10 matrix to revision 1.3 and project-control relay records. No Session533 code/test/fixture/workflow change or new CI run. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Report: `docs/project-control/session-reports/SESSION-2026-12-17-533-senior-M5-exact-ci-and-O4-state-coverage-reconciliation.md`.

## Session545 — WP-M5.7 / O6 host-scope proposal (17 December 2026)

A source-meta-check of frozen P4 blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f` reconciled 145 hosts into 62 LIST-PARSEABLE, 16 NEEDS-BROWSER, 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND. The 16 NEEDS-BROWSER rows are review candidates only (all have zero P4 sample items); the other 67 non-parseable rows remain held outside the archive-reader implementation set. No host is adjudicated browser-only. Proposal: `docs/m5/WP_M5_7_SCOPE_ASSESSMENT_SESSION545.md`. O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED pending explicit owner disposition of exact scope/capture mode. No live capture, new source acquisition, reader implementation, CI dispatch or production change.
