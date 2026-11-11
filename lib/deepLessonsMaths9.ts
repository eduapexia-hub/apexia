/* Step 594 (Learn Phase 3, Maths Batch 9): DEEP lessons — Simple & Compound Interest unit (3/3).
   Full Master Lesson Standard (§8). Every number hand-verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_INT: Record<string, DeepLesson> = {
  "mathematics/interest-world/simple-interest-straight-line-money-1": {
    key: "mathematics/interest-world/simple-interest-straight-line-money-1",
    objectives: [
      "Use SI = PRT/100 in all four directions — find interest, principal, rate or time.",
      "Convert months to years before touching the formula.",
      "Find doubling time at SI (100/R years) and the principal behind a given interest.",
    ],
    whyItMatters: "Bank posters, post-office schemes and every loan conversation in daily life start here. In WB papers SI is the warm-up act for Compound Interest — and a standalone family where one formula, honestly understood, answers everything.",
    foundation: "You need percentages (rate means rupees per ₹100 per year) and Percentage World multipliers. One new idea: interest is rent paid for using money. At simple interest the rent is calculated on the ORIGINAL principal (P) every single year — it never grows, which is why SI graphs are straight lines.",
    steps: [
      { h: "Step 1 — One formula, four unknowns", body: "SI = P × R × T ÷ 100, where R is % per year and T is in YEARS. ₹5,000 at 8% for 3 years: SI = 5,000 × 8 × 3 ÷ 100 = ₹1,200; Amount = P + SI = ₹6,200. Any one unknown can hide: P = SI × 100 ÷ (R × T). If SI ₹1,200 came at 8% over 3 years, P = 1,200 × 100 ÷ 24 = ₹5,000. Rearrange first, substitute second." },
      { h: "Step 2 — Time must be in years", body: "Months become fractions: 8 months = 8/12 year. SI on ₹6,000 at 10% for 8 months = 6,000 × 10 × (8/12) ÷ 100 = ₹400. Forgetting this conversion is the single most common SI error — the examiner always plants the whole-year answer (₹600) beside the correct one. Convert first, always." },
      { h: "Step 3 — Doubling and 'becomes n times'", body: "Money doubles when SI = P itself. P × R × T ÷ 100 = P → T = 100 ÷ R years. At 8%: 12.5 years. Becoming 3 times needs SI = 2P, so T = 200 ÷ R. The principal cancels — doubling time depends only on the rate. Same skeleton: 'in how many years will it double/triple at r%?' → (n − 1) × 100 ÷ R." },
      { h: "Step 4 — Rate as a fraction (speed habit)", body: "5% = 1/20, 12.5% = 1/8, 6.25% = 1/16, 8⅓% = 1/12. ₹4,800 at 12.5% for 2 years: yearly interest = 4,800 ÷ 8 = ₹600, two years ₹1,200 — no calculator. Examiners choose these rates precisely because fraction thinkers finish first. Keep the conversion table in your wrist." },
    ],
    visual: {
      title: "📊 See it: SI grows in a straight line (₹5,000 at 8%)",
      head: ["Year", "Interest that year", "Total SI", "Amount"],
      rows: [
        ["1", "₹400", "₹400", "₹5,400"],
        ["2", "₹400", "₹800", "₹5,800"],
        ["3", "₹400", "₹1,200", "₹6,200"],
        ["Every year", "Same ₹400 (8% of ORIGINAL 5,000)", "Adds evenly", "Straight line"],
      ],
      note: "The interest never changes because the base never changes. Next lesson, compound interest breaks this line upward — that difference is the entire point.",
    },
    examples: [
      { title: "Example 1 (easy) — Direct SI", steps: ["Find SI on ₹5,000 at 8% per year for 3 years.", "SI = 5,000 × 8 × 3 ÷ 100 = ₹1,200.", "Amount = 5,000 + 1,200 = ₹6,200."], answer: "SI ₹1,200; Amount ₹6,200" },
      { title: "Example 2 (medium) — Months converted", steps: ["SI on ₹6,000 at 10% for 8 months.", "T = 8/12 year. SI = 6,000 × 10 × (8/12) ÷ 100.", "= ₹400 (the unconverted ₹600 is the trap answer)."], answer: "₹400" },
      { title: "Example 3 (exam level) — Doubling time", steps: ["In how many years will a sum double itself at 8% simple interest?", "Doubling needs SI = P: T = 100 ÷ R.", "T = 100 ÷ 8 = 12.5 years — independent of the amount invested."], answer: "12.5 years" },
    ],
    checks: [
      { q: "The simple interest on ₹5,000 at 8% per annum for 3 years is:", options: ["₹1,200", "₹400", "₹6,200", "₹1,000"], answer: 0, why: "SI = 5,000 × 8 × 3 ÷ 100 = ₹1,200. (₹6,200 is the amount; ₹400 is one year's interest.)" },
      { q: "A sum of money doubles itself in how many years at 8% simple interest?", options: ["10 years", "12.5 years", "8 years", "20 years"], answer: 1, why: "Doubling time at SI = 100 ÷ R = 100 ÷ 8 = 12.5 years." },
      { q: "The simple interest on ₹6,000 at 10% per annum for 8 months is:", options: ["₹600", "₹480", "₹400", "₹800"], answer: 2, why: "Convert first: T = 8/12 year. SI = 6,000 × 10 × (8/12) ÷ 100 = ₹400." },
    ],
    misconceptions: [
      "Leaving months as years (8 months used as T = 8). Convert to years before substituting — always.",
      "Answering with the Amount when SI was asked, or vice versa. Amount = P + SI; read the question's last word.",
      "Thinking a bigger principal doubles faster. At SI, doubling time = 100/R — the principal cancels completely.",
    ],
    memory: "🧠 Memory hook: 'Same rent on the same house.' SI charges the original principal every year; double in 100-over-R years.",
    examLens: "SI is 🔴 MUST-DO in Apexia's mapping within the Interest unit for every profile. Direct and reverse forms dominate foundation papers; doubling-time and month-conversion forms are the step-ups. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "SI = PRT/100 on the ORIGINAL principal; Amount = P + SI.",
      "Months → years (÷12) before substituting.",
      "Any unknown: rearrange the one formula first.",
      "Doubling at SI takes 100/R years; n-times takes (n − 1) × 100/R.",
    ],
  },

  "mathematics/interest-world/compound-interest-interest-on-interest-2": {
    key: "mathematics/interest-world/compound-interest-interest-on-interest-2",
    objectives: [
      "Compute CI with Amount = P(1 + R/100)^T and CI = Amount − P.",
      "Adjust rate and periods for half-yearly and quarterly compounding.",
      "Use the 2-year CI − SI gap, P(R/100)², and read time off amount ratios.",
    ],
    whyItMatters: "This is how money actually snowballs — bank deposits, loans and population growth all compound. CI separates toppers in WB papers because the questions test whether you see growth multiplying, not whether you can push calculator buttons.",
    foundation: "You need SI (last lesson) and percentage multipliers: growing at 10% means ×1.10 each period. CI simply applies that multiplier repeatedly, and each year's interest is charged on the GROWN amount — interest itself starts earning interest. Year 1 of CI equals SI exactly; the gap opens from year 2.",
    steps: [
      { h: "Step 1 — The multiplier engine", body: "Amount = P × (1 + R/100)^T for yearly compounding. ₹10,000 at 10% for 2 years: 10,000 × 1.21 = ₹12,100, so CI = ₹2,100 against SI ₹2,000. Memorise the landing spots: 1.1² = 1.21, 1.1³ = 1.331, 1.05² = 1.1025. Reverse problems divide by the power: an amount of ₹12,100 at 10% came from 12,100 ÷ 1.21 = ₹10,000." },
      { h: "Step 2 — Half-yearly and quarterly: change BOTH", body: "Compounded half-yearly: rate becomes R/2 and periods become 2T. ₹10,000 at 10% per annum, half-yearly, for 1 year: 5% for 2 periods → 10,000 × 1.05² = ₹11,025, CI = ₹1,025 — slightly more than yearly ₹1,000 because interest starts earning sooner. Quarterly: R/4 and 4T. Changing only one of the two is the classic trap." },
      { h: "Step 3 — The CI − SI gap formulas", body: "For 2 years: CI − SI = P(R/100)². On ₹10,000 at 10%: 10,000 × 0.01 = ₹100 ✔ (matches 2,100 − 2,000). For 3 years: gap = P(R/100)² × (3 + R/100) = 10,000 × 0.01 × 3.1 = ₹310 (check: CI 3,310 − SI 3,000 ✔). When a question asks ONLY for the difference, these shortcuts skip the entire amount calculation." },
      { h: "Step 4 — Reading time off ratios", body: "If Amount ÷ P is a memorised power, time reads off directly: 12,100/10,000 = 1.21 = 1.1² → 2 years at 10%. Examiners build amounts from 1.21, 1.331 and 1.1025 precisely so that ratio-readers finish in seconds while others expand blindly." },
    ],
    visual: {
      title: "📊 See it: where CI leaves SI behind (₹10,000 at 10%)",
      head: ["Year", "SI total", "CI total", "Gap (interest on interest)"],
      rows: [
        ["1", "₹1,000", "₹1,000", "₹0 — identical first year"],
        ["2", "₹2,000", "₹2,100", "₹100 = 10,000 × (0.10)²"],
        ["3", "₹3,000", "₹3,310", "₹310 = gap formula (3 + 0.1) × ₹100"],
      ],
      note: "The gap is the interest earned BY interest. It starts at zero, then snowballs — the straight line vs the curve.",
    },
    examples: [
      { title: "Example 1 (easy) — Two-year CI", steps: ["CI on ₹10,000 at 10% per annum for 2 years.", "Amount = 10,000 × 1.1² = 10,000 × 1.21 = ₹12,100.", "CI = 12,100 − 10,000 = ₹2,100."], answer: "CI = ₹2,100 (Amount ₹12,100)" },
      { title: "Example 2 (medium) — Half-yearly compounding", steps: ["CI on ₹10,000 at 10% per annum compounded half-yearly for 1 year.", "Rate per period 5%, periods 2: Amount = 10,000 × 1.05² = ₹11,025.", "CI = ₹1,025 — ₹25 more than yearly compounding."], answer: "CI = ₹1,025" },
      { title: "Example 3 (exam level) — Gap shortcut", steps: ["Find CI − SI on ₹10,000 at 10% for 3 years, without full amounts.", "Gap = P(R/100)² × (3 + R/100) = 10,000 × 0.01 × 3.1.", "Gap = ₹310. (Full check: CI 3,310 − SI 3,000 ✔.)"], answer: "₹310" },
    ],
    checks: [
      { q: "The compound interest on ₹10,000 at 10% per annum for 2 years is:", options: ["₹2,000", "₹2,100", "₹2,200", "₹12,100"], answer: 1, why: "Amount = 10,000 × 1.21 = ₹12,100; CI = 12,100 − 10,000 = ₹2,100. (₹2,000 is the SI.)" },
      { q: "For 2 years, the difference between CI and SI on ₹10,000 at 10% is:", options: ["₹50", "₹100", "₹200", "₹210"], answer: 1, why: "CI − SI = P(R/100)² = 10,000 × (0.10)² = ₹100." },
      { q: "₹10,000 at 10% per annum compounded half-yearly becomes, after 1 year:", options: ["₹11,000", "₹11,025", "₹11,050", "₹11,100"], answer: 1, why: "Half-yearly: 5% × 2 periods. Amount = 10,000 × 1.05² = ₹11,025." },
    ],
    misconceptions: [
      "Changing only the rate (or only the periods) for half-yearly compounding. Both change: R/2 and 2T, together, every time.",
      "Reporting the Amount as the CI. CI = Amount − P; ₹12,100 will sit in the options waiting for you.",
      "Expanding year-by-year for difference-only questions. The gap formulas P(R/100)² (and ×(3 + R/100) for 3 years) answer directly.",
    ],
    memory: "🧠 Memory hook: 'Interest on interest, gap is P-r-squared.' Halve the rate, double the periods — change both or fail.",
    examLens: "CI is the advanced half of a MUST-DO Interest unit in Apexia's mapping. Two-year forms everywhere; half-yearly adjustments and CI−SI gaps are the Clerkship/WBCS separators. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Amount = P(1 + R/100)^T; CI = Amount − P. Year 1 equals SI.",
      "Half-yearly: R/2 and 2T. Quarterly: R/4 and 4T — change both.",
      "Gaps: 2 yrs P(R/100)²; 3 yrs × (3 + R/100).",
      "Read time from Amount ÷ P (1.21 → 2 years at 10%).",
    ],
  },

  "mathematics/interest-world/instalments-growth-patterns-si-ci-3": {
    key: "mathematics/interest-world/instalments-growth-patterns-si-ci-3",
    objectives: [
      "Split a loan into equal CI instalments using present value: each payment discounted back.",
      "Apply the CI engine to population growth and depreciation costumes.",
      "Use the SI instalment formula for a debt due in the future, without mixing methods.",
    ],
    whyItMatters: "Instalments, population growth and machine depreciation are the grown-up costumes of interest — EMI culture, census questions and asset values. They look unrelated until you see one engine underneath: money (or people, or value) multiplying period by period.",
    foundation: "You need SI and CI from this unit, and reverse-multiplier thinking from Percentage World: a future rupee is worth less today, so bringing it back means DIVIDING by (1 + R/100)^t. That single move — discounting — is the soul of instalment problems.",
    steps: [
      { h: "Step 1 — Present value: the instalment idea", body: "An instalment of ₹X paid t years from now is worth X ÷ (1 + R/100)^t today, because today's smaller sum would grow into X. A loan is cleared when the present values of all instalments add up to the loan. This is not a formula to memorise — it is the reverse-multiplier habit wearing a suit." },
      { h: "Step 2 — Equal CI instalments, worked clean", body: "Loan ₹21,000 at 10% CI, repaid in 2 equal yearly instalments of ₹X. PV of first: X ÷ 1.1; of second: X ÷ 1.21. Try X = ₹12,100: 12,100 ÷ 1.1 = ₹11,000 and 12,100 ÷ 1.21 = ₹10,000 — sum ₹21,000 exactly ✔. So each instalment is ₹12,100. In the exam, set up X(1/1.1 + 1/1.21) = loan and solve; examiners choose numbers that resolve this cleanly." },
      { h: "Step 3 — SI instalments (debt due in future)", body: "Under SI the story differs: a debt of ₹A due in t years is discharged by equal annual instalments x where early payments earn SI until the due date. Formula: x = 100A ÷ [100t + R·t(t − 1)/2]. Debt ₹4,620 due in 2 years at 10%: x = 4,62,000 ÷ (200 + 10) = ₹2,200. Verify honestly: first ₹2,200 (paid after year 1) grows one year at SI to ₹2,420; plus final ₹2,200 = ₹4,620 ✔. Never carry the CI method into an SI question — read the interest word first." },
      { h: "Step 4 — Growth costumes run on the CI engine", body: "Population 20,000 growing 10% yearly for 2 years: 20,000 × 1.21 = 24,200 — identical maths to compound interest, people instead of rupees. Depreciation reverses the sign: value × (1 − R/100)^t. Tree value, bacteria, machine value — name the engine (SI line or CI curve), choose plus or minus, and the costume falls off." },
    ],
    visual: {
      title: "📊 See it: one loan, two instalments, present values (₹21,000 at 10% CI)",
      head: ["Instalment", "Paid at", "Present value today", "Why"],
      rows: [
        ["₹12,100", "End of year 1", "12,100 ÷ 1.1 = ₹11,000", "Grows 1 year to 12,100"],
        ["₹12,100", "End of year 2", "12,100 ÷ 1.21 = ₹10,000", "Grows 2 years to 12,100"],
        ["Total", "—", "₹21,000", "Exactly the loan ✔"],
      ],
      note: "Equal instalments are NOT loan ÷ years (₹10,500) — later payments must be bigger in face value because early money works longer.",
    },
    examples: [
      { title: "Example 1 (easy) — Population growth", steps: ["A town of 20,000 grows 10% per year. Population after 2 years?", "CI engine: 20,000 × 1.1² = 20,000 × 1.21.", "= 24,200 people."], answer: "24,200" },
      { title: "Example 2 (medium) — Equal CI instalments", steps: ["A loan of ₹21,000 at 10% CI is repaid in 2 equal yearly instalments. Find each.", "Let each be X: X/1.1 + X/1.21 = 21,000.", "X = ₹12,100 (PVs ₹11,000 + ₹10,000 = ₹21,000 ✔)."], answer: "₹12,100 per year" },
      { title: "Example 3 (exam level) — SI instalment", steps: ["A debt of ₹4,620 is due in 2 years. At 10% SI, what equal annual instalment discharges it?", "x = 100 × 4,620 ÷ [100 × 2 + 10 × 2 × 1/2] = 4,62,000 ÷ 210.", "x = ₹2,200. Verify: 2,200 grows 1 yr → 2,420; + 2,200 = 4,620 ✔."], answer: "₹2,200 per year" },
    ],
    checks: [
      { q: "A loan of ₹21,000 at 10% compound interest is repaid in 2 equal yearly instalments. Each instalment is:", options: ["₹11,000", "₹12,100", "₹10,500", "₹12,000"], answer: 1, why: "Present values must total the loan: 12,100/1.1 + 12,100/1.21 = 11,000 + 10,000 = ₹21,000. (Loan ÷ 2 = ₹10,500 ignores interest.)" },
      { q: "A town's population is 20,000 and grows 10% per year. After 2 years it will be:", options: ["24,000", "24,200", "22,000", "24,400"], answer: 1, why: "Population compounds: 20,000 × 1.1² = 20,000 × 1.21 = 24,200. (Adding 10% twice on the original gives the trap 24,000.)" },
      { q: "A debt of ₹4,620 due in 2 years is discharged by equal annual instalments at 10% simple interest. Each instalment is:", options: ["₹2,000", "₹2,100", "₹2,200", "₹2,310"], answer: 2, why: "x = 100 × 4,620 ÷ (200 + 10) = ₹2,200. Check: first instalment grows a year to ₹2,420; 2,420 + 2,200 = ₹4,620 ✔." },
    ],
    misconceptions: [
      "Dividing the loan by the number of years for CI instalments. Early payments are worth more; instalments must cover interest too.",
      "Using the CI present-value method on an SI instalment question (or the reverse). The word simple/compound chooses the method — read it first.",
      "Growing population by adding r% of the ORIGINAL each year. Growth compounds on the grown value: ×1.1, then ×1.1 again.",
    ],
    memory: "🧠 Memory hook: 'Bring every future rupee home by dividing.' PVs sum to the loan; populations are rupees that multiply.",
    examLens: "Instalments and growth patterns complete the MUST-DO Interest unit in Apexia's mapping. CI instalments are a recognised WBCS/Clerkship separator; population/depreciation forms appear at all levels. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Present value of an instalment = X ÷ (1 + R/100)^t; PVs sum to the loan.",
      "SI instalments: x = 100A ÷ [100t + Rt(t − 1)/2] — verify by growing early payments.",
      "Population and depreciation run on the CI engine with + or −.",
      "Read the interest word (simple vs compound) before choosing any method.",
    ],
  },
};
