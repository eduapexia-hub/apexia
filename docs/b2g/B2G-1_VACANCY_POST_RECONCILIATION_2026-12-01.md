# B2G-1 — Vacancy/post source reconciliation (2026-12-01)

**Scope:** Read-only review of all seven vacancy/notice records against first-party district/department notice pages and accessible official PDFs. No canonical `relations.json`, `posts.json` or `notices.json` changes were made.

## 1. Source coverage and current state

The current `relations.json` has seven vacancy records, seven notice records, seven `notice_vacancy` edges and **zero `vacancy_post` edges**. The seven official notice records were reviewed as follows.

| Vacancy | Official notice and dates | Current public_state | Candidate post result |
|---|---|---|---|
| `vac-001` | Bankura panel for Counsellor and House Father, 08-02-2026 to 08-02-2028 | panel | Two exact role titles; no matching post slugs in current 348-post catalogue. New post identities required. |
| `vac-002` | Bankura panel for Protection Officer (Non-Institutional Care), 08-02-2026 to 08-02-2028 | panel | Exact role title; no matching post slug. New post identity required. |
| `vac-003` | Purulia BCW & Tribal Development, Memo 3158/BCW&TDP/2026 dated 26-11-2026; listing window 19-11-2026 to 07-12-2026 | open | Official page confirms notice/date; 2 MB attachment timed out. Exact post names not verified; do not link. |
| `vac-004` | Purulia CMOH/Samiti/1039 dated 17-11-2026; 19-11-2026 to 03-12-2026 | open | Official PDF lists Medical Officer–AYUSH (MIHT) Male/Female, Pharmacist–RBSK and Staff Nurse–RBSK. Candidate post identities: new specific AYUSH-MIHT role; existing Pharmacist and Staff Nurse. |
| `vac-005` | Bankura cancellation of AYUSH recruitment under National AYUSH Mission, referring to original Memo 5863 dated 03-12-2025; notice listing window 17-11-2026 to 30-11-2026 | cancelled | Cancellation notice confirmed. Original 5863 PDF timed out; no post mapping until original recruitment roles are read. |
| `vac-006` | Bankura Additional Inspector (purely contractual) BCW & TD, Memo 2950/1/(53)/BNK/BCW dated 28-10-2026; 02-11-2026 to 26-11-2026 | open | Exact title matches existing `additional-inspector-bcw-td`; high-confidence candidate edge, but the post's current `department_slug` points to Animal Resources Development, conflicting with this BCW & TD notice. |
| `vac-007` | Purulia CMOH/Samiti/990 dated 02-11-2026; 05-11-2026 to 19-11-2026 | closing-soon | Official PDF lists eight roles. Candidate identities include new AYUSH Doctor, Multipurpose Worker and Data Entry Operator roles, plus existing LDC and Accountant. |

Primary source pages:
- Bankura Recruitment category: https://bankura.gov.in/notice_category/recruitment/
- Bankura Counsellor/House Father panel: https://bankura.gov.in/notice/pannel-i-c-w-recruitment-for-the-post-of-counsellor-and-house-father-at-sumangalam-home-for-boys-bishnupur-bankura/
- Bankura Protection Officer panel: https://bankura.gov.in/notice/panel-i-c-w-recruitment-for-the-post-of-protection-officer-non-institutional-care-at-district-child-protection-unit-bankura/
- Bankura Additional Inspector 2026: https://bankura.gov.in/notice/advertisement-for-recruitment-of-additional-inspectorpurely-on-contractual-basis-bcw-td-bankura-district-2026/
- Purulia Recruitment category: https://purulia.gov.in/notice_category/recruitment/
- Purulia BCW & TD 3158: https://purulia.gov.in/notice/notice-inviting-application-for-various-posts-under-backward-classes-welfare-tribal-development-section-office-of-the-district-magistrate-purulia/
- Official CMOH/Samiti/1039 PDF: https://hr.wbhealth.gov.in/Files/Recruitment%20Notification_2_RBSK.pdf
- Official CMOH/Samiti/990 PDF: https://hr.wbhealth.gov.in/Files/Recruitment%20Notice%20AYUSH%201%202026.pdf
- Original Bankura AYUSH 5863 notice listing: https://bankura.gov.in/past-notices/recruitment/page/4/

## 2. Verified role details

### Purulia CMOH/Samiti/1039 — `vac-004`

The official four-page PDF identifies the Office of the Chief Medical Officer of Health, Purulia and memo CMOH/Samiti/1039 dated 17-11-2026. Applications ran 19-11-2026 to 03-12-2026, with registration closing 02-12-2026 (PDF lines 7–12). It lists:
1. Medical Officer – AYUSH (MIHT), Male (36 posts), BHMS/BAMS/BUMS;
2. Medical Officer – AYUSH (MIHT), Female (32 posts), BHMS/BAMS/BUMS;
3. Pharmacist – RBSK (38 posts);
4. Staff Nurse – RBSK (2 posts).

The PDF states selection is conducted by the District Level Selection Committee, Purulia (lines 77–79). The two gender variants should share one specific post identity if a post catalogue entry is created; they are not two different occupations.

Candidate relation disposition:
- Create a specific `medical-officer-ayush-miht` identity (not a generic `medical-officer` edge unless the owner-approved taxonomy explicitly supports parent-role links).
- Link to existing `pharmacist`.
- Link to existing `staff-nurse` only after reviewing its current department mapping: `posts.json` currently assigns `urban-development-municipal-affairs-department`, while this source is a Health & Family Welfare recruitment. This is a context conflict and must not be silently overwritten.

### Purulia CMOH/Samiti/990 — `vac-007`

The official four-page PDF identifies CMOH/Samiti/990 dated 02-11-2026 and the application window 05-11-2026 to 19-11-2026 (PDF lines 6–10). It lists eight roles:
1. Multipurpose Worker (MPW) Ayurveda;
2. Ayush Doctor — Mobile Medical Unit;
3. Multipurpose Worker (MPW) — Mobile Medical Unit;
4. Lower Division Clerk (LDC), AYUSH;
5. Ayush Doctor — Lymphatic Filariasis;
6. Accountant (AYUSH);
7. Data Entry Operator (AYUSH);
8. Multipurpose Worker (MPW) — Lymphatic Filariasis.

The PDF states selection is conducted by the District Level Selection Committee, Purulia (lines 159–164 and 188–200).

Candidate relation disposition:
- New specific `ayush-doctor` identity for the two BHMS posts;
- New `multipurpose-worker` identity for the three MPW program variants;
- Existing `lower-division-clerk-ldc`;
- Existing `accountant`;
- New `data-entry-operator`.

The three MPW program variants and two Ayush Doctor program variants can share occupation-level post identities only if the v1 contract distinguishes occupation identity from recruitment-cycle/program context. Otherwise create cycle-specific post variants.

## 3. Candidate vacancy_post edge set — NOT APPLIED

The following is a research proposal only, not a canonical patch:

| Vacancy | Candidate post slug | Disposition |
|---|---|---|
| `vac-001` | `counsellor` | New post identity required |
| `vac-001` | `house-father` | New post identity required |
| `vac-002` | `protection-officer-non-institutional-care` | New post identity required |
| `vac-004` | `medical-officer-ayush-miht` | New specific post identity required |
| `vac-004` | `pharmacist` | Existing; exact role match |
| `vac-004` | `staff-nurse` | Existing; department context conflict to resolve |
| `vac-006` | `additional-inspector-bcw-td` | Existing; exact title match, department context conflict to resolve |
| `vac-007` | `ayush-doctor` | New specific post identity required |
| `vac-007` | `multipurpose-worker` | New occupation identity required |
| `vac-007` | `lower-division-clerk-ldc` | Existing; exact role match |
| `vac-007` | `accountant` | Existing; exact role match |
| `vac-007` | `data-entry-operator` | New post identity required |

No edge is proposed for `vac-003` because the official 2 MB attachment could not be read and the notice title only says “various posts”. No edge is proposed for `vac-005` because the original 2025 Memo 5863 PDF could not be read; a cancellation notice must be related to its original recruitment cycle, not guessed from the AYUSH label.

The candidate set contains 12 edges and seven new post identities. Before any owner-approved patch, verify the post identity semantics, the department context, the `relations.vacancy[].posts` denormalized list and the `vacancy_post` edge representation together. The hidden DB `post_department` relation has 238 rows but is not present in the public export; a row-level read-only review is still needed.

## 4. Stale public_state values as of 2026-12-01

The source notice listing windows and current `notices.json` values show:
- `vac-006`: official end date 26-11-2026, `public_state=open`. The dataset metadata says `exported_on=2026-11-22`, so this state was still valid at export; it has become expired by the 2026-12-01 audit date.
- `vac-007`: official end date 19-11-2026, `public_state=closing-soon`. This was already past its end date on the dataset's own export date 2026-11-22, so its stored state was stale even at export.
 
The generated `vacancies.csv` computes vacancy status separately from dates, but the static `notices.csv` projection carries the stored `public_state`. Consumer usage must be checked. Do not overwrite historical state until the owner confirms whether this field is current state or state-at-capture; preferably derive current status from `end_date` and an explicit as-of/build date.

The enhanced offline validator now warns when a notice `end_date` precedes `relations.meta.exported_on` but `public_state` is not closed/cancelled/panel. It should flag `vac-007`; `vac-006` is a freshness issue as of 2026-12-01, not an inconsistency at the recorded export date.

Finding F16: MEDIUM / OPEN — notice-state freshness and snapshot semantics.

## 5. Post department-context conflicts

The existing public post rows show:
- `staff-nurse` has `department_slug=urban-development-municipal-affairs-department`, while the official CMOH/Samiti/1039 source is a Department of Health & Family Welfare recruitment.
- `additional-inspector-bcw-td` has `department_slug=animal-resources-development-department`, while the official Bankura notice is issued by BCW & TD.

These may reflect a generic post row being reused across employers, or erroneous department assignments. They cannot be resolved from the public snapshot because `post_department` is withheld (DB count 238, public count 0). Do not silently overwrite either field. Record as concrete examples under F04/F10 and obtain a read-only row-level `post_department` export before changing the model.

## 6. Disposition

- 12 candidate edges are source-supported to differing confidence levels, but none is applied.
- 7 new occupation identities may be needed; their data fields and role/department semantics require review.
- `vac-003` and `vac-005` remain unresolved due unreadable official attachments.
- Two stored `public_state` values appear stale as of 2026-12-01.
- The hidden 238-edge `post_department` population prevents safe department reconciliation.
- F05 remains OPEN until an owner-approved, evidence-linked relation patch and full validator pass.
- F16 remains OPEN until `public_state` semantics and currentness are resolved.

No canonical JSON/CSV, relation, DB, Supabase or production data was changed.
