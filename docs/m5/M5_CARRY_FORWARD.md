# M5 carry-forward register

Each item: original milestone, evidence, limitation, whether it blocks M5, the M5 dependency, priority, completion condition, and whether it is a separate release or QA workstream. Items marked "does not block M5" must not become automatic M5 scope.

| ID | Item | Original milestone | Evidence | Limitation | Blocks M5? | M5 dependency | Priority | Completion condition | Workstream |
|---|---|---|---|---|---|---|---|---|---|
| CF-M5-01 | Rendered-page check of 43 included app routes | M4 | `docs/m4/M4_EXIT_REPORT.md` §7; `render_check_PARTIAL_interrupted.json` (homepage only) | BLOCKED BY ENVIRONMENT (dev server died under memory pressure) | **No** | None; M5 changes no app route | P2 | Rendered check of the 43 routes against a production build, recorded with date and commit | Release QA |
| CF-M5-02 | Resource-sufficient production build | M4 | Two `next build` attempts killed by memory limit; no `BUILD_ID` | BLOCKED BY ENVIRONMENT | **No** for reader development. **Yes** before any notice UI is released | WP-M5.6 (UI wiring only, later) | P1 for release | Successful build in a larger environment, output retained | Release engineering |
| CF-M5-03 | Live deployment mismatch (134 entries vs 705) | M4 | `docs/RELEASE_REGISTER.md` R-001 | MISMATCH; cause not established | **No** | None | P1 for release | Evidence items 1–4 in R-001 | Release engineering |
| CF-M5-04 | Screen-reader testing | M2, M4 | NOT TESTED in all milestones | No screen reader available | **No** (M5 adds no UI) | Applies when notices are displayed | P3 | Testing with a screen reader in a suitable environment | QA (M8 holds accessibility certification) |
| CF-M5-05 | Physical Android testing | M2B (T8) | Owner accepted T8 limitation | No device | **No** | None | P3 | Test on a physical device, if one becomes available | QA |
| CF-M5-06 | Five M2B scripts (gallery-gate, ld15, m2t, t8_bengali, t12_work) | M2B | NOT RUN | Environment unavailable | **No** | None. M5 does not touch the M2B composites | P3 | Run in the environment that has them | Historical regression |
| CF-M5-07 | Family-count reconciliation | M1B, P4, M5 | Blueprint and P4: s3waas 25, WordPress 7, custom 28 (14 asp-jsp + 14 html), NIC 2 (62 hosts). `data/authorities.json` `parser` field: custom 101, nic 91, s3waas 22 (214 authorities) | Two sources disagree; neither is documented as the authority for families | **Yes**, for WP-M5.3 onward (which reader serves which host) | Host→family table | **P1 within M5** | A single host→family table, one row per host, with the evidence (probe or fixture) for each row, and the disagreement recorded | M5 engineering |
| CF-M5-08 | Alipurduar item layout not verified | M1B / P4 | P4 recorded 5 sample items; the Alipurduar capture (`fixtures/s3waas_alipurduar_recruitment.html`) has none and no table | Item-bearing layout unknown; the family label `s3waas` covers at least two layouts | Blocks parsing claims for this host only | WP-M5.2 | P2 | A recorded listing with items for this host, or a documented EMPTY-only state | M5 engineering |
| CF-M5-09 | Host readiness is a snapshot | M1B / P4 | `P4_PARSE_READINESS.md` (undated snapshot; states can change, see CF-M5-08) | Readiness is not current | No | M6 schedule re-probes | P3 | Re-probe scheduled in M6 with dated results | M6 |
| CF-M5-10 | Non-parseable hosts: 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER | M1B / P4 | `P4_PARSE_READINESS.md` | M5 readers do not read them. NEEDS-BROWSER would need a rendering client | Partly: WP-M5.7 scope decision for NEEDS-BROWSER is open | WP-M5.7 | P2 | Each host given an explicit M5 state; NEEDS-BROWSER scope recorded for the owner | M5 engineering |
| CF-M5-11 | Fixture coverage | M5 | S3WaaS: recorded Alipurduar EMPTY and Bankura ITEMS/page-2 EMPTY fixtures. WordPress: four source-bound HTML fallback fixtures/profiles (SCERTWB, WBTIDCL, WBSWC, CTC), plus explicit dispositions for all seven P4-labelled rows. Custom ASP/JSP: WBCSC and WBMSC captures with source-bound offline reader tests. Exact evidence: `app/jobs/_tests/m5/fixtures/README.md`; `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`; `docs/m5/evidence/wordpress_host_captures/M5_WORDPRESS_DISPOSITIONS.json`; `docs/m5/evidence/custom_host_captures/M5_CUSTOM_HOST_DISPOSITIONS.json`. | **PARTIAL / OPEN:** custom ASP/JSP captures both remain PARTIAL with zero Stage 1 cards (WBCSC Next/Last postback pagination; WBMSC terminal pagination unproven). Custom-HTML has one historical-only SHG capture and no verified reader; 13 other reconstructed rows remain NOT_ASSESSED. Both NIC-labelled rows remain NOT_ASSESSED with no capture/reader. Four WordPress profiles are HTML fallback only; three other hosts are blocked, out of recruitment scope, or document-archive only. Family labels remain reconstructed pending CF-M5-07. | **Yes** | WP-M5.3–5.5; WP-M5.8 / O1 | P1 within M5 | At least one provenance-pinned real listing per in-scope reader family/layout; preserve ITEMS/EMPTY/UNRECOGNISED evidence required by O1, and explicitly disposition unsupported hosts without inferring family identity. | M5 engineering |
| CF-M5-12 | Kind classifier validation | M5 | Session489 adds 71 provisional manual labels from six existing captured hosts/four reconstructed P4 labels; fixed sample regression 71/71 after source-backed rule refinements | **PARTIAL / OPEN:** curated single-pass title sample; zero real Admit card examples; only two examples each Panel/Cancellation/Corrigendum; family identity remains reconstructed under CF-M5-07; not representative accuracy or inter-rater evidence | No | WP-M5.8 | P2 | Wider non-cherry-picked holdout with broader positive-class/family coverage, especially real Admit card; owner disposition remains separate | M5 engineering |
| CF-M5-13 | Owner-approved M5 exit tests | M5 | Owner adopted O1–O7 verbatim under D-M5-R10-OWNER-CRITERIA-502 (16 December 2026) | The decision dependency is closed; individual criterion evidence remains PARTIAL / OPEN / BLOCKED as mapped in the Session502 O1–O7 evidence addendum | No — decision dependency closed; adopted O1–O7 remain mandatory M5 exit gates | M5 completion | P2 | Owner confirms O1–O7 verbatim; each adopted criterion must separately satisfy its evidence and validation requirements; no criterion PASS or M5 acceptance is inferred | Owner decision complete; engineering evidence execution remains in M5 |
| CF-M5-14 | v1 M5 definition (Cloudflare Worker, Cron, Supabase notices, publish gate, "within 15 min") | Superseded | `05_GRAND_BLUEPRINT_JOBS.md` line 370; v2 §0 replaces it | Superseded by hierarchy; not carried forward | No | M6 covers scheduling | — | None. Recorded as superseded | — |
| CF-M5-15 | M5 Stage 1/Stage 2 persistence table and deployed schema state | M1 / M5 | `docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md`; checked-in SQL defines `notifications_posts`, `sources`, `feed_items`; no `job_notices` DDL found in inspected SQL | Repository inventory reconciled; deployed Supabase catalog and approved immutable Stage 1 persistence contract unavailable | **Yes**, for WP-M5.6 | WP-M5.6 | P1 within M5 | Read-only deployed schema/migration inventory + owner-approved Stage 1/Stage 2 persistence contract + local integration tests | M5 engineering / owner |
| CF-M5-16 | Corpus raw files are not HTML | M1 | `synthesis/corpus/raw`: 20 PDF or document files | No recorded site HTML in the corpus | Yes, for fixtures | WP-M5.3–5.5 | P2 | Fixtures recorded per CF-M5-11 | M5 engineering |
| CF-M5-17 | Earlier M3 items (PARTIAL criteria; live service-worker build mismatch; stale build-ID citations) | M3 | `docs/m3/OWNER_ACCEPTANCE.md` | Documented exceptions, owner-accepted | No | None | P3 | Per M3 record | Release QA |
| CF-M5-18 | Sandbox memory limit for heavy builds | Environment | Two build attempts killed; the dev server died | Environmental | No for readers (standard library, small). Relevant to any later Next build | Release QA | P2 | A larger build environment | Release engineering |
| CF-M5-19 | Bankura declared page count does not match its pages | M5 (WP-M5.2) | Page 1 says "Page - 1 of 42"; page 2 is an empty listing with no next link (`fixtures/s3waas_bankura_recruitment_page2.html`) | Cause not established (possibly a template value, or content not shown). Discovery follows site links only and records the discrepancy | No. Discovery already handles it. A later run could affect completeness claims for Bankura | WP-M5.8 acceptance (any completeness claim) | P2 | Cause determined from evidence, or the claim is limited to the pages actually read | M5 engineering |

Closed in earlier milestones, recorded for completeness: LEAD_ORDERS W8–W10 historical gap (closed; no retrospective records). P5 A–Z for posts (deferred by owner, CF-12). Offline Jobs (CF-11, deferred). Pillars 2 and 3 (CF-13, future workstreams).


### 2026-11-25 evidence follow-up — CF-M5-07
- The current M5 branch contains public/data/jobs/authorities.json (268 authority rows), but its records have no parser field. The separate data/authorities.json cited by this carry-forward item is not present in the current branch tree.
- The 62-row P4-derived register can be regenerated from P4 plus the current public authority identity data, but that does not resolve the 13 family or 2 listing disputes. The original parser/family crosswalk must be recovered before row-level adjudication.
- Until then, keep the P4 family labels marked reconstructed; do not manufacture a 25/7/28/2 mapping or claim CF-M5-07 resolved.


### 2026-11-25 evidence follow-up — CF-M5-15
- Inspected all checked-in Supabase SQL files listed by the current branch. \`supabase/schema.sql\` defines \`notifications_posts\`; Step 515 adds liveboard fields and defines \`sources\` + \`feed_items\`; Step 530 adds \`is_reported\`.
- No \`job_notices\` DDL was found in that SQL set. The old \`feed-fetcher\` inserts normalized candidates into \`feed_items\`, and does not populate \`raw\` or build the M5 Python Stage 1 card.
- The Python contract is in-memory only; Stage 1 is hash-verified and Stage 2 is additive/checksum-linked. No migration, table adapter, or database write was added.
- CF-M5-15 is partially reconciled at repository level but remains OPEN/BLOCKED pending an authenticated read-only deployed schema/migration inventory and an owner-approved persistence contract. Do not create a speculative table or repurpose \`feed_items.raw\`.


| CF-M5-20 | WBCSC ASP.NET DataPager exposes enabled Next/Last form-postback controls; only first-page capture available | M5.4 | WBCSC route capture run 45569485098 and custom parser fixture; latest four-host capture run 45570508473 | 15 first-page rows parsed; pages 2–4 visible; no form postback or complete page traversal | **Yes**, before WBCSC Stage 1 publication | WP-M5.4 | P1 within M5 | Safe deterministic traversal of every page, terminal-state proof, stable dedupe and tests; otherwise retain PARTIAL / zero cards | M5 engineering |

| CF-M5-21 | Three custom-host capture outcomes; register lacks a precise historical-recruitment-archive state | WP-M5.4 | Capture run 45570508473; `docs/m5/evidence/custom_host_captures/run-45570508473/CAPTURE_AUDIT.md`; `M5_CUSTOM_HOST_DISPOSITIONS.json` | SHG/WBSCL has 14 historical employment rows (2015–2020); Siliguri robots redirect is cross-origin and blocked; WBMSC robots request timed out. No new reader is verified. | **Yes**, before changing the assignment overlay or retrying blocked hosts | WP-M5.4 | P1 within M5 | Add and test an explicit historical-recruitment-archive register state; preserve blocked states; require authoritative canonical-host evidence for Siliguri and a separate robots-first retry for WBMSC | M5 engineering |


| CF-M5-21 | Three custom-host capture outcomes not represented in the assignment overlay | WP-M5.4 | `CAPTURE_AUDIT.md`, capture run 45570508473 | Resolved at register level: SHG/WBSCL historical-only; Siliguri cross-origin robots redirect blocked; WBMSC robots timeout blocked. All three retain reconstructed family labels and unresolved profiles. | No for register representation; source identity and reader work remain open | WP-M5.4 | P1 within M5 | Continue with source-backed custom-host work; do not publish archive rows or bypass blocked robots states | M5 engineering |


### CF-M5-21 verification
- Register representation is implemented and reproducibility-tested. GitHub Actions run 45578045492 passed compileall and all 208 offline M5 tests (0 failures/errors/skips).
- The three assignments remain non-reader/non-publishable; their source-family reconciliation remains open.

| CF-M5-22 | M5-FA-005 P4 route is a civic/property-tax notice article, not a recruitment listing | WP-M5.4 | Capture run 45579037204; `run-45579037204-fa005/CAPTURE_AUDIT.md`; source SHA-256 `d22e7efaf961ecc91a53057ebfbfd1cd5d1d27e1388bd8ac331b7adf6a6351a7` | Exact P4 route rejected as `P4_ROUTE_CONTENT_SCOPE_MISMATCH`; separate navigation link `/index.php/important-links/notice` is visible but untested | **Yes**, before treating alternate link as a source route | WP-M5.4 | P1 within M5 | Audit the source-linked Notice index as a separate robots-first capture; keep current P4 route disabled and create no parser until recruitment items and layout are evidenced | M5 engineering |


### CF-M5-22 register and test verification
- M5-FA-005 is now represented as `P4_ROUTE_CONTENT_SCOPE_MISMATCH`; its original P4 URL is preserved in `p4_listing_url_raw`, while the effective `listing_url` is blank.
- Capture run 45579037204 and audit `docs/m5/evidence/custom_host_captures/run-45579037204-fa005/CAPTURE_AUDIT.md` provide the source-bound evidence. The separate navigation link `/index.php/important-links/notice` is still unverified.
- CI run 45579528522 passed compileall and all 211 offline M5 tests on commit `5a63b1ec60efd0ba5731af57358a314fe0cf5a8f`.


### 2026-11-27 senior recovery decision — CF-M5-07

- The historical 214-row parser register is now recovered at `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/authorities.json`; its generator, seed modules, name-resolution data, measured host universe, source-routing and corpus manifests are preserved in the same immutable evidence folder.
- Senior verified exact 214/214 host, slug, name, historical entry URL vs current `source_url`, and lifecycle-status equality against the 214 current `origin=corpus` rows. Fourteen core extracted files independently matched their `recovery_source_manifest.json` SHA-256. Original 443 MB archive hash/CRC remain manifest-reported, not independently recomputed.
- B0's original-source-recovery deliverable is now COMPLETED WITH QUALIFICATIONS; the old statement that the original artifact is missing is superseded. This does **not** close CF-M5-07's detailed modern family/route/identity reconciliation.
- Preserve three layers separately: historical parser declaration (`custom` 101 / `nic` 91 / `s3waas` 22), observed platform/page family (P4 evidence: S3WaaS, WordPress, custom-HTML, custom-ASP/JSP, NIC portal), and operational reader disposition (verified/partial/blocked/non-reader/not-assessed plus fixtures, tests and pagination proof).
- Residuals: keep the previous 13 family + 2 listing adjudications open; separately record 19 literal historic-parser/M5-family label differences among the 62; separately keep seven historic/current public-label differences; M5-FA-023 remains a high-priority identity conflict. Do not auto-map labels or infer modern reader family for the 152 historic hosts without later M5 assignments.
- No canonical authority data, assignment family, host, URL, alias, role or reader code changed. B2 remains OPEN and B6 PARTIAL; G-02 remains FAIL until the complete relationship crosswalk is adjudicated.


### Session518 addendum — CF-M5-07 / public-label disposition (16 December 2026)

- The seven historic/current public-label field differences are classified in the Session518 report. Historical publicLabel was status-derived; current public_label is a separate corpus designation, with lifecycle preserved in status. This explains the field difference structurally; no owner-approved semantic migration decision was identified and no canonical change is approved.
- The six legacy and one merger-pending states remain unchanged. wbbeprimary-org is still an evidence hold: exact-host official status is not established by the existing WBBPE first-party audit.
- Keep CF-M5-07 OPEN for its 13 family + 2 listing row adjudications, and keep M5-FA-023 separately unresolved. The 19 parser/family labels and seven public-label differences are distinct comparison sets.
- Session506's five-URL attempt is exhausted; do not repeat it or bypass policy. New acquisition requires a fresh exact, finite and authorised plan using an approved network-enabled environment.


### Session520 addendum — CF-M5-07 original crosswalk / formal adjudication boundary (16 December 2026)

- A bounded offline join confirmed 62/62 reconstructed M5 assignment host keys syntactically match the historical authority and P4 parse snapshots; P4 `family` and assignment `family_p4` match 62/62. These are source-structure checks only and do not prove real-world identity, operational reader family or a listing route.
- Two literal P4 URL field differences (M5-FA-002 and M5-FA-013) show a 90-character reconstructed raw-field prefix; effective listing URL remains blank. This is not an adjudication or a closure of the two formal listing disputes.
- Keep Session517's 19 parser/family classification and Session518's seven public-label classification separate from CF-M5-07's **13 family + 2 listing adjudications**. All 13 + 2 remain OPEN.
- Historical 214-authority recovery is present with qualifications, but the provenance-verifiable original P4-to-M5 crosswalk and adjudication register remain missing from the repository/accessible Library. The 62-row assignment overlay remains reconstructed. No replacement was created or approved.
- Unblocking requires recovery of the original artifact with provenance, or a separate explicit owner decision authorising a reversible, separately labelled replacement-crosswalk plan. General permission to continue does not satisfy that specific decision.
- M5-FA-023 / Conflict001 remains separately OPEN; Session506's five-URL attempt is exhausted and must not be repeated from the same runtime.

### 2026-12-16 — CF-M5-07 reversible replacement-crosswalk plan preparation (Session521)

- A separately labelled reversible plan was prepared at docs/project-control/evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_PLAN_SESSION521.md; status DRAFT / OWNER REVIEW REQUIRED / NOT APPROVED FOR ADJUDICATION OR CANONICAL USE.
- The owner handoff authorised preparation of the plan only. It did not authorise method adoption, row decisions, canonical family/route changes, source acquisition, production changes or M5/M6 transitions.
- The historical 214 authority snapshot, P4 parse/readiness sources, current 268 catalogue and reconstructed 62-row assignment are pinned by blob SHA in the plan and EVIDENCE_INDEX.
- The 13 formal family dispute IDs remain unidentified in accessible source evidence; do not infer them from Session517's separate 19-row historical-parser/current-family comparison.
- M5-FA-002 and M5-FA-013 remain observed listing URL truncation candidates only. Full original strings survive in the pinned P4 readiness source; effective listing URLs remain blank and formal issue identity is unconfirmed.
- Session518's seven public-label comparisons and M5-FA-023 / Conflict001 remain separate. No source, assignment, reader, canonical, production or PR relationship changed. CF-M5-07 remains OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


### Session522 addendum — CF-M5-07 method adoption and intake shell (16 December 2026)

- The owner approved adoption of Session521's reversible replacement-crosswalk method for separately labelled sidecar preparation. Decision: `D-M5-R2-CF-M5-07-SIDECAR-METHOD-522`.
- Session522 created only a JSON intake shell with 15 proposal-local placeholder slots (FAM-01…FAM-13; LIST-01…LIST-02). The placeholders are not formal dispute IDs or M5 assignment IDs; formal issue IDs remain unidentified.
- The nine pinned Session521 source blobs were re-fetched and matched 9/9. This freezes provenance references only; it does not prove issue identity or row adjudication.
- G0 remains OPEN until exact formal IDs are recovered or a separate owner-approved formal row list is recorded. M5-FA-002 and M5-FA-013 remain candidate listing references only; effective routes remain blank. Session517's 19 parser/family rows, Session518's seven public-label rows and M5-FA-023 / Conflict001 remain separate.
- No row-level proposed value, source acquisition, reader/profile/assignment/canonical change, production change, test/CI or PR relationship change. CF-M5-07 remains OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


### Session544 addendum — WBMSC strict offline reader candidate (17 December 2026)

- Consolidated the stricter exact-route/table/header/row/link/same-origin-PDF/68-row/date constraints into the active PR #35 candidate, retaining the independent 68-row raw-HTML parity test from Session541 and adding use of the shared family_reader.build_cards publication gate.
- Exact Actions 50044910308 on PR #35 head 45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6: SUCCESS 6/6; M5 Python 313/313. The two source/test paths alone changed in this code step.
- This is pinned-capture parser/test evidence only. WBMSC M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING / NOT_ASSESSED; it is not registered/admitted, pagination terminality remains unproven, all 68 visible rows remain PARTIAL and Stage 1 remains zero. PDFs were not fetched.
- O1/O2 remain PARTIAL / OPEN; O7 automatic exact-head CI PASS only. This does not close R7, CF-M5-12 or CF-M5-07; M5 NOT ACCEPTED.


### Session545 addendum — WP-M5.7 / O6 frozen P4 scope proposal (17 December 2026)

The frozen P4 145-row host snapshot reconciles to 62 LIST-PARSEABLE, 16 NEEDS-BROWSER, 46 NO-ANSWER-HERE and 21 LIST-NOT-FOUND. A separate proposal at `docs/m5/WP_M5_7_SCOPE_ASSESSMENT_SESSION545.md` enumerates the 16 NEEDS-BROWSER hosts as review candidates only (zero P4 sample items), and keeps the other 67 non-parseable hosts outside the archive-reader implementation set pending evidence. It does not assert any host is browser-only or a validated recruitment feed. O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED; an explicit owner scope/capture-mode disposition is required before implementation. No P4 state or host assignment was changed.

