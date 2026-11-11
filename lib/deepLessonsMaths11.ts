/* Step 596 (Learn Phase 3, Maths Batch 11): DEEP lessons — Time/Work/Speed lessons 4–5 (unit complete).
   Builder-led focused review in Step 618; not an independent subject audit. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_TWS2: Record<string, DeepLesson> = {
  "mathematics/time-work-speed/trains-length-is-the-secret-4": {
    key: "mathematics/time-work-speed/trains-length-is-the-secret-4",
    objectives: [
      "Name the distance in every train question: train length, length + platform, or both lengths.",
      "Use consistent units when calculating a crossing time.",
      "Combine speeds correctly: add for opposite directions, subtract for same direction.",
    ],
    whyItMatters: "Train questions are speed questions where the distance hides inside lengths. Students who ask 'what distance is really being covered?' before computing find these mechanical; everyone else wrestles ghosts. Use this method whenever your verified syllabus includes train problems.",
    foundation: "Review Speed Basics: D = S × T and the 5/18 conversion. Assume straight tracks, constant speeds and no gaps between coaches. Unless stated otherwise, crossing time runs from the instant the front first reaches the object until the tail clears it. One new idea: a train has length, so 'crossing' a point ends only when the TAIL passes. Crossing a pole = covering its own length. Crossing a platform = its length + the platform's. The event defines the distance.",
    steps: [
      { h: "Step 1 — Pole = own length", body: "A train crossing a pole (or a standing man, or a signal post — all points) must travel exactly its own length for the tail to clear. 180 m train at 72 km/h = 20 m/s: time = 180 ÷ 20 = 9 seconds. With distances in metres and time in seconds, convert speed to m/s before dividing; other consistent units also work." },
      { h: "Step 2 — Platform = sum of lengths", body: "Crossing a platform or bridge, the front enters and the tail must leave the far end: distance = train length + platform length. 200 m train, 300 m platform, at 90 km/h = 25 m/s: 500 ÷ 25 = 20 seconds. Draw the front-to-tail picture to avoid forgetting the platform length." },
      { h: "Step 3 — Two trains: add lengths, combine speeds by direction", body: "When two trains cross, total distance = both lengths together. Opposite directions: speeds ADD (150 m + 250 m at 30 + 20 m/s → 400 ÷ 50 = 8 seconds). Same direction (faster overtaking): speeds SUBTRACT (lengths 120 + 180 = 300 m; speeds 90 − 72 = 18 km/h = 5 m/s → 300 ÷ 5 = 60 seconds). For the same two positive speeds and lengths, an overtake with nonzero speed difference takes longer than an opposite-direction crossing. At equal same-direction speeds relative speed is zero, so a complete overtake cannot occur at those constant speeds. If a gap exists before the crossing starts, add the gap-closing time separately." },
      { h: "Step 4 — The four-question checklist", body: "Before computing, answer aloud: (1) Point or extended object? (2) Which lengths add? (3) Same or opposite direction? (4) Units converted to m and m/s? Twenty seconds of checklist converts every train question into arithmetic you already own." },
    ],
    visual: {
      title: "📊 See it: what distance is really covered?",
      head: ["Event", "Distance to use", "Speed to use"],
      rows: [
        ["Crossing a pole / standing man", "Train length only", "Train speed"],
        ["Crossing a platform / bridge", "Train + platform lengths", "Train speed"],
        ["Two trains, opposite directions", "Both lengths added", "Speeds ADDED"],
        ["Two trains, same direction (overtake)", "Both lengths added", "Speeds SUBTRACTED"],
      ],
      note: "These rows describe complete crossings at constant speed, measured from first contact to final clearance. An initial gap requires extra time.",
    },
    examples: [
      { title: "Example 1 (easy) — Crossing a pole", steps: ["A 180 m train runs at 72 km/h. Time to cross a pole?", "Convert: 72 × 5/18 = 20 m/s. Distance = own length 180 m.", "Time = 180 ÷ 20 = 9 seconds."], answer: "9 seconds" },
      { title: "Example 2 (medium) — Crossing a platform", steps: ["A 200 m train at 90 km/h crosses a 300 m platform.", "Speed = 90 × 5/18 = 25 m/s. Distance = 200 + 300 = 500 m.", "Time = 500 ÷ 25 = 20 seconds."], answer: "20 seconds" },
      { title: "Example 3 (exam level) — Opposite trains", steps: ["Trains of 150 m and 250 m approach each other at 30 m/s and 20 m/s. Time to cross completely?", "Distance = 150 + 250 = 400 m. Opposite → relative speed 30 + 20 = 50 m/s.", "Time = 400 ÷ 50 = 8 seconds."], answer: "8 seconds" },
    ],
    checks: [
      { q: "A train 180 m long runs at 72 km/h. It crosses a pole in:", options: ["6 s", "9 s", "12 s", "15 s"], answer: 1, why: "72 km/h = 20 m/s. Pole = point, so distance = 180 m. Time = 180 ÷ 20 = 9 s." },
      { q: "A 200 m train at 90 km/h crosses a 300 m platform in:", options: ["15 s", "20 s", "25 s", "10 s"], answer: 1, why: "90 km/h = 25 m/s. Distance = 200 + 300 = 500 m. Time = 500 ÷ 25 = 20 s." },
      { q: "Two trains, 150 m and 250 m long, move towards each other at constant speeds of 30 m/s and 20 m/s. From first contact, they cross completely in:", options: ["8 s", "10 s", "20 s", "5 s"], answer: 0, why: "Distance = 400 m; opposite directions → relative speed 50 m/s. Time = 400 ÷ 50 = 8 s." },
      { q: "Two separated trains travel in the same direction at the same constant speed. Can the rear train overtake the other?", options: ["Yes, immediately", "No, the gap stays constant", "Yes, after one hour", "Only if both are longer than 100 m"], answer: 1, why: "Their relative speed is zero, so the gap cannot close while those speeds continue." },
    ],
    misconceptions: [
      "Using only the train's length for a platform. For a complete crossing from first contact to final clearance of a stationary platform, add both lengths.",
      "Dividing metres by km/h without converting. For metres and seconds, convert km/h to m/s (×5/18), or use another consistent unit system.",
      "Adding speeds for a same-direction overtake. Chasing subtracts; meeting adds. For the same lengths and speeds, overtaking takes longer than meeting; a quicker overtake indicates an error.",
    ],
    memory: "🧠 Memory hook: 'Tail must clear.' Point = own length; platform = add; meeting adds speeds, chasing subtracts.",
    examLens: "Original examples, not past questions. Historical WBPSC Clerkship 2023 lists time and distance, but does not name trains, boats or races separately. Check the applicable exam and cycle; existing mappings are provisional.",
    recap: [
      "Name the event first: pole (own length), platform (+its length), two trains (both lengths).",
      "For metres and seconds, convert km/h → m/s (×5/18); other consistent units work too.",
      "For positive constant speeds on a straight line, use their sum for an opposite-direction meeting or their difference for a same-direction overtake; zero difference cannot produce an overtake.",
      "Four-question checklist: object? lengths? direction? units?",
    ],
  },

  "mathematics/time-work-speed/boats-streams-races-5": {
    key: "mathematics/time-work-speed/boats-streams-races-5",
    objectives: [
      "Add and subtract the stream: downstream = boat + stream, upstream = boat − stream.",
      "Recover boat speed and stream speed from downstream/upstream pairs.",
      "Read race margins ('beats by x metres') as speed ratios.",
    ],
    whyItMatters: "Boats and races are relative speed in its final costumes. The stream does to a boat what a moving walkway does to a walker — once that picture lands, every downstream/upstream question is addition and subtraction, and race margins become ratios you already own.",
    foundation: "Review Speed Basics and relative speed. In this ideal model the boat has the same constant speed relative to the water on both legs, the stream has a constant speed, and the boat travels along the stream. With the current, speeds add; against it, subtract. To make upstream progress the boat speed must exceed the stream speed. If equal, its upstream ground speed is zero; if lower, it drifts downstream despite pointing upstream.",
    steps: [
      { h: "Step 1 — Downstream adds, upstream subtracts", body: "Boat in still water 10 km/h, stream 2 km/h. Downstream speed = 10 + 2 = 12 km/h; upstream = 10 − 2 = 8 km/h. A 24 km downstream trip takes 2 hours; the same 24 km back takes 3 hours. For equal positive distances with the same boat speed, a nonzero constant current slower than the boat makes the round trip longer than in still water: 24/12 + 24/8 = 5 hours versus 48/10 = 4.8 hours. With zero current, the times are equal. At or above boat speed, upstream progress is impossible in this model." },
      { h: "Step 2 — Recovering boat and stream from a pair", body: "Given downstream 12 and upstream 8: boat speed = (12 + 8) ÷ 2 = 10 km/h (the average — still water sits halfway), stream = (12 − 8) ÷ 2 = 2 km/h (half the gap). These formulas apply when the same boat-relative speed and stream speed hold on both legs. Verify by rebuilding: 10 + 2 = 12 ✔, 10 − 2 = 8 ✔." },
      { h: "Step 3 — Times and distances on the river", body: "Keep each leg in its own speed: distance ÷ downstream speed for the going time, distance ÷ upstream speed for the return. The legs have different speeds and times. Solve each leg and add times, or use the correctly calculated whole-trip average speed = total distance ÷ total time. Do not use the simple average of the leg speeds for equal distances unless the speeds are equal." },
      { h: "Step 4 — Races: margins are ratios", body: "If both runners start together and run at constant speeds, 'In a 400 m race, A beats B by 40 m' means when A finishes 400 m, B has covered 360 m in the same time — speeds are in ratio 400:360 = 10:9. If A runs at 10 m/s (finishing in 40 s), B covered 360 m in 40 s = 9 m/s. 'Beats by x metres' converts distance margin into speed ratio; a time margin compares their finish times, and needs the stated distances and speeds to translate it. Translate the margin first, compute second." },
    ],
    visual: {
      title: "📊 See it: the river pair (boat 10 km/h, stream 2 km/h)",
      head: ["Leg", "Effective speed", "24 km takes", "Formula"],
      rows: [
        ["Downstream", "10 + 2 = 12 km/h", "2 hours", "Boat + stream"],
        ["Upstream", "10 − 2 = 8 km/h", "3 hours", "Boat − stream"],
        ["Recover boat", "(12 + 8) ÷ 2 = 10", "—", "Average of the pair"],
        ["Recover stream", "(12 − 8) ÷ 2 = 2", "—", "Half the gap"],
      ],
      note: "When the same constant boat-relative speed and stream speed apply in both directions and upstream progress is possible, boat speed is the midpoint and stream speed is half the difference.",
    },
    examples: [
      { title: "Example 1 (easy) — Upstream speed", steps: ["A boat's still-water speed is 10 km/h; the stream flows at 2 km/h. Upstream speed?", "Upstream = boat − stream = 10 − 2.", "= 8 km/h."], answer: "8 km/h" },
      { title: "Example 2 (medium) — Recover both speeds", steps: ["A boat travels at 12 km/h downstream and 8 km/h upstream. Find boat and stream speeds.", "Boat = (12 + 8) ÷ 2 = 10 km/h. Stream = (12 − 8) ÷ 2 = 2 km/h.", "Verify: 10 + 2 = 12 ✔, 10 − 2 = 8 ✔."], answer: "Boat 10 km/h, stream 2 km/h" },
      { title: "Example 3 (exam level) — Race margin", steps: ["Two runners start together and run at constant speeds. In a 400 m race A beats B by 40 m. If A's speed is 10 m/s, find B's speed.", "A finishes 400 m in 40 s; in that time B ran 400 − 40 = 360 m.", "B's speed = 360 ÷ 40 = 9 m/s."], answer: "9 m/s" },
    ],
    checks: [
      { q: "A boat travels at 10 km/h in still water and the stream flows at 2 km/h. Its upstream speed is:", options: ["12 km/h", "8 km/h", "5 km/h", "20 km/h"], answer: 1, why: "Upstream = boat − stream = 10 − 2 = 8 km/h." },
      { q: "A boat goes at 12 km/h downstream and 8 km/h upstream. The speed of the stream is:", options: ["2 km/h", "10 km/h", "4 km/h", "20 km/h"], answer: 0, why: "Stream = (downstream − upstream) ÷ 2 = (12 − 8) ÷ 2 = 2 km/h." },
      { q: "Two runners start together and run at constant speeds. In a 400 m race, A beats B by 40 m. If A runs at 10 m/s, B's speed is:", options: ["9 m/s", "9.5 m/s", "10 m/s", "8 m/s"], answer: 0, why: "A takes 40 s; B covers 360 m in 40 s → 9 m/s." },
      { q: "In the constant-speed river model, a boat points upstream at 6 km/h relative to water flowing downstream at 6 km/h. What is its ground speed?", options: ["12 km/h upstream", "6 km/h upstream", "Zero", "6 km/h downstream"], answer: 2, why: "Equal and opposite boat-relative and water velocities give zero ground speed; it makes no upstream progress." },
    ],
    misconceptions: [
      "Subtracting downstream and adding upstream. With the current you GAIN the stream; against it you LOSE it — picture the walkway.",
      "Recovering stream speed as the full gap (12 − 8 = 4). The stream is HALF the gap; the boat is the midpoint.",
      "Reading 'beats by 40 m' as a time margin. The margin is the distance remaining when the winner finishes. The distance ratio equals the speed ratio only when the runners start together and maintain constant speeds.",
    ],
    memory: "🧠 Memory hook: 'Boat is the midpoint, stream is half the gap.' Downstream rides the river; upstream fights it.",
    examLens: "Original examples, not past questions. Historical WBPSC Clerkship 2023 lists time and distance, but does not name trains, boats or races separately. Check the applicable exam and cycle; existing mappings are provisional.",
    recap: [
      "In the constant one-dimensional model, downstream = boat + stream; upstream = boat − stream when boat speed exceeds stream speed.",
      "Boat = average of the pair; stream = half the difference.",
      "Solve river legs separately or calculate whole-trip average from total distance and total time.",
      "With simultaneous starts and constant speeds, race distances at the winner's finishing time give the speed ratio.",
    ],
  },
};
