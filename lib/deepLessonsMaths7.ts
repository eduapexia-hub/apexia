/* Step 592: Ratio unit lessons 4–5. Builder-led focused review in Step 614. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_MIX: Record<string, DeepLesson> = {
  "mathematics/ratio-mixture/mixture-alligation-the-cross-method-4": {
    key: "mathematics/ratio-mixture/mixture-alligation-the-cross-method-4",
    objectives: [
      "Use alligation to find ingredient ratios for a feasible target unit cost or compatible concentration.",
      "Never swap the cross differences — cheaper quantity takes the DEARER-side gap.",
      "Check any alligation answer with a weighted-average calculation.",
    ],
    whyItMatters: "Mixing items of different unit costs or strengths can create a weighted average. Understanding that average first makes the alligation shortcut easier to use and check.",
    foundation: "First review ratios, fractions and averages. If quantities can be added and total cost is the sum of component costs, mixture cost per unit is total cost ÷ total quantity. A selling price is not necessarily this cost: profit or other charges change it. For compatible measures and weights, alligation works backwards from a weighted average to a mixing ratio.",
    steps: [
      { h: "Step 1 — The cross, drawn correctly", body: "Suppose two positive quantities q₁ and q₂ have unit costs L < H and target cost M. With no extra costs and additive quantities, q₁L + q₂H = (q₁ + q₂)M, so q₁(M − L) = q₂(H − M). Thus cheaper : dearer = (H − M) : (M − L). The gap from the dearer price is written beside the cheaper ingredient and gives the CHEAPER ingredient's parts; the other gap gives the dearer's parts. For ₹50 and ₹80 targeting ₹65, the gaps 15 and 15 give 1:1. For both ingredients in positive amounts, the target must lie strictly between the two costs." },
      { h: "Step 2 — Milk and water (one price is zero)", body: "Pure milk costing ₹60/litre mixed with water assumed free (₹0) to obtain a blend costing ₹40/litre: cross gaps are 60 − 40 = 20 (beside water) and 40 − 0 = 40 (beside milk) → water:milk = 20:40 = 1:2, so milk:water = 2:1. Sanity check by value: 2 L milk (₹120) + 1 L water in 3 L gives ₹40/litre ✔. The cheap ingredient always takes the bigger share when the target sits closer to the cheap price." },
      { h: "Step 3 — Strengths and percentages too", body: "The cross can work for compatible additive quantities and weighted per-unit values, such as a mass-weighted concentration. Use the same concentration basis and suitable weights; volume-based concentrations need volumes to be additive for this simple model. Mixing 30% and 50% solutions to get 45%: gaps 50 − 45 = 5 (beside 30%) and 45 − 30 = 15 (beside 50%) → ratio 5:15 = 1:3, more of the 50% because 45 sits nearer 50. Read the target's position: the nearer ingredient dominates. That one glance estimates the answer before you compute." },
      { h: "Step 4 — Verify with the weighted average", body: "For positive quantities, test the ratio with the weighted average: (q₁p₁ + q₂p₂) ÷ (q₁ + q₂) must equal the target. For 1:1 teas at 50 and 80: (50 + 80)/2 = 65 ✔. Ten seconds of checking converts a memorised diagram into a proof — and catches a swapped cross instantly, because a swapped unequal ratio misses the target; with equal gaps 1:1 is unchanged by swapping, so use an unequal-gap example to test orientation." },
      { h: "Step 5 — Feasibility and unequal gaps", body: "For prices ₹40 and ₹70, a target ₹62.50 has gaps ₹7.50 and ₹22.50, giving cheaper : dearer = 1:3. Check: (1×40 + 3×70)/4 = ₹62.50. A target outside ₹40–₹70 is impossible using only these two costs and nonnegative quantities. At an endpoint only the matching ingredient is used; if both prices are equal and match the target, any ratio works, so the cross 0:0 does not identify a unique ratio." },
    ],
    visual: {
      title: "📊 See it: the alligation cross (teas ₹50 & ₹80 → ₹65)",
      head: ["Ingredient", "Price", "Gap from other price (parts of this ingredient)", "Quantity share"],
      rows: [
        ["Cheaper tea", "₹50", "80 − 65 = 15", "15 parts"],
        ["Dearer tea", "₹80", "65 − 50 = 15", "15 parts"],
        ["Mixture (target)", "₹65", "Ratio 15:15", "1:1 — check: (50+80)/2 = 65 ✔"],
      ],
      note: "Draw the X every time. The gap computed from the dearer price feeds the cheaper ingredient — opposite corners, opposite quantities.",
    },
    examples: [
      { title: "Example 1 (easy) — Teas", steps: ["Mix teas at ₹50/kg and ₹80/kg to get a blend with ingredient cost ₹65/kg, with no extra costs.", "Cross gaps: 80 − 65 = 15 beside the ₹50 tea; 65 − 50 = 15 beside the ₹80 tea.", "Ratio cheaper:dearer = 15:15 = 1:1."], answer: "1:1 (equal quantities)" },
      { title: "Example 2 (medium) — Milk and water", steps: ["In what ratio should milk costing ₹60/L be mixed with free water to get a mixture costing ₹40/L, with additive volumes and no extra costs?", "Cross gaps: 60 − 40 = 20 beside water; 40 − 0 = 40 beside milk.", "Water:milk = 20:40 = 1:2, so milk:water = 2:1. Check: (2×60 + 1×0)/3 = 40 ✔."], answer: "Milk : water = 2:1" },
      { title: "Example 3 (exam level) — Solution strengths", steps: ["Mix 30% and 50% alcohol solutions by mass to obtain a 45% solution by mass.", "Cross gaps: 50 − 45 = 5 beside the 30% solution; 45 − 30 = 15 beside the 50% solution.", "Ratio = 5:15 = 1:3. Check: (1×30 + 3×50)/4 = 180/4 = 45% ✔."], answer: "1:3 (one part 30%, three parts 50%)" },
    ],
    checks: [
      { q: "Teas costing ₹50/kg and ₹80/kg are mixed to make a blend costing ₹65/kg with no extra costs. The ratio (cheaper : dearer) is:", options: ["1:1", "1:2", "2:1", "3:2"], answer: 0, why: "Cross gaps: 80 − 65 = 15 and 65 − 50 = 15 → 15:15 = 1:1." },
      { q: "Milk at ₹60 per litre is mixed with water (₹0) to make a mixture worth ₹40 per litre. Milk : water is:", options: ["1:2", "2:1", "1:1", "3:2"], answer: 1, why: "Gaps: 60 − 40 = 20 (water's share), 40 − 0 = 40 (milk's share) → water:milk = 1:2, so milk:water = 2:1." },
      { q: "In what ratio must a ₹40/kg ingredient and a ₹70/kg ingredient be mixed to get a blend costing ₹55/kg with no extra costs?", options: ["2:1", "1:2", "1:1", "3:1"], answer: 2, why: "Gaps: 70 − 55 = 15 (cheaper's share) and 55 − 40 = 15 (dearer's share) → 1:1. Check: (40 + 70)/2 = 55 ✔." },
      { q: "With no extra costs, what ratio of ₹40/kg to ₹70/kg produces a blend costing ₹62.50/kg?", options: ["3:1", "1:3", "1:1", "2:1"], answer: 1, why: "Gaps 70 − 62.5 = 7.5 for the cheaper ingredient and 62.5 − 40 = 22.5 for the dearer give 1:3. Check: (40 + 3×70)/4 = 62.5." },
    ],
    misconceptions: [
      "Placing each gap beside its own price. The cross is an X: each difference feeds the OPPOSITE ingredient.",
      "Trusting the diagram without the weighted-average check. A swapped unequal-gap ratio fails the weighted-average check; equal-gap ratios are symmetric and cannot reveal a swap.",
      "Trying alligation when quantities (not per-unit values) are what is given and totalled. If total value and total quantity are given, compute the average directly instead.",
    ],
    memory: "🧠 Memory hook: 'Cross the gaps, feed the other side, prove it with the average.' Nearer price, bigger share.",
    examLens: "These are original supplementary teaching examples, not past questions. The historical WBPSC Clerkship 2023 syllabus lists ratio, proportions and average but does not explicitly name alligation; verify the applicable official syllabus for each exam and cycle.",
    recap: [
      "Alligation: diagonal gaps, each feeding the opposite ingredient's quantity.",
      "Target nearer one price → that ingredient takes the larger share.",
      "Works for suitable additive quantities and a compatible weighted cost or concentration; verify the basis and units.",
      "Always verify: weighted average of your ratio must hit the target.",
    ],
  },

  "mathematics/ratio-mixture/replacement-average-mixture-patterns-5": {
    key: "mathematics/ratio-mixture/replacement-average-mixture-patterns-5",
    objectives: [
      "Find milk left after repeated draw-and-refill operations: V(1 − x/V)ⁿ.",
      "Compute weighted averages for mixed quantities at different prices.",
      "Recognise replacement costumes (drawn out, replaced with water, repeated).",
    ],
    whyItMatters: "A replacement problem shows why removing a fraction of a well-mixed liquid repeatedly causes multiplicative change. Weighted averages connect the result to mixture composition.",
    foundation: "Review fractions, ratios and percentage multipliers. For a thoroughly mixed vessel with a fixed volume and a fixed amount drawn each time, each draw removes the same fraction of the milk currently present. Refilling with water adds no milk, so the milk remaining is multiplied by the fraction kept.",
    steps: [
      { h: "Step 1 — One replacement, honestly", body: "A vessel holds 60 L of pure milk. Draw out 6 L and refill to 60 L with water; mix thoroughly before the next draw. The draw removes 6/60 = 1/10 of the contents — all of it milk the first time — leaving 54 L milk. Now the vessel is 54 L milk + 6 L water, thoroughly mixed. Every later draw removes milk and water in the CURRENT proportion, which is the whole subtlety of the topic." },
      { h: "Step 2 — The power formula", body: "Let V > 0 be the fixed total volume, 0 ≤ x ≤ V the volume drawn each time, and n a nonnegative whole number of draw-and-refill operations. Mix thoroughly before every draw; refill with the same x litres of milk-free water. Each operation keeps the fraction (1 − x/V) of the milk. If n = 0, milk remains at its initial amount M₀. For n ≥ 1, milk after n operations is M₀ × (1 − x/V)ⁿ; initially pure milk has M₀ = V. At x = 0 no milk is removed; at x = V and n ≥ 1 no milk remains. For 60 L with 6 L drawn twice: 60 × (0.9)² = 60 × 0.81 = 48.6 L. For 80 L with 8 L drawn twice: 80 × 0.81 = 64.8 L. Same shape as depreciation — because both are 'lose the same fraction repeatedly'." },
      { h: "Step 3 — Weighted average mixtures", body: "When quantities at known prices are simply poured together (no drawing out): average price = (q₁p₁ + q₂p₂) ÷ (q₁ + q₂). Mixing 2 kg at ₹30 with 3 kg at ₹50: total value 60 + 150 = ₹210 over 5 kg = ₹42/kg. This is also your alligation verification tool from the previous lesson — the two lessons are one idea read in two directions." },
      { h: "Step 4 — Reading the costume", body: "For repeated draw-and-refill, first check thorough mixing, fixed volume and draw, and milk-free refill; a draw-refill pair is one operation. The power formula is not automatic if those assumptions change. Keywords 'mixed together' with quantities and prices → weighted average, or alligation backwards if a ratio is asked. Decide which direction the question runs before computing." },
      { h: "Step 5 — Adding one component", body: "If milk and water are 2:1 in 30 L, milk is 20 L and water is 10 L. Add 10 L of water: milk stays 20 L, water becomes 20 L, and the new ratio is 1:1. Keeping track of the unchanged component avoids treating both parts as if they grew." },
    ],
    visual: {
      title: "📊 See it: milk decaying in a 60 L vessel (6 L drawn each time)",
      head: ["Stage", "Milk before draw", "Fraction kept", "Milk after refill"],
      rows: [
        ["Start", "60 L (pure)", "—", "60 L"],
        ["After 1st replacement", "60 L", "× 0.9", "54 L"],
        ["After 2nd replacement", "54 L", "× 0.9", "48.6 L"],
        ["After 3rd replacement", "48.6 L", "× 0.9", "43.74 L"],
      ],
      note: "Each draw removes 6 L of MIXTURE, not 6 L of milk — so the milk lost shrinks every round. Multiplication by 0.9 captures this; subtracting 6 each time does not.",
    },
    examples: [
      { title: "Example 1 (easy) — One replacement", steps: ["60 L pure milk; 6 L drawn out and replaced with water. Milk left?", "Fraction kept = 1 − 6/60 = 0.9.", "Milk = 60 × 0.9 = 54 L."], answer: "54 L milk (6 L water)" },
      { title: "Example 2 (medium) — Two replacements", steps: ["80 L pure milk; 8 L drawn and replaced with water, twice. Milk left?", "Fraction kept each time = 1 − 8/80 = 0.9. Two operations: 0.9² = 0.81.", "Milk = 80 × 0.81 = 64.8 L."], answer: "64.8 L milk" },
      { title: "Example 3 (exam level) — Weighted average", steps: ["A grocer mixes 2 kg of rice at ₹30/kg with 3 kg at ₹50/kg. Average price per kg?", "Total value = 2 × 30 + 3 × 50 = 60 + 150 = ₹210.", "Total quantity 5 kg → 210 ÷ 5 = ₹42/kg."], answer: "₹42 per kg" },
    ],
    checks: [
      { q: "A vessel has 60 litres of pure milk. 6 litres are drawn out and replaced with water. The milk remaining is:", options: ["54 litres", "50 litres", "56 litres", "48 litres"], answer: 0, why: "Milk = 60 × (1 − 6/60) = 60 × 0.9 = 54 litres." },
      { q: "From 80 litres of pure milk, 8 litres are drawn and replaced with water; the vessel is thoroughly mixed and this is repeated once more (2 operations). Milk left is:", options: ["64 litres", "64.8 litres", "62 litres", "66.4 litres"], answer: 1, why: "Milk = 80 × (1 − 8/80)² = 80 × 0.81 = 64.8 litres." },
      { q: "2 kg of rice at ₹30/kg is mixed with 3 kg at ₹50/kg. The average price of the mixture is:", options: ["₹40/kg", "₹42/kg", "₹45/kg", "₹38/kg"], answer: 1, why: "Total value = 60 + 150 = ₹210 over 5 kg → 210 ÷ 5 = ₹42/kg. (The simple average of 30 and 50 ignores quantities.)" },
      { q: "A well-mixed 20 L vessel contains 10 L milk. Draw 5 L of mixture and replace it with 5 L water. How much milk remains?", options: ["5 L", "7.5 L", "10 L", "15 L"], answer: 1, why: "The draw removes 5/20 = 1/4 of every component. Milk left = 10 × 3/4 = 7.5 L; water refill adds no milk." },
    ],
    misconceptions: [
      "Subtracting the drawn litres of milk every round (60 → 54 → 48). Later draws remove mixture, so milk decays by ×0.9 each time: 48.6, not 48.",
      "Counting a draw-refill pair as two operations. One draw + one refill = ONE operation in the exponent n.",
      "Averaging prices without weights (30 and 50 → 40). Quantities are the weights: 2 kg and 3 kg give ₹42, not ₹40.",
    ],
    memory: "🧠 Memory hook: 'Same fraction, not same litres.' For an initially pure vessel and n ≥ 1, milk left = V × (1 − x/V)ⁿ under the stated assumptions.",
    examLens: "These are original supplementary examples. The historical WBPSC Clerkship 2023 syllabus lists average and ratio but does not explicitly name replacement problems; verify each applicable exam and cycle.",
    recap: [
      "For n ≥ 1 in an initially pure, well-mixed vessel with fixed volume, fixed draw and milk-free refill, milk left = V(1 − x/V)ⁿ; n = 0 leaves the initial amount unchanged.",
      "The amount of milk is multiplied by the same remaining fraction each round under those assumptions.",
      "Poured-together mixtures: weighted average = total value ÷ total quantity.",
      "Alligation and weighted average are one idea in two directions — verify either with the other.",
    ],
  },
};
