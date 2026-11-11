/* Step 593 (Learn Phase 3, Maths Batch 8): DEEP lessons — Profit, Loss & Discount unit (3/3).
   Full Master Lesson Standard (§8). Every number hand-verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_PL: Record<string, DeepLesson> = {
  "mathematics/profit-world/profit-loss-basics-1": {
    key: "mathematics/profit-world/profit-loss-basics-1",
    objectives: [
      "Compute profit% and loss% with CP as the base — never SP.",
      "Move forward (CP → SP) and in reverse (SP → CP) with multipliers.",
      "Recognise the same-SP gain/loss pair, which always loses x²/100%.",
    ],
    whyItMatters: "Every shopkeeper in Bengal does this maths daily, and WB papers repay the favour with a permanent question family. It is also the gateway to Discount, Interest and Commercial Maths — all of them are this lesson wearing different clothes.",
    foundation: "You need Percentage World: base first, multiplier second. New vocabulary only: CP = cost price (what the seller paid), SP = selling price (what the seller received), MP = marked price (the tag, next lesson). Profit = SP − CP when SP is bigger; Loss = CP − SP when CP is bigger.",
    steps: [
      { h: "Step 1 — The base is always CP", body: "Profit% = (SP − CP) ÷ CP × 100; Loss% = (CP − SP) ÷ CP × 100. Bought at ₹400, sold at ₹460: profit ₹60 on the base CP 400 → 15%. Had you divided by SP (460) you would get 13.04% — the examiner keeps that exact number as a trap option. Circle CP in every question before computing anything." },
      { h: "Step 2 — Forward and reverse multipliers", body: "SP = CP × (100 + p)/100 for profit, CP × (100 − l)/100 for loss. Sold at ₹500 with 25% profit: CP = 500 ÷ 1.25 = ₹400 — DIVIDE by the multiplier, exactly as in reverse percentage problems. When no price is given, set CP = 100 and let percentages become rupees directly." },
      { h: "Step 3 — Same quantity comparisons (bulk items)", body: "Bought 20 pens for ₹100, sells at ₹6 each: compare the SAME quantity — 20 pens cost ₹100 and fetch 20 × 6 = ₹120, profit 20%. Whenever buying and selling rates quote different quantities, scale both to a common quantity (usually the LCM) before comparing. Most 'per dozen / per score' traps live here." },
      { h: "Step 4 — The same-SP pair always loses", body: "Two articles sold at the SAME SP, one at +x% and one at −x%, ALWAYS end in a net loss of x²/100% — the percentage-world up-down rule in a shop. Each sold at ₹1,000, x = 20: CPs are 1,000 ÷ 1.2 = ₹833.33 and 1,000 ÷ 0.8 = ₹1,250; total CP ₹2,083.33 against SP ₹2,000 — loss ₹83.33, exactly 4% = 20²/100. Recognise the costume, write 4%, move on." },
    ],
    visual: {
      title: "📊 See it: three prices, one bridge",
      head: ["Price", "Meaning", "Percentages that ride on it"],
      rows: [
        ["CP — cost price", "Seller paid this", "Profit% and Loss% (the base)"],
        ["SP — selling price", "Buyer paid this", "The bridge between CP and MP"],
        ["MP — marked price", "Tag price before discount", "Discount% (next lesson)"],
      ],
      note: "Every error in this chapter is a base error. Profit% stands on CP, discount% stands on MP, and SP is the bridge between them.",
    },
    examples: [
      { title: "Example 1 (easy) — Profit percent", steps: ["An article is bought for ₹400 and sold for ₹460.", "Profit = 460 − 400 = ₹60.", "Profit% = 60 ÷ 400 × 100 = 15% (base CP, not SP)."], answer: "15% profit" },
      { title: "Example 2 (medium) — Reverse: find CP", steps: ["An article sold at ₹500 gives 25% profit. Find CP.", "SP = 125% of CP, so CP = 500 ÷ 1.25.", "CP = ₹400. Check: 400 × 1.25 = 500 ✔."], answer: "CP = ₹400" },
      { title: "Example 3 (exam level) — Same-SP pair", steps: ["Two fans are sold at ₹1,000 each, one at 20% profit, one at 20% loss. Net result?", "CPs: 1,000 ÷ 1.2 = ₹833.33 and 1,000 ÷ 0.8 = ₹1,250. Total CP = ₹2,083.33.", "Total SP = ₹2,000. Loss = ₹83.33 on 2,083.33 = 4% (the x²/100 rule)."], answer: "Net loss of 4% (₹83.33)" },
    ],
    checks: [
      { q: "An article bought for ₹400 is sold for ₹460. The profit percent is:", options: ["10%", "15%", "13%", "20%"], answer: 1, why: "Profit = ₹60 on the base CP 400: 60/400 = 15%. (60/460 ≈ 13% is the SP-base trap.)" },
      { q: "An article is sold for ₹500 at a profit of 25%. Its cost price is:", options: ["₹375", "₹400", "₹425", "₹625"], answer: 1, why: "CP = SP ÷ 1.25 = 500 ÷ 1.25 = ₹400. Reverse problems divide by the multiplier." },
      { q: "Two articles are sold at the same price, one at 20% profit and the other at 20% loss. The overall result is:", options: ["4% gain", "4% loss", "No gain, no loss", "2% loss"], answer: 1, why: "Same SP with +x% and −x% always loses x²/100% = 400/100 = 4%." },
    ],
    misconceptions: [
      "Dividing profit by SP. The base is CP unless the question explicitly says 'profit as % of SP' — read the base word twice.",
      "Believing +20% and −20% at the same SP cancel. They never do: the loss article had the bigger CP, so the pair loses x²/100%.",
      "Comparing bulk rates at different quantities (buy 20 for ₹100 vs sell ₹6 each) without scaling to a common quantity.",
    ],
    memory: "🧠 Memory hook: 'Profit stands on CP.' Forward multiply, reverse divide, same-SP pairs lose x-squared-over-hundred.",
    examLens: "Profit–Loss is 🔴 MUST-DO in Apexia's mapping for every profile. Foundation papers use direct CP/SP forms; the same-SP pair and bulk-quantity forms are the standard separators above. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Profit% and Loss% are always on CP — circle CP first.",
      "SP = CP × (100 ± p)/100; reverse by dividing.",
      "Bulk deals: scale both sides to the same quantity before comparing.",
      "Same SP, +x% and −x%: always a net loss of x²/100%.",
    ],
  },

  "mathematics/profit-world/discount-marked-price-2": {
    key: "mathematics/profit-world/discount-marked-price-2",
    objectives: [
      "Compute SP from MP and discount, and recover MP from SP.",
      "Combine successive discounts: a + b − ab/100, never a + b.",
      "Design a marked price that leaves a target profit after discount.",
    ],
    whyItMatters: "MRP tags, sale boards and 'flat 50% + extra 40% off' adverts are this lesson in daily dress. WB papers test all three prices (CP, MP, SP) in one question — students who keep the bases straight collect marks that others donate.",
    foundation: "You need Profit–Loss Basics: profit% rides on CP, SP is the bridge. New rule only: discount% always rides on the Marked Price (the tag), never on CP. SP = what remains of MP after discount = what CP becomes after profit.",
    steps: [
      { h: "Step 1 — Discount lives on MP", body: "SP = MP × (100 − d)/100. MP ₹1,000 with 20% off → SP ₹800. Reverse: SP ₹720 after a 20% discount → MP = 720 ÷ 0.8 = ₹900. If a question mentions discount and you find yourself dividing by CP, stop — the discount never touches CP directly." },
      { h: "Step 2 — Successive discounts", body: "Two discounts a% then b% combine to a + b − ab/100 — always LESS than the sum, because the second discount acts on the reduced price. 20% then 10% on ₹1,000: net 28%, SP = ₹720 (check stepwise: 1,000 → 800 → 720 ✔). 'Flat 50% + extra 40%' = 50 + 40 − 20 = 70% off, not 90%. This is the successive-change rule from Percentage World with two minus signs." },
      { h: "Step 3 — The three-price chain on CP = 100", body: "Set CP = 100. Trader wants profit after discount to survive: mark up 40% → MP 140; give 20% discount → SP = 140 × 0.8 = 112; profit = ₹12 on CP 100 = 12%. Chain method: CP —(profit %)→ SP —(reverse discount)→ MP. Given CP, target profit p% and discount d%: MP = CP × (100 + p)/(100 − d). Every 'at what price should he mark…' question is this chain." },
      { h: "Step 4 — Discount or profit: whose base?", body: "Read each percentage's owner: '20% discount' belongs to MP; '20% profit' belongs to CP; a bare '20%' with no owner is a defective reading — find its owner in the sentence. In the exam, write the base beside every percentage (20%ᴹᴾ, 12%ᶜᴾ) before calculating. Ten seconds of labelling prevents the costliest error family in commercial maths." },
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
      { q: "Discount percent is always calculated on:", options: ["Cost price", "Selling price", "Marked price", "Profit"], answer: 2, why: "Discount rides on the Marked Price (the tag): SP = MP × (100 − d)/100." },
      { q: "CP is ₹100. An article is marked 40% above CP and then sold at 20% discount. The profit percent is:", options: ["40%", "20%", "12%", "28%"], answer: 2, why: "MP = 140; SP = 140 × 0.8 = 112; profit = 12 on CP 100 = 12%." },
    ],
    misconceptions: [
      "Adding successive discounts (20% + 10% = 30% off). The second discount acts on the reduced price: net 28%.",
      "Subtracting markup and discount (40% mark up, 20% off → 20% profit). Different bases — the true profit is 12%.",
      "Taking discount on CP. Discount lives on MP; profit lives on CP; SP is the bridge. Label every base.",
    ],
    memory: "🧠 Memory hook: 'Discount on the tag, profit on the cost.' Chain CP → SP → MP on a base of 100.",
    examLens: "Discount & Marked Price completes the MUST-DO Profit unit in Apexia's mapping. Successive discounts and mark-for-profit chains are the routine Clerkship/WBCS forms. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "SP = MP × (100 − d)/100; recover MP by dividing.",
      "Successive discounts: a + b − ab/100 — always less than the sum.",
      "Mark-for-profit: MP = CP × (100 + p)/(100 − d).",
      "Label every percentage with its base (MP or CP) before computing.",
    ],
  },

  "mathematics/profit-world/dishonest-shopkeeper-false-weights-3": {
    key: "mathematics/profit-world/dishonest-shopkeeper-false-weights-3",
    objectives: [
      "Find gain% when a seller 'sells at CP' but gives less weight: shortfall ÷ actual given.",
      "Combine cheating at buying and selling ends into one honest gain%.",
      "Keep the denominator honest: actual quantity delivered, never the claimed quantity.",
    ],
    whyItMatters: "False-weight problems frighten students with their story, yet hide a single clean idea: profit can hide in quantity when it cannot hide in price. They are short, certain questions in WB papers once the denominator rule is automatic.",
    foundation: "You need Profit–Loss Basics: gain% = gain ÷ true cost × 100. Here the 'true cost' is the cost of what the seller ACTUALLY hands over. The customer pays for the claimed quantity; the seller's cost covers only the delivered quantity. That gap is the profit.",
    steps: [
      { h: "Step 1 — The one clean idea", body: "A dealer sells at CP but gives 900 g when charging for 1 kg. He receives the price of 1,000 g and pays the cost of only 900 g. Gain = price of 100 g, measured against his true cost — the cost of 900 g. Gain% = (1,000 − 900) ÷ 900 × 100 = 100/900 × 100 ≈ 11.11%. General law: gain% = (claimed − given) ÷ GIVEN × 100." },
      { h: "Step 2 — The denominator is the trap", body: "Divide by what he actually gives, never by what he claims. Giving 800 g for a billed kilogram: gain = 200 ÷ 800 = 25% (not 200 ÷ 1,000 = 20% — that wrong option will be waiting). Giving 750 g: 250 ÷ 750 = 33⅓%. Before computing, underline the DELIVERED quantity; it owns the denominator." },
      { h: "Step 3 — Cheating at both ends", body: "If he also cheats while buying — receiving 1,100 g while paying for 1,000 g — combine on one honest comparison. He pays for 1,000 g, receives 1,100 g, then sells that stock claiming 1,000 g per 900 g delivered. His money buys 1,100 g; each 900 g delivered earns the price of 1,000 g. Overall gain% = (1,100 ÷ 900 − 1) × 100 ≈ 22.22%. Method: quantity actually received ÷ quantity actually delivered, minus 1 — when price per kg is unchanged at both ends." },
      { h: "Step 4 — Markup plus short weight", body: "If he also marks up price, stack the two honestly with CP = ₹100 per claimed kg: cost of the 900 g actually delivered = ₹90; received = ₹100 × (1 + markup) adjusted... simplest: compute rupees in versus rupees of goods out for one billed kilogram, then gain% = (in − out) ÷ out × 100. Rupees never lie — when a story stacks two cheats, convert both to one billed kilogram and compare cash." },
    ],
    visual: {
      title: "📊 See it: gain hiding in the scale (sells 'at CP', ₹ per kg price unchanged)",
      head: ["Billed as", "Actually given", "Shortfall", "Gain% = shortfall ÷ given"],
      rows: [
        ["1,000 g", "900 g", "100 g", "100/900 ≈ 11.11%"],
        ["1,000 g", "800 g", "200 g", "200/800 = 25%"],
        ["1,000 g", "750 g", "250 g", "250/750 = 33⅓%"],
      ],
      note: "The smaller the delivery, the bigger the gain — and the denominator is always the DELIVERED column, never 1,000.",
    },
    examples: [
      { title: "Example 1 (easy) — 900 g weight", steps: ["A shopkeeper sells at CP but uses a 900 g weight for 1 kg. Find gain%.", "Shortfall = 1,000 − 900 = 100 g. Base = actual given = 900 g.", "Gain% = 100 ÷ 900 × 100 ≈ 11.11%."], answer: "≈ 11.11% gain" },
      { title: "Example 2 (medium) — 800 g weight", steps: ["Same trick with an 800 g weight for a billed kilogram.", "Shortfall = 200 g; base = 800 g.", "Gain% = 200 ÷ 800 × 100 = 25%."], answer: "25% gain" },
      { title: "Example 3 (exam level) — Cheating both ends", steps: ["A dealer receives 1,100 g while paying for 1,000 g when buying, and gives 900 g while charging for 1,000 g when selling (same price per kg). Net gain%?", "Money paid buys 1,100 g; each 900 g delivered earns the 1,000 g price.", "Gain% = (1,100 ÷ 900 − 1) × 100 ≈ 22.22%."], answer: "≈ 22.22% gain" },
    ],
    checks: [
      { q: "A shopkeeper sells goods at cost price but gives only 800 g for a billed 1 kg. His gain percent is:", options: ["20%", "25%", "22.5%", "11.11%"], answer: 1, why: "Gain% = (1,000 − 800) ÷ 800 × 100 = 200/800 = 25%. The denominator is the 800 g actually given, not 1,000." },
      { q: "Selling at CP with a 900 g weight in place of 1 kg gives a gain of:", options: ["10%", "11.11%", "9%", "12.5%"], answer: 1, why: "Gain% = 100 ÷ 900 × 100 ≈ 11.11%." },
      { q: "A dealer gives 750 g for a billed kilogram while selling at cost price. His gain percent is:", options: ["25%", "33⅓%", "30%", "20%"], answer: 1, why: "Shortfall 250 g on the actual 750 g given: 250 ÷ 750 × 100 = 33⅓%." },
    ],
    misconceptions: [
      "Dividing the shortfall by 1,000 (the claimed quantity). The base is what he actually delivers — that single swap is the whole trap.",
      "Believing 'sells at cost price' means no profit. Profit hides in quantity: he is paid for grams he never hands over.",
      "Adding buying-cheat % and selling-cheat % directly when both ends cheat. Compare quantities received vs delivered (minus 1), or convert both to rupees per billed kilogram.",
    ],
    memory: "🧠 Memory hook: 'Shortfall over GIVEN.' The scale lies, the denominator must not.",
    examLens: "The false-weight family closes the MUST-DO Profit unit in Apexia's mapping; the 900 g/800 g forms are the standard shapes, both-ends cheating the advanced step. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Gain% = (claimed − given) ÷ given × 100 — denominator is the delivered quantity.",
      "900 g → 11.11%, 800 g → 25%: know the family by sight.",
      "Both-ends cheating: received ÷ delivered − 1 (same price per kg).",
      "When cheats stack with markup, compare rupees in vs goods out per billed kilogram.",
    ],
  },
};
