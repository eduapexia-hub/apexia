/* Step 591 (Learn Phase 3, Maths Batch 6): DEEP lessons — Ratio, Proportion & Mixture lessons 1–3.
   Focused builder-led corrections in Step 613. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_RATIO: Record<string, DeepLesson> = {
  "mathematics/ratio-mixture/ratio-basics-sharing-fairly-1": {
    key: "mathematics/ratio-mixture/ratio-basics-sharing-fairly-1",
    objectives: [
      "Read a ratio as a comparison and use parts of a whole when the compared amounts form the stated total.",
      "Simplify ratios and chain A:B with B:C into A:B:C.",
      "Use duplicate, triplicate and sub-duplicate ratios without confusion.",
    ],
    whyItMatters: "Ratios compare quantities and help describe sharing, recipes and scale. Learning to interpret the quantities prepares you for proportion, partnership and mixtures.",
    foundation: "First review fractions and common factors. A ratio compares quantities: 2:3 means two parts of one quantity for every three parts of the other, not necessarily a fraction of a whole. If these two quantities together form the whole, their shares are 2/5 and 3/5. For quantities of the same kind, convert to the same unit first: 1 metre : 50 centimetres = 100 cm : 50 cm = 2:1. Ratios of different kinds, such as distance per time, can have units; they are rates.",
    steps: [
      { h: "Step 1 — Parts of a whole", body: "When a and b describe the positive parts of two groups that together make up the entire stated total, the total has a + b equal parts. A part-to-part ratio alone does not say that those groups make up a whole. Share ₹840 in 2:3:7: total parts = 12, one part = 840 ÷ 12 = ₹70, shares = 2 × 70, 3 × 70, 7 × 70 = ₹140, ₹210, ₹490. Always finish by adding the shares back: 140 + 210 + 490 = 840 ✔. The method works when the stated ratio describes all shares of the total." },
      { h: "Step 2 — Simplify or use equivalent ratios", body: "Divide both terms by their HCF: 24:36 → 2:3. Fractions become ratios by clearing denominators: 1/2 : 1/3 multiply by LCM 6 → 3:2. Equivalent ratios such as 4:6 = 2:3 can both be used; simplifying is convenient, not mandatory. Multiply or divide every term by the same nonzero factor." },
      { h: "Step 3 — Chaining A:B and B:C", body: "Make the shared letter's numbers EQUAL using LCM. A:B = 2:3 and B:C = 4:5: B appears as 3 and 4, LCM 12. Scale: A:B = 8:12, B:C = 12:15. Chain reads off: A:B:C = 8:12:15, and A:C = 8:15. This chaining move unlocks three-person shares, combined mixtures and linked age problems." },
      { h: "Step 4 — Duplicate family", body: "Duplicate ratio of a:b = a²:b² (3:4 → 9:16). Triplicate = a³:b³. For nonnegative terms with a nonzero second term, sub-duplicate = √a:√b (9:16 → 3:4). These appear in geometry scaling (areas scale as duplicate ratios of sides) and in direct 'find the duplicate ratio' one-liners. Name which one is asked before squaring anything." },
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
      note: "Here the three shares together form the given total, so one part is total ÷ total parts. Other problems may need additional conditions.",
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
      { q: "Red and yellow balls together make a whole collection in the ratio 2:3. What fraction are red?", options: ["2/3", "2/5", "3/5", "1/2"], answer: 1, why: "There are 2 + 3 = 5 parts in the whole; red is 2 of those 5 parts. 2/3 compares red with yellow, not red with the whole." },
    ],
    misconceptions: [
      "Cancelling unlike units before converting: 1 m : 50 cm = 2:1, not 1:50. Same-kind units cancel after conversion; a rate comparing different kinds can retain units.",
      "Confusing part-to-part with part-to-whole: for two groups in ratio 2:3, the first is 2/3 of the second, but 2/5 of their combined total.",
      "Chaining A:B with B:C without equalising B first. 2:3 and 4:5 do NOT chain to 2:3:5.",
    ],
    memory: "🧠 Memory hook: 'Total parts, one part, multiply out — then add back to check.' Equalise the middle letter before chaining.",
    examLens: "WBPSC Clerkship 2023 Part I lists ratio and proportions. This is evidence for that historical cycle, not all exams or a particular question frequency. Examples and checks here are original.",
    recap: [
      "If a and b are the parts of the two groups forming the stated whole, one part = total ÷ (a + b).",
      "Equivalent ratios can be simplified by a common factor or used as they are; clearing denominators can make comparison easier.",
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
    whyItMatters: "Proportion is an equality between ratios. It helps model scaling and certain constant-rate work or travel situations; assumptions matter.",
    foundation: "First review ratios, fractions and multiplication. Four quantities a, b, c, d are in proportion (a:b :: c:d) when a/b = c/d, with b and d nonzero. For real-world examples below, the quantities are positive.",
    steps: [
      { h: "Step 1 — The cross-product law", body: "With b and d nonzero, a:b :: c:d means a/b = c/d. Multiplying both sides by bd gives a × d = b × c — extremes (a, d) multiply to the same as means (b, c). Test 4:6 :: 8:12: 4 × 12 = 48 and 6 × 8 = 48 ✔ in proportion. Find a missing term by solving the product equation: 3:x :: 5:15 → 3 × 15 = 5x → x = 9. Check that the resulting denominators are nonzero and that the answer satisfies the original proportion." },
      { h: "Step 2 — The three named brothers", body: "For positive a and b, their positive mean proportional x satisfies a:x = x:b, so x² = ab and x = √(ab): between 4 and 9, x = 6. The third proportional x to positive a, b satisfies a:b = b:x, so x = b²/a: for 4, 6 it is 9. The fourth proportional x to positive a, b, c satisfies a:b = c:x, so x = bc/a: for 3, 6, 8 it is 16. These follow from cross-products." },
      { h: "Step 3 — Direct proportion: together they grow", body: "At a fixed price per metre, more cloth costs proportionally more; identical machines at the same rate and running time can produce proportionally more parts. Set a two-row table (quantity | result) and multiply across. If 5 kg costs ₹200, 8 kg costs 200 × 8/5 = ₹320. The ratio result-per-unit stays constant — that constancy IS the proportion." },
      { h: "Step 4 — Inverse proportion: product stays fixed", body: "For a fixed job, identical constant worker rates and equal working hours each day, workers × days is constant. For a fixed distance, constant speed × time is constant: 12 workers × 20 days = 240 worker-days, so 16 workers need 240 ÷ 16 = 15 days. A direction change is only a hint: verify constant ratio for direct proportion or constant product for inverse proportion. Two quantities may both rise without being proportional, for example 1→1 and 2→4." },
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
      note: "In a proportion, the product of the extremes equals the product of the means. In a fixed-work inverse model, workers × days stays constant.",
    },
    examples: [
      { title: "Example 1 (easy) — Missing term", steps: ["Find x: 3:x :: 5:15.", "Product of extremes equals product of means: 3 × 15 = 5 × x.", "45 = 5x, so x = 9."], answer: "x = 9" },
      { title: "Example 2 (medium) — Mean proportional", steps: ["Mean proportional between 4 and 16.", "√(4 × 16) = √64 = 8.", "Check proportion: 4:8 :: 8:16 (both halve) ✔."], answer: "8" },
      { title: "Example 3 (exam level) — Inverse proportion", steps: ["12 workers finish a job in 20 days. How long will 16 workers take (same rate)?", "Total work = 12 × 20 = 240 worker-days.", "Days for 16 workers = 240 ÷ 16 = 15 days."], answer: "15 days" },
    ],
    checks: [
      { q: "The mean proportional between 4 and 16 is:", options: ["6", "8", "10", "32"], answer: 1, why: "√(4 × 16) = √64 = 8." },
      { q: "The third proportional to 4 and 6 is:", options: ["8", "9", "12", "24"], answer: 1, why: "Third proportional = b²/a = 36/4 = 9." },
      { q: "12 workers can finish a work in 20 days. 16 workers (same rate) will finish it in:", options: ["25 days", "15 days", "18 days", "30 days"], answer: 1, why: "Inverse proportion: total = 12 × 20 = 240 worker-days; 240 ÷ 16 = 15 days." },
      { q: "When x goes from 1 to 2, y goes from 1 to 4. Is y directly proportional to x?", options: ["Yes, both increase", "No, y/x changes", "Yes, their sum rises", "No, x is constant"], answer: 1, why: "Direct proportion requires a constant y/x. Here y/x is 1 in the first case and 2 in the second, so increasing together is not enough." },
    ],
    misconceptions: [
      "Assuming workers × days is fixed without checking: it requires a fixed job and identical constant rates and working hours.",
      "Swapping extremes and means. In a:b :: c:d, extremes are the outer pair (a, d); means are the inner pair (b, c).",
      "Memorising the brothers as unrelated formulas. All three are the cross-product law with one term repeated — re-derive when unsure.",
    ],
    memory: "🧠 Memory hook: 'Outer product equals inner product.' For worker-days, first check that the work and rates are fixed.",
    examLens: "WBPSC Clerkship 2023 Part I lists ratio and proportions. This historical syllabus does not establish frequencies or require every named extension. These checks are original.",
    recap: [
      "When b and d are nonzero, a:b :: c:d ⟺ a × d = b × c (product of extremes equals product of means).",
      "For positive inputs: mean √(ab); third b²/a; fourth bc/a — derived from proportions.",
      "Direct: ratio constant. Inverse: product constant (workers × days).",
      "Check the stated constant ratio or constant product; increasing together alone does not prove direct proportion.",
    ],
  },

  "mathematics/ratio-mixture/partnership-money-in-profit-out-3": {
    key: "mathematics/ratio-mixture/partnership-money-in-profit-out-3",
    objectives: [
      "Apply capital × time when a problem states or assumes profit is shared in proportion to the time-weighted investments.",
      "Handle partners who join late or leave early by counting only active months.",
      "Recover a missing capital or duration from a given profit share.",
      "Calculate changing-capital weights and a working-partner salary only when the agreement specifies it.",
    ],
    whyItMatters: "Partnership examples use ratios to divide a stated profit. The agreement determines the actual sharing rule; textbook questions often explicitly use time-weighted capital.",
    foundation: "Review Ratio Basics and sharing by total parts. In the textbook model used here, partners agree that profit is proportional to invested capital multiplied by the time invested. Under that assumption, the same capital for 12 months has three times the weight of that capital for 4 months. Actual agreements can specify different arrangements.",
    steps: [
      { h: "Step 1 — The earning unit: capital × months", body: "Under the stated capital × time sharing assumption, convert each partner's investment into capital-months. A invests ₹6,000 for 12 months = 72,000 capital-months. B invests ₹8,000 for 6 months = 48,000. Profit ratio = 72,000 : 48,000 = 3:2 — even though B put in more money, A's money worked longer. On a profit of ₹5,000: A gets 3/5 × 5,000 = ₹3,000, B gets ₹2,000." },
      { h: "Step 2 — Late joiners and early leavers", body: "Count only the months the money was actually in. A starts with ₹12,000 for the full 12 months = 144,000. B joins after 4 months with ₹16,000, so B's money works 8 months = 128,000. Ratio 144:128 = 9:8. If the agreement explicitly states a working-partner salary is deducted from the stated profit before dividing the remainder by capital × time, make that deduction first; do not assume it otherwise." },
      { h: "Step 3 — Reverse questions", body: "Given shares, work backwards: equal durations mean shares ARE the capital ratio; equal capitals mean shares are the time ratio. If A and B invest equally but A stays 12 months and B stays 9, profits split 12:9 = 4:3. A profit ratio alone gives relative weights, not absolute capital. For example, if A:B profit is 3:2, A invested ₹6,000 for 12 months and B invested for 6 months, A's weight is 72,000; B's weight is (2/3) × 72,000 = 48,000; B's capital is 48,000 ÷ 6 = ₹8,000. Without a known weight or capital, the absolute capital cannot be determined." },
      { h: "Step 4 — The checking habit", body: "When all profit is shared in the assumed model, shares must add to total profit, and a partner with greater capital-months has the greater share. If a salary is separately specified, include it in the total according to the stated agreement. Two-second sanity check, every time — it catches the capital-alone trap before the examiner does." },
      { h: "Step 5 — Changing capital during the year", body: "If capital changes, split the timeline into periods and add the weights. Suppose A invests ₹4,000 for 6 months, then ₹6,000 for the next 6: A's weight is 4,000 × 6 + 6,000 × 6 = 60,000 capital-months. B invests ₹5,000 for all 12 months: 5,000 × 12 = 60,000. If profit is shared by time-weighted capital, they share equally. This works because each period contributes its own capital × time to the total weight." },
      { h: "Step 6 — A salary only when specified", body: "Suppose the stated profit is ₹6,000, and the agreement explicitly gives A a ₹1,000 salary from this profit before the remaining profit is divided 3:2 between A and B. First set aside ₹1,000. The remaining ₹5,000 gives A ₹3,000 and B ₹2,000. Including salary, A receives ₹4,000 and B ₹2,000; together they receive ₹6,000. A different agreement may use a different rule: do not invent a salary, and do not deduct it twice." },
    ],
    visual: {
      title: "📊 See it: why time beats headline capital",
      head: ["Partner", "Capital", "Months in", "Capital-months", "Share of ₹5,000"],
      rows: [
        ["A", "₹6,000", "12", "72,000", "3 parts → ₹3,000"],
        ["B", "₹8,000", "6", "48,000", "2 parts → ₹2,000"],
        ["Ratio", "3:4 by capital alone (wrong)", "—", "3:2 (correct)", "Total ₹5,000 ✔"],
      ],
      note: "Under this model B invested more but for less time, so B has the smaller time-weighted capital. Equal durations make the capital-only ratio sufficient.",
    },
    examples: [
      { title: "Example 1 (easy) — Same duration", steps: ["A invests ₹5,000 and B ₹3,000 for the same full year. Profit ₹4,000.", "Equal time, so profit ratio = capital ratio = 5:3.", "A: 5/8 × 4,000 = ₹2,500; B: ₹1,500. Sum 4,000 ✔."], answer: "A ₹2,500, B ₹1,500" },
      { title: "Example 2 (medium) — Different durations", steps: ["A: ₹6,000 for 12 months. B: ₹8,000 for 6 months. Profit ₹5,000.", "Capital-months: A 72,000; B 48,000 → ratio 3:2.", "A: 3/5 × 5,000 = ₹3,000; B: ₹2,000."], answer: "A ₹3,000, B ₹2,000" },
      { title: "Example 3 (exam level) — Late joiner", steps: ["A starts with ₹12,000. After 4 months B joins with ₹16,000. Year-end profit ₹3,400; find the shares.", "A: 12,000 × 12 = 144,000. B: 16,000 × 8 = 128,000. Ratio = 9:8 (17 parts).", "One part = 3,400 ÷ 17 = ₹200. A: ₹1,800; B: ₹1,600. Sum 3,400 ✔."], answer: "A ₹1,800, B ₹1,600" },
      { title: "Example 4 — Changing capital", steps: ["A invests ₹4,000 for 6 months, then ₹6,000 for 6 months; B invests ₹5,000 for 12 months.","A's capital-months = 24,000 + 36,000 = 60,000; B's = 60,000.","Under the stated capital × time agreement, a ₹4,000 profit is split equally."], answer: "A ₹2,000, B ₹2,000" },
    ],
    checks: [
      { q: "If the partnership agreement states that profit is proportional to time-weighted capital, the sharing ratio is:", options: ["Capital only", "Time only", "Capital × time", "Always equally"], answer: 2, why: "Under the stated textbook model, the weight for profit-sharing is capital × time (capital-months). An actual agreement can specify a different rule." },
      { q: "Under a capital × time agreement, A invests ₹6,000 for 12 months and B invests ₹8,000 for 6 months. Their profit ratio is:", options: ["2:3", "3:2", "1:1", "4:3"], answer: 1, why: "72,000 : 48,000 = 3:2. B's bigger capital worked only half the year." },
      { q: "A profit of ₹5,000 is shared in the ratio 3:2. A's share is:", options: ["₹2,000", "₹2,500", "₹3,000", "₹3,500"], answer: 2, why: "A gets 3 of 5 parts: 3/5 × 5,000 = ₹3,000." },
      { q: "Under a capital × time agreement, A invests ₹4,000 for 6 months then ₹6,000 for 6; B invests ₹5,000 for 12 months. What is the profit ratio A:B?", options: ["1:1", "4:5", "6:5", "2:1"], answer: 0, why: "A's weight is 4,000 × 6 + 6,000 × 6 = 60,000; B's is 5,000 × 12 = 60,000. The ratio is 1:1." },
      { q: "Under a capital × time agreement, A invests ₹6,000 for 12 months; B invests for 6 months. If their profit ratio A:B is 3:2, what was B's capital?", options: ["₹4,000", "₹6,000", "₹8,000", "₹12,000"], answer: 2, why: "A's weight is 72,000. B's weight is 2/3 of that, 48,000; divide by 6 months to get ₹8,000." },
      { q: "Only the profit ratio 3:2 is given under a capital × time agreement. Can the absolute capitals be uniquely determined?", options: ["Yes, ₹3 and ₹2", "Yes, ₹3,000 and ₹2,000", "No, the absolute amounts are not fixed", "Yes, both are ₹5,000"], answer: 2, why: "The ratio determines relative weights, not their absolute scale; many capital and duration combinations can fit." },
      { q: "Profit is ₹6,000. An agreement gives A ₹1,000 salary from it first, then splits the remainder 3:2 between A and B. What total does A receive?", options: ["₹3,000", "₹3,600", "₹4,000", "₹4,600"], answer: 2, why: "After salary, ₹5,000 remains. A gets 3/5 × ₹5,000 = ₹3,000, plus the specified ₹1,000 salary, totalling ₹4,000." },
    ],
    misconceptions: [
      "Using capital alone when durations differ under a capital × time agreement. First calculate capital-month weights, unless the question specifies another rule.",
      "Counting a late joiner's months from January. B joining after 4 months works 12 − 4 = 8 months, not 12 and not 4.",
      "Forgetting the add-back check. Shares that do not total the profit are wrong, however elegant the ratio looked.",
    ],
    memory: "🧠 Memory hook: 'Money × months earns the money.' Convert everyone to capital-months, then share by total parts.",
    examLens: "WBPSC Clerkship 2023 Part I lists partnership in arithmetic: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix). This historical source does not establish later-cycle applicability, question frequency, or each application. Examples and checks are original, not past questions.",
    recap: [
      "Under the stated model, profit ratio = capital × time for each partner (capital-months).",
      "Late joiners count only active months; leavers stop at exit.",
      "Equal time → capital ratio; equal capital → time ratio (reverse questions).",
      "Shares must sum to the total profit — check before moving on.",
    ],
  },
};
