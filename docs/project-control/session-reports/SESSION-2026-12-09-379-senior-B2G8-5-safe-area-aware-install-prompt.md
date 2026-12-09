# Senior Session 379 — B2G-8.5 safe-area-aware install prompt bounds (2026-12-09)

## Scope and recovered context
Continued B2G-8.5 from Session 378. Read the Library copy of `ApexJobMasterGPT.md`, the live PR #25, the Session 378 report and session archive index, and current task-branch source/test files. Preserved the owner-approved B2G-8.4 qualified seal; B2-F G-11 remains DEFERRED. No B2G-8.4 reopening, M5 acceptance, or M6 work.

## Repository reconciliation
- Repository: `eduapexia-hub/apexia`.
- Branch: `senior/b2g85-device-accessibility-validation-2026-12-09`.
- PR #25 remains OPEN / DRAFT / UNMERGED; base is `senior/b2g84-admineditors-audit-2026-12-08`.
- Session 378's report recorded source/test head `a76d588648c43c80849f8ea5f5d27226301ef4fe`, while the live PR at session start was `a398346b47d50cae5b0b2c47e348e217efb9cade`. The latter was verified live; Session 378 report's older head reference was not reused.
- Starting live PR head: `a398346b47d50cae5b0b2c47e348e217efb9cade`. Latest source/test candidate for this session: `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`. Subsequent relay/control commits are on the same task branch; see live PR #25 for the final branch HEAD.
- Relevant implementation commit: `360925046f1bc6fa5778d3be8b5bf5af3cea4c43`; regression-test follow-up: `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`.

## Investigation and changes
Independent review found that Session 378's fixed `maxHeight: calc(100vh - 24px)` did not account for the measured status-stack offset. When status banners were present, the install prompt could still extend below the viewport despite internal scrolling. The no-banner case also did not reserve a potentially larger bottom safe-area inset.

Updated `components/PwaSetup.tsx` so:
- With status notices, the maximum install-prompt height subtracts the measured status-stack height, top safe-area inset, bottom safe-area inset, and reserved spacing.
- The calculation is clamped with `max(0px, calc(...))` to avoid a negative max-height.
- Without status notices, the fallback height also reserves the bottom safe-area inset.
- Existing internal vertical scrolling, measured notice offset, and bottom safe-area positioning remain.

Updated `tests/b2g85/installability-accessibility-source.test.mjs` to assert both dynamic height branches and the displaced prompt's measured offset/internal overflow. These are source-contract assertions, not rendered browser proof.

## Exact validation
- GitHub Actions run: [48232456888](https://github.com/eduapexia-hub/apexia/actions/runs/48232456888), exact source/test SHA `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`.
- **Terminal result: SUCCESS.** Run `48232456888` completed successfully at exact source/test SHA `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`. Locked dependency installation, all 10 B2G-8.5 source tests, inherited B2G-8.4 network UX suite, inherited AdminEditors safety suite, TypeScript, production build and repository assertions all PASS. See [exact Actions run](https://github.com/eduapexia-hub/apexia/actions/runs/48232456888).
- Earlier intermediate runs were superseded/cancelled by subsequent source/test refinements; they are not acceptance evidence for the final candidate.
- The prior exact successful candidate `0a868c984ccf29607fd8c74ee12b82e295d06239` (run `48231587524`) predates this session's new layout changes and does not validate them.

## Remaining acceptance / limitations
Actual Android/browser installability and standalone launch, responsive landscape and 200% zoom, large text and safe-area rendering, concurrent status-banner/prompt overlap, keyboard/focus, TalkBack and desktop screen reader, computed contrast, offline/API failure/reconnect/retry/input preservation, storage/clear-data/reinstall, service-worker lifecycle/multi-tab, push/deep-link and no-JS routes remain NOT RUN. No device/browser runtime result is inferred from source assertions or CI.

No production deployment, Cloudflare control change, database/schema/RLS/auth mutation, secret handling, billing action, PR merge, or branch rewrite. No junior task was assigned; no independent human review is claimed.

## Next action
1. Exact Actions run `48232456888` is terminal SUCCESS; all workflow steps were checked.
2. Conduct the named browser/device/manual matrix or keep each item explicitly NOT RUN and obtain an owner-approved qualified disposition before any seal.
3. Keep PR #25 open/draft until acceptance evidence and owner decision are complete. Do not reopen B2G-8.4 or B2-F G-11.

## Milestone disposition
B2G-8.5 IN PROGRESS / NOT SEALED. B2G-8 overall NOT SEALED. B2G-8.4 SEALED WITH QUALIFICATIONS under D-B2G-028. B2-F G-11 DEFERRED. M5 NOT ACCEPTED; M6 ineligible.
