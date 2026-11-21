# M3 Source Log — official sources tried (2026-11-19)

Rule: only official government or commission sources. Third-party sites were searched for orientation only and are NOT used as evidence.

| Host | Result | Used for |
|---|---|---|
| psc.wb.gov.in (WBPSC) | fetch tool OK; direct curl timed out | Advt 13/2024 (Misc Services) + age notice; Indicative 9/2025 (Audit & Accounts) and 02/2025 (Judicial) — no criteria |
| mscwb.org (MSCWB) | fetch tool OK | Listing only; no exam in gap set has a detailed advert read yet |
| westbengalssc.com (WBSSC) | fetch tool OK; curl OK | Recruitment Rules 2025 (Gazette 29 May 2025) |
| wbcsc.org.in (WBCSC) | curl OK; fetch tool OK | SET 27th advertisement (01.08.2025) |
| wbsedcl.in | fetch tool OK | Home page only; no eligibility |
| wbbeprimary.org | curl OK | Notice archive only; no TET 2026 criteria found |
| prb.wb.gov.in (PRB) | HTTP 500 (fetch), curl timeout | Not used |
| wbpolice.gov.in | HTTP 500 / curl timeout | Not used |
| calcuttahighcourt.gov.in | HTTP 500 / curl timeout | Not used |
| wbpsc.gov.in | fetch error / curl timeout | Not used |
| wbbpe.wb.gov.in | curl timeout | Not used |

Blocked official hosts (PRB, Police, High Court, WBPSC legacy, WBBPE) must be retried. These are the sources for the jail-warder, excise-constable, fire-operator, HC group D, HC clerical, HC LDC and HC stenographer exams.

Third-party pages seen in search (not evidence): rrbapply.in, news18.com, dajobb.com, e-apply.in, toppersexam.com, sarkari-info.com, byjusexamprep.com, eduetc.com, scribd.com. They conflict with each other (for example Forest Service 2018 vs 2024; Jail Warder age 18–27 vs 18–27 with different dates). Not used.

## Session addendum (2026-11-19, step 2 build)
- prb.wb.gov.in uploads (176493813372337.pdf): HTTP 500 again on retry. Not a source. Recorded as NOT ACCESSIBLE.
- notices/SHA256SUMS.txt re-verified with `sha256sum -c`: set-27-advt-2025.pdf OK, wbssc-rules-2025-appointment.pdf OK.
- SET mapped to exams.json slug `set` (rule record in rules.json; criteria: Master's 55%/50%; no age limit).
