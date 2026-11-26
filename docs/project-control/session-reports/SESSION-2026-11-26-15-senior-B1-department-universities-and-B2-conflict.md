# Senior Session 15 — B1 Departmental Universities and B2 Identity Conflict

**Date:** 2026-11-26 (Asia/Kolkata)  
**Role:** Senior Project Controller / direct execution owner for M5 B0–B8  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `jobs/m5-primary-recovery`  
**Starting verified HEAD:** `80f72b1696f0e15dc5be214ce3255e75bb8814e5`  
**Latest branch ref before this report was created:** `27955baee5eea96655054acc7e591390d01b762e`

## 1. Owner direction

Continue M5 under senior ownership, use short sprints, do not issue further junior assignments/rework, and maintain project-control/session reports. This session advanced B1 and recorded a high-priority B2 identity conflict. No canonical data changed.

## 2. WBSCHE departmental-purview population

WBSCHE's official universities directory lists six universities under the Department's purview, separate from 31 State Universities, 11 Private Universities and one Deemed-to-be University:
- Bidhan Chandra Krishi Viswavidyalaya (BCKV);
- West Bengal University of Animal and Fishery Sciences (WBUAFS);
- West Bengal National University of Juridical Sciences (WBNUJS);
- Uttar Banga Krishi Viswavidyalaya (UBKV);
- West Bengal University of Health Sciences (WBUHS);
- Aliah University.

A name/slug search of the current 268-row `public/data/jobs/authorities.json` found no corresponding record for any of these six. They are a distinct missing candidate population; they were not added to the canonical dataset.

## 3. First-party source/recruitment findings

- **BCKV:** official-domain Recruitment index `https://www.bckv.edu.in/index.php/en/notice-board-en/recruitment`; indexed 2026 posts include PRADAN recruitment process, Technology Agent, Security Officer, Associate Dean and Field/Lab Assistant. Direct open returned 403; partial first-party evidence.
- **WBUAFS:** `https://wbuafscl.ac.in/category/employment/` and `https://wbuafs.ac.in/`. The first-party Employment route lists 2026 JRF/Project Associate and Field Worker notices; an AMUL Trainee Veterinary Officer notice is a third-party employer item. The current `.ac.in` site includes a 16.09.2026 cancellation notice for various KVK recruitment notifications. Do not surface cancelled posts as active. Domain adjudication between `.cl.ac.in` and `.ac.in` remains open.
- **WBNUJS:** official Careers/Internships index `https://www.nujs.edu/home/careers/` lists programme manager, contractual stenographer/assistant manager, chair professor, research assistant and faculty/research roles. Direct open timed out; partial indexed evidence.
- **UBKV:** first-party Recruitment page `https://www.ubkv.ac.in/recruitment/` directly opened and lists 2026 Young Professional I/II, Project Fellow, Project Assistant, Research Scholar, JRF and guest lecturer notices, plus older Junior Clerk written-test notices.
- **WBUHS:** WBSCHE's `.org` domain is under construction; current operational site `https://wbuhs.ac.in/` has first-party notices and 2026 recruitment/selection items for Principal/Vice-Principal, contractual teaching faculty and related posts. Official PDFs identify `www.wbuhs.ac.in`.
- **Aliah University:** first-party Recruitment page `https://aliah.ac.in/recruitment-new` directly opened and lists 2026 Visiting Faculty, Project Associate-I, temporary Clinical Tutor and Legal Retainer notices.

These are employer/recruitment routes; they do not establish that these universities conduct competitive examinations. The AMUL notice on WBUAFS's page is not direct university employment.

## 4. High-priority B2 identity/host conflict

The current 268-row authority JSON contains:
- `makaut` — MAKAUT, state university, no host/source URL;
- `murshidabad-university` — Murshidabad University, state university, no host/source URL;
- `msduniv-ac-in` — labelled “Maulana Abul Kalam Azad University of Technology (formerly WBUT)”, with host/source `msduniv.ac.in`.

The P4-derived assignment `M5-FA-023` points to `msduniv.ac.in/Results-notice.aspx` and is labelled MAKAUT, family `custom-asp-jsp`, status `RECONSTRUCTED_PROFILE_OPEN`.

First-party evidence:
- WBSCHE lists MAKAUT at `makautwb.ac.in` and Murshidabad University separately at `murshidabaduniversity.ac.in`.
- MAKAUT's first-party site `https://www.makautwb.ac.in/` identifies MAKAUT and publishes recruitment notices, including a Training Placement Officer notice with a listed last date of 04.12.2026.
- An official PDF hosted on `msduniv.ac.in`, dated 04.09.2024, identifies Murshidabad University, gives its Berhampore address and names `www.msduniv.ac.in` as its website: `https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf`.

**Senior assessment:** HIGH-CONFIDENCE IDENTITY/HOST MISMATCH CANDIDATE. `msduniv.ac.in` is evidenced as Murshidabad University, not MAKAUT. The 268-row corpus has separate MAKAUT and Murshidabad rows without hosts/URLs, plus a third MAKAUT-labelled `msduniv-ac-in` row. This may misattribute Murshidabad notices to MAKAUT and hide MAKAUT's actual source. The custom ASP.NET family may remain correct; the disputed dimension is authority identity/host mapping.

This also corrects an earlier B0 interpretation: the 62/268 slug matches are syntactic only, not verified real-world identity matches. The B0 recovery audit now has a post-audit correction. No authority or assignment data was edited.

Dedicated conflict record: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`.

## 5. Repository changes

Created:
- `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md`;
- `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`.

Updated:
- B0 recovery audit addendum clarifying that the 62 slug matches are not validated identities;
- `WORK_REGISTER.csv` B1/B2 rows;
- `BLOCKERS.md`;
- `DECISIONS.md` (D-PC-023);
- `EVIDENCE_INDEX.md`;
- `MASTER_ROADMAP.md`;
- `CURRENT_STATE.md`;
- `SESSION_LOG.md`;
- `ACCEPTANCE_GATES.md`;
- session archive index and project-control README.

All changes are evidence/documentation only. No canonical authority data, P4 assignment, source URL, host, alias, family, role, application code, reader/parser, database or migration changed. No application tests were run.

## 6. M5 status and next sprint

- B0: BLOCKED.
- B1: OPEN / IN PROGRESS; Batch 01 and Batch 02 discovery evidence recorded.
- B2: OPEN; high-priority M5-FA-023 identity conflict awaits row-level adjudication after B0 provenance.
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

**Next sprint:** continue B1 source-universe discovery across other statutory/departmental authorities. Keep the six departmental universities separate from the 31 State Universities and preserve the MAKAUT/Murshidabad issue for B2. No junior assignments or rework loops.
