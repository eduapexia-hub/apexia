# Apexia Jobs — Senior Session 346

**Date:** 2026-12-08  
**Task:** B2G-8.2 cache integrity, privacy/security and update design  
**Role:** Sole Senior — project controller / architect / reviewer  
**Repository:** eduapexia-hub/apexia  
**Starting branch:** senior/b2g80-close-b2g81-entry-2026-12-08  
**Starting SHA:** 6308b79556b34fb163b328d7fdd9f9142d64bc85  
**PR:** #19 — OPEN / DRAFT / UNMERGED at start

## 1. Owner direction and authority

The owner instructed continuation of B2 submilestones under B2G-8, preserving B2-F G-11 as deferred, and supplied Session 345's handover. The governing B2G blueprint and Session 345 explicitly permit B2G-8.2 design-only. General continuation approval is not treated as authorization for 8.3 implementation.

No code, worker, manifest, UI, server, auth, Supabase/RLS, database, push, production, deployment, billing or paid-service action is authorized or performed.

## 2. Recovery and source-of-truth checks

Read the Library copy of ApexJobMasterGPT.md, including role, bootstrap, control-centre, archive, evidence, end-of-session and no-overclaim requirements. Recovered the B2G-7-to-9 blueprint, Session 345 report, Session 344 handover, 8.1 governing contract, 8.0 inventory references, project-control records and archive README.

Verified PR #19 is OPEN / DRAFT / UNMERGED; base senior/b2g73-integrated-design-2026-12-07; head senior/b2g80-close-b2g81-entry-2026-12-08; exact starting head 6308b79556b34fb163b328d7fdd9f9142d64bc85. No merge or production deployment performed.

B2G-8.0 remains COMPLETE WITH QUALIFICATIONS — SOURCE-LEVEL INVENTORY. B2G-8.1 remains COMPLETE WITH QUALIFICATIONS — OWNER-AUTHORISED CONTRACT BASELINE. Independent human review was not performed for 8.1; no independent sign-off is claimed. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED; M6 remains ineligible.

## 3. B2G-8.2 design work

Created governing design:
docs/b2g/B2G-8.2_CACHE_INTEGRITY_PRIVACY_SECURITY_AND_UPDATE_DESIGN_2026-12-08.md

It defines explicit request/response allowlisting; namespace ownership; privacy exclusions; threat model and integrity limits; trusted-manifest requirements; per-class validation for assets, public lessons, seed tests and bank shards; two-phase staging and commit marker; storage/eviction/quota recovery; concurrent tabs and staged activation; corruption/interruption recovery; no-JS/route boundaries; and a 13-item exact-SHA 8.3 acceptance matrix.

Important unresolved matters remain explicit: trusted manifest authenticity/key custody, measured numeric byte budgets, browser-specific semantics, native-language review and runtime validation.

## 4. Decisions

1. Unlisted requests/responses are network-only.
2. Route classification never implies its page response is cacheable.
3. Credentials, personal/account/admin/review/notification/API/Supabase/database/live/mutation content is excluded.
4. Responses require exact identity, status, media type, size, schema, freshness metadata and digest validation.
5. Bank snapshots are not visible until all manifest-required shards validate and an application-level commit marker/pointer is written.
6. Cache Storage has no multi-key transaction; the design claims application-level atomic visibility only.
7. On quota/storage denial, abort staging and preserve previous known-good state; bounded owned-cache eviction then network-only.
8. Keep current plus one previous validated build/snapshot where storage permits.
9. No destructive activation while old tabs may depend on old assets; no unconditional skipWaiting/clients.claim.
10. Byte budgets and manifest authenticity remain OPEN; no unsupported cryptographic or storage claims.

## 5. Tests and verification

No tests, build, runtime, browser, device, offline simulation, accessibility, Actions, network endpoint, Supabase, database, deployment or billing action was performed. This is a documentation/design deliverable only. No claim that the current service worker implements the design or that private responses were cached is made.

## 6. Disposition and next action

**B2G-8.2: DESIGN BASELINE COMPLETE WITH QUALIFICATIONS — NOT IMPLEMENTED / NOT RUNTIME-VALIDATED.**

Next: exact-source reconcile current worker/manifest; specify trusted release-manifest authenticity/key custody; measure assets and establish byte budgets with supported-device/browser evidence; prepare a file-scoped 8.3 implementation plan and obtain explicit owner approval before any code change.

B2G-8.3 is NOT AUTHORIZED by this session. B2G-8.4/8.5/8.6 remain not started. B2-F G-11 remains deferred. M5 remains not accepted. No M6 start.


## 7. End-of-session publication verification

- Session 346 source/control artifacts were fetched back from the same branch after publication: B2G-8.2 design, this report, CURRENT_STATE, SESSION_LOG, MASTER_ROADMAP, ACCEPTANCE_GATES, WORK_REGISTER and archive README.
- Final pre-report-closeout branch head: `024af34232c6ee53086d20c4fc8fcafd7d992d73`; the report amendment is the final closeout commit on this branch.
- PR #19 rechecked: OPEN / DRAFT / UNMERGED; base `senior/b2g73-integrated-design-2026-12-07`; head `senior/b2g80-close-b2g81-entry-2026-12-08`. No merge or deployment.
- Exact-head pull_request workflow-run lookup returned an empty list; no CI/Actions execution is claimed.
- No test or runtime evidence was produced in this documentation-only session.
