# Senior Session 194 — capture security boundary and historical ACL evidence

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Scope:** offline review of tracked validation-only security SQL and the B2F recovery evidence archive. No live access.

## 1. Security migration findings (validation candidate only)

Tracked validation-only migration `20261128184501_b2f_staging_security_remediation_20261128.sql` records this intended isolated-validation posture:

- Revoke all table privileges in schema jobs from anon/authenticated.
- Set `security_invoker=true` on the eight legacy Jobs public views.
- Add limited public SELECT RLS policies to authority, exam, post, register, register_member, vacancy, and enabled job_sources.
- Grant only selected source columns to anon/authenticated; authority `contact` and `notes` are deliberately absent from the client column grants.
- Create seven `*_public_v2` views with reduced column sets and `security_invoker=true`, then grant SELECT on those views.
- The v2 authority view omits `contact` and `notes`; the v2 exam view retains JSONB stages/subjects/posts_covered; the v2 post view includes department_slug; register v2 uses array_agg ordered only by ordinal.

This is a validation-only migration and must not be applied to production. It is evidence of a safer design direction, not proof of current production or validation live state.

## 2. Recovered B2F archive's production-vs-validation warning

`supabase/migrations/README-B2F-RECOVERY.md` records that, at its historical verification date:
- Validation had all 15 Jobs views set to security_invoker; seven v2 views exposed reduced public columns.
- Base-table column ACLs prevented anon/authenticated from reading sensitive `contact` and `notes` fields.
- Production still had all eight legacy `jobs.*_public` views as SECURITY DEFINER and SELECT-granted to anon/authenticated. The archive specifically identifies `authority_public`, `notice_public`, `source_public` and `watch_public` as including internal fields.
- Production had additional SECURITY DEFINER function exposure and no recoverable production migration ledger through the project connection.

These are historical archive findings, not a live status assertion for 2026-12-02. They are sufficient to prohibit treating the legacy public views as a pre-approved secure capture interface.

## 3. Consequences for B2G capture design

1. **Do not capture through anon/authenticated credentials.** The validation v2 views intentionally omit authority contact JSONB; they cannot reproduce all current public authority fields.
2. **Do not use legacy `authority_public` as a privileged shortcut.** Its pinned schema definition includes contact and notes; historical production security evidence warns that the legacy view was SECURITY DEFINER and broadly granted.
3. **Do not use service_role as the default exporter identity.** It is over-privileged for a read-only public projection and violates least privilege.
4. A future capture path requires a separately reviewed read-only principal (or an isolated, reviewed export view) with only exact columns/rows required by the approved projection, no write privileges, fixed schema/search_path, audited grants, and independently verified RLS/view semantics.
5. If public contact strings require private source contact JSONB, the exact JSON keys and provenance must be documented; only the final approved fields may leave the controlled capture boundary.
6. Capture authorization remains separate from schema evidence, owner approval of `department_slug`, and any synthetic fixture work.

## 4. Updated capture gate checklist

Before any live capture, require all of:
- Explicit owner authorization for the specific environment and read-only operation.
- Live schema/view/RLS/ACL comparison against pinned evidence.
- A least-privilege read-only identity, with explicit SELECT-only column/table scope and no sequence/function/write grants.
- Repeatable-read or equivalent consistent snapshot; exported_on and counts bound to the same snapshot.
- Provenance and deterministic serializer for every output field.
- Private staging path, byte-level validation, atomic publish and rollback plan.
- Independent review of the query, credentials scope, output diff and privacy boundary.
- A zero-cost path only; no payment method, paid add-on, or future charge.

No such authorization or principal is currently established.

## 5. Session disposition

No live DB/catalog query, credential access, SQL execution, capture, canonical data mutation, deployment, Cloudflare, Actions, billing, merge or PR-close action occurred. No tests were run.

B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 remains BLOCKED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. PR #15 remains OPEN / DRAFT / UNMERGED.
