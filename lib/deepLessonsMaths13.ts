/* Learn Phase 3: probability foundations. Original examples and checks. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_PROBABILITY: Record<string, DeepLesson> = {
  "mathematics/average-data/probability-chance-in-fractions-4": {
    key: "mathematics/average-data/probability-chance-in-fractions-4",
    objectives: ["List equally likely outcomes and count those matching an event.", "Use the complement to find the chance of at least one success.", "Avoid double-counting overlapping events and count ordered dice outcomes."],
    whyItMatters: "How likely is at least one head in two coin tosses? Probability turns that question into a careful count, helping us describe uncertainty without pretending to predict an individual result.",
    foundation: "You need fractions and simple counting. An outcome is one possible result; the sample space is the full list of possible outcomes; an event is the collection of outcomes we care about. A fair coin has equally likely heads (H) and tails (T).",
    steps: [
      {h:"1 · Count outcomes, not hopes",body:"For one fair six-sided die, the sample space is {1, 2, 3, 4, 5, 6}. For an even result, the favourable outcomes are {2, 4, 6}: 3 of 6, so P(even) = 3/6 = 1/2. Favourable ÷ total works when the outcomes listed are equally likely. Probability ranges from 0 (impossible) to 1 (certain)."},
      {h:"2 · List two tosses and use 'not'",body:"For two independent fair coin tosses, keep their order: HH, HT, TH, TT. 'At least one head' includes HH, HT and TH, so its probability is 3/4. Or count the opposite: no heads means TT, with probability 1/4. Since an event and its complement cover all possibilities without overlap, P(at least one head) = 1 − 1/4 = 3/4."},
      {h:"3 · Two dice: outcomes are ordered pairs",body:"With two independent fair six-sided dice there are 6 × 6 = 36 equally likely ordered pairs. A sum of 7 occurs in (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 pairs, so P(sum 7) = 6/36 = 1/6. Sums 2 through 12 are not equally likely; do not divide by the 11 possible sums."},
      {h:"4 · 'A or B' may overlap",body:"For one fair die, let A be even {2,4,6} and B be greater than 3 {4,5,6}. Adding their counts gives 3 + 3 = 6, but 4 and 6 appear in both. Subtract the overlap once: 3 + 3 − 2 = 4 outcomes. P(A or B) = 4/6 = 2/3. In general P(A or B) = P(A) + P(B) − P(both). If events cannot occur together, the overlap is zero."},
      {h:"5 · A standard deck and changing conditions",body:"A standard 52-card deck without jokers has 4 suits of 13 cards, with 26 red and 26 black cards. A single random draw has P(red) = 26/52 = 1/2. When drawing again without replacement, the deck has changed: after a red card, 25 red cards remain among 51 total, so the next-card probability is 25/51. Do not assume the draws are independent."}
    ],
    visual:{title:"Two independent fair coin tosses",head:["First toss","Second toss","Outcome","At least one head?"],rows:[["H","H","HH","Yes"],["H","T","HT","Yes"],["T","H","TH","Yes"],["T","T","TT","No"]],note:"HT and TH are different ordered outcomes. Three of four equally likely outcomes have at least one head."},
    examples:[
      {title:"Easy · One die",steps:["Roll a fair six-sided die. Find the probability of an even number.","Favourable outcomes: 2, 4, 6; there are 3 among 6 equally likely outcomes.","Probability = 3/6 = 1/2."],answer:"1/2"},
      {title:"Medium · At least one",steps:["Toss a fair coin twice independently. Find P(at least one head).","The only outcome with no head is TT, with probability 1/4.","Use the complement: 1 − 1/4 = 3/4."],answer:"3/4"},
      {title:"Apply · Overlapping events",steps:["Roll a fair die. Find P(even or greater than 3).","Even: 2, 4, 6; greater than 3: 4, 5, 6. The overlap 4, 6 has 2 outcomes.","Favourable count = 3 + 3 − 2 = 4; probability = 4/6 = 2/3."],answer:"2/3"}
    ],
    checks:[
      {q:"A fair six-sided die is rolled once. P(a number greater than 4) is:",options:["1/6","1/3","1/2","2/3"],answer:1,why:"The favourable outcomes are 5 and 6. There are 2 out of 6, so 2/6 = 1/3."},
      {q:"Two independent fair coin tosses are made. P(at least one head) is:",options:["1/4","1/2","3/4","1"],answer:2,why:"The only no-head outcome is TT, so the complement gives 1 − 1/4 = 3/4."},
      {q:"Two independent fair six-sided dice are rolled. P(sum 7) is:",options:["1/11","1/6","1/12","7/36"],answer:1,why:"There are six ordered pairs with sum 7 out of 36 equally likely pairs: 6/36 = 1/6."}
    ],
    misconceptions:["Do not use favourable ÷ total when outcomes in your list are not equally likely.","Two dice have 36 ordered pairs; their 11 possible sums have unequal probabilities.","For overlapping events, add probabilities and subtract their intersection once.","Without replacement, the second draw's probabilities change; independence must not be assumed."],
    memory:"List → count → divide when equally likely. At least one? Consider 1 minus none. OR with overlap? Subtract the overlap once.",
    examLens:"Original examples, not past questions. Probability appears in specialist optional-paper syllabi in the WBPSC WBCS 2024 scheme; that does not establish it as a requirement for every examination or core paper. Verify the applicable notice and paper for your target.",
    recap:["An event consists of outcomes from a sample space.","For equally likely outcomes, probability = favourable ÷ total.","P(not A) = 1 − P(A); P(A or B) subtracts overlap.","For multiple steps, list ordered outcomes and check whether conditions change."]
  }
};
