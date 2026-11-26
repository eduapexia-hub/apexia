# Junior Session — J-SOURCE-002 West Bengal Boards / Undertakings

- **Session ID:** 2026-11-24-01
- **Report date/timezone:** 2026-11-24, Asia/Kolkata (filing date)
- **Agent role:** Junior Research Agent
- **Task/milestone:** J-SOURCE-002 — bounded IGOD Boards / Undertakings identity and recruitment-route discovery
- **Repository:** `eduapexia-hub/apexia`
- **Development branch at preflight:** `jobs/m5-primary-recovery` @ `59eb99052120d5fd9cf8aacbb11376bb45b88cb2`
- **Working branch:** `work/junior-m5-J-SOURCE-002`
- **Exact verified starting SHA:** `8943cfb4f375066f7242d681bbcf06dee228958b`
- **Evidence commit / PR head at initial submission:** `707ec8bea58a6701ff0bb2a700d22d4b3243deba`
- **PR:** [#4 — J-SOURCE-002: WB IGOD boards and undertakings evidence](https://github.com/eduapexia-hub/apexia/pull/4), targets `jobs/m5-primary-recovery`.
- **Status:** SUBMITTED only; not accepted; no merge requested or performed.

## 1. User request and scope

The senior assignment required reading the complete J-SOURCE-002 task packet from the development branch, verifying that the assigned branch remained at its exact starting SHA, reproducing the live IGOD denominator, cross-checking only the WB Government Corporations/Boards section, comparing the 268-row authority identity corpus and accepted J-SOURCE-001 register, retaining captures/hashes, validating the exact CSV schema and submitting only allowlisted output paths. The assignment expressly prohibited canonical changes, scope expansion, merge and development-branch writes.

I stayed within the J-SOURCE-002 research scope. No B0 work was attempted; no full-source-universe claim is made.

## 2. Control records and preflight

Read the development-branch J-SOURCE-002 packet from `docs/project-control/JUNIOR_TASKS.md`, the project-control README/source-of-truth order, current state, evidence index, acceptance/decision records, role definitions, session-report archive README and the latest senior reports 09, 08 and 06. The live packet matches the supplied assignment's task ID, base branch, exact starting SHA, allowlist, source scope, enums and one-row-per-direct-result rule.

Read-only Git verification before edits established:

- Repository remote was `https://github.com/eduapexia-hub/apexia.git`.
- Development branch was `59eb99052120d5fd9cf8aacbb11376bb45b88cb2`.
- Remote assigned branch `work/junior-m5-J-SOURCE-002` was exactly `8943cfb4f375066f7242d681bbcf06dee228958b`.
- The branch was checked out from that exact SHA with a clean tree. No rebase, reset, force-push, base change or development-branch push occurred.
- The task-base authority corpus has 268 rows, SHA-256 `407be7d487d8b5c9a79b0ebdce258dd8968c2bc20b74bfcbf13f6b8e03f692b1`. The J-SOURCE-001 register has 53 rows, SHA-256 `60dc985ae6e2f333f459a97ea79c98818690915d6dc558dbf4c7877c2d864ea9`. Both were comparison-only and unmodified.

The task packet forbids editing the session archive index and `JUNIOR_TASKS.md`; neither was changed. The senior must update the authoritative task queue and archive index during review.

## 3. Findings

### IGOD live count

Live page: https://igod.gov.in/sg/WB/E011/organizations

- Captured 200 HTML, final URL unchanged, 43,188 bytes; page text says **21 Results**.
- Parsed exactly 21 direct organization cards and their exact destination hrefs. 18 have linked destinations; 3 have no hyperlink.
- Seven linked destinations returned first-party 200 HTML; 11 remained inaccessible or unresolved: 8 TLS handshake timeouts, 2 temporary DNS failures and one 301 to a destination returning 404.
- No retries were used after the official-site failures. No TLS bypass, proxies, credentials, CAPTCHA bypass or forms were used.

An `Others (1)` child expansion beneath the SC/ST & OBC Development and Finance Corporation exposed one additional nested site, Sabooj Sathi. It is not a direct card in the 21-result denominator. The child listing response is captured; its destination timed out. It remains separate from the CSV and is surfaced for senior scope adjudication.

### WB Government Corporations/Boards cross-check

The live page https://wb.gov.in/government-directories.aspx timed out using a verified HTTPS client; the page-fetch tool also failed, and an ordinary HTTP request timed out without a redirect. No TLS bypass or alternate-origin evasion was attempted.

The latest 200 HTML response in the official URL's CDX results is the 2026-08-20 archive snapshot. It contains 18 links in the Corporations/Boards section. Its own footer says the page was last updated 30 April 2022, so this is a stale, time-bounded cross-check—not a current WB live denominator.

- 4 confirmed directory overlaps: Haldia Petrochemicals, WEBEL, WBPCB and WB Forest Development Corporation.
- 1 unresolved candidate: the WB directory's “West Bengal Industrial Infrastructure Development Corporation” label points to `wbidc.com`, while IGOD has separate WBIDC (no link) and WBIIDC (`wbiidc.wb.gov.in`) results.
- 13 definite WB-directory-only entries; 16 definite IGOD-only entries. The candidate pair remains unmerged. This yields 35 distinct listing identities while unresolved, or 34 if the candidate is later proven to be one authority.
- Other cautions: the WB page links IWIN to third-party EasyLeadz; HUDCO NIWAS and KMDA share a URL; Barrackpore Sub-division appears inside the Corporations/Boards section. None is silently treated as a unique authority match.

### Authority and department-register comparison

CSV match totals: EXACT 11, POSSIBLE 1, AMBIGUOUS 3, NO_MATCH 6. The WBTC link lands on a separately recorded `wbtconline.in` online portal while the corpus also has the corporation identity `wbtc.co.in`; the organization-to-host relationship is not collapsed. Primary Board identity remains ambiguous across four corpus records because IGOD supplies no href. No exact board/undertaking identity was found in the 53-row J-SOURCE-001 department register; similarly named departments (e.g. Transport Department) were not merged with distinct corporations.

### Recruitment and role evidence

Three first-party route pointers are recorded:

1. WBJEEB Employment page lists an OSD recruitment notice at the Board, dated 24 January 2025. CSV primary role: `DIRECT_RECRUITMENT`; it is historical, not claimed open. The captured homepage title also explicitly identifies WBJEEB as conducting joint entrance examinations; because the CSV carries one role per entry, this secondary role is in the row note/README.
2. WBKVIB Notices & Tenders page lists selection of retired employees for the Board, dated 2 March 2026. CSV role: `PUBLISHES_RECRUITMENT_NOTICE`. The PDF was not opened; employer/application host and current status remain unverified.
3. WBSAPCS Requirements page lists recruitment for pCoE & ART MCH, dated 2–15 July 2024. CSV role: `PUBLISHES_RECRUITMENT_NOTICE`. Employer and current status remain unverified.

Primary one-code-per-row role totals: `DIRECT_RECRUITMENT` 1; `PUBLISHES_RECRUITMENT_NOTICE` 2; `NO_EVIDENCE_IN_REVIEWED_PATHS` 4; `ROLE_UNVERIFIED` 14. Evidence totals: VERIFIED 3; PARTIALLY_VERIFIED 4; BLOCKED 11; UNVERIFIED 3. No `APPLICATION_HOST_ONLY` finding was established. A no-evidence code means only that the reviewed path had no recruitment surface; it is not proof of no recruitment.

## 4. Official sources and retained captures

- IGOD live category: https://igod.gov.in/sg/WB/E011/organizations
- WB Government directory: https://wb.gov.in/government-directories.aspx
- CDX query: https://web.archive.org/cdx/search/cdx?url=wb.gov.in/government-directories.aspx&output=json&filter=statuscode:200&filter=mimetype:text/html&collapse=digest
- Archive replay: https://web.archive.org/web/20260820060418/https://wb.gov.in/government-directories.aspx
- First-party route pages: https://wbjeeb.in/employment/ ; https://www.wbkvib.org.in/khadi/index.php/homepage/notices-tenders.html ; https://wbsapcs.wbhealth.gov.in/requirements/

Capture files and request statuses/hashes are enumerated in `docs/project-control/evidence/J-SOURCE-002/captures/manifest.json`. Key hashes:

- IGOD page: `d2c8b83c598452f687d752929fdce801b694342cad182f52794698b7b25d1f4f`
- WB directory replay page: `09a09fdbd9846e5e6786380e39491f16b7ecc34d6dc31a97c0658b4fa86d622d`
- WBJEEB Employment page: `ed462c2d2398354e8512ff9890e6c56c37cf03143459f4af1bf5a37ad49412aa`
- WBKVIB Notices/Tenders page: `fe40a0869a542828fe498da3b4dcf05a5733c1cb74a9b562379f443a7b54ee3c`
- WBSAPCS Requirements page: `219065436d63997ebf35320f9cdf00a5bbe24b0fe9073719d09ff356590db101`

The runtime returned Asia/Kolkata timestamps on 2026-11-26 although this report is filed under the session date 2026-11-24. Those timestamps are preserved verbatim and a clock-conflict note is included in the manifest; nothing was backdated. Senior should reconcile the timestamp source before treating the calendar date as authoritative.

## 5. Files, commits, PR and status

Evidence commit `707ec8bea58a6701ff0bb2a700d22d4b3243deba` created exactly 18 files, all within `docs/project-control/evidence/J-SOURCE-002/`: the CSV, README, 15 retained capture files and manifest. No path outside the task evidence allowlist was changed in that commit.

PR #4 was opened against `jobs/m5-primary-recovery`; URL https://github.com/eduapexia-hub/apexia/pull/4. Its description contains the exact start/evidence SHA, scope, denominator, overlap counts, validation, hashes and senior review questions. The dated session report is being added by a separate allowed-path commit; the exact final PR head will be read back into the PR body after that report commit. No merge or acceptance was performed.

## 6. Validation

From repository root, the exact command is the self-contained Python validator in `docs/project-control/evidence/J-SOURCE-002/README.md` §10. It validates RFC 4180 CRLF records, the exact 18-field header, row width, uniqueness, enum values/totals, HTTPS routes, role-route consistency, 21/21 evidence excerpts against retained rendered HTML and all 15 manifest capture hashes.

Actual output:

```text
PASS RFC 4180: CRLF records; exact 18-column header; 21 data rows.
PASS uniqueness: 21 unique IGOD labels; 0 duplicate identical rows.
PASS enums and totals: match EXACT 11 / POSSIBLE 1 / AMBIGUOUS 3 / NO_MATCH 6.
PASS roles: DIRECT_RECRUITMENT 1 / PUBLISHES_RECRUITMENT_NOTICE 2 / NO_EVIDENCE 4 / ROLE_UNVERIFIED 14.
PASS evidence: VERIFIED 3 / PARTIALLY_VERIFIED 4 / BLOCKED 11 / UNVERIFIED 3.
PASS routes: 3 absolute HTTPS URLs, no spaces; recruitment classifications have routes.
PASS excerpts: 21/21 exact rendered substrings in retained captures.
PASS capture manifest: 15 file hashes verified.
CSV SHA-256: b22f0e7a42254b21706a3105414d9f42fc76ee338204fa33861348919856914e
OVERALL: PASS
```

No application tests were run or required; no code was changed.

## 7. Unresolved questions and senior-review checklist

1. Is the nested Sabooj Sathi child outside the direct 21-result task denominator, or should a follow-on assignment include descendants?
2. What first-party evidence resolves the WBIDC/WBIIDC label–destination conflict?
3. Are the four corpus Board of Primary Education records one identity or separate records? Which, if any, does IGOD intend without a site link?
4. Does `wbtconline.in` represent the corporation itself or a separately managed portal?
5. Can the WB Government directories page be recaptured live? The retained page is stale by its own footer.
6. What is the official destination/role route after the WB Tourism 301 returns 404?
7. Can the runtime clock discrepancy be resolved before archiving capture dates?
8. Independently inspect the 11 unavailable destinations; keep them unresolved unless a permitted first-party route succeeds.

Senior checklist: verify exact branch lineage and allowlist; rerun README §10; confirm 21 direct rows and 18/3 link split; inspect the raw captures/manifest; adjudicate the nested child and unresolved identities; review three role routes and historical dates; do not make canonical/source-family decisions from this junior submission.

## Handover

The deliverable lives in PR #4 on `work/junior-m5-J-SOURCE-002`. The authority corpus and J-SOURCE-001 remain untouched. The junior's highest state is **SUBMITTED**; senior alone decides accepted/rework/reject/cancel. The exact post-report branch HEAD is to be reflected in PR #4's body after the report commit; this report's recorded evidence commit is `707ec8bea58a6701ff0bb2a700d22d4b3243deba`.
