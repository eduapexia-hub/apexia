# M3 Composite break-it tests (Step 4)

## Where the definition comes from

- `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md` line 237: "a test passes without doing anything: break-it tests (X4-T1) must fail the build on demand". This is the general principle.
- `apexia_synthesis/LEAD_ORDERS.md` line 513 (M5 order): "Each composite gets a break-it test (e.g. remove aria-expanded → a test fails)." This is the composite rule, written for M5 composites.
- The Blueprint M3 section (lines 119+) does not define M3-specific break-it cases. The failure list used here comes from the owner's directive. No substitute suite is claimed to be the prescribed one.

## Method

Mutation testing: 16 real faults were injected one at a time into a copy of the code in `/tmp` (the working tree was not touched). Each mutant ran the full suite (`node --test app/jobs/life/_tests/`). A fault is KILLED only if the suite fails. Script: `/tmp/mutate.py` (results: `docs/m3/perf/mutation_results.json`).

**Result: 16 of 16 faults killed.**

| Mutant | Result | First failing test |
|---|---|---|
| M01 closes: close equal to horizon excluded (inclusive upper bound broken) | KILLED | not ok 63 - timeline: close on today+7 is included (inclusive upper bound) |
| M02 closes: close equal to today excluded (inclusive lower bound broken) | KILLED | not ok 62 - timeline: close on today is included (inclusive lower bound) |
| M03 opened: open equal to 7 days back excluded | KILLED | not ok 68 - timeline: opened on today is included; opened today-7 included; today-8 excluded |
| M04 addMonths: no clamp to month length | KILLED | not ok 19 - addMonths: clamps the day to the target month (no overflow into the next month) |
| M05 isISODate: no calendar round-trip (impossible dates accepted) | KILLED | not ok 4 - build refuses an impossible APEXIA_TODAY before writing any output |
| M06 istDate: browser/UTC timezone instead of Asia/Kolkata | KILLED | not ok 15 - istDate: midnight boundary uses the India date, not the UTC date |
| M07 DOB: future-date check removed | KILLED | not ok 20 - validateProfile: date of birth boundary uses the injected India clock |
| M08 verdict: missing or unknown data turned into not_eligible | KILLED | not ok 38 - SET: a graduate without a Master's is not eligible; a Master's percentage counts as a Master's |
| M09 apply-today: closed or no-window exams listed (window filter removed) | KILLED | not ok 12 - expired and not-yet-published windows never reach apply-today |
| M10 ranking: verdict order reversed | KILLED | not ok 13 - ranking never puts a not-eligible exam above an eligible one |
| M11 official links: non-https/http scheme filter removed | KILLED | not ok 86 - officialLinks: invalid, non-web and missing URLs are never emitted |
| M12 Admit: general authority link mislabelled as a stage-specific page | KILLED | not ok 81 - Admit, Result and Next step never carry a 'stage' link (no dedicated page is recorded anywhere) |
| M13 calendar: production horizon extended to 13 months | KILLED | not ok 2 - calendar: the production horizon (CALENDAR_MONTHS, used by browser and build) is 12 months |
| M14 schema: unsupported schema_version accepted | KILLED | not ok 9 - unsupported schema_version and wrong schema name are rejected with a readable message |
| M15 schema: wrong schema name accepted | KILLED | not ok 26 - validateProfile rejects wrong schema, future dob, bad enums and bad percentages |
| M16 build: impossible date accepted at build-time check | KILLED | not ok 4 - build refuses an impossible APEXIA_TODAY before writing any output |

## Two survivors found and fixed during this step

- **M13** (calendar horizon 12 → 13 months): survived because the 12-month boundary was untested, and the mutant changed a default argument that no caller uses. Fixed: `CALENDAR_MONTHS` is one exported constant used by the browser and the build; `break_it.test.mjs` tests the boundary with the default horizon. Now killed.
- **M16** (build accepts an impossible `APEXIA_TODAY`): survived because the test suite never ran the build. Fixed: a test runs the build with impossible dates and requires exit 1 before any output is written. Now killed.

## Failure categories requested in the directive, and where each is tested

| Category | Test evidence |
|---|---|
| Missing eligibility criteria | `break_it`: extreme-profile sweep over all 35 exams; `engine.test.mjs`; browser 'missing data: no exam shown Not eligible from an empty profile' |
| Conflicting recruitment rules | `break_it`: prb-si conflict gives no not-eligible verdict; RULE_GAPS conflict record |
| Age boundaries | `date.test.mjs` (DOB boundary); `engine.test.mjs` age tests |
| Qualification percentage boundaries | `engine.test.mjs` SET tests (55%/50%); `break_it` invalid percentage rejected |
| Invalid dates | `date.test.mjs` (impossible dates, malformed); build refusal test (M05, M16) |
| Expired application windows | `break_it`: closed and not-published windows never in apply-today; browser 'closed window stated, not invented as open' |
| Missing result dates | `break_it`: awaited only from the candidate's own application; no invented result |
| Invalid candidate profiles | `break_it`: null, array, string, number rejected; browser 'invalid stored profile: reported, kept' |
| Corrupted JSON imports | browser 'import: saved profile unchanged after rejected files'; screen-reader-independent message check (`validation_messages_run.txt`) |
| Unsupported schema versions | `break_it`: schema_version 99 rejected with a readable message; M14, M15 |
| Corrupted local storage | browser 'invalid stored profile: reported on dashboard, kept (not overwritten)' |
| Offline transitions | `offline_test.py` PASS (routes render offline) |
| Stale service workers | NOT DIRECTLY TESTED. The cache name is a content hash, so each build changes it. No upgrade-path test exists. Limitation. |
| Incomplete official source records | `break_it`: no URL produces no link; `engine.test.mjs`: every rule has an https source on an official host |
| Incorrect examination ranking | `break_it` ranking test; M10 killed |
| Missing stage-specific pages | `stage_links.test.mjs`: Admit/Result/Next step never carry a stage link; M12 killed |

A candidate is never marked ineligible because Apexia lacks information: enforced by the sweep test and M08 (killed).

