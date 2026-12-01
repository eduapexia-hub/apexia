# Session 130 — Senior B2G-1 WBMSC employer/cycle boundary audit

**Date:** 2026-12-01  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**Scope:** F07 authority relationship evidence refinement; WBMSC/municipal cycle boundaries.  
**Status:** Documentation-only; no canonical mutation; no runtime validation.

## Work completed

1. Rechecked the 59-edge F07 matrix and earlier Sessions 107, 109–112, 117–118 to avoid duplicating or overwriting their findings.
2. Inspected UDMA Order 127(Law), 03-03-2025. It confirms WBMSC's statutory remit and explicitly separates requisition routes for municipalities/Notified Area Authorities versus Municipal Corporations/Development Authorities.
3. Compared issuer-authored Ads 09/2025 (NKDA), 12/2025 (Changrabandha Development Authority), and 02/2026 (13 Development Authorities). These confirm the Commission/employer split and cycle-specific scope.
4. Recorded source-host qualifications: Ad 09/2025 copy is on a secondary mirror; Ads 12/2025 and 02/2026 copies are on ApplyThruNet. First-party mscwb.org hosting was not independently recovered in this pass.
5. Disambiguated the similarly named wbmsc.gov.in site: it identifies West Bengal Medical Services Corporation Ltd. (WBMSCL), not the West Bengal Municipal Service Commission. No alias inference made.
6. Added a Session 130 addendum to the F07 59-edge matrix and updated project-control records.

## Evidence artifact

docs/b2g/B2G-1_F07_WBMSC_EMPLOYER_CYCLE_BOUNDARY_SESSION130_2026-12-01.md

## Decisions / constraints

- WBMSC is the Commission-level recruiting/conducting body only for covered, notice-specific cycles.
- The named ULB/Development Authority is the employer/establishment.
- UDMA/DLB are administrative/requisition route actors, not default conductors.
- Application portals are not conductors.
- The statutory order says examinations are conducted “where necessary”; do not assume every WBMSC recruitment has the same written test or stages.
- No canonical edge or role was added, deleted, or changed. Exact role contract, cycle-specific canonical graph and owner-approved diff remain prerequisites.
- No tests, build, CI, or Termux validation were run. No production, Supabase, secrets, billing, or paid resources touched.

## Current gate

F07 remains HIGH / OPEN. F03 remains HIGH / OPEN. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 remains blocked. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.
