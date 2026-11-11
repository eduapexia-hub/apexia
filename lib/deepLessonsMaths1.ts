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
    whyItMatters: "Knowing number families makes fractions, divisibility and factorisation easier to understand. We will build the definitions before using shortcuts.",
    foundation: "You need only counting numbers to start: 1, 2, 3, 4 … Build the families one ring at a time, like circles inside circles. Every bigger family contains the smaller ones.",
    steps: [
      { h: "Step 1 — The two big families", body: "In this lesson natural numbers mean 1, 2, 3, …; some textbooks include 0, so check the definition used. Whole numbers here are 0, 1, 2, … . Integers include negatives as well: … −2, −1, 0, 1, 2, … ." },
      { h: "Step 2 — Even and odd", body: "Even numbers end in 0, 2, 4, 6, 8 (exactly divisible by 2). Odd numbers end in 1, 3, 5, 7, 9. Two habits that pay forever: even + even = even, odd + odd = even, even × anything = even. Examiners hide these inside unit-digit and divisibility questions." },
      { h: "Step 3 — Prime and composite (the heart)", body: "A prime is an integer greater than 1 with exactly two positive factors: 1 and itself. 7 is prime (1, 7). A composite is an integer greater than 1 with more than two positive factors: 6 has 1, 2, 3, 6. The numbers 1 and 0 are neither prime nor composite. Primes up to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — ten in total. Every positive even integer above 2 has 2 as a proper factor, so 2 is the only even prime." },
      { h: "Step 4 — Special pairs examiners love", body: "Twin primes differ by 2: (3, 5), (5, 7), (11, 13), (17, 19). Co-prime (relatively prime) pairs share no factor except 1 — they need not be prime themselves: 8 and 9 are co-prime, both composite! Co-primes matter because fractions in lowest form and HCF = 1 questions depend on them." },
      { h: "Step 5 — How to test 'is it prime?'", body: "To test an integer n greater than 1, check divisibility only by primes up to √n. For 91: √91 ≈ 9.5, so test 2, 3, 5, 7. 91 ÷ 7 = 13 — divisible! So 91 is composite (a famous trap; it 'looks' prime). For 97: test 2, 3, 5, 7 — none divide it, so 97 is prime." },
      { h: "Step 6 — Fractions and the real-number family", body: "A rational number can be written as p/q, where p and q are integers and q ≠ 0: 3/4, 0.5 = 1/2 and −2 = −2/1 are rational. An irrational number cannot be written as such a fraction; √2 and π are examples. Together, rational and irrational numbers form the real numbers. Natural numbers are included in whole numbers, then integers, then rational numbers, then real numbers. Not every real number is rational." },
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
      { q: "Which positive integer is neither prime nor composite?", options: ["0", "1", "2", "3"], answer: 1, why: "1 has exactly one factor (itself), so it fails the prime test (needs exactly two) and the composite test (needs more than two)." },
      { q: "How many prime numbers are there between 1 and 10?", options: ["3", "4", "5", "10"], answer: 1, why: "2, 3, 5, 7 — four primes. 1 is neither, and 4, 6, 8, 9, 10 are composite." },
      { q: "Which statement is true?", options: ["All odd numbers are prime", "9 is prime", "2 is the only even prime", "91 is prime"], answer: 2, why: "Every even number above 2 has 2 as a factor, so only 2 is an even prime. 9 = 3×3 and 91 = 7×13 are composite." },
    ],
    misconceptions: [
      "'1 is prime.' No — 1 has one factor only; it is neither prime nor composite.",
      "'All odd numbers are prime.' 9, 15, 21, 27 are odd and composite.",
      "'Co-prime numbers must themselves be prime.' 8 and 9 are both composite, yet co-prime (common factor only 1).",
    ],
    memory: "🧠 Memory hook: 'One is alone, Two is the only even prime.' And for primality, test primes only up to the square root — never divide by everything.",
    examLens: "These are original comprehension checks, not past questions. Number classification is a useful prerequisite for divisibility and fractions; check the relevant official syllabus before treating it as a requirement for a particular examination.",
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
      "Find the difference or sum of place values — a common question form.",
      "Use powers of ten to describe scale and compare quantities.",
    ],
    whyItMatters: "Place value helps us read numbers accurately and understand decimals, approximation and tables. The same digit can represent different amounts in different positions.",
    foundation: "A digit's worth depends on WHERE it sits. The same '7' can mean 7, 70 or 7 lakh. Face value never changes (the digit itself); place value = digit × the value of its position.",
    steps: [
      { h: "Step 1 — Positions in the Indian system", body: "From the right: Ones, Tens, Hundreds, Thousands, Ten-Thousands, Lakhs, Ten-Lakhs, Crores. Commas in Indian writing come after 3 digits, then every 2: 4,73,582 is read 'four lakh seventy-three thousand five hundred eighty-two'. The International system groups by 3 (473,582 = four hundred seventy-three thousand…), but Indian exams use the Indian system — practise in it." },
      { h: "Step 2 — Face value vs place value", body: "In 4,73,582: the digit 7 sits in the ten-thousands place. Face value of 7 = 7 (always itself). Place value of 7 = 7 × 10,000 = 70,000. Place value of 4 (lakhs place) = 4,00,000. Place value of 8 (tens) = 80. Zero is special: its place value is always 0, wherever it sits — but it holds the positions of others." },
      { h: "Step 3 — The exam's favourite forms", body: "Form A: 'Difference between the place values of 5 and 3 in 53,218.' 5 is at ten-thousands → 50,000; 3 is at thousands → 3,000; difference = 47,000. Form B: 'Place value of 7 minus face value of 7 in 7,25,409' = 7,00,000 − 7 = 6,99,993. Form C: same digit twice — 'sum of place values of 6 in 6,46,210' = 6,00,000 + 6,000 = 6,06,000. Method is always: locate, multiply, then add/subtract." },
      { h: "Step 4 — Expanded form (the bridge to algebra)", body: "4,73,582 = 4,00,000 + 70,000 + 3,000 + 500 + 80 + 2. Writing numbers this way is exactly how addition carrying, subtraction borrowing and later polynomial ideas work. If expanded form is easy, column arithmetic stops being magic." },
      { h: "Step 5 — Powers of ten describe scale", body: "Each step left in place value multiplies by 10: 10² = 100 and 10³ = 1,000. Also 10⁰ = 1, and 10⁻¹ = 1/10 = 0.1; a negative exponent here means a reciprocal, not a negative number. For positive quantities, compare by division: 10,000 ÷ 100 = 100 = 10², so 10,000 is 100 times as large, or two powers of ten apart. This is a scale comparison, not a difference of 2." },
      { h: "Step 6 — A compact way to write large and small numbers", body: "Scientific notation writes a positive number as a × 10ⁿ with 1 ≤ a < 10 and integer n. For example, 4,700 = 4.7 × 10³ and 0.006 = 6 × 10⁻³. Multiplying out checks the placement. Zero cannot be written in this normalised form with 1 ≤ a < 10. Questions can use different conventions for naming the order of magnitude of a number between powers of ten; check the stated definition rather than guessing. Comparing an exact factor of 10 or 100 needs no such rounding convention." },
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
      { title: "Example 4 — Compare scales", steps: ["Compare 100 and 10,000.", "10,000 ÷ 100 = 100 = 10².", "The larger quantity is 100 times the smaller, or two powers of ten apart."], answer: "100 times as large" },
      { title: "Example 5 — A small decimal", steps: ["Write 0.006 in scientific notation.", "0.001 = 10⁻³, and 0.006 = 6 × 0.001.", "Check: 6 × 10⁻³ = 6/1,000 = 0.006."], answer: "6 × 10⁻³" },
    ],
    checks: [
      { q: "In 4,73,582, the place value of 7 is:", options: ["7", "700", "70,000", "7,00,000"], answer: 2, why: "7 is in the ten-thousands place: 7 × 10,000 = 70,000." },
      { q: "The difference between the place values of 5 and 3 in 53,218 is:", options: ["2", "49,700", "50,300", "47,000"], answer: 3, why: "5 → 50,000 (ten-thousands), 3 → 3,000 (thousands). 50,000 − 3,000 = 47,000." },
      { q: "The face value of 9 in 9,84,210 is:", options: ["9,00,000", "90,000", "9", "900"], answer: 2, why: "Face value is the digit itself — always 9, wherever it sits. (9,00,000 would be its place value.)" },
      { q: "What is 10⁰?", options: ["0", "1", "10", "100"], answer: 1, why: "10⁰ = 1. Moving one power down from 10¹ = 10 divides by 10." },
      { q: "What is 10⁻²?", options: ["−100", "−2", "0.01", "100"], answer: 2, why: "10⁻² = 1/10² = 1/100 = 0.01; the negative exponent indicates a reciprocal." },
      { q: "How many times as large is 10,000 as 100?", options: ["2 times", "10 times", "100 times", "1,000 times"], answer: 2, why: "10,000 ÷ 100 = 100 = 10²: two powers of ten apart." },
      { q: "Which is the normalised scientific notation for 0.006?", options: ["6 × 10⁻³", "6 × 10³", "0.6 × 10⁻²", "60 × 10⁻⁴"], answer: 0, why: "6 × 10⁻³ = 6/1,000 = 0.006 and its coefficient 6 is in [1, 10). The other equivalent forms are not normalised, and 6 × 10³ is a different number." },
    ],
    misconceptions: [
      "Reading 4,73,582 with International grouping and misplacing lakh. In Indian exams, count places in the Indian system.",
      "Giving the place value when the question asks face value (and vice versa) — underline which one is asked.",
      "Treating 0 as 'nothing to write': 0 holds places. 406 is not 46.",
      "A negative exponent on 10 means a reciprocal; 10⁻² is positive 0.01, not −100.",
    ],
    memory: "🧠 Memory hook: 'Face is fixed, Place has power.' Face = the digit; Place = digit × position power (1, 10, 100, 1,000, 10,000, lakh…).",
    examLens: "The historical WBCS 2025 scheme names orders of magnitude under Class X-level Basic Numeracy in Preliminary General Studies Paper II: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1). This lesson offers place-value and powers-of-ten foundations; the source does not specify each example or a rounding convention. Check later amendments and the relevant cycle. These examples and checks are original, not past questions.",
    recap: [
      "Indian places: ones, tens, hundreds, thousands, ten-thousands, lakhs, ten-lakhs, crores.",
      "Face value = digit itself; place value = digit × place worth.",
      "Same digit twice? Compute each place value separately, then add/subtract as asked.",
      "Expanded form = sum of all place values = the number itself.",
      "Powers of ten describe scale: 10² = 100 and 10⁻² = 0.01; 100 times as large means a factor of 10².",
    ],
  },

  "mathematics/number-system/divisibility-rules-the-10-second-test-3": {
    key: "mathematics/number-system/divisibility-rules-the-10-second-test-3",
    objectives: [
      "Test divisibility by 2, 3, 4, 5, 6, 8, 9, 10 and 11 without long division.",
      "Combine rules correctly (6 = 2 and 3; 12 = 3 and 4) and avoid false combinations.",
      "Use the rules inside bigger problems: factors, HCF–LCM and simplification.",
    ],
    whyItMatters: "Divisibility rules help check factors, simplify fractions and find HCF or LCM without always performing long division.",
    foundation: "You need addition of digits and the idea of 'divides exactly' (no remainder). Each rule below replaces a long division with a 5-second look at the digits.",
    steps: [
      { h: "Step 1 — Rules that look at the end", body: "By 2: last digit even. By 5: last digit 0 or 5. By 10: last digit 0. By 4: last TWO digits form a number divisible by 4 (47,316 → 16 ÷ 4 = 4 ✔, so yes). By 8: last THREE digits divisible by 8 (5,240 → 240 ÷ 8 = 30 ✔). Why last digits? Because 100 is divisible by 4 and 1,000 by 8 — the rest of the number is automatically divisible, so only the tail matters." },
      { h: "Step 2 — Rules that add the digits", body: "By 3: digit-sum divisible by 3. By 9: digit-sum divisible by 9. For 47,316: 4+7+3+1+6 = 21 → divisible by 3 (21 = 3×7) but not by 9. If the sum is big, add again: 9,873 → 27 → 9, divisible by both 3 and 9." },
      { h: "Step 3 — The 11 rule (alternating sum)", body: "From the right, alternately subtract and add digits; if the result is 0 or a multiple of 11, the number is divisible by 11. Test 1,331: (1 + 3) − (3 + 1)… position-wise: digits 1,3,3,1 → (1+3) − (3+1) = 0 ✔ divisible (1331 = 11 × 121). Test 2,728: (8 + 7) − (2 + 2) = 11 ✔ (2728 = 11 × 248)." },
      { h: "Step 4 — Combining rules SAFELY", body: "Divisible by 6 = divisible by 2 AND by 3. By 12 = by 3 AND by 4. Passing tests for positive integers a and b proves divisibility by their LCM, not automatically by their product. When a and b are co-prime, their LCM is a×b, so the product test works: 6 = 2×3 and 12 = 3×4. When they share factors, first find the LCM: divisible by both 4 and 6 implies divisible by 12, because LCM(4,6) = 12; but divisible by 2 and 6 does not imply divisible by 12, since LCM(2,6) = 6. For example, 6 passes both tests and fails the test for 12." },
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
      { q: "A number is divisible by both 4 and 6. Must it be divisible by 12?", options: ["Yes, their LCM is 12", "No, because 4 and 6 share a factor", "Only if it is odd", "Only if it is divisible by 24"], answer: 0, why: "Any common multiple of 4 and 6 is a multiple of LCM(4,6) = 12. Co-primality is needed to infer divisibility by their product 24, not by their LCM." },
      { q: "Which number shows that divisibility by 2 and 6 does not guarantee divisibility by 12?", options: ["6", "12", "24", "36"], answer: 0, why: "6 is divisible by 2 and 6, but not by 12; LCM(2,6) is 6." },
    ],
    misconceptions: [
      "'Divisible by 2 and 6 means divisible by 12.' Invalid: their LCM is 6. Divisibility by both always implies divisibility by the LCM; a co-prime pair additionally makes the LCM equal their product.",
      "Testing 4 with only the last digit, or 8 with only two digits. 4 needs the last TWO digits; 8 needs the last THREE.",
      "Stopping the digit-sum too early on huge numbers — keep adding until a single digit remains if unsure.",
    ],
    memory: "🧠 Memory hook: 'End, Sum, Alternate.' End digits for 2, 4, 5, 8, 10 · digit Sum for 3 and 9 · Alternate sum for 11. Combined tests imply the LCM; co-prime factors additionally imply their product.",
    examLens: "WBPSC Clerkship 2023 Part I explicitly lists divisibility: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix). This is historical evidence, not proof of later-cycle applicability or question frequency. Checks are original, not past questions.",
    recap: [
      "2/5/10: last digit · 4: last two digits · 8: last three digits.",
      "3/9: digit sum divisible by 3 / by 9.",
      "11: alternating digit sum is 0 or a multiple of 11.",
      "Pass both tests → divisible by their LCM. Co-prime tests make the LCM their product: 6 = 2×3 and 12 = 3×4.",
    ],
  },

  "mathematics/number-system/unit-digit-last-digit-magic-4": {
    key: "mathematics/number-system/unit-digit-last-digit-magic-4",
    objectives: [
      "Find the unit (last) digit of any power like 7⁸³ without computing the power.",
      "Use the 4-cycle of unit digits for bases ending in 2, 3, 7, 8 — and the instant bases 0, 1, 4, 5, 6, 9.",
      "Find the unit digit of products by multiplying only last digits, step by step.",
    ],
    whyItMatters: "Patterns in the last digits of powers make large calculations easier to manage. The idea of a repeating cycle also helps with other arithmetic problems.",
    foundation: "We consider nonnegative integer bases and positive integer exponents here. The unit digit of a product depends only on the unit digits of its parts. 37 × 43: unit digit = unit digit of 7 × 3 = 21 → 1. We never need the full numbers.",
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
    examLens: "These are original comprehension checks, not past questions. Verify the applicable official syllabus before treating unit-digit patterns as a requirement for a particular examination.",
    recap: [
      "Unit digit of a product depends only on unit digits of the parts.",
      "Bases 2, 3, 7, 8 cycle every 4 powers; exponent mod 4 picks the member (0 → 4th).",
      "Bases 0, 1, 5, 6 are fixed; 4 → 4/6 and 9 → 9/1 alternate by odd/even.",
      "In products, keep only the unit digit after each multiplication.",
    ],
  },
};
