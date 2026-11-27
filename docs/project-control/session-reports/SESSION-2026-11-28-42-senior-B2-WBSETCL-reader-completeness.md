# Senior Session 42 — WBSETCL reader row and pagination completeness

- Date: 2026-11-28 (Asia/Kolkata)
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Existing PR #10 remains open/draft/unmerged.
- Scope: B2 only; no production integration, canonical change or external application fetch.

## 1. Full-page source verification

The Session 39 full first-party career response (66,006 bytes; SHA-256 5463af70abe922dfbf01a242d054dade254cf16322e773cff690c7e3d6f1f25b) was preserved as an exact test fixture with provenance. The source page contains a table with id example and a DataTables 2.0.0 initializer:
new DataTable('#example', { select: true });
No ajax or serverSide option is configured for this table. The captured HTML contains all data rows; this is client-side table pagination, not an observed server-side/AJAX pagination feed.

## 2. Exact row census

- Total tr tags in table#example: 19.
- One blank header row is ignored.
- Nonempty notice rows in the initial HTML: 18.
- Standard Employment Notification references: 17, all unique.
- One unnumbered row: "Advertisement for post of DIRECTOR (OPERATIONS)-2025 in WBSETCL"; retained as a recruitment item with no invented notice reference/date.
- All 18 rows are present in the initial HTML; no additional fetch is required to enumerate the visible table rows.
- The source page also initializes #example_1, #example_2, #example_3 and #datatable-rti; the reader is scoped only to #example.

## 3. Reader update

Updated app/jobs/_watch/wbsetcl_reader.py:
- classifies the unnumbered Director (Operations) advertisement as recruitment based on title/link evidence while retaining null reference/date;
- separates row warnings from row errors;
- counts 18 items / 17 references / 1 unreferenced item;
- recognizes the DataTables 2.0.0 client-side initialization and records all rows in initial HTML, with no AJAX/serverSide configuration observed;
- marks UI interaction not performed and leaves application_window unset from listing data.

Updated tests use both the table-only and full-page captured fixtures. They verify the exact row census, first REC/2026/04 record, unnumbered ad, external application URL non-fetch behavior, client-side table config and unrecognized-page behavior.

## 4. Disposition

Added B2_ROW_LEVEL_WBSETCL_READER_COMPLETENESS_SESSION42.csv with one M5-FA-055 row. The source-specific reader is now a tested candidate for the captured listing structure and static-row completeness, but it is not production-integrated or accepted as the M5 reader. The UI runtime, attachment/result/corrigendum chains and full historical archive lifecycle remain open. The application portal remains external and unverified. No canonical/assignment changes.

## 5. Next actions

1. Run the exact-SHA M5 suite and deterministic B2 validators.
2. Inspect the remaining 18 notice attachment/result/corrigendum chains, without treating all historic rows as current vacancies.
3. Keep application-window dates sourced from the individual notice PDFs, not the listing publication date.
4. Continue other B2 family/route discrepancies and original 13+2 recovery.


## 6. Validation

The first Session 42 validator attempt (run 46070411028) failed two reader assertions: the unnumbered Director Operations row had event text but no standard Employment Notification reference, and the DataTables initializer regex was over-escaped. Both defects were corrected; the unnumbered row is now recorded as a warning, and the DataTables signature is parsed correctly. The earlier failed attempt remains part of the audit history.

Final GitHub Actions [run 46070648204](https://github.com/eduapexia-hub/apexia/actions/runs/46070648204) passed on candidate SHA `01df7e436d05c98352b19253b4e9da907bb0ddbe`.

- M5 offline suite: 223 tests PASS.
- B2 CSV integrity: 20 files / 1,756 rows PASS.
- Final integrity PASS.
- Route capture integrity PASS.
- Four WordPress HTML reader profiles PASS.
- Session 38 platform recheck: 11 rows, zero promotions.
- Session 41 family adjudication: one M5-FA-055 row, zero assignment changes.
- Session 39 capture integrity: two first-party routes 200/complete; robots 404 policy recorded; no external application fetch.
- Session 42 reader integrity: 18 parsed rows, 17 notice references, one unnumbered recruitment row; DataTables 2.0.0; all rows in initial HTML; no AJAX/serverSide config observed; full-page fixture SHA verified.
- Non-corpus continuity: 54/54, zero remaining, zero canonical/assignment changes.

Overall PASS is bounded structural/regression/reader-capture validation only. It does not establish production reader acceptance, UI runtime, full attachment lifecycle, legal identity for all 268 authorities or B2/M5 acceptance.

Validation receipt commit: `4dc276e3635fb66f188d54fda267ca585701852f`.
