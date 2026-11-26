# Senior Session 14 — B1 WBSCHE State-University Source Discovery

**Date:** 2026-11-26 (Asia/Kolkata)  
**Role:** Senior Project Controller / direct execution owner for M5 B0–B8  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `jobs/m5-primary-recovery`  
**Starting verified HEAD:** `7fdcb7c9b130ac23b3b74ed4c1308f1f9f3b9a1e`  
**Latest branch ref before this report was created:** `5d2d679669c655000436b95116f48b34f9c409aa`

## 1. Owner direction

Continue M5 under senior ownership, use short sprints, issue no further junior assignments/rework, and keep project-control/session reports current. This session advanced B1 official-source discovery; it did not change canonical data.

## 2. Primary source

Reviewed WBSCHE's official university directory: https://wbsche.wb.gov.in/universities. It identifies WBSCHE as a statutory body under the Department of Higher Education, Government of West Bengal, and lists 31 State Universities, 11 Private Universities, one Deemed-to-be University and six universities under departmental purview.

## 3. Corpus comparison

The current `public/data/jobs/authorities.json` contains exactly 31 records with `category = state university`. Of these:
- 28 have `source_url = null`;
- three already have source URLs: Alipurduar University, Rabindra Bharati University and Rani Rashmoni Green University;
- all 31 retain `origin = named-no-URL` as historical origin provenance; this field is not a live missing-URL indicator and was not changed.

The WBSCHE directory lists a website for all 31 state universities. The full 31-row name/slug/URL cross-check is in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md`.

## 4. Recruitment-route evidence

Senior reviewed the following first-party pages or official-domain indexed pages:

- **Cooch Behar Panchanan Barma University:** https://www.cbpbu.ac.in/recruitment.php. The recruitment table includes 2026 project staff and JRF notices. This is a verified first-party recruitment publisher/employer route.
- **Hindi University:** https://www.hindiuniv.ac.in/category/recruitment/. The current .ac.in site lists 2026 Office Executive (contractual), Registrar/OSD Examinations and Finance Officer notices. The older WBSCHE-listed .org.in site cross-links to the .ac.in current site.
- **Rani Rashmoni Green University:** https://ranirashmonigreenuniversity.ac.in/. The homepage exposes Career and employment/re-employment notices. The WBSCHE-linked rrgu.org domain currently serves unrelated spam-like content; it is unsafe and must not be used.
- **Bankura University:** official-domain indexed recruitment archive lists 2026 special-lecturer walk-in notices; direct archive open returned cache miss. Partial route evidence.
- **Jadavpur University:** https://jadavpuruniversity.in/type-notifications/recruitment/ has a 2026 recruitment archive in search results, including Office Assistant, Registrar and Finance Officer notices. Direct route timed out; WBSCHE lists jaduniv.ac.in, and the domain relationship remains unresolved.
- **Darjeeling Hills University:** https://dhu.edu.in/notices/ contains 2026 Research Assistant/Intern, Visiting Lecturer and contractual Controller of Examinations notices. The Research Assistant/Intern application deadline was 21.11.2026; a selection interview is listed for 28.11.2026. WBSCHE lists dhuniv.in; the relationship between the two domains is unresolved.
- **Alipurduar University:** official homepage exposes Job Openings navigation, but the detailed route could not be fetched.
- **Dakshin Dinajpur University:** official homepage exposes Notices & Circulars → Recruitment; listing content not inspected.
- **Baba Saheb Ambedkar Education University:** homepage current notices reviewed; no recruitment route established in the reviewed content.
- **Harichand Guruchand University:** direct page returned 502.
- **Diamond Harbour Women's University:** direct page returned 403.

University employment, project posts, guest faculty, re-employment and contractual recruitment are not proof that the university conducts competitive examinations. No exam-conducting role was inferred.

## 5. Source-integrity and domain issues

1. **RRGU:** WBSCHE links to `rrgu.org`, which currently serves unrelated spam-like content. The existing `.ac.in` site identifies the university and publishes employment notices. Preserve the existing `.ac.in` candidate; do not navigate users to `.org`.
2. **Hindi University:** WBSCHE's `.org.in` domain is a legacy site that cross-links to the current `.ac.in` site. The current recruitment route is on `.ac.in`.
3. **Jadavpur University:** WBSCHE's `jaduniv.ac.in` link could not be opened; the current recruitment archive is on `jadavpuruniversity.in`. No redirect/cross-link was verified.
4. **Darjeeling Hills University:** WBSCHE's `dhuniv.in` link timed out; `dhu.edu.in` publishes current notices but no cross-link/redirect was established.

The central directory is a strong discovery source, but its linked hosts are not automatically safe or current. The RRGU result demonstrates why direct destination verification is mandatory.

## 6. Population boundaries

WBSCHE lists 11 Private Universities, one Deemed-to-be University and six universities under departmental purview separately from the 31 State Universities. The six under-department institutions are the next B1 batch:
- Bidhan Chandra Krishi Viswavidyalaya;
- West Bengal University of Animal and Fishery Sciences;
- West Bengal National University of Juridical Sciences;
- Uttar Banga Krishi Viswavidyalaya;
- West Bengal University of Health Sciences;
- Aliah University.

Do not silently add these six to the 31-state-university denominator. Private/deemed institutions remain separate populations unless a public-employer relevance is established.

## 7. Decision and changes

B1 Batch 01 is accepted as discovery evidence only. The 31 directory links, current source URL status, recruitment-route observations and domain risks are recorded in the batch report. No canonical `source_url`, host, alias, role, family or exam-conducting field changed. No application code, reader/parser, database or migration changed. No application tests were run.

Updated:
- `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md`;
- `docs/project-control/WORK_REGISTER.csv` (B1 remains IN_PROGRESS; owner set to Senior);
- `docs/project-control/BLOCKERS.md`;
- `docs/project-control/DECISIONS.md` (D-PC-022);
- `docs/project-control/EVIDENCE_INDEX.md`;
- `docs/project-control/CURRENT_STATE.md`;
- `docs/project-control/MASTER_ROADMAP.md`;
- `docs/project-control/SESSION_LOG.md`;
- `docs/project-control/ACCEPTANCE_GATES.md`;
- session archive index and project-control README.

## 8. M5 status and next sprint

- B0: BLOCKED.
- B1: OPEN / IN PROGRESS; Batch 01 complete as discovery evidence only.
- B2: OPEN; global 268/145/62 reconciliation remains blocked by B0.
- B3: OPEN.
- B4: PARTIAL.
- B5: OPEN.
- B6: PARTIAL.
- B7: OPEN.
- B8: BLOCKED.
- B9: OPEN and gated by B3–B8.
- B10: NOT_STARTED.
- B11: DEFERRED.

M5 remains NOT ACCEPTED. M6 remains CLOSED.

**Next sprint:** B1 Batch 02 — six universities under departmental purview. Reconcile their identities against the 268-row corpus and maintain a separate population. Then continue other official statutory/departmental source directories. No junior tasks or rework loops.
