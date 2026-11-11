/* Step 590 (Learn Phase 3, Maths Batch 5): DEEP lessons — Percentage World lessons 2–3.
   Percentage lessons 2–3; builder-led corrections in Step 612. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_PCT: Record<string, DeepLesson> = {
  "mathematics/percentage-world/election-marks-expenditure-patterns-2": {
    key: "mathematics/percentage-world/election-marks-expenditure-patterns-2",
    objectives: [
      "Solve election problems by identifying whether each percentage is of votes cast or valid votes.",
      "Find total (maximum) marks from a pass percentage and a 'fails by k marks' clue.",
      "Find the consumption cut that keeps expenditure unchanged after a price rise.",
    ],
    whyItMatters: "Percentages can compare votes, examination marks or household expenditure. Naming the quantity used as the base keeps each calculation meaningful.",
    foundation: "You need the pilot lesson's habits: name the base before computing, and think in multipliers (×1.10, ×0.90). Every costume below is just 'find the base, apply the percentage, compare' wearing a story.",
    steps: [
      { h: "Step 1 — Elections: identify the stated base", body: "Read the question: percentages may be of votes cast, valid votes, or another specified group; never assume. If winner and runner-up percentages use the same valid-vote base, margin = (winner% − runner-up%) of valid votes. Example: 10,000 valid votes, 55% versus 45% → margin 10% of 10,000 = 1,000 votes. If 10,000 votes were cast and 10% were invalid, there are 9,000 valid votes; use 9,000 only for percentages explicitly of valid votes. For 55% versus 45% of those valid votes, the margin is 900. If the question specifies percentages of votes cast, use 10,000 instead." },
      { h: "Step 2 — Marks: one maximum hides behind both clues", body: "Pass mark and the student's score are both percentages of the SAME maximum. 'Scores 180 and fails by 20' means pass mark = 180 + 20 = 200. If passing needs 40%, maximum = 200 ÷ 0.40 = 500. Harder form: 'scores 30% and fails by 30, pass mark is 40%' — write pass mark two ways: 30% of M + 30 = 40% of M, so 10% of M = 30 and M = 300. The percentage-point gap must be applied to M: (40 − 30)/100 × M = 30 marks. A percentage-point difference is not itself a number of marks." },
      { h: "Step 3 — Expenditure: cut consumption by r/(100 + r)", body: "For a positive initial price and consumption, if price rises r% (r > 0) and spending must stay flat: new price is (100 + r) for every old 100, so consumption must shrink to 100/(100 + r) of before — a cut of r/(100 + r) × 100%. Sugar up 25% → cut use by 25/125 = 20% (not 25%!). Price up 20% → cut 20/120 = 16⅔%. Twin rule for chained spending: spending 25% of income, then 20% of the REMAINDER, spends 0.25 + 0.20 × 0.75 = 40% overall — remainders multiply (×0.75 × 0.80 = ×0.60 left), adding 25% and 20% would ignore their different bases." },
    ],
    visual: {
      title: "📊 See it: the three skeletons side by side",
      head: ["Costume", "Base (denominator)", "One-line skeleton"],
      rows: [
        ["Election", "Read the stated base: cast or valid votes", "Margin = percentage-point difference × that shared base ÷ 100"],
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
      { q: "10,000 votes were cast, including 10% invalid. A receives 50% of votes cast and B receives 40% of votes cast. What is A's margin?", options: ["900", "1,000", "500", "100"], answer: 1, why: "Both percentages are explicitly of votes cast: (50 − 40)% of 10,000 = 1,000. The 9,000 valid-vote count is not the base of these given percentages." },
    ],
    misconceptions: [
      "Assuming every vote percentage uses valid votes. Read the stated denominator: cast votes and valid votes are different bases.",
      "'Fails by 20' read as 20%. It is 20 MARKS — add it to the score to get the pass mark, then divide by the pass percentage.",
      "Cutting consumption by the same 25% as the price rise: a 25% price increase requires a 20% consumption reduction. For positive r, the cut as a fraction is r/(100 + r); multiply by 100 to state the percentage.",
    ],
    memory: "🧠 Memory hook: 'Read the vote base. Marks share a maximum. Price up: cut fraction r/(100+r).'",
    examLens: "WBPSC Clerkship 2023 Part I lists percentage in arithmetic. This historical syllabus does not establish the frequency or specific election/marks/expenditure question types in any cycle. These examples and checks are original, not past questions.",
    recap: [
      "Elections: identify the stated common vote base; margin = percentage-point difference ÷ 100 × that base.",
      "Marks: pass mark = score ± gap; maximum = pass mark ÷ (pass%/100). A percentage-point gap times maximum ÷ 100 gives the mark gap.",
      "For r > 0 and positive starting price, consumption cut as a fraction is r/(100 + r); multiply by 100 to express it as a percentage.",
      "For these chained spends, multiply remainders (×0.75 then ×0.80 leaves ×0.60); the stated 25% and 20% have different bases.",
    ],
  },

  "mathematics/percentage-world/percentage-wbcs-level-patterns-3": {
    key: "mathematics/percentage-world/percentage-wbcs-level-patterns-3",
    objectives: [
      "Swap bases: if A is x% more than B, B is [100x/(100+x)]% less than A (for positive B and x ≥ 0).",
      "Combine successive discounts, noting when the sum overstates the net discount.",
      "Identify whether a problem involves successive changes, a base swap or a reverse calculation.",
    ],
    whyItMatters: "Comparing prices or incomes in both directions requires a change of base. The same multiplier idea helps explain discounts and depreciation.",
    foundation: "Everything here is the pilot lesson pushed harder: base first, multiplier second. If any pattern feels new, re-derive it on a base of 100 — never memorise a formula you cannot rebuild in ten seconds.",
    steps: [
      { h: "Step 1 — The base-swap mirror pair", body: "A earns 25% more than B: put positive B = 100, so A = 125. In reverse, the difference 25 is compared with A = 125: 25/125 × 100 = 20% less. In general, x% more becomes [100x/(100 + x)]% less for x ≥ 0. If A is x% less than positive B, the reverse is [100x/(100 − x)]% more, for 0 ≤ x < 100. The factor 100 converts a fraction to percent. At x = 0 both are 0%; at x = 100 in the less-than case, A = 0 and the reverse percentage relative to A is undefined." },
      { h: "Step 2 — Successive discounts use a changing base", body: "For two discounts d₁ and d₂ between 0% and 100%, the price multiplier is (1 − d₁/100)(1 − d₂/100). Subtract it from 1 and multiply by 100: net discount = d₁ + d₂ − d₁d₂/100. If either discount is zero, the net equals their sum; otherwise it is less. 20% then 10%: 20 + 10 − 2 = 28% net — on ₹1,000 the price is ₹720, not ₹700. 'Flat 50% + 40% extra off' = 50 + 40 − 20 = 70% off, not 90%. This is the same a + b + ab/100 rule from the pilot with both signs negative — one rule, many costumes." },
      { h: "Step 3 — Depreciation and reverse growth", body: "For fixed yearly depreciation 0 ≤ r ≤ 100 and nonnegative whole-number n, value after n years = P × (1 − r/100)ⁿ. A machine worth ₹20,000 losing 10% yearly is worth 20,000 × 0.81 = ₹16,200 after 2 years. Reverse: when the multiplier is nonzero, divide by (1 − r/100)ⁿ to recover the original (16,200 ÷ 0.81 = 20,000). Similarly, reverse population growth by dividing by its nonzero multiplier. At 100% depreciation after at least one year, the original cannot be determined from the zero final value alone." },
      { h: "Step 4 — Name it before you compute it", body: "Before touching numbers, label the question: SUCCESSIVE (two changes in a row), BASE-SWAP ('more than / less than' reversed), REVERSE (final given, original wanted), or SPLIT (income divided into expenditure % and savings). Then write the base and any constraints before selecting a method; some problems require several steps." },
      { h: "Step 5 — Income, spending and savings", body: "Savings = income − expenditure. If spending is 75% of income and savings are ₹2,000, the remaining 25% of income is ₹2,000. Divide by 0.25: income = ₹8,000; spending = ₹6,000. Check: 8,000 − 6,000 = 2,000. If savings percentage is zero, a zero saving alone cannot determine income; do not divide by zero." },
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
      { q: "A earns 10% more than B. B earns what percent less than A?", options: ["10%", "9 1/11%", "1/11%", "11%"], answer: 1, why: "Take B = 100 and A = 110. Difference = 10, so relative to A: (10/110) × 100 = 100/11% = 9 1/11%." },
    ],
    misconceptions: [
      "'A is 25% more than B, so B is 25% less than A.' Bases differ — the true reverse is 20%. The two statements use different bases.",
      "Adding successive discounts (20% + 10% = 30%). The second discount acts on the already-reduced price: net is 28%.",
      "Recovering an original by adding the percentage to the final value. Reverse by dividing by the multiplier only when it is nonzero.",
    ],
    memory: "🧠 Memory hook: 'Find the comparison base; multiply successive factors; reverse by dividing only if the factor is nonzero.'",
    examLens: "WBPSC Clerkship 2023 Part I lists percentage in arithmetic. The examples are original applications, not verified past questions or evidence of specific exam trends.",
    recap: [
      "For positive comparison bases: x% more ⇄ [100x/(100 + x)]% less (x ≥ 0); x% less ⇄ [100x/(100 − x)]% more (0 ≤ x < 100).",
      "For 0 ≤ d₁,d₂ ≤ 100, net discount is d₁ + d₂ − d₁d₂/100; it equals their sum if either discount is zero.",
      "Depreciation: × (1 − r/100)ⁿ forward; divide to reverse only when that factor is nonzero.",
      "Name the skeleton first — successive, base-swap, reverse, split — then compute.",
    ],
  },
};
