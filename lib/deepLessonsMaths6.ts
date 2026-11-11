/* Step 591 (Learn Phase 3, Maths Batch 6): DEEP lessons — Ratio, Proportion & Mixture lessons 1–3.
   Full Master Lesson Standard (§8). Every number hand-verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_RATIO: Record<string, DeepLesson> = {
  "mathematics/ratio-mixture/ratio-basics-sharing-fairly-1": {
    key: "mathematics/ratio-mixture/ratio-basics-sharing-fairly-1",
    objectives: [
      "Read a ratio as parts of a whole and share any amount correctly.",
      "Simplify ratios and chain A:B with B:C into A:B:C.",
      "Use duplicate, triplicate and sub-duplicate ratios without confusion.",
    ],
    whyItMatters: "Ratio is the hidden language of half the quantitative syllabus — mixture, partnership, ages, mensuration scaling and data interpretation all speak it. WB papers test it directly and then reuse it inside other chapters, so fluency here pays compound interest.",
    foundation: "Before this lesson: fractions and HCF (for simplifying). A ratio a:b is a comparison by division — it says 'a parts against b parts', nothing more. It carries no unit and no fixed size: 2:3 could be ₹200:₹300 or 2 kg:3 kg.",
    steps: [
      { h: "Step 1 — Parts of a whole", body: "In a:b the whole is split into a + b equal parts. Share ₹840 in 2:3:7: total parts = 12, one part = 840 ÷ 12 = ₹70, shares = 2 × 70, 3 × 70, 7 × 70 = ₹140, ₹210, ₹490. Always finish by adding the shares back: 140 + 210 + 490 = 840 ✔. This total-parts method solves every sharing question ever set." },
      { h: "Step 2 — Simplify first, always", body: "Divide both terms by their HCF: 24:36 → 2:3. Fractions become ratios by clearing denominators: 1/2 : 1/3 multiply by LCM 6 → 3:2. A ratio in simplest form is the only safe form to compare, chain or share with — unsimplified ratios hide equalities like 4:6 = 2:3." },
      { h: "Step 3 — Chaining A:B and B:C", body: "Make the shared letter's numbers EQUAL using LCM. A:B = 2:3 and B:C = 4:5: B appears as 3 and 4, LCM 12. Scale: A:B = 8:12, B:C = 12:15. Chain reads off: A:B:C = 8:12:15, and A:C = 8:15. This chaining move unlocks three-person shares, combined mixtures and linked age problems." },
      { h: "Step 4 — Duplicate family", body: "Duplicate ratio of a:b = a²:b² (3:4 → 9:16). Triplicate = a³:b³. Sub-duplicate = √a:√b (9:16 → 3:4). These appear in geometry scaling (areas scale as duplicate ratios of sides) and in direct 'find the duplicate ratio' one-liners. Name which one is asked before squaring anything." },
    ],
    visual: {
      title: "📊 See it: ₹840 shared in 2:3:7",
      head: ["Person", "Parts", "One part ₹70 × parts", "Share"],
      rows: [
        ["A", "2", "2 × 70", "₹140"],
        ["B", "3", "3 × 70", "₹210"],
        ["C", "7", "7 × 70", "₹490"],
        ["Total", "12 parts", "840 ÷ 12 = ₹70", "₹840 ✔"],
      ],
      note: "The one-part value is the engine: total ÷ total parts. Every sharing, mixture and partnership question is this table in costume.",
    },
    examples: [
      { title: "Example 1 (easy) — Sharing money", steps: ["Share ₹840 in the ratio 2:3:7.", "Total parts = 2 + 3 + 7 = 12. One part = 840 ÷ 12 = ₹70.", "Shares: 140, 210, 490. Check: 140 + 210 + 490 = 840 ✔."], answer: "₹140, ₹210, ₹490" },
      { title: "Example 2 (medium) — Chaining ratios", steps: ["A:B = 2:3 and B:C = 4:5. Find A:B:C.", "Make B equal: LCM(3, 4) = 12. A:B = 8:12; B:C = 12:15.", "Read across: A:B:C = 8:12:15 (so A:C = 8:15)."], answer: "A:B:C = 8:12:15" },
      { title: "Example 3 (exam level) — Ratio from a value", steps: ["Two numbers are in ratio 3:5. The smaller is 45. Find the larger.", "Smaller is 3 parts = 45, so one part = 15.", "Larger = 5 parts = 5 × 15 = 75. Check: 45:75 simplifies to 3:5 ✔."], answer: "75" },
    ],
    checks: [
      { q: "₹840 is shared in the ratio 2:3:7. The largest share is:", options: ["₹210", "₹350", "₹490", "₹420"], answer: 2, why: "Total parts 12; one part = ₹70; largest = 7 × 70 = ₹490." },
      { q: "If A:B = 2:3 and B:C = 4:5, then A:C is:", options: ["8:15", "2:5", "6:5", "8:12"], answer: 0, why: "Equalise B at 12: A:B = 8:12, B:C = 12:15, so A:C = 8:15." },
      { q: "The duplicate ratio of 3:4 is:", options: ["6:8", "9:16", "3:4", "9:12"], answer: 1, why: "Duplicate ratio squares both terms: 3²:4² = 9:16." },
    ],
    misconceptions: [
      "Writing units inside a ratio ('₹2:₹3'). A ratio is unitless — units live in the shares, not the comparison.",
      "Reading a:b as a fraction a/b and then as a percentage without being asked. Ratio, fraction and percent are cousins, not twins.",
      "Chaining A:B with B:C without equalising B first. 2:3 and 4:5 do NOT chain to 2:3:5.",
    ],
    memory: "🧠 Memory hook: 'Total parts, one part, multiply out — then add back to check.' Equalise the middle letter before chaining.",
    examLens: "Ratio is 🔴 MUST-DO in Apexia's mapping for every profile, and it re-enters inside Mixture, Partnership and Ages. Foundation papers ask sharing and simplification; higher levels chain ratios and use the duplicate family. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "a:b splits the whole into a + b parts; one part = total ÷ (a + b).",
      "Simplify by HCF before anything; clear fraction denominators with LCM.",
      "Chain by equalising the shared letter (LCM), then read across.",
      "Duplicate = squares, triplicate = cubes, sub-duplicate = square roots.",
    ],
  },

  "mathematics/ratio-mixture/proportion-its-four-brothers-2": {
    key: "mathematics/ratio-mixture/proportion-its-four-brothers-2",
    objectives: [
      "Test and use proportion: product of extremes = product of means.",
      "Find mean, third and fourth proportionals on sight.",
      "Set up direct and inverse proportion tables before computing.",
    ],
    whyItMatters: "Proportion is ratio with an equals sign — and it powers work-time, speed, scaling and map problems across WB papers. Its named brothers (mean/third/fourth proportional) are favourite one-line MCQs: ten seconds each if recognised, a full minute if derived from scratch.",
    foundation: "You need Ratio Basics: simplifying, and a:b as a comparison. Four quantities a, b, c, d are in proportion (a:b :: c:d) when a/b = c/d. Everything in this lesson is that one equality wearing different masks.",
    steps: [
      { h: "Step 1 — The cross-product law", body: "a:b :: c:d means a/b = c/d, so a × d = b × c — extremes (a, d) multiply to the same as means (b, c). Test 4:6 :: 8:12: 4 × 12 = 48 and 6 × 8 = 48 ✔ in proportion. Find a missing term by solving the product equation: 3:x :: 5:15 → 3 × 15 = 5x → x = 9. This single move answers every 'fourth value unknown' question." },
      { h: "Step 2 — The three named brothers", body: "Mean proportional between a and b = √(ab): between 4 and 9, √36 = 6. Third proportional to a, b = b²/a: to 4 and 6, 36/4 = 9. Fourth proportional to a, b, c = bc/a: to 3, 6, 8, (6 × 8)/3 = 16. Each is just the cross-product law with a repeated term — derive, don't memorise blindly." },
      { h: "Step 3 — Direct proportion: together they grow", body: "More metres of cloth cost more money; more identical machines produce more parts. Set a two-row table (quantity | result) and multiply across. If 5 kg costs ₹200, 8 kg costs 200 × 8/5 = ₹320. The ratio result-per-unit stays constant — that constancy IS the proportion." },
      { h: "Step 4 — Inverse proportion: product stays fixed", body: "More workers finish the same job in fewer days; higher speed covers fixed distance in less time. Here the PRODUCT is constant: 12 workers × 20 days = 240 worker-days, so 16 workers need 240 ÷ 16 = 15 days. Before computing, ask: 'if one goes up, does the other go up (direct) or down (inverse)?' That one question chooses the method." },
    ],
    visual: {
      title: "📊 See it: the proportion family on one card",
      head: ["Name", "Shape", "Worked value"],
      rows: [
        ["Mean proportional of 4, 9", "√(4 × 9)", "6"],
        ["Third proportional to 4, 6", "6² ÷ 4", "9"],
        ["Fourth proportional to 3, 6, 8", "(6 × 8) ÷ 3", "16"],
        ["Inverse: 12 workers, 20 days", "12 × 20 ÷ 16 workers", "15 days"],
      ],
      note: "Four names, one law: extremes × extremes = means × means, or a product held constant.",
    },
    examples: [
      { title: "Example 1 (easy) — Missing term", steps: ["Find x: 3:x :: 5:15.", "Extremes × means: 3 × 15 = 5 × x.", "45 = 5x, so x = 9."], answer: "x = 9" },
      { title: "Example 2 (medium) — Mean proportional", steps: ["Mean proportional between 4 and 16.", "√(4 × 16) = √64 = 8.", "Check proportion: 4:8 :: 8:16 (both halve) ✔."], answer: "8" },
      { title: "Example 3 (exam level) — Inverse proportion", steps: ["12 workers finish a job in 20 days. How long will 16 workers take (same rate)?", "Total work = 12 × 20 = 240 worker-days.", "Days for 16 workers = 240 ÷ 16 = 15 days."], answer: "15 days" },
    ],
    checks: [
      { q: "The mean proportional between 4 and 16 is:", options: ["6", "8", "10", "32"], answer: 1, why: "√(4 × 16) = √64 = 8." },
      { q: "The third proportional to 4 and 6 is:", options: ["8", "9", "12", "24"], answer: 1, why: "Third proportional = b²/a = 36/4 = 9." },
      { q: "12 workers can finish a work in 20 days. 16 workers (same rate) will finish it in:", options: ["25 days", "15 days", "18 days", "30 days"], answer: 1, why: "Inverse proportion: total = 12 × 20 = 240 worker-days; 240 ÷ 16 = 15 days." },
    ],
    misconceptions: [
      "Applying direct proportion to worker-day problems. Workers × days is a fixed product — inverse. More workers, FEWER days.",
      "Swapping extremes and means. In a:b :: c:d, extremes are the outer pair (a, d); means are the inner pair (b, c).",
      "Memorising the brothers as unrelated formulas. All three are the cross-product law with one term repeated — re-derive when unsure.",
    ],
    memory: "🧠 Memory hook: 'Outers equal inners.' For workers and days, multiply first — the job size never changes.",
    examLens: "A MUST-DO companion to Ratio in Apexia's mapping. Named proportionals are reliable one-liners at all levels; inverse proportion returns inside Time & Work and Speed chapters. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "a:b :: c:d ⟺ a × d = b × c (extremes = means).",
      "Mean √(ab); third b²/a; fourth bc/a — all one law.",
      "Direct: ratio constant. Inverse: product constant (workers × days).",
      "Ask 'up with up, or up with down?' before choosing the method.",
    ],
  },

  "mathematics/ratio-mixture/partnership-money-in-profit-out-3": {
    key: "mathematics/ratio-mixture/partnership-money-in-profit-out-3",
    objectives: [
      "Share profit in the ratio capital × time — never capital alone when durations differ.",
      "Handle partners who join late or leave early by counting only active months.",
      "Recover a missing capital or duration from a given profit share.",
    ],
    whyItMatters: "Partnership is a guaranteed, formula-clean family in WB arithmetic papers — and the most common way students lose it is sharing by capital alone when one partner joined late. This lesson makes capital × time automatic.",
    foundation: "You need Ratio Basics (total-parts sharing). One more idea: money earns profit for every month it stays invested, so a rupee invested for 12 months works three times as hard as the same rupee for 4 months. Profit share follows capital × time.",
    steps: [
      { h: "Step 1 — The earning unit: capital × months", body: "Convert every partner's investment into capital-months. A invests ₹6,000 for 12 months = 72,000 capital-months. B invests ₹8,000 for 6 months = 48,000. Profit ratio = 72,000 : 48,000 = 3:2 — even though B put in more money, A's money worked longer. On a profit of ₹5,000: A gets 3/5 × 5,000 = ₹3,000, B gets ₹2,000." },
      { h: "Step 2 — Late joiners and early leavers", body: "Count only the months the money was actually in. A starts with ₹12,000 for the full 12 months = 144,000. B joins after 4 months with ₹16,000, so B's money works 8 months = 128,000. Ratio 144:128 = 9:8. Salary-paid partners (working partners) are handled after: deduct any agreed salary from profit first, share the rest by capital × time — only if the problem states it." },
      { h: "Step 3 — Reverse questions", body: "Given shares, work backwards: equal durations mean shares ARE the capital ratio; equal capitals mean shares are the time ratio. If A and B invest equally but A stays 12 months and B stays 9, profits split 12:9 = 4:3. If a partner's share and the ratio are known, recover their capital-months, then divide by their months to get capital." },
      { h: "Step 4 — The checking habit", body: "Shares must add back to the total profit, and the partner with more capital-months must get more. Two-second sanity check, every time — it catches the capital-alone trap before the examiner does." },
    ],
    visual: {
      title: "📊 See it: why time beats headline capital",
      head: ["Partner", "Capital", "Months in", "Capital-months", "Share of ₹5,000"],
      rows: [
        ["A", "₹6,000", "12", "72,000", "3 parts → ₹3,000"],
        ["B", "₹8,000", "6", "48,000", "2 parts → ₹2,000"],
        ["Ratio", "3:4 by capital alone (wrong)", "—", "3:2 (correct)", "Total ₹5,000 ✔"],
      ],
      note: "B invested more yet earns less — his money arrived late. Capital × time, never capital alone, is the whole lesson in one table.",
    },
    examples: [
      { title: "Example 1 (easy) — Same duration", steps: ["A invests ₹5,000 and B ₹3,000 for the same full year. Profit ₹4,000.", "Equal time, so profit ratio = capital ratio = 5:3.", "A: 5/8 × 4,000 = ₹2,500; B: ₹1,500. Sum 4,000 ✔."], answer: "A ₹2,500, B ₹1,500" },
      { title: "Example 2 (medium) — Different durations", steps: ["A: ₹6,000 for 12 months. B: ₹8,000 for 6 months. Profit ₹5,000.", "Capital-months: A 72,000; B 48,000 → ratio 3:2.", "A: 3/5 × 5,000 = ₹3,000; B: ₹2,000."], answer: "A ₹3,000, B ₹2,000" },
      { title: "Example 3 (exam level) — Late joiner", steps: ["A starts with ₹12,000. After 4 months B joins with ₹16,000. Year-end profit ₹3,400; find the shares.", "A: 12,000 × 12 = 144,000. B: 16,000 × 8 = 128,000. Ratio = 9:8 (17 parts).", "One part = 3,400 ÷ 17 = ₹200. A: ₹1,800; B: ₹1,600. Sum 3,400 ✔."], answer: "A ₹1,800, B ₹1,600" },
    ],
    checks: [
      { q: "In a partnership, profit is shared in the ratio of:", options: ["Capital only", "Time only", "Capital × time", "Always equally"], answer: 2, why: "A rupee earns for every month it stays invested: profit follows capital × time (capital-months)." },
      { q: "A invests ₹6,000 for 12 months and B invests ₹8,000 for 6 months. Their profit ratio is:", options: ["2:3", "3:2", "1:1", "4:3"], answer: 1, why: "72,000 : 48,000 = 3:2. B's bigger capital worked only half the year." },
      { q: "A profit of ₹5,000 is shared in the ratio 3:2. A's share is:", options: ["₹2,000", "₹2,500", "₹3,000", "₹3,500"], answer: 2, why: "A gets 3 of 5 parts: 3/5 × 5,000 = ₹3,000." },
    ],
    misconceptions: [
      "Sharing by capital alone when durations differ — the classic partnership trap. Always convert to capital-months first.",
      "Counting a late joiner's months from January. B joining after 4 months works 12 − 4 = 8 months, not 12 and not 4.",
      "Forgetting the add-back check. Shares that do not total the profit are wrong, however elegant the ratio looked.",
    ],
    memory: "🧠 Memory hook: 'Money × months earns the money.' Convert everyone to capital-months, then share by total parts.",
    examLens: "Partnership sits inside the MUST-DO Ratio unit in Apexia's mapping for all profiles; late-joiner forms are the standard Clerkship/WBCS step-up. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Profit ratio = capital × time for each partner (capital-months).",
      "Late joiners count only active months; leavers stop at exit.",
      "Equal time → capital ratio; equal capital → time ratio (reverse questions).",
      "Shares must sum to the total profit — check before moving on.",
    ],
  },
};
