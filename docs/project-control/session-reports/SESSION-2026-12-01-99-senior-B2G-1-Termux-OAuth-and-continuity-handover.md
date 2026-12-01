# Session 99 — Termux OAuth, validation reconciliation and next-senior handover

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**GitHub HEAD verified:** `265a22df5c23cb73c3ef90f043875cf45d29b6fc`  
**PR #15:** OPEN / UNMERGED.

## Owner request and durable environment fact

Owner explicitly states Termux is already linked to GitHub through OAuth. This is recorded as owner-confirmed configuration; this agent did not independently inspect Termux's local OAuth state. Do not ask for PATs/tokens or redo OAuth setup. OAuth provides authentication for Git operations but does not auto-synchronize an extracted checkout or preserve shell cwd across process/session restarts.

## Termux output supplied by owner

Owner supplied successful outputs:
- Static CSV generator `--check`: five projections byte-identical (authorities 44,915 bytes; exams 13,298; posts 19,155; notices 2,620; registers 2,469).
- Offline B2G-1 validator: PASS, 18 checks, 7 warnings, zero failures; counts 268 authorities, 35 exams, 348 posts, 4 registers, 7 notices, 7 vacancies.
- Warnings cover WB-DA evidence URLs, six PSC exam semantics, stale Purulia Memo 990 state, 59 conducting authority roles, 35 missing exam first-party URLs, 348 missing post public first-party URLs and zero vacancy-post joins. Full output was provided in conversation.

These results are **not yet pinned to a known local commit SHA**. Owner ran `git rev-parse HEAD` from `/`, yielding “not a git repository”; owner did not run the proposed read-only repository search. No local checkout was changed. Do not claim these tests ran at GitHub HEAD `265a22d...`.

## Purulia / discrepancy

GitHub at verified HEAD has Memo CMOH/Samiti/990 `closed` in internal relations, public notices JSON and CSV; the approved snapshot-at-export semantics and patch are recorded in Session 98. Memo 1039 and Memo 3158 remain separate/open. Local warning likely reflects an older checkout, but must be verified after locating the checkout.
Important correction: comparing CSV byte counts to character counts is invalid evidence of a mismatch; compare exact bytes/hash/content.

## Process improvement

A new mandatory continuity rule is recorded: before any Termux repo command, locate/confirm checkout root, `cd` explicitly, record `pwd`, root, HEAD, branch and dirty status. If Termux restarts, re-establish cwd; never assume it survived. Include explicit `cd "$ROOT" &&` in repo commands. Do not repeat passed checks on unchanged SHA. Record every result against exact SHA and full output. OAuth connection does not replace explicit checkout synchronization.

## Next-senior handover

Created `docs/project-control/session-reports/HANDOVER-NEXT-SENIOR-B2G-1-SESSION99-2026-12-01.md`. It contains the read-first sequence, owner-confirmed OAuth fact, Termux reset rule, exact owner-supplied test outcomes and limitations, Purulia mismatch procedure, remaining agent-owned work, safety boundaries and next actions.

No canonical data/code changed in Session 99. No Termux commands were run by this agent. No production/DB/Supabase/secrets/Actions/billing/deployment/merge/base-branch changes. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 deferred/open/not sealed.
