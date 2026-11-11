/* Step 586 (Learn Phase 3, Maths Batch 1): DEEP lessons — Number System 1–4.
   Full Master Lesson Standard (§8). Every number hand-verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_NS: Record<string, DeepLesson> = {
  "mathematics/number-system/types-of-numbers-know-your-family-1": {
    key: "mathematics/number-system/types-of-numbers-know-your-family-1",
    objectives: [
      "Sort any whole number into its correct family: natural, whole, even, odd, prime, composite.",
      "Explain why 1 is neither prime nor composite, and why 2 is the only even prime.",
      "Count primes in a range quickly and spot twin primes and co-primes.",
    ],
    whyItMatters: "Every arithmetic chapter assumes you can recognise number types instantly. Divisibility, HCF–LCM, fractions and simplification all become slow and error-prone if 'prime', 'factor' and 'multiple' are fuzzy. WB papers test this directly at the foundation level and silently inside bigger problems at higher levels.",
    foundation: "You need only counting numbers to start: 1, 2, 3, 4 … Build the families one ring at a time, like circles inside circles. Every bigger family contains the smaller ones.",
    steps: [
      { h: "Step 1 — The two big families", body: "Natural numbers (N) = counting numbers: 1, 2, 3, 4 … Whole numbers (W) = naturals plus 0: 0, 1, 2, 3 … Integers add the negatives: … −2, −1, 0, 1, 2 … For WB arithmetic papers, almost everything lives inside natural and whole numbers." },
      { h: "Step 2 — Even and odd", body: "Even numbers end in 0, 2, 4, 6, 8 (exactly divisible by 2). Odd numbers end in 1, 3, 5, 7, 9. Two habits that pay forever: even + even = even, odd + odd = even, even × anything = even. Examiners hide these inside unit-digit and divisibility questions." },
      { h: "Step 3 — Prime and composite (the heart)", body: "A prime has EXACTLY two factors: 1 and itself. 7 is prime (1, 7). A composite has MORE than two factors: 6 is composite (1, 2, 3, 6). And 1? It has only ONE factor — so 1 is neither prime nor composite. This is the single most repeated trap in the whole topic. Primes up to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — ten of them. Note 2 is the only even prime; every other even number has 2 as a factor, so it is composite." },
      { h: "Step 4 — Special pairs examiners love", body: "Twin primes differ by 2: (3, 5), (5, 7), (11, 13), (17, 19). Co-prime (relatively prime) pairs share no factor except 1 — they need not be prime themselves: 8 and 9 are co-prime, both composite! Co-primes matter because fractions in lowest form and HCF = 1 questions depend on them." },
      { h: "Step 5 — How to test 'is it prime?' in seconds", body: "To test a number n, check divisibility only by primes up to √n. For 91: √91 ≈ 9.5, so test 2, 3, 5, 7. 91 ÷ 7 = 13 — divisible! So 91 is composite (a famous trap; it 'looks' prime). For 97: test 2, 3, 5, 7 — none divide it, so 97 is prime." },
    ],
    visual: {
      title: "📊 See it: the number families as nesting boxes",
      head: ["Family", "Members", "Watch out"],
      rows: [
        ["Natural", "1, 2, 3, 4, 5 …", "No zero here"],
        ["Whole", "0, 1, 2, 3, 4 …", "Adds only 0"],
        ["Prime", "2, 3, 5, 7, 11, 13 …", "Exactly 2 factors; 2 is the only even one"],
        ["Composite", "4, 6, 8, 9, 10, 12 …", "More than 2 factors"],
        ["Neither", "1 (and 0)", "1 has a single factor — the classic trap"],
      ],
      note: "Every prime and composite is natural, but not every natural is prime or composite — 1 sits outside both camps.",
    },
    examples: [
      { title: "Example 1 (easy) — Sorting numbers", steps: ["Sort 1, 2, 9, 15, 17 into prime / composite / neither.", "2: factors 1, 2 → prime. 17: factors 1, 17 → prime.", "9: 1, 3, 9 → composite. 15: 1, 3, 5, 15 → composite.", "1: only one factor → neither."], answer: "Primes {2, 17}, composites {9, 15}, neither {1}" },
      { title: "Example 2 (medium) — Counting primes", steps: ["How many primes between 1 and 20?", "List candidates and strike out composites: 2, 3, 5, 7, 11, 13, 17, 19.", "Strike 1 (neither), 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20 (composite)."], answer: "8 primes" },
      { title: "Example 3 (exam level) — The 91 trap + co-primes", steps: ["Is 91 prime? √91 ≈ 9.5, test primes 2, 3, 5, 7.", "91 ÷ 7 = 13 exactly → 91 = 7 × 13, composite.", "Are 14 and 15 co-prime? Factors of 14: 1, 2, 7, 14. Factors of 15: 1, 3, 5, 15. Common = only 1 → yes, co-prime, though both are composite."], answer: "91 is composite; 14 & 15 are co-prime" },
    ],
    checks: [
      { q: "Which number is neither prime nor composite?", options: ["0 only", "1", "2", "Every odd number"], answer: 1, why: "1 has exactly one factor (itself), so it fails the prime test (needs exactly two) and the composite test (needs more than two)." },
      { q: "How many prime numbers are there between 1 and 10?", options: ["3", "4", "5", "10"], answer: 1, why: "2, 3, 5, 7 — four primes. 1 is neither, and 4, 6, 8, 9, 10 are composite." },
      { q: "Which statement is true?", options: ["All odd numbers are prime", "9 is prime", "2 is the only even prime", "91 is prime"], answer: 2, why: "Every even number above 2 has 2 as a factor, so only 2 is an even prime. 9 = 3×3 and 91 = 7×13 are composite." },
    ],
    misconceptions: [
      "'1 is prime.' No — 1 has one factor only; it is neither prime nor composite.",
      "'All odd numbers are prime.' 9, 15, 21, 27 are odd and composite.",
      "'Co-prime numbers must themselves be prime.' 8 and 9 are both composite, yet co-prime (common factor only 1).",
    ],
    memory: "🧠 Memory hook: 'One is alone, Two is the only even prime.' And for primality, test primes only up to the square root — never divide by everything.",
    examLens: "Number System is the Level-0 foundation unit in Apexia's mapping: 🔴 MUST-DO at Foundation level and the silent base under every higher profile. Expect direct classification questions in Group-D/Constable-type papers and embedded use (prime factors, co-primes in fractions) in Clerkship/WBCS arithmetic. These are Apexia's own exam-style checks, not claimed previous-year questions.",
    recap: [
      "Prime = exactly 2 factors; composite = more than 2; 1 = neither.",
      "2 is the only even prime; primes to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.",
      "Test primality with primes up to √n only (91 = 7 × 13!).",
      "Co-prime = common factor only 1; the numbers themselves may be composite.",
    ],
  },

  "mathematics/number-system/place-value-face-value-2": {
    key: "mathematics/number-system/place-value-face-value-2",
    objectives: [
      "Read any large number in both Indian (lakh/crore) and International (million) systems.",
      "State the face value and place value of any digit instantly.",
      "Find the difference or sum of place values — the actual exam question form.",
    ],
    whyItMatters: "Large-number questions appear in every foundation paper, and they are pure gift marks — if place value is automatic. It is also the hidden base of decimals, approximation and data tables: a student who misreads 4,73,582 will misread every DI chart built on such numbers.",
    foundation: "A digit's worth depends on WHERE it sits. The same '7' can mean 7, 70 or 7 lakh. Face value never changes (the digit itself); place value = digit × the value of its position.",
    steps: [
      { h: "Step 1 — Positions in the Indian system", body: "From the right: Ones, Tens, Hundreds, Thousands, Ten-Thousands, Lakhs, Ten-Lakhs, Crores. Commas in Indian writing come after 3 digits, then every 2: 4,73,582 is read 'four lakh seventy-three thousand five hundred eighty-two'. The International system groups by 3 (473,582 = four hundred seventy-three thousand…), but Indian exams use the Indian system — practise in it." },
      { h: "Step 2 — Face value vs place value", body: "In 4,73,582: the digit 7 sits in the ten-thousands place. Face value of 7 = 7 (always itself). Place value of 7 = 7 × 10,000 = 70,000. Place value of 4 (lakhs place) = 4,00,000. Place value of 8 (tens) = 80. Zero is special: its place value is always 0, wherever it sits — but it holds the positions of others." },
      { h: "Step 3 — The exam's favourite forms", body: "Form A: 'Difference between the place values of 5 and 3 in 53,218.' 5 is at ten-thousands → 50,000; 3 is at hundreds → 300; difference = 49,700. Form B: 'Place value of 7 minus face value of 7 in 7,25,409' = 7,00,000 − 7 = 6,99,993. Form C: same digit twice — 'sum of place values of 6 in 6,46,210' = 6,00,000 + 6,000 = 6,06,000. Method is always: locate, multiply, then add/subtract." },
      { h: "Step 4 — Expanded form (the bridge to algebra)", body: "4,73,582 = 4,00,000 + 70,000 + 3,000 + 500 + 80 + 2. Writing numbers this way is exactly how addition carrying, subtraction borrowing and later polynomial ideas work. If expanded form is easy, column arithmetic stops being magic." },
    ],
    visual: {
      title: "📊 See it: breaking 4,73,582 apart",
      head: ["Digit", "Place", "Face value", "Place value"],
      rows: [
        ["4", "Lakhs", "4", "4,00,000"],
        ["7", "Ten-thousands", "7", "70,000"],
        ["3", "Thousands", "3", "3,000"],
        ["5", "Hundreds", "5", "500"],
        ["8", "Tens", "8", "80"],
        ["2", "Ones", "2", "2"],
      ],
      note: "Face value never moves; place value grows ×10 with every step left. The digit 7 is 'worth' 10,000 times more here than at the ones place.",
    },
    examples: [
      { title: "Example 1 (easy) — One digit", steps: ["In 9,06,431, find the place value of 6.", "6 sits in the thousands place.", "Place value = 6 × 1,000 = 6,000. Face value is just 6."], answer: "Place value 6,000 (face value 6)" },
      { title: "Example 2 (medium) — Difference of two digits", steps: ["Difference between place values of 8 and 4 in 84,529.", "8 is at ten-thousands → 80,000. 4 is at thousands → 4,000.", "Difference = 80,000 − 4,000 = 76,000."], answer: "76,000" },
      { title: "Example 3 (exam level) — Same digit twice", steps: ["Sum of the place values of 3 in 3,57,306.", "First 3 (leftmost) is at lakhs → 3,00,000.", "Second 3 is at hundreds → 300.", "Sum = 3,00,000 + 300 = 3,00,300."], answer: "3,00,300" },
    ],
    checks: [
      { q: "In 4,73,582, the place value of 7 is:", options: ["7", "700", "70,000", "7,00,000"], answer: 2, why: "7 is in the ten-thousands place: 7 × 10,000 = 70,000." },
      { q: "The difference between the place values of 5 and 3 in 53,218 is:", options: ["2", "49,700", "50,300", "47,000"], answer: 1, why: "5 → 50,000 (ten-thousands), 3 → 300 (hundreds). 50,000 − 300 = 49,700." },
      { q: "The face value of 9 in 9,84,210 is:", options: ["9,00,000", "90,000", "9", "900"], answer: 2, why: "Face value is the digit itself — always 9, wherever it sits. (9,00,000 would be its place value.)" },
    ],
    misconceptions: [
      "Reading 4,73,582 with International grouping and misplacing lakh. In Indian exams, count places in the Indian system.",
      "Giving the place value when the question asks face value (and vice versa) — underline which one is asked.",
      "Treating 0 as 'nothing to write': 0 holds places. 406 is not 46.",
    ],
    memory: "🧠 Memory hook: 'Face is fixed, Place has power.' Face = the digit; Place = digit × position power (1, 10, 100, 1,000, 10,000, lakh…).",
    examLens: "A foundation-level direct-mark topic in Group-D/Clerkship-type papers, and the reading skill under every large-number DI table in Apexia's mapping. Questions are short; the only way to lose the mark is mixing up face and place value. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Indian places: ones, tens, hundreds, thousands, ten-thousands, lakhs, ten-lakhs, crores.",
      "Face value = digit itself; place value = digit × place worth.",
      "Same digit twice? Compute each place value separately, then add/subtract as asked.",
      "Expanded form = sum of all place values = the number itself.",
    ],
  },

  "mathematics/number-system/divisibility-rules-the-10-second-test-3": {
    key: "mathematics/number-system/divisibility-rules-the-10-second-test-3",
    objectives: [
      "Test divisibility by 2, 3, 4, 5, 6, 8, 9, 10 and 11 without long division.",
      "Combine rules correctly (6 = 2 and 3; 12 = 3 and 4) and avoid false combinations.",
      "Use the rules inside bigger problems: factors, HCF–LCM and simplification.",
    ],
    whyItMatters: "Divisibility is the speed gearbox of arithmetic. Simplifying a fraction, finding HCF/LCM, or checking a factor — all begin with 'what divides this?' Students who long-divide lose minutes; students with these rules answer in seconds, in every WB paper.",
    foundation: "You need addition of digits and the idea of 'divides exactly' (no remainder). Each rule below replaces a long division with a 5-second look at the digits.",
    steps: [
      { h: "Step 1 — Rules that look at the end", body: "By 2: last digit even. By 5: last digit 0 or 5. By 10: last digit 0. By 4: last TWO digits form a number divisible by 4 (47,316 → 16 ÷ 4 = 4 ✔, so yes). By 8: last THREE digits divisible by 8 (5,240 → 240 ÷ 8 = 30 ✔). Why last digits? Because 100 is divisible by 4 and 1,000 by 8 — the rest of the number is automatically divisible, so only the tail matters." },
      { h: "Step 2 — Rules that add the digits", body: "By 3: digit-sum divisible by 3. By 9: digit-sum divisible by 9. For 47,316: 4+7+3+1+6 = 21 → divisible by 3 (21 = 3×7) but not by 9. If the sum is big, add again: 9,873 → 27 → 9, divisible by both 3 and 9." },
      { h: "Step 3 — The 11 rule (alternating sum)", body: "From the right, alternately subtract and add digits; if the result is 0 or a multiple of 11, the number is divisible by 11. Test 1,331: (1 + 3) − (3 + 1)… position-wise: digits 1,3,3,1 → (1+3) − (3+1) = 0 ✔ divisible (1331 = 11 × 121). Test 2,728: (8 + 7) − (2 + 2) = 11 ✔ (2728 = 11 × 248)." },
      { h: "Step 4 — Combining rules SAFELY", body: "Divisible by 6 = divisible by 2 AND by 3. By 12 = by 3 AND by 4. The two test numbers must be co-prime for the combination to be valid: 6 = 2×3 ✔, 12 = 3×4 ✔, but 'divisible by 2 and 6' does NOT prove divisible by 12 (2 and 6 share factor 2). When in doubt, fall back to the co-prime split." },
    ],
    visual: {
      title: "📊 See it: one number, every rule — 47,316",
      head: ["Divisible by", "Test", "Result"],
      rows: [
        ["2", "Last digit 6 (even)", "✔ Yes"],
        ["3", "4+7+3+1+6 = 21 → 3 × 7", "✔ Yes"],
        ["4", "Last two digits 16 → 4 × 4", "✔ Yes"],
        ["6", "Passes both 2 and 3", "✔ Yes"],
        ["9", "Digit sum 21, not a multiple of 9", "✖ No"],
        ["11", "(6+3+4) − (1+7) = 5", "✖ No"],
      ],
      note: "Six answers from three quick looks: last digit, digit sum, alternating sum. No long division anywhere.",
    },
    examples: [
      { title: "Example 1 (easy) — By 9", steps: ["Is 7,254 divisible by 9?", "Digit sum: 7+2+5+4 = 18.", "18 is a multiple of 9 → yes (7,254 = 9 × 806)."], answer: "Yes, divisible by 9" },
      { title: "Example 2 (medium) — By 6 and 12", steps: ["Check 3,456 for 6 and 12.", "By 2: ends in 6 ✔. By 3: 3+4+5+6 = 18 ✔ → divisible by 6.", "By 4: last two digits 56 ÷ 4 = 14 ✔, and by 3 ✔ → divisible by 12 (3,456 = 12 × 288)."], answer: "Divisible by both 6 and 12" },
      { title: "Example 3 (exam level) — Find the missing digit", steps: ["Find the smallest digit x so that 52x34 is divisible by 6.", "By 2: last digit 4 ✔ already.", "By 3: digit sum = 5+2+x+3+4 = 14 + x must be a multiple of 3 → x = 1 (sum 15), 4, or 7. Smallest is 1.", "Check: 52,134 ÷ 6 = 8,689 ✔."], answer: "x = 1" },
    ],
    checks: [
      { q: "47,316 is divisible by 6 because:", options: ["Its last digit is 6", "It passes the tests for both 2 and 3", "Its digit sum is 21, so it is divisible by 9 too", "Every even number is divisible by 6"], answer: 1, why: "6 = 2 × 3 (co-prime pair). 47,316 is even and its digit sum 21 is divisible by 3. Its digit sum is NOT a multiple of 9, and evenness alone is not enough." },
      { q: "Which number is divisible by 9?", options: ["7,254", "5,555", "12,345", "8,713"], answer: 0, why: "Digit sums: 7,254 → 18 (multiple of 9 ✔). Others: 5,555 → 20, 12,345 → 15, 8,713 → 19. Only 7,254 passes." },
      { q: "Which number is divisible by 11?", options: ["1,331", "2,345", "5,678", "9,998"], answer: 0, why: "1,331: (1+3) − (3+1) = 0, so divisible by 11 (11 × 121 = 1,331). Others: 2,345 → (5+3) − (4+2) = 2; 5,678 → (8+6) − (7+5) = 2; 9,998 → (8+9) − (9+9) = −1. None is 0 or a multiple of 11." },
    ],
    misconceptions: [
      "'Divisible by 2 and 6 means divisible by 12.' Invalid — 2 and 6 are not co-prime. Use 3 and 4 for 12.",
      "Testing 4 with only the last digit, or 8 with only two digits. 4 needs the last TWO digits; 8 needs the last THREE.",
      "Stopping the digit-sum too early on huge numbers — keep adding until a single digit remains if unsure.",
    ],
    memory: "🧠 Memory hook: 'End, Sum, Alternate.' End digits for 2, 4, 5, 8, 10 · digit Sum for 3 and 9 · Alternate sum for 11. And combine only co-prime pairs.",
    examLens: "Direct 10-second questions in foundation papers, and the entry step of HCF–LCM, factorisation and fraction simplification everywhere else in Apexia's mapping. At WBCS level the rules appear inside missing-digit and simplification problems like Example 3. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "2/5/10: last digit · 4: last two digits · 8: last three digits.",
      "3/9: digit sum divisible by 3 / by 9.",
      "11: alternating digit sum is 0 or a multiple of 11.",
      "Combine only co-prime pairs: 6 = 2+3, 12 = 3+4.",
    ],
  },

  "mathematics/number-system/unit-digit-last-digit-magic-4": {
    key: "mathematics/number-system/unit-digit-last-digit-magic-4",
    objectives: [
      "Find the unit (last) digit of any power like 7⁸³ without computing the power.",
      "Use the 4-cycle of unit digits for bases ending in 2, 3, 7, 8 — and the instant bases 0, 1, 4, 5, 6, 9.",
      "Find the unit digit of products by multiplying only last digits, step by step.",
    ],
    whyItMatters: "Unit-digit questions are the purest speed marks in WB papers: terrifying to look at (7⁸³!), ten seconds with the cycle method. They also train cyclicity — the same idea returns in remainders and calendar problems.",
    foundation: "Only one fact is needed: the unit digit of a product depends only on the unit digits of its parts. 37 × 43: unit digit = unit digit of 7 × 3 = 21 → 1. We never need the full numbers.",
    steps: [
      { h: "Step 1 — Instant bases (no cycle needed)", body: "Powers of numbers ending in 0, 1, 5, 6 always end in that same digit: 5⁹⁹ ends in 5, 16⁴⁰ ends in 6. Ending 4: alternates 4, 6 (odd power → 4, even → 6). Ending 9: alternates 9, 1 (odd → 9, even → 1). Half the exam options die right here." },
      { h: "Step 2 — The 4-cycle for 2, 3, 7, 8", body: "Ending 7: 7¹=7, 7²=…9, 7³=…3, 7⁴=…1, then it repeats: cycle (7, 9, 3, 1), length 4. Ending 3: (3, 9, 7, 1). Ending 2: (2, 4, 8, 6). Ending 8: (8, 4, 2, 6). Every fourth power returns to a unit digit of 1 (for 3, 7) or 6 (for 2, 8) and the wheel turns again." },
      { h: "Step 3 — The method: divide the exponent by 4", body: "For 7⁸³: divide 83 by 4 → remainder 3. Take the 3rd member of the 7-cycle (7, 9, 3, 1) → 3. If the remainder is 0, take the 4th member (the last of the cycle). The base's other digits never matter: 47⁸³, 317⁸³ and 7⁸³ all end in 3." },
      { h: "Step 4 — Products: shrink as you go", body: "Unit digit of 24 × 36 × 45: multiply only unit digits, keeping just the unit digit each time. 4 × 6 = 24 → keep 4. 4 × 5 = 20 → keep 0. Answer: 0. Once a 0 or an even×5 pair appears, the product ends in 0 — a favourite shortcut examiners build in." },
    ],
    visual: {
      title: "📊 See it: the four unit-digit cycles",
      head: ["Base ends in", "Power 1", "Power 2", "Power 3", "Power 4"],
      rows: [
        ["2", "2", "4", "8", "6"],
        ["3", "3", "9", "7", "1"],
        ["7", "7", "9", "3", "1"],
        ["8", "8", "4", "2", "6"],
      ],
      note: "Exponent ÷ 4: remainder 1, 2, 3, 0 picks the 1st, 2nd, 3rd, 4th column. Bases ending 0, 1, 4, 5, 6, 9 never need the table.",
    },
    examples: [
      { title: "Example 1 (easy) — Single power", steps: ["Unit digit of 3⁴⁷.", "3-cycle: (3, 9, 7, 1). 47 ÷ 4 → remainder 3.", "3rd member = 7."], answer: "7" },
      { title: "Example 2 (medium) — Remainder 0 case", steps: ["Unit digit of 7¹⁰⁰.", "100 ÷ 4 → remainder 0 → take the 4th member of (7, 9, 3, 1).", "4th member = 1."], answer: "1" },
      { title: "Example 3 (exam level) — Product of powers", steps: ["Unit digit of 2³¹ × 3²⁵.", "2³¹: 31 ÷ 4 → remainder 3 → 3rd of (2, 4, 8, 6) = 8.", "3²⁵: 25 ÷ 4 → remainder 1 → 1st of (3, 9, 7, 1) = 3.", "Combine: 8 × 3 = 24 → unit digit 4."], answer: "4" },
    ],
    checks: [
      { q: "The unit digit of 7⁸³ is:", options: ["7", "9", "3", "1"], answer: 2, why: "83 ÷ 4 leaves remainder 3. The 7-cycle is (7, 9, 3, 1); the 3rd member is 3." },
      { q: "The unit digit of 3⁴⁷ is:", options: ["3", "9", "7", "1"], answer: 2, why: "47 ÷ 4 leaves remainder 3. The 3-cycle is (3, 9, 7, 1); the 3rd member is 7." },
      { q: "The unit digit of 24 × 36 × 45 is:", options: ["4", "6", "0", "5"], answer: 2, why: "Unit digits only: 4 × 6 = 24 → keep 4; 4 × 5 = 20 → keep 0. Final unit digit 0." },
    ],
    misconceptions: [
      "Using remainder 0 to pick 'nothing' or the 1st member — remainder 0 means the 4th (last) member of the cycle.",
      "Cycling the whole base (47) instead of its unit digit (7). Only the last digit cycles.",
      "Computing full products for unit-digit-of-product questions — shrink to unit digits at every step.",
    ],
    memory: "🧠 Memory hook: 'Divide by 4, walk the cycle.' And sing the instant bases: 0-1-5-6 never change; 4 and 9 flip-flop.",
    examLens: "A direct speed topic in Clerkship/WBCS-style arithmetic and a foundation favourite in Apexia's mapping (Number System, MUST-DO base unit). Powers with 2-digit exponents are standard; products of powers (Example 3) are the merit-level costume. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Unit digit of a product depends only on unit digits of the parts.",
      "Bases 2, 3, 7, 8 cycle every 4 powers; exponent mod 4 picks the member (0 → 4th).",
      "Bases 0, 1, 5, 6 are fixed; 4 → 4/6 and 9 → 9/1 alternate by odd/even.",
      "In products, keep only the unit digit after each multiplication.",
    ],
  },
};
