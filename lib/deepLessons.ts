/* Step 585 (Learn Directive §8): DEEP lessons — full Master-Lesson-Standard
   teaching for pilot topics, keyed "subject/chapter/lesson". All other
   lessons keep the standard reader until deepened in Phase 3 batches.
   Every number in every example and check below is hand-verified. */
import type { PracticeQ } from "./lessons";
import { DEEP_MATHS_NS } from "./deepLessonsMaths1";
import { DEEP_MATHS_NS2 } from "./deepLessonsMaths2";
import { DEEP_MATHS_NS3 } from "./deepLessonsMaths3";
import { DEEP_MATHS_HCFLCM } from "./deepLessonsMaths4";
import { DEEP_MATHS_PCT } from "./deepLessonsMaths5";
import { DEEP_MATHS_RATIO } from "./deepLessonsMaths6";
import { DEEP_MATHS_MIX } from "./deepLessonsMaths7";
import { DEEP_MATHS_PL } from "./deepLessonsMaths8";
import { DEEP_MATHS_INT } from "./deepLessonsMaths9";
import { DEEP_MATHS_TWS } from "./deepLessonsMaths10";
import { DEEP_MATHS_TWS2 } from "./deepLessonsMaths11";
import { DEEP_MATHS_AVG } from "./deepLessonsMaths12";
import { DEEP_MATHS_PROBABILITY } from "./deepLessonsMaths13";
import { DEEP_MATHS_MENSURATION } from "./deepLessonsMaths14";
import { DEEP_MATHS_MENSURATION2 } from "./deepLessonsMaths15";
import { DEEP_MATHS_SOLIDS_ALGEBRA } from "./deepLessonsMaths16";
import { DEEP_MATHS_SERIES_SETS } from "./deepLessonsMaths17";
import { DEEP_MATHS_LOGS } from "./deepLessonsMaths18";
import { DEEP_MATHS_COUNTING } from "./deepLessonsMaths19";
import { DEEP_MATHS_ANNUITY } from "./deepLessonsMaths20";
import { DEEP_MATHS_CONTINUOUS } from "./deepLessonsMaths21";
import { DEEP_MATHS_SINKING } from "./deepLessonsMaths22";
import { DEEP_MATHS_DEBENTURE } from "./deepLessonsMaths23";
import { DEEP_MATHS_DELAYED } from "./deepLessonsMaths24";
import { DEEP_MATHS_CORRELATION } from "./deepLessonsMaths25";
import { DEEP_MATHS_REGRESSION } from "./deepLessonsMaths26";
import { DEEP_MATHS_SIMPLIFY } from "./deepLessonsMaths27";
import { DEEP_MATHS_REMAINDERS } from "./deepLessonsMaths28";
import { DEEP_MATHS_STATISTICS } from "./deepLessonsMaths29";
import { DEEP_DATA_SUFFICIENCY } from "./deepLessonsDataSufficiency";
import { DEEP_REASONING_LOGIC } from "./deepLessonsReasoning1";

export interface DeepLesson {
  key: string;
  objectives: string[];
  whyItMatters: string;
  foundation: string;
  steps: { h: string; body: string }[];
  visual: { title: string; head: string[]; rows: string[][]; note: string };
  examples: { title: string; steps: string[]; answer: string }[];
  checks: PracticeQ[];
  misconceptions: string[];
  memory: string;
  examLens: string;
  recap: string[];
}

export const DEEP_LESSONS: Record<string, DeepLesson> = {
  "mathematics/percentage-world/percentage-change-population-growth-1": {
    key: "mathematics/percentage-world/percentage-change-population-growth-1",
    objectives: [
      "Find the percentage increase or decrease when the original value is positive.",
      "Grow or shrink a value step-by-step over 2–3 years (population, price, salary).",
      "Combine two successive percentage changes into one honest net change.",
      "Solve the reverse problem: find the original value from the final value.",
    ],
    whyItMatters: "Percentage change describes how a value changes relative to its starting amount. It supports topics such as price changes, profit and loss, and data interpretation.",
    foundation: "A percentage is a fraction out of 100: 10% means 10/100, so 10% of ₹80 is ₹8. In percentage change, the starting amount is the base: compare the change with that original amount. Here we use positive original values; a change from zero cannot be expressed as a percentage of zero.",
    steps: [
      { h: "Step 1 — The one master formula", body: "For a positive original value, percentage change = (Change ÷ Original) × 100. Increase: Change = New − Original. Decrease: Change = Original − New. The denominator is ALWAYS the original (starting) value — never the final one. Example in words: a shirt was ₹80, now ₹100. Change = 20, original = 80, so increase = 20/80 × 100 = 25%." },
      { h: "Step 2 — Think in multipliers, not percentages", body: "Increasing by 10% means the new value is 110% of the old = old × 1.10. Decreasing by 10% means new = old × 0.90. Once you think '× 1.10' instead of '+10%', every multi-year problem becomes simple multiplication. Growing 10% twice = × 1.10 × 1.10 = × 1.21, which is a 21% net rise — not 20%." },
      { h: "Step 3 — Successive changes (the a + b + ab/100 rule)", body: "For a positive original value, multiplying successive factors gives (1 + a/100)(1 + b/100) = 1 + (a + b)/100 + ab/10000. Subtract 1 and multiply by 100 to get net change = a + b + ab/100 percent. Use a minus sign for a fall. Rise 10%, then rise 10%: 10 + 10 + 100/100 = 21%. Rise 20%, then fall 20%: 20 − 20 + (20×−20)/100 = −4% — a net LOSS of 4%. For a positive starting value and 0 < x ≤ 100, an x% rise followed by an x% fall gives a loss of x²/100%; at x = 0 there is no loss." },
      { h: "Step 4 — Many years: growth and depreciation", body: "For a fixed r% each year and a nonnegative integer n, population after n years of growth is P × (1 + r/100)ⁿ. For yearly depreciation with 0 ≤ r ≤ 100, value is P × (1 − r/100)ⁿ. The power n simply means 'apply the multiplier once per year'. After 2 years at 10%, ₹10,000 becomes 10,000 × 1.1 × 1.1 = ₹12,100." },
      { h: "Step 5 — Reverse problems: find the original", body: "If the final value after a 25% rise is ₹500, the original is NOT 500 − 25% of 500. The final value is 125% of the original, so original = 500 ÷ 1.25 = ₹400. Divide by the multiplier when it is nonzero. At 100% depreciation the multiplier is zero, so the original cannot be recovered from a zero final value alone." },
    ],
    visual: {
      title: "📊 See it: ₹100 growing and shrinking by 10% twice",
      head: ["Path", "After 1st 10%", "After 2nd 10%", "Net change"],
      rows: [
        ["Rise, then rise", "₹110", "₹121", "+21% (not +20%)"],
        ["Rise, then fall", "₹110", "₹99", "−1% net loss (the x²/100 rule)"],
        ["Fall, then fall", "₹90", "₹81", "−19% (not −20%)"],
      ],
      note: "Read the middle row carefully: rise-then-fall of the SAME 10% ends at ₹99, a 1% loss (= 10²/100). The fall acts on ₹110, the rise acted on ₹100 — different bases, different rupee amounts.",
    },
    examples: [
      { title: "Example 1 (easy) — Percentage increase", steps: ["A worker's wage rises from ₹400 to ₹460 a day.", "Change = 460 − 400 = ₹60.", "Divide by the ORIGINAL: 60 ÷ 400 = 0.15.", "× 100 = 15%."], answer: "15% increase" },
      { title: "Example 2 (medium) — Population over 2 years", steps: ["Town population 20,000, growing 10% every year.", "After year 1: 20,000 × 1.10 = 22,000.", "After year 2: 22,000 × 1.10 = 24,200.", "Net rise = 4,200 on 20,000 = 21% (matches a + b + ab/100 = 10 + 10 + 1)."], answer: "24,200 people (net +21%)" },
      { title: "Example 3 (exam level) — Reverse + depreciation", steps: ["A scooter's value after 2 years of 10% yearly depreciation is ₹16,200. Find its price when new.", "Each year multiplies by 0.90, so two years multiply by 0.81.", "Original = 16,200 ÷ 0.81 = ₹20,000.", "Check forward: 20,000 × 0.9 = 18,000; × 0.9 = 16,200 ✔."], answer: "₹20,000 when new" },
    ],
    checks: [
      { q: "A price rises from ₹80 to ₹100. What is the percentage increase?", options: ["20%", "25%", "80%", "125%"], answer: 1, why: "Change = 20. Divide by the ORIGINAL 80: 20/80 × 100 = 25%. (Dividing by 100 gives the trap answer 20%.)" },
      { q: "₹200 grows by 10%, then by 10% again. Final value?", options: ["₹240", "₹242", "₹220", "₹244"], answer: 1, why: "200 × 1.10 = 220, then 220 × 1.10 = 242. Net +21%, not +20%." },
      { q: "After a 20% fall, a value is ₹640. What was the original?", options: ["₹768", "₹800", "₹820", "₹600"], answer: 1, why: "Final = 80% of original. Original = 640 ÷ 0.80 = ₹800. (Adding 20% of 640 is the trap.)" },
      { q: "₹100 rises by 10%, then falls by 10%. What is the final value?", options: ["₹100", "₹99", "₹98", "₹101"], answer: 1, why: "100 × 1.10 = 110; 110 × 0.90 = 99. The two changes act on different bases, giving a 1% net loss." },
      { q: "A positive starting value is reduced by 100% and becomes zero. Can its original value be recovered from this final value alone?", options: ["Yes, it was ₹100", "Yes, it was ₹0", "No, many positive originals give the same final value", "No, because 100% means half"], answer: 2, why: "Every positive original multiplied by zero becomes zero, so the final value alone does not identify the original." },
      { q: "A quantity increases from 0 to 5. What is the percentage increase relative to the original?", options: ["5%", "100%", "500%", "Undefined because the original is zero"], answer: 3, why: "The percentage-change formula divides by the original. Division by zero is undefined, though the absolute increase is 5." },
      { q: "A price starts at ₹100, rises 20%, then has no further change. What is its total percentage rise?", options: ["0%", "10%", "20%", "40%"], answer: 2, why: "The two multipliers are 1.20 and 1.00. The final value is ₹120, so the total rise is 20%. The signed changes happen to add when the second change is zero." },
    ],
    misconceptions: [
      "'20% up then 20% down brings me back.' No — it leaves a 4% loss, because the fall acts on the bigger risen value.",
      "'Percentage increase = change ÷ final value.' Never. The base is always the starting value.",
      "'Two 10% rises = 20%.' Two 10% rises = 21% because the second rise applies to a new base. In general use multipliers; signed changes can happen to add, for example when one change is zero.",
    ],
    memory: "🧠 Memory hook: 'Base first, multiplier second.' Name the base (the 'than' / starting value), turn the percent into a multiplier (rise 10% → ×1.10, fall 10% → ×0.90), then multiply or divide. Three moves, every question.",
    examLens: "The historical WBPSC Clerkship 2023 Part I arithmetic syllabus explicitly lists percentage: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix). This does not establish current-cycle applicability, question frequency, or every application. These examples and checks are original, not past questions.",
    recap: [
      "For a positive original value, % change = (change ÷ ORIGINAL) × 100. A zero starting value cannot be the denominator.",
      "Rise r% → multiply by (1 + r/100); fall r% → multiply by (1 − r/100).",
      "Successive signed a%, b%: net = a + b + ab/100. With 0 < x ≤ 100, x% up then down gives an x²/100% loss.",
      "Reverse problems divide by the nonzero multiplier; a zero multiplier cannot be reversed uniquely.",
    ],
  },
};

Object.assign(DEEP_LESSONS, DEEP_MATHS_NS, DEEP_MATHS_NS2, DEEP_MATHS_NS3, DEEP_MATHS_HCFLCM, DEEP_MATHS_PCT, DEEP_MATHS_RATIO, DEEP_MATHS_MIX, DEEP_MATHS_PL, DEEP_MATHS_INT, DEEP_MATHS_TWS, DEEP_MATHS_TWS2, DEEP_MATHS_AVG, DEEP_MATHS_PROBABILITY, DEEP_MATHS_MENSURATION, DEEP_MATHS_MENSURATION2, DEEP_MATHS_SOLIDS_ALGEBRA, DEEP_MATHS_SERIES_SETS, DEEP_MATHS_LOGS, DEEP_MATHS_COUNTING, DEEP_MATHS_ANNUITY, DEEP_MATHS_CONTINUOUS, DEEP_MATHS_SINKING, DEEP_MATHS_DEBENTURE, DEEP_MATHS_DELAYED, DEEP_MATHS_CORRELATION, DEEP_MATHS_REGRESSION, DEEP_MATHS_SIMPLIFY, DEEP_MATHS_REMAINDERS, DEEP_MATHS_STATISTICS, DEEP_DATA_SUFFICIENCY, DEEP_REASONING_LOGIC);

export function deepLessonFor(key: string): DeepLesson | undefined {
  return DEEP_LESSONS[key];
}
