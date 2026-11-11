/* Step 595 (Learn Phase 3, Maths Batch 10): DEEP lessons — Time/Work/Speed unit lessons 1–3.
   Full Master Lesson Standard (§8). Every number hand-verified. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_TWS: Record<string, DeepLesson> = {
  "mathematics/time-work-speed/time-work-together-faster-1": {
    key: "mathematics/time-work-speed/time-work-together-faster-1",
    objectives: [
      "Convert days-to-finish into per-day work rates and add them safely.",
      "Solve together-work with the LCM total-work method (no fractions fear).",
      "Handle efficiency ratios and workers joining or leaving mid-job.",
    ],
    whyItMatters: "Time & Work appears in every WB paper and secretly re-tests inverse proportion. Students who think in 'work per day' finish these in seconds; students who average the days donate the marks. This lesson installs the rate habit permanently.",
    foundation: "You need fractions and inverse proportion (Proportion lesson): more workers, fewer days — product constant. One new idea only: if A finishes a job in 12 days, A does 1/12 of the job per day. That per-day RATE is what combines, never the days themselves.",
    steps: [
      { h: "Step 1 — Rates add, days never do", body: "A in 12 days → rate 1/12 per day. B in 18 days → 1/18. Together: 1/12 + 1/18 = 5/36 per day, so time = 36/5 = 7.2 days. Note it is less than BOTH individual times — a free sanity check. Averaging (12 + 18)/2 = 15 days is physically absurd (slower than A alone!) and examiners plant it anyway." },
      { h: "Step 2 — The LCM total-work method (no fractions)", body: "Set total work = LCM of the days. A 12, B 18: total = 36 units. A's rate = 36 ÷ 12 = 3 units/day, B's = 2 units/day. Together 5 units/day → 36 ÷ 5 = 7.2 days. Same answer, integer arithmetic throughout. This is the exam-hall method: LCM first, rates as whole numbers, divide once at the end." },
      { h: "Step 3 — Efficiency and wages", body: "Efficiency ratios ARE rate ratios. If A is twice as efficient as B, A takes half B's time, and wages for the same job split in the efficiency ratio — pay follows work done, not hours clocked. Three workers with efficiencies 3:2:1 sharing ₹5,100 of wages: 6 parts, so ₹2,550 / ₹1,700 / ₹850. Money follows contribution." },
      { h: "Step 4 — Leaving and joining mid-job", body: "Work in stages: compute work done before the change, then recompute the team rate for the remainder. A (20 days) and B (30 days) work together 5 days: combined rate (3 + 2)/60 = 5/60 per day → 25/60 done, 35/60 left. If A leaves, B alone at 2/60 per day needs (35/60) ÷ (2/60) = 17.5 more days. Stage, rate, remainder — three honest steps, never a guessed formula." },
    ],
    visual: {
      title: "📊 See it: the LCM method (A 12 days, B 18 days)",
      head: ["Worker", "Days alone", "Rate (units/day on 36)", "Share of combined rate"],
      rows: [
        ["A", "12", "36 ÷ 12 = 3", "3 of 5"],
        ["B", "18", "36 ÷ 18 = 2", "2 of 5"],
        ["Together", "36 ÷ 5 = 7.2 days", "5 units/day", "Faster than either alone ✔"],
      ],
      note: "Total work as LCM turns every rate into a whole number. If a 'together' answer is not faster than the fastest worker alone, it is wrong — check before marking.",
    },
    examples: [
      { title: "Example 1 (easy) — Together time", steps: ["A finishes in 12 days, B in 18 days. Together?", "LCM method: total work 36 units; rates 3 and 2 per day.", "Together 5/day → 36 ÷ 5 = 7.2 days."], answer: "7.2 days" },
      { title: "Example 2 (medium) — Wages by efficiency", steps: ["Workers with efficiencies 3:2:1 complete a job for ₹5,100. Split the wages.", "Total parts 6; one part = ₹850.", "Wages: ₹2,550, ₹1,700, ₹850 (sum 5,100 ✔)."], answer: "₹2,550 / ₹1,700 / ₹850" },
      { title: "Example 3 (exam level) — One leaves midway", steps: ["A (20 days) and B (30 days) start together. After 5 days A leaves. When does B finish?", "LCM 60: rates A 3, B 2. In 5 days together: 25 units done, 35 left.", "B alone at 2/day: 35 ÷ 2 = 17.5 more days (22.5 days in all)."], answer: "17.5 more days (22.5 total)" },
    ],
    checks: [
      { q: "A can do a work in 12 days and B in 18 days. Working together, they finish in:", options: ["15 days", "7.2 days", "9 days", "30 days"], answer: 1, why: "Rates 3 + 2 = 5 units/day on LCM 36 → 36/5 = 7.2 days. (15 is the average-of-days trap.)" },
      { q: "A is twice as efficient as B. If B alone takes 24 days, A alone takes:", options: ["48 days", "12 days", "24 days", "8 days"], answer: 1, why: "Double efficiency means half the time: 24 ÷ 2 = 12 days." },
      { q: "A (20 days) and B (30 days) work together for 5 days. The fraction of work remaining is:", options: ["7/12", "5/12", "1/2", "1/4"], answer: 0, why: "Combined rate = 1/20 + 1/30 = 5/60 per day; 5 days do 25/60. Remaining = 35/60 = 7/12." },
    ],
    misconceptions: [
      "Averaging the days (12 and 18 → 15). Together must beat the FASTEST alone; rates add, days never average.",
      "Splitting wages equally or by days present. Wages follow work contributed — the efficiency (rate) ratio.",
      "One-formula hunting for leave/join problems. Stage the timeline: work done, change the team, recompute the rate.",
    ],
    memory: "🧠 Memory hook: 'Rates add, days don't.' LCM the work, count units per day, divide once.",
    examLens: "Time & Work is 🔴 MUST-DO in Apexia's mapping for every profile. Together-time and efficiency forms are universal; leave/join staging is the Clerkship/WBCS step-up. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Per-day rate = 1 ÷ days; together time = 1 ÷ (sum of rates).",
      "LCM total-work method keeps arithmetic in whole numbers.",
      "Wages split by efficiency ratio — pay follows work.",
      "Leave/join: stage it — work done, new rate, remainder.",
    ],
  },

  "mathematics/time-work-speed/pipes-cisterns-workers-wages-patterns-2": {
    key: "mathematics/time-work-speed/pipes-cisterns-workers-wages-patterns-2",
    objectives: [
      "Treat inlet pipes as positive work and outlet pipes as negative work.",
      "Find net fill time when filling and emptying pipes run together.",
      "Connect men-days invariance (M₁D₁ = M₂D₂) to pipes and wages patterns.",
    ],
    whyItMatters: "Pipes & Cisterns is Time & Work wearing a plumbing costume — examiners know students panic at the new nouns. Once outlets become negative rates, the whole family collapses into the previous lesson, and the marks are nearly free.",
    foundation: "You need Time & Work rates (previous lesson). One twist only: an outlet does NEGATIVE work — it undoes filling at its own rate. Net rate = filling rates − emptying rates. If the net is negative, the tank empties; the sign is information, not an error.",
    steps: [
      { h: "Step 1 — Sign the pipes", body: "Inlet filling in 6 hours: +1/6 per hour. Outlet emptying in 8 hours: −1/8 per hour. Together: 1/6 − 1/8 = 1/24 per hour → tank fills in 24 hours. LCM method works identically: tank = 24 units, inlet +4/hr, outlet −3/hr, net +1/hr → 24 hours." },
      { h: "Step 2 — Two inlets, faster together", body: "Pipes filling in 4 and 6 hours: LCM 12 units, rates 3 + 2 = 5/hr → 12/5 = 2.4 hours. Exactly the two-workers problem from the previous lesson — because it IS that problem. Recognising the costume is worth more than any new formula." },
      { h: "Step 3 — When the outlet wins", body: "Inlet 12 hours (+2 units on 24), outlet 6 hours (−4 units): net −2/hr, so a full tank empties in 24 ÷ 2 = 12 hours, and an empty tank NEVER fills. If a question's net rate comes out negative, do not flip it in panic — report what the sign says: emptying. Some questions ask precisely for that." },
      { h: "Step 4 — Men-days and the wages link", body: "Total work is invariant: M₁D₁ = M₂D₂ (same job, same efficiency). 12 men × 20 days = 240 man-days, so 16 men need 15 days — the inverse-proportion law from the Proportion lesson. Wages then split by man-days actually contributed when crews change mid-job: stage the work, count each crew's man-days, share the money by those counts." },
    ],
    visual: {
      title: "📊 See it: signed rates on a 24-unit tank",
      head: ["Pipe", "Alone time", "Signed rate (units/hr)", "Effect"],
      rows: [
        ["Inlet A", "6 h to fill", "+4", "Fills"],
        ["Outlet B", "8 h to empty", "−3", "Empties"],
        ["Both open", "Net +1/hr", "24 ÷ 1", "Fills in 24 h"],
      ],
      note: "Outlets are workers with a minus sign. Everything else — LCM, rates, divide once — is the Time & Work lesson unchanged.",
    },
    examples: [
      { title: "Example 1 (easy) — Fill vs empty", steps: ["A pipe fills a tank in 6 hours; an outlet empties it in 8 hours. Both open on an empty tank?", "Net rate = 1/6 − 1/8 = 1/24 per hour.", "Tank fills in 24 hours."], answer: "24 hours to fill" },
      { title: "Example 2 (medium) — Two inlets", steps: ["Two pipes fill a tank in 4 hours and 6 hours separately. Together?", "LCM 12: rates 3 + 2 = 5 units/hr.", "Time = 12 ÷ 5 = 2.4 hours (2 h 24 min)."], answer: "2.4 hours" },
      { title: "Example 3 (exam level) — Outlet wins", steps: ["An inlet fills in 12 hours; an outlet empties in 6 hours. Both opened on a full tank — what happens?", "LCM 24: inlet +2/hr, outlet −4/hr, net −2/hr.", "Tank empties in 24 ÷ 2 = 12 hours; on an empty tank it would never fill."], answer: "It empties in 12 hours" },
    ],
    checks: [
      { q: "A pipe fills a tank in 6 hours and an outlet empties it in 8 hours. With both open, an empty tank fills in:", options: ["14 hours", "24 hours", "48 hours", "7 hours"], answer: 1, why: "Net rate = 1/6 − 1/8 = 1/24 per hour → 24 hours." },
      { q: "Two inlet pipes can fill a tank in 4 hours and 6 hours. Together they fill it in:", options: ["5 hours", "2.4 hours", "10 hours", "3 hours"], answer: 1, why: "Rates 3 + 2 = 5 units/hr on LCM 12 → 12/5 = 2.4 hours." },
      { q: "12 men can finish a work in 20 days. 16 men (same efficiency) will finish it in:", options: ["25 days", "15 days", "18 days", "26⅔ days"], answer: 1, why: "M₁D₁ = M₂D₂: total 240 man-days ÷ 16 men = 15 days." },
    ],
    misconceptions: [
      "Adding an outlet's rate as positive. Outlets subtract — sign every pipe before computing.",
      "Flipping a negative net rate into a 'fill time'. Negative means emptying; some questions ask exactly that.",
      "Treating Pipes as a new chapter needing new formulas. It is Time & Work with signs — the LCM method is unchanged.",
    ],
    memory: "🧠 Memory hook: 'Inlets plus, outlets minus.' Sign the pipes, then it's just workers again.",
    examLens: "Pipes & Cisterns rides inside the MUST-DO Time & Work family in Apexia's mapping. Fill-vs-empty is the standard form at all levels; outlet-wins and crew-change wages are the step-ups. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "Net rate = inlets − outlets; sign tells fill vs empty.",
      "LCM total-units method works unchanged with signed rates.",
      "M₁D₁ = M₂D₂ for crew changes; wages follow man-days contributed.",
      "New nouns, old lesson: pipes are workers with signs.",
    ],
  },

  "mathematics/time-work-speed/speed-time-distance-basics-3": {
    key: "mathematics/time-work-speed/speed-time-distance-basics-3",
    objectives: [
      "Use Speed = Distance ÷ Time in all three directions with clean units.",
      "Convert km/h ↔ m/s instantly (×5/18 and ×18/5).",
      "Find round-trip average speed: 2xy/(x + y), never (x + y)/2.",
    ],
    whyItMatters: "Speed–Time–Distance underpins trains, boats and races — three more costumes arriving in the next lessons. Papers test unit conversion as a trap in itself: a correct method with km/h where m/s belonged is still a wrong answer.",
    foundation: "You need ratio and inverse proportion ideas. Definitions only: speed is distance covered per unit time; equal distances at different speeds take different times. Keep every quantity in matching units before computing — kilometres with hours, metres with seconds, never mixed.",
    steps: [
      { h: "Step 1 — The triangle", body: "Speed = Distance ÷ Time; Distance = Speed × Time; Time = Distance ÷ Speed. A car at 60 km/h for 2.5 hours covers 150 km. Cover the unknown corner of the triangle D–S–T and the operation reads itself off. Every question in this family is one corner of this triangle plus a unit conversion." },
      { h: "Step 2 — Unit conversion (the 5/18 bridge)", body: "1 km/h = 1000 m ÷ 3600 s = 5/18 m/s. km/h → m/s: multiply by 5/18 (72 km/h = 20 m/s). m/s → km/h: multiply by 18/5 (15 m/s = 54 km/h). Trains and races demand m/s because lengths come in metres; road questions live in km/h. Convert at the START, write the unit beside every number, convert never mid-calculation." },
      { h: "Step 3 — Average speed is not the average of speeds", body: "Round trip at 40 km/h out and 60 km/h back over the same road: average = total distance ÷ total time = 2xy ÷ (x + y) = 2 × 40 × 60 ÷ 100 = 48 km/h — not 50. The slower leg eats more TIME, so it drags the average toward itself. Formula condition: equal distances. For equal TIMES, the simple average (x + y)/2 is correct — read which is equal before choosing." },
      { h: "Step 4 — Relative speed (first taste)", body: "Moving together: same direction → speeds SUBTRACT (60 and 40 → closing at 20); opposite directions → speeds ADD (60 and 40 → closing at 100). The next two lessons (Trains, Boats) are this one idea with lengths and currents attached. If you can sign and combine speeds here, those lessons are already half won." },
    ],
    visual: {
      title: "📊 See it: the conversion bridge and the round trip",
      head: ["Quantity", "Value", "Move"],
      rows: [
        ["72 km/h", "20 m/s", "× 5/18"],
        ["15 m/s", "54 km/h", "× 18/5"],
        ["Out 40 km/h, back 60 km/h", "Average 48 km/h", "2xy/(x + y) — NOT 50"],
      ],
      note: "Average speed lives closer to the slower speed, because the slow leg takes longer. If your average sits above halfway, recompute.",
    },
    examples: [
      { title: "Example 1 (easy) — Distance", steps: ["A bus travels at 60 km/h for 2.5 hours. Distance?", "Distance = Speed × Time = 60 × 2.5.", "= 150 km."], answer: "150 km" },
      { title: "Example 2 (medium) — Conversion", steps: ["Convert 72 km/h to m/s.", "Multiply by 5/18: 72 × 5/18 = 20.", "= 20 m/s."], answer: "20 m/s" },
      { title: "Example 3 (exam level) — Round-trip average", steps: ["A car goes from A to B at 40 km/h and returns at 60 km/h. Average speed for the whole journey?", "Equal distances: average = 2xy/(x + y) = 2 × 40 × 60 ÷ 100.", "= 48 km/h (not the naive 50)."], answer: "48 km/h" },
    ],
    checks: [
      { q: "72 km/h expressed in m/s is:", options: ["25 m/s", "20 m/s", "18 m/s", "72 m/s"], answer: 1, why: "km/h → m/s multiplies by 5/18: 72 × 5/18 = 20 m/s." },
      { q: "A journey is made at 40 km/h and the return over the same road at 60 km/h. The average speed is:", options: ["50 km/h", "48 km/h", "52 km/h", "45 km/h"], answer: 1, why: "Equal distances: average = 2 × 40 × 60 ÷ (40 + 60) = 48 km/h. The slow leg takes more time." },
      { q: "A train covers 150 km in 2.5 hours. Its speed is:", options: ["50 km/h", "60 km/h", "75 km/h", "375 km/h"], answer: 1, why: "Speed = Distance ÷ Time = 150 ÷ 2.5 = 60 km/h." },
    ],
    misconceptions: [
      "Averaging speeds (40 and 60 → 50) for equal-distance trips. Time-weighting pulls the truth to 48 — the slower leg dominates the clock.",
      "Mixing units mid-sum (metres with km/h). Convert at the start, label every number, never convert twice.",
      "Adding speeds for same-direction chasing. Same direction subtracts; only opposite directions add.",
    ],
    memory: "🧠 Memory hook: 'Times five-over-eighteen going down to metres.' Slow leg owns the clock on round trips.",
    examLens: "Speed basics anchor the MUST-DO Time–Work–Speed unit in Apexia's mapping; conversions and round-trip averages are tested directly and then inside every train/boat question. Apexia's own exam-style checks — no PYQ claimed.",
    recap: [
      "D = S × T triangle; one corner unknown per question.",
      "km/h → m/s ×5/18; m/s → km/h ×18/5. Convert first.",
      "Equal distances: average = 2xy/(x + y). Equal times: (x + y)/2.",
      "Same direction speeds subtract; opposite add.",
    ],
  },
};
