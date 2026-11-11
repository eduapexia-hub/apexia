/* Step 590 (Learn Phase 3, Maths Batch 5): DEEP lessons — Percentage World lessons 2–3.
   Completes the unit beside the Step-585 pilot. Full Master Lesson Standard (§8). Every number hand-verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_PCT: Record<string, DeepLesson> = {
  "mathematics/percentage-world/election-marks-expenditure-patterns-2": {
    key: "mathematics/percentage-world/election-marks-expenditure-patterns-2",
    objectives: [
      "Solve election problems: remove invalid votes first, then work only with valid votes.",
      "Find total (maximum) marks from a pass percentage and a 'fails by k marks' clue.",
      "Find the consumption cut that keeps expenditure unchanged after a price rise.",
    ],
    whyItMatters: "Elections, marks and household expenditure are the three costumes that carry a huge share of percentage MCQs in WB papers. Each has one skeleton. Learn the three skeletons here and a permanent question family becomes free marks.",
    foundation: "You need the pilot lesson's habits: name the base before computing, and think in multipliers (×1.10, ×0.90). Every costume below is just 'find the base, apply the percentage, compare' wearing a story.",
    steps: [
      { h: "Step 1 — Elections: valid votes are the only base", body: "First remove invalid/rejected votes — percentages of votes are ALWAYS of valid votes unless the question says otherwise. Then: winner's margin in votes = (winner% − loser%) × total valid votes. Example frame: 10,000 valid votes, winner 55%, loser 45% → margin = 10% of 10,000 = 1,000 votes. If total votes cast include 10% invalid, shrink the base first: 10,000 cast → 9,000 valid, and all later percentages act on 9,000." },
      { h: "Step 2 — Marks: one maximum hides behind both clues", body: "Pass mark and the student's score are both percentages of the SAME maximum. 'Scores 180 and fails by 20' means pass mark = 180 + 20 = 200. If passing needs 40%, maximum = 200 ÷ 0.40 = 500. Harder form: 'scores 30% and fails by 30, pass mark is 40%' — write pass mark two ways: 30% of M + 30 = 40% of M, so 10% of M = 30 and M = 300. The gap between the two percentages always equals the 'fails by' marks." },
      { h: "Step 3 — Expenditure: cut consumption by r/(100 + r)", body: "Price rises r% but spending must stay flat: new price is (100 + r) for every old 100, so consumption must shrink to 100/(100 + r) of before — a cut of r/(100 + r) × 100%. Sugar up 25% → cut use by 25/125 = 20% (not 25%!). Price up 20% → cut 20/120 = 16⅔%. Twin rule for chained spending: spending 25% of income, then 20% of the REMAINDER, spends 0.25 + 0.20 × 0.75 = 40% overall — remainders multiply (×0.75 × 0.80 = ×0.60 left), percentages never simply add." },
    ],
    visual: {
      title: "📊 See it: the three skeletons side by side",
      head: ["Costume", "Base (denominator)", "One-line skeleton"],
      rows: [
        ["Election", "Valid votes only (invalid removed first)", "Margin = (winner% − loser%) × valid votes"],
        ["Marks", "Maximum marks (same for both clues)", "Pass mark = scored ± gap; Maximum = pass mark ÷ pass%"],
        ["Expenditure", "Original price / original income", "Cut = r ÷ (100 + r); chained spends multiply remainders"],
      ],
      note: "When a story confuses you, draw the base as a bar of 100 boxes and mark what each percentage acts on. The costume falls off immediately.",
    },
    examples: [
      { title: "Example 1 (easy) — Election margin", steps: ["10,000 valid votes; winner gets 55%, loser 45%.", "Margin percentage = 55 − 45 = 10%.", "Margin in votes = 10% of 10,000 = 1,000 votes."], answer: "Winner wins by 1,000 votes" },
      { title: "Example 2 (medium) — Maximum marks", steps: ["A student scores 180 marks and fails by 20. Pass mark is 40%.", "Pass mark = 180 + 20 = 200.", "Maximum = 200 ÷ 0.40 = 500 marks."], answer: "Maximum marks = 500" },
      { title: "Example 3 (exam level) — Two-percentage marks + price cut", steps: ["Part A: a student scores 30% and fails by 30 marks; the pass mark is 40%. Find the maximum.", "40% − 30% = 10% of maximum = 30 marks → maximum = 300.", "Part B: rice price rises 20%; to keep spending unchanged, cut consumption by 20/120 = 16⅔%."], answer: "Maximum 300 marks; consumption cut 16⅔%" },
    ],
    checks: [
      { q: "In an election with 10,000 valid votes, the winner gets 55% and the loser 45%. The winning margin is:", options: ["550 votes", "1,000 votes", "450 votes", "55 votes"], answer: 1, why: "Margin = (55% − 45%) × 10,000 = 10% × 10,000 = 1,000 votes." },
      { q: "A student scores 180 marks and fails by 20 marks. The pass mark is 40% of the maximum. The maximum marks are:", options: ["450", "500", "400", "720"], answer: 1, why: "Pass mark = 180 + 20 = 200. Maximum = 200 ÷ 0.40 = 500." },
      { q: "The price of sugar rises by 25%. By what percent must a family cut consumption so that expenditure stays the same?", options: ["25%", "20%", "33⅓%", "15%"], answer: 1, why: "Cut = r/(100 + r) = 25/125 = 20%. Cutting 25% would overshoot and reduce spending." },
    ],
    misconceptions: [
      "Applying vote percentages to votes CAST when some are invalid. Invalid votes leave the story before any percentage is taken.",
      "'Fails by 20' read as 20%. It is 20 MARKS — add it to the score to get the pass mark, then divide by the pass percentage.",
      "Cutting consumption by the same 25% as the price rise. The cut acts on the new, bigger price — so it is always smaller: r/(100 + r).",
    ],
    memory: "🧠 Memory hook: 'Valid votes. Same maximum. Cut = r over 100-plus-r.' Three skeletons, three sentences.",
    examLens: "Apexia's mapping keeps Percentage 🔴 MUST-DO in every profile. Foundation papers favour the plain marks form; Clerkship/WBCS add invalid votes, two-percentage marks and the consumption-cut twin. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Elections: remove invalid votes first; margin = (winner% − loser%) × valid votes.",
      "Marks: pass mark = score ± gap; maximum = pass mark ÷ pass%. Percentage gap = 'fails by' marks.",
      "Price up r% with flat spending: cut consumption by r/(100 + r) — always less than r%.",
      "Chained spending multiplies remainders (×0.75 then ×0.80 leaves ×0.60), never adds.",
    ],
  },

  "mathematics/percentage-world/percentage-wbcs-level-patterns-3": {
    key: "mathematics/percentage-world/percentage-wbcs-level-patterns-3",
    objectives: [
      "Swap bases fluently: 'A is x% more than B' ⇄ 'B is x/(100+x)% less than A'.",
      "Combine successive discounts and spot why they never add up to their sum.",
      "Name the skeleton (successive, base-swap, reverse, depreciation) before computing — the WBCS speed skill.",
    ],
    whyItMatters: "At WBCS/Clerkship level, percentage questions stop being calculations and become pattern-recognition under time pressure. This lesson collects the advanced patterns in one place so the naming — and therefore the method — becomes instant.",
    foundation: "Everything here is the pilot lesson pushed harder: base first, multiplier second. If any pattern feels new, re-derive it on a base of 100 — never memorise a formula you cannot rebuild in ten seconds.",
    steps: [
      { h: "Step 1 — The base-swap mirror pair", body: "A earns 25% more than B: put B = 100, so A = 125. Now ask the reverse — B is what % less than A? The difference is still 25, but the base is now A = 125: 25/125 = 20% less. General pair: x% more ⇄ x/(100 + x) % less; x% less ⇄ x/(100 − x) % more. The two percentages are NEVER equal, because the 'than' quantity — the base — changed. In the hall, always divide by the quantity after the word 'than'." },
      { h: "Step 2 — Successive discounts never add", body: "Discounts d₁% then d₂% act on a shrinking price: net discount = d₁ + d₂ − d₁d₂/100. 20% then 10%: 20 + 10 − 2 = 28% net — on ₹1,000 the price is ₹720, not ₹700. 'Flat 50% + 40% extra off' = 50 + 40 − 20 = 70% off, not 90%. This is the same a + b + ab/100 rule from the pilot with both signs negative — one rule, many costumes." },
      { h: "Step 3 — Depreciation and reverse growth", body: "Depreciation: value after n years = P × (1 − r/100)ⁿ. A machine worth ₹20,000 losing 10% yearly is worth 20,000 × 0.81 = ₹16,200 after 2 years. Reverse: given the depreciated value, DIVIDE by (1 − r/100)ⁿ to recover the original (16,200 ÷ 0.81 = 20,000). Same skeleton as reverse population growth — divide by the multiplier, never add a percentage of the final value." },
      { h: "Step 4 — Name it before you compute it", body: "Before touching numbers, label the question: SUCCESSIVE (two changes in a row), BASE-SWAP ('more than / less than' reversed), REVERSE (final given, original wanted), or SPLIT (income divided into expenditure % and savings). Naming takes two seconds and selects the formula for you. Unnamed, every percentage question looks identical; named, each has exactly one move." },
    ],
    visual: {
      title: "📊 See it: the mirror pair on a base of 100",
      head: ["Statement", "On base 100", "Reverse statement (true twin)"],
      rows: [
        ["A is 25% more than B", "B = 100, A = 125", "B is 20% less than A (25 ÷ 125)"],
        ["A is 20% less than B", "B = 100, A = 80", "B is 25% more than A (20 ÷ 80)"],
        ["Price up 25%, spending flat", "Price 100 → 125", "Consumption cut 20% (25 ÷ 125)"],
      ],
      note: "Same mirror everywhere: the reverse percentage always divides the same difference by the NEW base. Learn this one table and three question families collapse into one.",
    },
    examples: [
      { title: "Example 1 (easy) — Base-swap", steps: ["A's income is 25% more than B's. By what percent is B's income less than A's?", "Set B = 100, so A = 125. Difference = 25.", "Base is now A: 25 ÷ 125 × 100 = 20%."], answer: "B earns 20% less than A" },
      { title: "Example 2 (medium) — Successive discounts", steps: ["A jacket marked ₹1,000 gets 20% off, then a further 10% off the reduced price.", "Net discount = 20 + 10 − (20×10)/100 = 28%.", "Price paid = 1,000 × 0.72 = ₹720 (sequential check: 800 → 720 ✔)."], answer: "₹720 (net 28% discount)" },
      { title: "Example 3 (exam level) — Depreciation reversed", steps: ["After 2 years of 10% yearly depreciation, a scooter is worth ₹16,200. What was its new price?", "Two years multiply value by 0.90 × 0.90 = 0.81.", "Original = 16,200 ÷ 0.81 = ₹20,000. Forward check: 20,000 → 18,000 → 16,200 ✔."], answer: "₹20,000 when new" },
    ],
    checks: [
      { q: "A's salary is 25% more than B's. B's salary is what percent less than A's?", options: ["25%", "20%", "33⅓%", "15%"], answer: 1, why: "B = 100, A = 125. Difference 25 on the new base 125: 25/125 = 20% less." },
      { q: "Successive discounts of 20% and 10% equal a single discount of:", options: ["30%", "28%", "25%", "32%"], answer: 1, why: "Net = 20 + 10 − (20 × 10)/100 = 30 − 2 = 28%. Discounts on a shrinking price never fully add." },
      { q: "A machine depreciates 10% per year. After 2 years it is worth ₹16,200. Its original value was:", options: ["₹19,440", "₹20,000", "₹18,000", "₹20,250"], answer: 1, why: "Original = 16,200 ÷ (0.9 × 0.9) = 16,200 ÷ 0.81 = ₹20,000. (Adding 10% twice to 16,200 is the trap.)" },
    ],
    misconceptions: [
      "'A is 25% more than B, so B is 25% less than A.' Bases differ — the true reverse is 20%. This is the single most repeated WBCS percentage trap.",
      "Adding successive discounts (20% + 10% = 30%). The second discount acts on the already-reduced price: net is 28%.",
      "Recovering an original by adding the percentage to the final value. Reverse problems always divide by the multiplier.",
    ],
    memory: "🧠 Memory hook: 'Divide by the THAN, never add discounts, divide to go back.' Three moves cover the whole advanced family.",
    examLens: "In Apexia's mapping this is the advanced layer of a MUST-DO unit: base-swap and successive-discount forms are classic WBCS/Clerkship separators, while foundation papers meet the same ideas in simpler dress. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "x% more ⇄ x/(100 + x)% less; x% less ⇄ x/(100 − x)% more. Always divide by the 'than' quantity.",
      "Successive discounts: d₁ + d₂ − d₁d₂/100 — always less than the sum.",
      "Depreciation: × (1 − r/100)ⁿ forward; divide by it to go back.",
      "Name the skeleton first — successive, base-swap, reverse, split — then compute.",
    ],
  },
};
