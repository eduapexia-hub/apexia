# Custom-host capture audit — run 45570508473

- Branch: `jobs/m5-primary-recovery`
- Reviewed HEAD: `01cd17cf4a91f04ead6ce0c446655b152eacf0b3`
- Capture date: 2026-11-25 UTC
- Scope: the three outstanding captures M5-FA-033, M5-FA-034 and M5-FA-051. WBCSC M5-FA-038 remains separately gated as PARTIAL.

## Results

| Assignment | Captured evidence | Assessment | Reader / publication state |
|---|---|---|---|
| M5-FA-033 — SHG/WBSCL | robots HTTP 200; recruitment route HTTP 200; route SHA-256 `fdea8e6c0b387f9052227fa1695ce40552d9223297b4b0364109c938eac3e1f5` | Structured “Employment Notice” HTML table with 14 rows. Publications run from 2015-07-14 to 2020-02-26; latest closing date is 2020-03-24. The rows include applications, walk-in interviews, eligible-candidate lists and selected-candidate lists. No page-navigation control was observed. The page footer says it was last updated 2026-08-29, but the actual employment rows remain historical. | **Historical recruitment archive only as captured.** No current vacancy cards and no reader profile. Do not publish these rows as current vacancies. |
| M5-FA-034 — Siliguri Municipal Corporation | robots request HTTP 301; redirect target `https://www.siligurismc.in/robots.txt`; cross-origin redirect blocked | Recruitment route was skipped under robots policy. The www host was not fetched and is not confirmed as the canonical host. | **Blocked / not assessed.** No reader profile. Do not follow the redirect or change the host mapping without authoritative confirmation. |
| M5-FA-051 — WBMSC | robots request timed out (`URLError`); no response body | Recruitment route was skipped under fail-closed policy. This is a transient retrieval failure, not proof that the host has no listing. | **Blocked / not assessed.** No reader profile. Any retry must be a separate capture run. |

## SHG/WBSCL details

The captured table columns are serial, employment number, publishing date, closing date, subject and download. The visible download controls point to same-origin `/home/download/` URLs; none was fetched in this audit. The page also contains a POST search form with a CSRF token; it was not submitted. The robots file names Googlebot and MSNbot and includes `/assets/` disallow rules plus a `Crawl-Delay: 20` line. The manifest records `robots_crawl_delay_seconds: null` for the Apexia capture user-agent; this observation is preserved without assuming that the line applies to Apexia.

## Controls and scope

- The four-host workflow made six requests total; only the SHG/WBSCL listing route returned a reviewable page among these three assignments.
- No form was submitted, no attachment was downloaded, no off-origin redirect was followed, and no retry was made.
- No new parser, fixture, source profile, Stage 1 card or database change was made.
- The P4 family labels remain reconstructed. CF-M5-07 remains open.
- WBCSC M5-FA-038 remains PARTIAL: 15 first-page records parsed, DataPager pages 2–4 advertised, pagination incomplete and zero Stage 1 cards.

**Audit conclusion:** three outcomes reviewed; zero new verified readers; zero new Stage 1 cards. The assignment overlay does not yet have a precise historical-recruitment-archive state, so the reconstructed assignment CSV is intentionally not rewritten in this audit. The evidence dispositions are recorded in `M5_CUSTOM_HOST_DISPOSITIONS.json`.
