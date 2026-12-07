# B2G-1 — Remaining post provenance and identity triage (2026-12-01)

**Internal corpus:** 321/348 posts traced; 27/348 internally untraced.  
**External-source ledger:** 21/27 source records — 12 exact VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY.  
**No external source record:** 6/27, all co-operative roles below.  
**Public data:** all 348 `posts.json.source_url` fields remain null. This ledger separates internal corpus trace, external source evidence, identity/scope review and canonical source_url.

## 1. Six posts with no external source record

| Post slug | Current raw designation | Triage | Required disposition |
|---|---|---|---|
| `assistant-manager-co-operative-co-operative` | Assistant Manager (Co-operative) | Exact official recruitment notice not recovered. WEBCSC is the supported statutory authority for applicable non-Group-D/reportable cooperative posts, but the exact post/society notice is not verified. A secondary mirror of WEBCSC Ad 03/2021 exists; not accepted as first-party evidence. | Obtain original WEBCSC notice and confirm society, post group and whether reportable under Rule 105. |
| `bank-assistant-co-operative` | Bank Assistant Co-operative | Same WEBCSC archive gap; exact first-party post notice not recovered. | Obtain original notice and verify exact title/society. |
| `clerk-co-operative-co-operative` | Clerk (Co-operative) | Same WEBCSC archive gap; may overlap with Bank Assistant/Junior Assistant/Clerk designations. | Do not merge without exact advertisement and employer. |
| `junior-assistant-co-operative-co-operative` | Junior Assistant (Co-operative) | Same WEBCSC archive gap; exact first-party notice not recovered. | Obtain original notice and verify society/grade. |
| `manager-co-operative-bank-co-operative` | Manager (Co-operative Bank) | Same WEBCSC archive gap; could be a distinct society-level managerial role. | Obtain original notice and verify whether WEBCSC or society-direct recruitment. |
| `officer-cadre-in-central-co-operative-banks-state-co-operative-bank` | Officer cadre in Central Co-operative Banks and State Co-operative Bank | Internal corpus match was alias-only; Rule 105 and the 2011 Rules provide authority context, not the exact advertisement. | Obtain exact WEBCSC/Bank notice; determine the covered bank and group. |

## 2. Eight source-backed rows requiring identity/scope review

These rows have official source records in `B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`, but are not exact canonical post matches yet.

| Post slug | Why review is required |
|---|---|
| `west-bengal-audit-service-officer` | Official PSC ad confirms West Bengal Audit and Accounts Service; current “Audit Service Officer” label needs normalization to exact service/post title. |
| `west-bengal-civil-service-executive-group-a` | Official WBCS source confirms the Group A service family; alias identity and canonical deduplication remain. |
| `wbcs-executive-various-group-a-posts` | Generic WBCS Executive Group A alias overlaps the preceding WBCS service row; deduplicate or preserve as a non-post grouping. |
| `west-bengal-legal-service-officer` | Official PSC result confirms West Bengal Legal Service; normalize the current “Officer” label to the exact official service/post name. |
| `assistant-teacher-for-secondary-ix-x-and-higher-secondary-xi-xii` | Official WBSSC source confirms IX-X and XI-XII streams separately; current row is a combined umbrella alias and should be split or deduplicated against level-specific rows. |
| `clerk-lower-division-clerk` | Official PSC Clerkship 2023 ad confirms LDA/LDC; current row overlaps existing `lower-division-clerk-ldc` and needs canonical alias/deduplication. |
| `special-education-teacher-school` | Original WBSSC Memo 1702/7002/CSSC/ESTT/2025 dated 09-09-2025 identifies Special Education Teacher for Upper Primary, Secondary and Higher Secondary (Classes V-X or V-XII); WBBPE separately lists direct recruitment of Special Education Teachers in Primary Schools under its 2025 rules. Current generic row conflates recruiting body/level scope. |
| `sub-divisional-officer-various` | WBCS source confirms the Executive service family, but SDO appears to be a posting/assignment rather than a distinct direct-entry post; model as assignment or provide a separate recruitment source. |

## 3. One candidate-only source

- `machine-learning-engineer`: secondary discovery sources report a WBPDCL **Senior Machine Learning Engineer** walk-in on 12-03-2026 and point to the official WBPDCL careers page. The official page/notice could not be retrieved. The current row omits “Senior” and the employer. Status remains CANDIDATE_ONLY; obtain the original WBPDCL notice before matching or updating.

## Statutory scope addendum — co-operative posts (Session 85)

The six generic co-operative post rows remain UNTRACED and all have `source_url: null`. Five currently have `group_code: "C"`; the officer-cadre row has no group code. None of these classifications is first-party verified.

The official WBCS Act/Rules establish both a general Commission-selection regime and a critical CCE qualification:
- Section 94(5) covers non-Group-D/non-promotion posts in Fifth Schedule societies.
- Chapter XIIIA Section 134A has overriding effect. Section 134B(1)(a) includes WB State Co-operative Bank, District Central Co-operative Banks, Primary Agricultural Credit Co-operative Societies, WB State ARD Bank and Primary Co-operative ARD Banks as CCEs.
- The 09-07-2026 Calcutta High Court decision *Sk. Rajibul Islam & Ors. v. State of West Bengal & Others* (WPA 2023/2026; 2026:CHC-AS:1004) holds, for the respondent CCE, that Chapter XIIIA overrides Section 94 and recruitment is not governed by Section 94/2011 Rules. Verify each employer before applying the decision.
- Rules 104A/105/106 and the Appendix distinguish direct recruitment, Commission-reportable vacancies and Group A/B/C/D categories.

Official sources: WBCS Act https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Act%202006.pdf ; WBCS Rules https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf ; judgment https://indiankanoon.org/doc/123413187/.

**Disposition:** the officer-cadre row naming Central Co-operative Banks and the State Co-operative Bank must not automatically be assigned to WEBCSC; those named bank types appear in the CCE definition. The other five rows have no employer identity. Do not infer group_code C from the title. The composite `coop-bank` exam's current MSCWB edge remains unsupported, but neither global deletion nor global WEBCSC substitution is approved until employer/cycle scope is known. No canonical changes.
 
## 4. Evidence boundary

- WEBCSC: the official Co-operation Department Rules 2011 establish the Co-operative Service Commission's role and Rule 105 exceptions; a 2026 Calcutta High Court judgment clarifies Commission selection for covered posts other than Group D. These sources support the authority correction for `coop-bank`, but do not prove each of the six post titles above. See `B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md`.
- School teaching: official WBBPE/WBSSC sources support primary, secondary, higher-secondary and upper-primary roles. Combined and special-education records remain scope-review items.
- The external-source ledger contains 21 records (12 VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY).

## 5. Disposition

Only the six co-operative posts currently have no external source record. The eight review-required rows and one candidate-only row must not be promoted to exact verified post identities until their scope is resolved. The 321/348 internal trace classification remains unchanged. No post row was added, removed, merged or rewritten; no public `source_url` was populated.
