# M5 baseline — The watch engine, part 1: readers

Status: **AUTHORISED BY OWNER. IN PROGRESS.** Authority: owner decision recorded in `docs/m4/OWNER_ACCEPTANCE.md` (M5 authorised).

Sources (in authority order, from the Blueprint's own rule): owner's latest message > Constitution and Handover > Pack 2 and earlier directives > `MASTER_BLUEPRINT_JOBS_v2.md` > agent ideas. Master Blueprint: `/home/user/apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md`.

Labels used below: **[BLUEPRINT]** = stated in the master blueprint v2. **[ENG]** = engineering proposal, not in the blueprint, requires review. **[OPEN]** = not decided by any source.

## A. Original M5 objective  [BLUEPRINT]
"The watch engine, part 1: readers." Read notices from West Bengal government recruitment sites so that the Jobs section can show real, sourced notices.

## B. Authoritative scope  [BLUEPRINT]
Master blueprint v2, §3 (M5 entry, lines 147–151):
- parsers per family: s3waas ×25, WordPress ×7 via `wp-json`, custom HTML/ASP ×28, NIC ×2;
- listing discovery;
- notice extraction;
- the two-stage publish (verbatim card first);
- kind classification: application / cancellation / panel / result / admit card / corrigendum;
- the archive reader for hosts no server-side client can reach.

**Superseded definition (not carried forward):** `05_GRAND_BLUEPRINT_JOBS.md` line 370 describes M5 as "Watchdog Tier 1: Cloudflare Worker + Cron + Supabase notices table + publish gate; a real notice appears on the live site within 15 min, unattended". The v2 header states that v2 "supersedes v1 of the Jobs blueprint", and the §0 table moves the engine to M5–M7. Whether `05_GRAND_BLUEPRINT_JOBS.md` is the v1 document has not been verified, and its M5 wording is treated as superseded on that basis. The scheduled runtime is placed in M6 by v2 §3; the exact scheduling scope of M6 is not re-read here.

## C. Functional requirements

| ID | Requirement | Source |
|---|---|---|
| F1 | Family readers for the 62 parseable hosts (25 s3waas, 14 custom-asp-jsp, 14 custom-html, 7 WordPress, 2 NIC). Counts per `P4_PARSE_READINESS.md`. | [BLUEPRINT] family counts (s3waas 25, WordPress 7, custom 28, NIC 2) match P4 except the split of custom into asp-jsp and html (14+14 = 28). See carry-forward CF-M5-07. |
| F2 | Listing discovery: find each host's notice listing and its pages. | [BLUEPRINT] |
| F3 | Notice extraction: title, description, dates, attachment, source. | [BLUEPRINT] |
| F4 | Two-stage publish: the verbatim card is stored and shown first; any later enrichment is a second stage. | [BLUEPRINT] (the second stage's content is [OPEN]) |
| F5 | Kind classification into six kinds. | [BLUEPRINT] six kinds. **[ENG]** an explicit `unclassified` value, so no title is guessed. |
| F6 | Archive reader for hosts no server-side client can reach. | [BLUEPRINT] |
| F7 | Every unreadable host reports an explicit state: EMPTY, UNRECOGNISED, or unreachable. Never silent. | [ENG], consistent with the blueprint's U7 ("cannot read it from here" is never doubt) |

## D. User journeys  [BLUEPRINT] (summary)
- A candidate sees a notice card with the publisher's own title, dates and link to the official attachment.
- A cancellation, corrigendum or panel notice is recognisable by its kind (status by shape and text, not colour alone; M2).
- If a portal cannot be read, the only public sentence is: "Apexia could not read this portal today. Open the official site." (U7). Never "no notices", and never a doubt about the site (U1, U5).

## E. Data requirements  [BLUEPRINT]
- Notice entity (view over `job_notices`): `corpus_id`, `slug`, `origin` (corpus / named-no-URL / research-added), `source_file[]`, `source_url`, `snapshot_at` (internal only).
- Notice states: open · closing-soon · date-awaited · closed · cancelled · panel-published · reported · extended · corrigendum · postponed.
- Host route state: direct · legacy-tls · reader-relay · archive · browser-link · none-listed.
- Existing corpus: `data/authorities.json` (214 authorities). Readiness: `P4_PARSE_READINESS.md` (145 hosts checked).
- **[RECONCILED — REPOSITORY ONLY]** The inspected SQL defines `notifications_posts` (published notice cards), `sources` (legacy feed source registry), and `feed_items` (legacy classified/scored inbox with a `raw jsonb` column); no `job_notices` DDL was found in the inspected SQL set. The existing `feed-fetcher` writes normalized candidates to `feed_items`, not M5 Stage 1 cards. **[OPEN]** Actual deployed Supabase schema/migration state and the approved immutable Stage 1/Stage 2 persistence contract remain unverified; WP-M5.6 is blocked. See `docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md`.

## F. Architecture and dependencies
- Existing: Next.js static export; Jobs generation in Node (`app/jobs/_gen`); M1 data as JSON in `public/data/jobs`; Supabase folder present.
- **[ENG]** M5 readers are written in Python 3 standard library (no third-party packages, no network in tests), in `app/jobs/_watch/`. Output is JSON, which a later Node stage can consume. Reason: no HTML parser is installed in the Node project, and the no-dependency rule keeps the build stable. Review before WP-M5.6.
- Not in M5: scheduling, runtime, Worker, Cron, and any paid service (M6, M7; owner constraints: no card, no government ID, no VM).
- Small external dependency: the hosts themselves. Their availability varies (see CF-M5-08).

## G. Source-provenance rules  [BLUEPRINT] + [ENG]
- Titles, descriptions and date strings are kept **verbatim** (whitespace collapsed; no words changed). [BLUEPRINT] "verbatim card first".
- Dates are parsed strictly (dd/mm/yyyy). An unparseable date keeps its raw text and has no ISO value. Nothing is inferred. [BLUEPRINT] never an invented date.
- Every item carries its listing URL and, where present, its attachment URL. Nothing is published without a source. [BLUEPRINT] never an invented vacancy.
- News is `reported` and never official. [BLUEPRINT] states list.

## H. UX and presentation requirements  [BLUEPRINT]
M5 delivers data. It adds no screen. Notices reach the interface through the M2/M4 notice card (already built). Any display in M5 must follow the blueprint interface rules (§6): no colour-only status, no invented count, no empty state that looks like a bug.

## I. Accessibility requirements  [BLUEPRINT]
No new interface in M5. Accessibility obligations attach when the notice data is displayed. M8 holds accessibility certification.

## J. Performance requirements  [OPEN]
The blueprint sets no performance budget for M5 readers. **[ENG]** parsing must be linear in the size of the page, and tests must run in under a few seconds. Cadence and quotas belong to M6. v2 §5 gives targets (HOT 15 min for 12 hosts, WARM 60 min, COOL 6 h, COLD daily) and says they must be re-derived from current free-tier documents.

## K. Offline and local-data requirements  [BLUEPRINT]
Offline-first applies to the reading interface, not to the readers. Readers run outside the browser and write to the data store.

## L. Security and privacy requirements  [BLUEPRINT]
No personal data. No login. No account requiring a government ID, card or personal documents. No credential is stored in the repository. Readers request public pages only.

## M. Work-package sequence  [ENG] (dependency order)

| WP | Objective | Depends on | Status |
|---|---|---|---|
| WP-M5.1 | Listing reader for the table layout (title, description, dates, attachment) with explicit EMPTY/UNRECOGNISED states, plus rule-based kind classifier. Tested on two recorded listings. | — | **DONE in this run** (17/17 tests; see NEXT_RUN) |
| WP-M5.2 | Listing discovery and pagination for the table layout (`/page/N/`, feed link as an alternative source). | WP-M5.1 | Next |
| WP-M5.3 | WordPress REST-first reader/dispatcher with verified HTML fallback profiles and explicit host-level source dispositions (7 P4-labelled hosts). | WP-M5.1 fixtures | **PARTIAL** — four source-bound HTML fallback profiles/tests; all seven source dispositions recorded; REST/HTML and host-family coverage are not complete. CF-M5-07 remains open. |
| WP-M5.4 | Custom HTML and ASP/JSP readers (28 P4-labelled hosts). One reader per proven layout; no speculative parsers. | Fixtures (CF-M5-11 / CF-M5-07) | **PARTIAL** — source-bound WBCSC and WBMSC ASP/JSP readers/tests exist, but both source captures remain PARTIAL and emit zero Stage 1 cards; custom-HTML has no verified reader. Family labels remain reconstructed. |
| WP-M5.5 | NIC portal reader (2 P4-labelled hosts). | Fixtures | **NOT STARTED / OPEN** — both NIC-labelled assignments remain NOT_ASSESSED; no captured source fixture or NIC reader/test is present. |
| WP-M5.6 | Two-stage publish model: store the verbatim card first, then the second stage. Requires the `job_notices` schema. | WP-M5.1–5.5; CF-M5-07 | Planned |
| WP-M5.7 | Archive reader for hosts no server-side client can reach. Includes the NEEDS-BROWSER and NO-ANSWER-HERE hosts as a scope question. | WP-M5.6 | Planned |
| WP-M5.8 | M5 acceptance run: fixture coverage per family, host-state reconciliation, counts reconciled across documents. | All above | Planned |

## N. Testing requirements  [BLUEPRINT] §7 + [ENG]
- Tests carry artefacts (recorded HTML with checksums). A test without an artefact is PARTIAL.
- Expected values come from an independent source, not from the parser under test.
- Break-it tests must be able to fail: wrong cell count, impossible date, nested table, unrecognised page, and unclassified title.
- No network access in tests. Live probes are recorded as fixtures and reported with date and host.
- Counts must reconcile across documents; a mismatch fails the check.

## O. Acceptance criteria
[BLUEPRINT] gives no exit tests for M5. The following seven criteria are **OWNER-APPROVED M5 EXIT TESTS**, adopted verbatim by the project owner under CF-M5-13 via D-M5-R10-OWNER-CRITERIA-502 (16 December 2026). Approval adopts the criteria only; it does not pass them or waive their evidence requirements:
1. Every family reader reads at least one recorded real listing in each state it claims to handle (ITEMS and EMPTY), and returns UNRECOGNISED for anything else.
2. Every notice keeps its title, description and dates verbatim. No item lacks a source URL.
3. Kind classification is rule-based, explainable, and returns `unclassified` when no rule matches.
4. Host states are explicit for all 62 parseable hosts and for the 83 non-parseable hosts from the readiness data.
5. The two-stage publish stores the verbatim card before any second-stage content.
6. The archive reader handles its listed hosts, and the decision about browser-only hosts is recorded.
7. All M5 tests pass on the final commit; unavailable tests are reported as NOT RUN.

## P. Explicit exclusions
- Scheduling, cadence, state machine, dedupe, parent links, correction propagation → M6.
- Detection-lag monitoring, egress map, route fallback chains per host, incident log → M7.
- Bengali voice pass, accessibility certification, CI budgets, launch, analytics → M8.
- The eligibility engine and the calendar (M3, done), the A–Z index for posts (CF-12, deferred), offline Jobs (CF-11, deferred), Pillars 2 and 3 (CF-13, future workstreams).
- Cloudflare Worker, Cron and Supabase notices table as the v1 M5 definition (superseded).
- Any account, card or paid service.
- Any further M4 feature.

## Q. Completion definition
M5 is complete when criteria O1–O7 are met on the final commit, every M5 test result is reported with its date and commit, the carry-forward items in `docs/m5/M5_CARRY_FORWARD.md` are dispositioned, and the owner has accepted M5. Milestone acceptance is recorded in `docs/m5/OWNER_ACCEPTANCE.md` when it occurs. It is not implied by completing the work packages.


## 2026-11-25 status addendum — WordPress assignments
The WordPress family has explicit evidence-backed dispositions for all seven P4-labelled rows in docs/m5/evidence/wordpress_host_captures/M5_WORDPRESS_DISPOSITIONS.json: four VERIFIED_HTML_PROFILE outcomes and three non-profile/open states (robots unavailable, unrelated source content, and association document archive). This is source disposition coverage, not a claim that WP-M5.3, the full family reconciliation or M5 acceptance is complete. The source family/identity crosswalk remains reconstructed pending CF-M5-07.


### WP-M5.4 evidence note — 2026-11-25
A first custom-host candidate (WBCSC M5-FA-038) now has a source-bound ASP.NET ListView parser. It reads 15 items from page 1 but detects enabled DataPager Next/Last postback controls. Its state is PARTIAL, pagination_complete=false and Stage 1 output is zero until full pagination is safely proven. Other three captured candidate sources remain pending separate review. The 28 P4 custom-family labels remain reconstructed, not authoritative family decisions.



### WP-M5.4 evidence addendum — M5-FA-005 (2026-11-25)
The single-host capture of Bidhannagar Municipal Corporation M5-FA-005 returned HTTP 200 for the reconstructed P4 route, but the captured page is a single civic/property-tax notice article, not a recruitment listing. The exact P4 route is recorded as `P4_ROUTE_CONTENT_SCOPE_MISMATCH`, with no effective listing URL, no reader profile and zero Stage 1 cards. The separate navigation link `/index.php/important-links/notice` is an unverified route lead only. The custom-host evidence ledger and assignment register contain the raw capture hash. This brings source dispositions to five of the 28 reconstructed custom assignments; it does not verify a custom-family reader or resolve CF-M5-07.


### Session531 addendum — CF-M5-11 fixture-family coverage reconciliation (17 December 2026)

The earlier CF-M5-11 statement that there were only two S3WaaS listings and no WordPress/custom fixtures is stale. This addendum corrects the current evidence position without claiming full reader-family or O1 acceptance.

- **S3WaaS:** the fixture README records Alipurduar EMPTY, Bankura ITEMS and Bankura page 2 EMPTY. These are two hosts plus a second Bankura page; the page-2 response has no pagination block and does not prove the site's declared 42-page count.
- **WordPress:** four source-bound HTML fallback profiles and fixtures/tests exist for SCERTWB, WBTIDCL, WBSWC and Calcutta Tramways. The seven P4-labelled host dispositions are separately recorded: four verified HTML fallback profiles, one robots-blocked host, one P4-route content-scope mismatch and one government-document archive. This does not resolve the reconstructed family/authority crosswalk or prove every WordPress host has an eligible reader.
- **Custom ASP/JSP:** WBCSC (M5-FA-038) has a source-bound parser/test for the captured first page (15 visible rows); enabled Next/Last postback controls keep the source result PARTIAL and Stage 1 cards at zero. WBMSC (M5-FA-051) has a source-bound parser/test retaining 68 captured rows; terminal pagination remains unproven and Stage 1 cards remain zero. The WBMSC PDF links remain metadata only.
- **Custom HTML:** the only captured candidate in the disposition ledger is SHG (M5-FA-033), whose visible recruitment records are historical (2015–2020); it is not approved as a current recruitment feed or reader profile. Thirteen other custom-HTML-labelled assignments remain NOT_ASSESSED.
- **NIC portal:** both NIC-labelled assignments remain NOT_ASSESSED; no source capture, fixture or NIC reader/test was found in the current M5 tree.
- The 62-row family split (25 S3WaaS, 7 WordPress, 14 custom-ASP/JSP, 14 custom-HTML, 2 NIC) is a P4-derived reconstructed denominator. It remains non-authoritative for family identity until CF-M5-07 is resolved.

**Disposition:** CF-M5-11 remains PARTIAL / OPEN and continues to block the relevant reader/fixture acceptance work. O1 remains PARTIAL: current source fixtures do not demonstrate every applicable reader state using real source pages; WordPress EMPTY evidence is synthetic in the existing generic HTML tests, and the custom/NIC gaps above remain. This correction is evidence reconciliation only; no new source was acquired, no family or assignment was adjudicated, and no reader, fixture, test or workflow was changed.
