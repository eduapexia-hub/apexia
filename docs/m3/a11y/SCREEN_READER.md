# M3 Screen-reader and assistive-technology validation (Step 8)

## Status: NOT TESTED with a screen reader. Reason recorded below.

### Environment check (2026-11-19 session; sandbox clock 2026-11-21)
- Screen readers: none installed (orca, nvda, narrator, jaws, voiceover absent).
- Speech output: none (espeak, espeak-ng, speech-dispatcher, spd-say absent).
- Display server: none (`DISPLAY` unset). A screen reader needs a display or an accessibility bus, and captured speech output would be needed to verify what was announced.
- Installing these would need a display server, a speech output and a way to capture what is announced. That was not attempted in this run. It is a separate, unresolved environment task.

**Therefore no screen-reader pass is claimed.** Row 12 stays PARTIAL.

## What was checked instead (not a screen-reader test)

These checks read what assistive technology consumes. They do not show what a user hears.

| Check | Scope | Result | Evidence |
|---|---|---|---|
| Accessibility tree: unnamed interactive controls, h1 count, landmarks | dashboard, profile, calendar, exam misc-services | PASS. 0 unnamed controls, one h1 on each page | `a11y_tree_run.txt`; `a11y_tree_check.py` (its parser was verified to flag an unnamed button and link) |
| Validation errors reach a live region | import of corrupted JSON, import with wrong schema | PASS. Both messages sit in `role="alert"` with readable text | `validation_messages_run.txt` |
| Keyboard operation | full keyboard walk | PASS, with the documented limitation: 5 native date-control stops, focus ring not measurable from the DOM | `keyboard_run.txt` |
| Automated WCAG 2.2 AA (axe-core) | 38 Life pages | 0 violations (automated only) | `axe_perf_run.txt` |
| Dialogs | all Life pages | Not applicable: the app contains no `<dialog>` or `role="dialog"` elements (counted 0) | grep of the build |

## Defect found and fixed during this check
- The calendar page appeared to have no level-1 heading. This was a false negative in my own parser: the snapshot wraps each line in quotes. The page's h1 is present in the DOM. The parser was corrected and the page re-checked. No page defect.

## Workflows the screen-reader pass must still cover (NOT TESTED)
Navigation; profile management; examination discovery; eligibility feedback; application timeline; calendar; import/export; dialogs (none exist). The accessibility tree covers their structure. Spoken output is not verified.

## Limits
- Accessibility-tree names and roles are not the same as what a screen reader speaks, nor the order and verbosity of announcements.
- The native date-control focus indicator is not measurable from the DOM (LIMITATION, unchanged).
- Physical Android device testing: inherited from M2 T8, owner-accepted, NOT TESTED. Not performed here.
- WCAG 2.2 AA conformance is not claimed from automated checks alone.
