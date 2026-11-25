/* Learn Phase 3: original counting foundations for an existing lesson identity. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_COUNTING: Record<string, DeepLesson> = {
  "mathematics/advanced-arith/permutation-combination-basics-10": {
    key: "mathematics/advanced-arith/permutation-combination-basics-10",
    objectives: [
      "Explain when a choice is ordered and when only the selected group matters.",
      "Use multiplication and factorials to count arrangements, including zero selections.",
      "Derive combinations from arrangements and solve examples with repetitions and restrictions.",
    ],
    whyItMatters: "Choosing two classmates for a team is different from assigning one captain and one vice-captain. The people can be the same, but exchanging their roles creates a new arrangement only in the second task.",
    foundation: "Review whole-number multiplication, fractions and sets. Here n and r are nonnegative integers, 0 ≤ r ≤ n when choosing without replacement, and the objects are distinct unless the problem says otherwise. Without replacement means an object cannot be chosen twice.",
    steps: [
      {h:"1 · Count outcomes before choosing a formula",body:"Choose two from A, B, C. The teams are {A,B}, {A,C}, {B,C}: 3 groups. If the first person is captain and the second is vice-captain, AB and BA are different. The six ordered results are AB, AC, BA, BC, CA, CB. Ask what makes two outcomes different before counting."},
      {h:"2 · Multiply stages, but check their conditions",body:"For a captain and vice-captain from 3 people without replacement, there are 3 choices for captain and then 2 for vice-captain: 3 × 2 = 6. The multiplication rule works because each first choice has 2 allowed continuations. If the number of continuations changes, count by cases and add the case totals. Add alternatives directly only when they do not overlap; otherwise subtract any double-counted outcomes."},
      {h:"3 · Factorials and arrangements",body:"n! means n × (n−1) × … × 1 for a positive integer n; 4! = 4 × 3 × 2 × 1 = 24. Define 0! = 1: there is one way to arrange or choose nothing, and this keeps n! = n × (n−1)! valid at n = 1. Arranging r of n distinct objects without replacement gives nPᵣ = n × (n−1) × … × (n−r+1) = n!/(n−r)!, for 0 ≤ r ≤ n. In particular nP₀ = 1. With 3 people and 2 roles, 3P₂ = 3 × 2 = 6."},
      {h:"4 · Combinations remove repeated orders",body:"Each group of r distinct people can be arranged in r! orders. So the same groups are counted r! times in nPᵣ; dividing gives nCᵣ = n!/[r!(n−r)!]. For 3 people choose 2: 3P₂/2! = 6/2 = 3 teams. From 8 choose 3: 8C₃ = (8 × 7 × 6)/(3 × 2 × 1) = 56. Choosing nobody or everybody gives nC₀ = nCₙ = 1."},
      {h:"5 · Repetition means different things",body:"If a 3-character code uses 2 symbols and repetition is allowed, each position has 2 choices: 2³ = 8 codes, including AAA and ABA. If it is forbidden, 3 positions cannot be filled from 2 distinct symbols. For the word APPLE, the five positions contain two identical Ps: 5!/2! = 60 distinct arrangements. Dividing by 2! removes swaps of the indistinguishable Ps; this is different from permitting unlimited reuse."},
      {h:"6 · Restrictions: make cases explicit",body:"Four distinct people A, B, C, D stand in a line with A and B together. Treat AB or BA as one block: the block, C and D can be arranged in 3! ways, and the block has 2 internal orders. Total = 3! × 2 = 12. For a committee with exactly one of 3 women and one of 4 men, choose 1 from each disjoint group: 3C₁ × 4C₁ = 12. State the condition before using a product."},
      {h:"7 · Circular arrangements and identities",body:"For n distinct people around an unmarked round table, rotations are treated as the same arrangement. For n ≥ 2, fix one person as an anchor and arrange the others: (n−1)!. Reflections are counted as different unless the question says otherwise. For combinations, nCᵣ = nCₙ₋ᵣ: choosing r people is equivalent to choosing the n−r people left out. Also nCᵣ = (n−1)Cᵣ + (n−1)Cᵣ₋₁ for 1 ≤ r ≤ n−1: split groups according to whether one named person is absent or present."}
    ],
    visual: {
      title:"Same people: ordered roles versus an unordered team",
      head:["Two people chosen from A, B, C","Outcomes","Count"],
      rows:[["Captain and vice-captain","AB, AC, BA, BC, CA, CB","6"],["Team of two","{A,B}, {A,C}, {B,C}","3"],["Why the counts differ","Each team has 2 possible role orders","6 ÷ 2 = 3"]],
      note:"AB and BA are different ordered assignments but the same two-person team. The rule depends on what the question counts."
    },
    examples:[
      {title:"Easy · Assign two roles",steps:["Choose a captain and vice-captain from A, B and C; no person holds both roles.","There are 3 choices followed by 2.","3 × 2 = 6 ordered assignments."],answer:"6 assignments"},
      {title:"Medium · Choose a committee",steps:["Choose 3 people from 8 distinct people, with no roles.","8P₃ = 8 × 7 × 6 = 336 ordered selections.","Each committee has 3! = 6 orders: 336 ÷ 6 = 56."],answer:"56 committees"},
      {title:"Apply · A restriction",steps:["Four distinct people A, B, C and D line up; A and B must stand together.","Treat A and B as one block, together with C and D: 3! orders.","Inside the block AB and BA are different: 3! × 2 = 12."],answer:"12 arrangements"},
      {title:"Extension · Identical letters",steps:["Arrange all five letters of APPLE.","If the two Ps were labelled, 5! = 120 orders; exchanging their labels does not change the visible word.","Divide by 2!: 120 ÷ 2 = 60 distinct arrangements."],answer:"60 arrangements"}
    ],
    checks:[
      {q:"How many two-person teams can be chosen from A, B and C?",options:["2","3","6","9"],answer:1,why:"The teams are {A,B}, {A,C} and {B,C}; order within a team does not matter."},
      {q:"How many ways can a captain and vice-captain be assigned from three people, if nobody holds both roles?",options:["3","6","9","12"],answer:1,why:"There are 3 captain choices and 2 remaining vice-captain choices: 3 × 2 = 6."},
      {q:"What is 0!?",options:["0","1","Undefined","10"],answer:1,why:"0! is defined as 1; there is one empty arrangement."},
      {q:"How many committees of 3 can be chosen from 8 distinct people?",options:["24","56","112","336"],answer:1,why:"8C₃ = 8 × 7 × 6 ÷ (3 × 2 × 1) = 56."},
      {q:"How many 3-character codes use A and B when repetition is allowed?",options:["2","3","6","8"],answer:3,why:"Each of three positions has 2 choices, so 2 × 2 × 2 = 8."},
      {q:"How many distinct arrangements use every letter of APPLE?",options:["24","60","120","240"],answer:1,why:"There are 5! labelled orders but two identical Ps: 5!/2! = 60 distinct arrangements."},
      {q:"Four distinct people line up; A and B must stand together. How many orders are possible?",options:["6","8","12","24"],answer:2,why:"Arrange the AB block, C and D in 3! ways; AB can be ordered internally in 2 ways: 6 × 2 = 12."},
      {q:"For 8 people, how many ways are there to choose nobody?",options:["0","1","8","56"],answer:1,why:"There is exactly one empty selection: 8C₀ = 1."}
    ],
    misconceptions:[
      "Assuming order always matters: teams are unordered unless roles or positions are specified.",
      "Applying nPᵣ or nCᵣ without checking that r ≤ n and repetition is forbidden.",
      "Confusing repeated identical letters with permission to reuse any symbol in each position.",
      "Adding overlapping cases or multiplying stages without checking the number of allowed continuations.",
      "Treating rotated circular arrangements as different when the table is unmarked; reflections depend on the stated convention."
    ],
    memory:"Define an outcome → check order and repetition → count stages or cases → remove duplicate orders.",
    examLens:"WBPSC Audit and Accounts Service 2022 Main compulsory Paper D names permutations (including repetitions and restrictions) and combinations (including identities and restrictions). This is historical evidence for that paper, not every exam or current cycle. Source: https://psc.wb.gov.in/Download?param1=20221203125847_Scheme.pdf&param2=advertisement (Annexure I, Paper D, items 3–4; checked 6 November 2026). Examples and checks are original, not past questions.",
    recap:["Ordered roles from n distinct objects without replacement: nPᵣ = n!/(n−r)!.","Unordered selections: nCᵣ = nPᵣ/r!; nC₀ = nCₙ = 1.","Repeated symbols, allowed reuse and circular equivalence have different conditions.","For restrictions, specify valid cases, then count and check for overlap."]
  }
};
