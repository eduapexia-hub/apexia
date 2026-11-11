/* Step 587 (Learn Phase 3, Maths Batch 2): DEEP lessons — Number System 5–8.
   Full Master Lesson Standard (§8). Every number hand-verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_NS2: Record<string, DeepLesson> = {
  "mathematics/number-system/factors-multiples-prime-factorisation-5": {
    key: "mathematics/number-system/factors-multiples-prime-factorisation-5",
    objectives: [
      "Break a positive integer greater than 1 into prime factors using a factor tree or ladder.",
      "Count the total number of factors from the exponents — without listing them.",
      "Use factorisation as the engine for HCF, LCM and simplification.",
    ],
    whyItMatters: "Prime factorisation is the X-ray of arithmetic: HCF–LCM, fraction simplification, square-root simplification and divisibility all read the same X-ray. Students who master this one skill find the next five chapters suddenly easy.",
    foundation: "In this lesson factors means positive integer factors. A factor divides a number exactly (the factors of 12 are 1, 2, 3, 4, 6, 12). Multiples include 0, 12, 24, 36, … . Each integer greater than 1 can be written as a product of primes; a prime itself has just one prime factor in this representation. The integer 1 has one positive factor but no prime factors.",
    steps: [
      { h: "Step 1 — The factor tree / ladder", body: "Split the number into any two factors, keep splitting composites until every branch ends in a prime. 360: 360 = 36 × 10 = (4 × 9) × (2 × 5) = (2×2 × 3×3) × (2×5). Collect: 360 = 2³ × 3² × 5. The ladder method (dividing by 2, 2, 2, 3, 3, 5) reaches the same bricks — use whichever you find faster." },
      { h: "Step 2 — Counting factors without listing", body: "For a positive integer n = pᵃ × qᵇ × rᶜ, where p, q, r are distinct primes, the number of positive factors is (a+1)(b+1)(c+1). Why +1? Each prime can be used 0, 1, 2 … up to its full power of times — that many choices. 36 = 2² × 3² → (2+1)(2+1) = 9 factors. Indeed: 1, 2, 3, 4, 6, 9, 12, 18, 36 — nine." },
      { h: "Step 3 — Perfect squares have ODD factor counts", body: "For positive integers, factors pair as d and n/d. A perfect square has one unpaired factor, its square root, so its number of positive factors is odd. Equivalently, all prime exponents are even. For example 36 has 9 positive factors. A positive non-square has an even number; 1 = 1² has one positive factor." },
      { h: "Step 4 — Why this runs HCF and LCM", body: "HCF takes the LOWEST power of each common prime; LCM takes the HIGHEST power of every prime present. For 36 (2²×3²) and 48 (2⁴×3): HCF = 2²×3 = 12, LCM = 2⁴×3² = 144. The next unit (HCF & LCM) is just this step wearing word-problem clothes." },
    ],
    visual: {
      title: "📊 See it: factor tree of 360",
      head: ["Split", "Keep splitting", "Prime bricks"],
      rows: [
        ["360 = 36 × 10", "36 = 4 × 9; 10 = 2 × 5", "—"],
        ["36 → 2 × 2 × 3 × 3", "4 = 2 × 2; 9 = 3 × 3", "2, 2, 3, 3"],
        ["Collect everything", "2 × 2 × 3 × 3 × 2 × 5", "360 = 2³ × 3² × 5"],
      ],
      note: "Number of factors of 360 = (3+1)(2+1)(1+1) = 24. Any order of splitting gives the same bricks — that uniqueness is the Fundamental Theorem of Arithmetic.",
    },
    examples: [
      { title: "Example 1 (easy) — Factorise", steps: ["Prime-factorise 84.", "84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7."], answer: "84 = 2² × 3 × 7" },
      { title: "Example 2 (medium) — Count factors", steps: ["How many factors does 72 have?", "72 = 2³ × 3² (8 × 9).", "(3+1)(2+1) = 12."], answer: "12 factors" },
      { title: "Example 3 (exam level) — HCF/LCM from bricks", steps: ["Find HCF and LCM of 36 and 48.", "36 = 2² × 3²; 48 = 2⁴ × 3.", "HCF = lowest powers: 2² × 3 = 12. LCM = highest powers: 2⁴ × 3² = 144.", "Sanity check: 36 × 48 = 1,728 = 12 × 144 ✔ (product = HCF × LCM for two numbers)."], answer: "HCF 12, LCM 144" },
    ],
    checks: [
      { q: "The prime factorisation of 84 is:", options: ["2 × 3 × 14", "2² × 3 × 7", "4 × 21", "2 × 6 × 7"], answer: 1, why: "84 = 2×42 = 2×2×21 = 2×2×3×7. Only this option uses primes alone (14, 21, 4 and 6 are composite)." },
      { q: "A number is 2³ × 5². How many factors does it have?", options: ["6", "10", "12", "30"], answer: 2, why: "(3+1)(2+1) = 12. Each prime can be used 0-to-full-power times, giving 4 and 3 choices." },
      { q: "Which number has an ODD number of factors?", options: ["24", "36", "48", "60"], answer: 1, why: "36 = 6² is a perfect square → (2+1)(2+1) = 9 factors, odd. Non-squares always have an even factor count." },
    ],
    misconceptions: [
      "Listing factors by hand for big numbers and missing pairs — factorise and use (a+1)(b+1)… instead.",
      "Stopping the tree at a composite branch (writing 360 = 36 × 10 as the 'factorisation'). Every branch must end prime.",
      "Thinking 1 is a prime brick. 1 never appears in prime factorisation.",
    ],
    memory: "🧠 Memory hook: 'Bricks first, then add-one-and-multiply.' Factorise into primes; factor count = product of (exponent + 1).",
    examLens: "WBPSC Clerkship 2023 Part I lists HCF and LCM in its arithmetic syllabus; prime factorisation is one way to calculate them. Factor-count relevance varies by exam and cycle. These are original examples and checks, not past questions.",
    recap: [
      "Every integer greater than 1 has a unique prime factorisation, apart from order; 1 has no prime factors.",
      "Factorisation: split until every branch is prime; collect as powers.",
      "Number of factors = (a+1)(b+1)(c+1)…; perfect squares have an odd count.",
      "HCF = lowest powers of common primes; LCM = highest powers of all primes.",
    ],
  },

  "mathematics/number-system/bodmas-the-rule-of-order-6": {
    key: "mathematics/number-system/bodmas-the-rule-of-order-6",
    objectives: [
      "Evaluate clearly grouped mixed expressions in the stated order.",
      "Handle 'of', brackets within brackets, and division–multiplication left-to-right correctly.",
      "Distinguish an exponent applied to a positive number from one applied to a bracketed negative number.",
    ],
    whyItMatters: "A shared order of operations helps people read a calculation consistently. Writing intermediate steps makes mistakes easier to spot.",
    foundation: "You need the four operations and one idea: an expression is a recipe, and the order of cooking matters. 3 + 4 × 2 is not '7 × 2'. Use the stated notation and grouping; conventions for ambiguous expressions can differ, so make the intended grouping explicit.",
    steps: [
      { h: "Step 1 — The order", body: "Resolve the innermost brackets first, regardless of bracket shape. Next evaluate powers. Then perform multiplication and division from left to right, followed by addition and subtraction from left to right. 'Of' can mean multiplication; its intended grouping may be ambiguous in an expression such as 16 ÷ 4 of 2. Avoid guessing: write 16 ÷ (4 × 2) = 2 or (16 ÷ 4) × 2 = 8 according to the intended grouping." },
      { h: "Powers and negative signs", body: "In standard mathematical notation, −3² means −(3²) = −9: the exponent applies to 3 before the leading minus. Brackets make the negative number the base: (−3)² = (−3) × (−3) = 9. Likewise, −2³ = −8 and (−2)³ = −8, but this agreement for an odd exponent does not make the groupings identical. Write the brackets when the base is negative." },
      { h: "Step 2 — Division and multiplication are EQUAL partners", body: "D and M have the same rank — go LEFT TO RIGHT. 6 ÷ 2 × 3 = 3 × 3 = 9 (not 6 ÷ 6 = 1). Same for addition and subtraction: 10 − 4 + 2 = 8 (left to right), not 4. This single rule kills the most common trap." },
      { h: "Step 3 — Worked discipline", body: "Rewrite the expression after each step, circling what you will do next. 12 + 6 ÷ 2 × 3 − 4: division first → 12 + 3 × 3 − 4; multiply → 12 + 9 − 4; left-to-right add/subtract → 17. Never do two steps in your head on paper-based exams — the options are built from skipped-step answers." },
      { h: "Step 4 — Brackets change everything", body: "4 × (6 − 2) + 10 ÷ 5: bracket first → 4 × 4 + 10 ÷ 5; then × and ÷ → 16 + 2 = 18. Compare 5 + 5 × 5 = 30 (multiply first) with (5 + 5) × 5 = 50 (bracket first). The bracket is the examiner's steering wheel." },
    ],
    visual: {
      title: "📊 See it: same numbers, different order, different answer",
      head: ["Expression", "Correct order", "Answer", "Trap answer"],
      rows: [
        ["5 + 5 × 5", "Multiply first: 5 + 25", "30", "50 (if you add first)"],
        ["6 ÷ 2 × 3", "Left to right: 3 × 3", "9", "1 (if you multiply first)"],
        ["16 ÷ (4 × 2)", "Bracket first: 16 ÷ 8", "2", "8 (if the bracket is ignored)"],
        ["10 − 4 + 2", "Left to right: 6 + 2", "8", "4 (if you add first)"],
      ],
      note: "The final column shows illustrative errors, not claims about past papers. Explicit brackets make intended grouping clear.",
    },
    examples: [
      { title: "Example 1 (easy) — Basic order", steps: ["Evaluate 8 + 4 × 3.", "Multiply first: 4 × 3 = 12.", "8 + 12 = 20."], answer: "20" },
      { title: "Example 2 (medium) — Full chain", steps: ["Evaluate 12 + 6 ÷ 2 × 3 − 4.", "÷ first: 6 ÷ 2 = 3 → 12 + 3 × 3 − 4.", "× next: 3 × 3 = 9 → 12 + 9 − 4.", "Left to right: 21 − 4 = 17."], answer: "17" },
      { title: "Example 3 (exam level) — 'Of' and brackets", steps: ["Evaluate ½ of 30 ÷ 5 + (8 − 3).", "Interpret ½ of 30 as (½ × 30) = 15. Bracket: (8 − 3) = 5.", "Expression becomes 15 ÷ 5 + 5 = 3 + 5 = 8."], answer: "8" },
    ],
    checks: [
      { q: "5 + 5 × 5 = ?", options: ["50", "30", "55", "25"], answer: 1, why: "Multiplication before addition: 5 + 25 = 30. (50 is the add-first trap.)" },
      { q: "6 ÷ 2 × 3 = ?", options: ["1", "4", "9", "12"], answer: 2, why: "Division and multiplication are equal rank — go left to right: 3 × 3 = 9." },
      { q: "4 × (6 − 2) + 10 ÷ 5 = ?", options: ["10.4", "18", "20", "14"], answer: 1, why: "Bracket: 4 × 4 + 10 ÷ 5 → 16 + 2 = 18." },
      { q: "Using standard exponent notation, what is −3²?", options: ["9", "−9", "−6", "6"], answer: 1, why: "The power applies to 3 before the leading minus: −(3²) = −9. Compare (−3)² = 9." },
      { q: "What is (−4)²?", options: ["−16", "8", "16", "−8"], answer: 2, why: "The brackets make −4 the base, so (−4)×(−4) = 16." },
    ],
    misconceptions: [
      "Doing multiplication strictly before division (the letters D and M mislead). They are equal — left to right.",
      "Treating an unbracketed use of 'of' as unambiguous. Clarify the intended grouping before calculating.",
      "Assuming addition must be done before subtraction. They have equal priority, so read left to right.",
    ],
    memory: "🧠 Memory hook: 'Brackets and powers; multiply-divide left to right; add-subtract left to right.' Make ambiguous grouping explicit.",
    examLens: "WBPSC Clerkship 2023 Part I lists simplification: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix). Historical evidence only; it does not establish later-cycle applicability or question frequency. Examples and checks are original, not past questions.",
    recap: [
      "Order: innermost brackets → powers → (÷, ×) left-to-right → (+, −) left-to-right.",
      "÷ and × are equal partners; + and − are equal partners.",
      "If 'of' makes the grouping unclear, use explicit brackets or check the question's defined convention.",
      "Rewrite the expression after every step; trap answers come from skipped steps.",
    ],
  },

  "mathematics/number-system/squares-cubes-their-roots-7": {
    key: "mathematics/number-system/squares-cubes-their-roots-7",
    objectives: [
      "Recall squares to 30 and cubes to 12 on sight, and produce near squares mentally.",
      "Find square roots and cube roots of perfect powers by factorisation and by last-digit logic.",
      "Use (a ± b)² to square two-digit numbers, and distinguish a principal root from the solutions of a square equation.",
    ],
    whyItMatters: "Squares and roots help with right triangles, mensuration and simplification. Understanding their meaning matters more than memorising a long list.",
    foundation: "A square is a number times itself (7² = 49). The symbol √49 denotes the nonnegative principal square root, 7; the equation x² = 49 has two real solutions, 7 and −7. Cubes and cube roots use three copies (5³ = 125, ∛125 = 5).",
    steps: [
      { h: "Foundation — Principal roots and equations", body: "For any real x, √(x²) = |x|, the distance of x from zero: √((-5)²) = √25 = 5, not −5. But solving x² = 25 asks for every number whose square is 25, so x = 5 or x = −5. For a positive real a, x² = a has two real solutions ±√a; for a = 0 there is one, x = 0; for a < 0 there is no real solution." },
      { h: "Step 1 — The must-know table", body: "Squares: 11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 19²=361, 20²=400, 25²=625, 30²=900. Cubes: 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 7³=343, 8³=512, 9³=729, 10³=1000, 11³=1331, 12³=1728. Learn in pairs (13² = 169 and 14² = 196 are digit-reversals — a gift for memory)." },
      { h: "Step 2 — Squaring near a round number", body: "(a − b)² = a² − 2ab + b². 19² = (20 − 1)² = 400 − 40 + 1 = 361. For 27², use the minus form again: (30 − 3)² = 900 − 180 + 9 = 729. The plus form is (a + b)² = a² + 2ab + b²; for example 21² = (20 + 1)² = 400 + 40 + 1 = 441. Numbers ending in 5: 45² — take tens digit 4, compute 4 × 5 = 20, append 25 → 2,025. Works for nonnegative integers ending in 5." },
      { h: "Step 3 — Square roots by factorisation", body: "√2,025: factorise 2025 = 3⁴ × 5², halve each exponent → 3² × 5 = 45. The unit digit helps too: integer squares have units digits only 0, 1, 4, 5, 6, 9 — never 2, 3, 7, 8. The number 1,444 ends in 4, so its integer square root must end in 2 or 8; 35² = 1,225 and 40² = 1,600 bracket it, and 38² = 1,444 ✔." },
      { h: "Step 4 — Cube roots by last digit", body: "For positive perfect cubes, unit digits pair uniquely — a cube ending in 7 has root ending in 3 (3³ = 27), ending in 8 → root ends 2, ending in 9 → root ends 9, ending in 1 → root ends 1. ∛1,728: ends in 8 → root ends in 2; magnitude between 10³ = 1,000 and 20³ = 8,000 → root is 12 ✔ (12³ = 1,728)." },
    ],
    visual: {
      title: "📊 See it: last-digit detective work for roots",
      head: ["Number", "Last digit says", "Size says", "Root"],
      rows: [
        ["√1,444", "Root ends in 2 or 8", "Between 35²=1,225 and 40²=1,600", "38"],
        ["√2,025", "Root ends in 5", "Between 40² and 50², ends in 5", "45"],
        ["∛1,728", "Root ends in 2 (from 8)", "Between 10³ and 20³", "12"],
        ["∛1,331", "Root ends in 1", "Between 10³ and 20³", "11"],
      ],
      note: "For these perfect integer powers, the last digit narrows candidates and size helps choose. Check the result by squaring or cubing.",
    },
    examples: [
      { title: "Example 1 (easy) — Square with (a − b)²", steps: ["Find 19².", "(20 − 1)² = 400 − 40 + 1 = 361."], answer: "361" },
      { title: "Example 2 (medium) — Ends-in-5 trick", steps: ["Find 45².", "Tens digit 4 → 4 × (4+1) = 20.", "Append 25 → 2,025."], answer: "2,025" },
      { title: "Example 3 (exam level) — Root by factorisation", steps: ["Find √1,444.", "1,444 = 4 × 361 = 2² × 19².", "√ = 2 × 19 = 38. Check: 38² = 1,444 ✔."], answer: "38" },
    ],
    checks: [
      { q: "45² = ?", options: ["2,025", "1,925", "2,125", "2,525"], answer: 0, why: "Ends-in-5 trick: 4 × 5 = 20, append 25 → 2,025." },
      { q: "√1,225 = ?", options: ["25", "35", "45", "55"], answer: 1, why: "Root ends in 5; 30² = 900, 40² = 1,600, and 35² = 1,225." },
      { q: "Which of these is a perfect cube?", options: ["1,331", "1,225", "1,444", "1,024"], answer: 0, why: "1,331 = 11³. (1,225 = 35², 1,444 = 38², 1,024 = 32².)" },
      { q: "What is √((−5)²)?", options: ["−5", "5", "25", "±5"], answer: 1, why: "(−5)² = 25, and √25 denotes its nonnegative principal root, 5. In general √(x²) = |x| for real x." },
      { q: "What are all real solutions of x² = 25?", options: ["5 only", "−5 only", "5 and −5", "25 and −25"], answer: 2, why: "Both 5² and (−5)² are 25; the equation has two solutions although √25 itself denotes 5." },
      { q: "How many real solutions does x² = 0 have?", options: ["None", "One", "Two", "Infinitely many"], answer: 1, why: "Only x = 0 works; +0 and −0 are the same number." },
    ],
    misconceptions: [
      "Expecting an integer square to have units digit 2, 3, 7 or 8 — impossible. This units-digit rule concerns integers, not arbitrary decimal squares.",
      "Confusing 27² (729) with 2.7² or (2×7)² — the square applies to the whole number.",
      "Thinking √a + √b = √(a+b). √9 + √16 = 3 + 4 = 7, but √25 = 5. Roots do not split over addition.",
    ],
    memory: "🧠 Memory hook: 'Integer squares have units digits 0-1-4-5-6-9; positive perfect cube roots read the last digit backwards.' Plus the …5 trick: multiply the tens by its successor and stick 25 behind.",
    examLens: "These are original examples and checks. Square and cube roots support several mathematics topics; verify the applicable official syllabus before assigning them to a particular exam.",
    recap: [
      "Know squares to 30, cubes to 12 — recognition is speed.",
      "Square near-round numbers with (a ± b)² = a² ± 2ab + b².",
      "Roots: last digit narrows, size decides; factorisation always verifies.",
      "Integer squares never have units digit 2, 3, 7 or 8.",
      "√(x²) = |x| for real x; an equation x² = a may have two, one or no real solutions.",
    ],
  },

  "mathematics/number-system/surds-indices-power-language-8": {
    key: "mathematics/number-system/surds-indices-power-language-8",
    objectives: [
      "Use the five index laws (multiply, divide, power-of-power, zero, negative) fluently.",
      "Simplify surds like √72 into 6√2 and compare surd sizes safely.",
      "Evaluate fractional indices such as 8^(2/3) by root-then-power.",
    ],
    whyItMatters: "Indices and surds are useful for expressing powers and exact root values, including some geometry calculations.",
    foundation: "a³ means a × a × a — the index counts copies. A surd is an irrational real root, such as √2. A root need not be a whole number to be rational: √(4/9) = 2/3, so it is not a surd. We use positive real bases for the general fractional-power rules below; division and negative powers also require a nonzero base.",
    steps: [
      { h: "Step 1 — The five index laws", body: "For integer exponents m and n, use a nonzero base whenever a division, zero power or negative power occurs. (1) aᵐ × aⁿ = aᵐ⁺ⁿ (copies join). (2) aᵐ ÷ aⁿ = aᵐ⁻ⁿ. (3) (aᵐ)ⁿ = aᵐⁿ. (4) a⁰ = 1 (any non-zero base). (5) a⁻ⁿ = 1/aⁿ. Also (ab)ⁿ = aⁿbⁿ. Example: 2³ × 2⁴ = 2⁷ = 128. (3²)³ = 3⁶ = 729 — note (aᵐ)ⁿ multiplies indices; it does not raise m to n." },
      { h: "Step 2 — Fractional indices are roots in disguise", body: "For a > 0, integers m and n > 0: a^(1/2) = √a, a^(1/3) = ∛a, and a^(m/n) = (ⁿ√a)ᵐ. More general negative-base cases need separate domain care. For 8^(2/3): cube-root first (∛8 = 2), then square → 4. Root-first keeps numbers small; power-first makes 64 and then asks for its cube root — same answer, harder road." },
      { h: "Step 3 — Simplifying surds", body: "Find the largest perfect-square factor: √72 = √(36 × 2) = 6√2. √48 = √(16 × 3) = 4√3. Add only LIKE surds: 3√2 + 5√2 = 8√2, but 3√2 + 5√3 cannot merge. For square-root simplification, look for a square factor inside the root." },
      { h: "Step 4 — Comparing and rationalising", body: "To compare these positive numbers √3 and ∛5, raise both to the LCM power 6 (raising positive numbers to a positive power preserves their order): (√3)⁶ = 3³ = 27; (∛5)⁶ = 5² = 25 → √3 is bigger. Rationalising: 1/√2 = √2/2 (multiply top and bottom by √2) — this is an equivalent form, often requested by a question; the original 1/√2 is also mathematically valid." },
    ],
    visual: {
      title: "📊 See it: the index laws on one base (base 2)",
      head: ["Law", "Example", "Result"],
      rows: [
        ["aᵐ × aⁿ = aᵐ⁺ⁿ", "2³ × 2⁴", "2⁷ = 128"],
        ["aᵐ ÷ aⁿ = aᵐ⁻ⁿ", "2⁷ ÷ 2⁴", "2³ = 8"],
        ["(aᵐ)ⁿ = aᵐⁿ", "(2³)²", "2⁶ = 64"],
        ["a⁰ = 1; a⁻ⁿ = 1/aⁿ", "2⁰ ; 2⁻³", "1 ; 1/8"],
        ["a^(m/n) = (ⁿ√a)ᵐ", "8^(2/3)", "(∛8)² = 4"],
      ],
      note: "One warning glows through the table: indices ADD for multiplication of powers but MULTIPLY for power-of-a-power. Confusing these two is the examiner's favourite trap.",
    },
    examples: [
      { title: "Example 1 (easy) — Law drill", steps: ["Simplify (3²)³.", "Power of a power: multiply indices → 3⁶.", "3⁶ = 729."], answer: "729" },
      { title: "Example 2 (medium) — Surd simplification", steps: ["Simplify √72.", "Largest square factor of 72 is 36.", "√(36 × 2) = 6√2."], answer: "6√2" },
      { title: "Example 3 (exam level) — Mixed laws", steps: ["Evaluate 8^(2/3) + 2⁻³ × 2⁵.", "8^(2/3) = (∛8)² = 2² = 4.", "2⁻³ × 2⁵ = 2² = 4.", "Total = 4 + 4 = 8."], answer: "8" },
    ],
    checks: [
      { q: "(3²)³ = ?", options: ["3⁵ = 243", "3⁶ = 729", "3⁸ = 6,561", "27"], answer: 1, why: "Power of a power: multiply the indices, 2 × 3 = 6, so 3⁶ = 729. Adding indices (3⁵) or towering them (3⁸) are the two standard traps." },
      { q: "√48 in simplest surd form is:", options: ["4√3", "2√12", "3√4", "48"], answer: 0, why: "48 = 16 × 3, and √16 = 4, so √48 = 4√3. (2√12 is not fully simplified.)" },
      { q: "8^(2/3) = ?", options: ["2", "4", "16", "64/3"], answer: 1, why: "Root first: ∛8 = 2; then square: 2² = 4." },
    ],
    misconceptions: [
      "Reading (aᵐ)ⁿ as a^(mⁿ): (3²)³ is 3⁶ = 729, not 3⁸. Indices multiply here; they never become towers unless written as one.",
      "Adding unlike surds (√2 + √3 = √5 — false: 1.41 + 1.73 = 3.14, but √5 ≈ 2.24).",
      "Leaving 2√12 'simplified' — a surd is simple only when no square factor remains inside.",
    ],
    memory: "🧠 Memory hook: 'Join adds, split subtracts, stack multiplies.' And 'root first, power second' for fractional indices.",
    examLens: "These are original examples and checks. Verify the current official syllabus for a particular exam before treating indices or surds as a separately named requirement.",
    recap: [
      "aᵐ×aⁿ = aᵐ⁺ⁿ · aᵐ÷aⁿ = aᵐ⁻ⁿ · (aᵐ)ⁿ = aᵐⁿ · a⁰ = 1 · a⁻ⁿ = 1/aⁿ.",
      "a^(m/n): root first, then power — 8^(2/3) = 4.",
      "Simplify surds by extracting the largest square factor; add only like surds.",
      "For positive roots, compare by raising both to the LCM of the root orders.",
    ],
  },
};
