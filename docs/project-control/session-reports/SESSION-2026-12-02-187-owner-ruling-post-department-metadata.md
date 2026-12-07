# Senior Session 187 — owner ruling: preserve direct post department metadata

**Date:** 2026-12-02  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Role:** Sole Senior Developer

## Owner decision

The owner explicitly approved the first option: preserve the existing `posts.department_slug` field as direct post metadata in the public post projection, while keeping the `departments` and `post_department` datasets/arrays withheld.

## Accepted interpretation and boundaries

1. Preserve the nullable `department_slug` scalar field from each post record. Preserve source nulls as null; preserve non-null values as supplied, with ordinary schema/type validation only.
2. Do not publish department records, department labels/details, the withheld `post_department` relation, or any reconstructed equivalent.
3. Do not use `department_slug` to enrich, join, materialize, or infer department entities or relationship edges.
4. Do not claim the field proves a verified FK or complete department relationship while the catalogue and relation set remain withheld.
5. Add regression checks proving the post projection retains the field and that department entities/edges remain absent.
6. This is a projection-scope approval only. It does not authorize live database access, SQL capture, or canonical-data mutation. The current committed posts snapshot already carries this field.

## Rationale

The field is a direct attribute of the post row. Retaining it avoids needless loss of existing post metadata and preserves the current public post contract. Withholding the separate department catalogue and relation dataset preserves the owner's explicit restriction. Treating the scalar as descriptive metadata—not permission to publish or reconstruct the withheld entities/edges—keeps these scopes separate.

## Repository updates

Recorded this ruling in the full generation projection contract and project-control CURRENT_STATE, BLOCKERS, ACCEPTANCE_GATES, SESSION_LOG and WORK_REGISTER. Added this report to the session-report index.

## Validation and limitations

Documentation-only owner-ruling update. No application code, generator, tests, public JSON/CSV, database, credentials, SQL, deployment, Cloudflare, GitHub Actions, billing, merge or PR closure was touched. Regression implementation and exact-head runtime validation remain outstanding. This ruling resolves the owner-policy question, not the remaining data-lineage, capture, atomicity, F03/F07, provenance, consumer-compatibility or acceptance gates.

**Disposition:** department field policy decision = **RESOLVED / OWNER APPROVED**. Department catalogue and post_department withholding = **REMAINS IN FORCE**. B2G-1 = **IN PROGRESS / NOT ACCEPTED / NOT SEALED**.
