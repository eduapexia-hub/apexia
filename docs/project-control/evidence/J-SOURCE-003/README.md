# J-SOURCE-003 — West Bengal IGOD Statutory / Autonomous Bodies

**Task:** J-SOURCE-003 — official identity and recruitment-route discovery
**Directory:** [IGOD — West Bengal Statutory/Autonomous Bodies](https://igod.gov.in/sg/WB/E051/organizations)
**Research/session date:** 2026-11-24 (Asia/Kolkata, as directed by the governing system date)
**Branch base:** `work/junior-m5-J-SOURCE-003` at exact starting SHA `6278e65f4ea61181cd89db4b814994b060aa8af4`
**Junior status:** SUBMITTED only; senior acceptance is pending.

## Scope and denominator

This is one bounded E051 category batch only. The live IGOD page was reopened with the Arena `fetch_page` tool and returned **18 Results**. The returned category body contained 18 direct cards in page order; each appears exactly once in `STATUTORY_AUTONOMOUS_DISCOVERY.csv`. “Veterinary Council, West Bengal” is the sixteenth card and has no linked destination. No nested child category was displayed in the returned content. No other IGOD or West Bengal directory category was inspected for this task.

The directory page returned a rendered-text extraction, not raw HTML. A separate Python `requests` GET with normal TLS verification failed because the local CA trust chain could not verify the certificate. TLS verification was not disabled, no proxy or retry was used, and no raw HTML is claimed. The exact error is retained in `captures/manifest.json`.

## Files

- `STATUTORY_AUTONOMOUS_DISCOVERY.csv` — one row per direct result, exact 18-column task schema.
- `captures/igod-e051-organizations.json` — full 18-card result text returned by Arena `fetch_page`, stored as a JSON text capture.
- `captures/destination-*.json`, `captures/route-*.json` — material first-party page/route excerpts returned by the tool, stored as JSON records containing rendered Markdown text. These are not raw origin HTML.
- `captures/manifest.json` — source/final URLs where exposed, retrieval method, tool/error status, task date, file paths and SHA-256 hashes of retained local captures. The web-fetch tool does not expose HTTP headers or exact retrieval timestamps; those fields are left unknown and the reason is recorded rather than invented.

Every SHA-256 in the manifest covers a retained local JSON capture file, **not** raw origin response bytes. The JSON files preserve the tool-rendered text as material page captures. The manifest includes the tool's exact failed-fetch text and a TLS-verified local request failure. No login, forms, CAPTCHA, off-origin redirect, proxy, or TLS bypass was used.

## Method and sources reviewed

1. Reopened the official IGOD category and reproduced the current returned count (18); captured the direct labels and exact linked destinations.
2. Attempted each of the 17 IGOD-linked destinations once with the fetch tool. Five destination home pages returned content; twelve attempts returned tool errors. No identical request was retried. The unlinked Veterinary Council entry was not guessed or searched via an alternate URL.
3. For accessible sites, inspected only a shallow homepage/notice path:
   - ADDA homepage and its linked 2025 Junior Assistant Planner walk-in notice page.
   - IPGME&R homepage and its first-party `/notice_tender` page.
   - M. R. Bangur Hospital homepage and first-party `/notice.php` route.
   - NKDA homepage, first returned chunk only.
   - Purba Medinipur District Police homepage, first returned chunk only.
4. Compared identities against `public/data/jobs/authorities.json` (268 rows at the exact task base), accepted J-SOURCE-001 (53 rows) and accepted J-SOURCE-002 (21 rows plus its `SENIOR_REVIEW.md` adjudication). Older registers were used for overlap comparison only; neither was edited or re-audited.
5. Recruitment role is separate from exam-conducting responsibility. Only first-party evidence supports a role code; inaccessible or limited paths remain unverified.

Official first-party URLs reviewed:
- https://igod.gov.in/sg/WB/E051/organizations
- https://addaonline.in/
- https://addaonline.in/memo-no-addadgpestt1102199302025495-dated-13-04-2025/
- https://www.ipgmer.gov.in/ (fetch tool returned `https://ipgmer.gov.in/`; redirect chain not exposed)
- https://ipgmer.gov.in/notice_tender
- https://www.mrbangurhospital.org/
- https://www.mrbangurhospital.org/notice.php
- https://www.nkdamar.org/ (fetch tool returned `https://nkdamar.org/`; redirect chain not exposed)
- https://www.purbamedinipurpolice.gov.in/

The remaining linked destination URLs and per-URL retrieval errors are itemized in the CSV and manifest.

## Identity comparison results

### 268-row corpus

| Match type | Rows | Notes |
|---|---:|---|
| EXACT | 4 | ADDA (`asansol-durgapur-development-authority`; exact core name after removing IGOD's appended `, West Bengal` jurisdiction suffix; no host assignment); KMDA (`kmda-wb-gov-in`, exact name/linked host); Kolkata Police (`kolkatapolice-gov-in`, exact name/linked host); West Bengal Police (`wbpolice-gov-in`, exact name/linked host). |
| POSSIBLE | 1 | NKDA may correspond to `newtown-kolkata-development-authority`; “New Town” vs “Newtown” differs, and the corpus record has no host. No exact alias is asserted. |
| NO_MATCH | 13 | No exact name, explicit alias, or evidenced host match was established for the remaining rows. This is a bounded corpus comparison, not a claim those bodies do not exist. |

Police rows were not merged with district or municipal identities based on shared place names: Bankura, Jalpaiguri, Murshidabad, Purba Medinipur and Purulia police entries remain distinct from their district records; Bidhannagar City Police remains distinct from Bidhannagar Municipal Corporation; Kolkata Traffic Police was not merged with Kolkata Police. The Service Record Monitoring System may be a system rather than an authority; its owner/identity is unresolved. No canonical slug, host, source family, reader profile or alias was assigned.

### Accepted source batches

Exact normalized-name and exact listed-host overlap checks found **0 / 53** J-SOURCE-001 rows and **0 / 21** J-SOURCE-002 rows. This is an overlap-only comparison against the accepted bounded batches; it does not imply either accepted batch is a complete universe. J-SOURCE-002's senior WBIDC/WBIIDC distinction was preserved; neither entity was conflated with these E051 rows.

## Role and evidence totals

| Measure | Rows |
|---|---:|
| `DIRECT_RECRUITMENT` | 1 — ADDA's 2025 contractual Junior Assistant Planner walk-in notice; `PUBLISHES_RECRUITMENT_NOTICE` is a supported secondary role noted in the CSV. |
| `PUBLISHES_RECRUITMENT_NOTICE` | 3 — IPGME&R, M. R. Bangur Hospital, Purba Medinipur District Police |
| `NO_EVIDENCE_IN_REVIEWED_PATHS` | 1 — NKDA homepage chunk only |
| `ROLE_UNVERIFIED` | 13 |
| `CONDUCTS_COMPETITIVE_EXAM` | 0 established |
| `APPLICATION_HOST_ONLY` | 0 established |

| Evidence status | Rows |
|---|---:|
| `VERIFIED` | 3 — IPGME&R, M. R. Bangur Hospital, Purba Medinipur District Police |
| `PARTIALLY_VERIFIED` | 2 — ADDA (source-integrity concern), NKDA (limited chunk and possible corpus spelling match) |
| `UNVERIFIED` | 13 |
| `BLOCKED`, `CONTRADICTED`, `NOT_APPLICABLE` | 0 |

ADDA's first-party 2025 contractual Junior Assistant Planner walk-in notice supports `DIRECT_RECRUITMENT`; the fact that ADDA publishes the notice is a supported secondary role. The notice was dated 13 April 2025 and scheduled a 30 April 2025 interview, so it is not a currently open vacancy. The other three supported role findings are limited to `PUBLISHES_RECRUITMENT_NOTICE`; they do not prove a currently open vacancy. M. R. Bangur's cited notices were historical. Purba Medinipur's linked documents use an off-origin DigitalOcean object-storage host and were not opened. IPGME&R's route contains applications, advertisements and results; no exam-conducting role was inferred. Supporting excerpts are retained in the capture files.

## Retrieval failures and unresolved issues

- The 12 linked destination attempts that did not return content: 9 tool results were exactly `Failed to fetch page (HTTP 500)`; 3 were exactly `Failed to fetch page`. The affected rows remain `ROLE_UNVERIFIED` and are not negative recruitment findings. These are fetch-tool outcomes; they do not prove the sites themselves returned those HTTP errors.
- The local IGOD raw-HTML request failed TLS certificate verification in the local Python trust store. Normal certificate checking remained enabled; no bypass or retry was made. The tool-rendered IGOD content is retained instead.
- Veterinary Council has no IGOD-linked destination; its official URL and role remain unresolved.
- ADDA's retrieved page contains substantial unrelated spam-like external links and text. This is a source-integrity concern. No unrelated link was followed; its historical recruitment entry is therefore only partially verified.
- NKDA and IPGME&R fetch results show a different `www` form than the IGOD link, but the tool does not expose HTTP redirect chains or headers. Only original and returned URLs are recorded; no redirect sequence is invented.
- The task's required capture time cannot be independently recovered from the fetch tool. The governing system date is 2026-11-24, but the sandbox clock returned 2026-11-26 during the session. Dates in this evidence use the governing system date; time-of-day is explicitly null in the manifest. This mismatch is disclosed for senior review and is not silently normalized.
- No PDFs were opened or OCRed. No alternate domain was guessed for an inaccessible site. No route was classified from a snippet, name, or place alone.

## Validation and review boundary

The offline validator checks the exact schema/order, 18 RFC 4180 rows, row widths, duplicate rows, enum values, direct result count, manifest coverage, capture paths, and SHA-256 values. Its exact command and full output are recorded in the dated junior session report.

No application code, canonical data, shared contract, database, migration, reader/parser, deployment configuration, or project-control centre was changed. No application tests are required or claimed. The branch is submitted for senior review only; senior acceptance remains pending.

## Senior review checklist

- [ ] Confirm live E051 denominator and 18 direct cards against retained tool-rendered capture.
- [ ] Independently verify the four match decisions and review the NKDA POSSIBLE case.
- [ ] Decide whether source-integrity concerns change the ADDA evidence status.
- [ ] Review ADDA's `DIRECT_RECRUITMENT` primary role / publication secondary note and the three `PUBLISHES_RECRUITMENT_NOTICE` rows.
- [ ] Review the 12 destination tool failures and one unlinked Veterinary Council row as unresolved (not negative).
- [ ] Review the date/time discrepancy and decide whether a refreshed capture is required.
- [ ] Re-run the CSV/manifest/hash validator and verify only allowlisted files changed.
- [ ] Record senior disposition separately; no acceptance is claimed here.


## Senior review disposition — 2026-11-26

**Status: ACCEPTED_WITH_QUALIFICATIONS.** PR #5 was merged at `56d85cd127a41dfea307d94be6c065db01cd7056`. The original CSV, capture manifest and junior report remain an immutable submission snapshot. Senior identity adjudication, independent structural/hash validation, additional first-party route findings and unresolved limitations are recorded in [`SENIOR_REVIEW.md`](SENIOR_REVIEW.md). This acceptance is limited to the 18 direct IGOD E051 entries and does not close B1 or M5.
