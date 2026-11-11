/* Step 589 (Learn Phase 3, Maths Batch 4): DEEP lessons — HCF & LCM unit.
   Builder-led accuracy and teaching corrections in Step 611. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_HCFLCM: Record<string, DeepLesson> = {
  "mathematics/hcf-lcm/hcf-highest-common-factor-1": {
    key: "mathematics/hcf-lcm/hcf-highest-common-factor-1",
    objectives: [
      "Find the HCF of two or three numbers by prime factorisation and by Euclid's division method.",
      "Recognise HCF costumes: largest equal pieces, biggest square tile, maximum capacity containers.",
      "Know exactly when a problem is asking for HCF and not LCM.",
    ],
    whyItMatters: "HCF helps find the largest equal length or quantity that divides each given amount exactly, such as cutting two ropes without leftover pieces.",
    foundation: "For positive integers, a factor divides a number exactly. A common factor divides every given number; HCF (also called GCD) is the largest positive common factor. For example, 12 has factors 1, 2, 3, 4, 6, 12; 18 has 1, 2, 3, 6, 9, 18. Their common factors are 1, 2, 3, 6, so HCF is 6. Review factors and prime factorisation first.",
    steps: [
      { h: "Step 1 — HCF from prime bricks", body: "A common factor cannot contain more copies of any prime than any input contains. So take the LOWEST power of each prime that appears in ALL the numbers. 48 = 2⁴ × 3; 72 = 2³ × 3². Shared primes: 2 and 3. Lowest powers: 2³ and 3¹. HCF = 8 × 3 = 24. Any prime missing from even one number is excluded completely." },
      { h: "Step 2 — Euclid's division method (for big numbers)", body: "Divide the larger by the smaller; then divide the divisor by the remainder; repeat until remainder 0 — the last divisor is the HCF. HCF(84, 105): 105 = 84×1 + 21; 84 = 21×4 + 0 → HCF = 21. No factorisation needed, and it never fails. For three numbers, take HCF of the first two, then HCF of that result with the third." },
      { h: "Step 3 — Reading the costumes", body: "For positive integers, HCF is no greater than the smallest input. In some problems a largest equal measure is needed: longest equal pieces cut from ropes of 12 m and 18 m (HCF 6 m), the biggest square tile for a floor, the largest container that measures two liquids exactly. Key words: greatest, largest, maximum, equal pieces, exactly measures." },
      { h: "Extension — HCF of positive fractions", body: "First reduce each positive fraction. Call a positive rational number a common factor if each given fraction divided by it is an integer. For 2/3 and 4/5, use common denominator 15: the fractions become 10/15 and 12/15. The largest shared measure in fifteenths is HCF(10,12)/15 = 2/15. The reduced-fraction shortcut gives HCF(2,4) ÷ LCM(3,5) = 2/15. Check: (2/3) ÷ (2/15) = 5 and (4/5) ÷ (2/15) = 6. Use this extension after you understand integer HCF and fractions." },
    ],
    visual: {
      title: "📊 See it: HCF vs the numbers (48 and 72)",
      head: ["Number", "Prime bricks", "Shared part"],
      rows: [
        ["48", "2⁴ × 3", "2³ × 3"],
        ["72", "2³ × 3²", "2³ × 3"],
        ["HCF", "Lowest shared powers", "24"],
      ],
      note: "Think of HCF as the overlap of two brick piles: only bricks present in both piles, taken at the smaller pile's height.",
    },
    examples: [
      { title: "Example 1 (easy) — Two numbers", steps: ["HCF of 48 and 72.", "48 = 2⁴ × 3; 72 = 2³ × 3².", "Shared at lowest powers: 2³ × 3 = 24."], answer: "24" },
      { title: "Example 2 (medium) — Euclid's method", steps: ["HCF of 84 and 105.", "105 = 84 × 1 + 21.", "84 = 21 × 4 + 0. Last divisor = 21."], answer: "21" },
      { title: "Example 3 (exam level) — Rope costume", steps: ["Ropes of 12 m and 18 m are cut into equal pieces of the greatest possible length. Find it, and the number of pieces.", "Greatest equal length = HCF(12, 18) = 6 m.", "Pieces: 12 ÷ 6 + 18 ÷ 6 = 2 + 3 = 5 pieces."], answer: "6 m pieces; 5 pieces in all" },
    ],
    checks: [
      { q: "HCF of 48 and 72 is:", options: ["12", "24", "36", "144"], answer: 1, why: "48 = 2⁴×3, 72 = 2³×3². Lowest shared powers: 2³ × 3 = 24. (144 is their LCM — the classic swap.)" },
      { q: "Using Euclid's method, HCF(84, 105) is:", options: ["7", "14", "21", "42"], answer: 2, why: "105 = 84×1 + 21; 84 = 21×4 + 0. The last divisor is 21." },
      { q: "Ropes of 12 m and 18 m are cut into the longest possible equal pieces. Each piece is:", options: ["36 m", "6 m", "3 m", "9 m"], answer: 1, why: "'Longest equal pieces' is an HCF costume: HCF(12, 18) = 6 m." },
      { q: "What is HCF(6,12)?", options: ["1", "2", "6", "12"], answer: 2, why: "6 divides both 6 and 12 and no common factor can exceed the smaller input. Here the HCF equals the smaller input." },
    ],
    misconceptions: [
      "Choosing LCM for a largest exact equal piece. HCF is at most the smallest input and may equal it; LCM is at least the largest input and may equal it. Check the actual divisibility conditions.",
      "Taking the HIGHEST powers for HCF — that builds the LCM. HCF takes lowest shared powers.",
      "Including a prime that appears in only one number. HCF primes must be in ALL numbers.",
    ],
    memory: "🧠 Memory hook: 'HCF = shared bricks, lowest pile.' Check that the proposed measure divides every quantity exactly; size alone does not identify the method.",
    examLens: "WBPSC Clerkship 2023 Part I lists HCF: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix). This is historical, not proof of later-cycle applicability or question frequency. Examples and checks are original, not past questions.",
    recap: [
      "HCF = product of lowest powers of primes common to ALL numbers.",
      "Euclid: divide, replace, repeat — last divisor wins.",
      "Costumes: largest equal pieces/tiles/containers → HCF.",
      "HCF ≤ the smallest given number. Always sanity-check direction.",
    ],
  },

  "mathematics/hcf-lcm/lcm-lowest-common-multiple-2": {
    key: "mathematics/hcf-lcm/lcm-lowest-common-multiple-2",
    objectives: [
      "Find the LCM of two or three numbers from prime bricks.",
      "Solve together-again problems (bells, buses, runners) as LCM.",
      "Use the golden identity: first number × second = HCF × LCM.",
    ],
    whyItMatters: "LCM helps find the first common repeat time when events start together and repeat at fixed whole-number intervals.",
    foundation: "For positive integers, a positive common multiple is a positive number divisible by each input. The LCM is the smallest positive common multiple. Multiples of 4 are 4, 8, 12, 16, …; multiples of 6 are 6, 12, 18, …; the first positive common one is 12. Zero is a common multiple but is excluded from the LCM definition used here.",
    steps: [
      { h: "Step 1 — LCM from prime bricks", body: "A common multiple must include enough copies of each prime to contain every input as a factor. Therefore take the HIGHEST power of every prime appearing in ANY input. 12 = 2² × 3; 18 = 2 × 3². Highest: 2² × 3² = 36. Check: 36 ÷ 12 = 3, 36 ÷ 18 = 2 ✔. Unlike HCF, no prime is left behind." },
      { h: "Step 2 — The together-again costume", body: "If bells toll together now and repeat exactly every 6, 8 and 12 seconds, their next common toll is after LCM(6, 8, 12) = 24 seconds. This works because a common time must be a multiple of every interval. Different starting times or changing schedules need separate analysis. For positive intervals, LCM is at least as large as the largest interval; equality occurs when that largest interval is divisible by every other one." },
      { h: "Step 3 — The HCF × LCM identity", body: "For two positive integers a and b: a × b = HCF(a, b) × LCM(a, b). Why? For each prime, the smaller and larger exponents add to the same total as the original two exponents; multiplying HCF and LCM therefore restores both numbers’ prime factors. Given HCF 12, LCM 144 and one number 36: the other = (12 × 144) ÷ 36 = 48. This identity powers a whole family of 'given HCF, LCM and one number' questions. This identity is guaranteed for two positive integers; it is not generally valid for three, although special triples can happen to satisfy it." },
      { h: "Step 4 — LCM with remainders (preview of the costume's hard form)", body: "What numbers leave remainder 5 when divided by 12, 15 and 20? Subtract 5: the result must be a common multiple of all three. Since LCM = 60, nonnegative solutions are 5, 65, 125, … . The smallest is 5; if the question requires a number greater than 5, the smallest is 65. Check: 65 ÷ 12, 15 and 20 each leave 5. A remainder must be less than every divisor." },
      { h: "Extension — LCM of positive fractions", body: "First reduce each positive fraction. A common multiple is a positive rational number that divided by each given fraction gives an integer. For 2/3 and 4/5, rewrite them as 10/15 and 12/15: their least positive common multiple is LCM(10,12)/15 = 60/15 = 4. The reduced-fraction shortcut gives LCM(2,4) ÷ HCF(3,5) = 4. Check: 4 ÷ (2/3) = 6 and 4 ÷ (4/5) = 5. This extension uses the standard reduced-form convention; learn integer LCM and fraction division first." },
    ],
    visual: {
      title: "📊 See it: HCF and LCM as two ends of one see-saw",
      head: ["Pair", "HCF (shared, lowest)", "LCM (all, highest)", "HCF × LCM = product?"],
      rows: [
        ["12, 18", "6", "36", "6 × 36 = 216 = 12 × 18 ✔"],
        ["15, 20", "5", "60", "5 × 60 = 300 = 15 × 20 ✔"],
        ["8, 14", "2", "56", "2 × 56 = 112 = 8 × 14 ✔"],
      ],
      note: "For any pair of positive integers, HCF × LCM rebuilds the product exactly. It is both a formula and a self-check for your two answers.",
    },
    examples: [
      { title: "Example 1 (easy) — Two numbers", steps: ["LCM of 12 and 18.", "12 = 2² × 3; 18 = 2 × 3².", "Highest powers: 2² × 3² = 36."], answer: "36" },
      { title: "Example 2 (medium) — Bells together", steps: ["Bells toll together now and repeat every 6, 8 and 12 seconds. When do they next toll together?", "LCM(6, 8, 12): bricks 2³ (from 8) and 3 → 24.", "Together every 24 seconds."], answer: "After 24 seconds" },
      { title: "Example 3 (exam level) — Identity question", steps: ["Two numbers have HCF 12 and LCM 144. One number is 36; find the other.", "Other = HCF × LCM ÷ given = 12 × 144 ÷ 36 = 48.", "Verify: HCF(36, 48) = 12 ✔, LCM(36, 48) = 144 ✔."], answer: "48" },
    ],
    checks: [
      { q: "LCM of 12 and 18 is:", options: ["6", "36", "72", "216"], answer: 1, why: "Highest powers: 2² × 3² = 36. (6 is the HCF; 216 is the product.)" },
      { q: "Bells toll together now and repeat at intervals of 6, 8 and 12 seconds. They next toll together after:", options: ["12 s", "24 s", "48 s", "96 s"], answer: 1, why: "Together-again means LCM: LCM(6, 8, 12) = 24 seconds." },
      { q: "Two numbers have HCF 12, LCM 144. If one is 36, the other is:", options: ["24", "48", "60", "144"], answer: 1, why: "Other = (HCF × LCM) ÷ 36 = (12 × 144) ÷ 36 = 48." },
      { q: "What is LCM(6,12)?", options: ["6", "12", "18", "24"], answer: 1, why: "12 is divisible by both 6 and 12, so the LCM equals the larger input; it need not be strictly larger." },
    ],
    misconceptions: [
      "Assuming HCF × LCM = product for all triples. It is guaranteed for pairs but fails for many triples, such as 2, 4, 6: 2 × 12 ≠ 2 × 4 × 6.",
      "Answering HCF for together-again timing. With simultaneous starts and fixed positive intervals, use LCM; it can equal the largest interval rather than exceeding it.",
      "Stopping at a common multiple that is not the lowest (72 for 12 and 18 works, but 36 is the LCM).",
    ],
    memory: "🧠 Memory hook: 'LCM = every brick, tallest pile.' For simultaneous starts and fixed intervals, the next common time is their LCM.",
    examLens: "WBPSC Clerkship 2023 Part I lists LCM: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix). This is historical, not proof of later-cycle applicability or question frequency. Examples and checks are original, not past questions.",
    recap: [
      "LCM = product of highest powers of all primes present.",
      "Simultaneous start and fixed repeat intervals → next common time is their LCM.",
      "Two numbers: a × b = HCF × LCM — formula and self-check in one.",
      "LCM ≥ the largest given number. Sanity-check direction.",
    ],
  },

  "mathematics/hcf-lcm/hcf-lcm-word-problems-3": {
    key: "mathematics/hcf-lcm/hcf-lcm-word-problems-3",
    objectives: [
      "Decide whether HCF or LCM fits a problem by checking the conditions, not just keywords.",
      "Solve tile/container (HCF) and remainder (LCM ± r) problem families.",
      "Handle the two-step forms: answer the HCF/LCM, then answer the real question.",
    ],
    whyItMatters: "Turning a story into divisibility conditions helps choose a suitable method. Then check that the result answers the original question.",
    foundation: "Ask what must divide what: for the largest equal measure, look for the greatest common factor; for the first shared repeat after simultaneous starts, look for the least positive common multiple. Size and keywords are hints, not a proof. Review factors, multiples, HCF and LCM first.",
    steps: [
      { h: "Step 1 — The HCF costume box", body: "Biggest square tile that exactly covers a floor; largest container that measures 60 L and 75 L exactly; longest equal ribbon pieces; maximum students per row with no mix left over. All ask: the biggest thing that fits INTO all givens → HCF. Tile example: floor 4 m × 6 m → HCF(400, 600) cm = 200 cm = 2 m tiles; tiles needed = (4×6) ÷ (2×2) = 6." },
      { h: "Step 2 — The LCM costume box", body: "Buses starting together at fixed repeat intervals; bells; blinking lights; runners returning to the start line; smallest packet size buyable in packs of 12 or 15. All ask: the smallest thing that all givens fit into → LCM. If three buses start together and repeat every 15, 20 and 25 minutes, they next leave together after LCM = 300 minutes = 5 hours." },
      { h: "Step 3 — The remainder family (LCM ± r)", body: "For a common remainder r, first check 0 ≤ r < each positive divisor. Then n − r is a common multiple, so n = k × LCM + r, with k chosen to satisfy the question’s bounds. For divisors 12, 15 and 20 and r = 5, LCM = 60: 5 itself works (zero quotient), followed by 65, 125, … . If n must exceed 20, the smallest is 65. If r is at least one divisor, no such remainder is valid. For divisors 12, 15, 18 and respective remainders 8, 11, 14, each is 4 below its divisor: n + 4 is a common multiple of LCM 180, so the smallest nonnegative valid n is 176. Check: 176 = 12×14+8 = 15×11+11 = 18×9+14." },
      { h: "Step 4 — Two-step reality", body: "A problem may ask 'How many pieces?', 'how many tiles?', 'at what time do they meet again if they started at 9 am?' — after finding HCF/LCM, do the second small step: divide, multiply, or add to the clock. Read the question's last line twice; it names the real target." },
    ],
    visual: {
      title: "📊 See it: the five-second sorting table",
      head: ["Story keywords", "Smaller or larger answer?", "Tool"],
      rows: [
        ["Largest tile / longest piece / biggest container", "Smaller (fits into givens)", "HCF"],
        ["Bells, buses, lights together again", "Larger (givens fit into it)", "LCM"],
        ["Same remainder r for each divisor", "Check r < every divisor and any lower bound", "n = k × LCM + r"],
        ["Remainders differ, divisor − remainder constant", "Check bounds and valid remainders", "n + gap is a common multiple"],
        ["Two positive numbers: HCF, LCM and one number given", "Use the two-number identity, then verify", "a × b = HCF × LCM"],
      ],
      note: "Sort first, compute second. In the exam hall, write 'HCF' or 'LCM' beside the question before touching a number.",
    },
    examples: [
      { title: "Example 1 (easy) — Tile (HCF)", steps: ["Biggest square tile for a 4 m × 6 m floor.", "HCF(4, 6) = 2 → 2 m × 2 m tiles.", "Tiles needed: (4 × 6) ÷ (2 × 2) = 6."], answer: "2 m tiles, 6 needed" },
      { title: "Example 2 (medium) — Buses (LCM)", steps: ["Buses start together and leave every 15, 20 and 25 minutes; together again after?", "LCM(15, 20, 25) = 300 minutes.", "300 minutes = 5 hours."], answer: "After 5 hours" },
      { title: "Example 3 (exam level) — Remainder family", steps: ["Smallest number greater than 20 that leaves remainder 5 when divided by 12, 15 and 20.", "LCM(12, 15, 20) = 60.", "Add the remainder: 60 + 5 = 65. Verify: 65 = 12×5+5 = 15×4+5 = 20×3+5 ✔."], answer: "65" },
    ],
    checks: [
      { q: "The largest square tile that can exactly pave a 4 m × 6 m floor has side:", options: ["12 m", "2 m", "1 m", "24 m"], answer: 1, why: "'Largest tile that exactly covers' is HCF: HCF(4, 6) = 2 m." },
      { q: "Buses leave a depot every 15, 20 and 25 minutes. Starting together, they next leave together after:", options: ["60 min", "150 min", "300 min", "600 min"], answer: 2, why: "Together-again is LCM: LCM(15, 20, 25) = 300 minutes (5 hours)." },
      { q: "The smallest number greater than 20 that leaves remainder 5 when divided by 12, 15 and 20 is:", options: ["55", "60", "65", "125"], answer: 2, why: "n − 5 must be a multiple of 60. The solutions start 5, 65, 125; the smallest greater than 20 is 65." },
    ],
    misconceptions: [
      "Sorting only by nouns or size rather than testing the actual divisibility and starting conditions.",
      "Forgetting the second step: reporting the LCM (300) when the question asked for hours, tiles or pieces.",
      "Ignoring the allowed remainder or lower bound. If r ≥ any divisor, the stated remainder is impossible; adding another LCM cannot fix it. If zero quotient is allowed, n = r can be valid.",
    ],
    memory: "🧠 Memory hook: 'Fits INTO = HCF; fits ALL INTO IT = LCM.' Then hunt the real last-line question.",
    examLens: "The historical WBPSC Clerkship 2023 Part I arithmetic syllabus lists HCF and LCM. These original illustrations are teaching applications; no question frequency or specific past question is claimed.",
    recap: [
      "Test the conditions: common factors for exact equal measures; common multiples for simultaneous fixed-interval repeats.",
      "Tiles/containers/pieces = HCF, then divide for counts.",
      "Common remainder: n = k × LCM + r, subject to valid remainder and stated bounds. For a constant gap, n + gap is a common multiple; verify every condition.",
      "After HCF/LCM, answer the question actually asked (pieces, tiles, clock time).",
    ],
  },
};
