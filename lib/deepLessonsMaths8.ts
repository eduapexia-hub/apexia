/* Step 593 (Learn Phase 3, Maths Batch 8): DEEP lessons — Profit, Loss & Discount unit (3/3).
   Focused builder-led teaching and accuracy review in Step 615. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_PL: Record<string, DeepLesson> = {
  "mathematics/profit-world/profit-loss-basics-1": {
    key: "mathematics/profit-world/profit-loss-basics-1",
    objectives: [
      "Compute conventional profit% and loss% on positive cost price, unless another base is explicitly requested.",
      "Move forward (CP → SP) and in reverse (SP → CP) with multipliers.",
      "Recognise the same-SP gain/loss pair and apply the x²/100% loss rule under its conditions.",
    ],
    whyItMatters: "Comparing a sale with its cost helps explain profit and loss. Percentage multipliers also connect this topic to discounts.",
    foundation: "Review percentage change and multipliers first. CP is the cost price, SP the selling price and MP the marked price. In these simplified examples CP is the stated total cost, with no extra expenses. Profit = SP − CP when SP > CP; loss = CP − SP when SP < CP. If SP = CP, there is neither profit nor loss. Real costs may include other expenses if the problem states them.",
    steps: [
      { h: "Step 1 — Conventional percentage base is CP", body: "For CP > 0, conventional profit% = profit ÷ CP × 100 and loss% = loss ÷ CP × 100. A question may explicitly request profit as a percentage of SP instead; use the stated base. Bought at ₹400, sold at ₹460: profit ₹60 on the base CP 400 → 15%. Profit as a percentage of SP would instead be 60/460 × 100 ≈ 13.04%; that is a different, valid measure when explicitly requested." },
      { h: "Step 2 — Forward and reverse multipliers", body: "For CP > 0, SP = CP × (100 + p)/100 for p% profit, and SP = CP × (100 − l)/100 for l% loss. For nonnegative SP, 0 ≤ l ≤ 100. Sold at ₹500 with 25% profit: CP = 500 ÷ 1.25 = ₹400 — DIVIDE by the multiplier, exactly as in reverse percentage problems. In a scale-invariant percentage question you may use CP = 100 as a reference. Reverse division works only when the multiplier is nonzero; a 100% loss gives SP = 0 and does not uniquely determine CP." },
      { h: "Step 3 — Same quantity comparisons (bulk items)", body: "Bought 20 pens for ₹100, sells at ₹6 each: compare the SAME quantity — 20 pens cost ₹100 and fetch 20 × 6 = ₹120, profit 20%. Whenever buying and selling rates quote different quantities, scale both to a common quantity (usually the LCM) before comparing. This assumes the items have the same unit cost and selling price within each quoted batch." },
      { h: "Step 4 — Why an equal-SP gain/loss pair loses", body: "Suppose both articles have the same positive selling price S; one has x% gain and the other x% loss on its own positive CP, where 0 < x < 100. Let t = x/100. Their total CP is S/(1+t) + S/(1−t) = 2S/(1−t²), while total SP is 2S. Loss ÷ total CP = t², so loss% = x²/100. If x = 0, there is no loss; x = 100 cannot have a positive SP for the loss article. For S = ₹1,000 and x = 20, the exact costs are ₹2,500/3 and ₹1,250; total cost ₹6,250/3, total SP ₹2,000, loss ₹250/3 ≈ ₹83.33, exactly 4%. This is a different situation from one item rising then falling; derive rather than assume the same reasoning." },
    ],
    visual: {
      title: "📊 See it: three prices, one bridge",
      head: ["Price", "Meaning", "Percentages that ride on it"],
      rows: [
        ["CP — cost price", "Seller paid this", "Profit% and Loss% (the base)"],
        ["SP — selling price", "Buyer paid this", "The bridge between CP and MP"],
        ["MP — marked price", "Tag price before discount", "Discount% (next lesson)"],
      ],
      note: "In conventional calculations, profit% uses CP and discount% uses the relevant pre-discount price. Read any explicitly stated alternative base.",
    },
    examples: [
      { title: "Example 1 (easy) — Profit percent", steps: ["An article is bought for ₹400 and sold for ₹460.", "Profit = 460 − 400 = ₹60.", "Profit% = 60 ÷ 400 × 100 = 15% (base CP, not SP)."], answer: "15% profit" },
      { title: "Example 2 (medium) — Reverse: find CP", steps: ["An article sold at ₹500 gives 25% profit. Find CP.", "SP = 125% of CP, so CP = 500 ÷ 1.25.", "CP = ₹400. Check: 400 × 1.25 = 500 ✔."], answer: "CP = ₹400" },
      { title: "Example 3 (exam level) — Same-SP pair", steps: ["Two fans are sold at ₹1,000 each, one at 20% profit, one at 20% loss. Net result?", "Exact CPs: ₹2,500/3 and ₹1,250. Total CP = ₹6,250/3 ≈ ₹2,083.33.", "Total SP = ₹2,000. Exact loss = ₹250/3, so (250/3) ÷ (6250/3) × 100 = 4%."], answer: "Net loss of 4% (₹250/3, approximately ₹83.33)" },
    ],
    checks: [
      { q: "An article bought for ₹400 is sold for ₹460. The profit percent is:", options: ["10%", "15%", "13%", "20%"], answer: 1, why: "Profit = ₹60 on the base CP 400: 60/400 = 15%. (60/460 ≈ 13% is the SP-base trap.)" },
      { q: "An article is sold for ₹500 at a profit of 25%. Its cost price is:", options: ["₹375", "₹400", "₹425", "₹625"], answer: 1, why: "CP = SP ÷ 1.25 = 500 ÷ 1.25 = ₹400. Reverse problems divide by the multiplier." },
      { q: "Two articles are sold at the same price, one at 20% profit and the other at 20% loss. The overall result is:", options: ["4% gain", "4% loss", "No gain, no loss", "2% loss"], answer: 1, why: "With the same positive SP and 0 < x < 100, the loss is x²/100% = 400/100 = 4%." },
      { q: "An article with positive cost price is sold after a 100% loss. Can its cost price be determined from its zero selling price alone?", options: ["Yes, it is zero", "No, many positive costs give the same zero sale price", "Yes, it is ₹100", "Yes, it equals the loss percent"], answer: 1, why: "A 100% loss multiplies any positive CP by zero. Reversing would require division by zero, so the original CP is not uniquely determined." },
    ],
    misconceptions: [
      "Dividing profit by SP. The base is CP unless the question explicitly says 'profit as % of SP' — read the base word twice.",
      "Believing +20% and −20% at the same positive SP cancel. The loss article has a bigger CP, so this pair loses 4% overall.",
      "Comparing bulk rates at different quantities (buy 20 for ₹100 vs sell ₹6 each) without scaling to a common quantity.",
    ],
    memory: "🧠 Memory hook: 'Conventional profit% uses CP.' Reverse only a nonzero multiplier; apply the equal-SP rule only when its conditions hold.",
    examLens: "WBPSC Clerkship 2023 Part I lists profit and loss in arithmetic. This is historical syllabus evidence, not proof of frequency or specific question forms. These examples and checks are original.",
    recap: [
      "For positive CP, conventional profit% and loss% use CP; check whether a different base is explicitly requested.",
      "SP = CP × (100 ± p)/100; reverse by dividing only when the multiplier is nonzero.",
      "Bulk deals: scale both sides to the same quantity before comparing.",
      "Same positive SP, +x% and −x%, 0 < x < 100: net loss x²/100%. At x = 0 there is no loss.",
    ],
  },

  "mathematics/profit-world/discount-marked-price-2": {
    key: "mathematics/profit-world/discount-marked-price-2",
    objectives: [
      "Compute SP from MP and discount, and recover MP from SP.",
      "Combine successive discounts using a + b − ab/100, noting zero-discount edge cases.",
      "Design a marked price that leaves a target profit after discount.",
    ],
    whyItMatters: "Price tags and successive sale reductions show why each percentage needs its own base. The methods also connect marked price, cost and selling price.",
    foundation: "Review Profit–Loss Basics and percentage multipliers. For a single discount stated on the marked price, discount is calculated on MP; in successive discounts each later discount applies to the previous reduced price. SP is the price after the stated discounts. Conventional profit percentage uses positive CP.",
    steps: [
      { h: "Step 1 — Discount lives on MP", body: "For 0 ≤ d ≤ 100 and no other charges, SP = MP × (100 − d)/100. MP ₹1,000 with 20% off → SP ₹800. Reverse: SP ₹720 after a 20% discount → MP = 720 ÷ 0.8 = ₹900. Reverse by dividing only when the discount multiplier is nonzero. At 100% discount, SP = 0 for any marked price, so SP alone cannot recover MP." },
      { h: "Step 2 — Successive discounts", body: "For 0 ≤ a,b ≤ 100, successive discounts combine to a + b − ab/100. This is less than their sum when both are positive, and equal to the sum if either is zero, because the second acts on the reduced price. 20% then 10% on ₹1,000: net 28%, SP = ₹720 (check stepwise: 1,000 → 800 → 720 ✔). 'Flat 50% + extra 40%' = 50 + 40 − 20 = 70% off, not 90%. This is the successive-change rule from Percentage World with two minus signs." },
      { h: "Step 3 — The three-price chain on CP = 100", body: "Set CP = 100. Trader wants profit after discount to survive: mark up 40% → MP 140; give 20% discount → SP = 140 × 0.8 = 112; profit = ₹12 on CP 100 = 12%. Chain method: CP —(profit %)→ SP —(reverse discount)→ MP. For positive CP, target profit p ≥ 0 and 0 ≤ d < 100, MP = CP × (100 + p)/(100 − d): the denominator is nonzero. At 100% discount a positive target SP cannot be achieved by a finite marked price." },
      { h: "Step 4 — Discount or profit: whose base?", body: "Read each percentage's base: a single discount on the marked price uses MP; a later successive discount uses the previously reduced price; conventional profit uses CP. Find the reference in the question. In the exam, write the base beside every percentage (20%ᴹᴾ, 12%ᶜᴾ) before calculating. Ten seconds of labelling prevents the costliest error family in commercial maths." },
    ],
    visual: {
      title: "📊 See it: the CP = 100 chain (mark up 40%, discount 20%)",
      head: ["Stage", "Value (CP = ₹100)", "Move"],
      rows: [
        ["Cost price", "₹100", "Base for profit%"],
        ["Marked price", "₹140", "Mark up 40% on CP"],
        ["Selling price", "₹112", "Discount 20% on MP: 140 × 0.8"],
        ["Profit", "₹12 = 12%", "SP − CP, on CP"],
      ],
      note: "A 40% markup minus a 20% discount leaves 12% profit — not 20%. Bases differ, so percentages cannot be subtracted.",
    },
    examples: [
      { title: "Example 1 (easy) — Single discount", steps: ["MP ₹1,000, discount 20%. Find SP.", "SP = 1,000 × (100 − 20)/100 = 1,000 × 0.8.", "SP = ₹800."], answer: "₹800" },
      { title: "Example 2 (medium) — Successive discounts", steps: ["MP ₹1,000 with successive discounts of 20% and 10%.", "Net discount = 20 + 10 − (20 × 10)/100 = 28%.", "SP = 1,000 × 0.72 = ₹720 (stepwise: 800 → 720 ✔)."], answer: "₹720 (net 28% off)" },
      { title: "Example 3 (exam level) — Marking for profit after discount", steps: ["CP ₹100 (set). A trader marks 40% above CP, then gives 20% discount. Find profit%.", "MP = 140. SP = 140 × 0.8 = 112.", "Profit = 112 − 100 = 12 on CP 100 → 12% profit."], answer: "12% profit" },
    ],
    checks: [
      { q: "An article marked ₹1,000 is sold after successive discounts of 20% and 10%. The selling price is:", options: ["₹700", "₹720", "₹750", "₹800"], answer: 1, why: "Net discount = 20 + 10 − 2 = 28%. SP = 1,000 × 0.72 = ₹720. (₹700 assumes discounts add to 30%.)" },
      { q: "For one discount stated on the marked price, its percentage is calculated on:", options: ["Cost price", "Selling price", "Marked price", "Profit"], answer: 2, why: "Discount rides on the Marked Price (the tag): SP = MP × (100 − d)/100." },
      { q: "CP is ₹100. An article is marked 40% above CP and then sold at 20% discount. The profit percent is:", options: ["40%", "20%", "12%", "28%"], answer: 2, why: "MP = 140; SP = 140 × 0.8 = 112; profit = 12 on CP 100 = 12%." },
      { q: "A 10% discount followed by a 0% discount gives what total discount?", options: ["0%", "10%", "11%", "20%"], answer: 1, why: "The second multiplier is 1. The net discount is 10 + 0 − (10×0)/100 = 10%; it equals the sum in this zero case." },
    ],
    misconceptions: [
      "Adding successive discounts (20% + 10% = 30% off). The second discount acts on the reduced price: net 28%.",
      "Subtracting markup and discount (40% mark up, 20% off → 20% profit). Different bases — the true profit is 12%.",
      "Applying a marked-price discount to CP, or a second discount to the original tag. Label each stated base before calculating.",
    ],
    memory: "🧠 Memory hook: 'Discount on the tag, profit on the cost.' Chain CP → SP → MP on a base of 100.",
    examLens: "WBPSC Clerkship 2023 Part I lists profit and loss; this supports that historical topic but does not explicitly establish discount question frequency. These examples and checks are original.",
    recap: [
      "SP = MP × (100 − d)/100; recover MP by dividing only if d < 100.",
      "For 0 ≤ a,b ≤ 100: successive discount a + b − ab/100; equal to the sum when either is zero.",
      "For a positive target selling price and 0 ≤ d < 100: MP = CP × (100 + p)/(100 − d).",
      "Label every percentage with its base (MP or CP) before computing.",
    ],
  },

  "mathematics/profit-world/dishonest-shopkeeper-false-weights-3": {
    key: "mathematics/profit-world/dishonest-shopkeeper-false-weights-3",
    objectives: [
      "Find gain% when a seller 'sells at CP' but gives less weight: shortfall ÷ actual given.",
      "Combine cheating at buying and selling ends into one honest gain%.",
      "In the simplified unchanged-unit-price model, link the cost base to the quantity actually delivered.",
    ],
    whyItMatters: "A false-weight example shows how a seller can receive payment for a claimed quantity while delivering less. Compare actual revenue with the actual cost of goods delivered.",
    foundation: "Review Profit–Loss Basics. In this simplified model assume a uniform positive cost per gram, selling at the same stated unit cost, and no other costs or losses. True cost is the cost of the amount actually delivered; profit percentage uses that true cost as the base. Other markup or costs require a fresh revenue-versus-cost calculation.",
    steps: [
      { h: "Step 1 — The one clean idea", body: "A dealer sells at CP but gives 900 g when charging for 1 kg. He receives the price of 1,000 g and pays the cost of only 900 g. Gain = price of 100 g, measured against his true cost — the cost of 900 g. Gain% = (1,000 − 900) ÷ 900 × 100 = 100/900 × 100 ≈ 11.11%. Under these assumptions and for a positive quantity delivered, gain% = (claimed − given) ÷ given × 100." },
      { h: "Step 2 — The denominator is the trap", body: "In this same-unit-price, uniform-cost model, the actual delivered quantity determines the cost base; this shortcut is not universal when prices or extra costs differ. Giving 800 g for a billed kilogram: gain = 200 ÷ 800 = 25% (not 200 ÷ 1,000 = 20% — dividing by claimed weight uses a different base). Giving 750 g: 250 ÷ 750 = 33⅓%. Before computing, underline the DELIVERED quantity; it owns the denominator." },
      { h: "Step 3 — Cheating at both ends", body: "If he also cheats while buying — receiving 1,100 g while paying for 1,000 g — combine on one honest comparison. He pays for 1,000 g, receives 1,100 g, then sells that stock claiming 1,000 g per 900 g delivered. His money buys 1,100 g; each 900 g delivered earns the price of 1,000 g. Overall gain% = (1,100 ÷ 900 − 1) × 100 ≈ 22.22%. Method: quantity actually received ÷ quantity actually delivered, minus 1 — when price per kg is unchanged at both ends." },
      { h: "Step 4 — Markup plus short weight", body: "Suppose uniform true cost is ₹100 per kg, the stated selling price is marked up 20% to ₹120 per billed kg, and the seller delivers 900 g. Revenue is ₹120; cost of delivered goods is 0.9 × ₹100 = ₹90. Gain = ₹30, so gain% = 30/90 × 100 = 33⅓%. This example assumes no other charges; if buying weights are also false, first determine the true cost per delivered gram." },
    ],
    visual: {
      title: "📊 See it: gain hiding in the scale (sells 'at CP', ₹ per kg price unchanged)",
      head: ["Billed as", "Actually given", "Shortfall", "Gain% = shortfall ÷ given"],
      rows: [
        ["1,000 g", "900 g", "100 g", "100/900 ≈ 11.11%"],
        ["1,000 g", "800 g", "200 g", "200/800 = 25%"],
        ["1,000 g", "750 g", "250 g", "250/750 = 33⅓%"],
      ],
      note: "With a fixed billed price, uniform positive cost and no other expenses, smaller positive delivery gives greater gain%; delivered quantity determines the cost base.",
    },
    examples: [
      { title: "Example 1 (easy) — 900 g weight", steps: ["A shopkeeper sells at CP but uses a 900 g weight for 1 kg. Find gain%.", "Shortfall = 1,000 − 900 = 100 g. Base = actual given = 900 g.", "Gain% = 100 ÷ 900 × 100 ≈ 11.11%."], answer: "≈ 11.11% gain" },
      { title: "Example 2 (medium) — 800 g weight", steps: ["Same trick with an 800 g weight for a billed kilogram.", "Shortfall = 200 g; base = 800 g.", "Gain% = 200 ÷ 800 × 100 = 25%."], answer: "25% gain" },
      { title: "Example 3 (exam level) — Cheating both ends", steps: ["A dealer receives 1,100 g while paying for 1,000 g when buying, and gives 900 g while charging for 1,000 g when selling (same price per kg). Net gain%?", "Money paid buys 1,100 g; each 900 g delivered earns the 1,000 g price.", "Gain% = (1,100 ÷ 900 − 1) × 100 ≈ 22.22%."], answer: "≈ 22.22% gain" },
    ],
    checks: [
      { q: "A shopkeeper sells goods at cost price but gives only 800 g for a billed 1 kg. His gain percent is:", options: ["20%", "25%", "22.5%", "11.11%"], answer: 1, why: "Gain% = (1,000 − 800) ÷ 800 × 100 = 200/800 = 25%. The denominator is the 800 g actually given, not 1,000." },
      { q: "Selling at uniform CP with a 900 g weight in place of 1 kg gives approximately what gain?", options: ["10%", "≈ 11.11%", "9%", "12.5%"], answer: 1, why: "Gain% = 100 ÷ 900 × 100 ≈ 11.11%." },
      { q: "A dealer gives 750 g for a billed kilogram while selling at cost price. His gain percent is:", options: ["25%", "33⅓%", "30%", "20%"], answer: 1, why: "Shortfall 250 g on the actual 750 g given: 250 ÷ 750 × 100 = 33⅓%." },
      { q: "True cost is ₹100/kg. A seller charges ₹120 for a billed kg but delivers 900 g. With no other costs, what is the gain percentage?", options: ["20%", "25%", "33⅓%", "30%"], answer: 2, why: "Revenue ₹120, actual cost ₹90. Gain ₹30 on ₹90 = 33⅓%. Using shortfall alone would ignore the markup." },
    ],
    misconceptions: [
      "Dividing the shortfall by 1,000 (the claimed quantity). The base is what he actually delivers — that single swap is the whole trap.",
      "Believing 'sells at cost price' means no profit. Profit hides in quantity: he is paid for grams he never hands over.",
      "Adding buying-cheat % and selling-cheat % directly when both ends cheat. Compare quantities received vs delivered (minus 1), or convert both to rupees per billed kilogram.",
    ],
    memory: "🧠 Memory hook: 'Shortfall over GIVEN.' The scale lies, the denominator must not.",
    examLens: "WBPSC Clerkship 2023 Part I lists profit and loss. These original false-weight examples are supplementary applications; this historical syllabus does not establish specific question frequency or explicitly name false-weight problems.",
    recap: [
      "For uniform cost, unchanged unit price, no extra costs and positive delivered quantity: gain% = (claimed − given) ÷ given × 100.",
      "900 g → 11.11%, 800 g → 25%: know the family by sight.",
      "Both-ends cheating: received ÷ delivered − 1 (same price per kg).",
      "When cheats stack with markup, compare rupees in vs goods out per billed kilogram.",
    ],
  },
};
