/* Learn Phase 3: AP/GP and sets. Original checks; historical syllabus evidence is scoped in the exam lens. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_SERIES_SETS: Record<string, DeepLesson> = {
  "mathematics/algebra/ap-gp-series-4": {
    key:"mathematics/algebra/ap-gp-series-4",
    objectives:["Distinguish an arithmetic progression from a geometric progression.","Find an indexed term and a finite sum with the correct number of terms.","Explain when an infinite geometric series converges and what divergence means."],
    whyItMatters:"Savings added by the same amount form one kind of pattern; quantities multiplied by the same factor form another. The distinction tells us how to predict a term or total.",
    foundation:"A sequence is an ordered list of numbers; a series adds its terms. A term is an entry in the list, and n counts its position starting at 1. Review fractions, powers and solving simple equations. A finite sum has a fixed number of terms.",
    steps:[
      {h:"1 · AP: add the same difference",body:"In 5, 9, 13, … each term increases by 4. This is an arithmetic progression (AP), with first term a = 5 and common difference d = 4. The first term has zero jumps after it, so the nth term is a + (n − 1)d. The 20th term is 5 + 19 × 4 = 81, not 5 + 20 × 4."},
      {h:"2 · Add a finite AP by pairing",body:"For 5, 9, …, 81 with 20 terms, first + last = 86. Pair the first with the last, second with the next-to-last, and so on: ten pairs each sum to 86. The sum is 20(5 + 81)/2 = 860. In general Sₙ = n(first + last)/2 = n[2a + (n − 1)d]/2. Count terms before using the formula."},
      {h:"3 · GP: multiply by the same ratio",body:"In 3, 6, 12, …, each term is multiplied by 2, so the common ratio r is 2. The nth term is arⁿ⁻¹. For n terms, Sₙ = a(1 − rⁿ)/(1 − r), provided r ≠ 1. If r = 1, all n terms equal a and Sₙ = na. For 3, 6, 12, 24, the sum is 45."},
      {h:"4 · Infinite GP: a limit, not a final term",body:"An infinite series converges when its running sums approach a finite limit. For 1 + 1/2 + 1/4 + …, successive totals get closer to 2: S∞ = a/(1 − r) = 1/(1 − 1/2) = 2. For a nonzero first term this formula applies when |r| < 1. The series 1 + 2 + 4 + … diverges: its running sums do not approach a finite limit. If a = 0, every term is zero regardless of r."},
      {h:"5 · Counting and related patterns",body:"3, 6, …, 30 contains 10 terms, since n = (30 − 3)/3 + 1; this counting formula assumes a nonzero difference and that the last value is actually a term. The sum 1 + 2 + … + n is n(n + 1)/2 by pairing. The sum of squares 1² + … + n² is n(n + 1)(2n + 1)/6; the sum of cubes 1³ + … + n³ is [n(n + 1)/2]². For n = 3, these give 14 and 36 respectively. A harmonic progression consists of nonzero terms whose reciprocals form an AP; for example 1, 1/2, 1/3, … ."}
    ],
    visual:{title:"Same first term; different rules",head:["Pattern","First four terms","Rule","Fourth term"],rows:[["AP","3, 6, 9, 12","add 3","12"],["GP","3, 6, 12, 24","multiply by 2","24"]],note:"AP uses a constant difference; GP uses a constant ratio. The first term is position 1."},
    examples:[
      {title:"Easy · AP term",steps:["Find the 20th term of 5, 9, 13, … .","First term 5, common difference 4; there are 19 jumps to term 20.","5 + 19 × 4 = 81."],answer:"81"},
      {title:"Medium · AP sum",steps:["The first term is 5, the 20th is 81.","Pair first with last: each pair totals 86; there are 10 pairs.","Sum = 10 × 86 = 860."],answer:"860"},
      {title:"Apply · Infinite GP",steps:["Find the limit of 1 + 1/2 + 1/4 + … .","a = 1 and r = 1/2, so |r| < 1.","Sum to infinity = 1/(1 − 1/2) = 2."],answer:"2"}
    ],
    checks:[
      {q:"What is the 4th term of the AP 3, 6, 9, …?",options:["9","12","15","24"],answer:1,why:"Add 3 each time: 3, 6, 9, 12."},
      {q:"What is the sum of the first four terms of the GP 3, 6, 12, 24, …?",options:["24","42","45","48"],answer:2,why:"3 + 6 + 12 + 24 = 45."},
      {q:"Does 1 + 2 + 4 + 8 + … have a finite sum to infinity?",options:["Yes, 15","Yes, 2","No, its running sums grow without bound","Yes, 1"],answer:2,why:"The running totals 1, 3, 7, 15, … do not approach a finite limit, so this series diverges."}
    ],
    misconceptions:["The nth AP term uses n − 1 jumps, not n jumps.","A sequence lists terms; a series adds them.","The infinite GP sum formula requires |r| < 1 for nonzero a; a finite sum is a different question.","A common ratio of 1 requires Sₙ = na, not division by zero."],
    memory:"AP adds a Difference; GP multiplies by a Ratio. Term n is n − 1 steps after the first.",
    examLens:"WBPSC's official Audit and Accounts Service 2022 main compulsory Paper D names AP, GP and convergence/divergence of GP series. This is historical cycle-specific evidence, not a claim about every exam or the current notice. Examples are original.",
    recap:["AP nth = a + (n − 1)d; finite sum = n(first + last)/2.","GP nth = arⁿ⁻¹; use the finite sum formula with the r = 1 case separately.","For nonzero a, the infinite GP converges when |r| < 1, to a/(1 − r).", "An HP's nonzero terms have reciprocals forming an AP."]
  },
  "mathematics/algebra/sets-venn-basic-logic-5": {
    key:"mathematics/algebra/sets-venn-basic-logic-5",
    objectives:["Identify membership, subsets, the empty set and the universal set.","Find union, intersection and complement using elements or counts.","Avoid double-counting in two- and three-set Venn problems."],
    whyItMatters:"In a class survey, some students may choose both subjects. Sets and Venn diagrams let us count people without counting the same student twice.",
    foundation:"A set is a collection of distinct objects called elements. The symbol ∈ means 'is an element of'. We write n(A) for the number of elements of a finite set A. A universal set U describes the full group under discussion.",
    steps:[
      {h:"1 · Membership and subsets",body:"Let U = {1, 2, 3, 4, 5}, A = {1, 2, 3} and B = {3, 4}. Then 2 ∈ A but 4 ∉ A. A subset contains only elements of its parent set: {1, 2} ⊆ A. The empty set ∅ has no elements and is a subset of every set. The power set of {1, 2} is {∅, {1}, {2}, {1, 2}}: the set of all its subsets."},
      {h:"2 · Union, intersection and complement",body:"A ∪ B means elements in A or B or both: {1, 2, 3, 4}. A ∩ B means elements in both: {3}. The complement A′ means elements in U but not A: {4, 5}. A − B means elements in A but not B: {1, 2}. Complement always depends on the chosen U."},
      {h:"3 · Two-set count",body:"Among 100 students, 60 study maths, 45 English and 25 both. Adding 60 + 45 counts the 25 twice. At least one = 60 + 45 − 25 = 80; neither = 100 − 80 = 20. Only maths = 60 − 25 = 35, only English = 45 − 25 = 20. Check all regions: 35 + 25 + 20 + 20 = 100."},
      {h:"4 · Three sets: add the centre back",body:"For finite sets, n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(C ∩ A) + n(A ∩ B ∩ C). An element in all three was added three times then subtracted three times, so add it back once. Pairwise intersections in this formula include any elements in all three."},
      {h:"5 · Logic and set laws",body:"OR in a union is inclusive: either or both. AND in an intersection requires both. De Morgan's laws are (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′, always relative to U. Read the first as 'not in either set' = 'not in A and not in B'."}
    ],
    visual:{title:"Two-set survey: 100 students",head:["Region","Count","Why"],rows:[["Only maths","35","60 − 25"],["Both","25","Given"],["Only English","20","45 − 25"],["Neither","20","100 − 80"],["Total","100","35 + 25 + 20 + 20"]],note:"The two 'only' groups and the overlap do not overlap with one another; each person is counted once."},
    examples:[
      {title:"Easy · Union and intersection",steps:["A = {1, 2, 3}; B = {3, 4}.","Union contains elements in either set: {1, 2, 3, 4}.","Intersection contains elements in both: {3}."],answer:"A ∪ B = {1, 2, 3, 4}; A ∩ B = {3}"},
      {title:"Medium · Two groups",steps:["100 students: 60 maths, 45 English, 25 both.","At least one = 60 + 45 − 25 = 80.","Neither = 100 − 80 = 20."],answer:"80 at least one; 20 neither"},
      {title:"Apply · Three groups",steps:["n(A) = 10, n(B) = 9, n(C) = 8; pairwise intersections are 3, 2 and 2; all three = 1.","Pairwise counts include the triple intersection. Use inclusion–exclusion.","Union = 10 + 9 + 8 − 3 − 2 − 2 + 1 = 21."],answer:"21 in at least one set"}
    ],
    checks:[
      {q:"If A = {1, 2, 3} and B = {3, 4}, what is A ∩ B?",options:["{1, 2, 3, 4}","{3}","{1, 2}","∅"],answer:1,why:"3 is the only element present in both sets."},
      {q:"Of 100 people, 60 are in A, 45 in B and 25 in both. How many are in neither?",options:["20","25","45","80"],answer:0,why:"At least one = 60 + 45 − 25 = 80; neither = 100 − 80 = 20."},
      {q:"How many subsets does {1, 2} have?",options:["2","3","4","5"],answer:2,why:"Its subsets are ∅, {1}, {2}, and {1, 2}: four in total."}
    ],
    misconceptions:["Union's OR includes the overlap unless 'only one' is specified.","Adding group totals double-counts their overlap; subtract it once.","Pairwise intersections in the three-set formula include the triple intersection.","A complement depends on the stated universal set."],
    memory:"Union joins; intersection is shared; complement is outside the set but inside U. Add groups, subtract overlap.",
    examLens:"WBPSC's official Audit and Accounts Service 2022 main compulsory Paper D names types of sets, power sets, set operations and set laws. This is historical cycle-specific evidence, not a blanket requirement for other exams. Examples are original.",
    recap:["A subset's elements all lie in the parent set; the power set contains all subsets.","Union means either or both; intersection means both; complement is relative to U.","Two-set union count = n(A) + n(B) − n(A ∩ B).", "Three-set inclusion–exclusion adds the triple intersection back."]
  }
};
