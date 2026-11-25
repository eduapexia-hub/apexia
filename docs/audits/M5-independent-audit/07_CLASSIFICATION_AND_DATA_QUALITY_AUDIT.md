# 07 — Classification and Data Quality Audit

## 1. Verdict

The M5 classifier is a rule-based, explainable starting point with a fail-safe unclassified outcome. Its real-world accuracy is not established because the inspected evidence does not contain a sufficiently large, independently labelled and representative notice-title sample across source families and notice kinds.

## 2. Classification scope

The M5 baseline defines six kinds:
- application
- cancellation
- panel
- result
- admit card
- corrigendum

The classifier returns the selected kind and matched rule. Titles not covered by a rule remain unclassified. This is safer than guessing, but it does not by itself demonstrate accuracy.

## 3. Existing evidence

The M5 carry-forward record CF-M5-12 states:
- The initial suite had 17 tests.
- Only four real titles from one listing were used in the early real-title basis.
- A misspelling (“Pannel”) was found and handled.
- The classifier remained PARTIAL pending a labelled sample.

M5_DECISIONS.md records additional decisions:
- Bare category/menu labels such as “Recruitment” and “Circular Notices” are not classified.
- Tender, quotation, NIT, NIQ and expression-of-interest titles are not automatically treated as application/result/panel.
- “inviting application(s)” was added to the Application rule.
- A known ambiguity exists: “Amendment of Service Rules” may match the corrigendum rule because the rule includes generic “Amendment of/to/in …” wording.

The latest M5 test suite contains classification tests, but no independent multi-family ground-truth dataset with reviewer agreement and measured false-positive/false-negative results was established.

## 4. Evidence state by data-quality dimension

| Dimension | Current evidence | Assessment |
|---|---|---|
| Rule explainability | Matched rule returned | VERIFIED as implementation pattern |
| Unknown-title handling | unclassified state | VERIFIED as implementation pattern |
| Six-kind taxonomy | M5 baseline | VERIFIED as scope definition |
| Real-world accuracy | Four real titles in early sample | UNVERIFIED |
| False positives | Selected negative cases in tests | PARTIALLY VERIFIED |
| False negatives | No representative recall study | UNVERIFIED |
| Cross-family performance | No complete labelled sample | UNVERIFIED |
| Date extraction | Strict dd/mm/yyyy parsing and raw preservation in readers | PARTIALLY VERIFIED |
| Date semantics | WordPress source dates kept separate from application dates in profiles | PARTIALLY VERIFIED |
| Attachment resolution | REST/HTML tests and capture evidence | PARTIALLY VERIFIED |
| Stable identity | Some source-specific keys and duplicate rules | PARTIALLY VERIFIED |
| Amendment/cancellation lifecycle | Classification kind only; no complete lifecycle integration | UNVERIFIED |
| Raw evidence preservation | Captures and source_fields exist in reader objects | PARTIALLY VERIFIED |
| Provenance | Listing/source URL and capture records in contract | VERIFIED as in-memory design |

## 5. Extraction fidelity

The reader modules aim to preserve title, description and date labels with whitespace normalization only. Dates are parsed strictly; unparseable values remain raw and do not receive guessed ISO values. WordPress profiles distinguish publication dates from application dates. WBTIDCL evidence preserves invalid/reversed date labels with null ISO values; WBSWC Jobs dates are not interpreted as vacancy deadlines.

These are good data-integrity rules. They are verified for the relevant captured fixtures/tests, not for every official source.

## 6. Ground-truth requirements

A suitable labelled sample should include:
- Multiple technical families.
- All six kinds where source evidence exists.
- Negative examples: tenders, circulars, generic notices, third-party articles, historical result/panel lists.
- Misspellings and title variants.
- Corrigenda, amendments and cancellation notices.
- Ambiguous and unclassified examples.
- Original source URL and captured title.
- Independent expected label and reviewer.
- Disagreement resolution and date.

Measure precision, recall and confusion by class. Do not report an accuracy percentage unless the sample construction and labels are independently reviewable. Keep the unclassified outcome when evidence is ambiguous.

## 7. Stable identity and deduplication

The S3WaaS discovery code de-duplicates by attachment URL when present, otherwise by title/description/date tuple. WBCSC creates a source-specific key from serial text, date label, title and attachment URL. WordPress REST tests cover duplicate IDs. These are reader-level duplicate controls, not a complete cross-source canonical notice identity or lifecycle deduplication model.

Cross-authority reposts, republications, corrigenda and replacement notices require an approved canonical identity and lifecycle model in a later integration design.

## 8. Required acceptance criteria

1. Freeze a representative source-grounded title sample before tuning.
2. Record expected labels independently of parser output.
3. Have a second reviewer adjudicate ambiguous cases.
4. Report per-class precision/recall and confusion matrix.
5. Include false-positive and false-negative examples.
6. Preserve unclassified as a valid result.
7. Keep source text and provenance available for every labelled example.
8. Add regression tests only after labels are independently confirmed.

## 9. Conclusion

The current classifier is implemented and fixture-tested. It is not independently validated for production classification accuracy. No claim of reliable automatic notice-kind classification across the full source universe is supported.
