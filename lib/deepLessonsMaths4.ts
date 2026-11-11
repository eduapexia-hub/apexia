/* Step 589 (Learn Phase 3, Maths Batch 4): DEEP lessons — HCF & LCM unit.
   Full Master Lesson Standard (§8). Every number hand-verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_HCFLCM: Record<string, DeepLesson> = {
  "mathematics/hcf-lcm/hcf-highest-common-factor-1": {
    key: "mathematics/hcf-lcm/hcf-highest-common-factor-1",
    objectives: [
      "Find the HCF of two or three numbers by prime factorisation and by Euclid's division method.",
      "Recognise HCF costumes: largest equal pieces, biggest square tile, maximum capacity containers.",
      "Know exactly when a problem is asking for HCF and not LCM.",
    ],
    whyItMatters: "HCF questions appear in every WB paper wearing rope, ribbon, tile and container costumes. They are short, certain marks — but only if you can also tell HCF problems apart from LCM problems, which is the real test.",
    foundation: "A common factor divides two or more numbers exactly. The HCF (also called GCD) is the largest such shared divisor. From the Factors lesson: factorise first — the HCF is built from the primes the numbers SHARE.",
    steps: [
      { h: "Step 1 — HCF from prime bricks", body: "Take the LOWEST power of each prime that appears in ALL the numbers. 48 = 2⁴ × 3; 72 = 2³ × 3². Shared primes: 2 and 3. Lowest powers: 2³ and 3¹. HCF = 8 × 3 = 24. Any prime missing from even one number is excluded completely." },
      { h: "Step 2 — Euclid's division method (for big numbers)", body: "Divide the larger by the smaller; then divide the divisor by the remainder; repeat until remainder 0 — the last divisor is the HCF. HCF(84, 105): 105 = 84×1 + 21; 84 = 21×4 + 0 → HCF = 21. No factorisation needed, and it never fails. For three numbers, take HCF of the first two, then HCF of that result with the third." },
      { h: "Step 3 — Reading the costumes", body: "HCF answers are always SMALLER than (or equal to) the given numbers, and the story always asks for a largest equal share: longest equal pieces cut from ropes of 12 m and 18 m (HCF 6 m), the biggest square tile for a floor, the largest container that measures two liquids exactly. Key words: greatest, largest, maximum, equal pieces, exactly measures." },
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
    ],
    misconceptions: [
      "Choosing LCM for 'largest piece' problems. Largest equal share = HCF (smaller answer); together-again timing = LCM (bigger answer).",
      "Taking the HIGHEST powers for HCF — that builds the LCM. HCF takes lowest shared powers.",
      "Including a prime that appears in only one number. HCF primes must be in ALL numbers.",
    ],
    memory: "🧠 Memory hook: 'HCF = shared bricks, lowest pile.' If the answer should be smaller than the givens, it is HCF.",
    examLens: "A 🔴 MUST-DO unit in every profile in Apexia's mapping. Foundation papers ask plain HCF; Clerkship/WBCS add the tile/container costumes and three-number forms. Apexia's own exam-style checks — no PYQ claimed.",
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
    whyItMatters: "LCM is the second half of the most reliable question pair in WB arithmetic. Its costumes — bells tolling together, buses leaving together — appear verbatim in paper after paper at foundation level, with multi-step versions above.",
    foundation: "A common multiple is a number that two or more numbers all divide into exactly. The LCM is the smallest such landing spot. From the Factors lesson: LCM is built from every prime present, at its HIGHEST power.",
    steps: [
      { h: "Step 1 — LCM from prime bricks", body: "Take the HIGHEST power of every prime appearing in ANY number. 12 = 2² × 3; 18 = 2 × 3². Highest: 2² × 3² = 36. Check: 36 ÷ 12 = 3, 36 ÷ 18 = 2 ✔. Unlike HCF, no prime is left behind." },
      { h: "Step 2 — The together-again costume", body: "Bells tolling every 6, 8 and 12 seconds toll together after LCM(6, 8, 12) = 24 seconds. Buses, traffic lights, runners on a circular track — anything asking 'when again together / at the same time' is LCM. The answer is always LARGER than the given intervals (or equal, when one interval divides all others)." },
      { h: "Step 3 — The HCF × LCM identity", body: "For two numbers: a × b = HCF(a, b) × LCM(a, b). Given HCF 12, LCM 144 and one number 36: the other = (12 × 144) ÷ 36 = 48. This identity powers a whole family of 'given HCF, LCM and one number' questions. Warning: it holds for TWO numbers only, never three." },
      { h: "Step 4 — LCM with remainders (preview of the costume's hard form)", body: "Smallest number divisible by 12, 15 and 20 leaving remainder 5 each time: take LCM(12, 15, 20) = 60, then ADD the remainder: 65. Check: 65 ÷ 12, 65 ÷ 15, 65 ÷ 20 all leave 5 ✔. The next lesson drills this family fully." },
    ],
    visual: {
      title: "📊 See it: HCF and LCM as two ends of one see-saw",
      head: ["Pair", "HCF (shared, lowest)", "LCM (all, highest)", "HCF × LCM = product?"],
      rows: [
        ["12, 18", "6", "36", "6 × 36 = 216 = 12 × 18 ✔"],
        ["15, 20", "5", "60", "5 × 60 = 300 = 15 × 20 ✔"],
        ["8, 14", "2", "56", "2 × 56 = 112 = 8 × 14 ✔"],
      ],
      note: "For any pair, HCF × LCM rebuilds the product exactly. It is both a formula and a self-check for your two answers.",
    },
    examples: [
      { title: "Example 1 (easy) — Two numbers", steps: ["LCM of 12 and 18.", "12 = 2² × 3; 18 = 2 × 3².", "Highest powers: 2² × 3² = 36."], answer: "36" },
      { title: "Example 2 (medium) — Bells together", steps: ["Bells toll every 6, 8 and 12 seconds. When do they toll together?", "LCM(6, 8, 12): bricks 2³ (from 8) and 3 → 24.", "Together every 24 seconds."], answer: "After 24 seconds" },
      { title: "Example 3 (exam level) — Identity question", steps: ["Two numbers have HCF 12 and LCM 144. One number is 36; find the other.", "Other = HCF × LCM ÷ given = 12 × 144 ÷ 36 = 48.", "Verify: HCF(36, 48) = 12 ✔, LCM(36, 48) = 144 ✔."], answer: "48" },
    ],
    checks: [
      { q: "LCM of 12 and 18 is:", options: ["6", "36", "72", "216"], answer: 1, why: "Highest powers: 2² × 3² = 36. (6 is the HCF; 216 is the product.)" },
      { q: "Bells toll at intervals of 6, 8 and 12 seconds. They toll together again after:", options: ["12 s", "24 s", "48 s", "96 s"], answer: 1, why: "Together-again means LCM: LCM(6, 8, 12) = 24 seconds." },
      { q: "Two numbers have HCF 12, LCM 144. If one is 36, the other is:", options: ["24", "48", "60", "144"], answer: 1, why: "Other = (HCF × LCM) ÷ 36 = (12 × 144) ÷ 36 = 48." },
    ],
    misconceptions: [
      "Using HCF × LCM = product for THREE numbers — the identity is for pairs only.",
      "Answering HCF for together-again timing. Together = LCM, answer larger than the intervals.",
      "Stopping at a common multiple that is not the lowest (72 for 12 and 18 works, but 36 is the LCM).",
    ],
    memory: "🧠 Memory hook: 'LCM = every brick, tallest pile.' Together-again stories always ring the LCM bell.",
    examLens: "Paired with HCF in every profile's MUST-DO list in Apexia's mapping. Foundation papers: bells/buses verbatim. Higher levels: identity questions and remainder forms. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "LCM = product of highest powers of all primes present.",
      "Together-again (bells, buses, runners) → LCM.",
      "Two numbers: a × b = HCF × LCM — formula and self-check in one.",
      "LCM ≥ the largest given number. Sanity-check direction.",
    ],
  },

  "mathematics/hcf-lcm/hcf-lcm-word-problems-3": {
    key: "mathematics/hcf-lcm/hcf-lcm-word-problems-3",
    objectives: [
      "Sort any word problem into HCF or LCM within five seconds.",
      "Solve tile/container (HCF) and remainder (LCM ± r) problem families.",
      "Handle the two-step forms: answer the HCF/LCM, then answer the real question.",
    ],
    whyItMatters: "Examiners rarely write 'find HCF'. They write about tiles, tanks, bells and remainders. This lesson is pure translation skill — the highest-value five seconds in the whole unit.",
    foundation: "Two questions decide everything: (1) Is the answer smaller than the givens (sharing/cutting/measuring) → HCF. (2) Is the answer larger (meeting/syncing/repeating) → LCM. Every costume below is one of these two in disguise.",
    steps: [
      { h: "Step 1 — The HCF costume box", body: "Biggest square tile that exactly covers a floor; largest container that measures 60 L and 75 L exactly; longest equal ribbon pieces; maximum students per row with no mix left over. All ask: the biggest thing that fits INTO all givens → HCF. Tile example: floor 4 m × 6 m → HCF(400, 600) cm = 200 cm = 2 m tiles; tiles needed = (4×6) ÷ (2×2) = 6." },
      { h: "Step 2 — The LCM costume box", body: "Buses leaving together; bells; blinking lights; runners meeting at the start line; smallest packet size buyable in packs of 12 or 15. All ask: the smallest thing that all givens fit into → LCM. Three buses every 15, 20, 25 minutes leave together again after LCM = 300 minutes = 5 hours." },
      { h: "Step 3 — The remainder family (LCM ± r)", body: "Same remainder r with every divisor: answer = LCM + r (smallest such number bigger than r). Smallest number leaving remainder 5 on division by 12, 15, 20: LCM 60 + 5 = 65. Different remainders with a constant gap (divisor − remainder same, e.g. remainders 8, 11, 14 for divisors 12, 15, 18; gap 4): answer = LCM − gap = 180 − 4 = 176. Check before trusting: 176 ÷ 12 = 14 r 8 ✔, ÷ 15 = 11 r 11 ✔, ÷ 18 = 9 r 14 ✔." },
      { h: "Step 4 — Two-step reality", body: "Papers rarely stop at the HCF/LCM. 'How many pieces?', 'how many tiles?', 'at what time do they meet again if they started at 9 am?' — after finding HCF/LCM, do the second small step: divide, multiply, or add to the clock. Read the question's last line twice; it names the real target." },
    ],
    visual: {
      title: "📊 See it: the five-second sorting table",
      head: ["Story keywords", "Smaller or larger answer?", "Tool"],
      rows: [
        ["Largest tile / longest piece / biggest container", "Smaller (fits into givens)", "HCF"],
        ["Bells, buses, lights together again", "Larger (givens fit into it)", "LCM"],
        ["Smallest number leaving remainder r with all divisors", "Larger, then + r", "LCM + r"],
        ["Remainders differ, divisor − remainder constant", "Larger, then − gap", "LCM − gap"],
        ["HCF and LCM both given, find a number", "Either, via identity", "a × b = HCF × LCM"],
      ],
      note: "Sort first, compute second. In the exam hall, write 'HCF' or 'LCM' beside the question before touching a number.",
    },
    examples: [
      { title: "Example 1 (easy) — Tile (HCF)", steps: ["Biggest square tile for a 4 m × 6 m floor.", "HCF(4, 6) = 2 → 2 m × 2 m tiles.", "Tiles needed: (4 × 6) ÷ (2 × 2) = 6."], answer: "2 m tiles, 6 needed" },
      { title: "Example 2 (medium) — Buses (LCM)", steps: ["Buses leave every 15, 20 and 25 minutes; together again after?", "LCM(15, 20, 25) = 300 minutes.", "300 minutes = 5 hours."], answer: "After 5 hours" },
      { title: "Example 3 (exam level) — Remainder family", steps: ["Smallest number leaving remainder 5 when divided by 12, 15 and 20.", "LCM(12, 15, 20) = 60.", "Add the remainder: 60 + 5 = 65. Verify: 65 = 12×5+5 = 15×4+5 = 20×3+5 ✔."], answer: "65" },
    ],
    checks: [
      { q: "The largest square tile that can exactly pave a 4 m × 6 m floor has side:", options: ["12 m", "2 m", "1 m", "24 m"], answer: 1, why: "'Largest tile that exactly covers' is HCF: HCF(4, 6) = 2 m." },
      { q: "Buses leave a depot every 15, 20 and 25 minutes. Starting together, they next leave together after:", options: ["60 min", "150 min", "300 min", "600 min"], answer: 2, why: "Together-again is LCM: LCM(15, 20, 25) = 300 minutes (5 hours)." },
      { q: "The smallest number that leaves remainder 5 when divided by 12, 15 and 20 is:", options: ["55", "60", "65", "125"], answer: 2, why: "LCM(12, 15, 20) = 60; add the common remainder: 60 + 5 = 65." },
    ],
    misconceptions: [
      "Sorting by the nouns ('bells = HCF because bells are small') instead of by the question: smaller-answer or larger-answer?",
      "Forgetting the second step: reporting the LCM (300) when the question asked for hours, tiles or pieces.",
      "Using LCM + r when the number must also exceed the divisors — if LCM + r is not the smallest valid (e.g. r ≥ a divisor), add another LCM. Here 65 > 20 ✔.",
    ],
    memory: "🧠 Memory hook: 'Fits INTO = HCF; fits ALL INTO IT = LCM.' Then hunt the real last-line question.",
    examLens: "The word-problem unit of a MUST-DO pair in Apexia's mapping for every profile. Remainder families and two-step forms are the Clerkship/WBCS separators; foundation papers use the plain tile/bus forms. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Sort in 5 seconds: smaller answer (sharing/cutting) → HCF; larger (syncing) → LCM.",
      "Tiles/containers/pieces = HCF, then divide for counts.",
      "Same remainder: LCM + r. Constant gap: LCM − gap. Always verify by dividing back.",
      "After HCF/LCM, answer the question actually asked (pieces, tiles, clock time).",
    ],
  },
};
