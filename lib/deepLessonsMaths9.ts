/* Step 594 (Learn Phase 3, Maths Batch 9): DEEP lessons — Simple & Compound Interest unit (3/3).
   Builder-led focused review in Step 616. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_INT: Record<string, DeepLesson> = {
  "mathematics/interest-world/simple-interest-straight-line-money-1": {
    key: "mathematics/interest-world/simple-interest-straight-line-money-1",
    objectives: [
      "Use SI = PRT/100 and rearrange it for principal, rate or time when the necessary denominator is nonzero.",
      "Convert months to years before touching the formula.",
      "Find doubling time at SI (100/R years) and the principal behind a given interest.",
    ],
    whyItMatters: "Simple interest models interest calculated on the original principal at a constant rate. Actual deposits and loans have their own terms, fees and compounding rules.",
    foundation: "Review percentages and multiplying fractions. Principal P is the original amount, and R% per year is the annual rate. In the simple-interest model, interest is calculated on the original principal at the stated constant rate, not added to the base for later interest.",
    steps: [
      { h: "Step 1 — One formula, four unknowns", body: "For constant simple interest, SI = P × R × T ÷ 100, where R is % per year and T is in YEARS. It comes from yearly interest P×R/100 multiplied by T. ₹5,000 at 8% for 3 years: SI = 5,000 × 8 × 3 ÷ 100 = ₹1,200; Amount = P + SI = ₹6,200. To find P, rearrange P = SI × 100 ÷ (R × T), provided R × T is nonzero. A zero denominator cannot determine the principal from SI alone. If SI ₹1,200 came at 8% over 3 years, P = 1,200 × 100 ÷ 24 = ₹5,000. Rearrange first, substitute second." },
      { h: "Step 2 — Time must be in years", body: "Months become fractions: 8 months = 8/12 year. SI on ₹6,000 at 10% for 8 months = 6,000 × 10 × (8/12) ÷ 100 = ₹400. For time expressed in days, use the day-count convention stated in the question or agreement; a year may be treated differently under different conventions. Do not assume 365 or 360 without context." },
      { h: "Step 3 — Doubling and 'becomes n times'", body: "For P > 0 and R > 0 under constant simple interest, money doubles when SI = P itself. P × R × T ÷ 100 = P → T = 100 ÷ R years. At 8%: 12.5 years. Becoming 3 times needs SI = 2P, so T = 200 ÷ R. The principal cancels under these assumptions. To become n times the original for n ≥ 1, T = (n − 1) × 100/R. At R = 0, a positive principal never doubles under this model; do not divide by zero." },
      { h: "Step 4 — Rate as a fraction (speed habit)", body: "5% = 1/20, 12.5% = 1/8, 6.25% = 1/16, 8⅓% = 1/12. ₹4,800 at 12.5% for 2 years: yearly interest = 4,800 ÷ 8 = ₹600, two years ₹1,200 — no calculator. These exact fractions can make the arithmetic easier. 8⅓% is exactly 1/12; 8.33% is only an approximation, not exactly 1/12." },
      { h: "Step 5 — Work backwards carefully", body: "When the interest I, principal P and time T are known, R = 100I/(P × T), provided P × T is nonzero. For P = ₹12,000, I = ₹1,200 and T = 2 years, R = 1,20,000/24,000 = 5% per year. Similarly T = 100I/(P × R) when P × R is nonzero. Check by putting the answer back into I = PRT/100. If the question gives the final amount instead of interest, first subtract the principal: I = amount − principal." },
      { h: "Step 6 — Zero does not identify an unknown", body: "Suppose P is positive, R = 0% and T = 2 years. Every positive principal gives I = 0, so knowing only these facts does not determine a unique principal. If the stated interest were ₹100 instead, no principal could satisfy the same zero-rate simple-interest model. A zero denominator is not an invitation to divide: check whether the data leave many possibilities or contradict the model." },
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
      note: "For this positive constant rate, yearly interest stays ₹400 because the base remains the original ₹5,000. The next lesson compares annual compounding.",
    },
    examples: [
      { title: "Example 1 (easy) — Direct SI", steps: ["Find SI on ₹5,000 at 8% per year for 3 years.", "SI = 5,000 × 8 × 3 ÷ 100 = ₹1,200.", "Amount = 5,000 + 1,200 = ₹6,200."], answer: "SI ₹1,200; Amount ₹6,200" },
      { title: "Example 2 (medium) — Months converted", steps: ["SI on ₹6,000 at 10% for 8 months.", "T = 8/12 year. SI = 6,000 × 10 × (8/12) ÷ 100.", "= ₹400 (the unconverted ₹600 is the trap answer)."], answer: "₹400" },
      { title: "Example 3 (exam level) — Doubling time", steps: ["In how many years will a sum double itself at 8% simple interest?", "Doubling needs SI = P: T = 100 ÷ R.", "T = 100 ÷ 8 = 12.5 years — independent of the amount invested."], answer: "12.5 years" },
      { title: "Example 4 — Find the rate from amount", steps: ["₹12,000 becomes ₹13,200 in 2 years under simple interest. Find the annual rate.","Interest = 13,200 − 12,000 = ₹1,200.","R = 100 × 1,200/(12,000 × 2) = 5% per year.","Check: 12,000 × 5 × 2/100 = ₹1,200."], answer: "5% per year" },
      { title: "Example 5 — Find the time", steps: ["₹5,000 earns ₹900 at 6% per year under simple interest.","One year's interest = 5,000 × 6/100 = ₹300.","₹900 is three yearly interest amounts, so time = 900/300 = 3 years."], answer: "3 years" },
    ],
    checks: [
      { q: "The simple interest on ₹5,000 at 8% per annum for 3 years is:", options: ["₹1,200", "₹400", "₹6,200", "₹1,000"], answer: 0, why: "SI = 5,000 × 8 × 3 ÷ 100 = ₹1,200. (₹6,200 is the amount; ₹400 is one year's interest.)" },
      { q: "A sum of money doubles itself in how many years at 8% simple interest?", options: ["10 years", "12.5 years", "8 years", "20 years"], answer: 1, why: "Doubling time at SI = 100 ÷ R = 100 ÷ 8 = 12.5 years." },
      { q: "The simple interest on ₹6,000 at 10% per annum for 8 months is:", options: ["₹600", "₹480", "₹400", "₹800"], answer: 2, why: "Convert first: T = 8/12 year. SI = 6,000 × 10 × (8/12) ÷ 100 = ₹400." },
      { q: "Under simple interest, can a positive principal double if the annual rate is 0%?", options: ["Yes, in 100 years", "No, interest remains zero", "Yes, in 1 year", "Yes, in zero years"], answer: 1, why: "At R = 0, simple interest PRT/100 stays zero for every finite time; the amount remains the principal." },
      { q: "₹12,000 becomes ₹13,200 in 2 years at simple interest. What is the annual rate?", options: ["2%", "5%", "10%", "11%"], answer: 1, why: "Interest = ₹1,200. Rate = 100 × 1,200/(12,000 × 2) = 5% per year." },
      { q: "₹5,000 earns ₹900 at 6% simple interest per year. How long did it take?", options: ["1 year", "2 years", "3 years", "6 years"], answer: 2, why: "Interest each year is ₹300; ₹900 ÷ ₹300 = 3 years." },
      { q: "A positive principal earns zero interest over 2 years at 0% simple interest. What can you conclude about the principal?", options: ["It must be ₹0", "It must be ₹100", "It is not uniquely determined", "No principal can satisfy the facts"], answer: 2, why: "Every positive principal produces zero simple interest at zero rate, so these facts do not specify a unique principal." },
      { q: "Can ₹100 interest be earned in 2 years at a 0% simple-interest rate?", options: ["Yes, on ₹1,000", "Yes, on ₹10,000", "No, the stated facts contradict the model", "Only if the principal is zero"], answer: 2, why: "At 0% the interest is zero for every principal under this model, so a positive interest contradicts the stated data." },
    ],
    misconceptions: [
      "Leaving months as years (8 months used as T = 8). Convert to years before substituting — always.",
      "Answering with the Amount when SI was asked, or vice versa. Amount = P + SI; read the question's last word.",
      "Thinking a bigger principal doubles faster. For positive principal and positive constant rate, the principal cancels when solving for doubling time.",
      "Dividing by a zero factor to find a rate, time or principal: the data may instead be non-unique or inconsistent.",
    ],
    memory: "🧠 Memory hook: 'Same rent on the same house.' SI uses the original principal every year; for positive principal and rate, doubling takes 100-over-R years.",
    examLens: "WBPSC Clerkship 2023 Part I explicitly lists simple interest: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix). This historical source does not establish later-cycle applicability, question frequency or every exam. Examples and checks are original, not past questions.",
    recap: [
      "SI = PRT/100 on the ORIGINAL principal; Amount = P + SI.",
      "Months → years (÷12) before substituting.",
      "Rearrange the formula for principal, rate or time only if its denominator is nonzero; with zero factors, check for non-unique or inconsistent data.",
      "For P > 0 and R > 0, doubling takes 100/R years; n-times (n ≥ 1) takes (n − 1) × 100/R.",
    ],
  },

  "mathematics/interest-world/compound-interest-interest-on-interest-2": {
    key: "mathematics/interest-world/compound-interest-interest-on-interest-2",
    objectives: [
      "Compute CI with Amount = P(1 + R/100)^T and CI = Amount − P.",
      "Adjust rate and periods for half-yearly and quarterly compounding.",
      "Use the 2-year CI − SI gap, P(R/100)², and read time off amount ratios.",
    ],
    whyItMatters: "Compound interest applies a periodic rate to the current balance under specified terms. The same multiplier pattern can model constant-rate population growth.",
    foundation: "Review simple interest and percentage multipliers. Compounding adds interest to the balance at each specified period; 10% per period means ×1.10 each period. With equal positive annual rates and annual compounding, first-year CI equals SI; a gap can arise later. Other compounding frequencies need their stated period rate.",
    steps: [
      { h: "Step 1 — The multiplier engine", body: "For a constant R% per year compounded annually, with T nonnegative whole years, Amount = P × (1 + R/100)^T. ₹10,000 at 10% for 2 years: 10,000 × 1.21 = ₹12,100, so CI = ₹2,100 against SI ₹2,000. Memorise the landing spots: 1.1² = 1.21, 1.1³ = 1.331, 1.05² = 1.1025. Reverse problems divide by the power: an amount of ₹12,100 at 10% came from 12,100 ÷ 1.21 = ₹10,000." },
      { h: "Step 2 — Half-yearly and quarterly: change BOTH", body: "For a nominal annual R% split equally into compounding periods, compounded half-yearly means rate R/2 per half-year and 2T complete periods. This assumes 2T is a whole number; it does not apply unchanged if R is an effective annual rate. ₹10,000 at 10% per annum, half-yearly, for 1 year: 5% for 2 periods → 10,000 × 1.05² = ₹11,025, CI = ₹1,025 — slightly more than yearly ₹1,000 because interest starts earning sooner. Quarterly: R/4 per period and 4T complete periods for the same nominal-rate convention. For incomplete periods, follow the question or contract; conventions differ. Changing only one of the two is the classic trap." },
      { h: "Step 3 — The CI − SI gap formulas", body: "For the same P and constant annual R, comparing annual compounding with SI over 2 whole years: CI − SI = P(R/100)². On ₹10,000 at 10%: 10,000 × 0.01 = ₹100 ✔ (matches 2,100 − 2,000). For 3 whole years with the same annual convention: gap = P(R/100)² × (3 + R/100) = 10,000 × 0.01 × 3.1 = ₹310 (check: CI 3,310 − SI 3,000 ✔). When a question asks ONLY for the difference, these shortcuts skip the entire amount calculation." },
      { h: "Step 4 — Reading time off ratios", body: "If Amount ÷ P is a memorised power, time reads off directly: 12,100/10,000 = 1.21 = 1.1² → 2 years at 10%. This works when the stated annual rate and period convention are known and the power identifies the time. At zero rate, an unchanged amount alone does not identify a unique time." },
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
      { title: "Example 1 (easy) — Two-year CI", steps: ["CI on ₹10,000 at 10% per annum compounded annually for 2 years.", "Amount = 10,000 × 1.1² = 10,000 × 1.21 = ₹12,100.", "CI = 12,100 − 10,000 = ₹2,100."], answer: "CI = ₹2,100 (Amount ₹12,100)" },
      { title: "Example 2 (medium) — Half-yearly compounding", steps: ["CI on ₹10,000 at a nominal 10% per annum compounded half-yearly for 1 year.", "Rate per period 5%, periods 2: Amount = 10,000 × 1.05² = ₹11,025.", "CI = ₹1,025 — ₹25 more than yearly compounding."], answer: "CI = ₹1,025" },
      { title: "Example 3 (exam level) — Gap shortcut", steps: ["Find CI − SI on ₹10,000 at 10% per annum for 3 years, with CI compounded annually.", "Gap = P(R/100)² × (3 + R/100) = 10,000 × 0.01 × 3.1.", "Gap = ₹310. (Full check: CI 3,310 − SI 3,000 ✔.)"], answer: "₹310" },
    ],
    checks: [
      { q: "The compound interest on ₹10,000 at 10% per annum compounded annually for 2 years is:", options: ["₹2,000", "₹2,100", "₹2,200", "₹12,100"], answer: 1, why: "Amount = 10,000 × 1.21 = ₹12,100; CI = 12,100 − 10,000 = ₹2,100. (₹2,000 is the SI.)" },
      { q: "For 2 years, the difference between annually compounded CI and SI on ₹10,000 at 10% per annum is:", options: ["₹50", "₹100", "₹200", "₹210"], answer: 1, why: "CI − SI = P(R/100)² = 10,000 × (0.10)² = ₹100." },
      { q: "₹10,000 at a nominal 10% per annum compounded half-yearly becomes, after 1 year:", options: ["₹11,000", "₹11,025", "₹11,050", "₹11,100"], answer: 1, why: "Half-yearly: 5% × 2 periods. Amount = 10,000 × 1.05² = ₹11,025." },
      { q: "For ₹10,000 at nominal 10% annually, what is the first-year interest if compounded half-yearly?", options: ["₹1,000", "₹1,025", "₹100", "₹1,100"], answer: 1, why: "Two 5% periods give 10,000 × 1.05² − 10,000 = ₹1,025. This is not the ₹1,000 of annual simple interest." },
    ],
    misconceptions: [
      "For a nominal annual rate divided equally into complete half-yearly periods, change both: R/2 per period and 2T periods. Other quoted-rate conventions need their own rules.",
      "Reporting the Amount as the CI. CI = Amount − P; ₹12,100 will sit in the options waiting for you.",
      "Expanding year-by-year for difference-only questions. The gap formulas P(R/100)² (and ×(3 + R/100) for 3 years) answer directly.",
    ],
    memory: "🧠 Memory hook: 'Interest on interest, gap is P-r-squared.' Halve the rate, double the periods — change both or fail.",
    examLens: "WBPSC Clerkship 2023 Part I explicitly lists simple interest, not compound interest by name. This CI lesson is supplementary until its relevance to the particular exam and cycle is verified. Examples and checks are original.",
    recap: [
      "For complete years at a fixed annual rate and annual compounding: Amount = P(1 + R/100)^T; CI = Amount − P. First-year CI equals SI under the same annual rate.",
      "For a nominal annual rate and complete periods: half-yearly R/2 and 2T; quarterly R/4 and 4T.",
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
    whyItMatters: "A stated interest model lets us compare cash flows paid at different times. Constant-rate growth and depreciation use similar multipliers, but real contracts and populations can follow different rules.",
    foundation: "Review SI, CI and reverse multipliers. In the positive, fixed-rate compound model here, present value is found by reversing growth: divide a future payment by (1 + R/100)^t. At zero interest there is no discount; different rates, timing or contract terms change the calculation.",
    steps: [
      { h: "Step 1 — Present value: the instalment idea", body: "For a fixed annual compound rate R ≥ 0, with payments at the ends of whole years and no fees or other cash flows, an instalment X at year t has present value X/(1+R/100)^t. The model equates the sum of payment present values to the initial loan. At R = 0 this present value equals X; timing and terms must be specified." },
      { h: "Step 2 — Equal CI instalments, worked clean", body: "Loan ₹21,000 at 10% per year compounded annually, repaid by two equal instalments ₹X at the ends of years 1 and 2, with no fees. PV of first: X ÷ 1.1; of second: X ÷ 1.21. Try X = ₹12,100: 12,100 ÷ 1.1 = ₹11,000 and 12,100 ÷ 1.21 = ₹10,000 — sum ₹21,000 exactly ✔. So each instalment is ₹12,100. To solve rather than guess: X × (10/11 + 100/121) = 21,000, so X × 210/121 = 21,000 and X = ₹12,100." },
      { h: "Step 3 — SI instalments (debt due in future)", body: "In this specific SI accumulation model, a debt A is due at the end of t whole years, t ≥ 1; equal instalments x are paid at each year-end, and each early payment earns simple interest at R% until that common due date. Their due-date values sum to x[t + (R/100)(0 + 1 + ... + t−1)] = A. Since the sum is t(t−1)/2, x = 100A/[100t + R·t(t−1)/2] when the denominator is nonzero. This is not a universal formula for every simple-interest loan repayment arrangement. Debt ₹4,620 due in 2 years at 10%: x = 4,62,000 ÷ (200 + 10) = ₹2,200. Verify honestly: first ₹2,200 (paid after year 1) grows one year at SI to ₹2,420; plus final ₹2,200 = ₹4,620 ✔. The question must specify the repayment and accumulation convention; a different SI loan agreement can give a different result." },
      { h: "Step 4 — Growth costumes run on the CI engine", body: "If the population follows a constant 10% annual growth model for 2 whole years, 20,000 becomes 20,000 × 1.21 = 24,200 — identical maths to compound interest, people instead of rupees. For a constant yearly depreciation rate 0 ≤ R ≤ 100 and whole years t, value follows P × (1 − R/100)^t. These are models, not guarantees that real populations or assets change at a fixed rate." },
    ],
    visual: {
      title: "📊 See it: one loan, two instalments, present values (₹21,000 at 10% CI)",
      head: ["Instalment", "Paid at", "Present value today", "Why"],
      rows: [
        ["₹12,100", "End of year 1", "12,100 ÷ 1.1 = ₹11,000", "Grows 1 year to 12,100"],
        ["₹12,100", "End of year 2", "12,100 ÷ 1.21 = ₹10,000", "Grows 2 years to 12,100"],
        ["Total", "—", "₹21,000", "Exactly the loan ✔"],
      ],
      note: "In this positive-interest example both instalments have the SAME face value, ₹12,100. The later one has a smaller present value; dividing the loan by two ignores interest. At zero interest, the equal payments would instead be ₹10,500 each.",
    },
    examples: [
      { title: "Example 1 (easy) — Population growth", steps: ["A town of 20,000 grows 10% per year. Population after 2 years?", "CI engine: 20,000 × 1.1² = 20,000 × 1.21.", "= 24,200 people."], answer: "24,200" },
      { title: "Example 2 (medium) — Equal CI instalments", steps: ["A ₹21,000 loan at 10% annually compounded is repaid in equal instalments at the ends of years 1 and 2, with no fees. Find each.", "Let each be X: X/1.1 + X/1.21 = 21,000.", "X = ₹12,100 (PVs ₹11,000 + ₹10,000 = ₹21,000 ✔)."], answer: "₹12,100 per year" },
      { title: "Example 3 (exam level) — SI instalment", steps: ["A debt of ₹4,620 is due at year 2; equal payments at each year-end accumulate at 10% simple interest until that date. Find each.", "x = 100 × 4,620 ÷ [100 × 2 + 10 × 2 × 1/2] = 4,62,000 ÷ 210.", "x = ₹2,200. Verify: 2,200 grows 1 yr → 2,420; + 2,200 = 4,620 ✔."], answer: "₹2,200 per year" },
    ],
    checks: [
      { q: "A ₹21,000 loan at 10% annual compound interest is repaid by equal payments at the ends of years 1 and 2, with no fees. Each payment is:", options: ["₹11,000", "₹12,100", "₹10,500", "₹12,000"], answer: 1, why: "Present values must total the loan: 12,100/1.1 + 12,100/1.21 = 11,000 + 10,000 = ₹21,000. (Loan ÷ 2 = ₹10,500 ignores interest.)" },
      { q: "A town's population is 20,000 and grows 10% per year. After 2 years it will be:", options: ["24,000", "24,200", "22,000", "24,400"], answer: 1, why: "Population compounds: 20,000 × 1.1² = 20,000 × 1.21 = 24,200. (Adding 10% twice on the original gives the trap 24,000.)" },
      { q: "A debt of ₹4,620 is due at year 2. Equal payments at each year-end accumulate at 10% simple interest until then. Each payment is:", options: ["₹2,000", "₹2,100", "₹2,200", "₹2,310"], answer: 2, why: "x = 100 × 4,620 ÷ (200 + 10) = ₹2,200. Check: first instalment grows a year to ₹2,420; 2,420 + 2,200 = ₹4,620 ✔." },
      { q: "A ₹21,000 loan carries 0% interest and is repaid by two equal payments at years 1 and 2, with no fees. Each payment is:", options: ["₹10,500", "₹12,100", "₹11,000", "₹21,000"], answer: 0, why: "At zero interest there is no time discount. Two equal payments total ₹21,000, so each is ₹10,500." },
    ],
    misconceptions: [
      "For the stated positive-interest compound example, dividing the loan by two ignores interest. At zero rate, equal end-of-year payments do equal the loan divided by two.",
      "Assuming the word simple interest alone determines every instalment method. Identify timing, due date, accumulation and repayment terms first.",
      "Growing population by adding r% of the ORIGINAL each year. Growth compounds on the grown value: ×1.1, then ×1.1 again.",
    ],
    memory: "🧠 Memory hook: 'Bring every future rupee home by dividing.' PVs sum to the loan; populations are rupees that multiply.",
    examLens: "WBPSC Clerkship 2023 Part I lists simple interest, but does not explicitly name compound instalments or this SI accumulation model. Treat these original examples as supplementary until relevance to a particular exam and cycle is verified.",
    recap: [
      "Under the stated fixed-rate, annual year-end, no-fee compound model, present values X ÷ (1 + R/100)^t sum to the initial loan.",
      "In the stated SI accumulation-to-due-date model, x = 100A ÷ [100t + Rt(t − 1)/2]; different arrangements need their own equations.",
      "Population and depreciation run on the CI engine with + or −.",
      "Read the rate, compounding period, payment timing and accumulation terms before choosing a method.",
    ],
  },
};
