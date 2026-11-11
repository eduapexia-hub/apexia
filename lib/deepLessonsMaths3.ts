/* Step 588 (Learn Phase 3, Maths Batch 3): DEEP lessons — Number System 9–12.
   Closes the Number System unit. Full Master Lesson Standard (§8). Verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_NS3: Record<string, DeepLesson> = {
  "mathematics/number-system/decimals-the-point-that-matters-9": {
    key: "mathematics/number-system/decimals-the-point-that-matters-9",
    objectives: [
      "Add, subtract, multiply and divide decimals without place-value slips.",
      "Convert between fractions and decimals both ways (3/8 = 0.375).",
      "Compare and order decimals correctly (0.305 is NOT bigger than 0.35).",
    ],
    whyItMatters: "Money, marks, measurements and every DI table speak decimals. Decimal slips are silent mark-killers: the method is right, the point is wrong, the answer is gone. This lesson makes the point behave.",
    foundation: "A decimal is a fraction wearing a point: 0.7 = 7/10, 0.07 = 7/100, 0.375 = 375/1000. Places after the point are tenths, hundredths, thousandths — place value again, extended to the right.",
    steps: [
      { h: "Step 1 — Add and subtract: line up the points", body: "Write numbers point-under-point, pad with zeros, add as whole numbers. 15.06 + 8.94: align → 15.06 + 08.94 = 24.00. Subtraction identical: 10 − 6.75 = 3.25 (write 10.00 first). Misaligned points are the number-one decimal error in exams." },
      { h: "Step 2 — Multiply: count the decimal places", body: "Multiply ignoring points, then place the point: total decimal places in the question = decimal places in the answer. 12.5 × 0.8: 125 × 8 = 1000; places = 1 + 1 = 2 → 10.00. And 0.03 × 0.2: 3 × 2 = 6, places = 3 → 0.006." },
      { h: "Step 3 — Divide: make the divisor whole", body: "Shift BOTH points right until the divisor is a whole number. 7.2 ÷ 0.09 → multiply both by 100 → 720 ÷ 9 = 80. 2.5 ÷ 0.05 → 250 ÷ 5 = 50. Dividing by 10, 100, 1000 just moves the point left; multiplying moves it right." },
      { h: "Step 4 — Fractions ↔ decimals and comparing", body: "Fraction → decimal: divide numerator by denominator (3/8 = 0.375). Memorise the golden set: 1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75, 1/5 = 0.2, 1/8 = 0.125, 1/3 = 0.333… Comparing: equalise places first — 0.305 vs 0.350 (= 0.35): 305 thousandths < 350 thousandths, so 0.305 is SMALLER. More digits never means bigger." },
    ],
    visual: {
      title: "📊 See it: comparing decimals by equalising places",
      head: ["Decimal", "As thousandths", "Rank"],
      rows: [
        ["0.7", "700/1000", "2nd"],
        ["0.69", "690/1000", "4th (smallest)"],
        ["0.705", "705/1000", "1st (largest)"],
        ["0.699", "699/1000", "3rd"],
      ],
      note: "Pad every decimal to the same number of places, then compare as whole numbers. The 'longer decimal is bigger' instinct (0.69 > 0.7?) is exactly wrong.",
    },
    examples: [
      { title: "Example 1 (easy) — Aligned addition", steps: ["15.06 + 8.94.", "Align points, pad: 15.06 + 08.94.", "Add: 24.00."], answer: "24.00 (i.e. 24)" },
      { title: "Example 2 (medium) — Multiplication places", steps: ["12.5 × 0.8.", "125 × 8 = 1,000. Decimal places: 1 + 1 = 2.", "Answer 10.00."], answer: "10" },
      { title: "Example 3 (exam level) — Division shift", steps: ["7.2 ÷ 0.09.", "Shift both points two places: 720 ÷ 9.", "= 80."], answer: "80" },
    ],
    checks: [
      { q: "15.06 + 8.94 = ?", options: ["23.100", "24.00", "23.96", "24.10"], answer: 1, why: "Align the points: 15.06 + 08.94 = 24.00." },
      { q: "Which is the largest?", options: ["0.7", "0.69", "0.705", "0.699"], answer: 2, why: "As thousandths: 700, 690, 705, 699. Largest is 705 thousandths = 0.705." },
      { q: "2.5 ÷ 0.05 = ?", options: ["5", "50", "500", "0.5"], answer: 1, why: "Shift both points two places: 250 ÷ 5 = 50." },
    ],
    misconceptions: [
      "'0.305 > 0.35 because 305 > 35.' Compare only after equalising places: 0.305 < 0.350.",
      "Adding decimals right-aligned like whole numbers (15.06 + 8.9 ≠ 23.15 by careless columns) — points must align.",
      "Forgetting to count total decimal places in multiplication, landing 10× or 100× off.",
    ],
    memory: "🧠 Memory hook: 'Points in a line to add; count the places to multiply; shift both to divide.'",
    examLens: "Direct decimal computation opens foundation papers, and decimal fluency is assumed inside DI, mensuration (units!) and approximation questions across Apexia's mapping. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Add/subtract: align decimal points, pad zeros.",
      "Multiply: ignore points, then give the answer (sum of decimal places) places.",
      "Divide: shift both points until the divisor is whole.",
      "Compare only after equalising decimal places.",
    ],
  },

  "mathematics/number-system/vulgar-fractions-parts-of-a-whole-10": {
    key: "mathematics/number-system/vulgar-fractions-parts-of-a-whole-10",
    objectives: [
      "Add, subtract, multiply and divide any two fractions cleanly.",
      "Compare fractions by cross-multiplication in seconds.",
      "Convert between improper fractions and mixed numbers, and find a fraction 'of' a quantity.",
    ],
    whyItMatters: "Half of arithmetic is fractions in disguise — percentages, ratios, mixtures, time-and-work rates all simplify through fraction skill. WB papers assume this fluency from the first section onward.",
    foundation: "A fraction a/b means a parts of a whole cut into b equal parts. The denominator names the size of the pieces; the numerator counts them. You can only add pieces of the SAME size — that one sentence explains every fraction rule.",
    steps: [
      { h: "Step 1 — Equivalent fractions and lowest form", body: "Multiply or divide top and bottom by the same number — the value never changes: 6/8 = 3/4. Lowest form = divide by the HCF. Every final answer in an exam should be in lowest form; options are printed that way." },
      { h: "Step 2 — Add and subtract: the LCM floor", body: "Make denominators equal using their LCM. 2/3 + 3/4: LCM of 3, 4 is 12 → 8/12 + 9/12 = 17/12 = 1 5/12. Subtraction: 5/6 − 1/4 = 10/12 − 3/12 = 7/12. Never add denominators — 1/2 + 1/3 is 5/6, not 2/5." },
      { h: "Step 3 — Multiply and divide", body: "Multiply: tops × tops, bottoms × bottoms, cancelling early where possible: 4/9 × 3/8 = (4×3)/(9×8) = 12/72 = 1/6. Divide: flip the second fraction and multiply: 5/6 ÷ 2/3 = 5/6 × 3/2 = 15/12 = 5/4. 'Of' means multiply: 3/5 of 40 = 24." },
      { h: "Step 4 — Comparing: cross-multiply", body: "To compare a/b and c/d, compare a×d with c×b. 3/5 vs 5/8: 3×8 = 24 vs 5×5 = 25 → 5/8 is bigger. For a list, cross-compare neighbours, or convert the closest ones. Benchmarks help: everything vs 1/2 (double the numerator vs the denominator: 4/9 → 8 < 9, so less than half)." },
    ],
    visual: {
      title: "📊 See it: why denominators must match (1/2 + 1/3)",
      head: ["Pieces", "As sixths", "Sum"],
      rows: [
        ["1/2", "3/6", "—"],
        ["1/3", "2/6", "—"],
        ["Total", "3/6 + 2/6", "5/6"],
      ],
      note: "Halves and thirds are different-sized pieces. Cutting both into sixths makes them countable. Adding denominators (2/5) counts pieces that do not exist.",
    },
    examples: [
      { title: "Example 1 (easy) — Fraction of a quantity", steps: ["Find 3/5 of 40.", "'Of' means ×: 40 × 3/5 = 120/5 = 24."], answer: "24" },
      { title: "Example 2 (medium) — Addition", steps: ["2/3 + 3/4.", "LCM 12: 8/12 + 9/12 = 17/12.", "As a mixed number: 1 5/12."], answer: "17/12 = 1 5/12" },
      { title: "Example 3 (exam level) — Smallest of four", steps: ["Smallest among 1/2, 2/5, 3/7, 4/9?", "Benchmark 1/2: 2/5 → 4 < 5, below half. 3/7 → 6 < 7, below half. 4/9 → 8 < 9, below half. All three are below 1/2, so compare them.", "Cross: 2/5 vs 3/7 → 14 vs 15, so 2/5 < 3/7. 2/5 vs 4/9 → 18 vs 20, so 2/5 < 4/9."], answer: "2/5 is smallest" },
    ],
    checks: [
      { q: "5/6 − 1/4 = ?", options: ["4/2", "7/12", "1/2", "9/12"], answer: 1, why: "LCM 12: 10/12 − 3/12 = 7/12." },
      { q: "Which fraction is the smallest?", options: ["1/2", "2/5", "3/7", "4/9"], answer: 1, why: "All except 1/2 are below one-half; cross-multiplication (14<15, 18<20) shows 2/5 is the smallest of those." },
      { q: "2 1/3 written as an improper fraction is:", options: ["5/3", "7/3", "6/3", "2/3"], answer: 1, why: "(2 × 3 + 1)/3 = 7/3." },
    ],
    misconceptions: [
      "Adding numerators AND denominators (1/2 + 1/3 = 2/5) — the most common fraction error in every exam hall.",
      "Flipping the FIRST fraction when dividing. Flip the divisor (the second) only.",
      "Comparing fractions by numerator alone ('5/8 vs 3/5: 5 > 3 so 5/8' — accidentally right here, wrong method; always cross-multiply).",
    ],
    memory: "🧠 Memory hook: 'Same floor to add (LCM), flip the second to divide, cross to compare.'",
    examLens: "Fraction operations underpin Percentage, Ratio, Mixture and Time–Work rates across every profile in Apexia's mapping. Comparison questions are a Clerkship/WBCS staple. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Add/subtract only over a common (LCM) denominator.",
      "Multiply straight across; divide by flipping the second fraction.",
      "'Of' means multiply; answers land in lowest form.",
      "Compare by cross-multiplication or the 1/2 benchmark.",
    ],
  },

  "mathematics/number-system/recurring-decimals-rational-numbers-11": {
    key: "mathematics/number-system/recurring-decimals-rational-numbers-11",
    objectives: [
      "Convert pure recurring decimals (0.777…, 0.2727…) into fractions by the 9s rule.",
      "Convert mixed recurring decimals (0.1666…) by the 9s-and-0s rule.",
      "Recognise rational vs irrational numbers and where decimals terminate.",
    ],
    whyItMatters: "Recurring-decimal conversion is a small, guaranteed-mark topic in Clerkship/WBCS-style papers — two rules answer every question. It also completes the number-system story: which fractions terminate, which repeat, and why.",
    foundation: "A rational number is any number writable as p/q (q ≠ 0): 3, −2, 0.5, 0.777… are all rational. Irrationals (√2, π) cannot be written as p/q and their decimals never repeat. A fraction in lowest form terminates exactly when its denominator's prime factors are only 2s and 5s.",
    steps: [
      { h: "Step 1 — Pure recurring: count the repeating block", body: "0.777… = 7/9. 0.272727… = 27/99 = 3/11. Rule: write the repeating block over the same count of 9s, then simplify. Why it works: let x = 0.777…; 10x = 7.777…; subtract: 9x = 7, so x = 7/9. The subtraction kills the infinite tail — beautiful and worth understanding once." },
      { h: "Step 2 — Mixed recurring: 9s then 0s", body: "0.1666…: the non-repeating part is '1' (one digit), the repeating part is '6' (one digit). Numerator = (whole decimal part without the point, 16) − (non-repeating part, 1) = 15. Denominator = one 9 for the repeating digit, one 0 for the non-repeating: 90. So 0.1666… = 15/90 = 1/6 ✔ (matches 1 ÷ 6)." },
      { h: "Step 3 — Numbers with a whole part", body: "Split and rejoin: 2.4545… = 2 + 0.4545… = 2 + 45/99 = 2 + 5/11 = 27/11. And 1.666… = 1 + 6/9 = 1 + 2/3 = 5/3. Never let the whole part enter the 9s rule." },
      { h: "Step 4 — Terminating test", body: "Reduce the fraction first, then inspect the denominator: only 2s and 5s → terminates (3/8: 8 = 2³ → 0.375). Any other prime factor → recurs (5/12: 12 = 2² × 3 → 0.41666…). This predicts the decimal's behaviour before dividing." },
    ],
    visual: {
      title: "📊 See it: the two conversion rules side by side",
      head: ["Decimal", "Type", "Recipe", "Fraction"],
      rows: [
        ["0.777…", "Pure (block '7')", "7 over one 9", "7/9"],
        ["0.2727…", "Pure (block '27')", "27 over two 9s", "27/99 = 3/11"],
        ["0.1666…", "Mixed (1, then 6̄)", "(16 − 1) over 90", "15/90 = 1/6"],
        ["2.4545…", "Whole + pure", "2 + 45/99", "27/11"],
      ],
      note: "Denominator pattern: a 9 for every repeating digit, then a 0 for every non-repeating digit after the point. Numerator for mixed: subtract the non-repeating part.",
    },
    examples: [
      { title: "Example 1 (easy) — Pure recurring", steps: ["Convert 0.333…", "Block '3' over one 9: 3/9 = 1/3."], answer: "1/3" },
      { title: "Example 2 (medium) — Two-digit block", steps: ["Convert 0.121212…", "Block '12' over 99: 12/99.", "Simplify (÷3): 4/33."], answer: "4/33" },
      { title: "Example 3 (exam level) — Mixed with whole part", steps: ["Convert 2.4545… to a fraction.", "Split: 2 + 0.4545…", "0.4545… = 45/99 = 5/11.", "Total: 2 + 5/11 = 27/11."], answer: "27/11" },
    ],
    checks: [
      { q: "0.333… as a fraction is:", options: ["3/10", "1/3", "33/100", "3/100"], answer: 1, why: "Repeating block '3' over one 9: 3/9 = 1/3." },
      { q: "0.121212… = ?", options: ["12/100", "4/33", "12/90", "1/8"], answer: 1, why: "Block '12' over 99 → 12/99 → simplify by 3 → 4/33." },
      { q: "0.1666… = ?", options: ["16/99", "1/6", "16/90", "5/33"], answer: 1, why: "Mixed rule: (16 − 1)/90 = 15/90 = 1/6." },
    ],
    misconceptions: [
      "Writing 0.777… as 7/10 or 77/100 — a terminating approximation, not the value. Recurring needs 9s.",
      "Forgetting to subtract the non-repeating part in mixed decimals (0.1666… ≠ 16/90).",
      "Calling √2 or π rational because you can 'approximately' write them as fractions. Approximation is not equality.",
    ],
    memory: "🧠 Memory hook: '9 for every repeater, 0 for every waiter.' Digits that repeat earn 9s; digits that wait (non-repeating) earn 0s — and get subtracted on top.",
    examLens: "A compact direct-mark topic in Clerkship/WBCS-style arithmetic within Apexia's mapping, usually one or two questions. The mixed-recurring form (Example 3) is the merit separator. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Pure recurring: repeating block over as many 9s, then simplify.",
      "Mixed recurring: (all digits − non-repeating) over 9s-then-0s.",
      "Keep whole parts outside the rule, then add back.",
      "Lowest-form denominators with only 2s and 5s terminate; anything else recurs.",
    ],
  },

  "mathematics/number-system/number-system-exam-level-drill-patterns-12": {
    key: "mathematics/number-system/number-system-exam-level-drill-patterns-12",
    objectives: [
      "Recognise the five Number System costumes examiners actually rotate.",
      "Combine skills: divisibility + largest/smallest number construction.",
      "Work mixed drills at exam speed with a name-the-pattern-first habit.",
    ],
    whyItMatters: "Real papers never announce 'this is a divisibility question'. They wrap the same five ideas in new sentences. This closing lesson trains recognition — the skill that converts everything in this unit into marks.",
    foundation: "You now own the whole toolkit: number families, place value, divisibility, unit digits, factorisation, BODMAS, powers and fractions. This lesson is target practice: read, name the skeleton, then compute.",
    steps: [
      { h: "Pattern 1 — 'Largest/smallest number divisible by…'", body: "Largest 4-digit number divisible by 6: start at 9,999 and step down until even AND digit-sum divisible by 3. 9,999 is odd; 9,998 even but sum 35 (not ÷3); 9,996: even, sum 33 ✔ → 9,996. Method: begin from the boundary, test the combined rule, walk down (or up for smallest)." },
      { h: "Pattern 2 — 'Missing digit' constructions", body: "Already mastered in the Divisibility lesson: impose the rules one at a time, usually digit-sum first (3/9), then the end rule (2/4/5/8), and pick smallest/largest digit as asked. Write the digit-sum equation (14 + x) before trying values." },
      { h: "Pattern 3 — Unit digit of combined operations", body: "Unit digit of 7³ × 3² − 4: cycles give 3 (7³ ends 3) × 9 = 27 → 7; 7 − 4 = 3. Shrink every piece to its unit digit FIRST, then combine — and if a subtraction would go negative, add 10 to the unit digit before subtracting (…7 − …9 → 17 − 9 = 8)." },
      { h: "Pattern 4 — Factorisation inside word clothes", body: "'Bells toll at 12, 18 and 24 minutes; together after?' — that is LCM (next unit) wearing a story. 'Largest square that divides 720?' — factorise 720 = 2⁴ × 3² × 5, take even powers only: 2⁴ × 3² = 144. Naming the skeleton is the whole battle; the arithmetic is Step-1 work from earlier lessons." },
    ],
    visual: {
      title: "📊 See it: the five costumes and their skeletons",
      head: ["Question sounds like…", "Skeleton", "First move"],
      rows: [
        ["Largest 4-digit number divisible by 6", "Divisibility combo (2 + 3)", "Start at 9,999, walk down"],
        ["Find x so 52x34 is divisible by 6", "Digit-sum equation", "14 + x ≡ 0 (mod 3)"],
        ["Unit digit of 7³ × 3² − 4", "Unit-digit cycles", "Shrink each piece first"],
        ["Remainder-style factor counts", "Prime factorisation", "Bricks, then (a+1)(b+1)"],
        ["Anything with 'of', brackets, mixed ops", "BODMAS", "Brackets → of → pairs L-to-R"],
      ],
      note: "Five costumes, five first moves. In the exam hall, spend the first five seconds naming the row — the rest is routine.",
    },
    examples: [
      { title: "Example 1 (easy) — Boundary hunt", steps: ["Largest 4-digit number divisible by 6.", "9,999 odd ✗; 9,998 sum 35 ✗; 9,996 even, sum 33 ✔."], answer: "9,996" },
      { title: "Example 2 (medium) — Unit-digit combination", steps: ["Unit digit of 7³ × 3² − 4.", "7³ ends in 3; 3² = 9. 3 × 9 = 27 → unit 7.", "7 − 4 = 3."], answer: "3" },
      { title: "Example 3 (exam level) — Largest square divisor", steps: ["Largest perfect square dividing 720.", "720 = 2⁴ × 3² × 5.", "Keep only even exponents: 2⁴ × 3² = 16 × 9 = 144.", "Check: 720 ÷ 144 = 5 ✔ whole."], answer: "144" },
    ],
    checks: [
      { q: "The largest 4-digit number divisible by 6 is:", options: ["9,999", "9,998", "9,996", "9,990"], answer: 2, why: "Must be even with digit-sum divisible by 3. 9,996: even, 9+9+9+6 = 33 ✔. (9,990 also works but is smaller.)" },
      { q: "The unit digit of 7³ × 3² − 4 is:", options: ["3", "7", "9", "1"], answer: 0, why: "7³ ends in 3; 3 × 9 = 27 → 7; 7 − 4 = 3." },
      { q: "The largest perfect square that divides 720 is:", options: ["72", "144", "360", "36"], answer: 1, why: "720 = 2⁴ × 3² × 5. Even exponents only: 2⁴ × 3² = 144, and 720 ÷ 144 = 5." },
    ],
    misconceptions: [
      "Starting a 'largest divisible' hunt from a random middle number instead of the boundary (9,999 / 1,000).",
      "Computing full powers for unit-digit questions — cycles make the full value irrelevant.",
      "Forgetting that square divisors need EVEN exponents on every prime.",
    ],
    memory: "🧠 Memory hook: 'Name it before you solve it.' Five seconds of pattern-naming saves fifty seconds of wandering.",
    examLens: "This is the closest lesson in the unit to a real paper section: mixed, unlabelled, speed-rewarding. In Apexia's mapping it closes the 🔴 MUST-DO Number System foundation that every profile builds on; the same five skeletons reappear inside HCF–LCM, Percentage and Simplification units. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Boundary + combined divisibility rule solves largest/smallest constructions.",
      "Missing digits: digit-sum equation first, end rule second.",
      "Unit digits: shrink every piece, then combine (borrow 10 when subtracting).",
      "Word clothes still mean factorisation: bricks first, questions second.",
    ],
  },
};
