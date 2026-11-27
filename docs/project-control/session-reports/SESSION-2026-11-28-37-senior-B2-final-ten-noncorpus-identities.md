# Senior Session 37 — B2 completion of the 54-row non-corpus evidence review

- Date: 2026-11-28 (Asia/Kolkata)
- Role: Senior developer / evidence and control owner
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/m5-b2-identity-reconciliation-2026-11-27`
- Starting SHA: `6fea49b9b0960b30879c5f6b81f094431b7ae2cc`
- Existing PR: #10, open/draft/unmerged; base `jobs/m5-primary-recovery`
- Scope: B2 only. No B3, M6, junior agents, new branch or new PR.
- New evidence file: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION37.csv`

## 1. Context and baseline recovered

Re-read the master developer instructions, B2last remaining-work assessment, Session 36 report, current-state register, B2 work register, archive index, B2 evidence README, 54-row non-corpus crosswalk, independent 54-row audit, Sessions 31–36 identity addenda, Kalyani session-key mapping, residual uncertainty register and existing validation harness.

Session 36's cumulative count was 44/54 after mapping the Session 32 key `kalyani-university` to canonical key `university-of-kalyani`. This session takes up the ten canonical identities not covered by Sessions 31–36. Kalyani is not re-researched or double-counted.

## 2. Ten source-first identity and route adjudications

Added a 13-column, ten-row source-backed CSV. Every row is in the original 54-row population, has source URLs, a distinct identity/host/route disposition, lifecycle qualification, next action, confidence and `canonical_or_assignment_change=NONE`.

### Development Authorities

1. **Gazoldoba Development Authority** — UDMA directory confirms authority identity. MSCWB Advertisement 02/2026 lists a Computer Assistant post for a body spelled “Gazaldoba Development Authority”. UDMA spells it “Gazoldoba”. Recorded a source spelling variance; no canonical rename or alias promotion.
2. **Midnapore Kharagpur Development Authority** — UDMA directory and MSCWB Advertisement 17/2025 confirm authority and a specific shared recruitment route for multiple posts. The notice cites UDMA approval and MKDA Executive Officer/ADM correspondence.
3. **Mohabani Development Authority** — UDMA directory confirms identity; MSCWB Advertisement 02/2026 lists it for Computer Assistant. A 2022 Government of West Bengal Irrigation Department letter independently records an Assistant Engineer post under Mohabani via MSCWB Advertisement 03/2021. Explicitly did not conflate this with Mukutmanipur/MDA.
4. **Mukutmanipur Development Authority** — UDMA directory and MSCWB Advertisement 02/2026 confirm authority and specific shared recruitment route. Candidate `mdaofficial.in` now returns a domain-expired/renewal page; it is not accepted as a current official host.
5. **Newtown Kolkata Development Authority** — UDMA directory, NKDA first-party site and Advertisement 09/2025 from MSCWB confirm identity and both direct contractual advertisement and shared competitive recruitment lanes. Tender/manpower-procurement notices remain separate from employee recruitment.
6. **Patharchapuri Development Authority** — UDMA directory, Birbhum District official notices and MSCWB Advertisements 10/2025 and 02/2026 confirm authority and specific recruitment routes. The 18-Nov-2026 district notice is a quotation/tender notice, not a job notice.
7. **Siliguri Jalpaiguri Development Authority** — first-party SJDA site identifies statutory authority and Key Officials; its OurNews archive exposes a 12-Feb-2026 contractual engagement notice for retired Government Engineers. Homepage returned HTTP 500 in this review; indexed first-party subpages were available.
8. **Tarapith Rampurhat Development Authority** — first-party TRDA site identifies the statutory authority and publishes a Notice archive. Its 27-Aug-2025 Group-D notice had a 10-Sep-2025 hard-copy deadline; MSCWB Advertisement 02/2026 separately lists TRDA for Computer Assistant.
9. **Tarkeshwar Development Authority** — UDMA directory confirms “Tarkeshwar”; MSCWB Advertisement 02/2026 lists “Tarakeswar”. Recorded the source spelling variance and withheld alias/canonical rename pending UDMA/authority confirmation.

### University

10. **Sadhu Ramchand Murmu University of Jhargram** — first-party `srcmujhargram.ac.in` identifies the university and its Manpower category lists a 13-Jun-2026 walk-in interview notice. Employment lane distinguished from admission/exam notices.

## 3. Official source set reviewed

All checks dated 28-Nov-2026.

- UDMA Development Authority directory: https://udma.wb.gov.in/Main/development_authorites
- UDMA eAnumati authority/contact directory: https://wbuddevauth.wb.gov.in/PublicPage/eAnumati_Helpdesk.aspx
- MSCWB Advertisement 02/2026 (13 Development Authorities): https://mscwbonline.applythrunet.co.in/ApplicationDoc/02of2026.pdf
- MSCWB Advertisement 17/2025 (MKDA): https://mscwbonline.applythrunet.co.in/ApplicationDoc/17of2025.pdf
- MSCWB Advertisement 09/2025 (NKDA): https://mscwbonline.applythrunet.co.in/ApplicationDoc/09of2025.pdf
- MSCWB Advertisement 10/2025 (PDA): https://mscwbonline.applythrunet.co.in/ApplicationDoc/10of2025.pdf
- Government of West Bengal Irrigation Department letter, 03-Mar-2022, Mohabani/MSCWB Advertisement 03/2021: https://wbiwd.gov.in/uploads/order/ord_1646649123.pdf
- NKDA first-party site and advertisement archive: https://nkdamar.org/ ; https://nkdamar.org/memorandum/advertisement
- Birbhum District PDA notice: https://birbhum.gov.in/notice/executive-officer-patharchapuri-development-authority-4/
- SRMUJ first-party site and manpower archive: https://www.srcmujhargram.ac.in/ ; https://www.srcmujhargram.ac.in/category/manpower/
- SRMUJ 2026 employment notice: https://www.srcmujhargram.ac.in/wp-content/uploads/2026/01/Notification-regarding-Walk-in-Interview-for-various-posts-in-SRMUJ.pdf
- SJDA first-party site, officials and news archive: https://sjda.org/ ; https://sjda.org/KeyOfficial ; https://sjda.org/OurNews/0/20
- TRDA first-party site, notice archive and Group-D notice: https://wbtrda.org/ ; https://wbtrda.org/notice ; https://wbtrda.org/uploads/DOC-20250827-WA0146.pdf
- Mukutmanipur candidate domain recheck: https://www.mdaofficial.in/mda-projects/

## 4. Counting and adjudication rules

- Sessions 31–34 contain 32 raw review keys.
- Session 35 key map resolves the one Kalyani historical key to its canonical key; it is one identity.
- Session 35: six new canonical identities.
- Session 36: six new canonical identities.
- Session 37: ten new canonical identities.
- Expected cumulative reviewed population after Session 37: **54/54 unique canonical identities in the non-corpus 54-row population**.
- Expected remaining in that population: **0/54 not yet evidence-reviewed**.
- This does **not** mean all 54 have a verified standalone host or a current recruitment feed. Several are correctly qualified as UDMA-directory identity plus specific shared MSCWB route, no individual host, expired candidate host, or source-spelling conflict.
- This does **not** mean all 268 canonical authorities have been independently adjudicated.
- No canonical/assignment change is proposed or applied. No historical row is overwritten.

## 5. Validation plan and limits

The existing `scripts/b2_session31_validate.py` checks the old 44/10 total. It must be extended to include Session 37 and require the exact 54/54 set before the existing GitHub Actions workflow is treated as a valid run for this candidate.

Run the CSV integrity validator, final integrity validator, 215-test M5 offline suite, route-capture integrity, four WordPress profile checks, family addendum checks, project-control checks and Sessions 31–37 continuity on the exact candidate SHA.

No PASS is claimed until GitHub Actions reports the exact candidate SHA as successful. The previous Session 35 215-test PASS remains historical evidence only.

## 6. Open B2 blockers deliberately retained

- Original 13 family + 2 listing historical row-level dispute IDs, definitions, old/new values and source pointers remain unrecovered; R-001/R-002 BLOCKED. Session 37 does not replace them.
- R-003 remains OPEN / NOT ADJUDICATED.
- The 19 parser-family differences and 44 route differences remain separate populations; this identity batch does not close them.
- Hostless 50, source-URL-less 42, 24 alias groups, seven public-label differences, 186 primary and 44 secondary unmatched B1 observations, five multi-match candidates and high-severity conflict decisions remain separate, overlapping control populations.
- GBDA domain/content-integrity conflict remains blocked pending authority confirmation.
- MAKAUT/Murshidabad canonical/assignment correction remains owner-approval gated.
- WBMSC acronym collision remains distinct and non-merge.
- High Court pagination, WBPHIDCL lifecycle, reader-family/pagination, route archive completeness and the 19 robots-skipped route alternatives remain open.

## 7. Scope and safety

No canonical data, P4 assignments, host/source URLs, public labels, reader/parser, application, database/schema, security, DNS, Cloudflare, deployment or production changes. No juniors. No new branch or PR. B3 remains NOT READY / NOT STARTED; M6 remains CLOSED.

## 8. Ending checkpoint

- Validation candidate SHA: `5afbbcbd80dfe70b3d6ad3097829154e11db06e6`.
- Validation workflow commit: `0046e6cc0a950c58d13a2456ed5ee93fc7c6f0ee`.
- Ending branch HEAD verified: `0046e6cc0a950c58d13a2456ed5ee93fc7c6f0ee`.
- Existing PR #10 remains open/draft/unmerged; no merge or production deployment.

## 9. Next action

After the Session 37 CSV is committed, extend the deterministic identity validator, run the exact-SHA GitHub Actions checks and independently inspect the receipt. Then continue with historical 13+2 recovery and family/route adjudication; do not represent the 54/54 non-corpus evidence-review count as B2 acceptance.
