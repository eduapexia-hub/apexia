# Senior Session 197 — restricted live source capture and canonical parity

Date: 2026-12-02  
Repository: `eduapexia-hub/apexia`  
Branch: `senior/b2g-1-data-foundation-2026-12-01`  
Starting HEAD: `632c42e903b45a920ff14ad67b9d4bcd49037d29`  
PR: #15 — OPEN / DRAFT / UNMERGED

## Objective

Resolve the source Supabase access blocker without using an elevated database identity to read Jobs base tables, without leaving persistent access configuration, and without changing canonical source rows.

## Security discovery

The Supabase notebook runner was verified as `supabase_read_only_user`, with `transaction_read_only=on`, `rolsuper=false`, but `rolbypassrls=true` and membership in `pg_read_all_data`. It was not used for direct Jobs table reads.

Existing Jobs RLS inventory found three pre-existing policies only: published notices, public source register and public live version. The 15 canonical data tables needed for this capture had no policies for a dedicated capture role. No anon/authenticated policy or access grant was added.

## Temporary restricted capture setup

Owner explicitly approved a temporary, zero-cost, read-only security setup. Created:
- Role `b2g1_capture_reader`: NOLOGIN, NOSUPERUSER, NOCREATEDB, NOCREATEROLE, NOINHERIT, NOREPLICATION, NOBYPASSRLS.
- SELECT-only grants and one explicit SELECT policy per table on exactly: authority, department, exam, post, vacancy, exam_authority, exam_post, post_department, authority_post, vacancy_post, notice_vacancy, vacancy_supersedes, register, register_member, job_notices.
- Private schema `b2g1_capture` and one fixed allowlist function `read_table(text)`, owned by the restricted role, SECURITY DEFINER with pinned search_path `pg_catalog`. It accepted only the 15 named tables and rejected `jobs_audit`.
- The function caller was granted only schema USAGE and EXECUTE on that function. No public or authenticated access was granted.

The role was not login-capable and did not bypass RLS. The function owner was not a table owner and did not have BYPASSRLS; its SELECTs were governed by the explicit policies. The notebook runner only invoked the allowlisted function for capture.

## Captured one-statement source snapshot

A single read-only SQL statement assembled all 15 tables, ensuring one statement-level MVCC snapshot.

- Capture timestamp: `2026-12-02 10:54:43.317824+00`
- Payload size: 590,243 bytes
- MD5 fingerprint (comparison fingerprint, not a cryptographic security claim): `b1fed77ed2b9df3f15194dbd99047998`

| Table | Live rows |
|---|---:|
| authority | 268 |
| department | 50 |
| exam | 35 |
| post | 348 |
| vacancy | 7 |
| exam_authority | 59 |
| exam_post | 145 |
| post_department | 238 |
| authority_post | 380 |
| vacancy_post | 0 |
| notice_vacancy | 7 |
| vacancy_supersedes | 0 |
| register | 4 |
| register_member | 70 |
| job_notices | 7 |

The 15 individual table capture cells also succeeded across three bounded batches. A negative test for `jobs_audit` was rejected by the allowlist.

## Canonical comparison

Compared the single-statement live snapshot with the six JSON artifacts at exact PR branch HEAD `632c42e903b45a920ff14ad67b9d4bcd49037d29`.

- Authorities: all 268 slugs matched; checked core fields had zero differences.
- Exams: all 35 slugs matched; checked name, authority_slugs and source_url had zero differences.
- Posts: all 348 slugs matched. Twelve source_url differences were found: live DB values are NULL, while the canonical JSON has the 12 researched first-party URLs recorded in Session 141. Preserve the canonical enrichments; do not overwrite them from the DB. No owner approval for the 12-row proposal was inferred or applied. Remaining 336 source_url values are null.
- Registers: all four keys matched; title/total/named fields had zero differences.
- Relations: exact set parity for authority_post (380), exam_post (145), exam_authority (59), register_member (70), vacancy (7), notice_vacancy (7), vacancy_post (0).
- All seven notice records matched public notices on host/kind/title/href/start_date/end_date.
- The live DB has 50 departments and 238 post_department edges; canonical relations deliberately keep both arrays withheld/empty. Live exam_cycles and exam_cycle_authority are both zero and match the canonical empty arrays.

No canonical JSON/CSV was changed.

## Cleanup and final security verification

Removed the temporary role, private schema, function, all 15 policies, table/schema grants and role memberships. Final metadata verification:

- role_exists = false
- schema_exists = false
- function_exists = false
- temporary_policy_count = 0
- temporary_table_grants = 0
- remaining_memberships = 0
- remaining Jobs policies = 3 (the same three pre-existing policies)

No source rows were written or changed. No migration-history entry, deployment, GitHub Actions, Cloudflare, billing or production application change was made. The temporary database security configuration was fully removed.

## Audit notebooks

- Restricted role/policy/function validation: https://supabase.com/dashboard/project/grpljrehqhauydoxvgwx/explorer/notebook/95607d11-27bb-4205-9e4f-6f79b65ef7d4
- Core capture batch: https://supabase.com/dashboard/project/grpljrehqhauydoxvgwx/explorer/notebook/6cf3646f-958b-4954-9a63-510966b5d474
- Relation capture batch: https://supabase.com/dashboard/project/grpljrehqhauydoxvgwx/explorer/notebook/2aa29c05-f408-490e-a7a3-0aaa1268e95d
- Notice/register capture batch: https://supabase.com/dashboard/project/grpljrehqhauydoxvgwx/explorer/notebook/b1659e58-6695-4838-bf32-83d57e81b41b
- Final single-statement live reconciliation: https://supabase.com/dashboard/project/grpljrehqhauydoxvgwx/explorer/notebook/a464ed04-ead0-426c-be0c-1638c4e982f4

These are saved SQL/query-result notebooks; they do not leave database access grants in place. The client could not perform notebook deletion because deletion requires confirmation UI; they are retained as audit evidence.

## What remains open

This session closes only the one-time source access/capture blocker and live row-set parity for the 15 approved tables. It does not prove a clean-checkout full generator, a complete live NUMBERS + relations cross-source atomic publication process, external provenance completeness, canonical URL approval, or all B2G-1 acceptance criteria.

Remaining gates include:
1. F03 cycle-aware canonical representation and unresolved source-specific facts.
2. F07 role taxonomy and cycle-scoped edges; all 59 current edges remain conducting.
3. 35/35 exam source_url null; 336/348 post source_url null; 12 canonical post URLs are Session 141 researched enrichments not present in the DB.
4. 13 WB-DA relation evidence URLs remain null.
5. Departments and 238 post_department edges remain deliberately withheld.
6. Vacancy/post candidate links, unreadable attachments and department conflicts.
7. Clean-checkout generation, atomic publication and full rollback/restore evidence.
8. Current exact-head Cloudflare build, independent senior review and explicit owner acceptance.

## Verdict and safety

B2G-1 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. B2G-2 remains **BLOCKED**. B2F G-11 remains **DEFERRED / OPEN / NOT SEALED**. M5 remains **NOT ACCEPTED**. PR #15 remains **OPEN / DRAFT / UNMERGED**.

Strict zero-cost boundary preserved. No production data mutation, canonical JSON/CSV mutation, migration, deployment, Actions run, billing action, secret change, PR merge or PR closure.
