# M5 checkpoint (canonical)

**Status: IN PROGRESS.** Authorised by owner (M4 closed as owner-accepted with documented exceptions). Baseline: `docs/m5/M5_BASELINE.md`. Carry-forward: `docs/m5/M5_CARRY_FORWARD.md`.

## Current work package
**WP-M5.2 — DONE** (listing discovery and pagination, table layout). `app/jobs/_watch/discovery.py`; tests `app/jobs/_tests/m5/test_discovery.py`: 15 tests, OK. The WP-M5.1 suite still passes (17 OK).

What it does:
- Follows only the next link inside the site's own pagination block (aria-label "Pagination", or a class containing pagination/pegination; the live site misspells the class). Accepts » › next or rel="next". URLs are never constructed by guessing.
- Stop reasons, always reported: NO_NEXT_LINK, LOOP, BOUND (max 200), CROSS_HOST, FETCH_ERROR (one attempt; no retry).
- De-duplicates items across pages (attachment URL, else title+description+dates) and counts duplicates.
- Records the site's declared total ("Page - N of M") and reports a discrepancy when the site's own pagination ends before the declared count. The declared count never sets the bound.

Evidence (recorded, checksummed in the fixtures README):
- Bankura page 1 (ITEMS, 4 notices) → page 2 (`page/2/`, HTTP 200, EMPTY, no next link). Discovery stops at NO_NEXT_LINK after 2 pages with 4 items.
- **Finding (not resolved):** Bankura page 1 declares "Page - 1 of 42", but page 2 is empty. The site's declared count does not match its pages. Recorded as a discrepancy. Cause not established. Do not assume the 42 pages exist.
- Alipurduar: one page, EMPTY, no next link.
- Mutation check: breaking loop detection fails the loop test; widening the nav scope fails the nav and chain tests. The tests can fail.

## Next unfinished work package
**WP-M5.3 — WordPress reader via `wp-json` (7 hosts).** Not started. Dependencies: CF-M5-07 (host→family reconciliation) must be resolved first; CF-M5-11 fixtures per family are required.

## Blockers and decisions
- No blocker for WP-M5.2.
- **CF-M5-07 (family-count reconciliation) must be resolved before WP-M5.3.** Sources disagree (blueprint/P4 vs `data/authorities.json`). Engineering resolves it with per-host evidence. No owner decision is needed unless the sources conflict with owner-verified data.
- **CF-M5-08:** Alipurduar's item-bearing layout is unverified. Do not claim it parses.
- Blocked hosts: do not retry any host that has been recorded as inaccessible (for example, `wbhrb.in`).

## Rules for every M5 run
1. Inspect the repository (`git status`, HEAD). Do not copy the old directory `/home/user/work/apexia`.
2. Read this file. Select the next work package. Implement it. Test it. Update the checkpoint.
3. Do not restart M4. Do not repeat the M4 rendered check or the production build with the same resources.
4. Do not poll the live deployment. Release items are in `docs/RELEASE_REGISTER.md`; they do not block M5 development.
5. Do not invent a family, a date or a title. Record unknowns as states.

## Repository state for this checkpoint
- Canonical clone restored from `origin/jobs/m0-skeleton` (`708eb49`); the earlier partial working tree (576 files missing) was preserved at `/home/user/work/apexia_repo_degraded_snapshot_preserved` and is not used.
- `bank-integrity.generated.json`: absent. Never create or stage it.


---

## Recovery continuation checkpoint — 2026-11-25 (supersedes earlier WP-M5.3 status above)

**Canonical working branch for this recovery pass:** `jobs/m5-primary-recovery`  
**Accepted M4 ancestor:** `39f0929b5b389dfee6036e9c20e69b67d5449327`  
**Implementation checkpoint before this document commit:** `02b8f9bffc85fa6df6ef28e55a8bd978ca0266fd`  
**Status:** M5 OPEN; this is not a closure report.

### Current completed code slice
- WordPress REST reader: `app/jobs/_watch/wp_rest.py`.
- WordPress tests: `app/jobs/_tests/m5/test_wp_rest.py` (14 test methods; execution still required).
- Shared Stage 1 raw-source preservation: `contract.py` optional `source_fields`, covered by the same Stage 1 checksum.
- Pagination can be complete either through consistent `X-WP-TotalPages` evidence or a traversed same-origin `rel=next` chain. Missing headers with no next-link evidence and non-empty results remains PARTIAL.
- The earlier statement “WP-M5.3 not started” is superseded only for this recovery branch. Live source validation and HTML fallback are still not complete.

### First next task (keep it bounded)
Implement a separate offline-testable WordPress HTML fallback reader. Do not change the REST reader in that task except for a narrow common Stage 1 adapter integration. It must:
1. accept recorded HTML and the exact listing URL as inputs; no internal network calls;
2. retain displayed title/date text and raw detail/source links without guessing dates;
3. preserve every discovered attachment link and label, including relative URL resolution;
4. distinguish ITEMS, EMPTY, UNRECOGNISED and malformed/partial states;
5. reject off-origin next-page links and follow only source-provided pagination evidence;
6. pass complete results through the shared Stage 1 contract, retaining HTML capture/provenance;
7. include synthetic fixtures plus at least one real official-source fixture before any live-read claim.

### Safe test command
From repository root:
`python3 -m unittest discover -s app/jobs/_tests/m5 -p 'test_wp_rest.py' -v`

No M6 scheduler, state machine, dedupe, lifecycle, Supabase write, Worker/Cron activation or production deploy is authorised during M5.


---

## Recovery continuation checkpoint — 2026-11-25 (WordPress HTML page reader added)

**Working branch:** `jobs/m5-primary-recovery`  
**Implementation HEAD before this checkpoint update:** `f6d4de72743e637c821704ca01e4063739578567`  
**Status:** M5 OPEN; no closure gate is being declared PASS here.

### WordPress reader slices now present
- REST reader: `app/jobs/_watch/wp_rest.py`; tests: 14 test methods.
- Shared Stage 1 preserves reader-native `source_fields` under `card_sha256`; REST post JSON is retained without turning its publication timestamp into an application date.
- HTML page reader: `app/jobs/_watch/wp_html.py`; tests: 9 test methods. It parses `article` containers by default and supports explicit host-specific item/title/excerpt class profiles. It records detail links, attachment links and publication-time evidence.
- HTML page reader marks pages PARTIAL if a next page is advertised, a configured item container is titleless, or a next link is off-origin. It emits Stage 1 cards only for a page whose pagination container explicitly shows no next page.
- Synthetic fixture hashes are in the fixtures README. These fixtures are not official-source captures.

### Immediate next bounded build task
Implement HTML multi-page traversal as a separate function that consumes the exact same-origin `next_url` supplied by `wp_html.read_listing`, rejects loops/off-origin links, uses a bounded page count, retains page-level states, de-duplicates items within this single source listing, and returns Stage 1 cards only when every page is complete. Add offline tests for normal chains, loops, off-origin links and mid-chain failures.

### Verification
- Run the REST and HTML unit test modules from repository root:
  - `python3 -m unittest discover -s app/jobs/_tests/m5 -p 'test_wp_rest.py' -v`
  - `python3 -m unittest discover -s app/jobs/_tests/m5 -p 'test_wp_html.py' -v`
- Exact test output and exit codes still need to be captured in the canonical project shell. No source live-read, full-suite, M4 regression, preview or production validation has been completed in this session.


---

## Recovery continuation checkpoint — 2026-11-25 (WordPress HTML traversal committed)

**Implementation HEAD:** `30ad56c0824d602e048e9743ba9aba47722f5b80`  
**Branch:** `jobs/m5-primary-recovery`  
**M5 status:** OPEN.

### New HTML traversal function
`app/jobs/_watch/wp_html.py::discover_listing(start_url, fetch, ...)`

- Uses the exact next URL advertised by source HTML; does not synthesize page numbers.
- Same-origin restriction, loop detection, max-pages bound (maximum 200), single-attempt fetch, page-level error records, duplicate accounting.
- Preserves previously extracted items when a later fetch fails.
- Returns PARTIAL when an intermediate page is unrecognised or has any titleless configured item container; does not allow Stage 1 emission from a partial result.
- A chain becomes complete only when pagination evidence is present and traversal reaches a page without a next link.

### Test inventory
- WordPress REST: 14 offline test methods.
- WordPress HTML: 16 offline test methods.
- Total in these two modules: 30 methods. **No canonical-shell test execution has yet been evidenced.** Do not label them PASS until the exact commands and outputs are recorded.

### Immediate next bounded task
Create a single shared M5 family-reader Stage 1 adapter used by both WordPress REST and HTML results. It must:
1. reject partial/unrecognised reader results;
2. validate source title and URL fields without inventing missing values;
3. call only `contract.build_stage1` and verify each card checksum;
4. preserve each reader's source-native fields and capture provenance;
5. return explicit emitted/rejected counts and reason codes;
6. have parity tests proving REST and HTML results create the same Stage 1 schema.

Then build the thin REST-first / HTML-fallback dispatcher using the host's evidenced profile; no source route or REST base may be guessed.


---

## Recovery continuation checkpoint — 2026-11-25 (common Stage 1 adapter + REST/HTML dispatcher)

**Implementation HEAD:** `c0022d7dcd75d018f10dc7e6675114cdebb96d85`  
**Branch:** `jobs/m5-primary-recovery`  
**M5 status:** OPEN / PARTIAL. No M5 gate is declared passed.

### Shared Stage 1 publication gate
- `app/jobs/_watch/family_reader.py` is now the only WordPress Stage 1 publication path.
- It refuses reader results unless state is ITEMS/EMPTY and `pagination_complete is True`.
- It validates absolute HTTP(S) listing/source/attachment URLs, authority/host, capture provenance and source-field object shape.
- It verifies each Stage 1 checksum, builds additive Stage 2, and atomically rejects the batch if any item is malformed.
- REST and HTML wrappers preserve their prior function signatures and delegate to this shared adapter.

### REST-first / HTML fallback
- `app/jobs/_watch/wp_dispatch.py` consumes explicit discovery profiles:
  - REST requires API-index state READY, type state READY, same-origin API root and non-empty actual `rest_base`.
  - HTML requires `profile_state=VERIFIED` and allowed reader options.
- REST is preferred only when complete. Otherwise an evidenced HTML profile can be used.
- A partial REST result is not merged with HTML items. Unverified routes/profiles are skipped. No route or selector is guessed.
- The dispatcher’s 9 offline test methods and the adapter’s 10 methods are present but not run in the canonical project shell.

### Test inventory / execution
- WordPress REST tests: 14 methods.
- WordPress HTML page + traversal tests: 16 methods.
- Shared family-reader adapter: 10 methods.
- REST-first dispatcher: 9 methods.
- Total: 49 test methods in these four files. **This is a code inventory, not a PASS result.** Exact test output and exit code must be captured in the canonical shell before calling them passed.

### Next bounded task
Correct WordPress media attachment relations. At present, the REST parser retains direct file links but also adds each `_links.wp:attachment[].href` relation endpoint to the attachment list. That relation is a WordPress media API endpoint, not necessarily a downloadable file. Implement a resolver using only those source-provided relation URLs, extract actual `source_url` values from returned media records, retain the raw relation and every failure status, and never label an unresolved API endpoint as a file. Add offline tests for successful resolution, malformed media records, HTTP denial, origin safety, and duplicate file links.


---

## Recovery continuation checkpoint — 2026-11-25 (WordPress media relations resolved)

**Implementation HEAD:** `990bf510a716c43622d33b3f971879afce6e53a9`  
**Branch:** `jobs/m5-primary-recovery`  
**M5 state:** OPEN / PARTIAL.

### Attachment correctness
- REST `content.rendered` file URLs are retained as direct document links.
- WordPress `_links.wp:attachment[].href` is a media API relation and is not itself an attachment URL.
- `resolve_attachment_relations(result, fetch)` consumes only exact same-origin media relation URLs; follows relation pagination evidence; extracts actual `source_url`; keeps raw media responses in `source_fields.wordpress_media_resolution`; and records failures.
- Any unresolved advertised relation makes the REST reader PARTIAL and blocks common Stage 1 card emission. REST dispatcher calls the resolver before Stage 1.
- The media source URL may be a source-declared CDN URL; the resolver does not fetch the file itself.

### Current verification state
- WordPress test files: REST 22, HTML 16, shared adapter 10, dispatcher 10 = 58 test methods. They exist but were not executed in a canonical project shell during this recovery.
- GitHub compare: 19 commits ahead of main, 0 behind, merge base is the accepted M4 SHA `39f0929b5b389dfee6036e9c20e69b67d5449327`.
- No main, production, M6 scheduler, Supabase or Worker changes were made.

### Next bounded task: per-page capture manifests
Add a shared standard-library capture helper that records requested URL, status, safe response headers, body byte length, body SHA-256, capture time and an explicit body-encoding note. Use it for every REST collection page, each media relation page and each HTML listing page. Keep any final/redirect URL null unless supplied by the injected fetcher. Add tests for stable known hashes, bytes vs text input and sensitive-header exclusion. Attach per-page capture manifests into the Stage 1 `capture` field.


---

## Recovery continuation checkpoint — 2026-11-25 (per-page capture manifests committed)

**Implementation HEAD:** `fe5f0cfe445d94a885626361a4a7b59bc90b85be`  
**Branch:** `jobs/m5-primary-recovery`  
**M5 status:** OPEN / PARTIAL.

### Capture helper and reader integration
- `app/jobs/_watch/source_capture.py` records requested URL, status, safe headers, body byte length, SHA-256, capture timestamp/source, and only supplied final URL/redirect chain.
- Byte bodies are hashed as exact supplied bytes. Text bodies are UTF-8 encoded for hashing and labelled `utf-8-encoded-text`; this is not claimed to be the original wire-byte hash.
- Sensitive `Authorization`, `Cookie`, and `Set-Cookie` headers are excluded by allowlist.
- REST collection pages and media relation pages now contain per-page capture manifests. HTML pages contain the same manifests; byte HTML is hashed before charset decoding.
- A supplied cross-origin final URL is retained in the capture record but rejected as an authoritative parsed page.
- `family_reader.build_cards` combines listing and media relation manifests into the Stage 1 `capture.page_captures`. They are therefore protected by the Stage 1 checksum.

### Test inventory and limitations
- Source capture 7 + REST 23 + HTML 18 + family adapter 10 + dispatcher 10 = 68 test methods.
- Tests have **not** been run in the canonical repository shell in this recovery session. Do not label any of these methods PASS until exact command output and exit status are recorded.
- Branch comparison: 25 commits ahead, 0 behind main; accepted M4 SHA remains the merge base.

### Next bounded build task
Add explicit per-item source-page linkage: each WordPress post/card should reference the exact collection page capture from which it was extracted, rather than relying only on the listing-wide capture manifest. Preserve media-relation page manifests separately. Add tests for items on different pages, duplicate item suppression, and Stage 1 checksum inclusion of the item’s own page capture.

After that, begin host-specific WordPress profile discovery against the official P4 URLs. Treat the truncated Anagraha URL as unresolved, and keep synthetic test profiles separate from verified official captures.


---

## Recovery continuation checkpoint — 2026-11-25 (WordPress attachment resolver verification)

**Implementation HEAD:** 8cf67ca47e80f6fef932915552f7c12a89e2ff31  
**Previous code commit:** c0c3a4e8cbfc6f3759e64f76e4617f6370d719e3  
**Branch:** jobs/m5-primary-recovery  
**M5 status:** OPEN / PARTIAL. This checkpoint closes only the bounded attachment-resolver verification task; it does not close M5 or any A–P milestone gate.

### Resolver hardening completed
- _links.wp:attachment[].href remains a relation endpoint, never a downloadable attachment URL.
- The resolver retains declared page totals across the entire relation traversal, rejects inconsistent totals, rejects a next page beyond the declared total, and does not stop on an empty page when the source advertises a next link.
- A non-empty collection without sufficient pagination evidence stays PARTIAL. Empty relation responses are COMPLETE only when the observed pagination/total evidence supports an empty result.
- Same-origin validation now normalises effective HTTP/HTTPS ports and rejects URLs with embedded credentials.
- Any cross-origin redirect hop supplied by the fetcher causes a PARTIAL result, even if the final URL returns to the original origin.
- Invalid API roots, malformed attachment arrays, malformed media records and resolver exceptions are explicit fail-closed outcomes; unresolved relations prevent Stage 1 publication.
- The resolver returns a deep copy and preserves raw page captures/media records under source_fields.wordpress_media_resolution.
- Dispatcher attempt summaries now retain attachment-resolution completeness and explicit errors. If REST media resolution fails, only a separately VERIFIED HTML profile may be used; REST and HTML records are never merged.
- Dispatcher integration tests now assert that the Stage 1 capture contains the item’s exact collection-page capture and the media-relation page capture.

### Verification evidence — exact commit 8cf67ca
- Runtime: CPython 3.13.18 on GitHub-hosted Ubuntu runner.
- Compile command: python -m compileall -q app/jobs/_watch app/jobs/_tests/m5 — exit 0.
- Test command: python -m unittest discover -s app/jobs/_tests/m5 -p 'test_*.py' -v — 140 tests, 0 failures, 0 errors, 0 skips; OK (0.196 seconds).
- Successful GitHub Actions run: https://github.com/eduapexia-hub/apexia/actions/runs/45475170433
- Raw log artifact: https://github.com/eduapexia-hub/apexia/actions/runs/45475170433/artifacts/14959191767; artifact ID 14959191767, SHA-256 ebc11ac3a3f44d86ba92aa1ae23bf14f448cfe0a04b913aea49155995a8a92de.
- The first run (45475074167, on c0c3a4e) also ran all 140 tests successfully, but its artifact-upload step failed because the artifact name contained a literal backslash. The workflow was corrected in the next commit and the second run completed successfully. This first-run workflow error is not hidden or counted as a code-test failure.
- Branch relation at this checkpoint: 28 commits ahead of accepted M4 main, 0 behind; accepted M4 merge base remains 39f0929b5b389dfee6036e9c20e69b67d5449327.
- No change to main, M4 source, production aliases, production deployment, M6 scheduler or M7 infrastructure.

### Next bounded task — source-verified WordPress host profiles
The reconstructed M5 assignment register identifies seven WordPress-family assignments, all currently RECONSTRUCTED_PROFILE_OPEN / UNRESOLVED:
1. Anagraha / Backward Classes Welfare Department (anagrasarkalyan.gov.in) — P4 listing URL is truncated and must not be used; verify the official Notice Archive route independently.
2. Calcutta Tramways (calcuttatramways.com) — P4 career route needs live verification.
3. SCERT West Bengal (scertwb.org) — verify its actual public notifications route, REST availability and public type.
4. West Bengal State Warehousing Corporation (warehousingwb.com) — inspect Notice, Tenders and Job Opportunities separately; do not treat tenders as recruitment notices.
5. WBGDRB (wbgdrb.in) — validate the corpus host, official route and actual WordPress type; do not assume the www hostname or route is canonical without evidence.
6. WBLLROA (wbllroa.in) — verify its actual notifications/compendium route; do not invent a displayed date.
7. WBTIDCL (wbtidcl.com) — verify its careers route and public REST/type evidence.

For each assignment, capture source-grounded evidence (requested URL, status, safe response metadata, raw body/capture reference and SHA-256), verify the REST API index/types and actual rest_base, or create a per-host HTML profile only after the real listing structure is captured. Add a deterministic offline fixture and tests. Keep live network probes out of unit tests. Do not mark a host covered based on the generic reader, a synthetic fixture or a guessed route.


---

## Recovery research checkpoint — 2026-11-25 (seven WordPress host route leads)

**Research artefact:** docs/m5/evidence/wordpress_host_route_research_2026-11-25.md  
**Evidence class:** WEB_RESEARCH_LEADS_ONLY. These are discovery leads, not raw HTTP captures, parser fixtures, source-profile PASS or pagination evidence.

Official route leads were researched for all seven assignments. Key findings:
- Anagraha: /all_notice is the actual Government of West Bengal Notice Archive; the P4 90-character token remains invalid.
- Calcutta Tramways: /career/ is the visible career listing; it presents a contractual bus-driver notice and application-format DOC.
- SCERTWB: /notifications/ exposes a table with Sl No, Date Published, Subject and Link; current examples include tenders/quotations and must not be forced into recruitment kinds.
- WBSWC: /notice/, /tenders/ and /documents/job-opportunities/ are distinct targets. The Job Opportunities page is the recruitment-specific list; the Notice page is mixed content. Keep tender notices separate from recruitment categories.
- WBGDRB: /about identifies the Board, but the indexed root contains unrelated recruitment articles. Treat root content as an identity/content-integrity warning; do not ingest unrelated content or substitute an unverified lookalike portal.
- WBLLROA: /notifications/, /compendium-on-govt-orders-notifications-2/, /service-matter/ and /orders-circulars/ expose document listings; do not infer publication dates from document names.
- WBTIDCL: /careers/ exposes a table with Subject, Details, Download PDF, Start Date and End Date; direct page capture is still needed.

**Critical limitation:** the web research interface could not provide reliable raw HTTP response bodies/headers or verify /wp-json/ capability. The actual M5 runtime must perform direct GET captures with TLS verification, record safe response metadata and hashes, inspect API index/types and add offline fixtures. The seven register rows remain unresolved until that work is done. Do not treat this research note as satisfying M5 profile acceptance.


---

## Recovery continuation checkpoint — 2026-11-25 (four source-verified WordPress reader profiles)

**Current verified implementation commit:** `7117df5ad68e4ab3b623da2f60938b266414d52f`  
**Branch:** `jobs/m5-primary-recovery`  
**Overall M5:** PARTIAL / OPEN. This checkpoint closes only the bounded attachment resolver task and the four specific WordPress HTML profiles below. It does not close all seven WordPress assignments, all 62 assignments, any complete M5 gate A–P or the milestone.

### Implemented/verified host profiles

1. **Calcutta Tramways — M5-FA-006**
   - Reader route: `https://www.calcuttatramways.com/career/`
   - Profile: `CTC-CAREER-CONTRACTUAL-BUS-DRIVER-LINK-GROUP-2026-11-25`
   - Captured SHA-256: `2544641440e28cf5b8d001aa7a94758d0b6d8c65fa4b8fb7d97c5421090acec4`
   - Reads the exact descriptive anchor about 220 contractual bus drivers and two same-origin application-format PDF links.
   - No displayed publication/closing date; both remain null. Historical source material is not to be represented as an open/current vacancy.
   - Tests cover direct parsing, automatic profile selection in the dispatcher, exact route scoping, Stage 1 source evidence and attachment links.

2. **SCERT West Bengal — M5-FA-032**
   - Route: `https://scertwb.org/notifications/`
   - Profile: `SCERTWB-NOTIFICATIONS-TABLE-2026-11-25`
   - Captured SHA-256: `59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8`
   - Eight table rows, Subject / Date Published / Link. Published date is provenance metadata, not an application-window date.
   - Exact linked file origins are allowed only in this profile.
   - Tests verify exact title, all links, null application dates and the common Stage 1 dispatcher.

3. **West Bengal State Warehousing Corporation — M5-FA-037**
   - Reader route: `https://warehousingwb.com/documents/job-opportunities/`
   - Profile: `WBSWC-JOB-OPPORTUNITIES-TABLE-2026-11-25`
   - Captured SHA-256: `7690097a2e9aaf8755a816841e7123439a9537d937af2289784ccad44434a594`
   - 26 rows. Summary is exact title, Details contains PDF links, Jobs is preserved as displayed source date/status—not start/end/deadline.
   - Canonical P4 `/vacancy/` page was captured and rejected as demo/test material (including “dev”, “ting ting”, bogus values and unrelated images). The registered reader is scoped to the separate Job Opportunities route. Notice and Tenders remain separate targets.

4. **West Bengal Transport Infrastructure Development Corporation — M5-FA-060**
   - Route: `https://wbtidcl.com/careers/`
   - Profile: `WBTIDCL-CAREERS-TABLE-2026-11-25`
   - Captured SHA-256: `7c7adf551281d2b0c6e402efe53b6d06212ed329bd1b610fc8e20cb6c8318310`
   - Four rows; Subject / Details / Download PDF / Start Date / End Date. Invalid/reversed dates remain raw with ISO values null. Same-title rows with different source cells are preserved separately.

### Shared implementation and tests
- `app/jobs/_watch/wp_html.py`: source-evidenced table parser and static link-group parser; pagination wrapper forwards configured reader options.
- `app/jobs/_watch/wp_profiles.py`: verified per-host profiles; unknown hosts have no automatic profile.
- `app/jobs/_watch/wp_dispatch.py`: automatic host profile selection is additionally bound to the exact `evidence.listing_url`. Profiles cannot be applied to another route at the same host.
- `app/jobs/_tests/m5/fixtures/wordpress/`: source-grounded offline fixtures; original raw captures remain separately stored with source hashes.
- The CTC link-group reader initially failed because its result did not set `content_state`, so the common discovery aggregator correctly downgraded it to PARTIAL. That was corrected; the follow-up test expects the reader's exact limitation wording.
- Final Actions run on commit `7117df5`: [45482882333](https://github.com/eduapexia-hub/apexia/actions/runs/45482882333), CPython 3.13.18; compileall passed; `python -m unittest discover -s app/jobs/_tests/m5 -p 'test_*.py' -v`: **178 tests, 0 failures, 0 errors, 0 skips; OK**. Duration 0.371 seconds.
- Raw test artifact: [m5-reader-tests-7117df5ad68e4ab3b623da2f60938b266414d52f](https://github.com/eduapexia-hub/apexia/actions/runs/45482882333/artifacts/14962281811), artifact digest SHA-256 `825f880f0eb5f0902969eb814a570c7d188db173e5a092ba82d9530bad934fd0`.

### Still unresolved in the seven WordPress assignments
- **Anagraha / anagrasarkalyan.gov.in (M5-FA-002):** robots.txt GET timed out; routes skipped. No raw listing/API capture. Keep OPEN.
- **WBGDRB / wbgdrb.in (M5-FA-041):** captured P4 route is an RRB NTPC article, not WBGDRB Board content; the career category also contained unrelated material. Do not ingest it; profile/identity OPEN.
- **WBLLROA / wbllroa.in (M5-FA-049):** captured document/compendium routes exist, but no verified recruitment notice-list profile has yet been built. Preserve null dates. Keep OPEN until scope and source-row contract are verified.

All four verified profiles above are still attached to reconstructed P4 assignment rows. The original 62-row identity/crosswalk and the 13 family + 2 listing adjudications have not been recovered; the assignment register must continue to distinguish profile verification from assignment reconciliation.


## 2026-11-25 — Current continuation point after register recovery
Start from the live branch jobs/m5-primary-recovery; do not restart from the older jobs/m5-readers bundle or from a stale local snapshot. Verification code commit: eb515e73054814634184cf85f01eaed2b2274ecf.

### Verified register state
- M5_FAMILY_ASSIGNMENTS.csv has 62 rows, four evidence-backed WordPress profiles and 58 still-open reconstructed rows. Its generator now applies a source-pinned overlay and can reproduce the committed CSV.
- The exact P4 route text is held in p4_listing_url_raw; listing_url is the effective evidence-backed reader route. This distinction is important for WBSWC: P4 /vacancy/ is preserved but rejected; /documents/job-opportunities/ is the verified reader route.
- Anagraha's truncated P4 URL remains in the raw column only; do not use it as a canonical route.
- Full offline suite: Actions run 45567345834, 184 tests passed, compileall passed. Correct SCERT source SHA is 59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8.

### Next execution order
1. Family and assignment reconciliation (CF-M5-07): compare each of the 62 P4 host rows with its corresponding authorities.json entry and the original M1/P4 evidence. Produce a row-by-row mismatch register for the 13 family and 2 listing disagreements. Do not resolve by majority, by name, or by the expected 25/7/28/2 totals; each resolution needs source evidence and a recorded rule. Preserve all reconstructed labels until the authoritative crosswalk is recovered.
2. Finish WordPress host dispositions (WP-M5.3): retain Anagraha as blocked while robots retrieval is unavailable; reject WBGDRB's unrelated RRB NTPC/career-category material; document WBLLROA's captured association document archive as not yet a recruitment-feed profile. Do not force any of these into a VERIFIED reader. Complete the remaining WordPress API/HTML evidence only where a public, robots-permitted route is captured and tested.
3. Custom HTML/ASP-JSP (WP-M5.4): build host profiles only from actual recorded source pages; one proven parser/layout at a time; retain explicit blocked, empty or unrecognised states where evidence cannot support a parser.
4. NIC portals (WP-M5.5): inspect actual public endpoints and record fixtures or explicit unsupported states; do not presume NIC APIs from the family label.
5. Before WP-M5.6: inspect supabase/ and migrations for the actual job_notices schema and write a documented schema/state reconciliation. No table migration, live write or Stage 2 publication until this is known.
6. WP-M5.7 / WP-M5.8: disposition archive-reader scope and non-parseable hosts; then execute the complete acceptance matrix, fixture/family totals and carry-forward reconciliation. M5 remains OPEN until the full exit criteria and owner acceptance are recorded.

### Guardrails for the next run
- The P4 family and URL fields are reconstructed evidence, not an authority verdict. Never manufacture the 13/2 resolutions.
- Source captures are evidence; they are not permission to ingest unrelated, private, blocked or demo/test data.
- Do not relax a failing test to obtain green CI. Explain the source mismatch and fix the data or implementation.
- Keep main and the accepted M4 baseline untouched. Do not merge or deploy an incomplete M5 branch.


## 2026-11-25 — WordPress host-disposition checkpoint
- Latest tested code commit: cdd4ce33c49a68d9914a83274bb7ee020b5a9206.
- WordPress-labelled M5 assignments are now 7/7 explicitly accounted for in M5_WORDPRESS_DISPOSITIONS.json and the source_disposition register field.
- Four verified HTML profiles are CTC M5-FA-006, SCERTWB M5-FA-032, WBSWC M5-FA-037 and WBTIDCL M5-FA-060.
- Three remain non-profile/open: Anagraha M5-FA-002 (robots unavailable; fail closed), WBGDRB M5-FA-041 (P4 route serves RRB NTPC content and career archive is mixed third-party content), WBLLROA M5-FA-049 (association document archive, not a verified recruitment listing).
- WBGDRB and WBLLROA effective listing_url values are blank; their P4 routes are preserved in p4_listing_url_raw. The four verified routes remain exact-profile-bound in wp_profiles.py and wp_dispatch.py.
- Actions run 45568302334 passed all 191 offline tests and compileall; artifact 15001061552, SHA-256 759dec11f5b3d17c20fa490fb5150862d7007affacf89cc5009fa3cb8954b59e.

### Next blocking work
1. Resolve CF-M5-07 only when the original family source/crosswalk is located. Current M5 checkout has public/data/jobs/authorities.json (268 records, no parser field) but no data/authorities.json cited by the carry-forward note. Do not infer the 13 family or 2 listing decisions from the target totals.
2. Build the per-host source/family evidence table only after the actual authoritative family source is recovered. Keep the 62 assignments marked reconstructed otherwise.
3. Continue custom HTML/ASP-JSP assignments (WP-M5.4) with capture-first, source-backed profiles; explicit unsupported states where evidence is insufficient.
4. Continue NIC assignments (WP-M5.5) with actual endpoint captures or explicit unsupported states.
5. Inspect supabase/ and migrations before any WP-M5.6 Stage 2 or database work.
6. Complete archive scope, classifier labelled sample, carry-forward disposition and full M5 acceptance after reader families are evidenced.


## 2026-11-25 — WP-M5.6 schema gate
- Repository schema inventory is documented at \`docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md\`.
- Current SQL defines \`notifications_posts\` (published cards), \`sources\`, and \`feed_items\` (legacy intake inbox). The existing Edge Function inserts normalized candidate fields into \`feed_items\`; it does not persist the M5 Stage 1 card, and does not populate \`raw\`.
- No \`job_notices\` DDL was found in the inspected SQL set. The deployed Supabase catalog/migration status is still unverified; WP-M5.6 stays blocked.
- Do not add a migration, write to Supabase, or assume \`feed_items.raw\` is the approved Stage 1 store.

### Revised immediate execution order
1. CF-M5-07 remains blocked until the original 214-authority \`data/authorities.json\` / parser crosswalk is recovered; keep the 13 family and 2 listing adjudications open.
2. WP-M5.4: audit the 28 custom HTML / ASP-JSP assignments under the current P4 labels; only create a profile when a dated, robots-permitted capture and fixture prove a real listing layout.
3. WP-M5.5: investigate the two NIC-labelled assignments; use source evidence or explicit unsupported states.
4. WP-M5.6: do not start persistence implementation until the deployed schema and owner-approved Stage 1/Stage 2 table contract are available.
5. WP-M5.7 / WP-M5.8: archive scope, labelled classifier sample, full carry-forward and acceptance gates remain open.


## 2026-11-25 — WP-M5.4 capture and parser checkpoint
- Latest custom-candidate capture run: 45570508473; evidence directory: \`docs/m5/evidence/custom_host_captures/run-45570508473/\`.
- Candidate set: WBCSC M5-FA-038, SHG/WBSCL M5-FA-033, Siliguri Municipal Corporation M5-FA-034, WBMSC M5-FA-051. Review each manifest first, then each permitted route body; do not infer outcome from a successful workflow run.
- WBCSC's source-specific ListView parser reads 15 visible items on page 1. ASP.NET DataPager shows enabled Next/Last and pages 2–4, requiring server-side postback. Current parser state is PARTIAL and Stage 1 card count is zero. Keep this gate until a safe, deterministic, policy-compliant pagination method is proved.
- Do not confuse WBCSC's source-page date with application dates. The PDF link title is the title; description remains null because it is not present.
- Next: review the three other capture results. Only create one source-specific parser at a time after identifying the actual row/control structure, attachment policy, pagination behavior and raw fixture checksum. Any blocked, unrelated, archive-only or layout-unknown endpoint stays an explicit non-reader state.
- The four host labels in this batch are reconstructed P4 labels. CF-M5-07 remains open; no family adjudication is implied.

### Immediate M5 continuation order
1. Review the three new custom-host capture manifests (M5-FA-033, 034, 051) and record only source-backed outcomes.
2. Resolve WBCSC pagination without bypassing the source's server controls; otherwise keep it PARTIAL and non-publishable.
3. Continue the remaining custom HTML/ASP-JSP assignments with capture-first, evidence-bound parsers.
4. Investigate both NIC-labelled rows through actual endpoint captures.
5. Keep CF-M5-07 blocked until the original 214-authority parser/crosswalk is recovered; keep the 13 family and 2 listing adjudications open.
6. Keep WP-M5.6 blocked pending deployed Supabase schema inventory and owner-approved Stage 1/Stage 2 storage contract.
7. Complete archive scope, classifier labelled sample, and full M5 acceptance matrix; do not merge or deploy while any exit gate is open.


## 2026-11-25 — Three custom-host capture audit completed
- M5-FA-033 SHG/WBSCL: 14 historical Employment Notice rows only (2015–2020); archive-only as captured, not a current vacancy feed.
- M5-FA-034 Siliguri Municipal Corporation: cross-origin robots redirect blocked; no listing fetch.
- M5-FA-051 WBMSC: robots timeout; route skipped fail-closed.
- Full evidence: `docs/m5/evidence/custom_host_captures/run-45570508473/CAPTURE_AUDIT.md`.
- No new reader or Stage 1 card. P4 family labels and assignment reconciliation remain open.

### Next proposed tiny milestone
WP-M5.4 register integrity: extend the assignment overlay and its tests with one explicit `HISTORICAL_RECRUITMENT_ARCHIVE_ONLY` disposition, then represent all three audited outcomes without altering reconstructed family labels or enabling any blocked route. No new network capture, parser or publication in that milestone.


## 2026-11-25 — Custom-host disposition register checkpoint
- The register builder now supports `HISTORICAL_RECRUITMENT_ARCHIVE_ONLY`, `BLOCKED_CROSS_ORIGIN_ROBOTS_REDIRECT` and `BLOCKED_ROBOTS_FETCH_TIMEOUT`.
- M5-FA-033, 034 and 051 are recorded in `M5_ASSIGNMENT_OVERLAYS.json` and regenerated into `M5_FAMILY_ASSIGNMENTS.csv`. All effective reader routes are blank; P4 route strings remain in the raw column.
- Family labels remain reconstructed and every one of the three profiles remains unresolved. No source row becomes publishable.
- New tests cover the three outcomes, evidence hashes and invalid-state rejection.


### Verification — custom-host register checkpoint
- GitHub Actions run **45578045492** passed on commit `673f027410942be94996a18b49dbc1f313d69a83`.
- Python 3.13 compileall passed; full offline M5 suite: **208 tests, 0 failures, 0 errors, 0 skips**.
- CSV rebuild reproducibility and new custom-host disposition/hash guard tests passed.
- Artifact 15005745103. This does not close custom-host source coverage or permit M6.


## 2026-11-25 — M5-FA-005 capture/audit checkpoint
- The single-host capture run 45579037204 succeeded. robots HTTP 404 was recorded as `ROBOTS_NOT_FOUND_NO_RULES`; the P4 route returned HTTP 200 and is pinned by SHA-256 in the custom-host evidence ledger.
- The captured P4 route is a generic civic/property-tax notice article, not a recruitment listing. It is recorded as `P4_ROUTE_CONTENT_SCOPE_MISMATCH`; the CSV keeps the raw P4 URL but the effective listing URL is blank.
- The page exposes a different navigation link `/index.php/important-links/notice`. This is not yet captured or verified and is the next narrowly scoped WP-M5.4 source-discovery candidate.
- No reader/profile/Stage 1 card was created. CF-M5-07 remains open; the family label is still reconstructed.


## 2026-11-25 — M5 remaining-work snapshot (after M5-FA-005 audit)

This is the current execution queue, not a declaration that any remaining work package is closed.

| Work package | Verified state now | Remaining before M5 acceptance |
|---|---|---|
| WP-M5.1 — table reader / classifier | Shared reader contract, table reader and six-kind classifier are implemented and tested. | Independent labelled real-title sample and full classifier false-positive/false-negative evidence; retain `unclassified` for uncertain titles. |
| WP-M5.2 — discovery / pagination | Discovery and pagination machinery exists; S3WaaS fixtures include Alipurduar and Bankura. | Reconcile the 25 S3WaaS-labelled assignments against real captures and pagination states; resolve or qualify Bankura's “42 pages” versus empty page-2 evidence. |
| WP-M5.3 — WordPress | Four verified profiles (CTC, SCERTWB, WBSWC Job Opportunities, WBTIDCL); three explicit blocked/mismatch/archive dispositions. | Keep the seven source states linked to the authoritative crosswalk when recovered; confirm coverage and acceptance criteria, without forcing the three unsuitable/unavailable hosts into readers. |
| WP-M5.4 — custom HTML / ASP-JSP | Five of 28 reconstructed assignments have evidence dispositions: WBCSC partial, SHG/WBSCL historical-only, Siliguri blocked, WBMSC timeout, Bidhannagar P4 route mismatch. No custom reader is yet verified end-to-end. | 23 assignments still lack source dispositions; safely resolve WBCSC pages 2–4 or keep it PARTIAL; inspect the source-linked Bidhannagar Notice index as a separate route; retry blocked hosts only in separate robots-first captures where justified. |
| WP-M5.5 — NIC | Two assignments identified. | Capture their actual public endpoints and either build tested source-specific readers or record explicit unsupported/blocked states. |
| WP-M5.6 — Stage 1 / Stage 2 persistence | Immutable Stage 1 and additive Stage 2 contracts and checksum gates exist in memory. Repository SQL inventory is documented. | Deployed Supabase schema/migration inventory and owner-approved persistence contract remain unavailable. Keep blocked; no speculative DDL, live writes or repurposing of `feed_items.raw`. |
| WP-M5.7 — archive / non-parseable sources | Scope is documented as open. | Decide and implement archive reader coverage; explicitly disposition the 83 non-parseable hosts (46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER), including the browser-only scope decision. |
| WP-M5.8 — acceptance | No final M5 exit report/coverage matrix or owner acceptance recorded. | Reconcile every host and family count across documents; complete fixture and break-it matrix, classifier sample, M4 regression and Gates A–P / preview / production-untouched checks; report all tests on the final commit; obtain owner confirmation of proposed O1–O7 and record final acceptance. |

### Global blockers and evidence controls
1. **CF-M5-07:** recover the original 214-authority parser/family crosswalk (`data/authorities.json` cited by the handover). The current register is reconstructed; 13 family and 2 listing adjudications remain open. Do not infer them from target totals.
2. **CF-M5-15:** deployed Supabase catalog/migrations plus owner-approved Stage 1/Stage 2 storage contract are still required before WP-M5.6.
3. **CF-M5-19 / CF-M5-20 / CF-M5-22:** Bankura pagination discrepancy, WBCSC ASP.NET DataPager completeness, and the separate Bidhannagar Notice index route remain open.
4. The acceptance criteria O1–O7 in `M5_BASELINE.md` are engineering proposals pending owner confirmation. The milestone is not complete until O1–O7, all carry-forward items, final-commit tests and owner acceptance are satisfied.

### Next small milestone proposal
Capture only the exact source-linked Bidhannagar Notice index `https://bmcwbgov.in/index.php/important-links/notice` using the existing robots-first public-GET runner. Review it as a separate route. No parser or publication work unless that captured page proves a recruitment listing structure.
