# Senior Session 66 — Neon Free PostgreSQL 17 restore-route assessment

**Date:** 2026-11-30 (Asia/Kolkata)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Starting HEAD:** `40cb108cdbd1c04ecb2a7ac727a92a525f147ead`  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Scope:** Repository recovery, official provider research and project-control updates. No external account/project creation, database connection or project-data transfer.

## 1. Repository recovery and verified state

Read the master operating protocol, control-centre README, current state, acceptance gates, blockers, decisions, work register, session log, backup/restore design, export manifest, archive index and Sessions 62–65. Verified PR #12 is OPEN / DRAFT / UNMERGED with head `40cb108cdbd1c04ecb2a7ac727a92a525f147ead`; PR #13 is OPEN / DRAFT / UNMERGED with head `909ba00915523fe4f136942a7415e8941855232a`. PR #13 is separate and is not integrated into PR #12.

The owner-approved G-11 manifest remains scope approval only, not execution authorization. It covers 27 public application tables, 19 jobs tables plus eight views/seven sequences, a separately encrypted 27-table Auth snapshot, reviewed roles/policies/functions/triggers, and managed-service configuration recovery. Production catalog inventory reports 37,828,275 bytes (~36 MB) total database size and about 22 MB public/jobs base-table storage. Actual dump and encrypted archive size remain unmeasured.

## 2. New route assessed — Neon Free

Official Neon material reviewed on 2026-11-30:
- Free plan limits and quota behaviour: https://neon.com/docs/introduction/free-tier and https://neon.com/docs/introduction/plans
- PostgreSQL version changelog: https://neon.com/blog/category/changelog
- pg_dump/pg_restore import procedure: https://neon.com/docs/import/migrate-from-postgres
- Security controls: https://neon.com/security

Findings:
- Neon Free is published at $0/month and currently documents 100 projects, 10 branches per project, 100 CU-hours per project/month, up to 2 CU, 1 GB PostgreSQL storage per project and 5 GB monthly public network transfer per project.
- Free compute/network quota exhaustion suspends compute until reset or plan upgrade; writes exceeding the Free storage cap fail. Do not upgrade or add billing.
- Neon’s November 2026 changelog lists PostgreSQL 17.12 among supported versions. This is a candidate target at the major-version level for production PostgreSQL 17.11; exact extension/object compatibility still requires testing.
- Neon documents restoring PostgreSQL dumps using direct (unpooled) connections and pg_restore.
- Neon publishes TLS 1.2+ in transit, AES-256 at rest and SOC 2 Type II / ISO 27001 / ISO 27701 controls. Vendor claims do not replace project-specific privacy, DPA, jurisdiction and risk review.

## 3. Technical assessment and limitations

Neon is a promising candidate for a bounded **synthetic-data-only** PostgreSQL 17.12 restore test. It could avoid GitHub Actions and the occupied Supabase project slots. The observed production database is below the published 1 GB storage cap, but this does not prove the complete dump, indexes, WAL/history and restore overhead will fit.

Neon is not Supabase and cannot prove full Supabase disaster recovery. The approved manifest includes managed Auth, Storage, Realtime, Cron, Net, Vault, GraphQL, Edge Functions and project-specific configuration. Neon cannot reproduce Supabase Auth service behaviour, signing keys, Storage platform behaviour, Edge Function runtime, Supabase-managed schemas or the full managed-service control plane. Extension and object availability must be tested individually. A successful Neon restore can only evidence the explicitly supported PostgreSQL/application-schema portion.

A production archive contains personal profile/learning data, Auth identities/password hashes, communication contents, push subscription endpoints, audit data and configuration fields requiring value-level secret/PII review. Sending any of this to a new third-party provider is a separate data-processing decision. Existing manifest and Box approval does not approve transfer of production data to Neon.

## 4. Decisions and non-actions

- Record Neon as a candidate only, initially for synthetic fixtures and PG17.12 capability checks.
- No Neon account/project was created and no Neon connection was established.
- No production/validation Supabase query, export, write or credential access occurred.
- No Actions workflow, Colab/Kaggle runtime, Termux command, package install, project-data encryption, Box upload, restore, rollback, merge or deployment occurred.
- No billing/payment method was added and no paid plan was selected.
- PR #12 and PR #13 remain open/draft/unmerged. G-11 and B2F are not sealed.

## 5. Remaining G-11 blockers

1. Neon integration is not connected. Owner must explicitly connect it before any provider/account inspection or synthetic restore test.
2. A synthetic-only PG17.12 test must prove extension set, restore permissions, object support, integrity checks, cleanup and Free quota hard stops.
3. Production data transfer to Neon requires a separate explicit owner decision and data-processing/privacy review.
4. Trusted production export path and least-privilege credential remain unresolved.
5. Value-level secret/PII redaction and Auth ephemeral-state handling remain unresolved.
6. Owner-controlled encryption/key custody, checksum, ciphertext size, Box binary upload/retrieval rehearsal and independent retention remain unproven.
7. Full Supabase managed-service recovery, rollback and independent B2F gate review remain open.

## 6. Next action

After the owner connects the Neon integration, inspect provider/account state read-only first. Do not create a project, change billing or send project data until Free-plan guardrails and the synthetic-only test are separately reviewed. Continue agent-owned repository analysis meanwhile.

**Disposition:** G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
