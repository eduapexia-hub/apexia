# M3 Life — manual-check record (scripted substitute; not a screen-reader test)

Automated axe-core (WCAG 2.2 AA tags) gave **0 violations on 38 pages**. That is automated coverage only; it is **not** complete WCAG 2.2 AA conformance.

This record covers what was checked in this run, using Chromium and Playwright. A real screen reader and a human keyboard-only pass have **not** been performed (NOT TESTED).

## Checks run (`manual_keyboard_test.py`, output `keyboard_run.txt`)
| Check | Result |
|---|---|
| Landmarks (main + nav) on dashboard, profile, calendar, exam page | PASS |
| Keyboard reaches every control (dashboard 50 stops, profile 60, calendar 15, exam 36) | PASS |
| Visible focus on every non-native control | PASS |
| Native date inputs: focus enters Chrome's internal segments and picker button | LIMITATION (host outline `none`; native ring not measurable from the DOM) |
| Every form control and button has an accessible name | PASS |
| Profile: live region for status and errors | PASS |
| Profile: invalid future date → status "not saved" (text) and a field error naming the date | PASS |
| Dashboard filter buttons expose `aria-pressed` | PASS |
| Journey exposed as a list of seven stages to assistive technology | PASS |

## Findings and corrections in this run
1. **Focus indicator missing on inputs outside `.life`.** Date and number inputs had no focus ring on the profile and exam pages. Fixed: global `:focus-visible` rule in `life.css`. Verified after the fix.
2. **Journey stages showed "Verified" for user-typed dates** (Admit, Result). Changed to "Recorded by you" (state `recorded`). This matches the source: the user entered those dates, not an official source.
3. **Syllabus topic count was wrong.** The parser read column 4 (`variants_n`) as the topic count, so misc-services showed "2 topics published". Fixed by reading columns by header name. The source has **0 published topics for all 35 exams**.
4. **Weak assertion tightened.** The future-date check had accepted any non-empty text. It now requires the field error to name the date.

## Open items (not done)
- No real screen-reader test (NVDA, VoiceOver, TalkBack). The accessibility tree was inspected with Playwright `aria_snapshot` only.
- Native date control focus: Chrome's own ring cannot be verified from the DOM. Needs a visual check on real devices.
- Manual keyboard-only pass by a person: not done.
- Zoom to 200% / reflow at 320 CSS px: not tested.
- Reduced-motion and high-contrast modes: not tested.
