/* Step 595 (Learn Phase 3, Maths Batch 10): DEEP lessons — Time/Work/Speed unit lessons 1–3.
   Builder-led focused review in Step 617. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_TWS: Record<string, DeepLesson> = {
  "mathematics/time-work-speed/time-work-together-faster-1": {
    key: "mathematics/time-work-speed/time-work-together-faster-1",
    objectives: [
      "Convert days-to-finish into per-day work rates and add them safely.",
      "Solve together-work with the LCM total-work method (no fractions fear).",
      "Handle efficiency ratios and workers joining or leaving mid-job.",
    ],
    whyItMatters: "A work rate describes how much of a job is completed per unit of time. Rates help model people working together or joining a job at different times.",
    foundation: "Review fractions and inverse proportion. For the same job with constant, independent rates and the same working-day length, if A alone finishes in 12 days, A does 1/12 of the job per working day. Add rates while workers are working together. More workers give fewer days only under suitable fixed-job and equal-rate assumptions.",
    steps: [
      { h: "Step 1 — Rates add, days never do", body: "For the same job at constant independent rates, A in 12 days → rate 1/12 per day; B in 18 days → 1/18. Together: 1/12 + 1/18 = 5/36 per day, so time = 36/5 = 7.2 days. Note it is less than BOTH individual times — a free sanity check. Averaging the two individual times would give 15 days, which does not add the work rates." },
      { h: "Step 2 — The LCM total-work method (no fractions)", body: "Set total work = LCM of the days. A 12, B 18: total = 36 units. A's rate = 36 ÷ 12 = 3 units/day, B's = 2 units/day. Together 5 units/day → 36 ÷ 5 = 7.2 days. Same answer, integer arithmetic throughout. This is the exam-hall method: LCM first, rates as whole numbers, divide once at the end." },
      { h: "Step 3 — Efficiency and wages", body: "Efficiency ratios compare work rates. At constant rates on the same job, if A is twice as efficient as B, A takes half the time. If a question states that wages are proportional to work contributed, each contribution is rate × time. Only when the workers all work for equal time does the wage ratio equal their efficiency ratio. For example, with equal time and efficiencies 3:2:1, ₹5,100 shared by work gives ₹2,550, ₹1,700 and ₹850. If A and B have rates 2:1 but work 2 and 6 days respectively, their contributions are 4:6 = 2:3. A real wage agreement may use a different rule." },
      { h: "Step 4 — Leaving and joining mid-job", body: "Work in stages: compute work done before the change, then recompute the team rate for the remainder. A (20 days) and B (30 days) work together 5 days: combined rate (3 + 2)/60 = 5/60 per day → 25/60 done, 35/60 left. If A leaves, B alone at 2/60 per day needs (35/60) ÷ (2/60) = 17.5 more days. Stage, rate, remainder — three honest steps, never a guessed formula." },
      { h: "Step 5 — Another rate example and the next step", body: "If A takes 12 days and B takes 15 days on the same job, choose 60 units: rates are 5 and 4 units per day. Together they need 60/9 = 6⅔ working days. A day here means the stated working-day length; do not convert ⅔ of a working day to clock hours without that length. These rate ideas prepare you for signed pipe rates next." },
    ],
    visual: {
      title: "📊 See it: the LCM method (A 12 days, B 18 days)",
      head: ["Worker", "Days alone", "Rate (units/day on 36)", "Share of combined rate"],
      rows: [
        ["A", "12", "36 ÷ 12 = 3", "3 of 5"],
        ["B", "18", "36 ÷ 18 = 2", "2 of 5"],
        ["Together", "36 ÷ 5 = 7.2 days", "5 units/day", "Faster than either alone ✔"],
      ],
      note: "Total work as LCM turns every rate into a whole number. For this model with both workers contributing positive constant rates throughout, the together time is less than each solo time. If one leaves, rests or rates change, examine the timeline instead.",
    },
    examples: [
      { title: "Example 1 (easy) — Together time", steps: ["A finishes in 12 days, B in 18 days. Together?", "LCM method: total work 36 units; rates 3 and 2 per day.", "Together 5/day → 36 ÷ 5 = 7.2 days."], answer: "7.2 days" },
      { title: "Example 2 (medium) — Wages by efficiency", steps: ["Workers with efficiencies 3:2:1 work equal time. ₹5,100 is shared in proportion to work done. Split the wages.", "Total parts 6; one part = ₹850.", "Wages: ₹2,550, ₹1,700, ₹850 (sum 5,100 ✔)."], answer: "₹2,550 / ₹1,700 / ₹850" },
      { title: "Example 3 (exam level) — One leaves midway", steps: ["A (20 days) and B (30 days) start together. After 5 days A leaves. When does B finish?", "LCM 60: rates A 3, B 2. In 5 days together: 25 units done, 35 left.", "B alone at 2/day: 35 ÷ 2 = 17.5 more days (22.5 days in all)."], answer: "17.5 more days (22.5 total)" },
    ],
    checks: [
      { q: "A can do a work in 12 days and B in 18 days. Working together, they finish in:", options: ["15 days", "7.2 days", "9 days", "30 days"], answer: 1, why: "Rates 3 + 2 = 5 units/day on LCM 36 → 36/5 = 7.2 days. (15 is the average-of-days trap.)" },
      { q: "A is twice as efficient as B. If B alone takes 24 days, A alone takes:", options: ["48 days", "12 days", "24 days", "8 days"], answer: 1, why: "Double efficiency means half the time: 24 ÷ 2 = 12 days." },
      { q: "A (20 days) and B (30 days) work together for 5 days. The fraction of work remaining is:", options: ["7/12", "5/12", "1/2", "1/4"], answer: 0, why: "Combined rate = 1/20 + 1/30 = 5/60 per day; 5 days do 25/60. Remaining = 35/60 = 7/12." },
      { q: "A and B have work rates 2:1 but work for 2 and 6 days respectively. If wages follow work contributed, their wage ratio is:", options: ["2:1", "2:3", "1:3", "3:2"], answer: 1, why: "Contributions are 2×2 = 4 and 1×6 = 6, giving 4:6 = 2:3. The unequal working times matter." },
    ],
    misconceptions: [
      "Averaging the days (12 and 18 → 15). With both positive constant rates contributing throughout, together is faster than either alone; add rates, not completion times.",
      "Assuming the efficiency ratio is always the work or wage ratio. Work is rate × actual time; wages follow work only if the payment rule says so.",
      "One-formula hunting for leave/join problems. Stage the timeline: work done, change the team, recompute the rate.",
    ],
    memory: "🧠 Memory hook: 'Rates add, days don't.' LCM the work, count units per day, divide once.",
    examLens: "These original work-rate examples are supplementary until this specific topic is verified for the applicable exam and cycle. Historical WBPSC Clerkship 2023 lists time and distance, not time and work by name.",
    recap: [
      "Per-day rate = 1 ÷ days; together time = 1 ÷ (sum of rates).",
      "LCM total-work method keeps arithmetic in whole numbers.",
      "If wages are proportional to work, use rate × time. Efficiency ratio alone applies only for equal working time.",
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
    whyItMatters: "A simple tank model uses signed rates: inflow adds water and outflow removes it. The model must state when those rates apply.",
    foundation: "Review rates from Time & Work. In an idealised model, an inlet adds at a constant rate and an outlet removes at a constant rate while water is available. Net rate is inflow minus outflow. A physical tank cannot hold less than zero or more than its capacity, so behaviour at an empty or full boundary needs the model’s stated rules.",
    steps: [
      { h: "Step 1 — Sign the pipes", body: "Assuming constant rates while the tank is filling and the stated outflow can operate, an inlet fills in 6 hours: +1/6 per hour; an outlet empties in 8 hours: −1/8 per hour. Together: 1/6 − 1/8 = 1/24 per hour → tank fills in 24 hours. LCM method works identically: tank = 24 units, inlet +4/hr, outlet −3/hr, net +1/hr → 24 hours." },
      { h: "Step 2 — Two inlets, faster together", body: "Pipes filling in 4 and 6 hours: LCM 12 units, rates 3 + 2 = 5/hr → 12/5 = 2.4 hours. Exactly the two-workers problem from the previous lesson — because it IS that problem. Recognising the costume is worth more than any new formula." },
      { h: "Step 3 — When the outlet wins", body: "From a full tank, if the inlet and outlet maintain constant rates until empty, inlet 12 hours (+2 units on 24) and outlet 6 hours (−4 units) give net −2/hr and empty it in 12 hours. Starting empty, the tank cannot have a negative volume: whether it can fill depends on what happens when the outlet has no water. The idealised constant-net model alone cannot describe that boundary. If net rate is zero at a partially filled level and the rates stay constant, the level does not change." },
      { h: "Step 4 — Men-days and the wages link", body: "For the same job, identical constant worker rates and equal hours per day, M₁D₁ = M₂D₂. 12 men × 20 days = 240 man-days, so 16 men need 15 days — the inverse-proportion law from the Proportion lesson. If payment is stated to be proportional to work and worker rates and hours are identical, contributions are proportional to worker-days. Otherwise use each person's actual rate × time and the stated wage agreement." },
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
      { title: "Example 1 (easy) — Fill vs empty", steps: ["In an idealised constant-flow model, a pipe fills a tank in 6 hours and an outlet empties it in 8 hours. Both open on an empty tank; when is it full?", "Net rate = 1/6 − 1/8 = 1/24 per hour.", "Tank fills in 24 hours."], answer: "24 hours to fill" },
      { title: "Example 2 (medium) — Two inlets", steps: ["Two pipes fill a tank in 4 hours and 6 hours separately. Together?", "LCM 12: rates 3 + 2 = 5 units/hr.", "Time = 12 ÷ 5 = 2.4 hours (2 h 24 min)."], answer: "2.4 hours" },
      { title: "Example 3 (exam level) — Outlet wins", steps: ["An inlet fills in 12 hours; an outlet empties in 6 hours. Both opened on a full tank — what happens?", "LCM 24: inlet +2/hr, outlet −4/hr, net −2/hr.", "Tank empties in 24 ÷ 2 = 12 hours under the assumed constant rates until empty. An empty boundary needs additional outlet behaviour."], answer: "It empties in 12 hours" },
    ],
    checks: [
      { q: "In an ideal constant-flow model, a pipe fills in 6 hours and an outlet empties in 8 hours. With both open, an empty tank fills in:", options: ["14 hours", "24 hours", "48 hours", "7 hours"], answer: 1, why: "Net rate = 1/6 − 1/8 = 1/24 per hour → 24 hours." },
      { q: "Two inlet pipes can fill a tank in 4 hours and 6 hours. Together they fill it in:", options: ["5 hours", "2.4 hours", "10 hours", "3 hours"], answer: 1, why: "Rates 3 + 2 = 5 units/hr on LCM 12 → 12/5 = 2.4 hours." },
      { q: "12 men can finish a work in 20 days. 16 men (same efficiency) will finish it in:", options: ["25 days", "15 days", "18 days", "26⅔ days"], answer: 1, why: "M₁D₁ = M₂D₂: total 240 man-days ÷ 16 men = 15 days." },
      { q: "In an ideal tank model, inlet and outlet run at the same constant rate while the tank is half full. What happens to its level?", options: ["It rises", "It falls", "It stays unchanged", "It becomes full immediately"], answer: 2, why: "Equal positive inflow and outflow give net rate zero, so the level remains unchanged while the rates hold." },
    ],
    misconceptions: [
      "Adding an outlet's rate as positive. Outlets subtract — sign every pipe before computing.",
      "Flipping a negative net rate into a 'fill time'. Negative means emptying; some questions ask exactly that.",
      "Treating Pipes as a new chapter needing new formulas. It is Time & Work with signs — the LCM method is unchanged.",
    ],
    memory: "🧠 Memory hook: 'Inlets plus, outlets minus.' Sign the pipes, then it's just workers again.",
    examLens: "These original pipes and wage examples are supplementary until the applicable official syllabus is checked. Historical WBPSC Clerkship 2023 lists time and distance, not pipes and cisterns by name.",
    recap: [
      "For the stated idealised rates, net rate = inflow − outflow while the model is valid; zero means no change and boundary behaviour needs care.",
      "LCM total-units method works unchanged with signed rates.",
      "For identical rates and equal hours, M₁D₁ = M₂D₂ for the same work. Wage allocation depends on the stated agreement.",
      "New nouns, old lesson: pipes are workers with signs.",
    ],
  },

  "mathematics/time-work-speed/speed-time-distance-basics-3": {
    key: "mathematics/time-work-speed/speed-time-distance-basics-3",
    objectives: [
      "Use Speed = Distance ÷ Time in all three directions with clean units.",
      "Convert km/h ↔ m/s instantly (×5/18 and ×18/5).",
      "Find average speed from total distance ÷ total time, including the equal-distance shortcut.",
    ],
    whyItMatters: "Speed–Time–Distance underpins trains, boats and races — three more costumes arriving in the next lessons. A correct method can still give a wrong numerical answer if units are mixed; keeping units consistent helps prevent this.",
    foundation: "Review ratios and units. Average speed is total distance divided by total elapsed time, including stops. For constant speed, distance = speed × time. Equal distances at different positive speeds take different times. Keep compatible units.",
    steps: [
      { h: "Step 1 — The triangle", body: "For constant speed, Speed = Distance ÷ Time; Distance = Speed × Time; Time = Distance ÷ Speed (with a nonzero divisor). For a whole varying-speed trip, use total distance divided by total elapsed time. A car at 60 km/h for 2.5 hours covers 150 km. Cover the unknown corner of the triangle D–S–T and the operation reads itself off. Every question in this family is one corner of this triangle plus a unit conversion." },
      { h: "Step 2 — Unit conversion (the 5/18 bridge)", body: "1 km/h = 1000 m ÷ 3600 s = 5/18 m/s. km/h → m/s: multiply by 5/18 (72 km/h = 20 m/s). m/s → km/h: multiply by 18/5 (15 m/s = 54 km/h). For metres and seconds, m/s is convenient; for kilometres and hours, km/h is convenient. Convert whenever useful, but keep units consistent throughout." },
      { h: "Step 3 — Choose the right average speed", body: "For two equal distances d at constant positive speeds x and y, total time is d/x + d/y; total distance is 2d. Thus average speed is 2d ÷ (d/x + d/y) = 2xy/(x + y). For 40 km/h out and 60 km/h back, it is 48 km/h, not 50. This model excludes stops; include stop time if stated. The slower leg eats more TIME, so it drags the average toward itself. Formula condition: equal distances. For equal TIMES, the simple average (x + y)/2 is correct — read which is equal before choosing." },
      { h: "Step 4 — Relative speed (first taste)", body: "For motion along the same straight line at constant speeds, the magnitude of relative speed is the difference for same-direction travel and the sum for opposite directions. Closing means their gap is decreasing: a faster object behind a slower one can close in, but a faster object already ahead is pulling away. Equal same-direction speeds give zero relative speed. The next two lessons (Trains, Boats) are this one idea with lengths and currents attached. If you can sign and combine speeds here, those lessons are already half won." },
    ],
    visual: {
      title: "📊 See it: the conversion bridge and the round trip",
      head: ["Quantity", "Value", "Move"],
      rows: [
        ["72 km/h", "20 m/s", "× 5/18"],
        ["15 m/s", "54 km/h", "× 18/5"],
        ["Out 40 km/h, back 60 km/h", "Average 48 km/h", "2xy/(x + y) — NOT 50"],
      ],
      note: "For two unequal positive speeds over equal distances with no stops, the average lies below their arithmetic mean because the slow leg takes longer. Equal speeds give equal means.",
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
      { q: "Two cars travel in the same direction at 60 and 40 km/h; the faster car is already ahead. What happens to their gap?", options: ["It closes at 20 km/h", "It grows at 20 km/h", "It closes at 100 km/h", "It stays constant"], answer: 1, why: "The faster car is ahead, so it pulls away. The gap grows at the speed difference 60 − 40 = 20 km/h." },
    ],
    misconceptions: [
      "Averaging speeds (40 and 60 → 50) for equal-distance trips. Time-weighting pulls the truth to 48 — the slower leg dominates the clock.",
      "Mixing units mid-sum (metres with km/h). Convert at the start, label every number, never convert twice.",
      "Ignoring direction and positions in relative-motion questions. Same-direction speed difference is a magnitude; check whether the gap is closing or growing.",
    ],
    memory: "🧠 Memory hook: 'Times five-over-eighteen going down to metres.' Slow leg owns the clock on round trips.",
    examLens: "WBPSC Clerkship 2023 Part I explicitly lists time and distance. This is historical evidence for that topic, not question frequency or every train/boat subtopic. These examples and checks are original.",
    recap: [
      "D = S × T for constant speed; average speed is total distance ÷ elapsed time.",
      "km/h → m/s ×5/18; m/s → km/h ×18/5. Convert first.",
      "Two equal positive distances at positive constant speeds without stops: average = 2xy/(x+y). Two equal time periods: average = (x+y)/2.",
      "For straight-line motion relative-speed magnitude is difference or sum; check positions to decide closing versus separating.",
    ],
  },
};
