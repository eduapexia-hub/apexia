/* Step 592 (Learn Phase 3, Maths Batch 7): DEEP lessons — Ratio unit lessons 4–5 (completes unit).
   Full Master Lesson Standard (§8). Every number hand-verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_MIX: Record<string, DeepLesson> = {
  "mathematics/ratio-mixture/mixture-alligation-the-cross-method-4": {
    key: "mathematics/ratio-mixture/mixture-alligation-the-cross-method-4",
    objectives: [
      "Mix two ingredients to a target price or strength using the alligation cross.",
      "Never swap the cross differences — cheaper quantity takes the DEARER-side gap.",
      "Check any alligation answer with a weighted-average calculation.",
    ],
    whyItMatters: "Mixture questions look like chemistry but are pure ratio. The alligation cross solves in fifteen seconds what algebra takes two minutes to do — a genuine speed weapon in WB papers, provided the cross is never drawn backwards.",
    foundation: "You need Ratio Basics and one extra idea: a mixture's value is the weighted average of its parts — total value ÷ total quantity. Alligation is just that average read backwards: given two prices and the target average, find the quantities.",
    steps: [
      { h: "Step 1 — The cross, drawn correctly", body: "Write the cheaper price top-left, dearer price bottom-left, target (mean) price in the middle. Subtract DIAGONALLY: top-right = dearer − mean; bottom-right = mean − cheaper. The number landing beside a price is the quantity of the OTHER ingredient. Teas at ₹50 and ₹80 mixed to ₹65: differences are 80 − 65 = 15 (lands beside ₹50) and 65 − 50 = 15 (beside ₹80) → ratio 15:15 = 1:1. Equal gaps, equal quantities — symmetry you can see." },
      { h: "Step 2 — Milk and water (one price is zero)", body: "Pure milk ₹60/litre mixed with free water (₹0) to sell at ₹40: cross gaps are 60 − 40 = 20 (beside water) and 40 − 0 = 40 (beside milk) → water:milk = 20:40 = 1:2, so milk:water = 2:1. Sanity check by value: 2 L milk (₹120) + 1 L water in 3 L gives ₹40/litre ✔. The cheap ingredient always takes the bigger share when the target sits closer to the cheap price." },
      { h: "Step 3 — Strengths and percentages too", body: "The cross works for any 'per-unit' measure: price per kg, alcohol %, milk %. Mixing 30% and 50% solutions to get 45%: gaps 50 − 45 = 5 (beside 30%) and 45 − 30 = 15 (beside 50%) → ratio 5:15 = 1:3, more of the 50% because 45 sits nearer 50. Read the target's position: the nearer ingredient dominates. That one glance estimates the answer before you compute." },
      { h: "Step 4 — Verify with the weighted average", body: "Whatever ratio the cross gives, test it: (q₁p₁ + q₂p₂) ÷ (q₁ + q₂) must equal the target. For 1:1 teas at 50 and 80: (50 + 80)/2 = 65 ✔. Ten seconds of checking converts a memorised diagram into a proof — and catches a swapped cross instantly, because a swapped ratio misses the target average." },
    ],
    visual: {
      title: "📊 See it: the alligation cross (teas ₹50 & ₹80 → ₹65)",
      head: ["Ingredient", "Price", "Diagonal gap (goes to the OTHER side)", "Quantity share"],
      rows: [
        ["Cheaper tea", "₹50", "80 − 65 = 15", "15 parts"],
        ["Dearer tea", "₹80", "65 − 50 = 15", "15 parts"],
        ["Mixture (target)", "₹65", "Ratio 15:15", "1:1 — check: (50+80)/2 = 65 ✔"],
      ],
      note: "Draw the X every time. The gap computed from the dearer price feeds the cheaper ingredient — opposite corners, opposite quantities.",
    },
    examples: [
      { title: "Example 1 (easy) — Teas", steps: ["Mix teas at ₹50/kg and ₹80/kg to get a blend worth ₹65/kg.", "Cross gaps: 80 − 65 = 15 beside the ₹50 tea; 65 − 50 = 15 beside the ₹80 tea.", "Ratio cheaper:dearer = 15:15 = 1:1."], answer: "1:1 (equal quantities)" },
      { title: "Example 2 (medium) — Milk and water", steps: ["In what ratio should milk at ₹60/L be mixed with water to get a mixture worth ₹40/L?", "Cross gaps: 60 − 40 = 20 beside water; 40 − 0 = 40 beside milk.", "Water:milk = 20:40 = 1:2, so milk:water = 2:1. Check: (2×60 + 1×0)/3 = 40 ✔."], answer: "Milk : water = 2:1" },
      { title: "Example 3 (exam level) — Solution strengths", steps: ["Mix 30% and 50% alcohol solutions to obtain a 45% solution.", "Cross gaps: 50 − 45 = 5 beside the 30% solution; 45 − 30 = 15 beside the 50% solution.", "Ratio = 5:15 = 1:3. Check: (1×30 + 3×50)/4 = 180/4 = 45% ✔."], answer: "1:3 (one part 30%, three parts 50%)" },
    ],
    checks: [
      { q: "Teas costing ₹50/kg and ₹80/kg are mixed to make a blend worth ₹65/kg. The ratio (cheaper : dearer) is:", options: ["1:1", "1:2", "2:1", "3:2"], answer: 0, why: "Cross gaps: 80 − 65 = 15 and 65 − 50 = 15 → 15:15 = 1:1." },
      { q: "Milk at ₹60 per litre is mixed with water (₹0) to make a mixture worth ₹40 per litre. Milk : water is:", options: ["1:2", "2:1", "1:1", "3:2"], answer: 1, why: "Gaps: 60 − 40 = 20 (water's share), 40 − 0 = 40 (milk's share) → water:milk = 1:2, so milk:water = 2:1." },
      { q: "In what ratio must a ₹40/kg ingredient and a ₹70/kg ingredient be mixed to get ₹55/kg?", options: ["2:1", "1:2", "1:1", "3:1"], answer: 2, why: "Gaps: 70 − 55 = 15 (cheaper's share) and 55 − 40 = 15 (dearer's share) → 1:1. Check: (40 + 70)/2 = 55 ✔." },
    ],
    misconceptions: [
      "Placing each gap beside its own price. The cross is an X: each difference feeds the OPPOSITE ingredient.",
      "Trusting the diagram without the weighted-average check. A swapped cross gives a ratio that misses the target — the check exposes it in seconds.",
      "Trying alligation when quantities (not per-unit values) are what is given and totalled. If total value and total quantity are given, compute the average directly instead.",
    ],
    memory: "🧠 Memory hook: 'Cross the gaps, feed the other side, prove it with the average.' Nearer price, bigger share.",
    examLens: "Mixture & Alligation sits in the MUST-DO Ratio unit in Apexia's mapping for all profiles; milk-water and tea/rice price forms are the standard costumes, with strength-% forms at higher levels. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Alligation: diagonal gaps, each feeding the opposite ingredient's quantity.",
      "Target nearer one price → that ingredient takes the larger share.",
      "Works for price, % strength, any per-unit measure.",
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
    whyItMatters: "The 'draw out and replace with water' problem is a WB favourite because it punishes step-by-step guessers and rewards one formula. Together with weighted averages it closes the Mixture family — and the same decay shape returns later in depreciation and interest.",
    foundation: "You need percentages as multipliers (×0.90 thinking from Percentage World). Each draw removes the same FRACTION of whatever milk is currently there — that is why the milk decays by multiplication, never by subtracting a fixed litre amount each time.",
    steps: [
      { h: "Step 1 — One replacement, honestly", body: "A vessel holds 60 L of pure milk. Draw out 6 L and refill with water. The draw removes 6/60 = 1/10 of the contents — all of it milk the first time — leaving 54 L milk. Now the vessel is 54 L milk + 6 L water, thoroughly mixed. Every later draw removes milk and water in the CURRENT proportion, which is the whole subtlety of the topic." },
      { h: "Step 2 — The power formula", body: "Each operation keeps the fraction (1 − x/V) of the milk, where x = litres drawn, V = vessel volume. After n operations: milk left = V × (1 − x/V)ⁿ. For 60 L with 6 L drawn twice: 60 × (0.9)² = 60 × 0.81 = 48.6 L. For 80 L with 8 L drawn twice: 80 × 0.81 = 64.8 L. Same shape as depreciation — because both are 'lose the same fraction repeatedly'." },
      { h: "Step 3 — Weighted average mixtures", body: "When quantities at known prices are simply poured together (no drawing out): average price = (q₁p₁ + q₂p₂) ÷ (q₁ + q₂). Mixing 2 kg at ₹30 with 3 kg at ₹50: total value 60 + 150 = ₹210 over 5 kg = ₹42/kg. This is also your alligation verification tool from the previous lesson — the two lessons are one idea read in two directions." },
      { h: "Step 4 — Reading the costume", body: "Keywords 'drawn out and replaced with water, this process is repeated n times' → power formula, count operations carefully (a draw-refill pair = ONE operation). Keywords 'mixed together' with quantities and prices → weighted average, or alligation backwards if a ratio is asked. Decide which direction the question runs before computing." },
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
      { q: "From 80 litres of pure milk, 8 litres are drawn out and replaced with water, and the process is repeated once more (2 operations in all). Milk left is:", options: ["64 litres", "64.8 litres", "62 litres", "66.4 litres"], answer: 1, why: "Milk = 80 × (1 − 8/80)² = 80 × 0.81 = 64.8 litres." },
      { q: "2 kg of rice at ₹30/kg is mixed with 3 kg at ₹50/kg. The average price of the mixture is:", options: ["₹40/kg", "₹42/kg", "₹45/kg", "₹38/kg"], answer: 1, why: "Total value = 60 + 150 = ₹210 over 5 kg → 210 ÷ 5 = ₹42/kg. (The simple average of 30 and 50 ignores quantities.)" },
    ],
    misconceptions: [
      "Subtracting the drawn litres of milk every round (60 → 54 → 48). Later draws remove mixture, so milk decays by ×0.9 each time: 48.6, not 48.",
      "Counting a draw-refill pair as two operations. One draw + one refill = ONE operation in the exponent n.",
      "Averaging prices without weights (30 and 50 → 40). Quantities are the weights: 2 kg and 3 kg give ₹42, not ₹40.",
    ],
    memory: "🧠 Memory hook: 'Same fraction, not same litres.' Milk left = V × (1 − x/V)ⁿ — depreciation in a bucket.",
    examLens: "Replacement problems are a named pattern inside the MUST-DO Ratio unit in Apexia's mapping, common at Clerkship/WBCS level; weighted averages appear at every level. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Replacement: milk left = V(1 − x/V)ⁿ, one draw+refill = one operation.",
      "Milk decays multiplicatively — same shape as depreciation.",
      "Poured-together mixtures: weighted average = total value ÷ total quantity.",
      "Alligation and weighted average are one idea in two directions — verify either with the other.",
    ],
  },
};
