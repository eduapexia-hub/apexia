# B2 Conflict 001 — MAKAUT vs Murshidabad University Host Identity

**Severity:** HIGH  
**Status:** OPEN — senior evidence supports a mismatch; no canonical adjudication/change made  
**Discovered:** 2026-11-26 (Asia/Kolkata)  
**Affected assignment:** `M5-FA-023`  
**Primary evidence report:** `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-02-DEPARTMENT-UNIVERSITIES.md`

## 1. Current canonical records

The current `public/data/jobs/authorities.json` contains three distinct rows:

| Slug | Name | Category | Host | Source URL |
|---|---|---|---|---|
| `makaut` | MAKAUT | state university | null | null |
| `murshidabad-university` | Murshidabad University | state university | null | null |
| `msduniv-ac-in` | Maulana Abul Kalam Azad University of Technology (formerly WBUT) | education | `msduniv.ac.in` | `https://msduniv.ac.in/` |

## 2. P4 assignment mapping

The current `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` contains:
- `assignment_id = M5-FA-023`;
- `authority_slug = msduniv-ac-in`;
- `authority_name = Maulana Abul Kalam Azad University of Technology (formerly WBUT)`;
- `host_normalized = msduniv.ac.in`;
- `p4_listing_url = https://msduniv.ac.in/Results-notice.aspx`;
- `family_p4 = custom-asp-jsp`;
- `decision_status = RECONSTRUCTED_PROFILE_OPEN`.

## 3. Official-source evidence

1. WBSCHE's State University directory lists MAKAUT at https://www.makautwb.ac.in/ and separately lists Murshidabad University at https://www.murshidabaduniversity.ac.in/.
2. MAKAUT's first-party site https://www.makautwb.ac.in/ identifies Maulana Abul Kalam Azad University of Technology, West Bengal (formerly West Bengal University of Technology) and publishes recruitment notices, including a Training Placement Officer notice with a listed last date of 04.12.2026.
3. An official PDF hosted on `msduniv.ac.in`, “Murshidabad University” revised notice dated 04.09.2024, identifies Murshidabad University, gives its Berhampore address and lists `www.msduniv.ac.in` as its website: https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf.
4. The current 268-row authority JSON has a separate `murshidabad-university` identity row with no host/source URL, and a separate `makaut` identity row with no host/source URL.

## 4. Senior assessment

**HIGH-CONFIDENCE IDENTITY/HOST MISMATCH CANDIDATE:** the host `msduniv.ac.in` is evidenced as Murshidabad University, not MAKAUT. The P4 assignment M5-FA-023 is therefore linked to an authority row whose name appears inconsistent with the first-party domain evidence. The actual MAKAUT site `makautwb.ac.in` is not populated in the current canonical MAKAUT row.

Potential impact:
- Murshidabad University notices may be attributed to MAKAUT;
- MAKAUT's own recruitment notices may be missed;
- the 62-row register's slug match to the 268-row corpus is not sufficient proof of entity identity.

The source-family observation (custom ASP.NET) may still be correct for `msduniv.ac.in`; the disputed dimension is the authority identity/host assignment. Do not conflate parser family with authority identity.

## 5. Required adjudication

B2 must:
1. Preserve the original P4 row and current canonical values as historical evidence.
2. Establish whether `msduniv.ac.in` and `murshidabaduniversity.ac.in` are aliases/old and current domains for Murshidabad University, or whether a more complex hosting relationship exists.
3. Confirm MAKAUT's primary recruitment/source URL from its first-party website.
4. Decide the correct mapping for M5-FA-023 with a dated evidence-backed decision and reversal path.
5. Keep the 268/145/62 populations separate until the complete crosswalk and all other conflicts are adjudicated.

**Prohibited now:** do not edit `authorities.json`, `M5_FAMILY_ASSIGNMENTS.csv`, source-family assignments, host profiles or application code. B0 remains BLOCKED; B2 remains OPEN.
