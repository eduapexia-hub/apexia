# B2 adjudication decision — Conflict 001: MAKAUT / Murshidabad University / host and recruitment route

**Decision date:** 27 November 2026 (Asia/Kolkata)  
**Decision owner:** Senior project controller (evidence adjudication)  
**Scope:** identity and host attribution; route observation; proposed reversible canonical correction  
**Status:** **HIGH-CONFIDENCE EVIDENCE ADJUDICATION — CANONICAL/ASSIGNMENT CHANGE NOT APPLIED**

## Question

Does the current M5 assignment `M5-FA-023`, which associates `msduniv.ac.in` with a MAKAUT-labelled identity, correctly identify the host organisation and recruitment route?

## Evidence reviewed

### Murshidabad University / msduniv.ac.in

- The university's official revised UG admissions notice (04 September 2024) identifies **Murshidabad University**, lists its Berhampore address and publishes `www.msduniv.ac.in` as its website: [official PDF](https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf).
- The university's examination regulations (27 June 2024) identify **Murshidabad University** and list the same website and registrar email: [official PDF](https://msduniv.ac.in/Pdf/Regulations/MU%20Exam%20Regulations_2024.pdf).
- The current official General Notice index is [General-notice.aspx](https://msduniv.ac.in/General-notice.aspx). Search-visible entries include dated recruitment notices and walk-in interviews, including Guest Teacher engagement (19 November 2026), Research Associate (24 August 2026), and contractual Finance/Development Officer notices. The route is directly relevant to recruitment notices.
- The current official host uses the expanded identity **Murshidabad Maharaja Krishnanath University, Berhampore** on recruitment-related notices. This is a name variant of the same institution, not evidence for MAKAUT.

### MAKAUT / makautwb.ac.in

- The first-party site [makautwb.ac.in](https://makautwb.ac.in/) identifies **Maulana Abul Kalam Azad University of Technology, West Bengal (formerly West Bengal University of Technology)**.
- Its first-party [Career at MAKAUT page](https://makautwb.ac.in/page.php?id=211) lists recruitment/vacancy notices. The page currently exposes a Training Placement Officer recruitment notice dated 20 November 2026 with a 4 December 2026 deadline, and other vacancy notices.
- The first-party site and recruitment page establish `makautwb.ac.in` as the MAKAUT site; this is distinct from `msduniv.ac.in`.

## Adjudication

<text color="success" weight="medium">Identity finding: HIGH CONFIDENCE.</text>

1. **`msduniv.ac.in` → Murshidabad University / Murshidabad Maharaja Krishnanath University.** It is not MAKAUT.
2. **MAKAUT → `makautwb.ac.in`.** The official university site is not `msduniv.ac.in`.
3. **`M5-FA-023` recruitment route:** the reconstructed P4 assignment currently points to `https://msduniv.ac.in/Results-notice.aspx`. The route name/content class is results notices, not the recruitment index. The evidence-backed recruitment route candidate is `https://msduniv.ac.in/General-notice.aspx`, which contains recruitment-related notices. The reader family `custom-asp-jsp` is a technical observation and should not be conflated with the organisation identity or recruitment role.
4. The 268-row current catalogue has three relevant separate records: `makaut`, `murshidabad-university`, and host-derived `msduniv-ac-in` (currently MAKAUT-labelled). The third row is an identity collision/duplicate candidate, not a separate MAKAUT website.

## Recommended reversible canonical action (not executed)

- Retain the existing `murshidabad-university` identity and assign `msduniv.ac.in` as its official host/source URL; use `General-notice.aspx` as the recruitment route candidate.
- Treat `msduniv-ac-in` as a technical/legacy slug for the Murshidabad University host, then merge its host/route evidence into the canonical `murshidabad-university` row. Preserve the old slug as an alias or redirect key if application links may already reference it; do not delete the history.
- Retain `makaut` as a separate university identity and add the official MAKAUT host/source `makautwb.ac.in` (recruitment route candidate `page.php?id=211`).
- Update the `M5-FA-023` authority mapping to Murshidabad University only after the canonical identity change is reviewed and the reader's route evidence is rechecked.
- Keep `Results-notice.aspx` as historical P4 evidence; do not overwrite it.

## Reversal path

Before implementation, snapshot the exact current authority rows, assignment row and alias map. If later first-party evidence or a legal/official domain migration contradicts this adjudication, restore the three current identities/host associations from that snapshot, remove the newly assigned alias/source route, and reopen this conflict with the newer evidence. No source observation or original P4 record is deleted.

## Non-changes

This adjudication changes the evidence decision only. It does **not** edit `public/data/jobs/authorities.json`, `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`, source-family labels, reader code, application, DB, migration or deployment. The identity decision can be used in the B2 final recommendation; the actual canonical correction remains gated until the row-level B2 package and its independent integrity review are complete.
