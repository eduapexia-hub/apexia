/* Learn Phase 3: probability foundations. Original examples; builder-led Step 620 review. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_PROBABILITY: Record<string, DeepLesson> = {
  "mathematics/average-data/probability-chance-in-fractions-4": {
    key: "mathematics/average-data/probability-chance-in-fractions-4",
    objectives: ["List equally likely outcomes and count those matching an event.", "Use the complement to find the chance of at least one success.", "Avoid double-counting overlapping events and count ordered dice outcomes."],
    whyItMatters: "How likely is at least one head in two coin tosses? Probability turns that question into a careful count, helping us describe uncertainty without pretending to predict an individual result.",
    foundation: "You need fractions and simple counting. An outcome is one possible result; the sample space is the full list of possible outcomes; an event is the collection of outcomes we care about. A fair coin has equally likely heads (H) and tails (T). Fairness describes the chance of each result; independence between separate tosses is a further assumption, not something fairness alone proves.",
    steps: [
      {h:"1 · Count outcomes, not hopes",body:"For one fair six-sided die, the sample space is {1, 2, 3, 4, 5, 6}. For an even result, the favourable outcomes are {2, 4, 6}: 3 of 6, so P(even) = 3/6 = 1/2. Favourable ÷ total works for a finite, nonempty list of equally likely outcomes. In these finite equally likely examples, an impossible event has probability 0 and a certain event has probability 1; all probabilities lie between 0 and 1. Without equal likelihood, add the probabilities of the favourable outcomes instead."},
      {h:"2 · List two tosses and use 'not'",body:"For two independent fair coin tosses, keep their order: HH, HT, TH, TT. 'At least one head' includes HH, HT and TH, so its probability is 3/4. Or count the opposite: no heads means TT, with probability 1/4. Since an event and its complement cover all possibilities without overlap, P(at least one head) = 1 − 1/4 = 3/4."},
      {h:"3 · Two dice: outcomes are ordered pairs",body:"With two independent fair six-sided dice there are 6 × 6 = 36 equally likely ordered pairs. A sum of 7 occurs in (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 pairs, so P(sum 7) = 6/36 = 1/6. Sums 2 through 12 are not equally likely; do not divide by the 11 possible sums."},
      {h:"4 · 'A or B' may overlap",body:"For one fair die, let A be even {2,4,6} and B be greater than 3 {4,5,6}. Adding their counts gives 3 + 3 = 6, but 4 and 6 appear in both. Subtract the overlap once: 3 + 3 − 2 = 4 outcomes. P(A or B) = 4/6 = 2/3. In general P(A or B) = P(A) + P(B) − P(both). If events cannot occur together, the overlap is zero."},
      {h:"5 · A standard deck and changing conditions",body:"A standard 52-card deck without jokers has 4 suits of 13 cards, with 26 red and 26 black cards. A single random draw has P(red) = 26/52 = 1/2. With random draws without replacement, if we are told the first card was red, 25 red cards remain among 51 cards, so P(second red | first red) = 25/51. This is conditional on that information. Before seeing the first card, P(second red) is 1/2 by symmetry, not 25/51. The two colour events are not independent."}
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
      {q:"Two independent fair six-sided dice are rolled. P(sum 7) is:",options:["1/11","1/6","1/12","7/36"],answer:1,why:"There are six ordered pairs with sum 7 out of 36 equally likely pairs: 6/36 = 1/6."},
      {q:"A fair die is rolled. What is P(even or greater than 3)?",options:["1","2/3","1/2","1/3"],answer:1,why:"The union is {2, 4, 5, 6}, four of six equally likely outcomes. Do not count 4 and 6 twice."},
      {q:"Two cards are drawn randomly without replacement from a standard 52-card deck. Given that the first card is red, P(the second is red) is:",options:["1/2","25/51","26/51","25/52"],answer:1,why:"Given a red first card, 25 red cards remain among 51 cards, so the conditional probability is 25/51."},
      {q:"Before seeing any card, two cards are drawn randomly without replacement from a well-shuffled standard 52-card deck. P(the second is red) is:",options:["25/51","1/2","26/51","1/4"],answer:1,why:"Each original card is equally likely to occupy the second position; 26 of 52 are red. This differs from conditioning on a red first card."}
    ],
    misconceptions:["Do not use favourable ÷ total when outcomes in your list are not equally likely.","Two dice have 36 ordered pairs; their 11 possible sums have unequal probabilities.","For overlapping events, add probabilities and subtract their intersection once.","Without replacement, a known first result changes the conditional probability of the second draw; the unconditional second-card probability can be different. Do not assume independence."],
    memory:"List → count → divide when equally likely. At least one? Consider 1 minus none. OR with overlap? Subtract the overlap once.",
    examLens:"Original examples, not past questions. Historical WBPSC WBCS 2024 lists probability in optional Botany Paper II; the optional specialist syllabus is outside the current general-paper wing and does not establish this lesson as a compulsory-paper requirement. Historical Clerkship 2023 does not name probability in its arithmetic list. Verify the notice and paper for your target.",
    recap:["An event consists of outcomes from a sample space.","For equally likely outcomes, probability = favourable ÷ total.","P(not A) = 1 − P(A); P(A or B) subtracts overlap.","For multiple steps, list ordered outcomes, check independence, and distinguish conditional from unconditional probabilities."]
  }
};
