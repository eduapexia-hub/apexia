# Senior Session 30 — B2F production security exposure recheck

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / project controller
- **Task/milestone:** B2F continuation; fresh production security advisor and read-only catalog verification.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Verified starting HEAD:** `e41c03bf18f0b007404f71b760fffa85fef3b764`
- **Ending HEAD:** pending commit/read-back verification.
- **Production Supabase:** `grpljrehqhauydoxvgwx` (`apexia Project`)
- **Validation Supabase:** `pvrkpqtajiitmogvorwz` (not modified)

## 1. Scope and safety

Owner requested ongoing B2F development with minimal intervention. This session was read-only against production catalogs and security advisor. No DDL/DML, Auth, Storage, settings, key, billing or deployment action was performed. No values from contact/notes fields were retrieved or recorded.

## 2. Fresh production advisor findings

The 2026-11-29 12:45:17Z security advisor returned:
- 20 INFO `rls_enabled_no_policy` tables.
- 8 ERROR `security_definer_view` views in schema `jobs`.
- 2 WARN mutable function search paths: `public.touch_syllabus_map()` and `jobs.bump_live_version()`.
- 1 WARN extension in public: `pg_net`.
- 7 WARN functions executable by anon as SECURITY DEFINER.
- 7 WARN functions executable by authenticated as SECURITY DEFINER.
- 1 WARN leaked-password protection disabled.

## 3. Confirmed production exposure

### 3.1 Public SECURITY DEFINER views

Inspected all eight flagged view definitions, owners, reloptions and grants. All eight are owned by postgres, have no `security_invoker=true` reloption (reloptions empty), and grant SELECT to both anon and authenticated:
- `jobs.authority_public`
- `jobs.exam_public`
- `jobs.notice_public`
- `jobs.post_public`
- `jobs.register_public`
- `jobs.source_public`
- `jobs.vacancy_public`
- `jobs.watch_public`

**Confirmed data exposure:** `jobs.authority_public` selects `contact` and `notes` from `jobs.authority`. A read-only transaction under PostgreSQL role `anon` successfully returned 268 authority rows; all 268 rows had non-null `contact` and all 268 had non-null `notes`. No field values were fetched or stored in this report. This is a real public view exposure, not merely an advisor warning.

Other public views expose operational metadata (including enabled source/watch configuration fields). Their exact public field contracts require review before narrowing or replacement.

### 3.2 SECURITY DEFINER RPC grants

Catalog inspection confirmed all seven flagged functions have both anon and authenticated EXECUTE:
- `jobs.search(q text)`
- `public.apexia_current_profile_role()`
- `public.handle_new_user()`
- `public.is_owner_admin()`
- `public.mail_sent_today()`
- `public.prevent_profile_role_escalation()`
- `public.push_sub_count()`

Definitions were inspected. Trigger-only functions `handle_new_user()` and `prevent_profile_role_escalation()` are exposed as RPC grants even though their intended use is trigger execution. `mail_sent_today()` and `push_sub_count()` are SECURITY DEFINER aggregate helpers. `is_owner_admin()` is an owner-policy helper; it must not be indiscriminately removed from authenticated RLS use, but anon EXECUTE is not required. `jobs.search()` is a public search surface and requires a compatibility/security review before any permission change.

### 3.3 Mutable search path

The two advisor-flagged trigger functions were inspected. Their definitions have no fixed `SET search_path`:
- `public.touch_syllabus_map()`
- `jobs.bump_live_version()`

Both require schema-qualified object references and a fixed safe search path in a production-specific migration after backup/restore prerequisites.

### 3.4 Twenty RLS tables without policies

Checked direct anon/authenticated SELECT and INSERT grants for all 20 advisor findings:
- The 16 `jobs` tables and `public.apexia_editorial_blueprint_upload_chunks` have no direct anon/authenticated SELECT or INSERT.
- `public.mail_log`, `public.push_log` and `public.push_subscriptions` do have direct anon/authenticated SELECT and INSERT grants, but currently have RLS enabled with no policies. PostgreSQL RLS therefore defaults to deny rows; these grants are unnecessary and should be reviewed/revoked unless a separately approved access policy requires them.
- No rows or field values were read from these operational tables.

## 4. Risk assessment and recommended order

**Priority 1 — public contact/notes exposure:** prepare a production-specific fix to remove `contact` and `notes` from any anon-facing view immediately, or revoke public access to the legacy view and replace it with an explicitly reviewed reduced projection. Preserve required application fields only after consumer compatibility checks.

**Priority 2 — RPC least privilege:** revoke anon execution from owner/trigger/operational helper functions where not required; preserve authenticated execution of `is_owner_admin()` if still needed by owner-only policies; retain public search only with a reviewed, bounded, read-only contract. Do not blanket-revoke all seven.

**Priority 3 — search_path:** set fixed paths and schema-qualify the two trigger functions.

**Priority 4 — remaining advisor findings:** review pg_net relocation and leaked-password protection as separate changes; test Auth setting impact before enabling. Recheck the 20 no-policy objects, especially three public operational tables with direct grants.

## 5. Production change boundary

No remediation was applied. The Session 27 runbook confirms no verified backup or isolated restore has been performed. Do not modify production until a trusted operator completes a verified backup/restore/rollback process and the owner approves a production-specific migration. Do not replay the validation schema snapshot or apply validation migrations wholesale.

## 6. Acceptance status

- B2F remains **NOT SEALED**.
- B2G remains **BLOCKED**.
- Production security remediation remains **OPEN / HIGH PRIORITY**.
- Backup/restore/rollback remains **BLOCKED**.
- Student/owner JWT acceptance remains **NOT VERIFIED**.
- Stage 1/Stage 2 persistence remains **BLOCKED pending owner decision**.
- Validation and production databases were not modified.

## 7. Handover

Next senior should use this report to draft a compatibility-aware production remediation migration, but must keep it unexecuted until backup/restore/rollback evidence and explicit owner approval exist. Start by reviewing all app consumers of the eight public views and the public search RPC. Preserve the public catalogue contract while removing internal contact/notes exposure. No user phone action is required for this read-only work.
