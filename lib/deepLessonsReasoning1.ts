/* Reasoning foundations: original teaching, mapped cautiously to the historical scheme. */
import type { DeepLesson } from "./deepLessons";
export const DEEP_REASONING_LOGIC: Record<string, DeepLesson> = {
"reasoning/rx-order-seating/rank-from-top-bottom-both-ends-r1": {
 key:"reasoning/rx-order-seating/rank-from-top-bottom-both-ends-r1",
 objectives:["Convert positions between the two ends of a single row.","Find the row size or the number of people between two known positions.","Recognise when a person's relative position or the total is not uniquely determined."],
 whyItMatters:"A queue can be counted from either end. Drawing a few positions helps us avoid counting the same person twice or inventing an order the clues do not give.",
 foundation:"Positions are 1-based: the first person from the left is position 1. Assume one person per place in a single row and no ties unless a question says otherwise. Review addition, subtraction and absolute difference.",
 steps:[
 {h:"1 · Count from both ends",body:"In a row of 5 people, a person third from the left is also third from the right. Adding 3+3 gives 6, not 5, because the same person appears in both counts. Subtract one: total N = left rank L + right rank R − 1. The formula applies to the same person in the same fixed row."},
 {h:"2 · Convert a rank",body:"Rearrange to R=N−L+1 or L=N−R+1. For 31 people, Rita is 12th from the left. Her right rank is 31−12+1=20. Check: 12+20−1=31. Valid ranks lie from 1 to N; impossible ranks mean a faulty reading or inconsistent data."},
 {h:"3 · Count between people",body:"If A is 4th from the left and B is 9th from the left, there are positions 5,6,7,8 between them: |9−4|−1=4 people. For ranks from different ends, first convert one using the known row total. If the converted positions coincide, they describe the same position; distinct people cannot occupy it."},
 {h:"4 · Do not assume the order",body:"Suppose A is 4th from the left, B is 5th from the right, and three people are between them. If A is left of B, B is at position 8, so N=8+5−1=12. If B is left of A, B is at position 0, which is impossible. In other questions both arrangements may be valid; state the order or check both before giving a unique total."},
 {h:"5 · Changing places",body:"If two people swap places in a fixed row, each takes the other's old position. A person formerly 4th from the left who moves to position 10 is now 10th from the left, regardless of their name. If their new right rank is 7, total is 10+7−1=16. Do not combine ranks that refer to different people or different arrangements unless the swap makes them the same position."}
 ],
 visual:{title:"One row, two directions",head:["Position from left","1","2","3","4","5"],rows:[["Position from right","5","4","3","2","1"],["Example occupant","A","B","C","D","E"]],note:"C is third from both ends. The two counts overlap at C, so 3+3−1=5."},
 examples:[{title:"Known total",steps:["There are 31 people; Rita is 12th from the left.","Right rank=31−12+1=20.","Check 12+20−1=31."],answer:"20th from the right"},{title:"People between",steps:["A and B are 4th and 9th from the same end.","The intervening positions are 5,6,7,8."],answer:"4 people"},{title:"Possible ambiguity",steps:["A is 5th from the left; B is 4th from the right; one person is between them.","If B is right of A, B is at position 7 and N=7+4−1=10.","If B is left of A, B is at position 3 and N=3+4−1=6."],answer:"N can be 6 or 10 without an order clue"}],
 checks:[{q:"One person is 3rd from each end of a single row. How many people are there?",options:["5","6","7","9"],answer:0,why:"3+3−1=5; the person is counted from both ends."},{q:"In a row of 31, Rita is 12th from the left. Her right rank is:",options:["18th","19th","20th","21st"],answer:2,why:"31−12+1=20."},{q:"People at positions 4 and 9 from the same end have how many people between?",options:["3","4","5","6"],answer:1,why:"Positions 5,6,7,8 are between them: 9−4−1=4."},{q:"A is 5th from the left, B 4th from the right; one person is between them. With no order stated, total can be:",options:["Only 6","Only 10","Either 6 or 10","Only 8"],answer:2,why:"B may be at position 3 (N=6) or 7 (N=10); both satisfy the clues."},{q:"A moves after a swap to 10th from the left and is 7th from the right. Total is:",options:["15","16","17","18"],answer:1,why:"The two ranks describe the same person after the swap: 10+7−1=16."}],
 misconceptions:["Forgetting that the ranked person is counted from both ends.","Subtracting two ranks measured from opposite ends without first converting them.","Assuming left-right order that is not in the question.","Combining positions from different people or stages of a swap."],
 memory:"Same person and row → add both ranks minus one. Same-end positions → subtract and remove endpoints. Test both orders when unstated.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Ranking is an editorial application rather than a separately enumerated topic. Original examples are not PYQs; current-cycle applicability and frequency are unverified.",
 recap:["For a single person L+R−1=N.","People between distinct same-end positions = difference−1.","If order is unstated, test each feasible order rather than assuming a unique answer."]
},
"reasoning/rx-blood-direction/direction-sense-turns-shortest-distance-r3": {
 key:"reasoning/rx-blood-direction/direction-sense-turns-shortest-distance-r3",
 objectives:["Track left and right turns relative to the direction a person faces.","Calculate net east–west and north–south displacement and distinguish it from total distance walked.","Find straight-line distance and direction from the starting point in simple cases."],
 whyItMatters:"Directions become less intimidating when we separate where someone faces from where they are relative to the start. A small sketch replaces guessing.",
 foundation:"Use a compass: north up, east right, south down, west left on the page. Turning right is a 90° clockwise turn; left is 90° anticlockwise. Review addition and subtraction of distances in the same units and the 3–4–5 right triangle.",
 steps:[
 {h:"1 · Turn relative to the current facing",body:"The clockwise order is north → east → south → west → north. Start facing west: turn right and you face north, not south. From that new facing, a left turn points west. Update the facing after each turn; left and right belong to the traveller, not to the page."},
 {h:"2 · Draw each leg",body:"Start at O. Walk 3 km east, then 4 km north. Mark an eastward line of 3, then a northward line of 4. The travelled distance is 3+4=7 km. The final facing is north if the traveller faces the direction of the last walk; the position from O is north-east."},
 {h:"3 · Cancel opposite movements",body:"For 6 km east, 8 km north, 2 km west, net east–west is 6−2=4 km east; net north–south is 8 km north. Total walked is 16 km, but displacement is the straight arrow from start to finish. Do not add perpendicular displacements as if they were one line."},
 {h:"4 · Straight-line distance",body:"With perpendicular net legs x and y, Pythagoras gives distance √(x²+y²). For 3 km east and 4 km north, distance √(9+16)=5 km. In the 4-east/8-north example it is √80 = 4√5 ≈ 8.94 km. This is straight-line distance on the flat-plane model, not the route travelled."},
 {h:"5 · Read the exact question",body:"If east–west net is 0 and north–south net is 7 km south, the final position is due south, not south-east. If both nets are zero, the person is back at the start and has no unique direction from it. Direction of the last movement, direction faced and direction from the starting point can be different. Use only conditions given in the question."}
 ],
 visual:{title:"Facing changes on a compass",head:["Facing","Right turn","Left turn"],rows:[["North","East","West"],["East","South","North"],["South","West","East"],["West","North","South"]],note:"Follow the current facing row for every turn; update your facing before the next turn."},
 examples:[{title:"Turns",steps:["Face west.","Turn right to north.","From north turn left to west."],answer:"Facing west"},{title:"Position versus path",steps:["Walk 3 km east and 4 km north.","Path length=3+4=7 km.","Straight-line distance=√(3²+4²)=5 km; both components are positive."],answer:"5 km north-east of start; 7 km walked"},{title:"Cancel one direction",steps:["Walk east 6 km, north 8 km, west 2 km.","Net east=4 km and north=8 km.","Straight-line distance=√80 km≈8.94 km."],answer:"About 8.94 km north-east"}],
 checks:[{q:"Facing west, a right turn points:",options:["North","East","South","West"],answer:0,why:"Turning clockwise from west points north."},{q:"Walk 3 km east and 4 km north. How far was walked?",options:["1 km","5 km","7 km","12 km"],answer:2,why:"The path consists of both legs: 3+4=7 km."},{q:"For that same journey, what is the straight-line distance from the start?",options:["3 km","4 km","5 km","7 km"],answer:2,why:"The perpendicular net legs form a 3–4–5 right triangle."},{q:"A traveller walks east 6 km, north 8 km and west 2 km. The net position is:",options:["4 km east and 8 km north","8 km east and 4 km north","4 km west and 8 km north","6 km east and 8 km south"],answer:0,why:"East–west net=6−2=4 east; north net=8."},{q:"If both net displacements are zero, the traveller is:",options:["Due north of the start","At the start with no unique direction from it","Always facing north","7 km away"],answer:1,why:"The endpoint coincides with the start. Facing direction cannot be inferred from net displacement alone."}],
 misconceptions:["Choosing left or right from a fixed compass direction rather than the current facing.","Confusing route length with straight-line distance.","Calling the last direction walked the direction of the final position from the start.","Inventing a compass direction when the start and endpoint coincide."],
 memory:"Turn by facing → draw each leg → cancel opposites → read distance and direction asked.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Direction questions are an editorial application, not a separately listed item or a frequency claim. Original illustrations and checks are not PYQs.",
 recap:["Right and left turns depend on current facing.","Opposite directions cancel for net displacement, not for total distance travelled.","Use perpendicular net legs for straight-line distance, and answer the precise direction asked."]
},
"reasoning/rx-number-series/multiplication-k-c-patterns-r2": {
 key:"reasoning/rx-number-series/multiplication-k-c-patterns-r2",
 objectives:["Test a proposed multiply-and-adjust rule on every transition.","Find unknown terms when a rule is explicitly stated.","Explain why a plausible rule is not necessarily the only continuation of a short list."],
 whyItMatters:"Not every sequence changes by equal additions. A multiply-then-adjust rule can describe growth, but the order of operations and the evidence for the rule both matter.",
 foundation:"A term is one entry in a sequence. Review multiplication, addition, subtraction and the difference lesson first. This lesson proposes rules; an unstated rule is not automatically unique.",
 steps:[
 {h:"1 · Try a multiplier",body:"In 2, 6, 18, 54, each term is three times the previous term. If that rule continues, 54×3=162. A ratio can help when the earlier term is not zero: 6÷2=3, 18÷6=3, 54÷18=3. Do not divide by zero; test the multiplication directly instead."},
 {h:"2 · Multiply, then adjust",body:"Consider 3, 7, 15, 31. A candidate is next=previous×2+1: 3×2+1=7, 7×2+1=15, 15×2+1=31. If it continues, 31×2+1=63. The direct ratios are not constant, so testing only ratios would miss this rule."},
 {h:"3 · Order is part of the rule",body:"From 5, ‘multiply by 2, then add 1’ gives 11. ‘Add 1, then multiply by 2’ gives 12. Write the operation in full and apply it in the stated order; the two procedures are different."},
 {h:"4 · Varying adjustments",body:"In 3, 7, 16, 35, 74 the candidate is ×2 plus an adjustment that rises by one: +1,+2,+3,+4. Check 3×2+1=7, 7×2+2=16, 16×2+3=35, 35×2+4=74. If that rule continues, the next adjustment is +5 and 74×2+5=153."},
 {h:"5 · Explain and check",body:"Explain why each transition fits, not only what the next number is. Given a finite list, other rules may fit its terms and predict a different continuation. Fast growth is a clue to try multiplication, not proof that an additive or another rule is impossible."}
 ],
 visual:{title:"Check each multiply-and-adjust transition",head:["Previous","×2","Add 1","Next"],rows:[["3","6","6+1","7"],["7","14","14+1","15"],["15","30","30+1","31"]],note:"All three given transitions fit ×2+1. Continuing it is conditional on that rule."},
 examples:[{title:"A constant factor",steps:["2→6→18→54: multiply each previous term by 3.","Continue the stated ×3 rule: 54×3."],answer:"162"},{title:"Multiply then adjust",steps:["3→7→15→31: test ×2+1 on each transition.","31×2+1=63."],answer:"63 under ×2+1"},{title:"Increasing adjustment",steps:["3→7→16→35→74 fits ×2 then +1,+2,+3,+4.","Under this rule use +5 next: 74×2+5."],answer:"153"}],
 checks:[{q:"Continue the stated ×3 rule: 2, 6, 18, 54, ?",options:["108","162","216","57"],answer:1,why:"54×3=162."},{q:"Apply ‘multiply by 2, then add 1’ to 5.",options:["10","11","12","13"],answer:1,why:"5×2+1=11; adding before multiplying would give 12."},{q:"Which rule fits every transition in 3, 7, 15, 31?",options:["×2","×2+1","+4","×3"],answer:1,why:"3×2+1=7, 7×2+1=15 and 15×2+1=31."},{q:"Continue the stated ×2−1 rule: 6, 11, 21, ?",options:["40","41","42","43"],answer:1,why:"21×2−1=41; 6→11→21 also follows the stated rule."},{q:"The stated rule is ×2 then add 1, 2, 3, 4, 5 in order. What follows 74 in 3, 7, 16, 35, 74?",options:["149","150","153","158"],answer:2,why:"The next adjustment is 5; 74×2+5=153."},{q:"What can a short finite sequence establish without a stated rule?",options:["Exactly one rule always exists","A simple fitting rule can be proposed, but other rules may also fit","Ratios must be constant","All later values are fixed"],answer:1,why:"Different rules can agree on a finite prefix but continue differently."}],
 misconceptions:["Adding before multiplying when the rule says multiply first.","Dividing by zero to compute a ratio.","Assuming that a nonconstant ratio excludes a multiply-and-adjust rule.","Treating a fitting rule as a logically unique continuation."],
 memory:"Test each transition → write multiplier and adjustment → preserve order → state the rule before extending it.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II names logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Number-series families are editorial applications, not separately enumerated official topics. Questions are original, not PYQs; current applicability and frequency are unverified.",
 recap:["Constant ratios suggest a multiplier when division is valid.","A ×k±c rule can fit even without a constant ratio.","A finite list alone need not uniquely determine the next term."]
},
"reasoning/rx-number-series/squares-cubes-their-neighbours-r3": {
 key:"reasoning/rx-number-series/squares-cubes-their-neighbours-r3",
 objectives:["Calculate square and cube values for a stated position.","Test indexed rules such as n²+1 and n³+n against all given terms.","Explain the difference between a position n and a term’s value."],
 whyItMatters:"A sequence may be built from the position number rather than only from the preceding term. Writing the positions makes an otherwise hidden structure visible.",
 foundation:"Review multiplication and the earlier difference lesson. n² means n×n; n³ means n×n×n. Here positions start at n=1 unless a question explicitly says otherwise.",
 steps:[
 {h:"1 · Squares and position",body:"For positions n=1,2,3,4,5, their squares are 1,4,9,16,25. If a sequence is explicitly aₙ=n² starting at n=1, its fifth term is 25. Position 4 is not the fourth term’s value: the value is 4²=16."},
 {h:"2 · Cubes and position",body:"For positions n=1,2,3,4,5, the cubes are 1,8,27,64,125. A cube uses three factors: 4³=4×4×4=64, not 4×3 or 4²."},
 {h:"3 · Adjust a square",body:"For aₙ=n²+1 with n=1,2,3,4, compute 2,5,10,17. The fifth is 5²+1=26. Check the rule against every given term before continuing it. This is the same list seen in the earlier growing-differences lesson, viewed through positions."},
 {h:"4 · Adjust a cube",body:"For aₙ=n³+n starting at n=1, positions 1,2,3,4 give 2,10,30,68. At n=5, 5³+5=125+5=130. Add the position n, not a fixed 1; write the square or cube and its adjustment in separate columns."},
 {h:"5 · Explain, verify, limit",body:"Try explaining why the fifth term of n³+n is 130, naming both 5³ and the added 5. A finite list can fit several formulas: a matching square or cube pattern is a candidate, not necessarily the unique continuation. Check the starting position and all terms."}
 ],
 visual:{title:"Positions, squares and cubes",head:["Position n","n²","n³","n³+n"],rows:[["1","1","1","2"],["2","4","8","10"],["3","9","27","30"],["4","16","64","68"],["5","25","125","130"]],note:"The position is the input; the value of a formula is the term at that position."},
 examples:[{title:"Square",steps:["With aₙ=n² and n=1 at the first term, use n=5.","5²=5×5=25."],answer:"25"},{title:"Square plus one",steps:["At positions 1–4, n²+1 gives 2,5,10,17.","At n=5, 25+1=26."],answer:"26 under n²+1"},{title:"Cube plus position",steps:["At n=4, n³+n=64+4=68.","At n=5, 125+5=130."],answer:"130 under n³+n"}],
 checks:[{q:"What is 4²?",options:["8","12","16","64"],answer:2,why:"4²=4×4=16."},{q:"What is 3³?",options:["9","18","27","81"],answer:2,why:"3³=3×3×3=27."},{q:"If aₙ=n²+1 and the first position is n=1, what is the fifth term?",options:["16","25","26","27"],answer:2,why:"At n=5, 5²+1=25+1=26."},{q:"If aₙ=n³+n, what is the fourth term?",options:["28","64","65","68"],answer:3,why:"At n=4, 4³+4=64+4=68."},{q:"A stated sequence follows aₙ=n³+n from n=1. What follows 2,10,30,68?",options:["125","126","130","132"],answer:2,why:"The next position is n=5: 125+5=130."},{q:"If several formulas fit the listed terms, what should you conclude?",options:["The first formula is certainly unique","The list alone may not force a unique continuation","All terms are squares","Positions cannot be numbered"],answer:1,why:"Different formulas can agree on a finite prefix and give different later terms."}],
 misconceptions:["Using the term value as if it were its position.","Confusing n³ with n×3 or n².","Adding a constant when the rule adds n.","Assuming a fitted formula is the only possible rule."],
 memory:"Label n → calculate the power → apply the adjustment → test the whole list.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II names logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). This number-series family is an editorial application, not a separately named syllabus item. Questions are original, not PYQs; current applicability and frequency are unverified.",
 recap:["n² uses two factors and n³ uses three.","A position is not generally equal to the term at that position.","A stated indexed rule determines a term; an unstated finite pattern may not."]
},
"reasoning/rx-number-series/two-interleaved-series-r5": {
 key:"reasoning/rx-number-series/two-interleaved-series-r5",
 objectives:["Separate terms in odd and even positions.","Apply each stated subseries rule to the correct position.","Explain how the position of a gap determines which rule to use."],
 whyItMatters:"Two simple rhythms can be interwoven. Keeping their positions separate prevents applying the right rule to the wrong term.",
 foundation:"First review addition, multiplication and the earlier difference lesson. Positions begin at 1; odd positions are 1,3,5,… and even positions are 2,4,6,… . ‘Odd position’ describes the position, not whether the number itself is odd.",
 steps:[
 {h:"1 · Number the positions",body:"For 2,3,4,6,6,12,8,24, put position numbers 1 to 8 above the terms. Position 1 contains 2, position 2 contains 3, position 3 contains 4, and so on. The first term is at position 1, not position 0."},
 {h:"2 · Split the strands",body:"Odd positions 1,3,5,7 contain 2,4,6,8: add 2 each time. Even positions 2,4,6,8 contain 3,6,12,24: multiply by 2 each time. The words odd and even refer to the position; the values in the odd-position strand here happen to be even."},
 {h:"3 · Choose the gap’s strand",body:"Position 9 is odd, so under the stated rules continue the odd-position strand: 8+2=10. Position 10 is even, so continue the even-position strand: 24×2=48. Do not apply ×2 to 8 merely because 8 is the immediately preceding term of its own strand."},
 {h:"4 · Missing middle term",body:"In 5,2,8,4,?,8 with odd positions increasing by 3 and even positions doubling, the gap is position 5. The odd strand is 5,8,? so the gap is 11. The even strand 2,4,8 independently verifies its stated rule."},
 {h:"5 · Explain and check",body:"Explain the gap’s position, identify its strand, and show each transition in that strand. Interleaving is one candidate approach, not a guarantee that every apparent alternating sequence has this exact rule or a uniquely forced continuation."}
 ],
 visual:{title:"Unbraid the two strands",head:["Position","1","2","3","4","5","6","7","8"],rows:[["Term","2","3","4","6","6","12","8","24"],["Strand","Odd","Even","Odd","Even","Odd","Even","Odd","Even"]],note:"Odd-position values 2,4,6,8 go up by 2; even-position values 3,6,12,24 double."},
 examples:[{title:"Next odd position",steps:["2,3,4,6,6,12,8,24 has eight terms.","The ninth position uses the odd strand: 2,4,6,8,10."],answer:"10 under the stated +2 odd-strand rule"},{title:"Next even position",steps:["The even-position strand is 3,6,12,24.","At position 10, continue its stated doubling rule."],answer:"48"},{title:"Middle gap",steps:["5,2,8,4,?,8: the gap is at position 5, an odd position.","Odd strand 5,8,? increases by 3."],answer:"11"}],
 checks:[{q:"Which positions form the odd-position strand?",options:["1,3,5,…","2,4,6,…","1,2,3,…","Only positions holding odd values"],answer:0,why:"Positions are numbered 1,2,3,…; odd positions are 1,3,5,… regardless of the values they contain."},{q:"In 2,3,4,6,6,12,8,24, what are the even-position terms?",options:["2,4,6,8","3,6,12,24","2,3,4,6","4,6,8,24"],answer:1,why:"Positions 2,4,6,8 hold 3,6,12,24."},{q:"Odd-position terms rise by 2 and even-position terms double. What is position 9 in 2,3,4,6,6,12,8,24?",options:["9","10","16","48"],answer:1,why:"Position 9 is odd; continue 2,4,6,8 by +2 to 10."},{q:"Under those same rules, what is position 10?",options:["10","12","26","48"],answer:3,why:"Position 10 is even; continue 3,6,12,24 by doubling to 48."},{q:"Odd positions rise by 3 and even positions double. Find the gap in 5,2,8,4,?,8.",options:["6","10","11","16"],answer:2,why:"The gap is position 5. The odd-position strand 5,8,? rises by 3, giving 11."},{q:"What does an even number at position 1 belong to?",options:["Even-position strand","Odd-position strand","Neither strand","Both strands"],answer:1,why:"Position 1 is odd; the value’s parity does not change its position."}],
 misconceptions:["Grouping values by whether the values are odd or even instead of grouping positions.","Starting position numbering at zero without instruction.","Continuing the wrong strand after a gap.","Assuming a proposed interleaving is the only rule that can fit a finite list."],
 memory:"Number positions → split odd/even positions → test each strand → choose the gap’s strand.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II names logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Interleaving is an editorial application, not a separately named syllabus item. Questions are original, not PYQs; current applicability and frequency are unverified.",
 recap:["Position parity and value parity are different.","A missing position takes the rule of its own strand.","Test both strands; a fitting pattern is not necessarily unique without a stated rule."]
},
"reasoning/rx-number-series/prime-fibonacci-special-families-r4": {
 key:"reasoning/rx-number-series/prime-fibonacci-special-families-r4",
 objectives:["Recognise primes using the definition and distinguish 1 and 2.","Continue a stated Fibonacci-type, factorial or triangular-number rule.","Explain and check each term without assuming one pattern is uniquely forced by a short list."],
 whyItMatters:"Some number lists follow definitions rather than a single constant difference. Identifying the definition lets you check a candidate rule instead of guessing.",
 foundation:"Review whole-number multiplication and divisibility. A positive factor divides a number without remainder; 3 and 4 are factors of 12. A sequence is an ordered list.",
 steps:[
 {h:"1 · Prime numbers",body:"A prime is an integer greater than 1 with exactly two positive factors, 1 and itself. 2 is prime (factors 1 and 2); 1 is not prime (only one positive factor). The first primes are 2,3,5,7,11,13,17. A number greater than 1 with more than two positive factors is composite; 9=3×3 is composite."},
 {h:"2 · Test a candidate",body:"Is 15 prime? No: 15=3×5, so it has a factor besides 1 and itself. Is 13 prime? Its possible factor pairs are 1×13; checking possible divisors 2 and 3 shows neither divides it, and a composite 13 would have a factor at most √13. It is prime. In a stated list of consecutive primes, check for missing primes, not just whether each displayed value is prime."},
 {h:"3 · Sum the previous two",body:"The common Fibonacci list starts 1,1,2,3,5,8: each term from the third is the sum of the previous two. Thus the next is 5+8=13. Some conventions start 0,1 instead; use the starting terms supplied. Other sequences also use a previous-two sum but may start differently."},
 {h:"4 · Factorials and triangular numbers",body:"For a positive integer n, n! is 1×2×…×n; 1!=1, 2!=2, 3!=6, 4!=24, 5!=120. Also 0!=1 by definition. Triangular numbers count dots arranged in rows of 1, then 2, then 3, and so on: 1,3,6,10,15. The nth is n(n+1)/2. After 15, add 6 to get 21."},
 {h:"5 · Explain the rule",body:"Explain why 1 is not prime, or why the next Fibonacci term after 5 and 8 is 13. Test every listed term against your candidate. Unless the rule or question supplies sufficient constraints, a finite list can fit multiple rules, so its continuation need not be uniquely forced."}
 ],
 visual:{title:"Four number families",head:["Family","First terms","Rule or definition"],rows:[["Primes","2,3,5,7,11","Integers >1 with exactly two positive factors"],["Fibonacci (one start)","1,1,2,3,5,8","Each term from the third is the previous two added"],["Factorial","1,2,6,24,120","1!,2!,3!,4!,5!"],["Triangular","1,3,6,10,15","Add 2,3,4,5,…"]],note:"Use the stated starting convention and rule; a finite prefix alone may admit different continuations."},
 examples:[{title:"Prime versus composite",steps:["13 has no divisors 2 or 3; its only positive factors are 1 and 13.","15=3×5 has a factor other than 1 and itself."],answer:"13 is prime; 15 is composite"},{title:"Previous two",steps:["The stated rule adds the previous two terms.","In 1,1,2,3,5,8, the last two are 5 and 8."],answer:"13"},{title:"Triangle dots",steps:["The first five triangular numbers are 1,3,6,10,15.","The sixth row adds 6."],answer:"21"}],
 checks:[{q:"Which number is prime?",options:["1","2","9","15"],answer:1,why:"2 has exactly two positive factors, 1 and 2; 1 has only one and 9 and 15 are composite."},{q:"Why is 1 not prime?",options:["It is odd","It has only one positive factor","It is less than 10","It is divisible by 1"],answer:1,why:"A prime has exactly two positive factors and is greater than 1."},{q:"Continue the stated Fibonacci rule: 1,1,2,3,5,8, ?",options:["10","11","13","16"],answer:2,why:"Add the previous two: 5+8=13."},{q:"What is 5! ?",options:["15","25","60","120"],answer:3,why:"5!=1×2×3×4×5=120."},{q:"If triangular numbers add the next positive integer, what follows 1,3,6,10,15?",options:["18","20","21","25"],answer:2,why:"The next addition is 6, giving 15+6=21."},{q:"The terms 2,3,5,7,11 are described as consecutive primes. What follows?",options:["12","13","15","17"],answer:1,why:"12 is composite and 13 is the next prime after 11."}],
 misconceptions:["Calling 1 prime or overlooking 2 as the only even prime.","Adding only one previous term in a Fibonacci-type rule.","Treating n! as n multiplied by a fixed number.","Assuming a finite prefix uniquely proves a proposed family."],
 memory:"Name the definition → check each term → continue the stated rule → explain why.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These series families are editorial applications, not separately enumerated topics; questions are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Prime means greater than 1 with exactly two positive factors.","For a previous-two sum rule, use both preceding terms.","Factorial multiplies the positive integers up to n; triangular numbers add successive integers."]
},
"reasoning/rx-number-series/wrong-term-missing-term-drills-r6": {
 key:"reasoning/rx-number-series/wrong-term-missing-term-drills-r6",
 objectives:["Find a missing term under a stated sequence rule and verify both neighbours.","Identify an incorrect term when a specific rule and a single error are stipulated.","Explain why an unstated rule can make a wrong-term question ambiguous."],
 whyItMatters:"A tempting answer is not enough: the proposed replacement should fit the actual rule and preserve the other terms. Without a stated rule, competing patterns can exist.",
 foundation:"Review differences, multiply-and-adjust rules and indexed sequences. A position counts from 1 here. A missing term is unknown; a wrong term is shown but violates a stipulated rule.",
 steps:[
 {h:"1 · Fill and check both sides",body:"If every step is +4, 6,10,?,18 has missing term 14: 10+4=14 and 14+4=18. Checking both neighbours confirms the stated rule across the gap. A candidate that fits only one side is not enough."},
 {h:"2 · A specified incorrect term",body:"Suppose the rule is aₙ=3n+2 for positions n=1 to 5, and exactly one displayed term is wrong. The correct expected terms are 5,8,11,14,17. In 5,8,12,14,17, position 3 should be 11, so 12 is the wrong term. Unlike a recurrence based on the previous displayed term, the formula specifies each position independently."},
 {h:"3 · A recurrence needs careful reconstruction",body:"Under a₁=2 and aₙ=2aₙ₋₁+1, the expected sequence is 2,5,11,23,47. In the displayed list 2,5,10,23,47, the third term is wrong; reconstruct 11 from 5 and check that 11 leads to 23. Do not automatically blame 23 just because using the erroneous 10 would predict 21."},
 {h:"4 · When a rule is unstated",body:"A finite list can often fit more than one formula. If a question merely says ‘find the wrong term’ without defining what rules are allowed, different proposed rules may identify different terms or even fit all the terms. An examination may intend a simple pattern, but do not present an intended pattern as a mathematical proof of uniqueness."},
 {h:"5 · Explain your choice",body:"State the rule and starting position, calculate the expected value at the suspect position, then verify the remaining values using that same rule. Explain why the replacement works. For a genuine ambiguity, say what additional rule or assumption would make the answer determinate."}
 ],
 visual:{title:"Verify a wrong term by position",head:["Position n","1","2","3","4","5"],rows:[["Expected 3n+2","5","8","11","14","17"],["Displayed","5","8","12","14","17"],["Matches?","Yes","Yes","No","Yes","Yes"]],note:"The stated formula and exactly-one-error condition identify 12; the check is against positions, not a guessed pattern."},
 examples:[{title:"One missing value",steps:["With constant step +4, write 6,10,14,18.","Check both 10+4=14 and 14+4=18."],answer:"14"},{title:"Indexed error",steps:["For aₙ=3n+2, position 3 should be 11.","The displayed term is 12; the others match."],answer:"12 is wrong"},{title:"Recurrence after an error",steps:["Start at 2 and apply ×2+1 to reconstruct 2,5,11,23,47.","Compare each reconstructed term with 2,5,10,23,47."],answer:"10 is wrong; it should be 11"}],
 checks:[{q:"A sequence has constant step +4: 6,10,?,18. What is missing?",options:["12","13","14","15"],answer:2,why:"10+4=14 and 14+4=18."},{q:"Under aₙ=3n+2 for n=1,…,5, which term is wrong in 5,8,12,14,17?",options:["5","8","12","17"],answer:2,why:"The third expected term is 3×3+2=11; the others match."},{q:"Under a₁=2 and each next term =2×previous+1, which term is wrong in 2,5,10,23,47?",options:["2","5","10","23"],answer:2,why:"Reconstruct 2,5,11,23,47; the displayed 10 should be 11."},{q:"Why should you check both sides of a missing middle term?",options:["One side alone may not fit the stated rule across the gap","It changes the rule","It proves all possible rules are unique","Neighbours never matter"],answer:0,why:"A candidate can match one transition and still fail the other."},{q:"A finite list has no stated rule. What can be true?",options:["Exactly one mathematical rule must fit","More than one rule may fit and suggest different answers","Every term is incorrect","The first term must be 1"],answer:1,why:"Different rules can agree on a finite prefix or single-error interpretation; extra conditions may be needed."},{q:"Under aₙ=3n+2, what should replace the displayed 12 at position 3?",options:["9","10","11","13"],answer:2,why:"Set n=3: 3×3+2=11."}],
 misconceptions:["Checking a gap against only one neighbour.","Using a wrong displayed term as the true previous term when reconstructing a recurrence.","Inferring a unique wrong term without a sufficient rule.","Mixing position n with the value of a term."],
 memory:"State rule → reconstruct expected terms → compare → check all neighbours → explain any ambiguity.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Missing/wrong-term exercises are editorial applications, not separately enumerated topics; these questions are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A missing middle value must fit both transitions under the stated rule.","Reconstruct from the specified start and rule before identifying a recurrence error.","Without sufficient constraints, a wrong-term answer may not be unique."]
},
"reasoning/rx-letter-series/alphabet-positions-ejoty-anchors-r1": {
 key:"reasoning/rx-letter-series/alphabet-positions-ejoty-anchors-r1",
 objectives:["Convert letters A to Z into positions 1 to 26.","Apply a stated position shift, with wrapping only when specified.","Explain how to check an alphabet pattern and recognise ambiguous continuations."],
 whyItMatters:"Letter patterns can be analysed as ordered positions. Writing the positions makes shifts visible and reduces counting mistakes.",
 foundation:"Review number sequences and addition. Use the 26 English capital letters in order, A=1 through Z=26. Letter position is an agreed index, not a claim about pronunciation.",
 steps:[
 {h:"1 · Map letters to positions",body:"A=1, B=2, C=3, …, Z=26. The anchors E=5, J=10, O=15, T=20 and Y=25 can help you count in small steps. For example K is one after J, so K=11; X is one before Y, so X=24."},
 {h:"2 · Convert a series",body:"For A,C,E,G, write positions 1,3,5,7. A candidate rule adds 2 to each position. If it continues, the next position is 9, the letter I. Check each transition; other rules can fit a finite prefix, so the unstated continuation is not logically unique."},
 {h:"3 · Reverse or opposite",body:"A decreasing position shift moves backward: H,F,D gives 8,6,4, so continuing −2 gives position 2, B. Opposite positions add to 27: A=1 pairs with Z=26; C=3 pairs with X=24. The opposite position of p is 27−p."},
 {h:"4 · Wrap only when specified",body:"If a rule explicitly makes the alphabet cyclic, the position after Z=26 is A=1. Starting at Y=25 and moving forward 3 gives Z, A, B, so B is the result. Without a wrapping convention, a move beyond Z is not automatically defined by the question."},
 {h:"5 · Explain and verify",body:"Explain A,C,E,G as 1,3,5,7 and point out each +2 jump. Convert back only after checking the complete candidate pattern. Read whether the rule or question specifies cycling and where the starting position is."}
 ],
 visual:{title:"Five alphabet anchors",head:["Letter","E","J","O","T","Y"],rows:[["Position","5","10","15","20","25"],["Next letter","F","K","P","U","Z"]],note:"These anchors help count; positions always use A=1 and Z=26 in this lesson."},
 examples:[{title:"Count from an anchor",steps:["J is position 10.","K follows J by one."],answer:"K=11"},{title:"Even shifts",steps:["A,C,E,G are positions 1,3,5,7.","Continuing +2 gives 9."],answer:"I under the +2 rule"},{title:"Explicit cycling",steps:["Start at Y; with a cyclic alphabet move three steps: Z, A, B."],answer:"B"}],
 checks:[{q:"With A=1, what is J?",options:["9","10","11","12"],answer:1,why:"J is the tenth letter; it is one of the five anchors."},{q:"What is K’s position?",options:["9","10","11","12"],answer:2,why:"K is one after J=10, so K=11."},{q:"Continue the stated +2-position rule: A,C,E,G, ?",options:["H","I","J","K"],answer:1,why:"Positions 1,3,5,7,9 correspond to A,C,E,G,I."},{q:"Continue the stated −2-position rule: H,F,D, ?",options:["A","B","C","E"],answer:1,why:"Positions 8,6,4,2 map back to H,F,D,B."},{q:"In an explicitly cyclic alphabet, move forward 3 from Y. Where do you land?",options:["A","B","C","Z"],answer:1,why:"The steps are Z, A, B; wrapping after Z is specified."},{q:"Which letter is opposite C when paired positions sum to 27?",options:["U","V","W","X"],answer:3,why:"C is 3; 27−3=24, and X is 24."}],
 misconceptions:["Starting A at 0 when the question uses A=1.","Counting the starting letter as the first forward step.","Assuming cyclic wrapping without a stated convention.","Treating a short fitted pattern as the only possible continuation."],
 memory:"Convert → test shifts → check any wrap convention → convert back.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Alphabet-position reasoning is an editorial application, not a separately enumerated item; questions are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A=1 through Z=26; EJOTY anchors are 5,10,15,20,25.","Use a stated cyclic convention before wrapping past Z.","A candidate pattern must be checked and a finite prefix need not uniquely determine a rule."]
},
"reasoning/rx-letter-series/letter-groups-cluster-patterns-r2": {
 key:"reasoning/rx-letter-series/letter-groups-cluster-patterns-r2",
 objectives:["Number the letters in each group and track corresponding positions across groups.","Apply a stated rule separately to each position in a letter pair or group.","Explain and test a proposed group rule while recognising that a short prefix may admit other rules."],
 whyItMatters:"A group such as AZ contains more than one moving part. Tracking each column separately avoids choosing an answer that fits the first letter but not the second.",
 foundation:"First learn A=1 through Z=26 and the alphabet-position lesson. Use positions of letters within each group as well as positions in the alphabet. Do not wrap past Z or A unless cycling is explicitly specified.",
 steps:[
 {h:"1 · Lay groups in columns",body:"For AZ, CX, EV, GT, write the first letters as A,C,E,G and second letters as Z,X,V,T. These are two separate letter streams; do not mix the first letter of one group with the second of another."},
 {h:"2 · Convert and check",body:"First-letter positions 1,3,5,7 increase by 2. Second-letter positions 26,24,22,20 decrease by 2. The candidate pair of rules fits every transition: first letter +2, second letter −2."},
 {h:"3 · Form the next group",body:"If those rules continue, first position 7+2=9 is I; second position 20−2=18 is R. The next group is IR. Verify both letters before selecting the answer; a group beginning I but ending in another letter does not fit these stated shifts."},
 {h:"4 · Three letters and growth",body:"In ABC, DEF, GHI, each column advances by 3: A,D,G; B,E,H; C,F,I. Continuing these stated shifts gives JKL. Another possible kind of group pattern is A, AB, ABC: under a stated ‘append the next alphabet letter’ rule, the next group is ABCD. Do not assume every group pattern is a fixed shift."},
 {h:"5 · Explain and limit",body:"Explain the two transitions in a pair using letter positions and say how you converted back. A finite prefix can fit several rules. A rule seen in all displayed groups is a plausible candidate, not proof that it is the only possible continuation unless the question supplies sufficient constraints."}
 ],
 visual:{title:"Two letter streams in one group",head:["Group","AZ","CX","EV","GT","Next under rule"],rows:[["First letters","A (1)","C (3)","E (5)","G (7)","I (9)"],["Second letters","Z (26)","X (24)","V (22)","T (20)","R (18)"]],note:"The first stream advances by 2; the second goes back by 2. Combine I and R to get IR."},
 examples:[{title:"Two streams",steps:["AZ,CX,EV,GT: first letters advance by 2; second letters go back by 2.","Next first letter is I; next second letter is R."],answer:"IR under the stated rules"},{title:"Three columns",steps:["ABC,DEF,GHI: each column advances 3 alphabet positions.","G,H,I each move forward 3."],answer:"JKL"},{title:"Growing group",steps:["Under the stated rule, append the next letter to A, AB, ABC.","The next letter is D."],answer:"ABCD"}],
 checks:[{q:"In AZ,CX,EV,GT, which are the first letters?",options:["A,C,E,G","Z,X,V,T","A,Z,C,X","A,B,C,D"],answer:0,why:"Take the first position from each group: A,C,E,G."},{q:"What are the second-letter positions in AZ,CX,EV,GT?",options:["1,3,5,7","26,24,22,20","26,25,24,23","2,4,6,8"],answer:1,why:"Z=26, X=24, V=22, T=20."},{q:"If first letters advance by 2 and second letters retreat by 2, what follows AZ,CX,EV,GT?",options:["IQ","IR","IS","JR"],answer:1,why:"G+2=I and T−2=R, giving IR."},{q:"Each letter advances 3 positions in ABC,DEF,GHI. What is next?",options:["HIJ","IJK","JKL","KLM"],answer:2,why:"G,H,I advance to J,K,L respectively."},{q:"Starting A,AB,ABC, append the next alphabet letter each time. What is next?",options:["ABD","ABCD","BCD","ABCDE"],answer:1,why:"Appending D to ABC gives ABCD."},{q:"What is the safest conclusion from a short group sequence without a stated rule?",options:["Only one rule is possible","A fitted rule may be plausible but other rules can fit","Only the first letter matters","Cycling is always mandatory"],answer:1,why:"Several rules may fit the same finite prefix; verify all letters and read the stated convention."}],
 misconceptions:["Tracking only the first letter of each group.","Mixing a letter’s position within a group with its alphabet position.","Assuming every group advances by the same amount in every column.","Treating a short candidate pattern as mathematically unique."],
 memory:"Split columns → convert to positions → test each stream → combine → check the stated rule.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Letter-group patterns are an editorial application, not an enumerated topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Track corresponding letters in separate streams.","Every letter of the proposed next group must fit its stated stream rule.","A finite prefix can admit more than one pattern."]
},
"reasoning/rx-letter-series/reverse-opposite-mirror-letters-r3": {
 key:"reasoning/rx-letter-series/reverse-opposite-mirror-letters-r3",
 objectives:["Find a letter’s alphabetic opposite by the position-sum rule.","Separate two interleaved forward and backward letter streams.","Distinguish reversing alphabet positions from the optical mirror image of a letter."],
 whyItMatters:"‘Opposite’ may mean a position in the reversed alphabet, not a picture seen in a mirror. Defining the operation makes the answer reproducible.",
 foundation:"Review A=1 through Z=26 and odd/even positions in a series. Pair A with Z, B with Y, and so on; these are alphabetic opposites as defined here, not optical reflections.",
 steps:[
 {h:"1 · The opposite-position rule",body:"Using A=1 through Z=26, pair position p with 27−p. Thus A=1 pairs with Z=26, C=3 with X=24, and M=13 with N=14. Each pair sums to 27."},
 {h:"2 · Invert twice",body:"The opposite of D=4 is position 27−4=23, W. The opposite of W=23 is position 4, D. Applying this alphabetic opposite twice returns the starting letter; this is a useful check."},
 {h:"3 · Separate interleaving",body:"For A,Z,B,Y,C,X, number the positions 1 to 6. Odd positions contain A,B,C (forward one); even positions contain Z,Y,X (backward one). If these stated rules continue, position 7 takes the odd stream and is D; position 8 takes the even stream and is W."},
 {h:"4 · Not an optical mirror",body:"The alphabetic opposite A↔Z is a numbering rule. A mirror-image question concerns the reflected shape of a written character and depends on the actual figure and mirror line. Do not claim that the reflected shape of A is Z or solve a picture question with 27−p unless the question explicitly defines that code."},
 {h:"5 · Explain and verify",body:"Explain C↔X by converting C to 3, calculating 27−3=24, and converting 24 to X. For a mixed sequence, identify the rule for every position. A finite list alone can fit other rules, so describe which stated or candidate rule is being continued."}
 ],
 visual:{title:"Alphabetic opposite pairs",head:["Letter","Position p","27−p","Opposite"],rows:[["A","1","26","Z"],["C","3","24","X"],["M","13","14","N"],["W","23","4","D"]],note:"This table reverses alphabet positions. It does not depict optical reflections."},
 examples:[{title:"Find the opposite",steps:["D has position 4.","27−4=23, which is W."],answer:"W"},{title:"Two interleaved streams",steps:["Odd positions of A,Z,B,Y,C,X are A,B,C.","Even positions are Z,Y,X.","Under forward/backward-by-one rules, the next odd term is D."],answer:"D at position 7"},{title:"Double opposite",steps:["C=3 maps to 24=X.","X=24 maps back to 3=C."],answer:"C"}],
 checks:[{q:"If opposite positions sum to 27, what is opposite A?",options:["Y","Z","B","A"],answer:1,why:"A=1 and 27−1=26=Z."},{q:"What is the alphabetic opposite of C?",options:["V","W","X","Y"],answer:2,why:"C=3; 27−3=24=X."},{q:"What is opposite M under this rule?",options:["L","M","N","O"],answer:2,why:"M=13; 27−13=14=N."},{q:"Odd positions advance from A and even positions retreat from Z. What is position 7 in A,Z,B,Y,C,X?",options:["D","W","V","Z"],answer:0,why:"Position 7 is odd; A,B,C continues to D."},{q:"Under the same stated alternating rules, what is position 8?",options:["D","W","X","Y"],answer:1,why:"Position 8 is even; Z,Y,X continues backward to W."},{q:"Does alphabetic opposite A↔Z mean an optical reflection of A must look like Z?",options:["Yes, always","No: opposite positions and reflected shapes are different operations","Yes, for every font","Only when A is written in capitals"],answer:1,why:"Reversing alphabet positions is a code; optical reflection depends on the pictured shape and mirror line."}],
 misconceptions:["Computing 26−p instead of 27−p for A=1 to Z=26.","Confusing the position in the list with the letter’s alphabet position.","Treating alphabetic opposites as physical mirror images.","Assuming a fitted alternating rule is necessarily the only rule."],
 memory:"Alphabetic opposite: 27−position. Alternation: number positions and separate streams. Optical mirror: inspect the actual figure.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Alphabet opposites are an editorial application, not an enumerated official topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Alphabetic opposite positions add to 27.","Separate odd and even positions before continuing an alternating rule.","An alphabetic reversal is not an optical mirror image."]
},
"reasoning/rx-coding/letter-shift-codes-caesar-family-r1": {
 key:"reasoning/rx-coding/letter-shift-codes-caesar-family-r1",
 objectives:["Encode and decode letters under an explicitly stated fixed shift.","Check a proposed code against every letter in a worked example.","Apply a position-dependent shift and explain the specified wrapping convention."],
 whyItMatters:"A code applies a transformation to information. Writing each input, shift and output separately helps you test whether the transformation actually fits.",
 foundation:"Review alphabet positions A=1 to Z=26. Encoding applies a rule to the original letters; decoding reverses the rule. Wrap from Z to A only if the code is explicitly cyclic.",
 steps:[
 {h:"1 · Encode a fixed shift",body:"If every letter moves forward 2 without wrapping, CAT becomes ECV: C→E, A→C, T→V. Check all three mappings; one matching letter alone does not prove the rule."},
 {h:"2 · Decode by undoing",body:"Under the same +2 rule, decode ECV by moving each letter back 2: E→C, C→A, V→T. The original is CAT. Encoding and decoding use opposite directions, not the same direction twice."},
 {h:"3 · Cyclic wrapping only when specified",body:"If the alphabet is explicitly cyclic, a +2 shift maps Y→A and Z→B: from Y take steps Z,A; from Z take A,B. Without a wrap instruction, do not silently impose cycling on a shift that goes outside A–Z."},
 {h:"4 · Vary shifts by position",body:"Suppose a rule says add 1 to the first letter, 2 to the second, and 3 to the third. ABC becomes BDF: A+1=B, B+2=D, C+3=F. The position-dependent rule is not a single constant shift. State the shifts in their original left-to-right order."},
 {h:"5 · Test, explain and limit",body:"Explain why CAT→ECV under +2 by checking C, A and T separately. If a question provides only one encoded example and no rule, several transformations may fit; another output is not mathematically forced merely because one simple rule fits. Follow any explicitly specified rule and check all given examples."}
 ],
 visual:{title:"Encoding CAT with a +2 shift",head:["Original","Alphabet position","Add 2","Encoded"],rows:[["C","3","5","E"],["A","1","3","C"],["T","20","22","V"]],note:"For decoding, reverse the +2 move. No wrap is needed in this particular example."},
 examples:[{title:"Encode",steps:["C→E, A→C, T→V under +2.","Combine letters in the original order."],answer:"CAT→ECV"},{title:"Decode",steps:["Under the +2 encoding rule, move each code letter back 2.","E→C, C→A, V→T."],answer:"ECV→CAT"},{title:"Position-dependent",steps:["Use +1,+2,+3 for the first, second and third letters of ABC.","A→B, B→D, C→F."],answer:"BDF"}],
 checks:[{q:"Under the stated +2 shift without wrapping, what is C encoded as?",options:["D","E","F","G"],answer:1,why:"C=3; 3+2=5=E."},{q:"Under the stated +2 shift, CAT encodes to:",options:["DBU","ECV","ECU","FDU"],answer:1,why:"C→E, A→C and T→V."},{q:"If encoding shifts every letter forward 2, how do you decode?",options:["Forward 2","Backward 2","Reverse letter order","Replace every letter by Z"],answer:1,why:"The inverse of +2 is −2 for each letter, using the same wrap convention."},{q:"In an explicitly cyclic alphabet, what does Y become under +2?",options:["Z","A","B","C"],answer:1,why:"Two steps from Y are Z then A; cycling was explicitly stated."},{q:"Use +1,+2,+3 for the first, second, third letters of ABC. What is the code?",options:["BCD","BDF","CEG","DEF"],answer:1,why:"A+1=B, B+2=D and C+3=F."},{q:"One example fits a simple code but the rule is not stated. What is justified?",options:["That rule is necessarily unique","Other transformations may also fit","Every code uses +2","Decoding is impossible under all stated rules"],answer:1,why:"Several transformations can fit a finite example; more information may be needed to determine a unique rule."}],
 misconceptions:["Using the encoding direction to decode instead of the inverse.","Guessing from one letter without checking the rest.","Applying a constant shift to a position-dependent rule.","Assuming wraparound or a unique rule when neither is stated."],
 memory:"Write original → apply stated shift → check all letters → reverse to decode; wrap only if specified.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Letter-shift coding is an editorial application, not a separately enumerated official topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A fixed shift applies to every letter; a position-dependent rule may differ.","Decode using the inverse shift and the stated wrapping convention.","Check every letter and do not assume a unique rule from a short example."]
},
"reasoning/rx-coding/word-number-sentence-codes-r2": {
 key:"reasoning/rx-coding/word-number-sentence-codes-r2",
 objectives:["Find a word-to-code mapping from overlapping examples when the mapping assumptions are stated.","Use elimination and explain when two codes remain ambiguous.","Check every sentence rather than assuming that code order is word order."],
 whyItMatters:"Sentence codes are small matching puzzles. The goal is to identify what the clues actually determine and avoid making up an order that has not been given.",
 foundation:"A set is a collection in which order does not matter. In this lesson, each different word has one distinct code and each code represents one word consistently across examples; each word appears once per sentence and each code once per code set. Follow different assumptions if the question states them.",
 steps:[
 {h:"1 · Compare two sets",body:"Suppose ‘hot summer day’ is encoded as {ka,lo,mi}, and ‘summer rain’ as {lo,ja}. Under the stated one-to-one mapping, summer is the only common word and lo the only common code, so summer=lo. The code sets are unordered: we cannot read their positions as word order."},
 {h:"2 · Eliminate known codes",body:"From summer rain={lo,ja}, once summer=lo, rain=ja. In the first sentence the remaining words are hot and day, and the remaining codes are ka and mi. With only these clues, hot may be ka or mi; day takes the other. Do not choose between them without another clue."},
 {h:"3 · Add a discriminating clue",body:"Suppose ‘hot rain’ is {ka,ja}. Since rain=ja, hot=ka. Then day=mi. Check every sentence again: hot summer day={ka,lo,mi}, summer rain={lo,ja}, and hot rain={ka,ja}."},
 {h:"4 · More than one common item",body:"If two sentences share both red and warm, and their code sets share ka and lo, intersection alone tells us that {red,warm} maps to {ka,lo}, not which word gets which code. Another distinguishing clue is needed. The one-to-one and consistency assumptions are essential to this reasoning."},
 {h:"5 · Explain your answer",body:"Explain summer=lo by naming both the unique common word and unique common code, then state the mapping assumptions. If a question does not establish consistent distinct codes, unordered sets or the necessary clues, do not claim the mapping is uniquely determined."}
 ],
 visual:{title:"Sentence-code intersection and elimination",head:["Words","Code set","What follows"],rows:[["hot summer day","{ka,lo,mi}","summer=lo; hot/day remain ka/mi"],["summer rain","{lo,ja}","summer=lo, rain=ja"],["hot rain","{ka,ja}","hot=ka, so day=mi"]],note:"These deductions use a consistent one-to-one mapping and unordered sets; the third clue resolves the first clue’s remaining ambiguity."},
 examples:[{title:"Unique intersection",steps:["Only summer is common to the first two word sets.","Only lo is common to their code sets."],answer:"summer=lo"},{title:"Unresolved pair",steps:["After identifying summer=lo, hot and day remain with ka and mi.","Either allocation fits the first two examples."],answer:"hot can be ka or mi"},{title:"A third clue",steps:["rain=ja; hot rain has codes ka and ja.","Therefore hot=ka and day=mi."],answer:"hot=ka; day=mi"}],
 checks:[{q:"With a consistent one-to-one code, hot summer day={ka,lo,mi} and summer rain={lo,ja}. What is summer?",options:["ka","lo","mi","ja"],answer:1,why:"Summer is the only common word and lo the only common code."},{q:"Under those same two clues, what is rain?",options:["ka","lo","mi","ja"],answer:3,why:"After summer=lo, rain takes the other code in {lo,ja}, namely ja."},{q:"Under only those two clues, what can hot be?",options:["Only ka","Only mi","Either ka or mi","Only lo"],answer:2,why:"Hot and day share the two remaining codes, but the clues do not assign them individually."},{q:"Add hot rain={ka,ja}. What is hot?",options:["ka","lo","mi","ja"],answer:0,why:"Rain=ja, leaving ka for hot."},{q:"After the third clue, what is day?",options:["ka","lo","mi","ja"],answer:2,why:"Summer=lo and hot=ka, so day=mi."},{q:"Two shared words correspond to two shared codes. What can the intersection alone show?",options:["Which code belongs to each word","The shared words correspond to the shared code pair, not their individual assignment","The original order of codes","That the puzzle is inconsistent"],answer:1,why:"Both pairwise assignments can fit; a distinguishing clue is needed."}],
 misconceptions:["Assuming an unordered code list has the same order as the words.","Ignoring whether the word-code mapping is consistent and one-to-one.","Assigning a remaining pair without a distinguishing clue.","Using a common code as proof of a unique word when multiple words are shared."],
 memory:"State assumptions → compare common words/codes → eliminate → check all examples → report ambiguity honestly.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Sentence coding is an editorial application, not a separately enumerated item; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Unique intersection works under explicit consistent one-to-one assumptions.","Elimination can leave unresolved pairs.","Check all clues and do not infer code order unless stated."]
},
"reasoning/rx-coding/symbol-substitution-matrix-codes-r3": {
 key:"reasoning/rx-coding/symbol-substitution-matrix-codes-r3",
 objectives:["Apply a stated symbol substitution consistently.","Read a letter from a row-and-column table under a specified coordinate order.","Decode a code by reversing the mapping without assuming unstated conventions."],
 whyItMatters:"A table can act like an address book: the same two coordinates identify different letters if you swap their order. Explicit conventions make the code testable.",
 foundation:"A row runs across a table; a column runs down it. In this lesson row is written first, column second, and labels are single digits. A different question may specify another order or separators.",
 steps:[
 {h:"1 · A substitution key",body:"Suppose A→★, B→◆, C→●, with a distinct symbol for each letter. The word CAB encodes as ●★◆: C→●, A→★, B→◆. Keep the letter order; the symbols replace letters, they do not reorder them."},
 {h:"2 · Read a coordinate",body:"Use this table: row 1 has A,B,C in columns 1,2,3; row 2 has D,E,F in columns 1,2,3. The code 23 means row 2, column 3, which contains F. The code 32 cannot be used here because row 3 does not exist; do not swap digits to make it fit."},
 {h:"3 · Encode and decode",body:"In the table, B is row 1 column 2, so B→12; D is row 2 column 1, so D→21. BAD becomes 12 11 21. Decode 23 11 by looking up row 2 column 3 and row 1 column 1: FA. Spaces separate the two-digit coordinates here."},
 {h:"4 · Read the convention",body:"A different question may write column first, use two-digit row labels, or repeat a letter at different cells. Check the actual table and example before applying an order. If repeated letters have several positions, more than one encoding can be possible unless the question restricts the choice."},
 {h:"5 · Explain the mapping",body:"Explain why 23 means F by naming the row and column, then showing their intersection. For a substitution code, check whether each letter and symbol has an unambiguous mapping before reversing it."}
 ],
 visual:{title:"A row-first coding table",head:["Row / column","1","2","3"],rows:[["1","A","B","C"],["2","D","E","F"]],note:"Use row then column: 12=B and 21=D. The order is a stated convention, not universal."},
 examples:[{title:"Encode a word",steps:["A→★, B→◆, C→●.","Replace C, A and B in their original order."],answer:"CAB→●★◆"},{title:"Read an address",steps:["23 means row 2, column 3.","Their intersection is F."],answer:"F"},{title:"Encode BAD",steps:["B=12, A=11, D=21 under row-first reading."],answer:"12 11 21"}],
 checks:[{q:"With A→★, B→◆, C→●, how is CAB encoded?",options:["★◆●","●★◆","◆★●","●◆★"],answer:1,why:"C→●, A→★, B→◆, preserving order."},{q:"Using the displayed table and row-first coordinates, 23 is:",options:["C","D","E","F"],answer:3,why:"Row 2, column 3 contains F."},{q:"Using the same table, which coordinate is B?",options:["11","12","21","22"],answer:1,why:"B lies in row 1, column 2."},{q:"Under row-first reading, encode BAD.",options:["12 11 21","21 11 12","12 21 11","11 12 21"],answer:0,why:"B=12, A=11, D=21."},{q:"Decode 23 11 under the displayed table and row-first rule.",options:["AF","FA","DA","EA"],answer:1,why:"23=F and 11=A, so the result is FA."},{q:"If a different question uses column-first coordinates, what should you do?",options:["Ignore it and always use row first","Follow its stated convention consistently","Swap only for vowels","Assume both orders must match"],answer:1,why:"Coordinate order is part of the question’s rule; follow the stated convention throughout."}],
 misconceptions:["Swapping row and column when the rule specifies one order.","Reordering letters during substitution.","Using a coordinate outside the table.","Assuming a repeated letter in a table must have one unique coordinate."],
 memory:"Identify the key → check coordinate order → replace each item → keep order → verify.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Matrix and substitution coding are editorial applications, not separately enumerated items; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Substitution replaces letters without necessarily rearranging them.","Read the specified coordinate order against the actual table.","Repeated entries or unstated conventions can prevent a unique encoding."]
},
"reasoning/rx-coding/condition-based-file-order-codes-r4": {
 key:"reasoning/rx-coding/condition-based-file-order-codes-r4",
 objectives:["Evaluate stated conditions against the correct input.","Apply triggered transformations in the given order.","Explain why condition timing and operation order can change the output."],
 whyItMatters:"In rule-based coding, what is tested and when the change happens are part of the question. A small trace makes multi-step transformations easier to check.",
 foundation:"Review the letter-substitution lesson. A condition is a true-or-false test; a transformation changes a value. Read whether each condition refers to the original word or the evolving code, and whether the operations are ordered.",
 steps:[
 {h:"1 · Test the stated input",body:"Use this rule: examine the original word. If its first letter is a vowel, replace the first letter in the code with X. For APPLE the condition is true, so after the first operation the code is XPPLE. For BELL it is false, so this operation changes nothing."},
 {h:"2 · Apply the next condition",body:"Add a second rule: if the original word has a pair of consecutive identical letters, replace the second letter of that pair with *. Apply it after the first operation; for this example there is only one such pair. In APPLE, PP occupy positions 2 and 3. Replace position 3 in XPPLE, giving XP*LE."},
 {h:"3 · Trace the entire result",body:"For BELL, the first rule does not trigger. The original contains LL at positions 3 and 4, so replace position 4 with *: BEL*. A trace should list both test results and each resulting code, including rules that do nothing."},
 {h:"4 · Original versus current code",body:"If conditions are tested on the original word, the tests remain based on that word even after changes. If a question says to test the current code after each operation, use the changed code instead. These conventions can lead to different results; do not substitute one for the other."},
 {h:"5 · Explain the order",body:"Explain APPLE→XPPLE→XP*LE by naming each triggered condition and the exact position changed. When two operations affect the same position, the stated order can matter. If timing, target or order is not specified and alternatives give different results, disclose the ambiguity instead of inventing a rule."}
 ],
 visual:{title:"Trace the APPLE rules",head:["Stage","Condition tested on original","Action","Code"],rows:[["Start","—","Copy original","APPLE"],["Rule 1","Starts with vowel: yes","Position 1 becomes X","XPPLE"],["Rule 2","PP at positions 2 and 3: yes","Position 3 becomes *","XP*LE"]],note:"These examples use the original word for both tests and apply actions in the stated order."},
 examples:[{title:"Two rules trigger",steps:["APPLE starts with A: first position becomes X, giving XPPLE.","Original PP is at positions 2–3; position 3 becomes *."],answer:"XP*LE"},{title:"Only the second triggers",steps:["BELL does not start with a vowel.","Original LL is at positions 3–4; position 4 becomes *."],answer:"BEL*"},{title:"No rule triggers",steps:["CAT starts with C, not a vowel.","CAT has no consecutive identical letters."],answer:"CAT"}],
 checks:[{q:"Under rule 1, a vowel-starting original has its first code letter replaced by X. What is APPLE after rule 1?",options:["APPLE","XPPLE","XP*LE","PPLEx"],answer:1,why:"The original starts with A, so its first code position changes to X."},{q:"Under both displayed rules, what is the final code for APPLE?",options:["XPPLE","X*PLE","XP*LE","XPPL*"],answer:2,why:"Rule 1 gives XPPLE; original PP is at 2–3, so replace position 3 with *."},{q:"Under both rules, what is the final code for BELL?",options:["XELL","BEL*","BE*L","BELL"],answer:1,why:"The first rule does not trigger; original LL is at positions 3–4, so position 4 becomes *."},{q:"Under both rules, what is the final code for CAT?",options:["XAT","CA*","CAT","X*AT"],answer:2,why:"CAT starts with a consonant and has no consecutive identical letters; neither rule triggers."},{q:"The question says both conditions are tested on the original word. What should the second test use?",options:["The original word","The changed code only","The answer choices","A new invented word"],answer:0,why:"The stated convention explicitly uses the original word for both tests."},{q:"If two operations change the same position and their order is unstated, what is possible?",options:["Order can never matter","Different orders may give different outputs","The first operation must always win","All outputs are identical"],answer:1,why:"Replacing the same position in different orders can leave different final symbols; the order must be specified or ambiguity reported."}],
 misconceptions:["Testing a rule on the changed code when it specifies the original.","Changing the first rather than the second member of an identical pair.","Skipping rules that do not trigger without recording the unchanged state.","Assuming order cannot matter when actions affect the same position."],
 memory:"Label original/current → test each condition → apply actions in order → trace every position.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Condition-based coding is an editorial application, not a separately enumerated item; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Read which version of the word each condition tests.","Apply triggered actions in the stipulated order.","Show the intermediate code and disclose missing conventions when they matter."]
},
"reasoning/rx-blood-direction/family-tree-method-symbols-generations-r1": {
 key:"reasoning/rx-blood-direction/family-tree-method-symbols-generations-r1",
 objectives:["Translate stated family relations into labelled links and generations.","Use the gender and parent-child facts actually supplied, without inferring them from names.","Identify an answer as undetermined when multiple family trees fit the clues."],
 whyItMatters:"A family tree turns a long sentence into small links. It also shows when a relationship has not been established rather than encouraging a guess.",
 foundation:"A parent is one generation above a child. A sibling shares a parent; ‘brother’ specifies a male sibling and ‘sister’ a female sibling, while ‘sibling’ alone does not specify gender. Use the exact relationships and family assumptions stated in the question; names alone do not establish gender.",
 steps:[
 {h:"1 · Label people and links",body:"Write each person as a labelled node. Draw a downward arrow from a parent to their child; connect explicitly stated siblings with a labelled sibling link. You may use your own symbols, but include a key and mark unknown gender with a question mark rather than guessing."},
 {h:"2 · Read each statement literally",body:"‘A is the brother of B’ tells us A is male and A and B are siblings. It does not tell us B’s gender. ‘B is the mother of C’ tells us B is female and is C’s parent. Put the two links together; do not assign C’s gender."},
 {h:"3 · Walk between people",body:"A is B’s brother and B is C’s mother. Walk from C to mother B, then to B’s brother A. A is C’s maternal uncle. The conclusion depends on both stated links; the route through C’s mother makes it maternal."},
 {h:"4 · Only and ambiguity",body:"A grandfather G has one son S and one daughter D. A woman W could be S’s daughter, making S her father; or D’s daughter, making S her maternal uncle. Both fit ‘S is G’s only son’. An only-son clue does not by itself say through which child W descends."},
 {h:"5 · Explain and test alternatives",body:"Explain a result by naming each link in the direction you walked. If a needed gender, parent or branch is missing, sketch two consistent cases with different outcomes. Answer ‘not determined’ rather than using a name or an option as a new fact."}
 ],
 visual:{title:"Trace a relationship through labelled links",head:["Clue","What is fixed","What is not fixed"],rows:[["A is brother of B","A male; A and B siblings","B’s gender from this clue alone"],["B is mother of C","B female; B parent of C","C’s gender"],["Both clues together","A is C’s maternal uncle","C’s gender"]],note:"Follow C → mother B → brother A. Only the facts in the clues and their consequences are used."},
 examples:[{title:"A maternal uncle",steps:["A is B’s brother and B is C’s mother.","C’s mother’s brother is A."],answer:"A is C’s maternal uncle"},{title:"Unknown gender",steps:["A is the sibling of B.","No gender is given for A."],answer:"Whether A is a brother or sister is not determined"},{title:"Only-son ambiguity",steps:["G has exactly one son S and a daughter D.","W can descend through S or through D."],answer:"S may be W’s father or maternal uncle"}],
 checks:[{q:"A is B’s brother. What is necessarily known?",options:["A is male and is B’s sibling","B is female","B is male","A is B’s parent"],answer:0,why:"Brother specifies A is a male sibling; it does not specify B’s gender."},{q:"A is B’s brother and B is C’s mother. How is A related to C?",options:["Maternal uncle","Paternal uncle","Father","Brother"],answer:0,why:"A is the brother of C’s mother B."},{q:"A is B’s sibling; A’s gender is not specified. Which conclusion follows?",options:["A is B’s brother","A is B’s sister","A is B’s sibling","A is B’s mother"],answer:2,why:"Sibling is given; brother and sister require gender information not supplied."},{q:"G has only one son S and one daughter D. W may be a child of S or D. How is S related to W?",options:["Certainly father","Certainly maternal uncle","Father or maternal uncle, depending on W’s parent","Certainly grandfather"],answer:2,why:"If W is S’s child he is her father; if W is D’s child he is her maternal uncle."},{q:"B is C’s mother. Which fact is guaranteed?",options:["C is female","C is male","B is a parent of C","C is B’s brother"],answer:2,why:"Mother is a parent relationship; C’s gender is not specified."},{q:"Two different family trees satisfy all clues but give different answers. What is justified?",options:["Pick the first tree","The relationship is not uniquely determined","Assume gender from the name","Ignore one clue"],answer:1,why:"A conclusion is forced only if all consistent trees give that conclusion."}],
 misconceptions:["Inferring a person’s gender from their name.","Assigning gender to both people from ‘A is B’s brother’.","Reading ‘only son’ as a uniquely specified parent without a connecting clue.","Treating a possible diagram as the only possible diagram."],
 memory:"Label → translate each link → mark unknowns → trace → test another consistent tree.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Family relations are an editorial application, not a separately enumerated topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A relation can specify one person’s gender without specifying the other’s.","Trace from the person in the question through each stated link.","If different consistent trees give different answers, the answer is not determined."]
},
"reasoning/rx-blood-direction/pointing-photo-relationship-chains-r2": {
 key:"reasoning/rx-blood-direction/pointing-photo-relationship-chains-r2",
 objectives:["Start from the speaker and translate a nested relation one link at a time.","Determine a relationship only when the required links and gender are established.","Explain why a pointing or only-child statement may allow multiple answers."],
 whyItMatters:"Words such as ‘my mother’s brother’s daughter’ pack several links into one phrase. Unfolding the chain shows exactly what is known and what is missing.",
 foundation:"First study the family-tree lesson. For the examples here, parent-child and sibling terms have their usual literal meanings; no unstated family members or genders should be invented. Possessive chains are read outward from the person after ‘my’.",
 steps:[
 {h:"1 · Anchor and unfold",body:"A speaker says ‘my mother’s brother’s daughter’. Start at the speaker, go to mother, then that mother’s brother, then his daughter. The described person is the speaker’s maternal uncle’s daughter: a cousin. The statement does not identify the speaker’s gender."},
 {h:"2 · Track whose relation is asked",body:"If A says ‘B is my mother’s brother’, B is A’s maternal uncle. If instead asked how A is related to B, the answer is niece or nephew only when A’s gender is known; otherwise ‘uncle’s sibling’s child’ or ‘niece or nephew’ is the safe description."},
 {h:"3 · The only-son trap",body:"G has exactly one son S and a daughter D. If W is S’s daughter, S is W’s father. If W is D’s daughter, S is W’s maternal uncle. Both are compatible with ‘S is my grandfather’s only son’. The clue does not say whether the speaker descends through S or D."},
 {h:"4 · Pointing to a photograph",body:"Suppose Lina points to a photograph and says ‘This person is my father’s mother.’ Following Lina→father→his mother identifies Lina’s paternal grandmother. We know the pictured person’s gender because ‘mother’ supplies it; do not infer facts beyond those links."},
 {h:"5 · Explain or say undetermined",body:"Explain the path in order, label the speaker and pictured person separately, and check whether the question asks A-to-B or B-to-A. If two consistent paths give different relations, show the alternatives rather than guessing from a name or answer option."}
 ],
 visual:{title:"Unfold one relation at a time",head:["From speaker","Next link","Next link","Conclusion"],rows:[["Speaker","mother","mother’s brother","maternal uncle"],["Speaker","father","father’s mother","paternal grandmother"],["Speaker","mother","mother’s brother’s daughter","cousin"]],note:"The table shows stated paths, not the gender of the speaker. Reverse the direction carefully when the question asks the reverse relationship."},
 examples:[{title:"Photo",steps:["Lina points to her father’s mother.","The father’s mother is on the paternal side."],answer:"Lina’s paternal grandmother"},{title:"Cousin path",steps:["Walk mother → her brother → his daughter.","An uncle’s daughter is a cousin."],answer:"Maternal uncle’s daughter, a cousin"},{title:"Two possible trees",steps:["S is G’s only son; G also has daughter D.","W can be S’s child or D’s child."],answer:"S may be W’s father or maternal uncle"}],
 checks:[{q:"A says B is my mother’s brother. B is A’s:",options:["Paternal uncle","Maternal uncle","Father","Brother"],answer:1,why:"B is the brother of A’s mother, so B is A’s maternal uncle."},{q:"A points to her father’s mother. The pictured person is A’s:",options:["Maternal grandmother","Paternal grandmother","Mother","Sister"],answer:1,why:"A’s father’s mother is her paternal grandmother."},{q:"A describes ‘my mother’s brother’s daughter’. The described person is A’s:",options:["Cousin","Mother","Sister necessarily","Grandmother"],answer:0,why:"The mother’s brother is a maternal uncle; his daughter is A’s cousin."},{q:"B is A’s maternal uncle, but A’s gender is not stated. How can A be described relative to B?",options:["Certainly niece","Certainly nephew","Niece or nephew; the gender-specific term is not determined","Certainly sister"],answer:2,why:"The relationship identifies A as the uncle’s sibling’s child, but the gender-specific term is not fixed."},{q:"G has one son S and daughter D. W is a child of S or D. S is G’s only son. What can S be to W?",options:["Only father","Only maternal uncle","Father or maternal uncle","Only brother"],answer:2,why:"S is father if W is S’s child, and maternal uncle if W is D’s child."},{q:"Why can the reverse relationship require extra information?",options:["Reversing always gives the same word","The reverse term may depend on the other person’s gender","Family links cannot be reversed","Names prove every gender"],answer:1,why:"For example uncle may reverse to niece or nephew depending on the other person’s gender."}],
 misconceptions:["Skipping a link or starting the chain at the wrong person.","Swapping the asked direction of relationship.","Treating the grandfather’s only son as automatically the speaker’s father.","Guessing a gender-specific reverse term without evidence."],
 memory:"Speaker → each possessive link → asked direction → required gender/branch → test alternatives.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Relationship chains are an editorial application, not a separately enumerated topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Unfold a chain from the stated anchor one relationship at a time.","The reverse relation may require additional gender information.","An only-son clue does not itself identify the speaker’s parent branch."]
},
"reasoning/rx-order-seating/linear-seating-left-right-discipline-r2": {
 key:"reasoning/rx-order-seating/linear-seating-left-right-discipline-r2",
 objectives:["Translate left and right into slot movement using the referenced person’s facing.","Use end and gap clues to place people in a row.","Check all clues and recognise when more than one arrangement remains possible."],
 whyItMatters:"A seating puzzle combines position and viewpoint. A simple numbered row lets you test each clue and avoid swapping a person’s left with the viewer’s left.",
 foundation:"Draw a horizontal row with position 1 on the left of the page and larger numbers to the right; north is toward the top of the page. People occupy one distinct slot each. Left and right are relative to the person named in the clue; use any different convention given by a question.",
 steps:[
 {h:"1 · Fix the viewpoint",body:"A north-facing person’s right points toward increasing page positions, and their left toward decreasing positions. A south-facing person’s right points toward decreasing positions, and their left toward increasing positions. If people face different directions, use the facing of the person relative to whom the clue is stated."},
 {h:"2 · Turn clues into slots",body:"‘B is second to the right of A’ means move two slots to A’s right; exactly one slot lies between A and B. If A faces north and sits at 2, B is at 4. If A faces south and sits at 4, B is at 2. ‘Immediate right’ means one slot, not two."},
 {h:"3 · Use an end clue",body:"Five people face north. A is at an end; B is second to A’s right. If A is at position 5, moving two slots right leaves the row. Therefore A is at position 1 and B at 3. The remaining three people can still occupy the other seats in several orders unless further clues settle them."},
 {h:"4 · Test every clue",body:"Draw five boxes. Put A at 1 and B at 3. If C must sit immediately left of B, C is at 2. If D and E have no further clues, they occupy 4 and 5 in either order. A partial deduction is valid even when a complete arrangement is not unique."},
 {h:"5 · Explain and branch",body:"Explain why A cannot sit at the right end and show each offset from the referenced person. When both possibilities fit all clues, keep both. Check distinct people occupy distinct slots and do not turn a possible arrangement into a forced one."}
 ],
 visual:{title:"Five north-facing seats",head:["Page slot","1","2","3","4","5"],rows:[["A at end; B second right","A","—","B","—","—"],["Add C immediately left of B","A","C","B","D or E","E or D"]],note:"Right of A is toward increasing slots because A faces north; D and E remain interchangeable without another clue."},
 examples:[{title:"North-facing offset",steps:["A faces north at position 2.","Two places to A’s right gives position 4."],answer:"B is at 4"},{title:"South-facing offset",steps:["A faces south at position 4.","A’s right moves left on the page: 4→3→2."],answer:"B is at 2"},{title:"End clue",steps:["Five face north; A is at an end and B is second to A’s right.","Position 5 would put B outside the row."],answer:"A at 1, B at 3"}],
 checks:[{q:"In a page-numbered row, A faces north at 2. B is second to A’s right. B is at:",options:["1","3","4","5"],answer:2,why:"A’s right is increasing page positions; 2+2=4."},{q:"A faces south at 4. B is second to A’s right. B is at:",options:["1","2","5","6"],answer:1,why:"A’s right is toward decreasing page positions; 4−2=2."},{q:"How many slots lie between A and someone second to A’s right?",options:["0","1","2","3"],answer:1,why:"The positions differ by 2, so exactly one slot lies between them."},{q:"Five people face north. A is at an end and B is second to A’s right. Where are A and B?",options:["A=1, B=3","A=5, B=3","A=1, B=2","A=5, B=4"],answer:0,why:"A at 5 would place B beyond the row; A=1 implies B=3."},{q:"With A=1 and B=3, C sits immediately left of B. What is C’s position?",options:["1","2","4","5"],answer:1,why:"For north-facing B, immediately left of B at 3 is position 2."},{q:"A,C,B occupy slots 1,2,3. D and E occupy 4 and 5 with no other clues. Which conclusion follows?",options:["D must be at 4","E must be at 4","Either D or E may be at 4","D and E cannot be seated"],answer:2,why:"D,E can occupy 4,5 in either order; no clue distinguishes them."}],
 misconceptions:["Using the page viewer’s right instead of the referenced person’s right.","Treating second right as one adjacent slot.","Placing two distinct people in one slot.","Claiming a full arrangement is unique when unconstrained seats can be swapped."],
 memory:"Draw slots → mark each facing → translate offsets → test every clue → retain valid branches.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Seating puzzles are an editorial application, not a separately enumerated topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Left and right depend on the referenced person’s facing.","Second right is two positions away, with one person-sized slot between.","A correct partial placement need not determine the full row."]
},
"reasoning/rx-order-seating/circular-seating-facing-centre-vs-outside-r3": {
 key:"reasoning/rx-order-seating/circular-seating-facing-centre-vs-outside-r3",
 objectives:["Translate left and right around a circle according to the referenced person’s facing.","Use opposite-seat and neighbour clues with a clearly numbered diagram.","Recognise rotationally equivalent arrangements and retain genuinely different solutions."],
 whyItMatters:"In a circle, left and right belong to the person being referenced, not the viewer. A labelled circle and facing arrows make the reasoning checkable.",
 foundation:"Review the linear seating lesson and clockwise versus anticlockwise motion. For this lesson draw six equally spaced seats numbered 1 to 6 clockwise, with seat 1 at the top. Each person occupies one distinct seat; facing directions are supplied by the question.",
 steps:[
 {h:"1 · Face the centre",body:"At the top seat, a centre-facing person looks down toward the centre. Their right is toward the left of the page, which goes anticlockwise around the circle. The same relation holds at every seat: facing centre, right is anticlockwise and left is clockwise."},
 {h:"2 · Face outward",body:"Turning around reverses left and right relative to the circle. Facing outward, right is clockwise and left is anticlockwise. In a mixed-facing puzzle, use the facing of the person named after ‘right of’ or ‘left of’, not necessarily the facing of the person being placed."},
 {h:"3 · Numbered example",body:"Number seats 1,2,3,4,5,6 clockwise. Seat 1 has clockwise neighbour 2 and anticlockwise neighbour 6. If A at 1 faces the centre, B immediately to A’s right is at 6. If A instead faces outward, B immediately to A’s right is at 2."},
 {h:"4 · Opposite and rotation",body:"For six equally spaced seats, the seat opposite 1 is 4: three positions away. Without a fixed north/top seat, rotating every person and facing arrow together does not change relative positions; anchor one person to draw the circle. Reflections are not automatically equivalent when left/right clues matter."},
 {h:"5 · Explain and check",body:"Explain A’s facing, the direction of A’s right, and the seat reached. Check every clue after placing people. A single anchored drawing is not proof of uniqueness if another non-rotational arrangement also satisfies the clues."}
 ],
 visual:{title:"Six seats numbered clockwise",head:["Reference at seat 1","Clockwise neighbour","Anticlockwise neighbour","Opposite seat"],rows:[["A faces centre","2 = left","6 = right","4"],["A faces outward","2 = right","6 = left","4"]],note:"The labelled seats are equally spaced; first determine A’s facing before applying a direction relative to A."},
 examples:[{title:"Centre-facing right",steps:["A is at seat 1 facing centre.","A’s right is anticlockwise; the adjacent anticlockwise seat is 6."],answer:"6"},{title:"Outward-facing right",steps:["A is at seat 1 facing outward.","A’s right is clockwise; the adjacent clockwise seat is 2."],answer:"2"},{title:"Opposite",steps:["In six equally spaced seats, move halfway around: three seats.","1→2→3→4."],answer:"Seat 4"}],
 checks:[{q:"In the stated six-seat diagram, A at seat 1 faces the centre. Who sits immediately right of A must be at:",options:["2","3","4","6"],answer:3,why:"Centre-facing right is anticlockwise, from 1 to 6."},{q:"A at seat 1 faces outward. Immediate right of A is seat:",options:["2","4","5","6"],answer:0,why:"Outward-facing right is clockwise, from 1 to 2."},{q:"For six equally spaced seats, which seat is opposite seat 1?",options:["2","3","4","6"],answer:2,why:"Half of six is three steps: 1→2→3→4."},{q:"A at seat 3 faces the centre. Immediate left of A is seat:",options:["2","4","5","6"],answer:1,why:"Centre-facing left is clockwise; seat 4 follows seat 3 clockwise."},{q:"In ‘B is right of A’, whose facing determines the direction?",options:["B’s","A’s","The viewer’s","The oldest person’s"],answer:1,why:"The direction is relative to A, the reference person."},{q:"No compass anchor is given. If everyone and their facing arrows rotate together, what happens to their relative arrangement?",options:["It changes automatically","It stays the same","Every right becomes left","All people become opposite"],answer:1,why:"Rotation preserves relative positions and facing relative to the centre; reflection is a different operation."}],
 misconceptions:["Using the viewer’s right rather than the reference person’s right.","Forgetting that outward-facing reverses the centre-facing convention.","Counting a different number of seats without recalculating the opposite.","Treating all rotations as separate relative solutions or reflections as automatically equivalent."],
 memory:"Draw seats → mark the reference person’s facing → translate direction → check all clues and rotations.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Circular seating is an editorial application, not a separately enumerated topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Centre-facing right is anticlockwise; outward-facing right is clockwise in the stated diagram.","Opposite seats in an even circle are half the seat count apart.","Anchor rotation only when absolute direction is not part of the clues."]
},
"reasoning/rx-order-seating/puzzles-floors-days-boxes-schedules-r4": {
 key:"reasoning/rx-order-seating/puzzles-floors-days-boxes-schedules-r4",
 objectives:["Translate above, immediately above and between clues into a labelled grid.","Use branching and contradiction to test possible arrangements.","Distinguish a unique solution from multiple valid assignments."],
 whyItMatters:"A grid makes constraints visible. Testing cases systematically prevents both missed possibilities and answers that quietly contradict a clue.",
 foundation:"For floor puzzles number the ground floor as 1 and higher floors with larger numbers. Here each named person occupies one distinct floor; empty floors are allowed only when the question says so. ‘Above’ is not automatically ‘immediately above’.",
 steps:[
 {h:"1 · Translate words",body:"A above B means A’s floor number is greater than B’s; there may be floors between. A immediately above B means A’s floor is B’s floor plus 1. Exactly one person between A and B in a fully occupied consecutive stack means their floor numbers differ by 2."},
 {h:"2 · Place fixed clues",body:"Three people A,B,C occupy floors 1,2,3, one per floor. C is on floor 2 and B is above A. Only floors 1 and 3 remain. A cannot be 3 with B above, so A=1 and B=3. Check both clues and distinct occupancy."},
 {h:"3 · Branch explicitly",body:"Four floors contain A,B,C,D, one each. A is immediately above B. With no other clues, the ordered pair (B,A) can be (1,2), (2,3), or (3,4); C and D fill the other floors in either order. The immediate-above clue alone does not fix A’s floor."},
 {h:"4 · Reject a contradiction",body:"Add ‘B is on floor 3’ to the four-floor puzzle. Only (B,A)=(3,4) remains for that pair. If another clue said A is on floor 2, the combined clues would be inconsistent, not a licence to ignore one of them. For days, number Monday to Sunday 1–7: two days strictly between Monday and Thursday means a position difference of 3. For boxes, number from the top: if A is third from top and B is below with two boxes between, B is sixth. A schedule or shelf needs the same check of each stated ordering and occupancy rule."},
 {h:"5 · Explain and verify",body:"Explain why each candidate satisfies or violates the clues. Keep a small table of possible positions; cross out only those ruled out. If more than one complete arrangement survives, say so rather than asserting an arbitrary unique answer."}
 ],
 visual:{title:"Place fixed clues on three floors",head:["Floor","1","2","3"],rows:[["C on floor 2","—","C","—"],["B above A, all distinct","A","C","B"]],note:"The available floors for A and B are 1 and 3; B above A fixes their order."},
 examples:[{title:"A unique placement",steps:["C=2; A and B must use floors 1 and 3.","B above A means B=3 and A=1."],answer:"A=1, C=2, B=3"},{title:"Three possible pairs",steps:["Four floors; A immediately above B.","B can be 1, 2 or 3, with A one floor higher."],answer:"(B,A)=(1,2),(2,3),(3,4)"},{title:"Use another clue",steps:["A is immediately above B and B=3.","Therefore A=4."],answer:"A=4"}],
 checks:[{q:"If A is above B, what must be true?",options:["A is immediately above B","A’s floor number is greater than B’s","A is exactly two floors above B","B is on the ground floor"],answer:1,why:"Above establishes order, not a particular gap."},{q:"If A is immediately above B and B=2, A is on floor:",options:["1","2","3","4"],answer:2,why:"Immediately above means one floor higher: 2+1=3."},{q:"A,B,C occupy floors 1–3. C=2 and B is above A. Where is A?",options:["1","2","3","Not determined"],answer:0,why:"A and B use 1 and 3; B above A forces A=1."},{q:"Four floors; A is immediately above B. Which (B,A) pair is possible?",options:["(4,3)","(3,4)","(2,4)","(1,1)"],answer:1,why:"(3,4) has A exactly one floor above B and uses valid distinct floors."},{q:"Four floors; A immediately above B and B=3. What is A’s floor?",options:["1","2","3","4"],answer:3,why:"One above floor 3 is floor 4."},{q:"If two different complete assignments satisfy all the clues, what can be claimed?",options:["The first assignment is uniquely forced","The solution is not unique under the given clues","One clue can be ignored","Both assignments must be rotations"],answer:1,why:"Two distinct satisfying assignments disprove uniqueness."}],
 misconceptions:["Reading above as immediately above.","Putting two distinct people on one floor when the rules forbid it.","Discarding valid branches without a clue.","Ignoring an inconsistent clue to force an answer."],
 memory:"Label positions → place fixed clues → translate relations → branch → test all clues.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Arrangement puzzles are an editorial application, not a separately enumerated topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Above and immediately above express different constraints.","Use valid distinct positions and check each clue.","Multiple satisfying assignments mean the solution is not unique."]
},
"reasoning/rx-order-seating/comparison-order-puzzles-height-marks-age-r5": {
 key:"reasoning/rx-order-seating/comparison-order-puzzles-height-marks-age-r5",
 objectives:["Translate comparative clues into strict inequalities.","Combine compatible chains and identify when a comparison is not determined.","Explain how an only-one-above clue depends on the defined group."],
 whyItMatters:"A comparison diagram separates what is forced from what is merely possible. It prevents assuming a full ranking when the clues only give a partial order.",
 foundation:"A>B means A is strictly greater than B in the stated quantity. Throughout these examples compare a defined finite group with no ties unless a question specifies otherwise; greater height, greater age and higher marks are different quantities and should not be mixed.",
 steps:[
 {h:"1 · Translate and chain",body:"If A is taller than B, write A>B. If B is taller than C, write B>C. Combining gives A>B>C: A is taller than C. Check the direction before combining each pair."},
 {h:"2 · Shared lower person",body:"A>B and C>B tell us that both A and C are above B, but do not compare A with C. A>C>B and C>A>B both satisfy the clues. Therefore A versus C is not determined by these two facts."},
 {h:"3 · Combine a longer chain",body:"Given A>B, C>A and B>D, connect C>A>B>D. Within this defined group of four, C is highest and D is lowest. The chain is fully determined because each adjacent comparison follows from the given clues."},
 {h:"4 · Exactly one person above",body:"In a defined group with no ties, ‘only X is taller than Y’ means X is the sole person above Y; Y is second tallest within that group. This does not rank everyone below Y or include people outside the stated group."},
 {h:"5 · Explain by alternatives",body:"Explain a forced result by writing the path of inequalities. To show a comparison is not forced, give two valid orderings with opposite answers and check both against every clue. Do not confuse an unproved conclusion with one proven false."}
 ],
 visual:{title:"Forced chain versus partial order",head:["Clues","What follows","What remains open"],rows:[["A>B, B>C","A>B>C","Nothing about an unmentioned D"],["A>B, C>B","A and C both above B","A versus C"],["C>A, A>B, B>D","C>A>B>D","Order within these four is fixed"]],note:"A common lower person does not order the two people above them."},
 examples:[{title:"Transitivity",steps:["A>B and B>C.","Read the chain from larger to smaller."],answer:"A>C"},{title:"Two valid orders",steps:["Both A and C are above B.","A>C>B and C>A>B both satisfy the clues."],answer:"A versus C is not determined"},{title:"Only one above",steps:["Within a specified no-ties group, only X is taller than Y.","Exactly one group member is above Y."],answer:"Y is second tallest in that group"}],
 checks:[{q:"A>B and B>C. Which follows?",options:["C>A","A>C","B>A","A=C"],answer:1,why:"A>B>C gives A>C by transitivity."},{q:"A>B and C>B, with no other clues. How do A and C compare?",options:["A>C necessarily","C>A necessarily","Not determined","A=C necessarily"],answer:2,why:"Both A>C>B and C>A>B fit the clues."},{q:"C>A, A>B and B>D. Who is highest among A,B,C,D?",options:["A","B","C","D"],answer:2,why:"The chain is C>A>B>D."},{q:"With the same chain C>A>B>D, who is lowest among those four?",options:["A","B","C","D"],answer:3,why:"D is below B, A and C in that chain."},{q:"In a defined group without ties, only X is taller than Y. What is Y’s rank by height?",options:["First","Second","Third","Not determined within the group"],answer:1,why:"Exactly one person in the group is taller than Y, so Y is second."},{q:"Which pair of orders shows that A versus C is not fixed by A>B and C>B?",options:["A>C>B and C>A>B","B>A>C and C>A>B","A>B>C and B>C>A","C>B>A and B>A>C"],answer:0,why:"Both A>C>B and C>A>B satisfy A>B and C>B while reversing A and C."}],
 misconceptions:["Combining arrows that point in incompatible directions into a false comparison.","Assuming two people above the same third person are ordered relative to each other.","Extending an ‘only’ claim beyond the defined comparison group.","Treating a conclusion not established by clues as necessarily false."],
 memory:"Translate → chain consistent arrows → look for missing comparisons → construct counterexamples.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Comparison puzzles are an editorial application, not a separately enumerated topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Strict comparisons chain in the same direction.","A shared lower person does not order the two higher people.","A group-specific only-one-above clue fixes second place within that group."]
},
"reasoning/rx-seating-lab/double-row-seating-facing-each-other-r1": {
 key:"reasoning/rx-seating-lab/double-row-seating-facing-each-other-r1",
 objectives:["Draw two facing rows and translate each person's left and right.","Use opposite-column clues together with within-row clues.","Test alternative placements before claiming uniqueness."],
 whyItMatters:"Two rows can look symmetric while the reference person's left and right point in opposite page directions. Label facing and columns before adding names.",
 foundation:"Draw the page with north at the top. Number columns 1 to 4 from page-left to page-right. The upper row faces south (towards the lower row); the lower row faces north. One person occupies each seat; opposite seats share the same column.",
 steps:[{h:"1 · Draw the rows",body:"Upper row: columns 1 2 3 4, facing down (south). Lower row: columns 1 2 3 4, facing up (north). A person in upper column 2 is opposite whoever is in lower column 2."},{h:"2 · Translate directions",body:"The right of a north-facing person points east, or page-right: the column number increases. The right of a south-facing person points west, or page-left: the column number decreases. Left reverses each rule. The reference person's facing controls each instruction."},{h:"3 · Worked placement",body:"A sits in upper column 3. B sits immediately to A's right, in the same row. Upper-row A faces south, so B is in column 2. C sits directly opposite B, in the lower row: C is also in column 2."},{h:"4 · Another row",body:"D is in lower column 2, facing north. E is second to D's right in that row. Moving two columns page-right gives lower column 4. If D were in column 3, the same clue would run beyond the four-seat row, so that placement would be impossible."},{h:"5 · Explain and verify",body:"Explain which person is the reference, their facing, and each column move. Mark tentative branches separately; check opposite pairs and all clues. A partial diagram does not establish a unique complete arrangement."}],
 visual:{title:"Two rows with labelled facing",head:["Row","Facing","Person's right","Opposite"],rows:[["Upper","South ↓","Page-left: column decreases","Same column in lower row"],["Lower","North ↑","Page-right: column increases","Same column in upper row"]],note:"Columns are numbered 1–4 from page-left to page-right; the rows face each other."},
 examples:[{title:"Upper row",steps:["A in upper column 3 faces south.","B immediately right of A is one column page-left."],answer:"B is in upper column 2"},{title:"Across the table",steps:["B is in upper column 2.","C is directly opposite B in the lower row."],answer:"C is in lower column 2"},{title:"Lower row",steps:["D in lower column 2 faces north.","Move two seats to D's right, increasing columns by 2."],answer:"Column 4"}],
 checks:[{q:"With the stated diagram, a lower-row person facing north has their right toward:",options:["Page-left","Page-right","The other row","No fixed direction"],answer:1,why:"North-facing right points east, page-right."},{q:"Upper-row A is in column 3. B is immediately right of A in that row. B is in:",options:["1","2","3","4"],answer:1,why:"A faces south, so right is page-left: 3−1=2."},{q:"C is directly opposite upper-row column 2. C is in:",options:["Lower column 1","Lower column 2","Lower column 3","Upper column 2"],answer:1,why:"Directly opposite is the same column in the other row."},{q:"Lower-row D is in column 2. E is second to D's right in that row. E is in:",options:["1","2","3","4"],answer:3,why:"D faces north: two places page-right gives 2+2=4."},{q:"In the same four-column lower row, can someone be second right of a north-facing person in column 3?",options:["Yes, column 1","Yes, column 4","No, the required column is 5","Only if directly opposite"],answer:2,why:"3+2=5 lies outside the stated row."},{q:"A partial diagram fits the clues, but another distinct complete arrangement also fits. What follows?",options:["The first is uniquely forced","The clues do not give a unique complete arrangement","The opposite clue must be wrong","Ignore the second arrangement"],answer:1,why:"Two complete valid assignments disprove uniqueness."}],
 misconceptions:["Using the viewer's right instead of the referenced person's right.","Putting opposite people in different columns.","Moving past the end of a row.","Treating a tentative branch as a unique solution."],
 memory:"Number columns → mark facing per row → translate relative moves → match opposite columns → check every clue.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Double-row seating is an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["North-facing right is page-right; south-facing right is page-left on the stated drawing.","Opposite means the same column in the other row.","Check boundaries and all clues before asserting uniqueness."]
},
"reasoning/rx-seating-lab/day-week-month-scheduling-r3": {
 key:"reasoning/rx-seating-lab/day-week-month-scheduling-r3",
 objectives:["Convert strictly-between and before/after clues into positions.","Separate a fixed day difference from the number of days between.","Use explicit calendar assumptions and verify candidate schedules."],
 whyItMatters:"Scheduling puzzles reward precise counting: two days after and two days between are different statements.",
 foundation:"In this lesson Monday through Sunday are seven consecutive positions 1–7 in one specified week. Unless a question says otherwise, each event occupies one distinct day and there is no wrap into another week.",
 steps:[{h:"1 · Number the days",body:"Monday=1, Tuesday=2, Wednesday=3, Thursday=4, Friday=5, Saturday=6, Sunday=7. A on Monday and B two days after A gives B on Wednesday: add 2 positions."},{h:"2 · Count strictly between",body:"If A is Monday and B is later with exactly two days between them, Tuesday and Wednesday lie between: B is Thursday, position 4. The position difference is between-count plus 1, here 3."},{h:"3 · Ordering and adjacency",body:"A before B gives position(A)<position(B), but no fixed gap. A immediately before B means position(B)=position(A)+1. A before B and B before C imply A before C; they do not automatically fix any dates."},{h:"4 · Work a schedule",body:"A, B and C occupy distinct days in the same week. A=Monday; B is later with two days between A and B; C is immediately before B. B=Thursday and C=Wednesday. Tuesday remains available; check all three clues."},{h:"5 · Explain limitations",body:"Explain whether you counted elapsed steps or strictly intermediate days, then verify boundaries and each clue. Month and date problems require the stated year and calendar convention where February or leap days matter. If a phrase is ambiguous, use the question's definitions rather than inventing one; retain multiple solutions when clues allow them."}],
 visual:{title:"One week as seven labelled positions",head:["Day","Mon","Tue","Wed","Thu","Fri","Sat","Sun"],rows:[["Position","1","2","3","4","5","6","7"],["A Monday; two days between before B","A","between","between","B","—","—","—"]],note:"Here B is later than A and both dates are in the same week."},
 examples:[{title:"Two days after",steps:["Monday is position 1.","Add two positions."],answer:"Wednesday"},{title:"Two days between",steps:["Tuesday and Wednesday are between Monday and the later event.","The later event is on position 4."],answer:"Thursday"},{title:"Immediate predecessor",steps:["B is Thursday.","C is immediately before B."],answer:"Wednesday"}],
 checks:[{q:"In the stated week, what day is two days after Monday?",options:["Tuesday","Wednesday","Thursday","Friday"],answer:1,why:"Monday + 2 days is Wednesday."},{q:"A is Monday; B is later with exactly two days between. When is B?",options:["Tuesday","Wednesday","Thursday","Friday"],answer:2,why:"Tuesday and Wednesday are between, so B is Thursday."},{q:"C is immediately before Thursday. Which day is C?",options:["Tuesday","Wednesday","Friday","Saturday"],answer:1,why:"Wednesday is directly before Thursday."},{q:"A before B and B before C. Which must follow?",options:["A immediately before B","A before C","C immediately after A","A is Monday"],answer:1,why:"The order is transitive; gaps are not specified."},{q:"A is Saturday. Under the stated no-wrap rule, can B be two days later in the same week?",options:["Yes, Sunday","Yes, Friday","No","Only if B is Saturday"],answer:2,why:"Saturday plus two days is Monday of the next week, outside the stated week."},{q:"A and B occupy distinct days; A is before B and nothing else is known. Is A's day uniquely fixed?",options:["Yes, Monday","Yes, Tuesday","No","Yes, Sunday"],answer:2,why:"Many pairs fit, such as Monday–Tuesday and Tuesday–Wednesday."}],
 misconceptions:["Confusing two days after with two days between.","Treating before as immediately before.","Wrapping into a different week without permission.","Assuming a February date without the required year or calendar convention."],
 memory:"Label days → translate gap precisely → apply boundaries → check every clue and remaining branches.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Scheduling is an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Two days after is a difference of 2; two strictly between is a difference of 3.","Before does not mean immediately before.","State week boundaries and calendar assumptions."]
},
"reasoning/rx-seating-lab/box-stacking-shelf-puzzles-r4": {
 key:"reasoning/rx-seating-lab/box-stacking-shelf-puzzles-r4",
 objectives:["Number a stack and translate top/bottom positions.","Convert between and above/below clues to position differences.","Test all valid branches and explain when a result is not determined."],
 whyItMatters:"A labelled stack turns word clues into small arithmetic checks and exposes boundary errors.",
 foundation:"In these examples seven boxes occupy seven consecutive distinct positions, numbered 1 at the top to 7 at the bottom. Above means a smaller top-position number; below means a larger one. Between counts only occupied positions strictly inside the endpoints.",
 steps:[{h:"1 · Fix the numbering",body:"The top position is 1 and the bottom is 7. For seven positions, a box third from top is fifth from bottom: 7−3+1=5. More generally, top rank + bottom rank = total + 1."},{h:"2 · Translate gaps",body:"Two boxes strictly between A and B mean their top-position numbers differ by 3. If A is third from top and B is below A, B is sixth from top: 3+3=6."},{h:"3 · Check both directions",body:"If A is fourth from top and exactly two boxes are between A and B, without an above/below clue B can be first or seventh: 4−3=1 or 4+3=7. Both fit the boundaries; a single arbitrary choice is not justified."},{h:"4 · Combine clues",body:"With A at 4 and two boxes between A and B, add B above A. The above branch survives: B=1. If a further clue says B=7, the clues are inconsistent; do not quietly drop one."},{h:"5 · Explain and verify",body:"Explain the rank direction and why the gap is one more than the number between. Use a small vertical table, check occupancy and each clue, and list remaining valid branches before asserting a unique answer."}],
 visual:{title:"Seven stack positions from top",head:["Top position","1","2","3","4","5","6","7"],rows:[["A=3, B below, two between","—","—","A","between","between","B","—"],["A=4, two between, direction unknown","B?","—","—","A","—","—","B?"]],note:"The second row shows two alternatives, not two boxes B simultaneously."},
 examples:[{title:"Rank conversion",steps:["Total 7; A third from top.","7−3+1=5 from bottom."],answer:"Fifth from bottom"},{title:"B below",steps:["A=3 from top; two boxes between gives difference 3.","Below means add 3."],answer:"B=6 from top"},{title:"Direction unstated",steps:["A=4; difference is 3.","Both 4−3 and 4+3 are valid positions."],answer:"B=1 or B=7"}],
 checks:[{q:"In seven positions, third from top is which rank from bottom?",options:["Third","Fourth","Fifth","Sixth"],answer:2,why:"7−3+1=5."},{q:"A is third from top; B is below A with two boxes between. B is:",options:["Fourth","Fifth","Sixth","Seventh"],answer:2,why:"The difference is 2+1=3; 3+3=6."},{q:"A is fourth from top; two boxes are between A and B, with no direction given. B can be:",options:["Only 1","Only 7","1 or 7","2 or 6"],answer:2,why:"4−3=1 and 4+3=7 are both in the stack."},{q:"Under the previous clues, B is also above A. B is:",options:["1","3","5","7"],answer:0,why:"Above means a smaller top-position number, so only 1 survives."},{q:"How many boxes lie strictly between positions 2 and 6?",options:["2","3","4","5"],answer:1,why:"Positions 3, 4 and 5 are between: three boxes."},{q:"If a valid branch requires B=1 and an additional clue requires B=7, what is the correct diagnosis for that branch?",options:["Both are true for the same box","The branch is inconsistent","Ignore the new clue","B must be 4"],answer:1,why:"One box cannot occupy both distinct positions in the same arrangement."}],
 misconceptions:["Counting an endpoint as between.","Reversing above and below after numbering from the top.","Forgetting the +1 in top-to-bottom conversion.","Assuming a direction when two valid branches remain."],
 memory:"Number from the top → gap = between + 1 → branch by direction → eliminate only by clues.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Box puzzles are an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Top rank + bottom rank = total + 1.","A between-count of k gives position difference k+1.","Without a directional clue both above and below branches may survive."]
},
"reasoning/rx-seating-lab/hybrid-puzzles-floor-family-job-city-r5": {
 key:"reasoning/rx-seating-lab/hybrid-puzzles-floor-family-job-city-r5",
 objectives:["Translate position and attribute clues into one linked table.","Apply one-to-one rules only when they are explicitly given.","Check whether a full assignment is unique or several assignments fit."],
 whyItMatters:"A hybrid puzzle combines two or more kinds of information. A single table keeps a person's floor, job or city connected instead of solving unrelated fragments.",
 foundation:"In the worked puzzle exactly three people A, B and C occupy floors 1, 2 and 3, one per floor. Each has exactly one distinct job: teacher, nurse or clerk. Floor 1 is the lowest; larger numbers are higher. These one-to-one rules are part of this puzzle, not a universal assumption.",
 steps:[{h:"1 · Make a shared grid",body:"Use one row per floor and columns for person and job. Clues: A is on floor 1; B lives above A; the nurse lives on floor 3; C is the clerk; B is not the nurse. Write each clue beside the grid before filling it."},{h:"2 · Use fixed facts",body:"Put A on floor 1 and nurse on floor 3. B cannot be floor 1 because it is occupied, and B cannot be floor 3 because B is not the nurse. Therefore B is on floor 2. Since C is the remaining person, C is on floor 3."},{h:"3 · Test all clues",body:"The last placement says C occupies floor 3, which is the nurse's floor. But the clues also say C is the clerk, and each person has one distinct job. This branch is not merely incomplete: the clues as given are inconsistent. We must not silently ignore a clue."},{h:"4 · Repair by changing the stated puzzle",body:"Now consider a separate, explicitly revised puzzle: keep all the clues except replace ‘C is the clerk’ with ‘A is the clerk’. The placements are A=1, B=2, C=3. A is clerk, C is nurse, and the remaining job makes B the teacher. Check each original retained clue and the replacement."},{h:"5 · Explain evidence and limits",body:"Explain which clue forces each placement and which rule permits elimination. For a different puzzle, do not assume unique jobs or full occupancy unless stated. If two complete assignments satisfy every clue, report both rather than claiming a unique solution."}],
 visual:{title:"Hybrid puzzle: separate facts from contradictions",head:["Floor","Person","Job","Why"],rows:[["1","A","Clerk in revised puzzle","A fixed; revised job clue"],["2","B","Teacher in revised puzzle","B not nurse; remaining job"],["3","C","Nurse","Fixed nurse and remaining person"]],note:"The original clue ‘C is the clerk’ conflicts with this placement. The table solves the separately revised puzzle, not the original."},
 examples:[{title:"Original clue conflict",steps:["A=1, nurse=3, B is not nurse; hence B=2 and C=3.","C would be both nurse and clerk despite one job per person."],answer:"No valid assignment"},{title:"Explicitly revised clue",steps:["Replace C is clerk with A is clerk; retain all other clues.","C is nurse; B takes the remaining teacher job."],answer:"A clerk, B teacher, C nurse"},{title:"Avoid an assumption",steps:["A puzzle lists two people and their cities, but says nothing about uniqueness.","Sharing a city is not ruled out merely by the word city."],answer:"Ask what the stated rules allow"}],
 checks:[{q:"In the original worked puzzle, A=1, nurse=3 and B is not nurse. Which floor must B occupy?",options:["1","2","3","Not determined"],answer:1,why:"B cannot occupy A's floor 1 or the nurse's floor 3, so B=2."},{q:"With the same occupancy rules, where is C?",options:["1","2","3","Not determined"],answer:2,why:"A=1 and B=2 leave C on floor 3."},{q:"The original puzzle also states C is clerk and each person has one job. What is its status?",options:["Unique valid solution","Two valid solutions","Inconsistent: C would also be nurse","C may silently have both jobs"],answer:2,why:"Floor 3 is the nurse's floor; the one-job rule conflicts with C being clerk."},{q:"In the explicitly revised puzzle, A is clerk instead. Who is the teacher?",options:["A","B","C","Not determined"],answer:1,why:"C is nurse and A is clerk; distinct jobs leave teacher for B."},{q:"A puzzle does not state that cities are distinct. Can two people be ruled out from sharing a city solely because the attribute is a city?",options:["Yes, always","No","Only on floor 1","Only if both are teachers"],answer:1,why:"Uniqueness must come from the stated rules, not the attribute's name."},{q:"If two distinct complete assignments satisfy every clue and rule, what is justified?",options:["The first is unique","The puzzle has at least two solutions","A clue must be discarded","Neither assignment can be valid"],answer:1,why:"Each satisfying assignment is a witness; two distinct witnesses disprove uniqueness."}],
 misconceptions:["Applying one-to-one constraints the puzzle never gave.","Treating a contradiction as a nearly finished solution.","Forgetting that a clue applies to the same person across columns.","Changing a clue without clearly marking a new puzzle."],
 memory:"State rules → link attributes in one grid → propagate → check every clue → keep all surviving solutions.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Hybrid grids are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Explicit one-to-one rules permit elimination.","A complete arrangement must satisfy every clue simultaneously.","Inconsistent and non-unique puzzles require different conclusions."]
},
"reasoning/rx-seating-lab/puzzle-speed-craft-branching-contradiction-r6": {
 key:"reasoning/rx-seating-lab/puzzle-speed-craft-branching-contradiction-r6",
 objectives:["Split an exhaustive set of possibilities into labelled branches.","Eliminate a branch only when it violates a stated rule or clue.","Distinguish consistency, uniqueness and inconsistency."],
 whyItMatters:"Branching is a way to organise possibilities, not a licence to guess the setter's intended answer. A branch surviving several steps is still tentative.",
 foundation:"In the example four people A, B, C and D occupy four seats numbered 1–4 from left to right, one person per seat. The direction is explicitly the page direction. A is at an end; B is immediately right of A; C is in seat 4.",
 steps:[{h:"1 · Split all possibilities",body:"A at an end means A=1 or A=4. Label these branches I and II. They are exhaustive because the only ends are 1 and 4; neither should be promoted to fact before checking."},{h:"2 · Eliminate by a clue",body:"In branch II, A=4. B immediately right of A would need seat 5, which is outside the row, and A=4 also conflicts with C=4 under one-person-per-seat. Thus branch II is impossible; either contradiction is sufficient."},{h:"3 · Continue the survivor",body:"Branch I has A=1, so B=2. C=4 is given; D occupies the remaining seat 3. The full arrangement is A, B, D, C from seats 1 to 4. Verify all clues rather than treating survival alone as proof."},{h:"4 · When more than one survives",body:"In a different puzzle, four distinct people occupy four seats and only A=1 is specified. B, C and D can be permuted in the remaining seats in 6 ways. There is no unique full arrangement even though the fixed clue is satisfied in every branch."},{h:"5 · Explain a contradiction",body:"Explain every eliminated branch by naming the particular clue or occupancy rule it violates; for a proposed solution, check every clue. If all exhaustive branches fail, the stated puzzle is inconsistent. If two or more complete branches survive, it is not unique. Time or the number of placements alone cannot establish correctness."}],
 visual:{title:"Branch on the two ends",head:["Branch","A seat","B immediately right","Result"],rows:[["I","1","2","C=4; D=3, all clues fit"],["II","4","5","Impossible: outside row; also C=4 conflict"]],note:"Seats 1–4 are distinct and fully occupied. The diagram uses page-right, as stated."},
 examples:[{title:"Out-of-bounds contradiction",steps:["A=4 in a four-seat row.","B immediately right would be in nonexistent seat 5."],answer:"Reject that branch"},{title:"Surviving complete assignment",steps:["A=1, B=2; C=4.","The remaining person D takes seat 3; check all clues."],answer:"A, B, D, C"},{title:"Insufficient clues",steps:["Only A=1 is given; B,C,D occupy the three remaining seats.","There are 3×2×1 possible orders."],answer:"Six complete arrangements"}],
 checks:[{q:"Four seats; A is at an end. What are the exhaustive possible positions for A?",options:["1 or 2","1 or 4","2 or 3","Only 4"],answer:1,why:"The two ends are positions 1 and 4."},{q:"A=4 and B is immediately to A's page-right in a four-seat row. What happens?",options:["B=3","B=4","B=5, outside the row","B=1"],answer:2,why:"The next page-right seat would be 5, which does not exist."},{q:"A=1, B immediately right of A and C=4; D is the remaining person. Where is D?",options:["1","2","3","4"],answer:2,why:"A=1, B=2 and C=4 leave seat 3 for D."},{q:"Four distinct people occupy four seats. Only A=1 is specified. How many complete orders are possible?",options:["1","2","3","6"],answer:3,why:"B,C,D can fill the three remaining positions in 3×2×1=6 orders."},{q:"A branch survives four placements but has not yet been checked against every clue. What follows?",options:["It is certainly correct","It is necessarily intended","It remains tentative","All other branches must fail"],answer:2,why:"Survival so far neither validates all clues nor proves uniqueness."},{q:"What does it mean if every branch in an exhaustive split contradicts a stated clue?",options:["The stated constraints are inconsistent","The first branch is correct","Choose the shortest branch","The clues prove a unique solution"],answer:0,why:"An exhaustive split covers every possibility, so rejecting all branches leaves no valid assignment."}],
 misconceptions:["Rejecting a branch because it looks inconvenient rather than because it violates a clue.","Forgetting a possible branch when a split is not exhaustive.","Mistaking early survival for proof of uniqueness.","Failing to check every clue on a complete assignment."],
 memory:"Split exhaustively → label assumptions → propagate → cite contradictions → check all surviving complete solutions.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Branching is an editorial method, not a separately enumerated official topic; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A branch must cover a possible case and be tested against the rules.","A surviving partial branch is tentative, not proven correct.","Zero, one and multiple complete survivors mean inconsistency, uniqueness and non-uniqueness respectively."]
},
"reasoning/rx-seating-lab/square-rectangular-table-seating-r2": {
 key:"reasoning/rx-seating-lab/square-rectangular-table-seating-r2",
 objectives:["Identify corner and side seats in a labelled eight-seat table.","Translate left and right for a person's stated inward or outward facing.","Use opposite and neighbour clues while checking what is and is not fixed."],
 whyItMatters:"Square-table questions combine seat type with facing. Explicit labels prevent confusing a corner clue with the direction a particular person faces.",
 foundation:"For this lesson use eight equally spaced seat positions in order around a square table: four corners and four side midpoints. Number positions 1 to 8 clockwise, beginning at the midpoint of the top edge; 2, 4, 6 and 8 are corners. A person's facing is stated, not inferred from their seat type.",
 steps:[{h:"1 · Mark the seat types",body:"Clockwise around the table: 1 top midpoint, 2 top-right corner, 3 right midpoint, 4 bottom-right corner, 5 bottom midpoint, 6 bottom-left corner, 7 left midpoint, 8 top-left corner. Corners and side midpoints alternate."},{h:"2 · Label the facing",body:"Here ‘facing centre’ means looking toward the table centre; ‘facing outward’ means looking directly away. Read left and right as the immediate next seat in that person's left or right direction around the perimeter. For centre-facing people, right runs anticlockwise and left clockwise; for outward-facing people the directions reverse."},{h:"3 · Work a placement",body:"A sits at the top midpoint, position 1, facing centre. B sits immediately to A's right around the table: move anticlockwise from 1 to 8. B occupies a corner. If A instead faced outward, A's immediate right would be position 2."},{h:"4 · Opposite positions",body:"For this symmetric eight-position arrangement, opposite seats are four positions apart around the perimeter: 1 opposite 5, 2 opposite 6, 3 opposite 7 and 4 opposite 8. Position 2 is opposite position 6. Opposite is across the table, not the adjacent seat."},{h:"5 · Explain and check",body:"Explain whose facing determines the direction and trace the numbered positions. If a puzzle says corners face inward and side people outward, apply that rule only there; another puzzle can use a different rule. Without enough clues, multiple seat assignments may satisfy the question."}],
 visual:{title:"Eight labelled seats around the table",head:["Position clockwise","1","2","3","4","5","6","7","8"],rows:[["Seat type","Top side","Corner","Right side","Corner","Bottom side","Corner","Left side","Corner"],["Opposite position","5","6","7","8","1","2","3","4"]],note:"Numbering starts at the top midpoint. Direction around the perimeter is defined in this lesson; facing is supplied by a clue."},
 examples:[{title:"Inward right",steps:["A at 1 faces the centre.","A's right runs anticlockwise from 1 to 8."],answer:"Position 8, a corner"},{title:"Outward right",steps:["A at 1 faces outward.","A's right runs clockwise from 1 to 2."],answer:"Position 2, a corner"},{title:"Across the table",steps:["There are eight symmetric seat positions.","Move four positions from 2."],answer:"Position 6"}],
 checks:[{q:"In the stated numbering, which are corner seats?",options:["1,3,5,7","2,4,6,8","1,2,3,4","5,6,7,8"],answer:1,why:"Position 1 is a side midpoint; corners alternate at 2,4,6,8."},{q:"A at position 1 faces centre. B is immediately right of A around the table. B is at:",options:["2","4","5","8"],answer:3,why:"Centre-facing right is anticlockwise: 1 to 8."},{q:"If A at position 1 instead faces outward, the immediate right is:",options:["2","4","5","8"],answer:0,why:"Outward-facing right is clockwise: 1 to 2."},{q:"Which position is opposite position 2 in this arrangement?",options:["3","4","6","8"],answer:2,why:"Halfway around eight seats is four positions: 2+4=6."},{q:"If no rule connects seat type to facing, does occupying a corner determine a person's facing?",options:["Yes, always inward","Yes, always outward","No","Only at position 2"],answer:2,why:"Facing must be stated or deduced from actual clues; corner alone does not fix it."},{q:"A at 3 faces centre. B is two seats to A's left around the perimeter. B is at:",options:["1","5","7","8"],answer:1,why:"Centre-facing left is clockwise: 3→4→5."}],
 misconceptions:["Assuming all corners face the centre without a stated rule.","Using the viewer's left instead of the reference person's left.","Counting the starting seat as the first move.","Treating an adjacent seat as opposite."],
 memory:"Number seats → mark corner/side → write each facing → move from the referenced person → check all clues.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Square seating is an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["In this diagram positions 2,4,6,8 are corners.","A person's facing, not seat type alone, determines their relative left and right.","Opposite seats are four apart in this eight-seat arrangement."]
},
"reasoning/rx-arith-reason/age-logic-without-algebra-traps-r1": {
 key:"reasoning/rx-arith-reason/age-logic-without-algebra-traps-r1",
 objectives:["Translate age differences and ratios to equations in a stated reference year.","Apply a time shift to both people and verify the resulting ages.","Recognise underdetermined, impossible and fractional-age cases."],
 whyItMatters:"Ratios change as people age even though their age difference remains constant. A timeline and one checked equation prevent mixing present, past and future.",
 foundation:"Treat ages as exact elapsed years at a common instant unless the problem says ages are completed whole years. Present ages cannot be negative; for a past-age statement, the resulting past ages must also be nonnegative and the people must already exist.",
 steps:[{h:"1 · Draw a timeline",body:"If A is 30 and B is 10 now, their difference is 20 years. After five years their ages are 35 and 15; five years ago they were 25 and 5. The difference stays 20, but ratios 3:1, 7:3 and 5:1 differ."},{h:"2 · Use ratio parts",body:"Present ages A:B=3:1 with A 20 years older than B. Write A=3x, B=x. Then 3x−x=20, so x=10; present ages are 30 and 10. Verify both ratio and difference."},{h:"3 · Shift both ages",body:"Suppose present ages are 7x and 2x and after ten years their ratio is 5:2. Then (7x+10)/(2x+10)=5/2. Cross-multiply: 14x+20=10x+50, hence x=7.5. Present ages are 52.5 and 15; ten years later 62.5:25=5:2. A fractional scale or exact age is not inherently wrong."},{h:"4 · Check existence and sufficiency",body:"If a problem says B was 5 years old ten years ago, B is 15 now; if a different proposed answer gives B=8 now, it would imply B=−2 ten years ago and is invalid for that statement. A present ratio alone, such as 3:1, permits many pairs: (30,10) and (60,20), so it does not determine exact ages."},{h:"5 · Explain and verify",body:"Explain what the variable represents, which time each expression refers to, and how every condition is checked. A negative present age or impossible past age rejects that solution in context; a fraction alone does not. If a problem asks completed ages, follow its rounding convention explicitly."}],
 visual:{title:"A shared timeline for two ages",head:["Time","A","B","Difference"],rows:[["5 years ago","25","5","20"],["Now","30","10","20"],["5 years later","35","15","20"]],note:"Each shift applies to both people. The difference remains 20; the ratio changes."},
 examples:[{title:"Ratio and difference",steps:["A:B=3:1; A−B=20.","3x−x=20 gives x=10."],answer:"A=30, B=10"},{title:"Fractional scale",steps:["(7x+10)/(2x+10)=5/2.","14x+20=10x+50 gives x=7.5; verify the future ratio."],answer:"Present ages 52.5 and 15"},{title:"Only a ratio",steps:["Both (30,10) and (60,20) have ratio 3:1.","There is no difference, sum or other condition."],answer:"Exact ages are not determined"}],
 checks:[{q:"A is 30 and B is 10 now. What is their age difference five years later?",options:["10","15","20","25"],answer:2,why:"Both ages increase by five, so the difference remains 20."},{q:"A:B=3:1 and A is 20 years older. B's present age is:",options:["5","10","15","20"],answer:1,why:"3x−x=20 gives x=10, the younger age."},{q:"If present ages are 7x and 2x, which equation states that after 10 years their ratio is 5:2?",options:["7x/2x=5/2","(7x+10)/(2x+10)=5/2","(7x+10)/2x=5/2","(7x−10)/(2x−10)=5/2"],answer:1,why:"Both ages increase by 10 before the future ratio is applied."},{q:"For that future ratio equation, what is x?",options:["5","7.5","10","15"],answer:1,why:"14x+20=10x+50, so 4x=30 and x=7.5."},{q:"If B is 8 now, can B have been 5 years old 10 years ago under exact ages?",options:["Yes","No","Only if the ratio is 3:1","Only if B is older than A"],answer:1,why:"The proposed past age would be −2, contradicting the stated past-age condition."},{q:"Only A:B=3:1 is known. Which conclusion follows about exact present ages?",options:["A=30 and B=10 necessarily","A=60 and B=20 necessarily","They are not uniquely determined","A−B=20 necessarily"],answer:2,why:"Both 30:10 and 60:20 satisfy the ratio, so it alone does not fix ages."}],
 misconceptions:["Increasing only one person's age when time passes for both.","Treating an age ratio as fixed over time.","Rejecting every fractional age or scale factor without a whole-age condition.","Forgetting to check whether past ages are possible."],
 memory:"Choose the reference time → translate ratio and difference → shift both ages → solve → check every condition.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Age reasoning is an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Equal time shifts leave the age difference unchanged.","A ratio alone generally does not fix exact ages.","Check the original equation, age feasibility and the question's rounding convention."]
},
"reasoning/rx-arith-reason/counting-people-objects-handshakes-r2": {
 key:"reasoning/rx-arith-reason/counting-people-objects-handshakes-r2",
 objectives:["Count distinct unordered pairs without double counting.","Distinguish one-way pairings from directed exchanges.","Apply explicit conditions to handshakes, matches and straight cuts."],
 whyItMatters:"Many counting errors come from counting the same pair twice or assuming that every cut produces the same number of pieces. Start by specifying what counts as one event.",
 foundation:"In the handshake examples each of n different people shakes every other person's hand exactly once, nobody shakes their own hand, and an A–B handshake is the same event as B–A. For exchanges, a directed A→B action is different from B→A.",
 steps:[{h:"1 · Draw a small case",body:"For three people A, B, C, the distinct handshakes are AB, AC and BC: three. Listing BA as another handshake would count AB twice."},{h:"2 · Derive the pair formula",body:"Each of n people has n−1 potential partners, giving n(n−1) person-partner mentions. Every handshake appears in two mentions, once from each person, so divide by 2: n(n−1)/2. For n=5, 5×4/2=10."},{h:"3 · Directed exchanges",body:"If each person sends one message to every other person, A→B and B→A are two distinct messages. There are n(n−1) messages: for five people, 5×4=20. A league where each pair plays once has 10 matches; twice per pair gives 20."},{h:"4 · Cuts need a model",body:"For a single straight strip cut at k distinct points strictly inside it, each cut adds one piece: k+1 pieces. Four such cuts yield five pieces. This does not automatically describe cuts through a two-dimensional sheet or cuts through stacked pieces."},{h:"5 · Explain and check",body:"Explain whether order matters, whether self-pairs are allowed, and how many times each event was counted. In cuts questions state the object and what each cut can divide. For incomplete interactions, n(n−1)/2 is only the maximum under the given once-per-pair rule, not the observed count."}],
 visual:{title:"Three people: pair versus direction",head:["Event type","Events","Total"],rows:[["Unordered handshake","AB, AC, BC","3"],["Directed messages","A→B, B→A, A→C, C→A, B→C, C→B","6"]],note:"A↔B is one handshake but A→B and B→A are two separately directed messages."},
 examples:[{title:"Five-person handshakes",steps:["Each of five people has four possible partners.","Divide 20 partner mentions by 2."],answer:"10 handshakes"},{title:"Directed messages",steps:["Five senders each send to four other people.","Different directions count separately."],answer:"20 messages"},{title:"Strip cuts",steps:["Start with one strip.","Four distinct internal cuts each add one piece."],answer:"5 pieces"}],
 checks:[{q:"Three people each shake every other person's hand once. How many handshakes?",options:["2","3","6","9"],answer:1,why:"The three distinct pairs are AB, AC and BC."},{q:"Five people each shake every other person's hand exactly once. How many handshakes?",options:["5","10","20","25"],answer:1,why:"5×4/2=10 distinct pairs."},{q:"Five people each send one message to every other person. How many directed messages?",options:["10","15","20","25"],answer:2,why:"There are five senders and four recipients each: 5×4=20."},{q:"Six teams play every other team once. How many matches?",options:["12","15","30","36"],answer:1,why:"Each match is one unordered pair: 6×5/2=15."},{q:"A straight strip is cut at four distinct points inside it. How many pieces?",options:["3","4","5","8"],answer:2,why:"One initial strip plus four cuts gives 5 pieces under the stated model."},{q:"A group has five people, but some pairs never shake hands. Does the formula 5×4/2 necessarily equal the actual handshakes?",options:["Yes, always","No; it is the full-pair maximum under the once-per-pair rule","Yes, if nobody shakes their own hand","Only if the number is 20"],answer:1,why:"The formula counts every possible pair once; missing interactions reduce the actual count."}],
 misconceptions:["Counting AB and BA as two handshakes.","Halving directed actions even when opposite directions are distinct.","Including self-pairs without a rule permitting them.","Using the one-dimensional strip formula for arbitrary sheet cuts."],
 memory:"Define one event → check self-pairs → decide whether order matters → count and verify a small case.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Pair counting is an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Once-per-pair handshakes: n(n−1)/2.","Directed actions between distinct people: n(n−1), if all directions occur once.","Cuts require explicit object and cutting assumptions."]
},
"reasoning/rx-arith-reason/queue-class-position-logic-r3": {
 key:"reasoning/rx-arith-reason/queue-class-position-logic-r3",
 objectives:["Convert a person's position from one end of a fixed queue to the other.","Trace which original seat each person occupies after an interchange.","Distinguish a determined queue size from insufficient or inconsistent clues."],
 whyItMatters:"Swapping people moves them between positions, but the positions themselves stay in the same queue. Label the person, end and time before combining ranks.",
 foundation:"Assume a single fixed queue with one distinct person at each position, and no one joins or leaves during a swap. Positions from front and back both start at 1. Two opposite-end ranks can be added only when they refer to the same position at the same time.",
 steps:[{h:"1 · One position, two ranks",body:"If a position is f from front and b from back in a queue of N, then N=f+b−1. The same position is counted in both ranks, hence subtract one. If f=4 and b=7, N=10."},{h:"2 · Track a swap",body:"Before swapping, R is 9th from front and S is 17th from front and 24th from back. After they exchange places, R occupies S's former position: R is 17th from front and 24th from back. Thus N=17+24−1=40. S now occupies R's former position, 9th from front."},{h:"3 · Convert the remaining rank",body:"In the 40-person queue, S's new seat is 9th from front, so its back rank is 40−9+1=32. Its former back rank was 24; these describe different positions at different times."},{h:"4 · Count strictly between",body:"For two different positions both measured from the front, subtract their ranks and then subtract 1. Before the swap, seats 9 and 17 have 17−9−1=7 people between. A swap of their occupants leaves those seat positions and the number between unchanged."},{h:"5 · Explain and verify",body:"Explain why two opposite-end ranks refer to the same position before adding. If only R's rank is 9 from front and S's is 24 from back, without a relation between their positions, N is not uniquely determined. A proposed total must accommodate both distinct people and every stated relation."}],
 visual:{title:"Trace positions before and after a swap",head:["Person","Before: front rank","Before: back rank","After: front rank"],rows:[["R","9","32 (deduced)","17"],["S","17","24","9"]],note:"The fixed queue has 40 people. R's new position is S's old position; front 17 and back 24 refer to that same seat."},
 examples:[{title:"Same position",steps:["One person is 4th from front and 7th from back.","Add and subtract the shared person once."],answer:"10 people"},{title:"Exchange seats",steps:["S's old position is 17th front and 24th back; R moves there.","17+24−1=40."],answer:"40 people"},{title:"Between two positions",steps:["Positions 9 and 17 are measured from the same end.","17−9−1=7."],answer:"7 people between"}],
 checks:[{q:"One person is 4th from front and 7th from back in the same queue. How many people?",options:["9","10","11","12"],answer:1,why:"4+7−1=10; the person is counted twice before subtraction."},{q:"S's old seat is 17th front and 24th back. After swapping, R occupies that seat. What is the queue size?",options:["39","40","41","42"],answer:1,why:"Those are opposite ranks of the same fixed position: 17+24−1=40."},{q:"R was 9th from front before swapping with S. Where is S from front after the swap?",options:["9th","17th","24th","32nd"],answer:0,why:"S moves into R's former position, 9th from front."},{q:"In a 40-person queue, a seat 9th from front is which rank from back?",options:["30th","31st","32nd","33rd"],answer:2,why:"40−9+1=32."},{q:"How many people are strictly between front positions 9 and 17?",options:["6","7","8","9"],answer:1,why:"Positions 10 through 16 are seven: 17−9−1=7."},{q:"Only R is 9th front and a different person S is 24th back. Is the total uniquely determined?",options:["Yes, 32","Yes, 33","No","Yes, 40"],answer:2,why:"The ranks refer to different people; many queue sizes can satisfy them, such as 24 or 40."}],
 misconceptions:["Adding ranks from opposite ends for different people as if they described the same seat.","Forgetting that new rank belongs to the other person's old position after a swap.","Counting one or both endpoints among people between.","Assuming a queue size from insufficient clues."],
 memory:"Label person, end and time → trace the exchanged position → combine only same-position ranks → check.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Queue interchanges are an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["For the same seat: front rank + back rank − 1 = total.","After a swap, each person occupies the other's old seat.","Between counts exclude both endpoints; different-person ranks alone do not determine total."]
},
"reasoning/rx-clock-calendar-r/day-of-week-odd-days-method-r1": {
 key:"reasoning/rx-clock-calendar-r/day-of-week-odd-days-method-r1",
 objectives:["Use remainders after whole weeks to move weekdays forward or backward.","Count elapsed days using an explicitly supplied anchor and endpoint convention.","Explain why a leap day can affect the weekday shift."],
 whyItMatters:"A weekday repeats every seven days. Reduce a date interval modulo seven instead of trying to memorise a large table.",
 foundation:"Use the Gregorian calendar for the examples. A question must supply or justify its anchor: here assume Monday 1 January 2024. Elapsed days count the start date as zero; moving one day reaches the next date. A date interval's remainder modulo 7 is its odd-day count.",
 steps:[{h:"1 · Work with a week",body:"Seven elapsed days return to the same weekday. For 10 elapsed days, 10=7+3, so move three weekdays forward. From Monday this gives Thursday. For ten days earlier, move three weekdays backward to Friday."},{h:"2 · Count from the anchor",body:"1 January to 1 February 2024 covers all 31 days of January: 31 mod 7=3. Starting from the supplied Monday anchor, 1 February is Thursday. We count elapsed transitions, not both dates inclusively."},{h:"3 · Cross a leap February",body:"2024 is a Gregorian leap year; February has 29 days. From 1 February to 1 March is 29 days, or one odd day. Thursday plus one is Friday, so 1 March 2024 is Friday under the anchor."},{h:"4 · Whole-year shift",body:"An ordinary year has 365 days, or one odd day; a leap year has 366, or two. From 1 January 2024 to 1 January 2025 crosses all 366 days of leap year 2024: Monday plus two is Wednesday. For arbitrary same-date intervals, count whether February 29 actually lies in the interval instead of applying a year label blindly."},{h:"5 · Explain and verify",body:"Explain your anchor, elapsed-day count, remainder and direction of the shift. If no anchor or equivalent weekday information is supplied, a calendar rule alone does not determine a specific weekday without an established reference. Check whether the question uses Gregorian rules and whether it asks an elapsed interval or an inclusive count."}],
 visual:{title:"Weekday shifts from a stated anchor",head:["Start","Elapsed days","Remainder mod 7","End"],rows:[["Monday 1 Jan 2024","31","3","Thursday 1 Feb"],["Thursday 1 Feb 2024","29","1","Friday 1 Mar"],["Monday 1 Jan 2024","366","2","Wednesday 1 Jan 2025"]],note:"Gregorian calendar; the example supplies Monday 1 January 2024 as its reference."},
 examples:[{title:"Ten days after",steps:["10 mod 7=3.","Move Monday→Tuesday→Wednesday→Thursday."],answer:"Thursday"},{title:"Start of February",steps:["January 2024 contains 31 days.","31 mod 7=3; Monday +3."],answer:"Thursday"},{title:"Start of March",steps:["February 2024 has 29 days.","29 mod 7=1; Thursday +1."],answer:"Friday"}],
 checks:[{q:"If today is Monday, what weekday is 10 days later?",options:["Tuesday","Wednesday","Thursday","Friday"],answer:2,why:"10 mod 7 is 3, so Monday plus three days is Thursday."},{q:"If today is Monday, what weekday was 10 days earlier?",options:["Thursday","Friday","Saturday","Sunday"],answer:1,why:"Move back 3 weekdays: Sunday, Saturday, Friday."},{q:"Given Monday 1 January 2024 and Gregorian rules, what weekday is 1 February 2024?",options:["Monday","Tuesday","Thursday","Friday"],answer:2,why:"31 elapsed days give a 3-day shift from Monday to Thursday."},{q:"Given Thursday 1 February 2024, what weekday is 1 March 2024?",options:["Thursday","Friday","Saturday","Sunday"],answer:1,why:"Leap February has 29 days; 29 mod 7=1."},{q:"An ordinary 365-day year contains how many odd days?",options:["0","1","2","3"],answer:1,why:"365=52×7+1."},{q:"Given Monday 1 January 2024, what weekday is 1 January 2025?",options:["Tuesday","Wednesday","Thursday","Friday"],answer:1,why:"The 366-day interval shifts the weekday by 2: Monday to Wednesday."}],
 misconceptions:["Counting both endpoints when calculating elapsed days.","Moving backward as if moving forward.","Using a leap-year shift without checking whether February 29 is crossed.","Treating an unstated anchor or calendar as established fact."],
 memory:"State calendar and anchor → count elapsed days → reduce modulo 7 → move in the correct direction.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Calendar calculations are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A whole number of weeks leaves the weekday unchanged.","An ordinary year has one odd day, a leap year two.","Use an explicit anchor and count the actual interval."]
},
"reasoning/rx-clock-calendar-r/leap-years-month-ends-date-intervals-r2": {
 key:"reasoning/rx-clock-calendar-r/leap-years-month-ends-date-intervals-r2",
 objectives:["Apply Gregorian leap-year rules including century exceptions.","Count elapsed, inclusive and strictly-between date intervals separately.","Translate leap-day crossings into weekday shifts when an anchor is supplied."],
 whyItMatters:"A single missing day or a change in endpoint convention can alter a result. State both the calendar and the counting rule before calculating.",
 foundation:"All examples use Gregorian calendar rules and actual calendar dates. Elapsed days from A to B exclude the start and include the end; inclusive calendar-date count includes both endpoints; strictly between excludes both. The later date is after the earlier date.",
 steps:[{h:"1 · Determine the year",body:"A Gregorian year is leap if divisible by 4, except century years must be divisible by 400. Thus 2024 and 2000 are leap years; 1900 and 2100 are not. February has 29 days in a leap year and 28 otherwise."},{h:"2 · Count elapsed days",body:"From 15 January to 15 March 2024, exclude the start: January 16–31 contributes 16 days, February contributes 29, and March 1–15 contributes 15. Total elapsed days = 16+29+15=60."},{h:"3 · Compare conventions",body:"For 5 to 12 May in the same year, elapsed days = 12−5=7. Strictly between are dates 6–11, six days. Counting both 5 and 12 gives eight calendar dates. These are different questions, not competing answers to one convention."},{h:"4 · Same-date year shift",body:"From 1 March 2023 to 1 March 2024 includes 29 February 2024 and spans 366 days; its weekday shift is 2. From 1 March 2024 to 1 March 2025 spans 365 days and shifts by 1, because the 2024 leap day occurred before the start. Both use elapsed start-exclusive/end-inclusive counting."},{h:"5 · Explain and verify",body:"Explain whether February 29 occurs inside the interval, name the endpoint convention and add the month portions. A weekday conclusion also needs an anchor. Do not assume that a century is leap simply because it is divisible by 4, or use a 365-day rule when the leap day is crossed."}],
 visual:{title:"Three ways to count 5–12 May",head:["Convention","Dates counted","Count"],rows:[["Elapsed: start excluded, end included","6–12 May","7"],["Strictly between: both excluded","6–11 May","6"],["Inclusive: both included","5–12 May","8"]],note:"The two dates are in the same May and the later date follows the earlier one."},
 examples:[{title:"Century exception",steps:["1900 is divisible by 100 but not 400.","The Gregorian century exception applies."],answer:"1900 is not leap"},{title:"Leap February interval",steps:["15 Jan to 15 Mar 2024: 16 days of January, 29 of February, 15 of March.","16+29+15=60 elapsed days."],answer:"60 days"},{title:"Strictly between",steps:["The dates are 5 and 12 May.","Count only 6,7,8,9,10,11."],answer:"6 days"}],
 checks:[{q:"Which Gregorian year is a leap year?",options:["1900","2000","2100","2023"],answer:1,why:"A century year is leap only when divisible by 400; 2000 is."},{q:"How many days are in February 2024 under Gregorian rules?",options:["27","28","29","30"],answer:2,why:"2024 is divisible by 4 and is not a century year, so February has 29 days."},{q:"How many elapsed days from 15 January to 15 March 2024?",options:["59","60","61","62"],answer:1,why:"16 remaining January days + 29 February days + 15 March days = 60."},{q:"How many dates are strictly between 5 May and 12 May?",options:["6","7","8","9"],answer:0,why:"Dates 6 through 11 are six; exclude both endpoints."},{q:"How many calendar dates from 5 May to 12 May inclusive?",options:["6","7","8","9"],answer:2,why:"Dates 5 through 12 inclusive make eight."},{q:"How many elapsed days from 1 March 2024 to 1 March 2025?",options:["364","365","366","367"],answer:1,why:"Leap day 29 February 2024 is before the start, so this interval has 365 days."}],
 misconceptions:["Treating all years divisible by 4 as leap, including non-400-divisible centuries.","Mixing elapsed, inclusive and strictly-between counts.","Assuming a leap day is crossed merely because the start year is leap.","Giving a weekday without a reference or stated calendar."],
 memory:"Name calendar → test leap rule → mark endpoints → count month segments → verify shift.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Date intervals are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Gregorian centuries must be divisible by 400 to be leap years.","Elapsed, inclusive and strictly-between counts differ.","For a year interval, check whether February 29 lies inside the interval."]
},
"reasoning/rx-clock-calendar-r/clock-angles-meetings-mirror-time-r3": {
 key:"reasoning/rx-clock-calendar-r/clock-angles-meetings-mirror-time-r3",
 objectives:["Calculate both hand positions and the smaller angle at a given time.","Explain the relative speed that determines hand meetings.","Read a standard vertical mirror clock under explicit assumptions."],
 whyItMatters:"The hour hand moves continuously; treating it as fixed on its hour numeral gives incorrect angles. Drawing both hand positions makes the calculation checkable.",
 foundation:"Use an ideal analogue twelve-hour clock, with both hands moving uniformly, and measure clockwise from 12. H is the hour on a 0–11 scale and M is minutes after that hour. For angles, the smaller angle lies between 0° and 180°. Mirror examples assume an ordinary vertical mirror through the 12–6 axis, a conventional clock face, and no AM/PM inference.",
 steps:[{h:"1 · Position each hand",body:"The minute hand moves 360° in 60 minutes: 6° per minute, so its angle is 6M. The hour hand moves 360° in 12 hours: 30° per hour plus 0.5° per minute, so its angle is 30H+0.5M."},{h:"2 · Find the smaller angle",body:"At 4:20, hour hand = 30×4+0.5×20=130°; minute hand = 6×20=120°. Their separation is 10°. At 8:00, positions are 240° and 0°: the smaller angle is 360−240=120°, not 240°."},{h:"3 · Relative motion",body:"The minute hand gains 6−0.5=5.5° per minute on the hour hand. At H:00 the hour hand is 30H° ahead, so the first meeting at or after that hour has M=30H/5.5=60H/11, if M is within that hour. From 1:00, the next meeting occurs at 60/11 minutes past 1."},{h:"4 · Boundary counts and mirror",body:"In the 12-hour interval from 12:00 inclusive to the next 12:00 exclusive, the hands coincide 11 times. Counting both endpoint instants would count the repeated boundary separately. For a standard mirror, shown 9:25 reflects to 2:35: 11:60−9:25=2:35. At exact 12:00 the reflection is 12:00; apply clock wrap."},{h:"5 · Explain and verify",body:"Explain where each hand lies and why the hour hand has advanced. After subtracting positions, take the smaller of the separation and 360° minus it. In mirror questions state the reflection axis and wrap; clock-face reflection does not establish morning or evening."}],
 visual:{title:"Hand positions measured clockwise from 12",head:["Time","Hour hand","Minute hand","Smaller angle"],rows:[["4:20","130°","120°","10°"],["8:00","240°","0°","120°"],["3:00","90°","0°","90°"]],note:"The hour hand moves 0.5° per minute, including between hour numerals."},
 examples:[{title:"Angle at 4:20",steps:["Hour 120+10=130°; minute 20×6=120°.","The difference is 10°."],answer:"10°"},{title:"Smaller angle",steps:["At 8:00 the raw separation is 240°.","The other angle is 360−240=120°."],answer:"120°"},{title:"Mirror",steps:["Use a vertical mirror through 12–6.","11:60−9:25=2:35."],answer:"2:35"}],
 checks:[{q:"How far does the minute hand move in one minute?",options:["0.5°","5.5°","6°","30°"],answer:2,why:"360° in 60 minutes gives 6° per minute."},{q:"What is the smaller angle at 4:20?",options:["10°","20°","30°","110°"],answer:0,why:"Hour is 130° and minute is 120°, a difference of 10°."},{q:"What is the smaller angle at 8:00?",options:["60°","90°","120°","240°"],answer:2,why:"Raw separation is 240°, so the smaller angle is 360−240=120°."},{q:"The minute hand gains on the hour hand at what rate?",options:["0.5°/min","5.5°/min","6°/min","30°/min"],answer:1,why:"6−0.5=5.5 degrees per minute."},{q:"How many coincidences occur from 12:00 inclusive to the next 12:00 exclusive?",options:["10","11","12","13"],answer:1,why:"The minute hand gains exactly 11 revolutions in 12 hours, including the initial alignment and excluding the repeated endpoint."},{q:"With the stated vertical-mirror convention, a reflected clock reading 9:25 corresponds to:",options:["2:25","2:35","3:25","3:35"],answer:1,why:"11:60−9:25=2:35; no AM/PM is established."}],
 misconceptions:["Treating the hour hand as fixed throughout an hour.","Reporting the larger angle when the smaller is requested.","Counting the same 12-hour boundary twice.","Inferring AM/PM from a reflected analogue face."],
 memory:"Hour = 30H+0.5M; minute = 6M → subtract → choose the requested angle.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Clock questions are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Minute and hour hands move at 6° and 0.5° per minute.","Relative speed is 5.5° per minute.","State the angle, boundary and mirror conventions."]
},
"reasoning/rx-series-lab/fraction-decimal-series-r1": {
 key:"reasoning/rx-series-lab/fraction-decimal-series-r1",
 objectives:["Investigate numerator and denominator tracks as one possible rule.","Align decimal places and verify a proposed operation against every transition.","Explain why a finite series may allow more than one continuation."],
 whyItMatters:"Fractions and decimals can hide simple arithmetic, but an attractive pattern is a hypothesis—not proof of the only possible next term.",
 foundation:"For a fraction written a/b, the denominator b must be nonzero. A displayed numerator/denominator representation can matter to a representation-based puzzle: 2/3 and 4/6 have the same value but different displayed components. Use the representation as written while checking whether the question specifies a rule.",
 steps:[{h:"1 · Separate tracks",body:"Consider 1/2, 2/3, 3/4, 4/5. One candidate rule adds 1 to the displayed numerator and 1 to the displayed denominator. Under that rule, the next written term is 5/6. Verify every displayed transition."},{h:"2 · Representation and value",body:"The displayed strings 2/3 and 4/6 represent equal numbers, but a numerator-track puzzle may treat 2 and 4 as different written numerators. Simplifying can obscure such a candidate track; it does not change the numerical value. If the problem specifies only values, alternate representations make a unique representation-based rule unsafe."},{h:"3 · Decimal arithmetic",body:"For 0.5, 1.5, 4.5, a candidate rule is multiply by 3: 0.5×3=1.5 and 1.5×3=4.5, so the next term under that rule is 13.5. Aligning decimal places helps verify arithmetic."},{h:"4 · Check a second candidate",body:"A finite list alone rarely proves a unique rule. For 1, 2, 3, both ‘add 1’ and the rule next term = previous term + 1 + (n−1)(n−2)(n−3), where n is the position being produced, agree through position 3 but give different fourth terms. Use simple candidate rules and stated options, without claiming logical uniqueness where it is not established."},{h:"5 · Explain and verify",body:"Explain the rule and check every given transition, including denominator restrictions and decimal placement. Give a counterexample if claiming ambiguity. If no rule or sufficiently restrictive conditions are supplied, describe your continuation as conditional rather than guaranteed."}],
 visual:{title:"Track the written fraction components",head:["Position","1","2","3","4","Candidate 5"],rows:[["Numerator","1","2","3","4","5"],["Denominator","2","3","4","5","6"],["Written fraction","1/2","2/3","3/4","4/5","5/6"]],note:"The +1/+1 rule is a candidate that fits the written forms, not a proof of uniqueness."},
 examples:[{title:"Two tracks",steps:["Numerators and denominators each rise by 1.","Apply the same rule to 4/5."],answer:"5/6 under that rule"},{title:"Decimals",steps:["0.5×3=1.5 and 1.5×3=4.5.","4.5×3=13.5."],answer:"13.5 under ×3"},{title:"Equal values",steps:["2/3=4/6 numerically.","The two written numerator and denominator pairs differ."],answer:"Same value; different displayed components"}],
 checks:[{q:"Under the stated +1 numerator and +1 denominator rule, what follows 1/2, 2/3, 3/4, 4/5?",options:["4/6","5/6","5/7","6/5"],answer:1,why:"Both displayed components rise by one: 4/5 becomes 5/6."},{q:"Under ×3, what follows 0.5, 1.5, 4.5?",options:["4.8","7.5","12.5","13.5"],answer:3,why:"4.5×3=13.5."},{q:"How do 2/3 and 4/6 compare as numerical values?",options:["2/3 is larger","4/6 is larger","They are equal","Neither is a number"],answer:2,why:"Multiplying numerator and denominator of 2/3 by 2 gives 4/6."},{q:"When a puzzle explicitly uses displayed numerator and denominator tracks, what can simplifying a fraction do?",options:["Change its value","Hide the displayed track","Make zero a valid denominator","Guarantee a unique rule"],answer:1,why:"The value is preserved, but original written components can be lost."},{q:"What must be true of a fraction's denominator?",options:["It must be positive","It must be even","It must be nonzero","It must exceed the numerator"],answer:2,why:"Division by zero is undefined; negative or fractional nonzero denominators can be valid."},{q:"If more than one rule fits every given term but gives different next terms, what can be concluded?",options:["The simplest rule is logically forced","The next term is not uniquely determined by the list alone","A denominator must be zero","All rules produce the same next term"],answer:1,why:"Different fitting rules with different next values are witnesses of underdetermination."}],
 misconceptions:["Assuming displayed components are intrinsic to a rational value.","Failing to check every transition of a proposed rule.","Misaligning decimal places during multiplication.","Treating a candidate continuation as the only logically possible one."],
 memory:"Keep the displayed forms → test tracks or value operations → verify all terms → state the chosen rule and its limits.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Fraction series are an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A written fraction's components and its numerical value are different kinds of information.","Verify a candidate pattern against all terms.","A finite list can admit more than one continuation."]
},
"reasoning/rx-series-lab/advanced-squares-cubes-series-r2": {
 key:"reasoning/rx-series-lab/advanced-squares-cubes-series-r2",
 objectives:["Test indexed square and cube expressions against every term.","Use first and second differences to check a quadratic candidate.","Explain why matching a short series does not prove a unique continuation."],
 whyItMatters:"Similar-looking sequences can come from different rules. Labelling the index and checking each term is more reliable than spotting one familiar square.",
 foundation:"A square is n²=n×n and a cube is n³=n×n×n. Review the basic square/cube and difference lessons first. The index n must be stated: it need not start at 1. A proposed continuation is conditional on the chosen rule unless the problem fixes it.",
 steps:[{h:"1 · Label the index",body:"Consider 6, 12, 20, 30, 42. With n=2,3,4,5,6, the candidate formula n(n+1)=n²+n gives 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42. The next indexed value at n=7 is 7×8=56."},{h:"2 · Check differences",body:"The consecutive differences are 6,8,10,12. Their differences are 2,2,2. Under a rule that continues this difference growth, the next difference is 14 and the next value is 42+14=56. This agrees with the indexed formula but does not exclude other fitting formulas."},{h:"3 · Cubes with an adjustment",body:"For n=1,2,3,4, the expression n³−n gives 0,6,24,60. At n=5 it gives 125−5=120. Check every term; n³−n=(n−1)n(n+1) is a useful equivalent product."},{h:"4 · Distinguish rules",body:"The list 1,4,9 can follow n² for n=1,2,3, leading to 16. But the alternative n²+(n−1)(n−2)(n−3) agrees at n=1,2,3 and gives 22 at n=4. A finite list alone does not logically force 16."},{h:"5 · Explain and check",body:"Explain your index, formula and substitution for all given terms; check the requested index rather than merely the next number. Try differences as a cross-check, not as proof of uniqueness. If a named rule or exam options constrain the question, state those constraints."}],
 visual:{title:"Indexed product and differences",head:["Index n","2","3","4","5","6","7"],rows:[["n(n+1)","6","12","20","30","42","56"],["Difference from previous","—","6","8","10","12","14"]],note:"The n(n+1) rule fits the given terms; 56 is conditional on continuing that rule."},
 examples:[{title:"Adjacent product",steps:["At n=2…6, n(n+1) gives 6,12,20,30,42.","At n=7, compute 7×8."],answer:"56 under the stated rule"},{title:"Cube minus index",steps:["At n=5, n³−n=125−5.","Check the earlier indexed terms 0,6,24,60."],answer:"120"},{title:"Alternative rule",steps:["n² and n²+(n−1)(n−2)(n−3) agree for n=1,2,3.","At n=4 they give 16 and 22."],answer:"The list alone is underdetermined"}],
 checks:[{q:"For n=4, what is n²+n?",options:["16","18","20","24"],answer:2,why:"4²+4=16+4=20."},{q:"Under n(n+1) for n=2,3,4,5,6, what is the next term at n=7?",options:["48","49","56","64"],answer:2,why:"7×8=56."},{q:"Differences are 6,8,10,12. If they continue increasing by 2, the next difference is:",options:["12","13","14","16"],answer:2,why:"12+2=14."},{q:"Under n³−n, what is the value at n=5?",options:["100","120","125","130"],answer:1,why:"5³−5=125−5=120."},{q:"For 1,4,9 at n=1,2,3, which statement is justified without further constraints?",options:["16 is the only mathematically possible next value","A square rule fits, but other rules can give another next value","The terms cannot be squares","The next value must be negative"],answer:1,why:"n² fits, but n²+(n−1)(n−2)(n−3) fits too and gives 22 at n=4."},{q:"In the rule n(n+1), which input produces 30?",options:["n=4","n=5","n=6","n=7"],answer:1,why:"5×6=30; the index is not the term value itself."}],
 misconceptions:["Starting the index at 1 without testing the first term.","Taking a constant second difference as proof that no other rule fits.","Confusing a cube with a square or omitting the adjustment.","Applying an index to the wrong position."],
 memory:"Label indices → calculate each candidate → cross-check differences → state the rule and its limits.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Power series are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Record the index as well as each power expression.","First and second differences can support a candidate rule.","A finite list can fit multiple rules with different next terms."]
},
"reasoning/rx-series-lab/alternating-operations-series-r3": {
 key:"reasoning/rx-series-lab/alternating-operations-series-r3",
 objectives:["Trace a stated cycle of operations in the correct order.","Distinguish alternating operations from interleaved position tracks.","Verify every transition and recognise ambiguous continuations."],
 whyItMatters:"A series may switch operations on consecutive transitions. Track the operation used last so you do not repeat the wrong step.",
 foundation:"Operations act on the preceding term. A two-operation cycle A then B means use A on transitions 1→2, 3→4, … and B on 2→3, 4→5, … . This is different from simply splitting odd- and even-position terms, although a two-step cycle also induces subsequences.",
 steps:[{h:"1 · Trace the cycle",body:"Start at 2 and repeat +1, then ×2: 2→3 (+1)→6 (×2)→7 (+1)→14 (×2). The next operation is +1, so the next value under that rule is 15."},{h:"2 · Separate transitions from positions",body:"For 2,3,6,7,14,15, odd-position terms are 2,6,14 and even-position terms are 3,7,15. Each subsequence follows x→2x+2 in this particular example. That derived rule is not the same as assuming every interleaved series uses an alternating-operation cycle."},{h:"3 · Another order",body:"Start at 3 and repeat ×2, then −1: 3→6→5→10→9. The next operation is ×2, giving 18. Swapping operation order changes the values; label the arrows rather than relying on the parity of the value."},{h:"4 · Check a misleading candidate",body:"For 2,5,11,23,47, the single repeated rule ×2+1 fits each transition: 2→5→11→23→47. Growth alone does not prove operations alternate. A short list can fit additional rules; the next term 95 is conditional on continuing ×2+1."},{h:"5 · Explain the next move",body:"Explain which operation belongs to each transition, verify the entire list, and mark which operation comes next. If a cycle is not stated and different rules fit with different next values, acknowledge the ambiguity instead of claiming a forced answer."}],
 visual:{title:"Trace operations on arrows, not terms",head:["Transition","2→3","3→6","6→7","7→14","14→15"],rows:[["Operation","+1","×2","+1","×2","+1"],["Cycle position","A","B","A","B","A"]],note:"The next operation after 7→14 is +1 under this stated cycle."},
 examples:[{title:"Add then multiply",steps:["2→3→6→7→14 uses +1, ×2 repeatedly.","The next step is +1."],answer:"15"},{title:"Multiply then subtract",steps:["3→6→5→10→9 uses ×2, −1 repeatedly.","The next step is ×2."],answer:"18"},{title:"Single rule alternative",steps:["2→5→11→23→47 uses ×2+1 every time.","47×2+1=95."],answer:"95 under ×2+1"}],
 checks:[{q:"Starting at 2, repeat +1 then ×2. What is the second term?",options:["3","4","5","6"],answer:0,why:"The first transition is 2+1=3."},{q:"Under that cycle, what follows 2,3,6,7,14?",options:["15","16","28","29"],answer:0,why:"The last transition was ×2, so the next is +1: 14+1=15."},{q:"Starting at 3, repeat ×2 then −1. What follows 3,6,5,10,9?",options:["8","10","18","20"],answer:2,why:"The next operation after −1 is ×2: 9×2=18."},{q:"Which single repeated rule fits 2,5,11,23,47?",options:["+3","×2+1","×3","−1"],answer:1,why:"Each term multiplied by 2 then increased by 1 produces the next."},{q:"The rule for the odd-position subsequence of 2,3,6,7,14,15 is:",options:["+1","×2","×2+2","−1"],answer:2,why:"Odd positions 2,6,14 obey 2×2+2=6 and 6×2+2=14."},{q:"Two different rules fit all given terms but predict different next terms. What is justified?",options:["Only the shorter rule is logically possible","The list alone does not uniquely determine the next term","The first term must be wrong","The rules must agree on the next term"],answer:1,why:"Two valid fitting rules with different predictions show underdetermination."}],
 misconceptions:["Switching operations based on whether the value is odd or even rather than the transition number.","Mixing the operation order.","Assuming interleaving and alternating operations are identical methods.","Declaring a candidate rule uniquely forced by a finite list."],
 memory:"Label arrows → verify each transition → identify the next cycle step → check ambiguity.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Alternating operations are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A two-step cycle alternates on transitions.","Operation order matters.","A fitting finite-series rule is a candidate unless sufficient constraints fix it."]
},
"reasoning/rx-series-lab/letter-number-group-series-a1z-b2y-r4": {
 key:"reasoning/rx-series-lab/letter-number-group-series-a1z-b2y-r4",
 objectives:["Split a mixed group into separately labelled letter and number tracks.","Translate letters to positions and apply a stated wrap or no-wrap convention.","Verify each component and explain when multiple continuation rules fit."],
 whyItMatters:"A mixed group has several moving parts. A table makes each proposed track visible and stops a correct first letter from disguising an incorrect number or last letter.",
 foundation:"Use A=1, B=2, …, Z=26. In these examples letters do not wrap past Z unless a rule explicitly says so. A group has a first letter, a number and a last letter; the number may be an independent track, not necessarily a function of the letters.",
 steps:[{h:"1 · Make tracks",body:"Consider A1Z, C4X, F9U. The first-letter positions are 1,3,6; the numbers are 1,4,9; the final-letter positions are 26,24,21. Keep all three tracks aligned by group."},{h:"2 · Test candidate rules",body:"First positions increase by 2 then 3; suppose the next increase is 4: 6+4=10=J. Last positions decrease by 2 then 3; suppose the next decrease is 4: 21−4=17=Q. The numbers are 1²,2²,3²; the next square is 4²=16. Under these three candidate rules the next group is J16Q."},{h:"3 · Cross-check",body:"The first and last letter positions sum to 27 in every given group: 1+26, 3+24, 6+21. For the candidate J16Q, 10+17=27 as well. This supports the opposite-letter relation but does not independently determine the number 16."},{h:"4 · Respect boundaries",body:"If a candidate rule reaches position 27, it is outside A–Z under this lesson's no-wrap convention. Only convert 27 to A if the question explicitly defines cyclic wrap. For a puzzle with insufficient restrictions, another track rule can agree with all given groups yet predict a different next group."},{h:"5 · Explain and verify",body:"Explain every track, each index and each given transition. Verify the proposed number as well as both letters. A second fitting rule with a different next group demonstrates non-uniqueness; report the continuation as conditional on the chosen rules."}],
 visual:{title:"Three aligned tracks for A1Z, C4X, F9U",head:["Group","1","2","3","Candidate 4"],rows:[["First letter position","1 (A)","3 (C)","6 (F)","10 (J)"],["Number","1²=1","2²=4","3²=9","4²=16"],["Last letter position","26 (Z)","24 (X)","21 (U)","17 (Q)"]],note:"The increments and squares are a candidate pattern, not proof that no other pattern fits."},
 examples:[{title:"First track",steps:["A,C,F give 1,3,6, with increments +2,+3.","Continue with +4 to get 10=J."],answer:"J under that rule"},{title:"Number track",steps:["The numbers 1,4,9 are 1²,2²,3².","Use 4² for the next position."],answer:"16 under the square rule"},{title:"Last track",steps:["Z,X,U give 26,24,21, decreasing by 2 then 3.","Subtract 4 to get 17=Q."],answer:"Q under that rule"}],
 checks:[{q:"What is the alphabet position of F?",options:["4","5","6","7"],answer:2,why:"Counting A=1 gives F=6."},{q:"Continue positions 1,3,6 by adding 2, then 3, then 4. Which letter is next?",options:["H","I","J","K"],answer:2,why:"6+4=10, and J is the tenth letter."},{q:"Under the square-number rule, what follows 1,4,9?",options:["12","15","16","18"],answer:2,why:"1²,2²,3² are followed by 4²=16."},{q:"Continue last-letter positions 26,24,21 by subtracting 2, then 3, then 4. What is next?",options:["Q","R","S","T"],answer:0,why:"21−4=17, which is Q."},{q:"Under all three candidate rules for A1Z, C4X, F9U, what is the next group?",options:["J16Q","J16R","I16Q","J15Q"],answer:0,why:"The three predicted components are J, 16 and Q."},{q:"A letter rule reaches position 27 but the question does not permit wrap. What should you conclude?",options:["It must be A","The candidate runs outside A–Z under no-wrap","It must be Z","It proves the entire series unique"],answer:1,why:"Without a stated cyclic rule, 27 is not an A–Z position."}],
 misconceptions:["Solving one component and guessing the rest.","Assuming the middle number is always a sum of the letters.","Wrapping past Z without an explicit cyclic rule.","Treating a fitted pattern as mathematically unique."],
 memory:"Split tracks → convert letters → test every transition → recombine → state the rule and boundaries.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Mixed groups are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Keep the three tracks aligned by position.","Use explicit alphabet boundaries and verify each component.","A candidate rule can fit without being unique."]
},
"reasoning/rx-series-lab/wrong-term-marathon-mixed-families-r6": {
 key:"reasoning/rx-series-lab/wrong-term-marathon-mixed-families-r6",
 objectives:["Compare a printed list to an explicitly stated target rule.","Test every position, including terms on both sides of a suspected error.","Distinguish a single mismatch under a given rule from ambiguity when the rule is unstated."],
 whyItMatters:"A wrong-term question is only as reliable as its rule. Checking the whole intended pattern prevents a local arithmetic error from becoming a false accusation.",
 foundation:"Here the target rule and starting value are stated in each worked example. A mismatch means the printed term differs from the value at the same position in the target sequence. A one-error condition is an assumption only when given; without a fixed rule, several reconstructions may be possible.",
 steps:[{h:"1 · Generate the target",body:"Starting at 5, repeat ×2 then ×3: target values are 5,10,30,60,180. Compare with the printed list 5,10,30,90,180. Only position 4 differs; the target value there is 60, so printed 90 is the mismatch under this rule."},{h:"2 · Verify beyond the mismatch",body:"Do not multiply the wrong printed 90 by 3 to produce a supposed target for position 5. The target sequence is generated from the stated rule and target value 60, giving 180. Check both the previous and following target positions."},{h:"3 · Difference rule",body:"For a target starting at 2 and increasing by 3 each time, the target is 2,5,8,11,14. The printed list 2,5,9,11,14 differs only at position 3: 9 should be 8."},{h:"4 · No single mismatch guarantee",body:"Under that same target rule, the printed list 2,5,9,12,14 has two mismatches: positions 3 and 4. A claim that every series must contain exactly one wrong term is not a mathematical rule; check what the question actually states."},{h:"5 · Explain evidence and ambiguity",body:"Explain the starting value, rule, target terms and position-by-position comparison. If the rule is not specified, different plausible rules may yield different alleged errors; a particular pattern should be presented as a candidate rather than a uniquely proven diagnosis. No PYQ claim is implied."}],
 visual:{title:"Printed terms versus a stated target rule",head:["Position","1","2","3","4","5"],rows:[["Target: start 5, ×2 then ×3","5","10","30","60","180"],["Printed list","5","10","30","90","180"],["Comparison","match","match","match","mismatch","match"]],note:"The target rule starts from 5 and is applied to the target sequence, not to a suspected erroneous printed value."},
 examples:[{title:"Alternating target",steps:["Generate 5,10,30,60,180 under ×2 then ×3.","Compare 5,10,30,90,180 position by position."],answer:"90 is the mismatch; target 60"},{title:"Constant difference",steps:["Start 2 and add 3: 2,5,8,11,14.","Compare printed 2,5,9,11,14."],answer:"9 is the mismatch; target 8"},{title:"Two mismatches",steps:["Target remains 2,5,8,11,14.","Printed 2,5,9,12,14 differs at positions 3 and 4."],answer:"Two mismatches, not one"}],
 checks:[{q:"Start 5 and repeat ×2, then ×3. What is the fourth target term?",options:["30","60","90","180"],answer:1,why:"The target is 5→10→30→60."},{q:"Against target 5,10,30,60,180, which term mismatches printed 5,10,30,90,180?",options:["10","30","90","180"],answer:2,why:"Only position 4 differs: printed 90 instead of target 60."},{q:"Under the same target, what is the correct fifth term?",options:["90","180","270","360"],answer:1,why:"The fourth target 60 multiplied by 3 gives 180."},{q:"Start 2 and add 3 repeatedly. Which term mismatches printed 2,5,9,11,14?",options:["2","5","9","14"],answer:2,why:"The target is 2,5,8,11,14; position 3 should be 8."},{q:"Under that +3 target, how many mismatches are in printed 2,5,9,12,14?",options:["0","1","2","3"],answer:2,why:"Positions 3 and 4 should be 8 and 11, not 9 and 12."},{q:"If no target rule is stated and two fitting reconstructions identify different errors, what is justified?",options:["Exactly one wrong term is guaranteed","The diagnosis is not unique without further constraints","The first candidate is proven","Ignore the second reconstruction"],answer:1,why:"Different admissible reconstructions show that the unstated rule does not uniquely fix the diagnosis."}],
 misconceptions:["Propagating a suspected wrong printed value to generate later target values.","Assuming one wrong term even when no such condition is given.","Checking only one neighbour rather than the full target.","Presenting a guessed pattern as a uniquely proven rule."],
 memory:"State target rule → generate target independently → compare every position → report all mismatches and assumptions.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Wrong-term analysis is an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A mismatch is relative to an explicit target sequence.","Check every position, including those after the suspected error.","One wrong term is a condition, not an unconditional law."]
},
"reasoning/rx-analogy-class/word-analogy-relation-families-r1": {
 key:"reasoning/rx-analogy-class/word-analogy-relation-families-r1",
 objectives:["Describe the relation between a pair in a directional sentence.","Apply the same relation and direction to a new pair.","Recognise that words can have more than one relationship and use stated context."],
 whyItMatters:"Words that belong to the same topic are not automatically analogous. The link and its direction are what must transfer.",
 foundation:"Read A:B :: C:D as ‘A relates to B in the way C relates to D’. This is a comparison of relations, not an assertion that A equals C. In examples the relationship to apply is explicitly stated so that a word with multiple uses does not create an unintended answer.",
 steps:[{h:"1 · Make a bridge sentence",body:"Under the worker-to-workplace relation, Doctor:Hospital :: Teacher:School: a doctor works in a hospital, and a teacher works in a school. This is a possible relationship, not a claim that every doctor or teacher works only in that place."},{h:"2 · Keep the direction",body:"Wheel:Car :: Page:Book uses part-to-whole: a wheel is a part of a car and a page is part of a book. Book:Page reverses the direction; both words are related, but the relation is whole-to-part."},{h:"3 · Match the kind of link",body:"For a specified tool-to-use relation, Pen:Writing :: Broom:Sweeping. The tools differ, but each is commonly used for the action following it. A tool can have multiple uses, so a question needs context or sufficiently discriminating options."},{h:"4 · Test all options",body:"Suppose the stated rule is worker-to-workplace and the second worker is teacher. Among School, Pencil, Lesson and Student, School is a workplace; the others are related to teaching but do not express the same worker-to-workplace relation. Check whether another option could also be a workplace before declaring uniqueness."},{h:"5 · Explain and qualify",body:"Explain your bridge sentence for both pairs and show why its order is preserved. If two options genuinely fit the stated relationship equally and no further constraint decides, report ambiguity instead of claiming a uniquely forced answer."}],
 visual:{title:"Bridge the relation in the same direction",head:["Pair","Bridge","Direction"],rows:[["Wheel : Car","Wheel is part of car","Part → whole"],["Page : Book","Page is part of book","Part → whole"],["Book : Page","Book has page as a part","Whole → part"]],note:"Relationships are context-dependent; these examples state the intended relation."},
 examples:[{title:"Worker and workplace",steps:["Doctor works in a hospital.","Teacher works in a school."],answer:"Doctor:Hospital :: Teacher:School"},{title:"Part and whole",steps:["A wheel is a part of a car.","A page is a part of a book."],answer:"Wheel:Car :: Page:Book"},{title:"Tool and use",steps:["A pen is commonly used for writing.","A broom is commonly used for sweeping."],answer:"Pen:Writing :: Broom:Sweeping"}],
 checks:[{q:"Under worker-to-workplace, Doctor:Hospital :: Teacher:?",options:["School","Pencil","Lesson","Student"],answer:0,why:"A school is a workplace for a teacher, matching worker-to-workplace."},{q:"Under part-to-whole, Wheel:Car :: Page:?",options:["Ink","Book","Reader","Author"],answer:1,why:"A wheel is part of a car; a page is part of a book."},{q:"Which pair reverses the direction of Page:Book?",options:["Wheel:Car","Book:Page","Pen:Writing","Doctor:Hospital"],answer:1,why:"Page:Book is part-to-whole; Book:Page is whole-to-part."},{q:"Under tool-to-common-use, Pen:Writing :: Broom:?",options:["Sweeping","Classroom","Handle","Carpenter"],answer:0,why:"A broom is commonly used for sweeping, as a pen is for writing."},{q:"Two options both satisfy the stated bridge equally and no other rule distinguishes them. What is justified?",options:["The first is necessarily correct","The question is ambiguous under those clues","The second is necessarily wrong","Words cannot have multiple uses"],answer:1,why:"Two equally fitting answers prevent a unique conclusion without further constraints."},{q:"In Wheel:Car :: Page:Book, what is being matched?",options:["Wheel equals page","Car equals book","Part-to-whole direction","Both pairs contain the same material"],answer:2,why:"Each first item is a part of the corresponding second item."}],
 misconceptions:["Choosing an associated word without naming the relationship.","Reversing the direction between the two pairs.","Assuming all members of a profession work at only one place.","Claiming uniqueness when multiple options fit the stated bridge."],
 memory:"Name the bridge → preserve direction → test every candidate → state any ambiguity.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Word analogy is an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Analogy compares relations, not just topics.","Preserve the relation's direction.","Context and answer options may matter when words have several links."]
},
"reasoning/rx-analogy-class/number-letter-analogy-r2": {
 key:"reasoning/rx-analogy-class/number-letter-analogy-r2",
 objectives:["Apply an explicitly stated numerical operation consistently to both pairs.","Translate letter analogies to alphabet positions with stated boundary rules.","Explain why one example pair alone may not determine a unique operation."],
 whyItMatters:"A single number pair can support many operations. Verifying a stated rule—and recognising when a rule is only a candidate—avoids confident but unsupported answers.",
 foundation:"For letters use A=1 through Z=26. The examples state whether wrapping is allowed; in the no-wrap cases all resulting positions must remain in 1–26. In A:B :: C:D apply the same directed operation from A to B and from C to D.",
 steps:[{h:"1 · Test a numerical rule",body:"Under the rule f(x)=x²+1, 8 maps to 8²+1=65. Apply the same rule to 11: 11²+1=122. Thus 8:65 :: 11:122 under that rule."},{h:"2 · Show an alternative",body:"The rule g(x)=x+57 also maps 8 to 65, but maps 11 to 68. Therefore the single pair 8:65 does not by itself force 122. Additional examples, a specified rule or sufficiently discriminating conditions are needed to support a unique answer."},{h:"3 · Shift letters",body:"Under a +2 position shift without wrap, C maps to E (3→5). Apply the same shift to G (7→9): G maps to I. The pairs C:E :: G:I preserve direction and step size."},{h:"4 · Apply a group shift",body:"Under +6 to every letter with no wrap, ACE maps to GIK: A→G, C→I, E→K. Under the same rule BDF maps to HJL. Check all three characters; do not confuse the +2 spacing within a group with the +6 shift between groups."},{h:"5 · Explain and test",body:"Explain the rule, compute both members of each pair and verify alphabet boundaries. If a shift crosses Z without a specified wrap convention, no A–Z answer is established. For a single numerical pair, show a different fitting rule before asserting that a continuation is unique."}],
 visual:{title:"Two rules that fit the same first pair",head:["Candidate rule","8 maps to","11 maps to"],rows:[["x²+1","65","122"],["x+57","65","68"]],note:"Both rules fit 8:65, so this pair alone does not determine the answer for 11."},
 examples:[{title:"Square plus one",steps:["8²+1=65.","11²+1=121+1=122."],answer:"122 under x²+1"},{title:"Letter shift",steps:["C=3 and E=5: +2.","G=7; 7+2=9=I."],answer:"G:I under +2"},{title:"Shift a group",steps:["Apply +6 to B, D and F individually.","Positions 2,4,6 become 8,10,12."],answer:"HJL"}],
 checks:[{q:"Under f(x)=x²+1, what is f(11)?",options:["111","120","122","132"],answer:2,why:"11²+1=121+1=122."},{q:"Which other rule also maps 8 to 65?",options:["x+57","x+56","2x+1","x²"],answer:0,why:"8+57=65."},{q:"What does x+57 map 11 to?",options:["65","68","122","132"],answer:1,why:"11+57=68; one pair does not distinguish the two rules."},{q:"Under a +2 letter-position shift, C:E :: G:?",options:["H","I","J","K"],answer:1,why:"G=7 and 7+2=9=I."},{q:"Under +6 per letter without wrap, BDF maps to:",options:["GIK","HJL","IKM","JLN"],answer:1,why:"B→H, D→J and F→L."},{q:"If a no-wrap shift maps Z beyond position 26, what follows?",options:["Wrap automatically to A","The proposed result lies outside A–Z","The result is always Z","The rule is uniquely established"],answer:1,why:"A wrap is not permitted without an explicit cyclic convention."}],
 misconceptions:["Treating a single fitting operation as uniquely forced.","Using different operations for the given and target pairs.","Confusing group-internal spacing with the shift between groups.","Wrapping past Z when no wrap rule is given."],
 memory:"State or propose the rule → verify the first pair → apply identically → check boundaries and alternatives.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability, general mental ability and Class X basic numeracy: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Numeric and letter analogy are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Apply the same directional operation to both pairs.","One example pair can fit several operations.","Check every character and the stated alphabet convention."]
},
"reasoning/rx-analogy-class/odd-one-out-classification-discipline-r3": {
 key:"reasoning/rx-analogy-class/odd-one-out-classification-discipline-r3",
 objectives:["Apply a clearly stated property to each item, including the proposed exception.","Use counterexamples to distinguish an invalid classification from an alternative valid one.","Explain why an unstated category can leave an odd-one-out question ambiguous."],
 whyItMatters:"An item can be different in many ways. A fair classification states or justifies the property and tests the entire set, rather than inventing a rule after choosing an answer.",
 foundation:"For these exercises a stated property defines the group: exactly one listed item must fail it. An integer is even if divisible by 2; a prime is an integer greater than 1 with exactly two positive divisors, 1 and itself. These are different properties.",
 steps:[{h:"1 · State a property",body:"In 2, 4, 6, 9, 10, use the stated property ‘even integer’. Check all five: 2,4,6,10 are even and 9 is odd. Therefore 9 is the sole exception under this property."},{h:"2 · Check each item",body:"For 2,3,5,7,9, under ‘prime integer’, the first four are prime and 9=3×3 is not. The exception is 9. The number 2 is prime even though it is even: being even does not by itself disqualify an integer from being prime."},{h:"3 · Compare alternative properties",body:"Consider 2,3,5,9 with no specified property. Under ‘prime’, 9 is the only exception. Under ‘odd’, 2 is the only exception. Both properties group three items and exclude one, so the list alone does not logically specify a unique odd one out."},{h:"4 · Reject partial checks",body:"A property grouping only two out of five does not meet a given instruction that four must share it. List yes/no against each item. A property that happens to isolate one item is a candidate, but without context it may not be the only reasonable property."},{h:"5 · Explain and verify",body:"Explain the stated category, provide a reason for each included item and a reason the exception fails. If competing properties each produce different sole exceptions and no clue prefers either, report ambiguity rather than claiming a forced answer."}],
 visual:{title:"Test every item against the property",head:["Item","2","3","5","9"],rows:[["Prime?","Yes","Yes","Yes","No"],["Odd?","No","Yes","Yes","Yes"]],note:"Without a stated property, prime selects 9 while odd selects 2; both classify three of these four."},
 examples:[{title:"Even integers",steps:["Check 2,4,6,9,10 for divisibility by 2.","Only 9 is not even."],answer:"9 under the even property"},{title:"Prime integers",steps:["2,3,5,7 are prime; 9=3×3.","Only 9 fails the stated property."],answer:"9 under the prime property"},{title:"Ambiguous list",steps:["For 2,3,5,9, prime excludes 9.","Odd excludes 2; neither property is given priority."],answer:"Not unique without a property"}],
 checks:[{q:"Under ‘even integer’, which is the only exception in 2,4,6,9,10?",options:["2","4","9","10"],answer:2,why:"9 is not divisible by 2; the other four are."},{q:"Under ‘prime integer’, which is the only exception in 2,3,5,7,9?",options:["2","3","7","9"],answer:3,why:"9=3×3 and is composite; the other numbers are prime."},{q:"Is 2 prime?",options:["Yes","No, because it is even","Only when grouped with 9","It is neither integer nor prime"],answer:0,why:"2 has exactly two positive divisors, 1 and 2."},{q:"For 2,3,5,9 with no stated property, which pair of exceptions can arise from the properties prime and odd respectively?",options:["9 and 2","2 and 9","5 and 3","9 and 5"],answer:0,why:"Prime excludes 9; odd excludes 2."},{q:"A question requires four of five items to satisfy a property. A candidate property fits only two. What follows?",options:["It satisfies the instruction","It does not satisfy the instruction","It proves all five fit","It fixes the answer without checking"],answer:1,why:"The stated requirement is four fitting items, not two."},{q:"Two properties each group all but a different one of the options, with no preference specified. What should be concluded?",options:["The first property is logically forced","The question is ambiguous without further context","Both exceptions are identical","The items are not numbers"],answer:1,why:"Different valid classifications give different answers; extra context is needed."}],
 misconceptions:["Declaring a property without checking all options.","Assuming 2 is not prime because it is even.","Confusing a plausible category with a uniquely stated one.","Using a property that fails the required number of items."],
 memory:"State property → test every item → count matches → check competing properties.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Classification is an editorial application, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A valid exception fails the stated property while the others satisfy it.","Two different legitimate properties can make an unstated classification ambiguous.","Always test the whole list."]
},
"reasoning/rx-syllogism/statements-conclusions-assumptions-r3": {
 key:"reasoning/rx-syllogism/statements-conclusions-assumptions-r3",
 objectives:["Test whether a conclusion must follow in every case consistent with stated facts.","Use a counterexample to show that a stronger conclusion is not forced.","Distinguish a formal conclusion from a context-dependent pragmatic assumption."],
 whyItMatters:"A plausible idea and a logically forced conclusion are not the same. Constructing an alternative consistent case shows exactly what the statement does—and does not—establish.",
 foundation:"Treat the stated premises as true for the exercise, even if you know nothing about the real world. A conclusion follows deductively if it holds in every case satisfying the premises. ‘Some’ means at least one; ‘all’ alone does not assert that its subject category exists.",
 steps:[{h:"1 · Read only the facts",body:"Suppose all red cards are marked, and card P is red. P must be marked. The conclusion follows by applying the universal statement to the explicitly existing card P."},{h:"2 · Build a counterexample",body:"From ‘all red cards are marked’ alone, ‘all marked cards are red’ does not follow. A blue marked card is consistent with the premise and makes the proposed conclusion false. Likewise, the universal statement alone permits there to be no red cards, so it does not establish that some red card exists."},{h:"3 · Some versus all",body:"If some applicants are graduates, at least one applicant is a graduate. This does not establish that every applicant is a graduate: a case with one graduate applicant and one non-graduate applicant satisfies the premise and rejects the stronger conclusion."},{h:"4 · Assumptions and context",body:"In a practical argument, an unstated premise may be needed for a particular intended inference. For example: ‘The library closes at 5; we can return the book in person at 4.’ The inference that returning at 4 is possible additionally needs conditions such as the library being open then and access being available. The closing time alone does not formally establish those conditions."},{h:"5 · Explain the test",body:"Explain a forced conclusion by linking each premise; to reject a proposed conclusion, describe a case where every premise holds but the conclusion fails. Negating a proposed assumption can help test whether an argument relies on it, but a conversational advice statement does not logically prove that its advice is possible, useful or successful. Judge pragmatic assumptions using the question's context and conventions."}],
 visual:{title:"Must-follow versus possible counterexample",head:["Premise","Proposed conclusion","Test"],rows:[["All red cards marked; P red","P marked","Must follow"],["All red cards marked","All marked cards red","Blue marked card is a counterexample"],["Some applicants graduates","All applicants graduates","One graduate and one non-graduate can coexist"]],note:"Counterexamples must satisfy every premise and make the proposed conclusion false."},
 examples:[{title:"Forced conclusion",steps:["Every red card is marked.","P is explicitly a red card."],answer:"P is marked"},{title:"Converse fails",steps:["All red cards are marked.","A blue card can also be marked without breaking that premise."],answer:"All marked cards are red does not follow"},{title:"Insufficient time information",steps:["A library closes at 5.","This does not tell us its opening time or whether a visitor can enter at 4."],answer:"Opening at 4 is not logically guaranteed"}],
 checks:[{q:"All red cards are marked; P is red. What must follow?",options:["P is marked","P is blue","All marked cards are red","No card is marked"],answer:0,why:"Apply the universal premise to the stated red card P."},{q:"All red cards are marked. Does ‘all marked cards are red’ necessarily follow?",options:["Yes","No","Only if P is red","Only if no blue card exists"],answer:1,why:"A blue marked card can exist without violating the premise."},{q:"All red cards are marked, with no existence information. Must a red card exist?",options:["Yes","No","Only if all cards are blue","Yes, because ‘all’ means ‘some’"],answer:1,why:"The premise is compatible with an empty set of red cards."},{q:"Some applicants are graduates. Which must follow?",options:["At least one applicant is a graduate","All applicants are graduates","No applicant is a graduate","Every graduate is an applicant"],answer:0,why:"‘Some’ asserts at least one overlapping applicant and graduate."},{q:"A library closes at 5. Does this fact alone prove it is open at 4?",options:["Yes","No","Only if it is a library","Yes, by definition of closing"],answer:1,why:"The statement does not specify opening hours or access at 4."},{q:"What is a valid way to show that a conclusion is not deductively forced?",options:["Repeat the conclusion louder","Give a case satisfying all premises but falsifying the conclusion","Add an unstated premise","Show the conclusion is plausible"],answer:1,why:"A single consistent counterexample disproves deductive entailment."}],
 misconceptions:["Affirming the converse: all A are B therefore all B are A.","Inferring existence from a universal statement alone.","Treating an assumption that makes an argument useful as a logically proven fact.","Rejecting a conclusion solely because it sounds unusual rather than testing premises."],
 memory:"List premises → test the proposed conclusion → seek a consistent counterexample → separate pragmatic assumptions.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Conclusions and assumptions are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["A deductive conclusion holds in every case satisfying the premises.","A consistent counterexample disproves a must-follow claim.","Pragmatic assumptions require context and are not automatically proven facts."]
},
"reasoning/rx-syllogism/cause-effect-course-of-action-arguments-r4": {
 key:"reasoning/rx-syllogism/cause-effect-course-of-action-arguments-r4",
 objectives:["Separate a reported association from a demonstrated causal relationship.","Compare actions against explicitly stated objectives and constraints.","Explain why relevance and evidence matter when evaluating an argument."],
 whyItMatters:"An appealing explanation or drastic action may go beyond the evidence. Separate what is known, what is hypothesised and what would help decide.",
 foundation:"Treat each case below as hypothetical; no local event, official policy or exam answer is asserted. A cause is something whose change can contribute to an effect; seeing two events together, or seeing one before the other, does not by itself establish causation.",
 steps:[{h:"1 · Observe before explaining",body:"Suppose two streets report flooding after rain. A chart also says both had blocked drains. The facts are compatible with blocked drains contributing, but do not by themselves prove they caused all flooding: rainfall intensity and road levels might differ. Treat the causal link as a hypothesis until supported by appropriate evidence."},{h:"2 · Consider alternatives",body:"If ice-cream sales and fan use rise on hot days, heat could contribute to both. The observation does not prove that buying ice cream causes fan use or vice versa. Timing and a plausible mechanism are useful questions, not proof on their own."},{h:"3 · Evaluate an action under conditions",body:"Hypothetical objective: reduce obstruction in drains before rain. The case states that the local team has authority, equipment and a safe maintenance plan. ‘Inspect and clear obstructed drains’ directly addresses that objective under these stated conditions. ‘Punish all residents without evidence’ is not justified by the information given."},{h:"4 · Compare an argument",body:"For the same case, an argument that links a proposed inspection to finding blockages addresses the objective. It is still necessary to check its factual premises and feasibility. An emotional tone alone neither proves an argument false nor establishes its strength; judge the actual reasons and evidence."},{h:"5 · Explain limits",body:"Explain which facts support a claim, identify alternative causes, and name the objective and constraints used to assess an action. A proposed action can be sensible given stated assumptions without being guaranteed effective in every real setting. More evidence may change the choice."}],
 visual:{title:"Observation, explanation and decision",head:["Stage","Example","What it establishes"],rows:[["Observation","Flooding and blocked drains reported together","Co-occurrence only"],["Hypothesis","Blockages may contribute","Candidate cause requiring evidence"],["Conditional action","Inspect and clear, with authority and safe plan","Addresses the stated objective under those conditions"]],note:"The example is hypothetical; the action is not an official recommendation or a guarantee."},
 examples:[{title:"Common cause",steps:["Fan use and ice-cream sales increase on hot days.","Heat could affect both, so their association does not prove either causes the other."],answer:"A common cause is possible"},{title:"Action under stated conditions",steps:["Objective: reduce drain obstruction; authority and safe equipment are stated.","Inspecting and clearing addresses the specified obstruction."],answer:"A conditionally relevant action"},{title:"Evidence boundary",steps:["Flooding and blockages are reported together.","Other factors might affect flooding too."],answer:"A possible cause, not a proven sole cause"}],
 checks:[{q:"Fan use and ice-cream sales both rise on hot days. What must follow from this association alone?",options:["Ice cream causes fan use","Fans cause ice-cream sales","Neither direction of causation is established","Heat cannot affect both"],answer:2,why:"A common factor such as heat could influence both; association alone does not establish either causal direction."},{q:"Flooding occurs after rain. Does temporal order alone prove the rain was the only cause?",options:["Yes","No","Only if flooding happened later","Yes, by definition"],answer:1,why:"Other contributing factors may exist; timing alone does not establish a sole cause."},{q:"With the stated objective of removing blocked drains and stated authority and safe equipment, which action directly addresses it?",options:["Inspect and clear blocked drains","Punish everyone without evidence","Assume all flooding has one cause","Ignore blockages forever"],answer:0,why:"The proposed maintenance directly addresses the specified obstruction under the given conditions."},{q:"If an action sounds relevant but its feasibility is not stated, what is prudent?",options:["Assume it is always feasible","Check the required authority and resources","Call it proven effective","Ignore the stated objective"],answer:1,why:"Relevance alone does not establish implementation feasibility."},{q:"What does an emotional tone alone establish about an argument?",options:["It is certainly false","It is certainly strong","Neither truth nor strength is established by tone alone","All factual premises are true"],answer:2,why:"Evaluate the reasons, relevance and supporting evidence rather than judging by tone alone."},{q:"Which statement best distinguishes a hypothesis from a demonstrated conclusion?",options:["A hypothesis is a candidate explanation to test","A hypothesis is automatically proven","Every observation has one known cause","An action makes an unsupported cause certain"],answer:0,why:"A candidate causal explanation needs appropriate supporting evidence and consideration of alternatives."}],
 misconceptions:["Treating association or sequence as conclusive causation.","Assuming there is exactly one cause without evidence.","Judging an action without the stated objective or constraints.","Using emotional tone alone to classify an argument."],
 memory:"Separate observation → plausible causes → evidence → objective and constraints → qualified action.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and decision making/problem solving: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These hypothetical cases are editorial applications, not separately enumerated official topics; the examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Association and timing alone do not prove causation.","Compare actions against explicit goals, evidence and constraints.","A practical recommendation can remain conditional and uncertain."]
},
"reasoning/rx-critical-lab/drawing-inferences-what-must-be-true-r2": {
 key:"reasoning/rx-critical-lab/drawing-inferences-what-must-be-true-r2",
 objectives:["Extract a conclusion that must follow from a stated passage.","Construct a consistent counterexample to an unsupported inference.","Distinguish a group comparison from a causal claim."],
 whyItMatters:"A passage can support a narrow comparison while leaving causes and individual outcomes unknown. Precision protects against turning plausible stories into supposed facts.",
 foundation:"Treat the passage's statements as true for the exercise. A must-follow inference is true in every case consistent with those statements. ‘Not forced’ does not mean ‘false’: it means a counterexample remains possible. All figures below are invented for teaching, not real statistics.",
 steps:[{h:"1 · Mark what is given",body:"Hypothetical passage: of 200 surveyed farmers, 160 used a particular seed and 40 did not. The users' average yield decrease was 5%; non-users' average decrease was 30%. These are group averages in this invented example."},{h:"2 · Derive a narrow conclusion",body:"The reported average decrease among users is 25 percentage points smaller than among non-users: 30%−5%=25 percentage points. The passage compares group averages; it does not say every user had a smaller decrease than every non-user."},{h:"3 · Check stronger claims",body:"‘The seed caused the difference’ does not necessarily follow: rainfall, land, irrigation or other factors might differ between groups. ‘All users lost exactly 5%’ also does not follow from an average: individual decreases can differ while the group average remains 5%."},{h:"4 · Build a counterexample",body:"For an analogous two-person group with average decrease 5%, individual decreases of 0% and 10% have average (0+10)/2=5%. Thus an average of 5% does not force every individual decrease to be 5%. This small hypothetical group illustrates the logical gap; it does not describe the 160 people."},{h:"5 · Explain and verify",body:"Explain how a conclusion follows directly from the stated quantities. For a rejected claim, give a possible case satisfying the passage that makes it false, or identify missing causal evidence. A restatement is also logically entailed, even if an exam convention distinguishes an explicit fact from an inference."}],
 visual:{title:"Compare reported group averages",head:["Hypothetical group","Count","Average decrease"],rows:[["Seed users","160","5%"],["Non-users","40","30%"],["Difference","—","25 percentage points"]],note:"Averages describe groups; they do not prove a cause or each individual's outcome."},
 examples:[{title:"Forced comparison",steps:["The reported averages are 5% and 30%.","30−5=25 percentage points."],answer:"Users' reported average decrease is 25 percentage points smaller"},{title:"Average counterexample",steps:["A hypothetical two-person group has decreases 0% and 10%.","Their mean is 5%, though neither person decreased by 5%."],answer:"An average does not fix every individual value"},{title:"Causal limit",steps:["The groups differ in seed use and average decrease.","The passage does not rule out other group differences."],answer:"The seed's causal effect is not established"}],
 checks:[{q:"In the stated hypothetical passage, how many non-users were surveyed?",options:["40","120","160","200"],answer:0,why:"200 total minus 160 users equals 40, also stated directly."},{q:"How much smaller is the reported average decrease for users than non-users?",options:["5 percentage points","25 percentage points","30 percentage points","35 percentage points"],answer:1,why:"30%−5%=25 percentage points; this is a difference, not a relative percentage."},{q:"Does an average decrease of 5% mean every individual decreased by exactly 5%?",options:["Yes","No","Only in a group of 160","Yes, because average means identical"],answer:1,why:"An average can arise from differing individual values, for example 0% and 10%."},{q:"Does the reported comparison alone prove the seed caused the difference?",options:["Yes","No","Only because 160 is larger than 40","Yes, whenever averages differ"],answer:1,why:"Other differences between groups may explain some or all of the association."},{q:"The passage says 160 of 200 used the seed. Which statement must follow?",options:["Every farmer used it","Some surveyed farmers used it","No surveyed farmer used it","All users had identical outcomes"],answer:1,why:"160 users establishes that at least one surveyed farmer used it."},{q:"A conclusion is contradicted by a possible case that satisfies all passage facts. What does that show?",options:["The conclusion is not forced","The passage is necessarily false","The conclusion is automatically false in reality","The possible case must be ignored"],answer:0,why:"One consistent counterexample is enough to disprove a must-follow claim, not enough to determine real-world truth."}],
 misconceptions:["Concluding causation from a difference in group averages alone.","Treating an average as every individual's value.","Confusing percentage-point difference with relative percentage change.","Treating ‘not forced’ as ‘definitely false’."],
 memory:"Underline given facts → derive the narrowest result → test stronger claims with consistent counterexamples.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Passage inference is an editorial application, not separately enumerated; the passage and checks are invented, not PYQs or real statistics. Current applicability and frequency are unverified.",
 recap:["A must-follow inference survives every consistent case.","An average need not describe each individual.","Comparison alone does not prove a cause."]
},
"reasoning/rx-inequalities/direct-symbol-inequalities-r1": {
 key:"reasoning/rx-inequalities/direct-symbol-inequalities-r1",
 objectives:["Read strict, non-strict and equality signs in a stated numerical domain.","Combine comparisons with compatible directions and preserve strictness.","Use counterexamples when two values are not ordered by the clues."],
 whyItMatters:"A single equality possibility changes what a conclusion can guarantee. Writing the chain accurately prevents replacing ‘at least’ with ‘greater than’.",
 foundation:"All variables here are real numbers. A>B means A is strictly greater than B; A≥B permits greater than or equal; A=B means equal. A<B and A≤B are the corresponding reverse relations. Evaluate a conclusion against every assignment that satisfies the premises.",
 steps:[{h:"1 · Read the symbols",body:"A≥B allows A>B and A=B. So A≥B alone does not force A>B; A=2, B=2 is a counterexample. A>B does imply A≥B, because a strict greater relation is one of the possibilities allowed by ≥."},{h:"2 · Combine a chain",body:"If A>B and B≥C, then A>C. Either B=C or B>C; in both cases A>C. In a same-direction chain of ≥ and >, one or more strict links makes the overall comparison strict."},{h:"3 · Carry equality",body:"If P>Q, Q≥R and R=S, then P>S. Follow the links in order: P>R and R=S, so P>S. Equality does not reverse a comparison."},{h:"4 · A direction break",body:"A>B and C>B do not establish whether A is above C. For B=0, A=1, C=2 gives A<C; B=0, A=2, C=1 gives A>C; B=0, A=C=1 gives equality. All three cases satisfy the premises."},{h:"5 · Explain the conclusion",body:"Explain the direction and strictness of each link. To disprove a must-follow conclusion, provide a numerical assignment satisfying every premise while making the conclusion false. Do not assume a unique comparison at a fork unless the clues provide one."}],
 visual:{title:"Compare strict and non-strict chains",head:["Premises","Forced relation","Reason"],rows:[["A>B and B≥C","A>C","A strict link remains strict"],["A≥B and B≥C","A≥C","Equality may occur throughout"],["A>B and C>B","A vs C not fixed","Both share a lower value"]],note:"Variables are real numbers; conclusions must hold for every satisfying assignment."},
 examples:[{title:"Strict survives",steps:["A>B and B≥C.","B is equal to or greater than C; both cases place A strictly above C."],answer:"A>C"},{title:"Equality counterexample",steps:["A≥B is given.","A=B=2 satisfies it while A>B is false."],answer:"A>B is not forced"},{title:"Fork",steps:["A>B and C>B.","With B=0, (A,C)=(1,2) or (2,1) both fit."],answer:"A versus C is not fixed"}],
 checks:[{q:"If A>B, which must follow?",options:["A<B","A≥B","A=B","B>A"],answer:1,why:"Strictly greater is included in greater than or equal to."},{q:"If A≥B, must A>B?",options:["Yes","No","Only when A=B","Always when B=2"],answer:1,why:"A=B is allowed by ≥ and falsifies the strict conclusion."},{q:"A>B and B≥C. What must follow?",options:["A<C","A=C","A>C","C>A"],answer:2,why:"The strict link makes A strictly greater than C in both possible B–C cases."},{q:"A≥B and B≥C. What must follow?",options:["A>C","A≥C","A<C","A≠C"],answer:1,why:"A≥C follows, but equality may hold at both links."},{q:"P>Q≥R=S. What must follow?",options:["P<S","P=S","P>S","S>Q"],answer:2,why:"P>R and R=S, so P>S."},{q:"A>B and C>B, with no other clues. Which statement is justified?",options:["A>C necessarily","A=C necessarily","A<C necessarily","A versus C is not determined"],answer:3,why:"Examples satisfying the premises allow A<C, A=C and A>C."}],
 misconceptions:["Replacing ≥ by > without ruling out equality.","Combining a fork as though its outer terms were ordered.","Reversing a strict comparison when carrying equality.","Using a counterexample that violates a premise."],
 memory:"Translate signs → follow compatible directions → carry strictness → try a satisfying counterexample.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Inequality chains are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["≥ allows equality; > does not.","A compatible chain with a strict link is strict overall.","A shared lower value does not order the outer values."]
},
"reasoning/rx-inequalities/coded-symbols-families-r2": {
 key:"reasoning/rx-inequalities/coded-symbols-families-r2",
 objectives:["Translate an explicitly supplied symbol legend into standard inequalities.","Apply chain and counterexample reasoning after translation.","Avoid carrying one question's legend into another."],
 whyItMatters:"A familiar symbol can be redefined in a puzzle. Separate the decoding step from the logical comparison so an assumed symbol meaning does not contaminate the answer.",
 foundation:"All variables are real numbers. For this lesson's first legend only: @ means >, # means ≥, and % means <. These are codes, not their ordinary mathematical meanings. Every new question may supply a different legend.",
 steps:[{h:"1 · Copy the legend",body:"With @ meaning >, # meaning ≥ and % meaning <, translate A @ B # C into A>B and B≥C. Keep the order of the variables unchanged."},{h:"2 · Solve the translated chain",body:"A>B and B≥C force A>C. If the conclusion is A @ C, decode @ as > and it follows. If the conclusion is A # C, decode # as ≥ and it also follows, because > implies ≥."},{h:"3 · Test a fork",body:"A # B % C translates to A≥B and B<C. The outer relation is not fixed: (A,B,C)=(1,0,2) gives A<C, (3,0,2) gives A>C, and (2,0,2) gives A=C. Each assignment satisfies both translated premises."},{h:"4 · Reset for a new legend",body:"In a separate question suppose @ means ≤ instead. Then X @ Y means X≤Y, not X>Y. The earlier legend must not be reused. Translate conclusions as well as premises using the legend attached to the current question."},{h:"5 · Explain and verify",body:"Explain the current legend, write the standard comparison for each coded statement, then reason with strictness and direction. If a conclusion fails, check a numerical counterexample against the decoded premises. An undefined code cannot be assigned a meaning by guesswork."}],
 visual:{title:"Decode before comparing",head:["Coded expression","Legend","Standard form"],rows:[["A @ B","@ means >","A>B"],["B # C","# means ≥","B≥C"],["B % C","% means <","B<C"]],note:"This legend applies only to the examples explicitly using it."},
 examples:[{title:"Compatible chain",steps:["A @ B # C means A>B and B≥C.","A>C is forced."],answer:"A @ C follows under this legend"},{title:"Direction break",steps:["A # B % C means A≥B and B<C.","Assignments can put A below, equal to, or above C."],answer:"A versus C is not fixed"},{title:"New code",steps:["In a separate question @ means ≤.","Decode X @ Y with that new definition."],answer:"X≤Y"}],
 checks:[{q:"If @ means >, what does A @ B mean?",options:["A<B","A>B","A=B","A≥B"],answer:1,why:"Translate @ using the stated legend: greater than."},{q:"If # means ≥, what does B # C mean?",options:["B≥C","B>C only","B<C","B=C only"],answer:0,why:"The code represents ≥, allowing equality or greater than."},{q:"With @ meaning > and # meaning ≥, A @ B # C. Which must follow?",options:["A<C","A=C","A>C","C>A"],answer:2,why:"A>B and B≥C force A>C."},{q:"With # meaning ≥ and % meaning <, A # B % C. How do A and C compare?",options:["A>C necessarily","A<C necessarily","A=C necessarily","Not determined"],answer:3,why:"Valid assignments allow all three outer comparisons."},{q:"In a new question @ means ≤. How is X @ Y decoded?",options:["X>Y","X<Y","X≤Y","X=Y only"],answer:2,why:"The new question's legend replaces earlier meanings."},{q:"If a code has no definition in the question, what is justified?",options:["Assume it has the previous question's meaning","Assign any familiar meaning","Its meaning cannot be determined from the stated information","It must mean equality"],answer:2,why:"A coded symbol must be defined by the current problem or otherwise established by its clues."}],
 misconceptions:["Importing the meaning of a code from another question.","Decoding premises but not conclusions.","Reversing the variable order while translating.","Forcing a relation between the outer variables at a fork."],
 memory:"Copy current legend → decode all statements → chain valid signs → test counterexamples.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Coded inequalities are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 recap:["Use only the current question's legend.","Translate premises and conclusions before reasoning.","A fork can permit all three comparisons of its outer terms."]
},
"reasoning/rx-number-series/difference-patterns-steady-growing-r1": {
 key:"reasoning/rx-number-series/difference-patterns-steady-growing-r1",
 objectives:["Find and interpret consecutive differences in a number sequence.","Test a candidate rule against every given term and explain why a finite sequence may admit multiple rules.","Use first and second differences on simple exam-style examples without assuming they always determine a unique next term."],
 whyItMatters:"Sequences let us describe how values change. The aim is not to guess fast: it is to find a simple rule, test it and recognise when the data alone allow other rules.",
 foundation:"A sequence is an ordered list. A term is one entry; a difference is the later term minus the earlier term. Review subtraction, negative numbers and squares. ‘Next term’ problems ordinarily intend a simple rule, but a finite list may fit many rules.",
 steps:[
 {h:"1 · Start with the differences",body:"For 3, 7, 11, 15, subtract each term from its successor: 7−3=4, 11−7=4, 15−11=4. A constant first difference of 4 suggests add 4 each time, giving 19. Check all three jumps. This is a proposed rule, not a logically unique continuation without further conditions."},
 {h:"2 · Growing differences",body:"For 2, 5, 10, 17, first differences are 3, 5, 7. Their differences are 2 and 2. If the second difference continues as 2, the next first difference is 9 and the next term is 17+9=26. Another simple description is n²+1 for positions n=1,2,3,4,5; check each given term before using n=5."},
 {h:"3 · Signed changes and missing terms",body:"For 20, 17, 14, 11, the difference is −3, so continuing gives 8. In 6, 10, ?, 18 with a stated constant difference, the first two terms set the step at 4, so the missing value is 14; verify 14+4=18. The stated condition makes this missing term determinate."},
 {h:"4 · A table makes the structure visible",body:"Write terms in one row, first differences in the next, second differences in a third. Each difference belongs between the two values it compares. For 2, 5, 10, 17, the differences 3,5,7 belong between the terms; the second differences 2,2 belong between those differences. Do not skip a term when subtracting."},
 {h:"5 · When several rules fit",body:"The list 1,2,3 could continue with 4 by adding 1, but the rule aₙ=n+(n−1)(n−2)(n−3) gives the same first three terms and a₄=10. Both fit the observations. If a question does not specify a rule, the proposed continuation is not mathematically forced; choose the simplest intended pattern only when the exam format and options support it. Also consider multiplication, alternating subsequences or other patterns when differences do not fit."}
 ],
 visual:{title:"Reading a difference ladder",head:["Terms","First differences","Second differences","Candidate next"],rows:[["3, 7, 11, 15","4, 4, 4","0, 0","19 by +4"],["2, 5, 10, 17","3, 5, 7","2, 2","26 by next difference 9"]],note:"These are candidate continuations from simple stated patterns, not proof that no other rule exists."},
 examples:[{title:"Steady increase",steps:["3, 7, 11, 15 has consecutive differences 4,4,4.","Continue by adding 4."],answer:"19 by the constant-difference rule"},{title:"Differences increase by two",steps:["2,5,10,17 has differences 3,5,7.","Continue these as 3,5,7,9; add 9 to 17.","Check against the rule n²+1 for positions 1 through 5."],answer:"26 under this rule"},{title:"A stated missing term",steps:["6,10,?,18 has a stated constant difference.","The first step is 4, so 10+4=14.","Check 14+4=18."],answer:"14"}],
 checks:[{q:"If the constant-difference rule continues, 3, 7, 11, 15, ? gives:",options:["17","18","19","20"],answer:2,why:"Every stated step is +4; 15+4=19."},{q:"What are the first differences of 2, 5, 10, 17?",options:["2, 3, 5","3, 5, 7","3, 7, 12","2, 2, 2"],answer:1,why:"5−2=3, 10−5=5, 17−10=7."},{q:"The differences 3,5,7 continue to grow by 2. What follows 17 in 2,5,10,17?",options:["24","25","26","27"],answer:2,why:"The next difference is 9, so 17+9=26."},{q:"6,10,?,18 is stated to have a constant difference. The missing term is:",options:["12","13","14","15"],answer:2,why:"The first step is 4; 10+4=14 and 14+4=18."},{q:"Why does a short finite list not always force a unique continuation?",options:["Subtraction is invalid","Different rules can fit the same listed terms","All sequences must be decreasing","There is never any useful rule"],answer:1,why:"For example 1,2,3 can be continued by 4 or by 10 using different rules that agree on those first three terms."}],
 misconceptions:["Subtracting earlier minus later inconsistently in the same table.","Treating a plausible rule as the only logically possible rule when the question supplies no such condition.","Confusing first differences with the terms themselves.","Ignoring alternating or multiplicative patterns when a difference rule does not fit."],
 memory:"Subtract in order → describe the pattern → check all terms → continue only under the chosen or stated rule.",
 examLens:"The historical WBPSC WBCS 2025 Preliminary GS-II scheme names logical reasoning and analytical ability, and general mental ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Number-series exercises are an editorial application, not a separately named topic in that broad line. These examples are original, not PYQs; present-cycle applicability and frequency are unverified.",
 recap:["A first difference is later term minus earlier term.","Constant first differences suggest equal steps; constant second differences suggest steadily changing steps.","Validate a candidate against all terms; a finite list can admit other rules."]
},
"reasoning/rx-syllogism/conversions-complementary-pairs-r2": {
 key:"reasoning/rx-syllogism/conversions-complementary-pairs-r2",
 objectives:["Test which statements can be reversed without adding assumptions.","Identify when a conclusion requires a stated existing object.","Distinguish exact negations from conclusions that can both hold."],
 whyItMatters:"A familiar-looking reversal can introduce a hidden assumption. Drawing a counterexample is more reliable than memorising an unconditional shortcut.",
 foundation:"First study the preceding syllogism lesson. Here universal statements allow an empty subject set, and ‘some’ means at least one. Follow a question's stated existence convention if it differs.",
 steps:[
 {h:"1 · No reverses",body:"No A are B says there is no object in the overlap. The same empty overlap means no B are A. This reversal works even if A or B is empty. However, it does not by itself imply some A are not B: A may be empty."},
 {h:"2 · Some reverses",body:"Some A are B supplies at least one object in the overlap. That same object is a B that is A, so some B are A. It does not mean all A are B or all B are A."},
 {h:"3 · All needs existence before some",body:"All A are B does not say any A exists. If we also know some A exist, an existing A must be a B, so some B are A. Without that additional information A may be empty, making ‘some B are A’ false. All A are B also does not imply all B are A: A={1}, B={1,2} is a counterexample."},
 {h:"4 · No plus existence",body:"No A are B, together with the explicit fact that some A exist, gives some A are not B. To conclude some B are not A, we need the separate existence of at least one B. Each ‘some’ conclusion must be supported by an object of its subject class."},
 {h:"5 · Exact negations",body:"For identical A and B terms, ‘all A are B’ and ‘some A are not B’ are exact negations; ‘some A are B’ and ‘no A are B’ are another pair. By contrast, ‘some A are B’ and ‘some A are not B’ can both hold: A={1,2}, B={1}. They can both fail when A is empty. For either-or questions, test each claim and follow the option convention stated; do not assume any arbitrary pair is exclusive."}
 ],
 visual:{title:"Safe reversals and their conditions",head:["Premise","Reversed conclusion","Condition"],rows:[["No A are B","No B are A","Always"],["Some A are B","Some B are A","Always"],["All A are B","Some B are A","At least one A exists"],["No A are B","Some A are not B","At least one A exists"]],note:"The last row is an existence-dependent conclusion, not a reverse of the universal statement."},
 examples:[{title:"No reverses",steps:["No notebooks are pens.","No object lies in both sets.","The overlap is equally empty when the names are reversed."],answer:"No pens are notebooks"},{title:"Check an existence assumption",steps:["All A are B.","Try A=∅ and B={1}; the premise holds.","There is no A, so ‘some B are A’ is false."],answer:"Some B are A does not necessarily follow"},{title:"Exact opposites",steps:["Test ‘Some A are B’ versus ‘No A are B’.","An overlap either has at least one member or it has none."],answer:"They are exact negations"}],
 checks:[{q:"No A are B. Which conclusion necessarily follows?",options:["No B are A","Some A exist","Some B exist","All B are A"],answer:0,why:"An empty overlap is symmetric, even if either set is empty."},{q:"All A are B. When does ‘Some B are A’ follow?",options:["Always","Only if at least one A exists","Only if B is empty","Never"],answer:1,why:"An existing A must lie in B; without an A, the particular conclusion has no witness."},{q:"Some A are B. Which statement follows?",options:["All B are A","Some B are A","No B are A","Some A are not B"],answer:1,why:"The same existing object belongs to B and A."},{q:"Which exactly negates ‘Some A are B’?",options:["All A are B","Some A are not B","No A are B","All B are A"],answer:2,why:"If there is no object in the overlap, no A is B; otherwise some A is B."},{q:"Can ‘Some A are B’ and ‘Some A are not B’ both be true?",options:["No, never","Yes, when different A objects lie inside and outside B","Only if A is empty","Only if B is empty"],answer:1,why:"With A={1,2}, B={1}, object 1 satisfies the first and object 2 satisfies the second."}],
 misconceptions:["Inferring existence from an unqualified universal statement.","Assuming all reverses as all.","Using the existence of A to assert that a distinct class B exists without a logical link.","Calling some/some-not an exact negation pair."],
 memory:"For each ‘some’, find its witness; reverse only when the statement makes that reversal valid.",
 examLens:"Historical WBPSC WBCS 2025 Preliminary GS-II names logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). This is an editorial application, not a separately enumerated official topic or a current-cycle/frequency claim. Examples and checks are original.",
 recap:["No and some overlap statements reverse safely.","All implies a reversed some only with the required existence assumption.","All/some-not and some/no are exact negation pairs for the same terms."]
},
"reasoning/rx-syllogism/syllogism-basics-venn-method-r1": {
 key:"reasoning/rx-syllogism/syllogism-basics-venn-method-r1",
 objectives:["Translate all, no, some and some-not statements into set relationships.","Test a conclusion by searching for a counterexample compatible with all statements.","Separate universal statements from existence and recognise exact negations."],
 whyItMatters:"Reasoning questions ask what must follow from information supplied, not what merely sounds plausible. A small counterexample can reveal an assumption we did not notice.",
 foundation:"A set is a group of objects. An object may belong to more than one set. In this lesson, ‘some’ means at least one; ‘all A are B’ permits A to be empty unless the problem explicitly says otherwise. Some exam questions may specify a different existence convention: follow it when stated.",
 steps:[
 {h:"1 · Translate the four statements",body:"All A are B means every A is inside B: no A lies outside B. No A is B means the sets do not overlap. Some A are B asserts at least one object in the overlap. Some A are not B asserts at least one A outside B. Universal ‘all’ or ‘no’ statements alone do not, under the stated standard set convention, guarantee that A exists."},
 {h:"2 · Draw what is forced, not what is convenient",body:"Imagine A as students taking a maths course and B as students taking a reasoning course. If all A are B, put the A region inside B. B may contain other students as well; the statement does not say all B are A. For ‘some A are B’, place a dot in the overlap: the dot records at least one existing object, not the exact number."},
 {h:"3 · A definite conclusion must survive every valid case",body:"All A are B; all B are C. Any A must be in B and therefore C, so all A are C. Does some B exist? Not necessarily: choosing all three sets empty satisfies both premises. If the premises additionally say ‘some A exist’, then that A is in B and C, so some B are C follows. Clearly label which existence assumption you are using."},
 {h:"4 · Disprove with one valid counterexample",body:"From all A are B, does all B are A follow? No. Take A={1}, B={1,2}. The premise holds, but 2 is in B and not A. Does some A lie outside B? No; the premise rules that out. A counterexample needs to satisfy every premise while making the proposed conclusion false."},
 {h:"5 · Some can travel through an all",body:"Some A are B; all B are C. Pick an existing object in A∩B; all B are C, so that object is also in C. Hence some A are C. But all A are C need not follow: an additional A may lie outside C. ‘Some’ can include all; it does not mean ‘some but not all’."},
 {h:"6 · Negation and option discipline",body:"The exact negation of ‘all A are B’ is ‘some A are not B’. The exact negation of ‘some A are B’ is ‘no A is B’. Each pair has exactly one true member in any interpretation. ‘Some A are B’ and ‘some A are not B’ are not negations: both may be true, and both fail if A is empty. Check each conclusion separately before matching the question's answer options; existence and either-or conventions must not be invented."}
 ],
 visual:{title:"What each statement forces",head:["Statement","Forced relationship","Existence forced?"],rows:[["All A are B","No A outside B","No"],["No A is B","No overlap","No"],["Some A are B","At least one in overlap","Yes"],["Some A are not B","At least one A outside B","Yes"]],note:"A universal can be true for an empty subject set under the convention used here. A ‘some’ claim always needs at least one object."},
 examples:[{title:"Chain universals",steps:["All tea growers are farmers; all farmers are workers.","Every tea grower is a farmer and hence a worker.","The statements do not tell us whether any tea grower exists."],answer:"All tea growers are workers; existence is not established"},{title:"Some plus all",steps:["Some notebooks are blue; all blue things are labelled.","The existing notebook in the overlap is blue and therefore labelled."],answer:"Some notebooks are labelled"},{title:"Find a counterexample",steps:["All A are B. Test ‘All B are A’.","Choose A={1}, B={1,2}.","The premise is true, but 2 is a B outside A."],answer:"The conclusion does not necessarily follow"}],
 checks:[{q:"All A are B; all B are C. What must follow?",options:["All A are C","Some A exist","All C are A","Some B exist"],answer:0,why:"Every A must be B and every B must be C. Universals alone do not assert existence under the stated convention."},{q:"All A are B. Which conclusion necessarily follows without an existence assumption?",options:["Some A are B","Some B are A","No A is outside B","Some B exist"],answer:2,why:"All A inside B means there is no A outside B; A may be empty."},{q:"Some A are B; all B are C. What follows?",options:["All A are C","Some A are C","No A is C","All C are A"],answer:1,why:"An existing A in B is also in C because every B is C."},{q:"Which is the exact negation of ‘All A are B’?",options:["No A is B","Some A are B","Some A are not B","All B are A"],answer:2,why:"‘Not all A are B’ means at least one A lies outside B."},{q:"Which pair can both be true?",options:["All A are B and some A are not B","Some A are B and no A is B","Some A are B and some A are not B","A statement and its exact negation"],answer:2,why:"One A can lie inside B and another outside B; these statements are not exact negations."},{q:"A={1}, B={1,2}. Which statement is false?",options:["All A are B","Some B are A","All B are A","Some B are not A"],answer:2,why:"2 belongs to B but not A, so not all B are A."}],
 misconceptions:["Assuming a universal claim creates an object when no existence is given.","Reversing ‘all A are B’ into ‘all B are A’.","Treating one possible drawing as proof that a conclusion holds in every drawing.","Confusing ‘some’ with ‘some but not all’, or pairing non-negations as exact opposites."],
 memory:"Translate → mark existence → test every premise → try a counterexample → match the printed options.",
 examLens:"The historical WBPSC WBCS 2025 Preliminary GS-II scheme names logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). Syllogisms are an editorial reasoning application, not a separately named topic in that broad official line. These questions are original, not PYQs; current-cycle applicability and frequency are unverified.",
 recap:["All and no are universal constraints; some requires an existing object.","A conclusion follows only if every interpretation satisfying the premises makes it true.","Negation pairs are all/some-not and some/no; follow any stated examination convention."]
},
"reasoning/rx-inequalities/either-or-conclusions-r3": {
 "key": "reasoning/rx-inequalities/either-or-conclusions-r3",
 "objectives": [
  "List all comparisons consistent with given premises.",
  "Distinguish a guaranteed disjunction from individually forced conclusions.",
  "Check whether alternatives cover the cases without overlap."
 ],
 "whyItMatters": "A careful distinction between what is possible, individually necessary and jointly guaranteed prevents overclaiming from incomplete comparisons.",
 "foundation": "Variables are real numbers and a statement follows only if true for every assignment satisfying all premises. First check that at least one assignment satisfies the premises. This lesson uses “exactly one” to mean one true and the other false.",
 "steps": [
  {
   "h": "1 · List outcomes",
   "body": "For two real numbers A and B exactly one of A<B, A=B, A>B is true. Start with these three cases and remove those excluded by the premises."
  },
  {
   "h": "2 · Split a non-strict relation",
   "body": "Given A≥B, the possible outcomes are A>B and A=B. Both occur: (A,B)=(2,1) and (1,1). Neither candidate is individually forced, but exactly one holds in every satisfying assignment."
  },
  {
   "h": "3 · Test coverage and overlap",
   "body": "Given no relation between A and B, A>B and A<B omit equality: A=B=1 makes both false. A≥B and A≤B cover all three cases but overlap when A=B; thus “at least one” is guaranteed, while “exactly one” is not."
  },
  {
   "h": "4 · Understand conventions",
   "body": "A>B and A≤B are exact logical complements. Even when A>B is already forced, their disjunction is true; however, some examination answer keys reserve the label “either I or II” for neither individually following. Use the question’s stated option convention; mathematical truth and answer-label rules are different."
  },
  {
   "h": "5 · Explain and check consistency",
   "body": "Explain which outcomes remain and show a valid assignment for each. If premises say A>B and B>A, no real-number assignment satisfies both. Report inconsistent premises instead of treating the empty set as an ordinary either-or puzzle."
  }
 ],
 "visual": {
  "title": "Split possible cases",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "A≥B",
    "A>B / A=B",
    "exactly one; neither individually forced"
   ],
   [
    "No relation",
    "A>B / A<B",
    "equality is missing"
   ],
   [
    "No relation",
    "A≥B / A≤B",
    "both true at equality"
   ],
   [
    "A>B",
    "A>B / A≤B",
    "one is already forced"
   ]
  ],
  "note": "Real-number variables; only satisfying assignments count. Exam answer labels may use a stated convention."
 },
 "examples": [
  {
   "title": "Partition",
   "steps": [
    "A≥B permits > and = only.",
    "Both have satisfying numerical examples."
   ],
   "answer": "Exactly one of A>B and A=B is true"
  },
  {
   "title": "Missing equality",
   "steps": [
    "No premise orders A and B.",
    "A=B=1 makes both strict candidates false."
   ],
   "answer": "A>B or A<B is not guaranteed"
  },
  {
   "title": "Overlap",
   "steps": [
    "A=B=1 makes both A≥B and A≤B true."
   ],
   "answer": "They are not exactly-one alternatives"
  }
 ],
 "checks": [
  {
   "q": "A≥B. Which cases remain possible?",
   "options": [
    "Only A>B",
    "Only A=B",
    "A>B or A=B",
    "Only A<B"
   ],
   "answer": 2,
   "why": "Non-strict greater includes both strict greater and equality."
  },
  {
   "q": "Given A≥B, is either A>B or A=B individually forced?",
   "options": [
    "Both",
    "A>B only",
    "A=B only",
    "Neither"
   ],
   "answer": 3,
   "why": "The assignments (2,1) and (1,1) witness the two alternatives."
  },
  {
   "q": "With no ordering given, which case makes both A>B and A<B false?",
   "options": [
    "A=B",
    "A>B",
    "A<B",
    "No case"
   ],
   "answer": 0,
   "why": "Equality satisfies neither strict comparison."
  },
  {
   "q": "With no ordering given, can A≥B and A≤B both be true?",
   "options": [
    "No",
    "Yes, when A=B",
    "Only when A>B",
    "Only when A<B"
   ],
   "answer": 1,
   "why": "Both non-strict relations hold at equality."
  },
  {
   "q": "Given A>B, what is true of A>B or A≤B?",
   "options": [
    "The disjunction is true and the first is individually forced",
    "Neither is true",
    "Both are true",
    "The disjunction is false"
   ],
   "answer": 0,
   "why": "A>B is forced; logical disjunction is true even if an exam label uses a narrower convention."
  },
  {
   "q": "What is the first action when premises say A>B and B>A?",
   "options": [
    "Assume equality",
    "Report they have no satisfying real-number assignment",
    "Choose either conclusion",
    "Ignore one premise"
   ],
   "answer": 1,
   "why": "Strict greater in both directions is impossible for real numbers."
  }
 ],
 "misconceptions": [
  "Assuming two alternatives are exhaustive without testing equality.",
  "Confusing at-least-one with exactly-one.",
  "Equating logical disjunction with an exam-specific answer label.",
  "Ignoring inconsistent premises."
 ],
 "memory": "Check consistency → list <, =, > → test coverage and overlap → match the stated answer convention.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These inequalities are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "≥ allows > and =.",
  "Exclusive and exhaustive are different tests.",
  "Inconsistent premises need explicit treatment."
 ]
},
"reasoning/rx-judgement-lab/coded-inequalities-reverse-either-or-advanced-r2": {
 "key": "reasoning/rx-judgement-lab/coded-inequalities-reverse-either-or-advanced-r2",
 "objectives": [
  "Decode both premises and target using the current legend.",
  "Test each reverse-format option against every required conclusion.",
  "Use valid counterexamples and detect contradictory options."
 ],
 "whyItMatters": "A careful distinction between what is possible, individually necessary and jointly guaranteed prevents overclaiming from incomplete comparisons.",
 "foundation": "All variables are real numbers. In this lesson only, @ means >, # means ≥ and % means =. A reverse question supplies target conclusions and asks which premises force them. Each option must have a satisfying assignment; otherwise flag inconsistency rather than using it to claim an intended answer.",
 "steps": [
  {
   "h": "1 · Decode the target",
   "body": "Suppose the target is A @ D, meaning A>D. Translate the current question’s legend everywhere before comparing options; do not assume another question uses the same code."
  },
  {
   "h": "2 · Follow letters, not appearance",
   "body": "A @ B, B % C, C @ D means A>B, B=C and C>D; hence A>D. Equivalently, D<B means B>D, so A>B and D<B also force A>D. Reverse each sign when swapping its operands."
  },
  {
   "h": "3 · Find the strict link",
   "body": "A # B, B @ C, C # D means A≥B>C≥D. The middle strict link forces A>D. A # B # C # D permits all four values equal, so it forces A≥D but not A>D."
  },
  {
   "h": "4 · Test every target",
   "body": "If the target requires both A>D and B>C, a premise option must force both. A>B>C>D does. A>B=C>D forces A>D but fails B>C because B=C. Check each target, not just the first."
  },
  {
   "h": "5 · Explain failure or ambiguity",
   "body": "Explain a chain that proves each target, or give one assignment satisfying the option but falsifying a target. If several options work, the prompt needs a multiple-choice convention or more information; do not invent uniqueness. Flag an option such as A>B and B>A as inconsistent."
  }
 ],
 "visual": {
  "title": "Reverse a comparison safely",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "A>B, B=C, C>D",
    "A>D",
    "forced"
   ],
   [
    "A≥B≥C≥D",
    "A>D",
    "not forced: all may equal"
   ],
   [
    "A>B=C>D",
    "A>D and B>C",
    "second target fails"
   ],
   [
    "A>B and D<B",
    "A>D",
    "D<B means B>D"
   ]
  ],
  "note": "Real-number variables; only satisfying assignments count. Exam answer labels may use a stated convention."
 },
 "examples": [
  {
   "title": "Reversed operand",
   "steps": [
    "D<B is the same as B>D.",
    "Combine A>B and B>D."
   ],
   "answer": "A>D follows"
  },
  {
   "title": "Two targets",
   "steps": [
    "A>B=C>D makes A>D.",
    "But B=C contradicts B>C."
   ],
   "answer": "The option fails the second target"
  },
  {
   "title": "Counterexample",
   "steps": [
    "A≥B≥C≥D allows A=B=C=D=2.",
    "This makes A>D false."
   ],
   "answer": "Strict target is not forced"
  }
 ],
 "checks": [
  {
   "q": "With @ meaning >, what does A @ D mean?",
   "options": [
    "A<D",
    "A>D",
    "A=D",
    "A≥D only"
   ],
   "answer": 1,
   "why": "Decode the current legend: @ means strictly greater."
  },
  {
   "q": "A>B and D<B. What follows?",
   "options": [
    "A>D",
    "D>A",
    "A=D",
    "A and D cannot be compared"
   ],
   "answer": 0,
   "why": "D<B is B>D, giving A>B>D."
  },
  {
   "q": "A≥B>C≥D. What follows?",
   "options": [
    "A=D",
    "A<D",
    "A>D",
    "A≤D"
   ],
   "answer": 2,
   "why": "The strict middle link forces A>D."
  },
  {
   "q": "A≥B≥C≥D. Does A>D necessarily follow?",
   "options": [
    "Yes",
    "No; all four can be equal",
    "Only if B=C",
    "Only if D=0"
   ],
   "answer": 1,
   "why": "All values equal satisfy the premises but falsify A>D."
  },
  {
   "q": "A>B=C>D. For targets A>D and B>C, which is correct?",
   "options": [
    "Both follow",
    "Only A>D follows",
    "Only B>C follows",
    "Neither follows"
   ],
   "answer": 1,
   "why": "The first follows by chaining; the second is false because B=C."
  },
  {
   "q": "If two consistent answer options both force every target, what should you conclude?",
   "options": [
    "The first must be unique",
    "The second must be unique",
    "The question needs a multiple-answer rule or further information",
    "Both options must be inconsistent"
   ],
   "answer": 2,
   "why": "Without a uniqueness rule or more information, multiple valid options remain possible."
  }
 ],
 "misconceptions": [
  "Forgetting to reverse the sign when reversing operands.",
  "Treating a non-strict chain as strict.",
  "Testing only one of several targets.",
  "Treating an inconsistent option or multiple valid options as a unique intended answer."
 ],
 "memory": "Decode → check consistency → chain each target → seek counterexamples → inspect all options.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These inequalities are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "A>B and D<B imply A>D.",
  "A strict link in a compatible chain yields strict overall comparison.",
  "Multiple valid options require an explicit selection convention."
 ]
},
"reasoning/rx-verbal-misc/alphabet-order-dictionary-word-formation-r1": {
 "key": "reasoning/rx-verbal-misc/alphabet-order-dictionary-word-formation-r1",
 "objectives": [
  "Order simple English words by the first differing letter and handle prefixes.",
  "Count available letters to decide whether a word can be formed.",
  "Explain a missing or overused letter."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "Use uppercase English A–Z order in these exercises. Treat each source letter as usable once; ignore spaces and punctuation only when explicitly stated. A word may use fewer than all source letters.",
 "steps": [
  {
   "h": "1 · Compare left to right",
   "body": "For CAT and CAR, C and A match. At the third position R comes before T, so CAR precedes CAT. Compare only until the first difference."
  },
  {
   "h": "2 · A prefix comes first",
   "body": "CAR is a complete prefix of CARD, so CAR comes first. For CAR, CARD, CARE, CART, after the prefix compare D, E and T: CAR, CARD, CARE, CART."
  },
  {
   "h": "3 · Count the letters",
   "body": "TEACHER contains A:1, C:1, E:2, H:1, R:1, T:1. CHEAT needs C,H,E,A,T once each, so it can be formed. CHEER needs C,H,R and E twice, so it also fits."
  },
  {
   "h": "4 · Test shortages",
   "body": "TEETH needs three E letters, but TEACHER contains only two; it cannot be formed under the one-use rule. CHARGE needs G, which is absent. Count repeated letters rather than checking presence alone."
  },
  {
   "h": "5 · Explain and verify",
   "body": "Explain the first position where two words differ or the exact letter shortage. The printed spelling and any special rules for spaces, accents, hyphens or reuse take priority; do not assume a dictionary convention not specified by the question."
  }
 ],
 "visual": {
  "title": "First difference and letter inventory",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "CAR / CARD",
    "prefix",
    "CAR comes first"
   ],
   [
    "CARD / CARE",
    "fourth letter D / E",
    "CARD comes first"
   ],
   [
    "TEACHER → CHEER",
    "two E available; two needed",
    "can form"
   ],
   [
    "TEACHER → TEETH",
    "two E available; three needed",
    "cannot form"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Order words",
   "steps": [
    "Compare CAR, CARD, CARE, CART.",
    "CAR is a prefix; D precedes E precedes T."
   ],
   "answer": "CAR, CARD, CARE, CART"
  },
  {
   "title": "Letter tally",
   "steps": [
    "TEACHER has two E letters and one each of T,A,C,H,R.",
    "CHEER needs exactly two E and one C,H,R."
   ],
   "answer": "CHEER can be formed"
  },
  {
   "title": "Shortage",
   "steps": [
    "TEETH needs three E letters.",
    "TEACHER supplies only two."
   ],
   "answer": "TEETH cannot be formed"
  }
 ],
 "checks": [
  {
   "q": "Which comes first in A–Z order: CAR or CAT?",
   "options": [
    "CAT",
    "CAR",
    "They are equal",
    "Cannot decide"
   ],
   "answer": 1,
   "why": "C and A match; R precedes T."
  },
  {
   "q": "Which comes first when a word is a prefix of another?",
   "options": [
    "The longer word",
    "The shorter word",
    "Neither",
    "Always the word with more vowels"
   ],
   "answer": 1,
   "why": "The shorter complete prefix precedes its extension in the stated order."
  },
  {
   "q": "Choose the correct order.",
   "options": [
    "CARD, CAR, CARE, CART",
    "CAR, CARD, CARE, CART",
    "CAR, CART, CARD, CARE",
    "CARE, CAR, CARD, CART"
   ],
   "answer": 1,
   "why": "CAR is a prefix; D, E, T are ordered alphabetically."
  },
  {
   "q": "How many E letters are available in TEACHER?",
   "options": [
    "One",
    "Two",
    "Three",
    "Four"
   ],
   "answer": 1,
   "why": "T E A C H E R contains two E letters."
  },
  {
   "q": "Using each letter of TEACHER at most once, which can be formed?",
   "options": [
    "CHEER",
    "TEETH",
    "CHARGE",
    "THREEE"
   ],
   "answer": 0,
   "why": "CHEER needs two E and one each of C, H and R, all available."
  },
  {
   "q": "Why can TEETH not be made from TEACHER under the one-use rule?",
   "options": [
    "T is absent",
    "It needs three E but only two are available",
    "H is absent",
    "It needs three T letters"
   ],
   "answer": 1,
   "why": "TEETH has three E letters; TEACHER has only two."
  }
 ],
 "misconceptions": [
  "Comparing word length before the first differing letter.",
  "Ignoring the prefix rule.",
  "Checking letter presence without checking quantities.",
  "Assuming letter reuse when it is not permitted."
 ],
 "memory": "Compare first difference or prefix → count each required letter → explain the deciding feature.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "A prefix precedes its extension in the stated alphabetic order.",
  "A candidate cannot need more copies of a letter than are available.",
  "Follow the question’s printed conventions."
 ]
},
"reasoning/rx-verbal-lab/logical-sequence-of-words-r1": {
 "key": "reasoning/rx-verbal-lab/logical-sequence-of-words-r1",
 "objectives": [
  "Distinguish time, containment and dictionary-order rules.",
  "Translate stated before/after clues into a partial order.",
  "Recognise when more than one sequence satisfies the clues."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "A sequence rule must be supplied or made clear by the question. Here “before” is earlier in the sequence, not necessarily immediately adjacent. A partial order leaves some pairs unranked.",
 "steps": [
  {
   "h": "1 · Choose the relation",
   "body": "A question may ask for chronological stages, a stated process, size/containment, or alphabetical order. These are different rules: do not replace the stated rule with another plausible one."
  },
  {
   "h": "2 · Use given process clues",
   "body": "Suppose the question defines seed before sprout, sprout before plant, and plant before flower. Then seed → sprout → plant → flower follows from those explicit clues; do not assume this describes every species or life cycle."
  },
  {
   "h": "3 · Work from partial clues",
   "body": "If A must occur before B and A before C, both A,B,C and A,C,B satisfy the clues. A is fixed first in this three-item example, but B and C are not ordered relative to each other."
  },
  {
   "h": "4 · Check adjacency and consistency",
   "body": "A before B does not mean immediately before B. If A before B and B before A are both required, no linear sequence satisfies the clues. A unique first and last are not guaranteed in every puzzle."
  },
  {
   "h": "5 · Explain and validate",
   "body": "Explain which clue justifies each ordering and check every condition against the final sequence. If two sequences fit, give both rather than selecting an unsupported unique order. In a real question, use the defined categories, not assumptions about the world."
  }
 ],
 "visual": {
  "title": "Sequence by the stated relation",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "A before B, A before C",
    "A,B,C and A,C,B",
    "both fit"
   ],
   [
    "A before B",
    "A,C,B",
    "valid: no adjacency required"
   ],
   [
    "A before B and B before A",
    "no linear order",
    "inconsistent"
   ],
   [
    "seed → sprout → plant → flower",
    "given process",
    "check each link"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Defined process",
   "steps": [
    "The supplied clues say seed before sprout, sprout before plant, plant before flower.",
    "Chain the before relations."
   ],
   "answer": "seed, sprout, plant, flower"
  },
  {
   "title": "Two orders",
   "steps": [
    "A before B and A before C.",
    "Swap B and C while keeping A first."
   ],
   "answer": "A,B,C and A,C,B both work"
  },
  {
   "title": "Inconsistency",
   "steps": [
    "A must be before B and B must be before A.",
    "A linear sequence cannot satisfy both."
   ],
   "answer": "No valid order"
  }
 ],
 "checks": [
  {
   "q": "If A is before B, must A be immediately before B?",
   "options": [
    "Yes",
    "No",
    "Only if C exists",
    "Only in alphabetical order"
   ],
   "answer": 1,
   "why": "Before permits items between unless adjacency is stated."
  },
  {
   "q": "A before B and A before C. Which orders fit?",
   "options": [
    "Only A,B,C",
    "Only A,C,B",
    "Both A,B,C and A,C,B",
    "Neither"
   ],
   "answer": 2,
   "why": "The clues do not compare B with C."
  },
  {
   "q": "A before B, B before C. What follows?",
   "options": [
    "C before A",
    "A before C",
    "B before A",
    "C before B"
   ],
   "answer": 1,
   "why": "The before relation is transitive for a linear sequence."
  },
  {
   "q": "A before B and B before A in a linear sequence. What is true?",
   "options": [
    "A and B are tied",
    "One valid order exists",
    "No valid order exists",
    "Both orders work"
   ],
   "answer": 2,
   "why": "Both strict before requirements cannot hold simultaneously."
  },
  {
   "q": "A question explicitly asks for alphabetical order. What is the primary rule?",
   "options": [
    "Alphabetical comparison",
    "Assumed life cycle",
    "Largest item first",
    "Most familiar story"
   ],
   "answer": 0,
   "why": "Follow the requested ordering relation."
  },
  {
   "q": "Two different sequences satisfy every clue. What is justified?",
   "options": [
    "The first is necessarily intended",
    "The second is necessarily intended",
    "A unique order is not determined",
    "The clues are contradictory"
   ],
   "answer": 2,
   "why": "Two valid sequences demonstrate that the clues alone do not give uniqueness."
  }
 ],
 "misconceptions": [
  "Assuming before means immediately before.",
  "Claiming every question has unique first and last anchors.",
  "Choosing a plausible process not specified by the clues.",
  "Forcing a unique order when two satisfy the clues."
 ],
 "memory": "Identify the rule → translate clues → build possible orders → check all conditions and uniqueness.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Different sequence rules can produce different orders.",
  "A partial order can allow multiple solutions.",
  "Contradictory before clues have no valid linear order."
 ]
},
"reasoning/rx-verbal-lab/letter-pairs-in-words-alphabet-gap-words-r2": {
 "key": "reasoning/rx-verbal-lab/letter-pairs-in-words-alphabet-gap-words-r2",
 "objectives": [
  "Compute word and alphabet gaps excluding endpoints.",
  "Count position pairs systematically under a stated directional convention.",
  "Distinguish letter positions from distinct letter identities."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "Use uppercase A=1 through Z=26, no wrap. Select positions i<j in the word. Their word gap is j−i−1. For different letters, the alphabet gap is the absolute difference of alphabet positions minus one. Here a pair qualifies when those gaps match. Unless a question explicitly says otherwise, state whether both forward and backward alphabet directions are allowed.",
 "steps": [
  {
   "h": "1 · Count between, not endpoints",
   "body": "In the word ACE, A and C occupy adjacent positions, so the word gap is 0; A and C have B between them in the alphabet, so the alphabet gap is 1. That pair does not qualify."
  },
  {
   "h": "2 · Compare distances",
   "body": "Because both gaps subtract one, for different letters the gaps match exactly when j−i equals the absolute difference of alphabet positions. This shortcut is equivalent only under the same no-wrap convention."
  },
  {
   "h": "3 · Scan every position pair",
   "body": "For ABC, A–B and B–C each have zero letters between in both places. A–C has one between in the word and one in the alphabet. All three position pairs qualify."
  },
  {
   "h": "4 · Fix direction",
   "body": "For CBA, if forward and backward alphabet directions are allowed, C–B, B–A and C–A all qualify. If only forward alphabet order is permitted, none qualifies. The instruction decides; neither convention is assumed universal."
  },
  {
   "h": "5 · Explain repeated letters",
   "body": "Count position pairs, not just different letter names. For equal letters, the stated definition of “between” is ambiguous without an additional convention; ask for clarification or follow the question’s rule. Explain each qualifying pair and verify no pair was skipped."
  }
 ],
 "visual": {
  "title": "Compare two gaps",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "ABC, positions 1 and 2",
    "A–B: 0 and 0",
    "qualifies"
   ],
   [
    "ABC, positions 1 and 3",
    "A–C: 1 and 1",
    "qualifies"
   ],
   [
    "ACE, positions 1 and 2",
    "A–C: 0 and 1",
    "does not qualify"
   ],
   [
    "CBA, positions 1 and 3",
    "C–A: 1 and 1",
    "qualifies only if reverse allowed"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "All pairs in ABC",
   "steps": [
    "There are three position pairs: 1–2, 1–3, 2–3.",
    "Their word and alphabet gaps match."
   ],
   "answer": "3 pairs"
  },
  {
   "title": "Direction in CBA",
   "steps": [
    "The same three distances match.",
    "All pairs move backward alphabetically."
   ],
   "answer": "3 if both directions allowed; 0 if forward only"
  },
  {
   "title": "Unequal gap",
   "steps": [
    "In ACE, A–C are adjacent in the word.",
    "B lies between A and C in the alphabet."
   ],
   "answer": "0 versus 1: not a match"
  }
 ],
 "checks": [
  {
   "q": "In ABC, how many letters lie between A and C in the word?",
   "options": [
    "0",
    "1",
    "2",
    "3"
   ],
   "answer": 1,
   "why": "B lies between the two endpoints."
  },
  {
   "q": "In the alphabet how many letters lie between A and C?",
   "options": [
    "0",
    "1",
    "2",
    "3"
   ],
   "answer": 1,
   "why": "Only B lies between A and C."
  },
  {
   "q": "How many position pairs qualify in ABC under both-directions convention?",
   "options": [
    "0",
    "1",
    "2",
    "3"
   ],
   "answer": 3,
   "why": "A–B, A–C and B–C all match."
  },
  {
   "q": "How many pairs qualify in CBA if both alphabet directions count?",
   "options": [
    "0",
    "1",
    "2",
    "3"
   ],
   "answer": 3,
   "why": "All three pairs have matching distances in reverse alphabetical order."
  },
  {
   "q": "How many pairs qualify in CBA if only forward alphabet order counts?",
   "options": [
    "0",
    "1",
    "2",
    "3"
   ],
   "answer": 0,
   "why": "Every pair is in backward alphabetical order."
  },
  {
   "q": "What should you do when the treatment of equal letters is not defined?",
   "options": [
    "Invent a universal rule",
    "State the ambiguity or use the specified convention",
    "Automatically count every repeated letter",
    "Wrap from Z to A"
   ],
   "answer": 1,
   "why": "The definition must establish what alphabet gap means for identical endpoints."
  }
 ],
 "misconceptions": [
  "Including endpoints in a “between” gap.",
  "Omitting non-adjacent position pairs.",
  "Assuming a single directional convention for every exam.",
  "Inventing a gap convention for equal letters."
 ],
 "memory": "Choose convention → list position pairs → compare gaps → explain the count.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Word gap is j−i−1.",
  "For different letters, equal gaps mean equal position distances.",
  "State direction and equal-letter conventions."
 ]
},
"reasoning/rx-verbal-lab/alphabet-position-puzzles-r3": {
 "key": "reasoning/rx-verbal-lab/alphabet-position-puzzles-r3",
 "objectives": [
  "Convert left and right ranks using 1-based positions.",
  "Count letters between endpoints.",
  "Find a single midpoint or recognise a midpoint between positions."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "The English alphabet has 26 letters, A=1 and Z=26. A right rank counts from Z as 1. The alphabet is a fixed line here; wraparound is not assumed.",
 "steps": [
  {
   "h": "1 · Left and right ranks",
   "body": "For the same letter, left rank L and right rank R satisfy L+R=27. A is 1st from left and 26th from right; T is 20th from left and 7th from right."
  },
  {
   "h": "2 · Move by positions",
   "body": "Starting at the 5th letter E, moving 12 places right lands at position 5+12=17, Q. Check 1≤position≤26; do not wrap around unless the question states a cyclic rule."
  },
  {
   "h": "3 · Count between",
   "body": "From H=8 to P=16 there are 16−8−1=7 letters strictly between: I,J,K,L,M,N,O. Excluding both endpoints prevents an off-by-one error."
  },
  {
   "h": "4 · Midpoint",
   "body": "The midpoint of H=8 and P=16 is (8+16)/2=12, L. Between H=8 and O=15, the midpoint is 11.5, between K=11 and L=12; there is no single letter at the exact midpoint."
  },
  {
   "h": "5 · Explain and check",
   "body": "Explain whether the question asks for a rank, a move, a number between, or a midpoint. Convert to positions, calculate with the correct endpoints, check the result is in range and translate back to a letter."
  }
 ],
 "visual": {
  "title": "Map alphabet positions",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "T is 20th from left",
    "27−20",
    "7th from right"
   ],
   [
    "H=8, P=16",
    "16−8−1",
    "7 between"
   ],
   [
    "H=8, P=16",
    "(8+16)/2",
    "L at 12"
   ],
   [
    "H=8, O=15",
    "(8+15)/2",
    "11.5: between K and L"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Right rank",
   "steps": [
    "T is position 20 from the left.",
    "27−20=7."
   ],
   "answer": "7th from right"
  },
  {
   "title": "Endpoint count",
   "steps": [
    "H=8 and P=16.",
    "16−8−1=7."
   ],
   "answer": "7 letters strictly between"
  },
  {
   "title": "No single midpoint",
   "steps": [
    "H=8 and O=15.",
    "The average is 11.5."
   ],
   "answer": "Between K and L, no single exact middle letter"
  }
 ],
 "checks": [
  {
   "q": "Which letter is 7th from the right?",
   "options": [
    "S",
    "T",
    "U",
    "V"
   ],
   "answer": 1,
   "why": "27−7=20; T is position 20 from the left."
  },
  {
   "q": "Starting at E, move 12 positions right. Where do you land?",
   "options": [
    "P",
    "Q",
    "R",
    "S"
   ],
   "answer": 1,
   "why": "E is 5; 5+12=17, Q."
  },
  {
   "q": "How many letters are strictly between H and P?",
   "options": [
    "6",
    "7",
    "8",
    "9"
   ],
   "answer": 1,
   "why": "16−8−1=7."
  },
  {
   "q": "Which letter lies exactly midway between H and P?",
   "options": [
    "K",
    "L",
    "M",
    "N"
   ],
   "answer": 1,
   "why": "(8+16)/2=12, which is L."
  },
  {
   "q": "Where is the exact midpoint between H and O?",
   "options": [
    "K",
    "L",
    "Between K and L",
    "M"
   ],
   "answer": 2,
   "why": "(8+15)/2=11.5, between positions 11 and 12."
  },
  {
   "q": "On a non-cyclic alphabet line, what happens if a move gives position 28?",
   "options": [
    "Wrap to B",
    "It is outside the stated alphabet",
    "It is Z",
    "It is A"
   ],
   "answer": 1,
   "why": "A non-cyclic 26-letter line has no position 28."
  }
 ],
 "misconceptions": [
  "Counting endpoints as letters between.",
  "Confusing starting position with number of moves.",
  "Assuming an integer midpoint for every pair.",
  "Wrapping without an explicit cyclic rule."
 ],
 "memory": "Map to 1–26 → calculate ranks, gaps or midpoint → check bounds → map back.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Left rank plus right rank is 27.",
  "Between count excludes endpoints.",
  "A half-integer midpoint lies between two letters."
 ]
},
"reasoning/rx-verbal-misc/mathematical-operations-symbol-substitution-r2": {
 "key": "reasoning/rx-verbal-misc/mathematical-operations-symbol-substitution-r2",
 "objectives": [
  "Translate each printed operator once using the current legend.",
  "Apply standard precedence after simultaneous substitution when instructed.",
  "Test each proposed interchange and detect division by zero."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "An operator legend is specific to its question. Here substitution is simultaneous: translate each printed operator once, without recursively decoding the new symbols. Unless a different evaluation order is stated, use parentheses, multiplication/division left to right, then addition/subtraction left to right.",
 "steps": [
  {
   "h": "1 · Read the current legend",
   "body": "For one question let printed + mean × and printed × mean −. The printed expression 5 + 3 × 2 translates to 5 × 3 − 2. The numbers stay in place."
  },
  {
   "h": "2 · Evaluate the translated expression",
   "body": "Evaluate 5 × 3 − 2 as 15−2=13. Do not apply normal precedence to the original printed symbols before decoding them."
  },
  {
   "h": "3 · Simultaneous, not recursive",
   "body": "Printed + becomes × and printed × becomes − in a single pass. Do not replace the newly written × again. If each printed symbol is to change differently, the question must give that separate rule."
  },
  {
   "h": "4 · Test an interchange",
   "body": "Swap printed + and − in 8 + 3 − 2: the translated expression is 8 − 3 + 2 = 7, evaluating addition and subtraction left to right. This swap makes the equality with 7 true; test other options separately if the question asks for uniqueness."
  },
  {
   "h": "5 · Explain and check the domain",
   "body": "Explain the legend, decoded expression and order of calculation. For division, a translated zero divisor is undefined: 6 ÷ (3−3) has no real value. Check parentheses and do not silently assume integer-only division or a different convention."
  }
 ],
 "visual": {
  "title": "Decode operations before evaluating",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "5 + 3 × 2",
    "+ means ×; × means −",
    "5 × 3 − 2 = 13"
   ],
   [
    "8 + 3 − 2",
    "interchange + and −",
    "8 − 3 + 2 = 7"
   ],
   [
    "12 ÷ 3 × 2",
    "normal precedence",
    "4 × 2 = 8"
   ],
   [
    "6 ÷ (3−3)",
    "normal operations",
    "undefined: divisor is zero"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Decode then calculate",
   "steps": [
    "Printed + means ×; printed × means −.",
    "5 + 3 × 2 becomes 5 × 3 − 2."
   ],
   "answer": "13"
  },
  {
   "title": "Left-to-right tie",
   "steps": [
    "12 ÷ 3 × 2 has division and multiplication at equal priority.",
    "12 ÷ 3 = 4; 4 × 2 = 8."
   ],
   "answer": "8"
  },
  {
   "title": "Undefined operation",
   "steps": [
    "6 ÷ (3−3) has zero as divisor.",
    "Division by zero is undefined."
   ],
   "answer": "No real value"
  }
 ],
 "checks": [
  {
   "q": "If printed + means × and printed × means −, what does 5 + 3 × 2 become?",
   "options": [
    "5 × 3 − 2",
    "5 − 3 × 2",
    "5 + 3 − 2",
    "5 × 3 × 2"
   ],
   "answer": 0,
   "why": "Translate the printed signs once; leave numbers in place."
  },
  {
   "q": "Under that legend, what is 5 + 3 × 2?",
   "options": [
    "13",
    "10",
    "16",
    "4"
   ],
   "answer": 0,
   "why": "The translated expression 5 × 3 − 2 equals 13."
  },
  {
   "q": "After interchanging + and −, what is 8 + 3 − 2?",
   "options": [
    "7",
    "9",
    "3",
    "13"
   ],
   "answer": 0,
   "why": "Translate to 8−3+2 and evaluate left to right."
  },
  {
   "q": "What is 12 ÷ 3 × 2 under the stated standard convention?",
   "options": [
    "2",
    "8",
    "18",
    "24"
   ],
   "answer": 1,
   "why": "Division and multiplication have equal precedence, so calculate left to right."
  },
  {
   "q": "What is 6 ÷ (3−3)?",
   "options": [
    "0",
    "1",
    "Undefined",
    "6"
   ],
   "answer": 2,
   "why": "The divisor is zero."
  },
  {
   "q": "If two proposed swaps both make an equation true, what can be concluded without a selection rule?",
   "options": [
    "The first is uniquely correct",
    "Both swaps work, so uniqueness is not established",
    "The second must be wrong",
    "The equation must be false"
   ],
   "answer": 1,
   "why": "Check all options; multiple working swaps do not justify a unique answer."
  }
 ],
 "misconceptions": [
  "Recursively substituting a newly written sign.",
  "Applying the original sign meanings before decoding.",
  "Giving multiplication priority over division when they share precedence.",
  "Treating division by zero as a number."
 ],
 "memory": "Copy legend → translate once → apply stated precedence → check all options and domain.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Decode printed signs simultaneously.",
  "Equal-precedence multiplication and division go left to right.",
  "Division by zero is undefined."
 ]
},
"reasoning/rx-input-output/sequential-output-tracing-operations-r2": {
 "key": "reasoning/rx-input-output/sequential-output-tracing-operations-r2",
 "objectives": [
  "Trace a stated operation from the input without skipping steps.",
  "Identify cycle start and length from repeated full states.",
  "Use the cycle to locate a later output without assuming a short period."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "A state is the entire ordered string. Step 0 is the original input. In this lesson one operation rotates a four-letter string left by one position: ABCD becomes BCDA. The rule, indexing and state length must be specified in each question.",
 "steps": [
  {
   "h": "1 · Trace the first steps",
   "body": "From ABCD, left-rotate once to BCDA, twice to CDAB, three times to DABC and four times to ABCD. Each step takes the previous output as its input."
  },
  {
   "h": "2 · Find the cycle",
   "body": "The full original state returns after four steps. For this input the four states ABCD, BCDA, CDAB and DABC are distinct, so its cycle length is 4. Do not assume all inputs or operations have that period."
  },
  {
   "h": "3 · Reduce a later step",
   "body": "For step 10, 10 = 2×4 + 2. After two complete cycles the state is back at ABCD; two more steps produce CDAB. A zero remainder corresponds to step 0 in this cycle."
  },
  {
   "h": "4 · Beware repeating characters",
   "body": "For input ABAB, the same left rotation gives BABA and then ABAB: its state cycle is 2, even though the string has four positions. Find the first repeated full state, not just the number of letters."
  },
  {
   "h": "5 · Explain a non-returning prefix",
   "body": "Some deterministic operations first enter a cycle without returning to the starting state. For 0→1→2→1, step 0 is a one-state prefix and steps 1 and 2 cycle. Step 10 is 2. Explain where the cycle starts before using remainders."
  }
 ],
 "visual": {
  "title": "Trace a repeating operation",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "ABCD at step 0",
    "left rotate",
    "ABCD"
   ],
   [
    "step 1",
    "left rotate once",
    "BCDA"
   ],
   [
    "step 2",
    "left rotate again",
    "CDAB"
   ],
   [
    "step 4",
    "return to input",
    "ABCD"
   ],
   [
    "ABAB step 2",
    "left rotate twice",
    "ABAB: period 2"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Step 10",
   "steps": [
    "ABCD has period 4 under the stated operation.",
    "10 mod 4 = 2."
   ],
   "answer": "CDAB"
  },
  {
   "title": "Repeated symbols",
   "steps": [
    "ABAB → BABA → ABAB.",
    "The full state first repeats after 2 steps."
   ],
   "answer": "Period 2"
  },
  {
   "title": "Prefix before cycle",
   "steps": [
    "0→1→2→1→2…",
    "From step 1, 1 and 2 alternate; step 10 is even."
   ],
   "answer": "2"
  }
 ],
 "checks": [
  {
   "q": "What is step 1 from ABCD using the stated left rotation?",
   "options": [
    "DABC",
    "BCDA",
    "CDAB",
    "ABCD"
   ],
   "answer": 1,
   "why": "Move the first letter to the end."
  },
  {
   "q": "What is step 2 from ABCD?",
   "options": [
    "BCDA",
    "ABCD",
    "CDAB",
    "DABC"
   ],
   "answer": 2,
   "why": "BCDA rotates left to CDAB."
  },
  {
   "q": "What is the cycle length of ABCD under this operation?",
   "options": [
    "2",
    "3",
    "4",
    "5"
   ],
   "answer": 2,
   "why": "Four distinct states occur before ABCD returns."
  },
  {
   "q": "What is step 10 from ABCD?",
   "options": [
    "ABCD",
    "BCDA",
    "CDAB",
    "DABC"
   ],
   "answer": 2,
   "why": "10 leaves remainder 2 modulo 4."
  },
  {
   "q": "What is the cycle length of ABAB under the same rotation?",
   "options": [
    "1",
    "2",
    "3",
    "4"
   ],
   "answer": 1,
   "why": "ABAB → BABA → ABAB."
  },
  {
   "q": "For 0→1→2→1→2…, what is step 10?",
   "options": [
    "0",
    "1",
    "2",
    "Undefined"
   ],
   "answer": 2,
   "why": "After step 0, the alternating cycle has 1 at odd steps and 2 at even steps."
  }
 ],
 "misconceptions": [
  "Counting the input as step 1 without the question saying so.",
  "Using a cycle length before verifying full-state repetition.",
  "Assuming four positions always give period four.",
  "Ignoring a non-repeating prefix."
 ],
 "memory": "Record step 0 → trace full states → locate cycle start and length → reduce the later index.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "A state is the entire ordered output.",
  "Repeated symbols can shorten a cycle.",
  "A cycle may start after a non-repeating prefix."
 ]
},
"reasoning/rx-input-output/word-number-rearrangement-machines-r1": {
 "key": "reasoning/rx-input-output/word-number-rearrangement-machines-r1",
 "objectives": [
  "Separate settled left, unsettled middle and settled right.",
  "Apply an explicitly defined one-number/one-word rule step by step.",
  "Check tie, stopping and already-positioned-item conventions."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "The following is one invented machine, not a universal rule. Each step takes the smallest remaining number and appends it to a left block; it takes the alphabetically first remaining word and appends it to a right block. Remaining items keep their relative order. Display left block, then middle, then right block. Process one of each type if available and stop when neither remains.",
 "steps": [
  {
   "h": "1 · Separate the blocks",
   "body": "For input 42 cat 15 dog 63 ant, all six items start in the middle. The left and right blocks start empty. Compare numbers numerically and words alphabetically."
  },
  {
   "h": "2 · First step",
   "body": "Choose 15 and ant. Left block is [15], middle is [42, cat, dog, 63], right block is [ant]. Output: 15 42 cat dog 63 ant. The unchosen items keep their original relative order."
  },
  {
   "h": "3 · Next steps",
   "body": "Step 2 selects 42 and cat: left [15,42], middle [dog,63], right [ant,cat], output 15 42 dog 63 ant cat. Step 3 selects 63 and dog: output 15 42 63 ant cat dog."
  },
  {
   "h": "4 · Count under this rule",
   "body": "There are three numbers and three words, so this explicitly stated machine finishes after three steps. With three numbers and one word it finishes after three steps: once words run out, continue with one number per step. In general the count is the larger of the two initial counts under this rule."
  },
  {
   "h": "5 · Explain rule boundaries",
   "body": "Explain which item each block receives and why. This machine processes an item even if it already appears in its final position; another machine may use a different rule. With duplicate equal items or unspecified tie, stopping or reinsertion rules, clarify the question rather than inventing a unique trace."
  }
 ],
 "visual": {
  "title": "Trace both settled ends",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "Input",
    "42 cat 15 dog 63 ant",
    "no settled blocks"
   ],
   [
    "Step 1",
    "15 | 42 cat dog 63 | ant",
    "smallest number and first word"
   ],
   [
    "Step 2",
    "15 42 | dog 63 | ant cat",
    "unselected order preserved"
   ],
   [
    "Step 3",
    "15 42 63 | empty | ant cat dog",
    "both categories exhausted"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Step 1",
   "steps": [
    "Choose smallest number 15 and alphabetical first word ant.",
    "Append to their blocks and preserve remaining order."
   ],
   "answer": "15 42 cat dog 63 ant"
  },
  {
   "title": "Step 2",
   "steps": [
    "From remaining numbers 42,63 and words cat,dog choose 42 and cat.",
    "Append to their respective blocks."
   ],
   "answer": "15 42 dog 63 ant cat"
  },
  {
   "title": "Unequal counts",
   "steps": [
    "Three numbers and one word are available.",
    "After the first step, continue removing one number per step."
   ],
   "answer": "3 steps"
  }
 ],
 "checks": [
  {
   "q": "Which number is selected first from 42,15,63?",
   "options": [
    "42",
    "15",
    "63",
    "All three"
   ],
   "answer": 1,
   "why": "15 is the smallest."
  },
  {
   "q": "Which word is selected first from cat, dog, ant?",
   "options": [
    "cat",
    "dog",
    "ant",
    "All three"
   ],
   "answer": 2,
   "why": "Ant comes first alphabetically."
  },
  {
   "q": "What is step 1 output for the stated input?",
   "options": [
    "15 42 cat dog 63 ant",
    "15 ant 42 cat dog 63",
    "42 cat 15 dog 63 ant",
    "63 42 cat 15 dog ant"
   ],
   "answer": 0,
   "why": "The blocks are 15 | 42 cat dog 63 | ant."
  },
  {
   "q": "What is step 2 output?",
   "options": [
    "15 42 dog 63 ant cat",
    "15 42 63 dog cat ant",
    "42 15 dog 63 cat ant",
    "15 42 cat dog 63 ant"
   ],
   "answer": 0,
   "why": "The blocks are 15 42 | dog 63 | ant cat."
  },
  {
   "q": "How many steps for three numbers and one word under this rule?",
   "options": [
    "1",
    "2",
    "3",
    "4"
   ],
   "answer": 2,
   "why": "One number is selected each step until all three are processed."
  },
  {
   "q": "What if another question does not state how a tie is resolved and different tie choices change the output?",
   "options": [
    "Assume the rule of this lesson",
    "Claim a unique answer",
    "Report the ambiguity or follow a supplied tie rule",
    "Always pick the last item"
   ],
   "answer": 2,
   "why": "A different problem needs its own tie convention."
  }
 ],
 "misconceptions": [
  "Removing a selected item without preserving the middle order.",
  "Prepending rather than appending to the stated right block.",
  "Stopping when just one category runs out.",
  "Assuming the same machine rule in a new problem."
 ],
 "memory": "Read both selection rules → mark blocks → trace each step → check stopping and ties.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "The displayed output is left block, then middle, then right block.",
  "The middle retains its relative order here.",
  "Step counts depend on the stated machine."
 ]
},
"reasoning/rx-judgement-lab/input-output-advanced-machine-families-r3": {
 "key": "reasoning/rx-judgement-lab/input-output-advanced-machine-families-r3",
 "objectives": [
  "Trace numeric and word tracks with different ordering keys.",
  "Apply an explicit tie-breaker before moving items.",
  "Compute completion time when tracks have unequal lengths."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "This is a separate invented machine. Each step appends the largest remaining number to the left block and appends the longest remaining word to the right block. Equal-length words are selected in alphabetical order. The unselected middle retains its order; display left, middle, right. Process one from each nonempty category until both are empty.",
 "steps": [
  {
   "h": "1 · Determine the two keys",
   "body": "For 2 ox 9 pear 5 fig, number priority is largest first: 9,5,2. Word priority is length descending: pear (4), fig (3), ox (2). The two tracks use different rules."
  },
  {
   "h": "2 · Trace each block",
   "body": "Step 1 selects 9 and pear: 9 | 2 ox 5 fig | pear, output 9 2 ox 5 fig pear. Step 2 selects 5 and fig: 9 5 | 2 ox | pear fig, output 9 5 2 ox pear fig. Step 3 outputs 9 5 2 pear fig ox."
  },
  {
   "h": "3 · Break equal-length ties",
   "body": "If words are ant and cat, both have three letters. The stated tie-break chooses ant before cat, regardless of their original order. If no tie-break is given and a tie can affect the asked output, the answer may be ambiguous."
  },
  {
   "h": "4 · Unequal track lengths",
   "body": "With four numbers and two words, one of each is processed in each of the first two steps, then only numbers on steps 3 and 4. Under this rule completion takes max(4,2)=4 steps, not 6. If a machine processes a different number of items per step, recompute."
  },
  {
   "h": "5 · Explain and verify",
   "body": "Explain both keys and the tie-break. Check that every selected item occurs once, the middle retains relative order and both tracks are exhausted. Observing a few example outputs can suggest a rule, but may not uniquely determine it; do not assert uniqueness without checking competing rules."
  }
 ],
 "visual": {
  "title": "Two keys and tie handling",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "2 ox 9 pear 5 fig",
    "largest number / longest word",
    "9 and pear first"
   ],
   [
    "step 1",
    "9 | 2 ox 5 fig | pear",
    "9 2 ox 5 fig pear"
   ],
   [
    "step 2",
    "9 5 | 2 ox | pear fig",
    "9 5 2 ox pear fig"
   ],
   [
    "ant / cat",
    "equal length; alphabet tie-break",
    "ant before cat"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "First step",
   "steps": [
    "9 is the largest number; pear has four letters.",
    "Remove both and append to the corresponding blocks."
   ],
   "answer": "9 2 ox 5 fig pear"
  },
  {
   "title": "Second step",
   "steps": [
    "Of remaining numbers 2 and 5 choose 5.",
    "Of remaining words ox and fig choose fig."
   ],
   "answer": "9 5 2 ox pear fig"
  },
  {
   "title": "Unequal tracks",
   "steps": [
    "Four numbers and two words, one of each while available.",
    "Numbers need four parallel steps."
   ],
   "answer": "4 steps"
  }
 ],
 "checks": [
  {
   "q": "Which number is selected first from 2,9,5?",
   "options": [
    "2",
    "5",
    "9",
    "All"
   ],
   "answer": 2,
   "why": "The number key is descending."
  },
  {
   "q": "Which word is selected first from ox, pear, fig?",
   "options": [
    "ox",
    "pear",
    "fig",
    "All"
   ],
   "answer": 1,
   "why": "Pear has four letters, the greatest length."
  },
  {
   "q": "What is step 1 output of the stated example?",
   "options": [
    "9 2 ox 5 fig pear",
    "9 pear 2 ox 5 fig",
    "2 ox 9 pear 5 fig",
    "5 2 ox 9 fig pear"
   ],
   "answer": 0,
   "why": "The blocks are 9 | 2 ox 5 fig | pear."
  },
  {
   "q": "What is step 2 output?",
   "options": [
    "9 5 2 ox pear fig",
    "9 5 2 ox fig pear",
    "9 2 ox 5 fig pear",
    "9 5 pear fig 2 ox"
   ],
   "answer": 0,
   "why": "Append 5 and fig to the respective settled blocks."
  },
  {
   "q": "Which of ant and cat is chosen first under the stated tie-break?",
   "options": [
    "cat",
    "ant",
    "Both at once",
    "Cannot know"
   ],
   "answer": 1,
   "why": "They tie on length, so alphabetical order selects ant."
  },
  {
   "q": "How many steps for four numbers and two words under this parallel rule?",
   "options": [
    "2",
    "3",
    "4",
    "6"
   ],
   "answer": 2,
   "why": "The number track requires four steps; both tracks operate together while nonempty."
  }
 ],
 "misconceptions": [
  "Using alphabetical order as the primary word key rather than the tie-break.",
  "Reversing the right block despite an append rule.",
  "Adding track lengths when selections occur in parallel.",
  "Treating one sample as proof that a rule is unique."
 ],
 "memory": "Separate keys → apply tie-break → trace blocks → check parallel completion and alternative rules.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Number and word tracks may use different keys.",
  "A tie-break must be stated when it changes the answer.",
  "Under this one-per-track rule, steps equal the larger track length."
 ]
},
"reasoning/rx-venn-eligibility/logical-venn-diagrams-category-sets-r1": {
 "key": "reasoning/rx-venn-eligibility/logical-venn-diagrams-category-sets-r1",
 "objectives": [
  "Distinguish all, none, some and unspecified relationships.",
  "Use regions and witnesses to test a conclusion.",
  "Explain why a possible overlap is not necessarily forced."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "A set contains the objects described by a category. In this lesson “all A are B” means no A lies outside B, without asserting that A exists; “some” requires at least one object. Diagrams illustrate models; a conclusion must hold in every model satisfying the premises.",
 "steps": [
  {
   "h": "1 · Read the claims",
   "body": "All A are B means A is a subset of B. No A are B means their intersection is empty. Some A are B means at least one object belongs to both. Some A are not B means at least one A lies outside B."
  },
  {
   "h": "2 · Mark what is forced",
   "body": "For all A are B, the A-outside-B region must be empty; A itself could also be empty. For some A are B, mark a witness inside the intersection. Do not treat an unmarked region as definitely occupied."
  },
  {
   "h": "3 · A possible overlap is not a fact",
   "body": "All mothers are women, and doctors are a separate category name. Without further premises, whether any doctor is a mother is not fixed. One model has no doctors among mothers; another has one person who belongs to both. Each can satisfy the stated inclusion."
  },
  {
   "h": "4 · Check the direction",
   "body": "All A are B does not imply all B are A. For A={1}, B={1,2}, every A is B, but 2 is a B outside A. The reverse inclusion needs its own evidence."
  },
  {
   "h": "5 · Explain with models",
   "body": "Explain which regions are forbidden and where existence is required. To refute a must-follow conclusion, give a model that satisfies every premise but makes the conclusion false. For real categories, use only relations actually given or established by definitions in the problem."
  }
 ],
 "visual": {
  "title": "What a set diagram actually says",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "All A are B",
    "A outside B empty",
    "A may itself be empty"
   ],
   [
    "No A are B",
    "A∩B empty",
    "neither set must exist"
   ],
   [
    "Some A are B",
    "A∩B has a witness",
    "at least one object exists"
   ],
   [
    "All A are B",
    "All B are A",
    "not forced"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Universal without existence",
   "steps": [
    "All A are B.",
    "A={} and B={} satisfy it."
   ],
   "answer": "Some A are B does not necessarily follow"
  },
  {
   "title": "Reverse inclusion",
   "steps": [
    "A={1}, B={1,2}.",
    "Every A is B; 2 is B but not A."
   ],
   "answer": "All B are A is not forced"
  },
  {
   "title": "Overlap",
   "steps": [
    "Mothers are within women.",
    "Doctors may overlap mothers or be disjoint, absent more premises."
   ],
   "answer": "Overlap is possible, not forced"
  }
 ],
 "checks": [
  {
   "q": "What does “all A are B” forbid?",
   "options": [
    "Any A outside B",
    "Any B outside A",
    "An empty A",
    "Any object in both"
   ],
   "answer": 0,
   "why": "The premise requires each A to belong to B."
  },
  {
   "q": "Does “all A are B” alone guarantee an A exists under this convention?",
   "options": [
    "Yes",
    "No",
    "Only when B is empty",
    "Only when A is empty"
   ],
   "answer": 1,
   "why": "The empty set A satisfies the universal statement."
  },
  {
   "q": "What does “some A are B” require?",
   "options": [
    "A witness in both A and B",
    "All B to be A",
    "No A in B",
    "A and B to be empty"
   ],
   "answer": 0,
   "why": "Some means at least one shared object."
  },
  {
   "q": "All A are B. Does all B are A necessarily follow?",
   "options": [
    "Yes",
    "No",
    "Only if B is empty",
    "Always if A is empty"
   ],
   "answer": 1,
   "why": "A={1}, B={1,2} is a counterexample."
  },
  {
   "q": "Mothers are women; no further premises are given. Must some doctor be a mother?",
   "options": [
    "Yes",
    "No",
    "All doctors must be mothers",
    "No women can be doctors"
   ],
   "answer": 1,
   "why": "A model with no doctor-mother overlap satisfies the given inclusion."
  },
  {
   "q": "What refutes a proposed must-follow conclusion?",
   "options": [
    "A model satisfying all premises where it is false",
    "A diagram violating a premise",
    "A single model where it is true",
    "An unrelated claim"
   ],
   "answer": 0,
   "why": "One satisfying counterexample suffices to show a conclusion is not necessary."
  }
 ],
 "misconceptions": [
  "Treating a merely possible overlap as a required witness.",
  "Assuming universal statements create members.",
  "Reversing a subset relation.",
  "Using a counterexample that violates the premises."
 ],
 "memory": "Translate → mark forbidden regions and witnesses → test all models → explain a counterexample.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "All does not assert existence under the stated convention.",
  "Some requires a witness.",
  "Possibility is not necessity."
 ]
},
"reasoning/rx-judgement-lab/venn-arithmetic-sets-with-numbers-r4": {
 "key": "reasoning/rx-judgement-lab/venn-arithmetic-sets-with-numbers-r4",
 "objectives": [
  "Compute only-A, only-B, both and neither for a finite population.",
  "Apply inclusion–exclusion without double counting.",
  "Check whether given counts can describe a valid population."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "A and B are sets within a finite population U. Counts for A and B include anyone in both. “A or B” here means inclusive union: one or both. Counts are whole numbers and no region can be negative.",
 "steps": [
  {
   "h": "1 · Start with the overlap",
   "body": "In a hypothetical population of 100, 60 are in A, 45 are in B and 25 are in both. Put 25 in the overlap first."
  },
  {
   "h": "2 · Subtract the overlap",
   "body": "Only A = 60−25=35; only B = 45−25=20. The 25 overlapping members are already included in each original set total."
  },
  {
   "h": "3 · Find union and neither",
   "body": "A or B = 35+25+20=80, equivalently 60+45−25=80. Neither = 100−80=20. Check all four disjoint regions sum to 100."
  },
  {
   "h": "4 · Detect impossible counts",
   "body": "The overlap cannot exceed either set size. For example A=20, B=30, both=25 is impossible because 25>20. Likewise, a union larger than the population is inconsistent; do not turn a negative region into a valid answer."
  },
  {
   "h": "5 · Explain missing information",
   "body": "Explain the meaning of each region and whether “or” is inclusive. If only population and two set totals are known, overlap may vary within feasible bounds; do not guess a unique union. Example U=10, A=4, B=4 permits overlap 0 or 4, giving unions 8 or 4."
  }
 ],
 "visual": {
  "title": "Count the four regions",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "Only A",
    "60−25",
    "35"
   ],
   [
    "Both",
    "given",
    "25"
   ],
   [
    "Only B",
    "45−25",
    "20"
   ],
   [
    "Neither",
    "100−(60+45−25)",
    "20"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Inclusive union",
   "steps": [
    "60+45 counts the 25 shared members twice.",
    "Subtract 25 once."
   ],
   "answer": "80"
  },
  {
   "title": "Neither",
   "steps": [
    "The union contains 80 of the 100 people.",
    "100−80=20."
   ],
   "answer": "20"
  },
  {
   "title": "Missing overlap",
   "steps": [
    "In U=10, A=4 and B=4, overlap may be 0 or 4.",
    "The union is then 8 or 4."
   ],
   "answer": "Union is not uniquely determined"
  }
 ],
 "checks": [
  {
   "q": "For A=60, B=45 and both=25, how many are only A?",
   "options": [
    "25",
    "35",
    "45",
    "60"
   ],
   "answer": 1,
   "why": "Subtract the overlap: 60−25=35."
  },
  {
   "q": "How many are only B?",
   "options": [
    "20",
    "25",
    "35",
    "45"
   ],
   "answer": 0,
   "why": "45−25=20."
  },
  {
   "q": "How many are in A or B, inclusive?",
   "options": [
    "80",
    "105",
    "130",
    "55"
   ],
   "answer": 0,
   "why": "60+45−25=80."
  },
  {
   "q": "In a population of 100, how many are in neither?",
   "options": [
    "15",
    "20",
    "25",
    "80"
   ],
   "answer": 1,
   "why": "100−80=20."
  },
  {
   "q": "A=20, B=30, both=25. What is true?",
   "options": [
    "Valid",
    "Impossible: overlap exceeds A",
    "Only B is negative",
    "Union is 5"
   ],
   "answer": 1,
   "why": "Every member of the overlap must belong to A; 25 cannot exceed 20."
  },
  {
   "q": "U=10, A=4, B=4, overlap unspecified. Is the union uniquely determined?",
   "options": [
    "Yes, always 8",
    "Yes, always 4",
    "No",
    "Yes, always 10"
   ],
   "answer": 2,
   "why": "Overlap 0 and 4 are both feasible and give unions 8 and 4."
  }
 ],
 "misconceptions": [
  "Adding A and B without subtracting double-counted overlap.",
  "Confusing inclusive “or” with exactly one.",
  "Accepting negative or impossible regions.",
  "Assuming an unspecified overlap."
 ],
 "memory": "Fill both → subtract for only regions → calculate union and neither → verify totals.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Union = A+B−both.",
  "Neither = population−union.",
  "Check feasibility and whether the overlap is supplied."
 ]
},
"reasoning/rx-venn-eligibility/eligibility-tests-condition-checking-r2": {
 "key": "reasoning/rx-venn-eligibility/eligibility-tests-condition-checking-r2",
 "objectives": [
  "Check every condition against stated inclusive thresholds.",
  "Distinguish selection, referral and rejection under an explicit hypothetical policy.",
  "Handle unknown information without automatically treating it as failure."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "This invented exercise is not a real recruitment rule. Ages are completed years; scores are percentages from 0 to 100; degree is yes/no. Select if age≥21, degree=yes and score≥50. Otherwise, refer if age=20, degree=yes and score≥60. Otherwise reject. Selection takes precedence over referral.",
 "steps": [
  {
   "h": "1 · Check the main rule",
   "body": "A candidate aged 21, with a degree and score 50 satisfies all three conditions and is selected. The symbols ≥ include the boundary values 21 and 50."
  },
  {
   "h": "2 · Check the exception separately",
   "body": "A candidate aged 20, with a degree and score 60 fails the main age requirement but satisfies the referral rule. The outcome is refer, not select. The exception does not apply if its degree or score condition fails."
  },
  {
   "h": "3 · Reject when both rules fail",
   "body": "A 20-year-old degree holder scoring 59 fails selection by age and referral by score, so is rejected. A 21-year-old without a degree is also rejected because both rules require a degree."
  },
  {
   "h": "4 · Missing is not automatically failure",
   "body": "If age=21 and degree=yes but score is missing, score 49 gives reject and 50 gives select: the decision is data inadequate. But if degree=no, both rules fail regardless of a missing score, so reject is already determined."
  },
  {
   "h": "5 · Explain the decision",
   "body": "Explain the main-rule checks, the exception checks and the decision. If information is missing, compare all possible completions allowed by the given domain. Use “data inadequate” only if different completions change the outcome, unless the actual question explicitly specifies another procedure."
  }
 ],
 "visual": {
  "title": "Apply each condition and exception",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "21, degree yes, 50",
    "main all true",
    "select"
   ],
   [
    "20, degree yes, 60",
    "referral all true",
    "refer"
   ],
   [
    "20, degree yes, 59",
    "both rules fail",
    "reject"
   ],
   [
    "21, degree yes, score unknown",
    "49 rejects; 50 selects",
    "data inadequate"
   ],
   [
    "21, degree no, score unknown",
    "degree fails both",
    "reject"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Inclusive threshold",
   "steps": [
    "Age 21, degree yes, score 50.",
    "All main thresholds are met."
   ],
   "answer": "Select"
  },
  {
   "title": "Referral",
   "steps": [
    "Age 20, degree yes, score 60.",
    "Main rule fails but referral conditions hold."
   ],
   "answer": "Refer"
  },
  {
   "title": "Unknown score",
   "steps": [
    "Age 21, degree yes, score unknown.",
    "49 rejects but 50 selects."
   ],
   "answer": "Data inadequate"
  }
 ],
 "checks": [
  {
   "q": "Age 21, degree yes, score 50: what is the outcome?",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 0,
   "why": "Both inclusive thresholds and the degree condition are met."
  },
  {
   "q": "Age 20, degree yes, score 60: what is the outcome?",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 1,
   "why": "The referral rule applies exactly at both its boundaries."
  },
  {
   "q": "Age 20, degree yes, score 59: what is the outcome?",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 2,
   "why": "Age fails selection and score fails referral."
  },
  {
   "q": "Age 21, degree no, score unknown: what is the outcome?",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 2,
   "why": "Both rules require a degree, regardless of score."
  },
  {
   "q": "Age 21, degree yes, score unknown: what is the outcome?",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 3,
   "why": "Scores 49 and 50 lead to different outcomes."
  },
  {
   "q": "What does a referral mean in this example?",
   "options": [
    "Automatic selection",
    "Automatic rejection",
    "A separate outcome for further consideration",
    "The same as unknown data"
   ],
   "answer": 2,
   "why": "The hypothetical policy distinguishes referral from selection and rejection."
  }
 ],
 "misconceptions": [
  "Using > instead of ≥ at a threshold.",
  "Treating referral as automatic selection.",
  "Assuming missing data fails a condition.",
  "Declaring data inadequate when a known failure already fixes the outcome."
 ],
 "memory": "Check main rule → check exception → compare possible completions → explain verdict.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Thresholds are inclusive as stated.",
  "Referral is a separate outcome.",
  "Unknown data matters only if it can change the outcome under this policy."
 ]
},
"reasoning/rx-judgement-lab/eligibility-decision-making-marathon-r5": {
 "key": "reasoning/rx-judgement-lab/eligibility-decision-making-marathon-r5",
 "objectives": [
  "Apply a multi-condition hypothetical decision policy to several cases.",
  "Distinguish fail, pass and unknown conditions.",
  "Explain a definite verdict or a genuine missing-data ambiguity."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "This exercise uses a fictional policy, not real recruitment criteria. Ages are completed years, scores are percentages 0–100, and degree is yes/no. Select when age≥21, degree=yes and score≥50. Otherwise refer to the review panel when age=20, degree=yes and score≥60. Otherwise reject. Selection is tested before referral.",
 "steps": [
  {
   "h": "1 · Make a row for each candidate",
   "body": "Use columns age, degree, score, main rule, referral and outcome. Case A: age 21, degree yes, score 50 → select. Case B: age 20, degree yes, score 60 → refer to review panel."
  },
  {
   "h": "2 · Check all conditions",
   "body": "Case C: age 20, degree yes, score 59 → reject. Case D: age 22, degree no, score 90 → reject: a high score does not replace the required degree."
  },
  {
   "h": "3 · Compare unknown completions",
   "body": "Case E: age 20, degree yes, score unknown. A score of 59 gives reject and 60 gives refer, so data inadequate. Case F: age 19, degree yes, score unknown is rejected for every score: neither age condition can be met."
  },
  {
   "h": "4 · Interpret the named outcome",
   "body": "Referral is to the specified review panel and is not selection. Apply the exact policy priority rather than making assumptions about the panel’s eventual decision."
  },
  {
   "h": "5 · Explain and audit the grid",
   "body": "Explain the failing and passing conditions for each row, and for an unknown give two permitted completions when outcomes differ. Recheck boundaries, domain and the named recipient. Other questions may define exceptions and unknown-data handling differently."
  }
 ],
 "visual": {
  "title": "Case table: compare every outcome",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "A: 21 / yes / 50",
    "main satisfied",
    "select"
   ],
   [
    "B: 20 / yes / 60",
    "referral satisfied",
    "refer to review panel"
   ],
   [
    "C: 20 / yes / 59",
    "neither rule satisfied",
    "reject"
   ],
   [
    "E: 20 / yes / unknown",
    "59 rejects, 60 refers",
    "data inadequate"
   ],
   [
    "F: 19 / yes / unknown",
    "both ages fail",
    "reject"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Case A",
   "steps": [
    "21≥21, degree yes, 50≥50.",
    "All main requirements hold."
   ],
   "answer": "Select"
  },
  {
   "title": "Case E",
   "steps": [
    "Score 59 rejects; score 60 refers.",
    "Both scores are allowed by the domain."
   ],
   "answer": "Data inadequate"
  },
  {
   "title": "Case F",
   "steps": [
    "Age 19 meets neither age condition.",
    "Changing the score cannot change that."
   ],
   "answer": "Reject"
  }
 ],
 "checks": [
  {
   "q": "Case A: age 21, degree yes, score 50.",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 0,
   "why": "The main rule includes both boundary values."
  },
  {
   "q": "Case B: age 20, degree yes, score 60.",
   "options": [
    "Select",
    "Refer to review panel",
    "Reject",
    "Data inadequate"
   ],
   "answer": 1,
   "why": "All referral conditions are met."
  },
  {
   "q": "Case C: age 20, degree yes, score 59.",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 2,
   "why": "Selection fails by age and referral by score."
  },
  {
   "q": "Case D: age 22, degree no, score 90.",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 2,
   "why": "Both rules require a degree."
  },
  {
   "q": "Case E: age 20, degree yes, score unknown.",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 3,
   "why": "A score of 59 rejects while 60 refers."
  },
  {
   "q": "Case F: age 19, degree yes, score unknown.",
   "options": [
    "Select",
    "Refer",
    "Reject",
    "Data inadequate"
   ],
   "answer": 2,
   "why": "Age 19 satisfies neither age condition, whatever the score."
  }
 ],
 "misconceptions": [
  "Treating a referral as a selection.",
  "Ignoring one failed requirement because another is strong.",
  "Assuming all missing fields make the verdict unknown.",
  "Importing these invented thresholds into real recruitment."
 ],
 "memory": "Evaluate each row → compare main and exception → test unknown completions → justify the outcome.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "The policy is hypothetical.",
  "A single known failure may settle every possible completion.",
  "For ambiguous missing data, exhibit two different outcomes."
 ]
},
"reasoning/rx-blood-lab/coded-blood-relations-a-b-means-r1": {
 "key": "reasoning/rx-blood-lab/coded-blood-relations-a-b-means-r1",
 "objectives": [
  "Apply the current question’s relation legend in the stated direction.",
  "Draw a small family chain before naming the asked relationship.",
  "Recognise when a reverse relationship or gender is undetermined."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "For the first examples only, “X + Y” means X is the father of Y and “X × Y” means X is the mother of Y. Every new question may define different symbols. A parent link is directional: X being Y’s parent does not make Y X’s parent.",
 "steps": [
  {
   "h": "1 · Copy the current legend",
   "body": "A + B means A is B’s father. A × B means A is B’s mother. The person left of the symbol has the named relation to the person on the right."
  },
  {
   "h": "2 · Decode each adjacent link",
   "body": "A + B × C gives A father of B and B mother of C. First draw A → B → C using parent-to-child arrows; label A father and B mother. A is C’s maternal grandfather because A is the father of C’s mother."
  },
  {
   "h": "3 · Ask the direction carefully",
   "body": "In that chain C is A’s grandchild. The clues do not specify whether C is male or female, so “grandson” and “granddaughter” are not forced."
  },
  {
   "h": "4 · Reset the legend",
   "body": "In another problem, + may mean sister rather than father. For X + Y under that new legend, X is Y’s sister. Never import the previous legend into the new problem."
  },
  {
   "h": "5 · Explain limitations",
   "body": "Explain each decoded link and the asked relationship. A symbol that is not defined cannot be guessed. Avoid assuming gender from a name or a generic “parent” or “sibling” link; use only explicitly stated facts."
  }
 ],
 "visual": {
  "title": "Decode family links one at a time",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "A + B",
    "+ means father of",
    "A is father of B"
   ],
   [
    "B × C",
    "× means mother of",
    "B is mother of C"
   ],
   [
    "A + B × C",
    "A → B → C",
    "A is C’s maternal grandfather"
   ],
   [
    "reverse question",
    "C relative to A",
    "grandchild; gender unstated"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Two links",
   "steps": [
    "A + B means A father of B; B × C means B mother of C.",
    "A is father of C’s mother."
   ],
   "answer": "Maternal grandfather"
  },
  {
   "title": "Reverse",
   "steps": [
    "The chain establishes C as A’s grandchild.",
    "No clue specifies C’s gender."
   ],
   "answer": "Grandchild, not necessarily grandson or granddaughter"
  },
  {
   "title": "New legend",
   "steps": [
    "In a separate question + means sister of.",
    "X + Y identifies X as Y’s sister."
   ],
   "answer": "X is Y’s sister"
  }
 ],
 "checks": [
  {
   "q": "With + meaning father of, A + B says what?",
   "options": [
    "A is B’s father",
    "B is A’s father",
    "A is B’s mother",
    "A is B’s child"
   ],
   "answer": 0,
   "why": "The left person is father of the right person."
  },
  {
   "q": "With × meaning mother of, B × C says what?",
   "options": [
    "C is B’s mother",
    "B is C’s mother",
    "B is C’s father",
    "B is C’s sister"
   ],
   "answer": 1,
   "why": "The legend fixes B as the mother of C."
  },
  {
   "q": "A + B × C under the first legend: how is A related to C?",
   "options": [
    "Maternal grandfather",
    "Paternal grandfather",
    "Brother",
    "Father"
   ],
   "answer": 0,
   "why": "A is the father of C’s mother B."
  },
  {
   "q": "In that chain, what must C be to A?",
   "options": [
    "Grandson",
    "Granddaughter",
    "Grandchild",
    "Son"
   ],
   "answer": 2,
   "why": "C is a grandchild; C’s gender is not stated."
  },
  {
   "q": "In a new question + means sister of. What does X + Y mean?",
   "options": [
    "X is Y’s father",
    "X is Y’s sister",
    "Y is X’s sister",
    "X is Y’s mother"
   ],
   "answer": 1,
   "why": "Use the new question’s legend and preserve its direction."
  },
  {
   "q": "What if a required symbol has no meaning defined by the question?",
   "options": [
    "Reuse the previous legend",
    "Guess from its shape",
    "Its meaning is not determined from the given information",
    "Assume father"
   ],
   "answer": 2,
   "why": "An undefined symbol cannot be decoded without additional information."
  }
 ],
 "misconceptions": [
  "Reversing the person order in the legend.",
  "Assigning gender from a name.",
  "Reusing a previous question’s symbols.",
  "Calling an unspecified grandchild a grandson or granddaughter."
 ],
 "memory": "Copy legend → decode links → draw arrows → answer in the requested direction → check missing facts.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Each symbol’s meaning is question-specific.",
  "Relation direction matters.",
  "Do not infer unstated gender."
 ]
},
"reasoning/rx-blood-lab/pointing-photo-advanced-folds-r3": {
 "key": "reasoning/rx-blood-lab/pointing-photo-advanced-folds-r3",
 "objectives": [
  "Unpack nested possessive phrases from the named anchor.",
  "Compare paternal and maternal branches without assuming one.",
  "Show distinct family trees when the clues do not force a unique relation."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "Use ordinary parent-child relationships explicitly stated in the examples. “Only son” means exactly one son, not the only child: daughters can also exist. The word “grandfather” alone does not specify whether he is paternal or maternal.",
 "steps": [
  {
   "h": "1 · Find the anchor",
   "body": "A speaker says “my grandfather’s only son”. Start at the speaker’s grandfather G; identify his only son S. Nothing yet says which of G’s children is the speaker’s parent."
  },
  {
   "h": "2 · First possible branch",
   "body": "If the speaker is a child of S, then S is the speaker’s father. If S has a daughter D distinct from the speaker, D is the speaker’s sister."
  },
  {
   "h": "3 · A second possible branch",
   "body": "If the speaker is a child of G’s daughter M, then S is the speaker’s maternal uncle. S’s daughter D is the speaker’s cousin. G still has only one son; having a daughter M does not contradict that."
  },
  {
   "h": "4 · Do not let options create facts",
   "body": "The phrase “daughter of my grandfather’s only son” can therefore describe a sister or a cousin under these two models. If the speaker might be that daughter, self is another possibility unless the problem excludes it. A multiple-choice list cannot by itself establish a missing branch."
  },
  {
   "h": "5 · Explain a determined version",
   "body": "If the question explicitly says G’s only son is the speaker’s father, and his daughter D is not the speaker, D is the speaker’s sister. Explain the added premise and show a countermodel whenever the original clues allow another relation."
  }
 ],
 "visual": {
  "title": "Unfold the family chain without guessing",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "G has only son S",
    "speaker is S’s child",
    "S is father"
   ],
   [
    "G has son S and daughter M",
    "speaker is M’s child",
    "S is maternal uncle"
   ],
   [
    "D is daughter of S",
    "speaker is M’s child",
    "D is cousin"
   ],
   [
    "D is daughter of S",
    "speaker is S’s child, D distinct",
    "D is sister"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Father branch",
   "steps": [
    "G’s only son S is the speaker’s father.",
    "D is S’s daughter, distinct from the speaker."
   ],
   "answer": "D is the speaker’s sister"
  },
  {
   "title": "Uncle branch",
   "steps": [
    "G has daughter M and only son S; speaker is M’s child.",
    "D is S’s daughter."
   ],
   "answer": "D is the speaker’s cousin"
  },
  {
   "title": "No unique branch",
   "steps": [
    "Both trees satisfy G having exactly one son.",
    "They give different relations for D."
   ],
   "answer": "The relation is not uniquely determined"
  }
 ],
 "checks": [
  {
   "q": "What does “grandfather’s only son” exclude?",
   "options": [
    "All daughters of the grandfather",
    "A second son of the grandfather",
    "A daughter of the son",
    "A maternal grandfather"
   ],
   "answer": 1,
   "why": "It says exactly one son, not exactly one child."
  },
  {
   "q": "If S is the speaker’s father and D is S’s other daughter, how is D related?",
   "options": [
    "Sister",
    "Cousin",
    "Aunt",
    "Mother"
   ],
   "answer": 0,
   "why": "D and the speaker share father S and are distinct."
  },
  {
   "q": "If the speaker is G’s daughter M’s child and S is G’s son, how is S related to the speaker?",
   "options": [
    "Father",
    "Maternal uncle",
    "Brother",
    "Grandfather"
   ],
   "answer": 1,
   "why": "S is the brother of the speaker’s mother M."
  },
  {
   "q": "In that maternal-uncle branch, S’s daughter D is the speaker’s what?",
   "options": [
    "Sister",
    "Mother",
    "Cousin",
    "Grandmother"
   ],
   "answer": 2,
   "why": "D and the speaker are children of siblings S and M."
  },
  {
   "q": "With no branch specified, is D uniquely identified as sister?",
   "options": [
    "Yes",
    "No",
    "Only if G has a daughter",
    "Only if D has a child"
   ],
   "answer": 1,
   "why": "Father and maternal-uncle branches produce different valid relationships."
  },
  {
   "q": "If D is not stated distinct from the speaker, what additional possibility can matter?",
   "options": [
    "D may be the speaker",
    "D must be male",
    "G has no daughters",
    "S must be the mother"
   ],
   "answer": 0,
   "why": "A daughter of S could be the speaker unless excluded."
  }
 ],
 "misconceptions": [
  "Treating only son as only child.",
  "Assuming a grandfather is paternal without a clue.",
  "Using answer options as a substitute for missing facts.",
  "Forgetting that the person described may be the speaker."
 ],
 "memory": "Anchor → unfold each link → test paternal and maternal branches → answer only what is forced.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Only son does not exclude daughters.",
  "A grandfather’s only son may be father or maternal uncle.",
  "Distinct satisfying trees disprove a unique relation."
 ]
},
"reasoning/rx-direction-lab/turn-tracking-facing-after-many-turns-r2": {
 "key": "reasoning/rx-direction-lab/turn-tracking-facing-after-many-turns-r2",
 "objectives": [
  "Track clockwise and anticlockwise turns from the current direction.",
  "Handle 45°, 90° and 180° turns under a stated compass convention.",
  "Distinguish facing from movement and final location."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "Use an eight-point compass ordered clockwise N, NE, E, SE, S, SW, W, NW. A right turn is clockwise and a left turn is anticlockwise. Unless otherwise stated, a right or left turn means 90°; turning in place alone does not change location.",
 "steps": [
  {
   "h": "1 · Start from current facing",
   "body": "Facing north, a 90° right turn gives east. Facing south, a 90° right turn gives west. Left and right belong to the person’s current facing, not the page."
  },
  {
   "h": "2 · Follow every turn",
   "body": "Start SE. Right 90° → SW; left 90° → SE; turn 180° → NW. Record each new facing before applying the next instruction."
  },
  {
   "h": "3 · Use eight compass points",
   "body": "A 45° right turn from north gives NE; 45° left from north gives NW. A 90° turn moves two positions on the eight-point list, a 180° turn four."
  },
  {
   "h": "4 · Full turns and location",
   "body": "Four 90° right turns restore the initial facing. Turning alone leaves position unchanged; walking after a turn changes position. A final facing direction does not by itself reveal the final location."
  },
  {
   "h": "5 · Explain and check",
   "body": "Explain the starting facing, turn angle and clockwise direction at each step. If an angle or turning convention is absent and matters, state the assumption instead of inventing a uniquely determined answer."
  }
 ],
 "visual": {
  "title": "Turn from the current facing",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "Facing N, right 90°",
    "clockwise two positions",
    "E"
   ],
   [
    "Facing S, right 90°",
    "clockwise two positions",
    "W"
   ],
   [
    "Facing N, left 45°",
    "anticlockwise one position",
    "NW"
   ],
   [
    "SE → right 90° → left 90° → 180°",
    "SW → SE → NW",
    "NW"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Right from south",
   "steps": [
    "On the clockwise compass S → SW → W.",
    "A right 90° turn is two 45° steps."
   ],
   "answer": "West"
  },
  {
   "title": "Three turns",
   "steps": [
    "SE → SW after right 90°.",
    "SW → SE after left 90°, then SE → NW after 180°."
   ],
   "answer": "North-west"
  },
  {
   "title": "No walking",
   "steps": [
    "A person turns in place.",
    "No movement is specified."
   ],
   "answer": "Position stays unchanged"
  }
 ],
 "checks": [
  {
   "q": "Facing north, turn right 90°. Which way now?",
   "options": [
    "E",
    "W",
    "S",
    "N"
   ],
   "answer": 0,
   "why": "Clockwise 90° from north is east."
  },
  {
   "q": "Facing south, turn right 90°.",
   "options": [
    "E",
    "W",
    "N",
    "S"
   ],
   "answer": 1,
   "why": "Clockwise 90° from south is west."
  },
  {
   "q": "Facing north, turn left 45°.",
   "options": [
    "NE",
    "NW",
    "SE",
    "SW"
   ],
   "answer": 1,
   "why": "One 45° step anticlockwise from north is north-west."
  },
  {
   "q": "Start SE; right 90°, left 90°, then 180°.",
   "options": [
    "NE",
    "NW",
    "SE",
    "SW"
   ],
   "answer": 1,
   "why": "SE→SW→SE→NW."
  },
  {
   "q": "What do four right turns of 90° do to facing?",
   "options": [
    "Reverse it",
    "Restore it",
    "Turn it left 90°",
    "Determine position"
   ],
   "answer": 1,
   "why": "Four quarter-turns complete a full rotation."
  },
  {
   "q": "A person turns in place but does not walk. What changes?",
   "options": [
    "Position only",
    "Facing may change but position does not",
    "Position and distance from start necessarily change",
    "Neither facing nor position can change"
   ],
   "answer": 1,
   "why": "Turning in place changes orientation, not location."
  }
 ],
 "misconceptions": [
  "Using page-relative right instead of the person’s right.",
  "Assuming a 45° turn is a quarter-turn.",
  "Updating the starting facing instead of the current facing.",
  "Confusing facing with position."
 ],
 "memory": "Start facing → apply angle and turn direction → update facing → track movement separately.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Right is clockwise under the stated convention.",
  "Record every turn from the current facing.",
  "A turn in place does not move the person."
 ]
},
"reasoning/rx-direction-lab/combined-distance-direction-sets-r4": {
 "key": "reasoning/rx-direction-lab/combined-distance-direction-sets-r4",
 "objectives": [
  "Convert movements into signed east–west and north–south components.",
  "Calculate displacement distance and direction from the starting point.",
  "Distinguish the last movement and facing from net displacement."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "Use east as +x and north as +y, with all distances in the same unit. Start at (0,0). A direction from the start describes the endpoint relative to the start. Straight-line displacement assumes a flat grid and no obstacles; path length adds the distances actually walked.",
 "steps": [
  {
   "h": "1 · Add components",
   "body": "Walk 6 km east, 8 km north and 2 km west. The final x-coordinate is 6−2=4 km; y=8 km. The endpoint is north-east of the start."
  },
  {
   "h": "2 · Distance versus path",
   "body": "Straight-line displacement is √(4²+8²)=√80=4√5 km, approximately 8.94 km. The path walked is 6+8+2=16 km. These are different questions."
  },
  {
   "h": "3 · Trace turns and movement",
   "body": "Start facing north. Walk 4 km, turn right 90° and walk 3 km. Endpoint is (3,4), facing east. Distance from start is 5 km by the 3–4–5 triangle; direction from start is north-east, not east."
  },
  {
   "h": "4 · Handle axes and zero",
   "body": "If net x=0 and y=−7, the endpoint is 7 km due south. If both components are zero, the endpoint is the starting point and there is no unique direction from start."
  },
  {
   "h": "5 · Explain and verify",
   "body": "Explain how each leg contributes to x or y, then use √(x²+y²). Check whether the question asks for path length, current facing, direction from start or direction back to start; the last is opposite to the nonzero displacement direction."
  }
 ],
 "visual": {
  "title": "Net movement and final facing",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "6 E, 8 N, 2 W",
    "(4,8)",
    "√80 km, NE"
   ],
   [
    "4 N, then 3 E",
    "(3,4)",
    "5 km, NE; facing E"
   ],
   [
    "net (0,−7)",
    "south axis",
    "7 km, S"
   ],
   [
    "net (0,0)",
    "same point",
    "0 km; no unique direction"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Path and displacement",
   "steps": [
    "6 east, 8 north, 2 west gives (4,8).",
    "Path=16; displacement=√80."
   ],
   "answer": "√80 km north-east"
  },
  {
   "title": "Turn and walk",
   "steps": [
    "4 north then turn right and walk 3 east.",
    "Position (3,4), distance √25=5."
   ],
   "answer": "5 km NE; facing east"
  },
  {
   "title": "Return to start",
   "steps": [
    "Net east–west and north–south are both zero.",
    "The endpoint is the starting point."
   ],
   "answer": "0 km, direction from start not unique"
  }
 ],
 "checks": [
  {
   "q": "6 east, 8 north, 2 west: what is the final coordinate?",
   "options": [
    "(4,8)",
    "(8,4)",
    "(6,10)",
    "(4,−8)"
   ],
   "answer": 0,
   "why": "East–west 6−2=4; north–south 8."
  },
  {
   "q": "For that walk, what is the straight-line distance?",
   "options": [
    "16",
    "√80",
    "12",
    "8"
   ],
   "answer": 1,
   "why": "The legs of the displacement triangle are 4 and 8."
  },
  {
   "q": "What is the path length of that walk?",
   "options": [
    "√80",
    "10",
    "16",
    "4"
   ],
   "answer": 2,
   "why": "Add all three walked legs: 6+8+2=16."
  },
  {
   "q": "Start north, walk 4, turn right, walk 3. Direction from start?",
   "options": [
    "East",
    "North",
    "North-east",
    "South-west"
   ],
   "answer": 2,
   "why": "The endpoint is 3 east and 4 north of start."
  },
  {
   "q": "For that last walk, what is the final facing?",
   "options": [
    "North",
    "East",
    "North-east",
    "West"
   ],
   "answer": 1,
   "why": "A right 90° turn from north faces east."
  },
  {
   "q": "If net x=0 and y=0, what direction is the endpoint from the start?",
   "options": [
    "North",
    "East",
    "South-west",
    "No unique direction"
   ],
   "answer": 3,
   "why": "The endpoint coincides with the starting point."
  }
 ],
 "misconceptions": [
  "Adding path length when asked for straight-line displacement.",
  "Using final facing as direction from the start.",
  "Forgetting to subtract opposite movements.",
  "Assigning a unique compass direction to zero displacement."
 ],
 "memory": "Track facing → translate each leg to components → sum → identify the exact requested quantity.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Path length and displacement are different.",
  "Direction from start comes from net components.",
  "Zero displacement has no unique compass direction."
 ]
},
"reasoning/rx-direction-lab/shortest-distance-pythagoras-in-disguise-r1": {
 "key": "reasoning/rx-direction-lab/shortest-distance-pythagoras-in-disguise-r1",
 "objectives": [
  "Combine opposite movements along each axis.",
  "Use Pythagoras to find straight-line distance under a flat-grid assumption.",
  "Distinguish exact answers, approximations and zero displacement."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "All movements are on a flat grid, with east and north positive and distances in the same unit. The shortest distance here means a straight line on that plane, with no obstacles. The walked path and straight-line displacement are different quantities.",
 "steps": [
  {
   "h": "1 · Cancel opposite movements",
   "body": "For 6 km east, 8 km north, 2 km west, net eastward movement is 6−2=4 km and net northward movement is 8 km. Endpoint relative to start is (4,8)."
  },
  {
   "h": "2 · Draw a right triangle",
   "body": "The perpendicular legs are 4 and 8. Pythagoras gives distance √(4²+8²)=√80=4√5 km. Its approximate decimal is 8.94 km, not exactly 9 km."
  },
  {
   "h": "3 · Separate route and displacement",
   "body": "Path length is 6+8+2=16 km. The straight line from start to endpoint is √80 km. When returning from endpoint to start, the distance is the same, while direction is opposite."
  },
  {
   "h": "4 · Check an axis or the start",
   "body": "Walking 5 east and 5 west returns to the start. The displacement distance is 0, even though the path length is 10. A zero displacement has no unique compass direction."
  },
  {
   "h": "5 · Explain and verify",
   "body": "Explain each signed sum and the triangle. Check units, distinguish exact and approximate forms, and avoid using the formula as a real-world route distance when roads, obstacles or surface geometry change the assumptions."
  }
 ],
 "visual": {
  "title": "Use net displacement, not path length",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "6 E, 8 N, 2 W",
    "net (4,8)",
    "√80 km NE"
   ],
   [
    "3 E, 4 N",
    "net (3,4)",
    "5 km NE"
   ],
   [
    "5 E, 5 W",
    "net (0,0)",
    "0 km displacement"
   ],
   [
    "same example",
    "path 6+8+2",
    "16 km walked"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Three legs",
   "steps": [
    "6−2=4 east; 8 north.",
    "Distance √(16+64)=√80=4√5."
   ],
   "answer": "√80 km"
  },
  {
   "title": "Three-four-five",
   "steps": [
    "3 east and 4 north are perpendicular.",
    "√(3²+4²)=√25."
   ],
   "answer": "5 km"
  },
  {
   "title": "Return",
   "steps": [
    "5 east and 5 west cancel.",
    "The endpoint is the start."
   ],
   "answer": "0 km displacement, 10 km path"
  }
 ],
 "checks": [
  {
   "q": "6 east, 8 north, 2 west: net eastward distance?",
   "options": [
    "2 km",
    "4 km",
    "6 km",
    "8 km"
   ],
   "answer": 1,
   "why": "6−2=4 km east."
  },
  {
   "q": "What is the exact displacement distance for that walk?",
   "options": [
    "16 km",
    "√80 km",
    "9 km",
    "12 km"
   ],
   "answer": 1,
   "why": "The right-triangle legs are 4 and 8, giving √80."
  },
  {
   "q": "What is the path length of that walk?",
   "options": [
    "16 km",
    "√80 km",
    "8 km",
    "4 km"
   ],
   "answer": 0,
   "why": "Add the three walked legs: 6+8+2."
  },
  {
   "q": "3 km east, 4 km north: shortest flat-grid distance?",
   "options": [
    "3 km",
    "4 km",
    "5 km",
    "7 km"
   ],
   "answer": 2,
   "why": "√(9+16)=5."
  },
  {
   "q": "5 km east then 5 km west: displacement distance?",
   "options": [
    "0 km",
    "5 km",
    "10 km",
    "25 km"
   ],
   "answer": 0,
   "why": "The endpoint is the start."
  },
  {
   "q": "Which statement about √80 km is correct?",
   "options": [
    "Exactly 9 km",
    "About 8.94 km",
    "Exactly 8 km",
    "Exactly 80 km"
   ],
   "answer": 1,
   "why": "4√5 is approximately 8.94; it is not exactly 9."
  }
 ],
 "misconceptions": [
  "Adding path length instead of net components.",
  "Rounding an approximation as if exact.",
  "Using the formula for obstructed routes without a flat-grid assumption.",
  "Assigning a direction to zero displacement."
 ],
 "memory": "Cancel opposite legs → form perpendicular components → apply Pythagoras → identify exact question.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Net movement, not total walking, determines displacement.",
  "√80=4√5≈8.94.",
  "Return to start gives zero displacement."
 ]
},
"reasoning/rx-direction-lab/shadow-sun-advanced-sets-r3": {
 "key": "reasoning/rx-direction-lab/shadow-sun-advanced-sets-r3",
 "objectives": [
  "Infer a shadow direction opposite a specified horizontal light source.",
  "Map a person’s left or right to a compass direction.",
  "Recognise when time alone does not supply the necessary direction."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "These are idealised compass puzzles: a vertical object casts a horizontal shadow opposite the specified horizontal direction to the light source. “Right” and “left” are relative to the person facing a stated direction. Ignore shadows if the source has no horizontal component; actual sun direction depends on location, date and time.",
 "steps": [
  {
   "h": "1 · Opposite the source",
   "body": "If the question explicitly says the sun is due east, the horizontal shadow points west. If the sun is due west, the shadow points east. These are stated assumptions, not universal exact positions for every morning or evening."
  },
  {
   "h": "2 · Map the person’s sides",
   "body": "Facing north: right east, left west. Facing east: right south, left north. Facing south: right west, left east. Facing west: right north, left south."
  },
  {
   "h": "3 · Work backwards from a side",
   "body": "Suppose the sun is explicitly due east and the shadow lies to a person’s left. The shadow is west, so the person’s left is west. Facing north has left west; the person faces north."
  },
  {
   "h": "4 · Try another case",
   "body": "If the sun is explicitly due west and the shadow is on the person’s right, shadow is east. Right east corresponds to facing north. Verify using the side table, not an intuition about the page."
  },
  {
   "h": "5 · Explain the limits",
   "body": "Explain the stated source direction, opposite shadow direction and which facing makes the side fit. “Morning” alone does not establish exact due east without a simplifying convention; if the necessary compass direction is unstated, a unique answer may not follow."
  }
 ],
 "visual": {
  "title": "Use the stated light direction",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "Facing N",
    "left W / right E",
    "relative to person"
   ],
   [
    "Facing E",
    "left N / right S",
    "relative to person"
   ],
   [
    "Facing S",
    "left E / right W",
    "relative to person"
   ],
   [
    "Facing W",
    "left S / right N",
    "relative to person"
   ],
   [
    "Source E",
    "shadow W",
    "idealised horizontal opposite"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Left shadow",
   "steps": [
    "Sun is explicitly due east, so shadow is west.",
    "The left of a north-facing person is west."
   ],
   "answer": "Facing north"
  },
  {
   "title": "Right shadow",
   "steps": [
    "Sun is explicitly due west, so shadow is east.",
    "The right of a north-facing person is east."
   ],
   "answer": "Facing north"
  },
  {
   "title": "Missing assumption",
   "steps": [
    "The prompt says only “morning” but gives no compass convention.",
    "Exact sun direction cannot be inferred from that word alone."
   ],
   "answer": "Do not claim an exact unique answer without further information"
  }
 ],
 "checks": [
  {
   "q": "Under the stated idealised model, source due east gives shadow in which direction?",
   "options": [
    "East",
    "West",
    "North",
    "South"
   ],
   "answer": 1,
   "why": "The horizontal shadow points opposite the source."
  },
  {
   "q": "Facing south, which way is the person’s right?",
   "options": [
    "East",
    "West",
    "North",
    "South"
   ],
   "answer": 1,
   "why": "Right of south is west."
  },
  {
   "q": "Sun due east; shadow on the person’s left. Which way does the person face?",
   "options": [
    "North",
    "South",
    "East",
    "West"
   ],
   "answer": 0,
   "why": "Shadow is west; left of north is west."
  },
  {
   "q": "Sun due west; shadow on the person’s right. Which way does the person face?",
   "options": [
    "North",
    "South",
    "East",
    "West"
   ],
   "answer": 0,
   "why": "Shadow is east; right of north is east."
  },
  {
   "q": "Facing east, which way is the person’s left?",
   "options": [
    "North",
    "South",
    "East",
    "West"
   ],
   "answer": 0,
   "why": "Left from east is north."
  },
  {
   "q": "Does “morning” alone establish that the sun is exactly due east everywhere?",
   "options": [
    "Yes",
    "No",
    "Only if the person faces north",
    "Only if the shadow points north"
   ],
   "answer": 1,
   "why": "Actual direction depends on location, date and time; use any stated idealisation."
  }
 ],
 "misconceptions": [
  "Treating an idealised due-east sun as an exact fact for every morning.",
  "Using page-relative left/right.",
  "Forgetting that a shadow is opposite the source.",
  "Assigning a compass direction without sufficient information."
 ],
 "memory": "Read the stated light direction → reverse it → match the person’s side → check assumptions.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Use specified, not assumed, source direction.",
  "Left and right depend on facing.",
  "Real sun direction varies with place, date and time."
 ]
},
"reasoning/rx-blood-lab/generations-in-laws-bengali-relation-words-r2": {
 "key": "reasoning/rx-blood-lab/generations-in-laws-bengali-relation-words-r2",
 "objectives": [
  "Trace specified parent, sibling and marriage links in order.",
  "Use a supplied relation-word glossary rather than guessing.",
  "Distinguish a spouse’s parent from a biological parent."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "For these examples, relationships are as explicitly stated; a parent arrow runs from parent to child. A marriage link is separate from a parent arrow. In the supplied glossary only, “mama” means mother’s brother and “masi” means mother’s sister; language usage can vary and the question’s definition governs.",
 "steps": [
  {
   "h": "1 · Follow the mother branch",
   "body": "M is P’s mother. U is M’s brother. U is P’s maternal uncle; under the lesson’s supplied glossary, U is P’s mama. The path is P → mother M → brother U."
  },
  {
   "h": "2 · Follow the father branch",
   "body": "F is P’s father and T is F’s sister. T is P’s paternal aunt. A sibling of the mother and a sibling of the father belong to different branches."
  },
  {
   "h": "3 · Trace an in-law",
   "body": "A is married to B. C is B’s father. C is A’s father-in-law under this relationship convention. The path crosses a marriage link A—B, then a parent link C→B; C is not thereby A’s biological father."
  },
  {
   "h": "4 · Do not infer a parent from marriage",
   "body": "F is P’s father and S is F’s spouse. These two facts alone do not establish that S is P’s mother or parent. S might be P’s other parent, or might have married F after P was born; more information is needed."
  },
  {
   "h": "5 · Explain direction and terms",
   "body": "Explain the path from the person asked about to the named relative. Do not infer a spouse’s gender or a child’s parentage from a name or an unstated social convention. If a glossary or cultural term is not specified and has multiple meanings, ask for context."
  }
 ],
 "visual": {
  "title": "Separate parent links from marriage links",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "P → mother M → M’s brother U",
    "maternal branch",
    "U is maternal uncle"
   ],
   [
    "P → father F → F’s sister T",
    "paternal branch",
    "T is paternal aunt"
   ],
   [
    "A—B; C→B",
    "spouse’s father",
    "C is A’s father-in-law"
   ],
   [
    "F→P; F—S",
    "parent plus marriage",
    "S’s parenthood unstated"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Maternal uncle",
   "steps": [
    "M is P’s mother, U is M’s brother.",
    "The path goes through P’s mother."
   ],
   "answer": "U is P’s maternal uncle"
  },
  {
   "title": "In-law",
   "steps": [
    "A is married to B; C is B’s father.",
    "C is the father of A’s spouse."
   ],
   "answer": "C is A’s father-in-law"
  },
  {
   "title": "Missing parent link",
   "steps": [
    "F is P’s father; S is F’s spouse.",
    "The clues do not say S is P’s parent."
   ],
   "answer": "S’s parenthood is not determined"
  }
 ],
 "checks": [
  {
   "q": "M is P’s mother, U is M’s brother. U is P’s what?",
   "options": [
    "Maternal uncle",
    "Paternal uncle",
    "Father",
    "Son"
   ],
   "answer": 0,
   "why": "U is the brother of P’s mother."
  },
  {
   "q": "F is P’s father, T is F’s sister. T is P’s what?",
   "options": [
    "Maternal aunt",
    "Paternal aunt",
    "Mother",
    "Sister"
   ],
   "answer": 1,
   "why": "T is the sister of P’s father."
  },
  {
   "q": "Under the supplied glossary, “mama” means what?",
   "options": [
    "Mother’s brother",
    "Father’s sister",
    "Mother’s mother",
    "Spouse’s father"
   ],
   "answer": 0,
   "why": "The lesson explicitly defines mama as mother’s brother."
  },
  {
   "q": "A is married to B; C is B’s father. C is A’s what under the stated convention?",
   "options": [
    "Father-in-law",
    "Biological father necessarily",
    "Son",
    "Brother"
   ],
   "answer": 0,
   "why": "C is the father of A’s spouse."
  },
  {
   "q": "F is P’s father, S is F’s spouse. Must S be P’s parent?",
   "options": [
    "Yes",
    "No",
    "Only if P is male",
    "Only if F is male"
   ],
   "answer": 1,
   "why": "Marriage to a parent alone does not establish another parent-child link."
  },
  {
   "q": "What should you do if a relation term is undefined and context allows several meanings?",
   "options": [
    "Invent its meaning",
    "Ask for context or state ambiguity",
    "Use a previous question’s meaning",
    "Assume a parent link"
   ],
   "answer": 1,
   "why": "A term needs a supplied or contextually established meaning."
  }
 ],
 "misconceptions": [
  "Treating marriage as proof of biological parenthood.",
  "Switching maternal and paternal branches.",
  "Inferring a gender from a name.",
  "Using a relation word without checking its meaning."
 ],
 "memory": "Anchor → trace labelled links → separate marriage and parenthood → check the required relation.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These family-relation examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "A maternal uncle is the mother’s brother under the stated definitions.",
  "A spouse’s father is an in-law, not automatically a biological father.",
  "Marriage alone does not create an unstated parent link."
 ]
},
"reasoning/rx-blood-lab/family-puzzle-sets-multi-person-webs-r4": {
 "key": "reasoning/rx-blood-lab/family-puzzle-sets-multi-person-webs-r4",
 "objectives": [
  "Represent parent, spouse and sibling links separately.",
  "Test whether a relationship follows in every family model.",
  "Identify the extra premise needed to force a grandparent relation."
 ],
 "whyItMatters": "A stated rule and a careful, checkable method help prevent plausible-looking but unsupported answers.",
 "foundation": "The worked examples specify only the relationships written. An arrow X→Y means X is a parent of Y; X—Y means they are spouses. Different links should not be merged unless a clue says they refer to the same relationship. Assume the people named by different letters are distinct in these examples.",
 "steps": [
  {
   "h": "1 · Record the known chain",
   "body": "P is Q’s father and Q is R’s mother. Draw P→Q→R. P is the father of R’s mother, so P is R’s maternal grandfather."
  },
  {
   "h": "2 · Add a marriage link",
   "body": "S is P’s wife. Draw P—S separately. The clues do not state that S is Q’s mother: S could be Q’s mother or P’s later spouse. Therefore S is not necessarily R’s maternal grandmother."
  },
  {
   "h": "3 · Add a missing parent clue",
   "body": "If a further clue says S is Q’s mother, then S→Q→R and S is R’s maternal grandmother. This conclusion uses the extra clue, not marriage alone."
  },
  {
   "h": "4 · Compare two models",
   "body": "Model 1: S is Q’s mother. Model 2: another person T is Q’s mother and S is P’s later spouse. Both satisfy P father of Q, Q mother of R and S wife of P; the S–R biological relationship differs."
  },
  {
   "h": "5 · Explain and check",
   "body": "Explain each edge used, check all given facts and look for another model. A profession or name alone does not fix family links or gender. Multiple surviving models mean the requested relation is not uniquely established."
  }
 ],
 "visual": {
  "title": "Build the family web from clues",
  "head": [
   "Given",
   "Candidates",
   "What the cases show"
  ],
  "rows": [
   [
    "P father of Q",
    "P→Q",
    "parent link"
   ],
   [
    "Q mother of R",
    "Q→R",
    "parent link"
   ],
   [
    "S wife of P",
    "P—S",
    "marriage link only"
   ],
   [
    "S mother of Q, if added",
    "S→Q→R",
    "maternal grandmother of R"
   ]
  ],
  "note": "Examples use the explicitly stated rule; other conventions may produce different results."
 },
 "examples": [
  {
   "title": "Forced grandparent",
   "steps": [
    "P father of Q and Q mother of R.",
    "P is father of R’s mother."
   ],
   "answer": "P is R’s maternal grandfather"
  },
  {
   "title": "Unforced link",
   "steps": [
    "S is P’s wife; P is Q’s father.",
    "No clue says S is Q’s mother."
   ],
   "answer": "S’s parenthood is not fixed"
  },
  {
   "title": "Extra clue",
   "steps": [
    "Add S is Q’s mother.",
    "Q is R’s mother."
   ],
   "answer": "S is R’s maternal grandmother"
  }
 ],
 "checks": [
  {
   "q": "P is Q’s father; Q is R’s mother. P is R’s what?",
   "options": [
    "Maternal grandfather",
    "Paternal grandfather",
    "Father",
    "Brother"
   ],
   "answer": 0,
   "why": "P is the father of R’s mother."
  },
  {
   "q": "S is P’s wife. Must S be Q’s mother given only P is Q’s father?",
   "options": [
    "Yes",
    "No",
    "Only when R is male",
    "Only when Q is male"
   ],
   "answer": 1,
   "why": "The marriage link does not establish S→Q."
  },
  {
   "q": "What extra clue forces S to be R’s maternal grandmother?",
   "options": [
    "S is Q’s mother",
    "S is P’s wife",
    "R is Q’s child",
    "P is Q’s father"
   ],
   "answer": 0,
   "why": "S must be explicitly established as mother of R’s mother Q."
  },
  {
   "q": "Which two models fit P father of Q and S wife of P?",
   "options": [
    "S is Q’s mother or S is not Q’s mother",
    "Only S is Q’s mother",
    "Only S is not Q’s mother",
    "No model"
   ],
   "answer": 0,
   "why": "Both models can satisfy the stated facts."
  },
  {
   "q": "What does P→Q mean in this lesson?",
   "options": [
    "P is a parent of Q",
    "Q is a parent of P",
    "P and Q are spouses",
    "P is Q’s sibling"
   ],
   "answer": 0,
   "why": "The arrow is defined as parent to child."
  },
  {
   "q": "If two valid family models give different answers, what follows?",
   "options": [
    "Choose the first model",
    "The relation is not uniquely determined",
    "Both models are invalid",
    "Use the names to decide gender"
   ],
   "answer": 1,
   "why": "A unique relationship is not forced by the clues."
  }
 ],
 "misconceptions": [
  "Inferring a parent link from marriage alone.",
  "Using a profession or name to fix gender.",
  "Failing to check whether all clues hold in a countermodel.",
  "Assuming the first valid family tree is the only one."
 ],
 "memory": "Label people → draw stated links → trace the asked relation → test another model.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These family-relation examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Parent and marriage links are distinct.",
  "P→Q→R with Q as mother identifies P as maternal grandfather.",
  "An extra clue may be needed to establish the other grandparent."
 ]
},
"reasoning/rx-nonverbal/mirror-water-images-r2": {
 "key": "reasoning/rx-nonverbal/mirror-water-images-r2",
 "objectives": [
  "Describe reflection across a stated vertical or horizontal line.",
  "Track positions and directions without confusing reflection with rotation.",
  "Check a shape and its details rather than relying on a letter’s font."
 ],
 "whyItMatters": "Visual reasoning becomes manageable when you track one stated transformation at a time and explain how each feature moves.",
 "foundation": "A reflection makes a mirror copy at the same perpendicular distance on the other side of a line. In these examples x increases to the right and y increases upward. A vertical mirror line x=0 changes (x,y) to (−x,y); a horizontal line y=0 changes it to (x,−y). The rules describe a flat drawing viewed face-on.",
 "steps": [
  {
   "h": "1 · Begin with a point",
   "body": "Mark point (2,1): two units right of the vertical line and one unit above the horizontal reference. Reflect across x=0 to (−2,1): two units left, same height."
  },
  {
   "h": "2 · Compare the horizontal line",
   "body": "Reflect the same point (2,1) across y=0. It becomes (2,−1): same left-right position, equal distance below the line."
  },
  {
   "h": "3 · Track a direction",
   "body": "For a vertical reflection, a right-pointing arrow becomes left-pointing; an up-pointing arrow still points up. For a horizontal reflection, the up arrow points down while a right arrow remains right."
  },
  {
   "h": "4 · Do not swap reflection with a half-turn",
   "body": "A 180° rotation about the origin takes (2,1) to (−2,−1). Neither a single vertical reflection nor a single horizontal reflection gives that point. Two perpendicular reflections through the origin together do."
  },
  {
   "h": "5 · Explain using the actual figure",
   "body": "Trace asymmetrical details as well as the outline. A letter can look unchanged only if its drawn shape has the required symmetry; fonts and decorations can alter this. For a word, reflect the whole layout, including letter order and each letter’s shape."
  }
 ],
 "visual": {
  "title": "Follow the same point across each line",
  "head": [
   "Operation",
   "Point (2,1) becomes",
   "What stays the same"
  ],
  "rows": [
   [
    "Vertical line x=0",
    "(−2,1)",
    "Height y"
   ],
   [
    "Horizontal line y=0",
    "(2,−1)",
    "Horizontal position x"
   ],
   [
    "Half-turn about origin",
    "(−2,−1)",
    "Neither coordinate in this example"
   ]
  ],
  "note": "The diagram above shows positions and arrows; the table gives a numerical cross-check. A water-image problem needs the horizontal reflection line specified."
 },
 "examples": [
  {
   "title": "Vertical mirror",
   "steps": [
    "Start at (3,2).",
    "Flip the x sign and keep y."
   ],
   "answer": "(−3,2)"
  },
  {
   "title": "Horizontal mirror",
   "steps": [
    "Start at (3,2).",
    "Keep x and flip the y sign."
   ],
   "answer": "(3,−2)"
  },
  {
   "title": "Arrow and rotation",
   "steps": [
    "A right arrow reflects across a vertical line to a left arrow.",
    "A point off both axes distinguishes a half-turn from either single reflection."
   ],
   "answer": "Reflection and rotation are different operations"
  }
 ],
 "checks": [
  {
   "q": "Reflect (2,1) across x=0.",
   "options": [
    "(−2,1)",
    "(2,−1)",
    "(−2,−1)",
    "(1,2)"
   ],
   "answer": 0,
   "why": "A vertical reflection changes the x sign and keeps y."
  },
  {
   "q": "Reflect (2,1) across y=0.",
   "options": [
    "(−2,1)",
    "(2,−1)",
    "(−2,−1)",
    "(1,2)"
   ],
   "answer": 1,
   "why": "A horizontal reflection changes the y sign and keeps x."
  },
  {
   "q": "A right-pointing arrow is reflected across a vertical line. It points…",
   "options": [
    "Right",
    "Left",
    "Up",
    "Down"
   ],
   "answer": 1,
   "why": "The horizontal direction reverses across a vertical mirror."
  },
  {
   "q": "A point lies on x=0. Where is its reflection across x=0?",
   "options": [
    "At the same point",
    "One unit right",
    "One unit left",
    "Always at the origin"
   ],
   "answer": 0,
   "why": "A point on the mirror line has zero distance from it and stays fixed."
  },
  {
   "q": "A half-turn about the origin sends (2,1) where?",
   "options": [
    "(2,−1)",
    "(−2,1)",
    "(−2,−1)",
    "(1,2)"
   ],
   "answer": 2,
   "why": "The 180° rotation changes both signs."
  },
  {
   "q": "What is safest when reflecting a stylised letter?",
   "options": [
    "Assume every font is symmetric",
    "Reflect the actual outline and details",
    "Ignore any decorations",
    "Reverse the word but not its letters"
   ],
   "answer": 1,
   "why": "The exact drawn shape determines symmetry; reflect every relevant detail."
  }
 ],
 "misconceptions": [
  "Confusing a single reflection with a 180° rotation.",
  "Changing both coordinates for a single axis reflection.",
  "Assuming a letter is symmetric in every font.",
  "Reversing the word order without reflecting its letter shapes."
 ],
 "memory": "Mark the line → copy each feature the same distance across → check orientation.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "A vertical line reverses the horizontal coordinate.",
  "A horizontal line reverses the vertical coordinate.",
  "A point on the mirror line stays fixed."
 ]
},
"reasoning/rx-nonverbal/paper-folding-cutting-r3": {
 "key": "reasoning/rx-nonverbal/paper-folding-cutting-r3",
 "objectives": [
  "Unfold equal half-folds in reverse order.",
  "Reflect an idealised punch point and count distinct positions.",
  "Explain why a point on a fold does not create a second distinct point at that unfolding."
 ],
 "whyItMatters": "Visual reasoning becomes manageable when you track one stated transformation at a time and explain how each feature moves.",
 "foundation": "Imagine a thin square sheet with corners (0,0), (4,0), (4,4), (0,4). Fold exactly along x=2 and y=2 so four equal layers overlap. A punch is modelled as a point through all layers. A real finite punch touching a folded edge can make a connected opening or notch; count the actual shapes shown, not point centres alone.",
 "steps": [
  {
   "h": "1 · Begin with one fold",
   "body": "Fold the left half onto the right along x=2. A point at (3,3) on the folded sheet has an image at (1,3) when opened. They are equally far from x=2."
  },
  {
   "h": "2 · Undo the most recent fold first",
   "body": "Now also fold the bottom half onto the top along y=2. A point at (3,3) first yields (3,3) and (3,1). Opening x=2 then yields (1,3) and (1,1), for four distinct points."
  },
  {
   "h": "3 · Test a point on a crease",
   "body": "For a single x=2 fold, a point at (2,3) reflects onto itself. It remains one distinct point, not two. With both folds, (2,3) yields (2,3) and (2,1): two points, not four."
  },
  {
   "h": "4 · Count positions, not copies",
   "body": "For the two perpendicular half-folds, a point at their intersection (2,2) stays fixed under both reflections: one distinct point. The usual four-point result requires a point away from both creases, a punch through all four layers, and no overlap with another punch."
  },
  {
   "h": "5 · Explain the result",
   "body": "Show each reflection and remove duplicate positions before counting. Multiple punches or overlapping cuts may merge. For real holes, take account of hole size, folded edges and the actual diagram; do not assume an unqualified formula."
  }
 ],
 "visual": {
  "title": "Unfold the square — compare punch positions",
  "head": [
   "Point on folded quarter",
   "Distinct points when opened",
   "Why"
  ],
  "rows": [
   [
    "(3,3)",
    "(3,3), (3,1), (1,3), (1,1)",
    "Away from both creases: 4"
   ],
   [
    "(2,3)",
    "(2,3), (2,1)",
    "On x=2: 2"
   ],
   [
    "(2,2)",
    "(2,2)",
    "On both creases: 1"
   ]
  ],
  "note": "The figure above uses the same 0–4 square and dashed crease lines. Coordinates mark idealised point centres, not the shape of a physical cut."
 },
 "examples": [
  {
   "title": "Four positions",
   "steps": [
    "Fold on x=2 then y=2, overlap equal quarters, and punch (3,3).",
    "Reflect in y=2, then reflect both points in x=2."
   ],
   "answer": "Four distinct points: (3,3), (3,1), (1,3), (1,1)"
  },
  {
   "title": "One crease",
   "steps": [
    "With the same two folds, punch at (2,3).",
    "Reflection across y=2 gives (2,1); across x=2 both stay where they are."
   ],
   "answer": "Two distinct points"
  },
  {
   "title": "Crease intersection",
   "steps": [
    "Punch at (2,2).",
    "Both reflections leave that point fixed."
   ],
   "answer": "One distinct point"
  }
 ],
 "checks": [
  {
   "q": "After one fold on x=2, the reflection of (3,3) is…",
   "options": [
    "(1,3)",
    "(3,1)",
    "(2,3)",
    "(1,1)"
   ],
   "answer": 0,
   "why": "The point is one unit right of x=2, so its copy is one unit left."
  },
  {
   "q": "After folds on x=2 and y=2, how many distinct point positions come from (3,3)?",
   "options": [
    "1",
    "2",
    "4",
    "8"
   ],
   "answer": 2,
   "why": "Both reflections give distinct copies, making four positions."
  },
  {
   "q": "A point at (2,3) is on the x=2 crease. What happens when just that fold is opened?",
   "options": [
    "It stays at (2,3)",
    "It becomes (1,3)",
    "It becomes (3,3)",
    "It disappears"
   ],
   "answer": 0,
   "why": "A point on the reflection line is fixed."
  },
  {
   "q": "With both stated folds, how many distinct points result from (2,3)?",
   "options": [
    "1",
    "2",
    "4",
    "8"
   ],
   "answer": 1,
   "why": "The x-fold does not add a distinct copy; y reflection makes (2,1)."
  },
  {
   "q": "With both folds, where does the intersection point (2,2) go?",
   "options": [
    "Four corners",
    "Two points",
    "One point at (2,2)",
    "No point"
   ],
   "answer": 2,
   "why": "Both crease reflections leave their intersection fixed."
  },
  {
   "q": "Why might a real cut on a folded edge not make separate round holes?",
   "options": [
    "The cut can join into an opening or notch",
    "Folds erase all cuts",
    "Every cut always creates four holes",
    "Paper has no thickness"
   ],
   "answer": 0,
   "why": "Finite cuts crossing a fold can connect when unfolded; inspect the actual shape."
  }
 ],
 "misconceptions": [
  "Applying 2 to the number of folds without checking crease positions.",
  "Counting the same point twice when a reflection fixes it.",
  "Treating real finite cuts as dimensionless points.",
  "Assuming unequal folds always double the layers everywhere."
 ],
 "memory": "Reverse the folds → reflect the points → remove duplicates → inspect real cut shapes.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "For the stated equal folds, an off-crease point produces four distinct positions.",
  "A point on a crease is fixed by that crease’s reflection.",
  "Real cuts can merge or form notches; inspect the figure."
 ]
},
"reasoning/rx-nonverbal/figure-series-rotation-count-element-changes-r1": {
 "key": "reasoning/rx-nonverbal/figure-series-rotation-count-element-changes-r1",
 "objectives": [
  "Track an arrow direction and a dot count separately.",
  "Apply a stated step rule to construct and check a next figure.",
  "Explain why a short unstated series can permit alternative rules."
 ],
 "whyItMatters": "A figure can change in more than one way. Separating those changes lets you test a proposed rule rather than guess from appearance.",
 "foundation": "Each frame has one arrow and a number of separate dots. In our illustrations the arrow turns about its own centre; the dots show count only and do not rotate with it. On a page, clockwise from up goes right, down, left, then up. A right angle is 90°.",
 "steps": [
  {
   "h": "1 · Observe one feature",
   "body": "In the first three frames the arrow points up, right and down. The stated rule is a 90° clockwise turn each step. Follow the arrowhead; do not mistake a reflection for a turn."
  },
  {
   "h": "2 · Observe another feature",
   "body": "The dot counts are 1, 2 and 3. Under the stated rule add one dot at every step. Their positions in these drawings represent only how many there are."
  },
  {
   "h": "3 · Combine the rules",
   "body": "From frame 3, turn the down arrow clockwise to left, and change 3 dots to 4. Both changes belong in frame 4. Check the diagram and table below."
  },
  {
   "h": "4 · Test beyond the first change",
   "body": "A candidate must fit every visible transition and any supplied rule. If just the first transition matches, it may fail later. A figure that has the right arrow but the wrong dot count is not the stated result."
  },
  {
   "h": "5 · Explain what is and is not forced",
   "body": "With the given rule, the next figure is fixed. Without a rule, a short list can fit more than one continuation: counts 1, 2, 3 could continue as 4 under “add one”, or as 10 under the explicitly different rule “use 1, 2, 3, then 10”. Do not claim a unique answer without enough constraints."
  }
 ],
 "visual": {
  "title": "Figure series: separate the two tracks",
  "head": [
   "Frame",
   "Arrow points",
   "Number of dots"
  ],
  "rows": [
   [
    "1",
    "Up",
    "1"
   ],
   [
    "2",
    "Right",
    "2"
   ],
   [
    "3",
    "Down",
    "3"
   ],
   [
    "4, next under stated rule",
    "Left",
    "4"
   ]
  ],
  "note": "All frames show the arrow and dot count; the last is the worked answer under the stated rule. Other rules may fit a short list if the rule is not given."
 },
 "examples": [
  {
   "title": "Next from frame 2",
   "steps": [
    "Frame 2 has a right arrow and 2 dots.",
    "Turn the arrow 90° clockwise and add one dot."
   ],
   "answer": "Down arrow and 3 dots"
  },
  {
   "title": "Continue a full turn",
   "steps": [
    "Frame 4 has a left arrow and 4 dots.",
    "Turn the arrow clockwise to up; add one dot."
   ],
   "answer": "Up arrow and 5 dots"
  },
  {
   "title": "Alternative count rule",
   "steps": [
    "The visible counts are 1, 2, 3.",
    "Both add-one and the explicit sequence 1, 2, 3, 10 fit these three counts."
   ],
   "answer": "Without further information, the fourth count need not be unique"
  }
 ],
 "checks": [
  {
   "q": "Under a 90° clockwise turn, an up arrow points where next?",
   "options": [
    "Right",
    "Left",
    "Down",
    "Up"
   ],
   "answer": 0,
   "why": "Clockwise from up goes right."
  },
  {
   "q": "The rule adds one dot each step. What follows 3 dots?",
   "options": [
    "4 dots",
    "2 dots",
    "6 dots",
    "3 dots"
   ],
   "answer": 0,
   "why": "Three plus one is four."
  },
  {
   "q": "Apply both stated rules to down with 3 dots.",
   "options": [
    "Left with 4 dots",
    "Right with 4 dots",
    "Left with 3 dots",
    "Up with 4 dots"
   ],
   "answer": 0,
   "why": "Down turns clockwise to left and the count increases to four."
  },
  {
   "q": "Apply both rules to left with 4 dots.",
   "options": [
    "Up with 5 dots",
    "Down with 5 dots",
    "Up with 4 dots",
    "Right with 5 dots"
   ],
   "answer": 0,
   "why": "Left turns clockwise to up; add one dot."
  },
  {
   "q": "A candidate has the correct arrow but 3 dots where the rule requires 4. Is it valid?",
   "options": [
    "No",
    "Yes",
    "Only if the arrow is large",
    "Only if it is shaded"
   ],
   "answer": 0,
   "why": "The dot-count rule must also hold."
  },
  {
   "q": "Can an unstated sequence with counts 1, 2, 3 have more than one possible next count?",
   "options": [
    "Yes",
    "No",
    "Only with a mirror",
    "Only when all arrows point up"
   ],
   "answer": 0,
   "why": "Different explicit rules can fit the same first three values but differ next."
  }
 ],
 "misconceptions": [
  "Tracking only the arrow and forgetting the dot count.",
  "Confusing clockwise with anticlockwise.",
  "Assuming a short pattern has one possible rule without a stated convention.",
  "Treating the displayed dot positions as moving parts when only their count was defined."
 ],
 "memory": "Describe each track → test each transition → combine → check whether the rule is stated.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "A clockwise quarter-turn moves up → right → down → left.",
  "Apply the count rule as well as the direction rule.",
  "An unstated short pattern can be underdetermined."
 ]
},
"reasoning/rx-nonverbal-lab/figure-analogy-relation-between-figures-r1": {
 "key": "reasoning/rx-nonverbal-lab/figure-analogy-relation-between-figures-r1",
 "objectives": [
  "Describe a stated A-to-B transformation precisely.",
  "Apply all parts of that same transformation to C.",
  "Distinguish a supplied rule from a guess based on one example pair."
 ],
 "whyItMatters": "A figure can change in more than one way. Separating those changes lets you test a proposed rule rather than guess from appearance.",
 "foundation": "In these frames, the arrow turns about its centre and dots represent a count only. A figure analogy asks you to use the relationship between A and B to transform C. A single pair can suggest a rule, but it does not always determine one uniquely.",
 "steps": [
  {
   "h": "1 · Read the example pair",
   "body": "A has an up arrow and 1 dot. B has a right arrow and 2 dots. The stated operation is turn the arrow 90° clockwise and add one dot."
  },
  {
   "h": "2 · Apply to a new starting figure",
   "body": "C has a down arrow and 2 dots. Turn down clockwise to left, then add one dot to make 3 dots. This gives D: left arrow, 3 dots."
  },
  {
   "h": "3 · Check every feature",
   "body": "The arrow and dot count are independent tracks. Left with 2 dots applies the turn but omits the addition; down with 3 dots adds a dot but omits the turn."
  },
  {
   "h": "4 · Keep direction and order explicit",
   "body": "For this operation dot addition and arrow turning act on separate features. For other questions order may matter, so follow the stated sequence. A reflection is not automatically the same as a turn."
  },
  {
   "h": "5 · Explain ambiguity",
   "body": "From A up/1 to B right/2, the given clockwise-plus-one rule works. A different conditional rule also fits A→B: turn clockwise when the arrow is up, otherwise turn anticlockwise; always add one dot. It sends C down/2 to right/3, not left/3. Without the stated rule or more constraints, the one pair alone does not force D."
  }
 ],
 "visual": {
  "title": "Analogy: apply the stated two-part operation",
  "head": [
   "Frame",
   "Arrow points",
   "Number of dots"
  ],
  "rows": [
   [
    "A",
    "Up",
    "1"
   ],
   [
    "B",
    "Right",
    "2"
   ],
   [
    "C",
    "Down",
    "2"
   ],
   [
    "D under stated rule",
    "Left",
    "3"
   ]
  ],
  "note": "The diagram shows A→B and C→D. The dot locations display count only. A single A→B pair need not identify a unique rule."
 },
 "examples": [
  {
   "title": "Apply to C",
   "steps": [
    "A up/1 becomes B right/2 under clockwise 90° and add one.",
    "C down/2 becomes left/3 under both parts."
   ],
   "answer": "D is left with 3 dots"
  },
  {
   "title": "Try a new starting arrow",
   "steps": [
    "Start with left and 4 dots.",
    "Turn clockwise to up and add one."
   ],
   "answer": "Up with 5 dots"
  },
  {
   "title": "One pair is not proof",
   "steps": [
    "Both the stated rule and a conditional turning rule map A up/1 to B right/2.",
    "For C down/2, the conditional rule gives right/3 instead of left/3."
   ],
   "answer": "The A→B pair alone leaves the answer underdetermined"
  }
 ],
 "checks": [
  {
   "q": "What arrow results when up turns 90° clockwise?",
   "options": [
    "Right",
    "Left",
    "Down",
    "Up"
   ],
   "answer": 0,
   "why": "Clockwise from up is right."
  },
  {
   "q": "What is C down/2 after 90° clockwise and add one dot?",
   "options": [
    "Left/3",
    "Right/3",
    "Left/2",
    "Down/3"
   ],
   "answer": 0,
   "why": "Down turns clockwise to left; two dots become three."
  },
  {
   "q": "A candidate left/2 from C down/2 omits what?",
   "options": [
    "Adding one dot",
    "The clockwise turn",
    "Both changes",
    "Nothing"
   ],
   "answer": 0,
   "why": "The arrow turned correctly but the count stayed at two."
  },
  {
   "q": "Apply the rule to right/5.",
   "options": [
    "Down/6",
    "Up/6",
    "Down/5",
    "Left/6"
   ],
   "answer": 0,
   "why": "Right turns clockwise to down; five becomes six."
  },
  {
   "q": "Does A up/1 → B right/2 alone establish only one possible rule?",
   "options": [
    "No",
    "Yes",
    "Only if dots are round",
    "Only when C points down"
   ],
   "answer": 0,
   "why": "A conditional rule and the simple clockwise rule can agree on A yet disagree on C."
  },
  {
   "q": "When a transformation includes two changes, what should you check?",
   "options": [
    "Both changes",
    "Only the arrow",
    "Only the dot count",
    "The largest shape"
   ],
   "answer": 0,
   "why": "An answer must satisfy every specified part of the operation."
  }
 ],
 "misconceptions": [
  "Applying only one of two stated changes.",
  "Reading a quarter-turn backwards.",
  "Treating a single example pair as proof of a unique underlying rule.",
  "Ignoring operation order when the operations can interact."
 ],
 "memory": "State the operation → apply every part to C → verify → test ambiguity.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "The stated A→B operation is a clockwise quarter-turn plus one dot.",
  "Apply both parts to C; check all features.",
  "A single example pair can admit more than one rule."
 ]
},
"reasoning/rx-nonverbal-lab/figure-classification-odd-figure-out-r2": {
 "key": "reasoning/rx-nonverbal-lab/figure-classification-odd-figure-out-r2",
 "objectives": [
  "Describe shape outlines and count details separately.",
  "Apply an explicitly stated three-versus-one classification rule.",
  "Explain why a different stated property can identify a different odd figure."
 ],
 "whyItMatters": "Labelled figures and an explicit rule make it possible to explain an answer and check it for missing cases.",
 "foundation": "In the illustration A is a square with one dot; B is a triangle with one dot; C is a circle with one dot; D is a square with two dots. Here a polygon is a closed figure made of straight line segments; a circle is not a polygon.",
 "steps": [
  {
   "h": "1 · List what is actually shown",
   "body": "Record the outline and dot count independently. A and D have square outlines, B has a triangular outline, and C has a circular outline. A, B and C each have one dot; D has two."
  },
  {
   "h": "2 · Apply the stated dot rule",
   "body": "If the task says “three figures have exactly one dot”, A, B and C meet it and D does not. D is the odd figure under that rule."
  },
  {
   "h": "3 · Try a different stated rule",
   "body": "If the task instead says “three outlines are polygons”, A, B and D meet it: their outlines are closed and straight-sided. C has a circular outline, so C is odd under this rule."
  },
  {
   "h": "4 · Check all four figures",
   "body": "A rule must cover the stated group and exclude the proposed odd figure. Do not discard a perfectly valid shape property merely because a count property is also available."
  },
  {
   "h": "5 · Explain ambiguity",
   "body": "If the question gives no criterion or convention for choosing between these rules, the two defensible answers show that this set alone need not identify a unique odd figure. Explain the property and check every member, rather than invent a preferred rule."
  }
 ],
 "visual": {
  "title": "Classify the same four figures in two ways",
  "head": [
   "Item or class",
   "Feature",
   "Result"
  ],
  "rows": [
   [
    "A",
    "Square; one dot",
    "Polygon and one dot"
   ],
   [
    "B",
    "Triangle; one dot",
    "Polygon and one dot"
   ],
   [
    "C",
    "Circle; one dot",
    "Not a polygon; one dot"
   ],
   [
    "D",
    "Square; two dots",
    "Polygon; two dots"
   ]
  ],
  "note": "Both stated rules work, but give different odd figures. Outline and dot count are independent features."
 },
 "examples": [
  {
   "title": "Rule: exactly one dot",
   "steps": [
    "A, B and C each have one dot.",
    "D has two."
   ],
   "answer": "D is odd under the dot rule"
  },
  {
   "title": "Rule: polygon outline",
   "steps": [
    "A, B and D have closed straight-sided outlines.",
    "C is a circle, not a polygon."
   ],
   "answer": "C is odd under the polygon rule"
  },
  {
   "title": "No specified property",
   "steps": [
    "Both rules classify three figures together.",
    "They select different odd figures."
   ],
   "answer": "The given set alone need not determine one answer"
  }
 ],
 "checks": [
  {
   "q": "Under “three figures have exactly one dot”, which is odd?",
   "options": [
    "D",
    "A",
    "B",
    "C"
   ],
   "answer": 0,
   "why": "A, B and C have one dot; D has two."
  },
  {
   "q": "Under “three have polygon outlines”, which is odd?",
   "options": [
    "C",
    "A",
    "B",
    "D"
   ],
   "answer": 0,
   "why": "The circle is not a polygon, while the triangle and squares are."
  },
  {
   "q": "How many dots are in D?",
   "options": [
    "2",
    "1",
    "3",
    "0"
   ],
   "answer": 0,
   "why": "The diagram specifies two dots in D."
  },
  {
   "q": "Which figures have square outlines?",
   "options": [
    "A and D",
    "A and C",
    "B and D",
    "B and C"
   ],
   "answer": 0,
   "why": "The diagram shows squares for A and D."
  },
  {
   "q": "Without a specified criterion, is an odd figure necessarily unique in this set?",
   "options": [
    "No",
    "Yes",
    "Only D can be odd",
    "Only C can be odd"
   ],
   "answer": 0,
   "why": "The dot and polygon criteria select different odd figures."
  },
  {
   "q": "What makes a stated three-versus-one rule valid here?",
   "options": [
    "It fits three figures and excludes the fourth",
    "It fits just the proposed odd figure",
    "It ignores one figure",
    "It relies on an unstated intended rule"
   ],
   "answer": 0,
   "why": "Check the property for all four figures."
  }
 ],
 "misconceptions": [
  "Treating the first plausible property as the only possible one.",
  "Counting dots without inspecting outlines, or vice versa.",
  "Rejecting an outline property solely because it is simple.",
  "Choosing an odd figure without testing all four."
 ],
 "memory": "List features → apply the stated criterion → check every figure → explain ambiguity.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "D is odd under the one-dot criterion.",
  "C is odd under the polygon criterion.",
  "An unstated criterion may leave multiple valid answers."
 ]
},
"reasoning/rx-nonverbal-lab/counting-triangles-squares-lines-r3": {
 "key": "reasoning/rx-nonverbal-lab/counting-triangles-squares-lines-r3",
 "objectives": [
  "Label vertices and recognize a triangle made of drawn straight segments.",
  "Count the small and large triangles in a square with both diagonals.",
  "Check for collinear points and avoid duplicate counts."
 ],
 "whyItMatters": "Labelled figures and an explicit rule make it possible to explain an answer and check it for missing cases.",
 "foundation": "A triangle has three distinct, non-collinear vertices, joined by straight sides that lie on drawn lines. In the diagram ABCD is a square, A at top left, B top right, C bottom right, D bottom left. Its diagonals AC and BD meet at O. Count triangles of any size made by the drawn square edges and diagonals.",
 "steps": [
  {
   "h": "1 · Find the four small triangles",
   "body": "The centre O joins neighbouring corners. The small triangles are AOB, BOC, COD and DOA. Each uses O and one side of the square."
  },
  {
   "h": "2 · Find the four larger triangles",
   "body": "Each diagonal divides the square into two half-square triangles. The four large triangles are ABC, BCD, CDA and DAB. Each uses three corners and one diagonal."
  },
  {
   "h": "3 · Add distinct groups",
   "body": "The small triangles each include O; the large triangles use three corners and do not include O as a vertex. These groups do not overlap. Four plus four gives eight triangles."
  },
  {
   "h": "4 · Exclude a straight line",
   "body": "A, O and C lie on one diagonal, so AOC is a straight line, not a triangle. Similarly BOD is not a triangle. Points alone are not enough: all sides must lie on drawn segments."
  },
  {
   "h": "5 · Explain a complete count",
   "body": "Choose three vertices from A, B, C, D, O: there are ten triples. In this particular diagram each pair is joined along a drawn straight line; exclude the two collinear triples AOC and BOD. The remaining eight agree with the size-class count. Do not transfer that shortcut to a different drawing without checking sides."
  }
 ],
 "visual": {
  "title": "Count by vertex class",
  "head": [
   "Item or class",
   "Feature",
   "Result"
  ],
  "rows": [
   [
    "Small triangles",
    "AOB, BOC, COD, DOA",
    "4"
   ],
   [
    "Large half-square triangles",
    "ABC, BCD, CDA, DAB",
    "4"
   ],
   [
    "Collinear triples",
    "AOC and BOD",
    "0 triangles"
   ],
   [
    "Total",
    "4 small + 4 large",
    "8"
   ]
  ],
  "note": "The figure is specifically a square with both complete diagonals. For other figures, enumerate and check each side rather than assuming eight."
 },
 "examples": [
  {
   "title": "A small triangle",
   "steps": [
    "A, O and B are non-collinear.",
    "AO and OB lie on diagonals; AB is a square edge."
   ],
   "answer": "AOB is one small triangle"
  },
  {
   "title": "A larger triangle",
   "steps": [
    "A, B and C are corners.",
    "AB and BC are edges; AC is a diagonal."
   ],
   "answer": "ABC is one large triangle"
  },
  {
   "title": "Avoid a false triangle",
   "steps": [
    "A, O and C lie along diagonal AC.",
    "Three collinear points enclose no area."
   ],
   "answer": "AOC is not a triangle"
  }
 ],
 "checks": [
  {
   "q": "How many small triangles have O as a vertex?",
   "options": [
    "4",
    "2",
    "8",
    "0"
   ],
   "answer": 0,
   "why": "AOB, BOC, COD and DOA are the four small triangles."
  },
  {
   "q": "How many large half-square triangles are formed?",
   "options": [
    "4",
    "2",
    "8",
    "0"
   ],
   "answer": 0,
   "why": "ABC, BCD, CDA and DAB are the four large ones."
  },
  {
   "q": "How many triangles in the full square with both diagonals?",
   "options": [
    "8",
    "4",
    "6",
    "10"
   ],
   "answer": 0,
   "why": "Four small plus four large equals eight."
  },
  {
   "q": "Why is AOC not a triangle?",
   "options": [
    "A, O and C are collinear",
    "O is outside the square",
    "AC is not drawn",
    "It has four corners"
   ],
   "answer": 0,
   "why": "A, O and C lie on the same diagonal."
  },
  {
   "q": "Which is one of the large triangles?",
   "options": [
    "ABC",
    "AOC",
    "BOD",
    "ABO"
   ],
   "answer": 0,
   "why": "ABC uses three corners and its sides are drawn."
  },
  {
   "q": "Before applying the three-vertex shortcut to another diagram, what must you check?",
   "options": [
    "Whether every required side lies on a drawn straight line",
    "Only the number of colours",
    "Whether the paper is square",
    "Whether labels are alphabetical"
   ],
   "answer": 0,
   "why": "A vertex triple is a triangle only when its three drawn straight sides exist and the points are non-collinear."
  }
 ],
 "misconceptions": [
  "Counting only the four small triangles.",
  "Counting AOC or BOD despite collinearity.",
  "Counting the same triangle twice in a different vertex order.",
  "Applying the eight-triangle answer to a different diagram."
 ],
 "memory": "Label → count small and large → exclude collinear triples → check drawn sides.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Four small plus four large triangles make eight in this diagram.",
  "AOC and BOD are collinear, not triangles.",
  "The method must be rechecked for each different figure."
 ]
},
"reasoning/rx-nonverbal-lab/cube-nets-dice-opposite-faces-deep-r4": {
 "key": "reasoning/rx-nonverbal-lab/cube-nets-dice-opposite-faces-deep-r4",
 "objectives": [
  "Fold the specified labelled cube net mentally and identify opposite face pairs.",
  "Distinguish a known adjacent face from an unknown opposite face.",
  "Explain why incomplete views may permit more than one opposite."
 ],
 "whyItMatters": "A diagram is evidence: tracing its stated edges and checking what remains unknown helps avoid a plausible but unsupported answer.",
 "foundation": "A cube has six faces. Each face has one opposite face and four adjacent faces sharing an edge. A net is a flat arrangement that must fold into six distinct cube faces without overlap. The example uses six different labels A–F and the exact net in the picture.",
 "steps": [
  {
   "h": "1 · Read the actual net",
   "body": "A, B, C and D form a horizontal strip. E is above B and F is below B. They are joined along the displayed edges; do not assume a different net has the same placements."
  },
  {
   "h": "2 · Fold the strip",
   "body": "Take B as the front face. Fold A to the left and C to the right. Fold D around to the back. Thus A and C are opposite, and B and D are opposite."
  },
  {
   "h": "3 · Close the two remaining faces",
   "body": "Fold E and F to the top and bottom. They are opposite. The three pairs in this particular net are A–C, B–D and E–F. The diagrams are not a universal shortcut for arbitrary arrangements."
  },
  {
   "h": "4 · Check a dice view carefully",
   "body": "If a labelled cube view establishes that A touches B and C along edges, neither B nor C can be opposite A. A has four neighbours, but seeing only two does not tell us which of D, E or F is opposite."
  },
  {
   "h": "5 · Explain what the evidence forces",
   "body": "For example, a cube may have opposite pairs A–D, B–E, C–F, or A–E, B–D, C–F. In both assignments A, B and C are pairwise adjacent and can meet at a corner, but A has a different opposite. If four different neighbours of A are established and labels are distinct, the remaining sixth face must be opposite A. Do not assume opposite numbers sum to seven unless the question states the numbering."
  }
 ],
 "visual": {
  "title": "Fold this particular net",
  "head": [
   "After folding",
   "Opposite pair",
   "Reason"
  ],
  "rows": [
   [
    "Left and right",
    "A–C",
    "A and C fold to opposite sides"
   ],
   [
    "Front and back",
    "B–D",
    "B is front, D closes the back"
   ],
   [
    "Top and bottom",
    "E–F",
    "E and F close opposite faces"
   ]
  ],
  "note": "The letters and locations belong to the pictured net. A different net or incomplete view must be analysed from its own clues."
 },
 "examples": [
  {
   "title": "Opposite A",
   "steps": [
    "Put B at the front.",
    "A folds left and C folds right."
   ],
   "answer": "C is opposite A"
  },
  {
   "title": "Insufficient view",
   "steps": [
    "A is adjacent to B and C.",
    "The opposite can be D in one valid cube or E in another."
   ],
   "answer": "A’s opposite is not uniquely determined"
  },
  {
   "title": "Four known neighbours",
   "steps": [
    "Six distinct labels A–F; A is adjacent to B, C, D and E.",
    "A has exactly one opposite face."
   ],
   "answer": "F is opposite A"
  }
 ],
 "checks": [
  {
   "q": "In the pictured net, which face is opposite A?",
   "options": [
    "C",
    "B",
    "D",
    "E"
   ],
   "answer": 0,
   "why": "Folding A and C to left and right makes them opposite."
  },
  {
   "q": "In the pictured net, which face is opposite B?",
   "options": [
    "D",
    "A",
    "C",
    "E"
   ],
   "answer": 0,
   "why": "B is front and D folds around to the back."
  },
  {
   "q": "In the pictured net, what is opposite E?",
   "options": [
    "F",
    "A",
    "B",
    "C"
   ],
   "answer": 0,
   "why": "E and F close the top and bottom."
  },
  {
   "q": "A touches B and C. Must D be opposite A?",
   "options": [
    "No",
    "Yes",
    "Only if A is above B",
    "Only if labels are letters"
   ],
   "answer": 0,
   "why": "D, E or F may be opposite depending on the other face placements."
  },
  {
   "q": "A has four known distinct neighbours B, C, D and E on a six-label cube. What is opposite A?",
   "options": [
    "F",
    "B",
    "C",
    "E"
   ],
   "answer": 0,
   "why": "A’s four neighbours are used; F is the only remaining face."
  },
  {
   "q": "Can opposite sums of seven be assumed for every numbered die?",
   "options": [
    "No",
    "Yes",
    "Only when one face is visible",
    "Only for all six-label cubes"
   ],
   "answer": 0,
   "why": "The numbering convention must be stated; labels can be arranged differently."
  }
 ],
 "misconceptions": [
  "Treating an unseen face as certainly opposite after an incomplete view.",
  "Using a rule for a different net without checking its layout.",
  "Assuming a numbered die uses an unstated sum-of-seven convention.",
  "Confusing face adjacency with opposite faces."
 ],
 "memory": "Read the exact net → fold faces → mark pairs → check whether missing information allows alternatives.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "The pictured net has pairs A–C, B–D and E–F.",
  "A face has four adjacent faces and one opposite.",
  "Incomplete views do not always force a unique opposite."
 ]
},
"reasoning/rx-nonverbal-lab/embedded-figures-advanced-rotations-r6": {
 "key": "reasoning/rx-nonverbal-lab/embedded-figures-advanced-rotations-r6",
 "objectives": [
  "Trace all sides of a target figure in a larger host.",
  "Distinguish extra host lines from missing target edges.",
  "Apply a rotation only when the question permits it."
 ],
 "whyItMatters": "A diagram is evidence: tracing its stated edges and checking what remains unknown helps avoid a plausible but unsupported answer.",
 "foundation": "The target is a triangle whose top side joins A to B and whose lower point is O. The host is square ABCD with both diagonals drawn and intersecting at O. In this worked example the target and host use the same orientation and scale; extra host lines are allowed.",
 "steps": [
  {
   "h": "1 · Locate the distinctive junction",
   "body": "Find the crossing O of the two diagonals in the host, then find the top corners A and B. These three points have the same arrangement as the target."
  },
  {
   "h": "2 · Trace every target edge",
   "body": "AB is the upper square edge. BO is part of diagonal BD; OA is part of diagonal AC. Each target side lies on a drawn straight segment, so A–B–O–A is present."
  },
  {
   "h": "3 · Handle extra lines",
   "body": "The host also contains the other square edges and diagonal halves. They do not erase the target: the search asks whether the target is present, not whether it is the only shape in the host."
  },
  {
   "h": "4 · Respect transformation rules",
   "body": "If a question allows a 90° turn, the small triangle AOB can be turned around O to the corresponding right-side triangle BOC in this square. If the question demands the shown orientation, do not rotate. A reflection or resizing requires its own permission; neither follows automatically from rotation."
  },
  {
   "h": "5 · Explain and verify",
   "body": "Name the matching vertices and trace all three sides. AOC is not a triangle: A, O and C are collinear. A point or suggestive outline alone is not enough if an edge is absent or a required angle is wrong."
  }
 ],
 "visual": {
  "title": "Trace the target in the host",
  "head": [
   "Target side",
   "Where it appears",
   "Check"
  ],
  "rows": [
   [
    "AB",
    "Upper edge of square",
    "Drawn and straight"
   ],
   [
    "BO",
    "Part of diagonal BD",
    "Drawn and straight"
   ],
   [
    "OA",
    "Part of diagonal AC",
    "Drawn and straight"
   ]
  ],
  "note": "The host contains extra lines. In this example AOB has the displayed target orientation and size; other allowed transformations must be stated."
 },
 "examples": [
  {
   "title": "Trace the target",
   "steps": [
    "Start at A and follow the top edge to B.",
    "Follow diagonal to O, then the other diagonal to A."
   ],
   "answer": "Triangle AOB is present"
  },
  {
   "title": "Check a false candidate",
   "steps": [
    "A, O and C all lie on diagonal AC.",
    "They do not enclose area."
   ],
   "answer": "AOC is not a triangle"
  },
  {
   "title": "Permitted rotation",
   "steps": [
    "If a 90° rotation around O is allowed, rotate triangle AOB clockwise.",
    "A moves to B, B to C, and O stays fixed."
   ],
   "answer": "Triangle BOC corresponds"
  }
 ],
 "checks": [
  {
   "q": "Which host triangle matches the target without rotation?",
   "options": [
    "AOB",
    "AOC",
    "BOD",
    "ABCD"
   ],
   "answer": 0,
   "why": "AB, BO and OA are all drawn and form the target."
  },
  {
   "q": "Where is target side AB in the host?",
   "options": [
    "The top square edge",
    "An undrawn curve",
    "The bottom square edge",
    "Outside the square"
   ],
   "answer": 0,
   "why": "A and B are the top corners of the host square."
  },
  {
   "q": "Do extra host lines automatically invalidate a target made from drawn edges?",
   "options": [
    "No",
    "Yes",
    "Only when O is labelled",
    "Only if there are two diagonals"
   ],
   "answer": 0,
   "why": "Extra lines may overlap or extend beyond a valid embedded target."
  },
  {
   "q": "Why is AOC not a triangle?",
   "options": [
    "The three points are collinear",
    "AC is missing",
    "O is outside",
    "A and C are the same point"
   ],
   "answer": 0,
   "why": "A, O and C lie on the same straight diagonal."
  },
  {
   "q": "What must be established before using a rotated version as a match?",
   "options": [
    "Rotation is permitted by the question",
    "The figure has a circle",
    "All host lines are erased",
    "The target has no edges"
   ],
   "answer": 0,
   "why": "The question must allow the transformation used."
  },
  {
   "q": "If 90° clockwise rotation about O is allowed, AOB maps to which triangle?",
   "options": [
    "BOC",
    "AOC",
    "BOD",
    "ABCD"
   ],
   "answer": 0,
   "why": "A rotates to B, B to C, and O remains fixed."
  }
 ],
 "misconceptions": [
  "Assuming extra host lines make a valid embedded target disappear.",
  "Accepting a collinear triple as a triangle.",
  "Rotating, reflecting or resizing without the question allowing it.",
  "Checking only one side of the target."
 ],
 "memory": "Locate junctions → trace every edge → apply only permitted transformations → explain.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "The target AOB is present within the host.",
  "AOC is collinear, not a triangle.",
  "Rotation, reflection and scaling are separate permissions."
 ]
},
"reasoning/rx-nonverbal-lab/dot-problems-region-logic-r5": {
 "key": "reasoning/rx-nonverbal-lab/dot-problems-region-logic-r5",
 "objectives": [
  "Describe whether a point is inside or outside each specified shape.",
  "Match a dot’s complete membership profile in a new diagram.",
  "Distinguish a relevant shape boundary from an unrelated mark."
 ],
 "whyItMatters": "A visual decision is easier to check when each condition is stated and the corresponding parts of the figure are traced.",
 "foundation": "The picture has two overlapping circles A and B. Each example point is strictly inside or outside each circle, never on a boundary. A membership profile records a yes or no for each named shape. A point in both A and B belongs to their overlap.",
 "steps": [
  {
   "h": "1 · Read each circle separately",
   "body": "P is inside A and outside B. Q is inside both A and B. R is outside A and inside B. S is outside both circles. The box only frames the drawing and is not a third membership condition."
  },
  {
   "h": "2 · Write a full profile",
   "body": "Use the order (inside A?, inside B?): P is (yes, no), Q is (yes, yes), R is (no, yes), and S is (no, no). The order matters: (yes, no) is not the same as (no, yes)."
  },
  {
   "h": "3 · Search an answer figure",
   "body": "If a question asks for a point inside both A and B, find a place inside both named shapes. A diagram with no overlapping interior cannot host that profile, even if the shapes touch at an edge."
  },
  {
   "h": "4 · Check all stated conditions",
   "body": "If a third named shape C is relevant, also record whether the point must be inside or outside C. An unrelated decorative line need not change membership of A or B; do not silently add or ignore a stated condition."
  },
  {
   "h": "5 · Explain boundary and existence",
   "body": "Our examples avoid boundaries. If a dot lies on a boundary, follow the question’s inside/outside convention; without one, state the ambiguity. A region being possible is different from a point being shown there; do not invent a dot."
  }
 ],
 "visual": {
  "title": "Membership profiles for the labelled points",
  "head": [
   "Point",
   "Inside A?",
   "Inside B?"
  ],
  "rows": [
   [
    "P",
    "Yes",
    "No"
   ],
   [
    "Q",
    "Yes",
    "Yes"
   ],
   [
    "R",
    "No",
    "Yes"
   ],
   [
    "S",
    "No",
    "No"
   ]
  ],
  "note": "Each point is strictly away from the circles’ edges. The frame is not a third set."
 },
 "examples": [
  {
   "title": "Find the overlap",
   "steps": [
    "Check Q against circle A: inside.",
    "Check Q against circle B: inside."
   ],
   "answer": "Q has profile (yes, yes)"
  },
  {
   "title": "Find A only",
   "steps": [
    "Check P against A and B independently.",
    "P is inside A but outside B."
   ],
   "answer": "P has profile (yes, no)"
  },
  {
   "title": "Check a candidate",
   "steps": [
    "A target requires inside both A and B.",
    "The candidate shapes have no overlapping interior."
   ],
   "answer": "That candidate cannot contain the required off-boundary point"
  }
 ],
 "checks": [
  {
   "q": "Which point is inside both A and B?",
   "options": [
    "Q",
    "P",
    "R",
    "S"
   ],
   "answer": 0,
   "why": "Q lies in the overlapping interior of the two circles."
  },
  {
   "q": "What is P’s profile in the order (A, B)?",
   "options": [
    "(yes, no)",
    "(no, yes)",
    "(yes, yes)",
    "(no, no)"
   ],
   "answer": 0,
   "why": "P is inside A and outside B."
  },
  {
   "q": "Which point is inside B but outside A?",
   "options": [
    "R",
    "P",
    "Q",
    "S"
   ],
   "answer": 0,
   "why": "R is in the B-only region."
  },
  {
   "q": "Which point is outside both circles?",
   "options": [
    "S",
    "P",
    "Q",
    "R"
   ],
   "answer": 0,
   "why": "S is outside A and B."
  },
  {
   "q": "Can a dot strictly inside both shapes be placed when their interiors do not overlap?",
   "options": [
    "No",
    "Yes",
    "Only outside both",
    "Only if the dot is named Q"
   ],
   "answer": 0,
   "why": "The required intersection of the two interiors is empty."
  },
  {
   "q": "If a point is exactly on a boundary and no convention is stated, what should you do?",
   "options": [
    "State the ambiguity",
    "Assume it is always inside",
    "Ignore the boundary",
    "Always count it outside"
   ],
   "answer": 0,
   "why": "Boundary membership depends on the problem’s stated convention."
  }
 ],
 "misconceptions": [
  "Checking only one named shape.",
  "Swapping the order of yes/no profiles.",
  "Confusing a possible region with an actually shown dot.",
  "Assuming an unstated boundary convention."
 ],
 "memory": "Name shapes → record every inside/outside condition → find a matching region → check the boundary.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Q is inside both circles; P is inside only A.",
  "A complete profile includes all named relevant shapes.",
  "Boundary points require a convention."
 ]
},
"reasoning/rx-nonverbal-lab/pattern-completion-symmetry-drills-r7": {
 "key": "reasoning/rx-nonverbal-lab/pattern-completion-symmetry-drills-r7",
 "objectives": [
  "Identify paired cells under a stated 180° rotation.",
  "Complete a missing cell while checking the rest of the pattern.",
  "Distinguish half-turn symmetry from vertical reflection."
 ],
 "whyItMatters": "A visual decision is easier to check when each condition is stated and the corresponding parts of the figure are traced.",
 "foundation": "In the pictured 3×3 grid, rows run from top to bottom 1–3 and columns from left to right 1–3. A 180° rotation is a half-turn about the grid centre. A cell (row, column) moves to (4−row, 4−column); its fill must match its partner when the pattern has this symmetry.",
 "steps": [
  {
   "h": "1 · Record the known cells",
   "body": "Top row: filled, filled, empty. Middle row: empty, empty, empty. Bottom row: empty, unknown, filled. The question explicitly requires 180° rotational symmetry."
  },
  {
   "h": "2 · Pair opposite positions",
   "body": "A half-turn pairs top-left with bottom-right, top-middle with bottom-middle, and top-right with bottom-left. Middle-left pairs with middle-right; the centre maps to itself."
  },
  {
   "h": "3 · Fill the missing cell",
   "body": "Bottom-middle is paired with top-middle, which is filled. The missing cell must be filled. Check the other pairs: top-left/bottom-right are filled, top-right/bottom-left empty, and middle-left/middle-right empty."
  },
  {
   "h": "4 · Compare a vertical mirror",
   "body": "A vertical reflection would pair top-left with top-right. In the completed figure the first is filled and the second is empty, so this pattern is not vertically mirror-symmetric even though it has 180° rotational symmetry."
  },
  {
   "h": "5 · Explain the rule before applying it",
   "body": "The same picture can support different operations only when their constraints actually hold. If no symmetry or continuation rule is supplied and several completions fit the visible cells, do not infer a unique answer solely from appearance."
  }
 ],
 "visual": {
  "title": "Pair the cells for a 180° turn",
  "head": [
   "Position",
   "Partner",
   "Status in this example"
  ],
  "rows": [
   [
    "Top-left",
    "Bottom-right",
    "Both filled"
   ],
   [
    "Top-middle",
    "Bottom-middle",
    "Filled → missing is filled"
   ],
   [
    "Top-right",
    "Bottom-left",
    "Both empty"
   ],
   [
    "Middle-left",
    "Middle-right",
    "Both empty"
   ],
   [
    "Centre",
    "Centre",
    "Maps to itself"
   ]
  ],
  "note": "These pairs use a 180° turn about the centre, not a vertical mirror. The centre cell is empty in the illustrated example."
 },
 "examples": [
  {
   "title": "Missing cell",
   "steps": [
    "Rotate the top-middle position through 180° about the centre.",
    "It lands at bottom-middle and its fill is retained."
   ],
   "answer": "Bottom-middle is filled"
  },
  {
   "title": "Mirror comparison",
   "steps": [
    "Top-left is filled and top-right is empty.",
    "A vertical mirror would exchange these cells."
   ],
   "answer": "The completed figure is not vertically symmetric"
  },
  {
   "title": "Centre position",
   "steps": [
    "A half-turn around the centre leaves the centre cell in place.",
    "A centre cell need not match a different cell."
   ],
   "answer": "The centre maps to itself"
  }
 ],
 "checks": [
  {
   "q": "In the shown 180° pattern, what fills bottom-middle?",
   "options": [
    "Filled",
    "Empty",
    "Both filled and empty",
    "No cell exists"
   ],
   "answer": 0,
   "why": "It pairs with the filled top-middle cell."
  },
  {
   "q": "Under a 180° turn, where does top-left go?",
   "options": [
    "Bottom-right",
    "Top-right",
    "Bottom-left",
    "Centre"
   ],
   "answer": 0,
   "why": "A half-turn exchanges both row and column ends."
  },
  {
   "q": "Under a 180° turn, where does the centre go?",
   "options": [
    "Centre",
    "Top-left",
    "Bottom-right",
    "Middle-right"
   ],
   "answer": 0,
   "why": "The rotation centre stays fixed."
  },
  {
   "q": "Is the completed pattern vertically mirror-symmetric?",
   "options": [
    "No",
    "Yes",
    "Only if the centre is empty",
    "Only if the bottom-middle is filled"
   ],
   "answer": 0,
   "why": "Top-left is filled while its vertical mirror partner top-right is empty."
  },
  {
   "q": "Which position is paired with middle-left under the half-turn?",
   "options": [
    "Middle-right",
    "Top-left",
    "Bottom-left",
    "Centre"
   ],
   "answer": 0,
   "why": "Row 2 stays row 2 and column 1 becomes column 3."
  },
  {
   "q": "If no rule is given and different completions fit the visible cells, what follows?",
   "options": [
    "The missing cell is not uniquely determined",
    "Always choose a filled cell",
    "Always choose an empty cell",
    "Assume vertical symmetry"
   ],
   "answer": 0,
   "why": "Multiple valid completions mean more information is needed."
  }
 ],
 "misconceptions": [
  "Confusing a 180° rotation with a vertical mirror.",
  "Pairing top-middle with bottom-right.",
  "Forgetting to check the other known pairs.",
  "Assuming an unstated symmetry or unique completion."
 ],
 "memory": "State the symmetry → pair positions → fill the gap → check every known pair.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "A half-turn pairs (r,c) with (4−r,4−c) in a 3×3 grid.",
  "The missing bottom-middle cell is filled in the illustrated pattern.",
  "Rotational symmetry does not automatically imply mirror symmetry."
 ]
},
"reasoning/rx-nonverbal/embedded-figures-counting-dice-r4": {
 "key": "reasoning/rx-nonverbal/embedded-figures-counting-dice-r4",
 "objectives": [
  "Trace an L-shaped target within a larger grid.",
  "Count axis-aligned squares by size without omissions.",
  "Tell apart a known neighbour and an unknown opposite face on a cube."
 ],
 "whyItMatters": "Using stated rules, labelled lines and a record of what is known makes visual answers easier to explain and check.",
 "foundation": "The host is a square divided into a 2×2 grid. The target is an L made of two equal segments A→B→C: first right, then down. Count only squares whose sides follow the grid lines. For cube examples, all six face labels are distinct.",
 "steps": [
  {
   "h": "1 · Trace the target",
   "body": "In the picture A is the upper-left corner, B the midpoint of the top edge, and C the centre. AB and BC are drawn straight grid segments of equal length, meeting at a right angle. Together they reproduce the target in the shown orientation."
  },
  {
   "h": "2 · Allow extra host lines",
   "body": "The target can be part of a larger figure. Other grid lines are present, but they do not erase AB or BC. Use only transformations explicitly permitted; a rotation or resizing is not automatically allowed."
  },
  {
   "h": "3 · Count by size",
   "body": "The grid contains four unit squares, one in each position, and one larger square around all four. These are distinct: 4 + 1 = 5 axis-aligned squares. Do not count the same square again in a different direction."
  },
  {
   "h": "4 · Read the cube clues",
   "body": "A cube face has four adjacent faces and one opposite. If A is known to touch B and C, B and C cannot be opposite A; the opposite is not fixed without further clues. If A is known to touch four distinct faces B, C, D and E, the only remaining face F is opposite A."
  },
  {
   "h": "5 · Explain the limits",
   "body": "Name each target edge or each square size class. For dice, distinguish faces shown adjacent from faces merely unseen: an unseen face is not automatically opposite. The grid count is specific to this drawing and the stated axis-aligned convention."
  }
 ],
 "visual": {
  "title": "Three checks for this example",
  "head": [
   "Task",
   "Stated evidence",
   "Conclusion"
  ],
  "rows": [
   [
    "Embedded L",
    "AB right; BC down; equal grid segments",
    "A→B→C matches the target"
   ],
   [
    "Squares",
    "Four unit squares and one large square",
    "5 axis-aligned squares"
   ],
   [
    "Cube, incomplete",
    "A touches B and C",
    "Opposite A not fixed"
   ],
   [
    "Cube, complete neighbours",
    "A touches B, C, D and E",
    "F opposite A"
   ]
  ],
  "note": "The picture illustrates the grid tasks; the cube cases are separate labelled examples and require the stated distinct-face assumptions."
 },
 "examples": [
  {
   "title": "Embedded target",
   "steps": [
    "Find the top-left corner A and top midpoint B.",
    "Trace AB, then down the central vertical line to C."
   ],
   "answer": "A→B→C is the target L"
  },
  {
   "title": "Square count",
   "steps": [
    "Count the four unit grid squares.",
    "Add the large square formed by the outside boundary."
   ],
   "answer": "5 axis-aligned squares"
  },
  {
   "title": "Incomplete cube view",
   "steps": [
    "A touches B and C on a cube with distinct faces A–F.",
    "There is not enough information to choose which of D, E or F is opposite."
   ],
   "answer": "A’s opposite is undetermined"
  }
 ],
 "checks": [
  {
   "q": "Which path reproduces the target L in the shown host?",
   "options": [
    "A→B→C",
    "A→C directly",
    "B→A→B",
    "A→B only"
   ],
   "answer": 0,
   "why": "AB goes right and BC goes down along drawn grid lines."
  },
  {
   "q": "How many unit squares are in the shown 2×2 grid?",
   "options": [
    "4",
    "2",
    "5",
    "8"
   ],
   "answer": 0,
   "why": "There are four one-cell squares."
  },
  {
   "q": "How many axis-aligned squares of all sizes are in the shown grid?",
   "options": [
    "5",
    "4",
    "8",
    "9"
   ],
   "answer": 0,
   "why": "Four unit squares plus the large outside square make five."
  },
  {
   "q": "Do extra host lines automatically invalidate an embedded L?",
   "options": [
    "No",
    "Yes",
    "Only when B is labelled",
    "Only for a triangle"
   ],
   "answer": 0,
   "why": "The target edges can remain present within a larger figure."
  },
  {
   "q": "A touches B and C. Must D be opposite A?",
   "options": [
    "No",
    "Yes",
    "Only if A is a letter",
    "Only on a square grid"
   ],
   "answer": 0,
   "why": "The other face placements are not specified."
  },
  {
   "q": "If A touches four distinct faces B, C, D and E on a cube labelled A–F, what is opposite A?",
   "options": [
    "F",
    "B",
    "C",
    "E"
   ],
   "answer": 0,
   "why": "A has four adjacent faces; F is the only remaining face."
  }
 ],
 "misconceptions": [
  "Forgetting the larger square enclosing four units.",
  "Counting the same square twice.",
  "Treating extra host lines as missing target edges.",
  "Assuming an unseen die face is opposite without four established neighbours."
 ],
 "memory": "Trace edges → count each size → record cube neighbours → check whether the opposite is forced.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "A→B→C appears in the grid.",
  "The stated grid contains five axis-aligned squares.",
  "An incomplete cube view need not determine an opposite face."
 ]
},
"reasoning/rx-nonverbal/figure-matrix-completion-r5": {
 "key": "reasoning/rx-nonverbal/figure-matrix-completion-r5",
 "objectives": [
  "Read rows and columns of a small visual matrix.",
  "Apply stated rightward and downward dot-count rules independently.",
  "Explain why an unstated rule may allow different completions."
 ],
 "whyItMatters": "Using stated rules, labelled lines and a record of what is known makes visual answers easier to explain and check.",
 "foundation": "The figure matrix has two rows and three columns. Each cell shows a number of dots. In this example the question explicitly says: moving one cell right adds one dot, and moving one cell down adds one dot. Dot positions within a cell do not matter; only the count does.",
 "steps": [
  {
   "h": "1 · Read the known row",
   "body": "The top row has 1, 2 and 3 dots from left to right. Each step matches the stated rightward rule: add one."
  },
  {
   "h": "2 · Read the second row",
   "body": "The bottom row begins with 2 then 3 dots. Applying the same stated rightward rule to 3 gives 4 dots in the missing cell."
  },
  {
   "h": "3 · Cross-check the column",
   "body": "The top-right cell has 3 dots. The stated downward rule adds one, so the bottom-right cell has 4. The row and column paths agree."
  },
  {
   "h": "4 · Check all given cells",
   "body": "The first column goes 1→2 down, and the second 2→3 down. Every visible step fits the rules. A candidate with the right shape but the wrong count does not fit the stated model."
  },
  {
   "h": "5 · Explain the scope",
   "body": "This example specifies both rules; another matrix may specify only a row rule, a different column rule or no rule at all. If the rule is absent, different explicit completions can fit the same visible cells, so do not claim uniqueness without enough constraints."
  }
 ],
 "visual": {
  "title": "Dot-count matrix: work along both paths",
  "head": [
   "Cell",
   "Known count or rule",
   "Count"
  ],
  "rows": [
   [
    "Top-left",
    "Given",
    "1"
   ],
   [
    "Top-middle",
    "Given",
    "2"
   ],
   [
    "Top-right",
    "Given",
    "3"
   ],
   [
    "Bottom-left",
    "Given",
    "2"
   ],
   [
    "Bottom-middle",
    "Given",
    "3"
   ],
   [
    "Bottom-right",
    "3 + 1 from left or above",
    "4"
   ]
  ],
  "note": "Both paths are required only because this example explicitly states a rightward and a downward rule."
 },
 "examples": [
  {
   "title": "Use the row",
   "steps": [
    "Bottom-middle has 3 dots.",
    "Move right and add one."
   ],
   "answer": "Bottom-right has 4 dots"
  },
  {
   "title": "Use the column",
   "steps": [
    "Top-right has 3 dots.",
    "Move down and add one."
   ],
   "answer": "Bottom-right has 4 dots"
  },
  {
   "title": "No stated rule",
   "steps": [
    "The visible bottom row starts 2, 3.",
    "A rule that says its next value is 4 and a different rule that says it is 5 both fit those two values."
   ],
   "answer": "The missing count need not be unique without more constraints"
  }
 ],
 "checks": [
  {
   "q": "What count is in the top-right cell?",
   "options": [
    "3",
    "1",
    "2",
    "4"
   ],
   "answer": 0,
   "why": "The top row is shown as 1, 2, 3."
  },
  {
   "q": "Moving right adds one. What follows 3 in the bottom row?",
   "options": [
    "4",
    "2",
    "3",
    "5"
   ],
   "answer": 0,
   "why": "Three plus one is four."
  },
  {
   "q": "Moving down adds one. What goes below top-right with 3 dots?",
   "options": [
    "4",
    "1",
    "2",
    "3"
   ],
   "answer": 0,
   "why": "Three plus one is four."
  },
  {
   "q": "Does a candidate of 5 dots satisfy the stated row rule?",
   "options": [
    "No",
    "Yes",
    "Only if the dots are round",
    "Only if the first row is hidden"
   ],
   "answer": 0,
   "why": "The bottom-middle has 3 dots, so the required next count is 4."
  },
  {
   "q": "Must every matrix have both the same row and column rules?",
   "options": [
    "No",
    "Yes",
    "Only when dots are used",
    "Only in a 2×3 grid"
   ],
   "answer": 0,
   "why": "The rules depend on the question; this example explicitly gives two."
  },
  {
   "q": "If no rule is specified and different rules fit the visible cells, is the missing count necessarily unique?",
   "options": [
    "No",
    "Yes",
    "Always 4",
    "Always 5"
   ],
   "answer": 0,
   "why": "Different stated rules can fit the observations but give different completions."
  }
 ],
 "misconceptions": [
  "Using a familiar rule without checking the stated one.",
  "Checking only one constraint when two are specified.",
  "Assuming every matrix must have both row and column rules.",
  "Treating a short unstated pattern as necessarily unique."
 ],
 "memory": "Read the rule → work along each stated direction → check all cells → explain ambiguity.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "The stated row and column paths both give 4 dots.",
  "Other matrices may use different or fewer rules.",
  "Unstated patterns need not have a unique completion."
 ]
},
"reasoning/rx-alpha-series/letter-number-pairs-a1-c3-f6-r1": {
 "key": "reasoning/rx-alpha-series/letter-number-pairs-a1-c3-f6-r1",
 "objectives": [
  "Convert letters to positions A=1 through Z=26.",
  "Follow explicitly stated letter and number tracks.",
  "Recognize that wrap-around and an unstated pattern require separate assumptions."
 ],
 "whyItMatters": "Separating letter positions from number values lets you check an entire rule and explain an answer without guessing.",
 "foundation": "Use the English alphabet A=1, B=2, …, Z=26. Each term has a letter and a number; they may be linked or may follow separate rules. A short series may fit more than one rule unless the question supplies enough constraints.",
 "steps": [
  {
   "h": "1 · Convert letters to positions",
   "body": "For A1, C3, F6, J10, the letter positions are 1, 3, 6, 10. Their consecutive increases are +2, +3, +4. Under the stated rule the next increase is +5."
  },
  {
   "h": "2 · Convert back and check the number",
   "body": "10 + 5 = 15, which is O. If the number in each pair is explicitly the letter position, the next term is O15. Verify each given pair against that relationship."
  },
  {
   "h": "3 · Use a different number rule",
   "body": "If the numbers are defined as one more than the letter positions, the same letter positions 1, 3, 6, 10, 15 give A2, C4, F7, J11, O16. Do not transfer the old number rule without checking."
  },
  {
   "h": "4 · Check alphabet limits",
   "body": "The non-cyclic position rule does not assign a letter to 27 or beyond. Wrap from Z to A only when the question defines a cyclic alphabet; decide separately whether the number represents the wrapped position or an unbounded count."
  },
  {
   "h": "5 · Explain the rule and uncertainty",
   "body": "For the given +2, +3, +4, then +5 rule, O is forced. If only a few terms are printed and no rule is specified, alternative continuations can fit them. State the rule being applied and check every pair."
  }
 ],
 "visual": {
  "title": "Convert and trace both tracks",
  "head": [
   "Term",
   "Letter position",
   "Increase from previous",
   "Number"
  ],
  "rows": [
   [
    "A1",
    "1",
    "—",
    "1"
   ],
   [
    "C3",
    "3",
    "+2",
    "3"
   ],
   [
    "F6",
    "6",
    "+3",
    "6"
   ],
   [
    "J10",
    "10",
    "+4",
    "10"
   ],
   [
    "O15",
    "15",
    "+5",
    "15"
   ]
  ],
  "note": "This table uses the explicitly stated increasing-step rule and number = position; other examples can use different number tracks."
 },
 "examples": [
  {
   "title": "Next with matching position",
   "steps": [
    "J is position 10.",
    "Add the stated +5 to get 15; O is 15.",
    "The number equals the position."
   ],
   "answer": "O15"
  },
  {
   "title": "Number one greater",
   "steps": [
    "Use the same position 15 for O.",
    "The defined number is position + 1."
   ],
   "answer": "O16"
  },
  {
   "title": "At the boundary",
   "steps": [
    "The alphabet here has only positions 1–26.",
    "The question does not state a wrap rule."
   ],
   "answer": "Do not silently wrap a position above 26"
  }
 ],
 "checks": [
  {
   "q": "What is the alphabetical position of F?",
   "options": [
    "6",
    "5",
    "7",
    "10"
   ],
   "answer": 0,
   "why": "With A=1, F is the sixth letter."
  },
  {
   "q": "Under +2, +3, +4, then +5, what follows J at position 10?",
   "options": [
    "O",
    "N",
    "P",
    "U"
   ],
   "answer": 0,
   "why": "10 + 5 = 15, and O is the fifteenth letter."
  },
  {
   "q": "If the number equals the position, what is the pair for O?",
   "options": [
    "O15",
    "O16",
    "P15",
    "O14"
   ],
   "answer": 0,
   "why": "O has position 15."
  },
  {
   "q": "If the number equals position + 1, what is the pair for O?",
   "options": [
    "O16",
    "O15",
    "P16",
    "N16"
   ],
   "answer": 0,
   "why": "O is 15 and 15 + 1 = 16."
  },
  {
   "q": "Can a non-cyclic 1–26 alphabet assign a letter to position 27 without another convention?",
   "options": [
    "No",
    "Yes, automatically A",
    "Yes, automatically Z",
    "Only if the number is 27"
   ],
   "answer": 0,
   "why": "Wrapping requires an explicitly stated cyclic convention."
  },
  {
   "q": "If the printed terms have no stated rule and several rules fit, must the next term be unique?",
   "options": [
    "No",
    "Yes",
    "Always O15",
    "Always O16"
   ],
   "answer": 0,
   "why": "Different rules can fit a short list and have different continuations."
  }
 ],
 "misconceptions": [
  "Confusing a letter’s position with the separate number track.",
  "Using +5 on the letter name without converting positions.",
  "Wrapping beyond Z without a stated rule.",
  "Assuming a short unstated pattern determines a unique answer."
 ],
 "memory": "Convert → track increments → check the number rule → state the limit.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These alphanumeric reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "O is position 15.",
  "Under the example’s rules the next pair is O15.",
  "A different number rule may give O16."
 ]
},
"reasoning/rx-alpha-series/wrong-term-in-mixed-series-r4": {
 "key": "reasoning/rx-alpha-series/wrong-term-in-mixed-series-r4",
 "objectives": [
  "Check letter and number components against stated rules.",
  "Identify the incorrect component of a term under those rules.",
  "Explain why a wrong-term answer depends on the question’s assumptions."
 ],
 "whyItMatters": "Separating letter positions from number values lets you check an entire rule and explain an answer without guessing.",
 "foundation": "Consider A2, C4, F7, J11, P16 with A=1 through Z=26. For this worked question the letter positions must start at 1 and increase by +2, +3, +4, +5; the number in each pair must equal the correct letter position plus 1. Both rules and the five given terms are part of the question.",
 "steps": [
  {
   "h": "1 · Check the first four positions",
   "body": "A, C, F, J have positions 1, 3, 6, 10. Their steps are +2, +3 and +4, matching the specified rule."
  },
  {
   "h": "2 · Calculate the fifth letter",
   "body": "The next required step is +5: 10 + 5 = 15. Position 15 is O, not P. P is 16, so the given fifth letter breaks the stated position rule."
  },
  {
   "h": "3 · Check the number independently",
   "body": "The required positions 1, 3, 6, 10, 15 plus one give 2, 4, 7, 11, 16. The fifth number 16 fits this number rule. The correction is therefore O16, not P16."
  },
  {
   "h": "4 · Verify the full corrected sequence",
   "body": "A2, C4, F7, J11, O16 has the specified letter steps and numbers one greater than each letter position. A wrong tuple could contain a wrong letter, a wrong number or both; check each component."
  },
  {
   "h": "5 · Explain the assumptions",
   "body": "The answer P16 is wrong under the explicitly supplied rules. Without those rules, a different rule could fit the printed list; one cannot assume every puzzle has exactly one wrong term or only one wrong component."
  }
 ],
 "visual": {
  "title": "Compare the stated rule with each given term",
  "head": [
   "Given",
   "Expected letter position",
   "Expected pair",
   "Result"
  ],
  "rows": [
   [
    "A2",
    "1",
    "A2",
    "Fits"
   ],
   [
    "C4",
    "3",
    "C4",
    "Fits"
   ],
   [
    "F7",
    "6",
    "F7",
    "Fits"
   ],
   [
    "J11",
    "10",
    "J11",
    "Fits"
   ],
   [
    "P16",
    "15",
    "O16",
    "Letter differs; number fits"
   ]
  ],
  "note": "The number is checked against the position required by the stated track. P itself is position 16; it is not the expected fifteenth letter."
 },
 "examples": [
  {
   "title": "Find the wrong letter",
   "steps": [
    "J=10; the stated next step is +5.",
    "Position 15 is O, while P is 16."
   ],
   "answer": "P is the wrong letter in P16"
  },
  {
   "title": "Check the number",
   "steps": [
    "The required letter position is 15.",
    "The stated number is one more, so it is 16."
   ],
   "answer": "16 fits; O16 corrects the tuple"
  },
  {
   "title": "Wrong number only",
   "steps": [
    "With the same rule, replace O16 by O15.",
    "O is correct but position + 1 is 16."
   ],
   "answer": "The number is wrong; correct it to 16"
  }
 ],
 "checks": [
  {
   "q": "What is the required fifth letter position after J=10 and +5?",
   "options": [
    "15",
    "16",
    "14",
    "21"
   ],
   "answer": 0,
   "why": "10 + 5 is 15."
  },
  {
   "q": "Which letter has position 15?",
   "options": [
    "O",
    "P",
    "N",
    "J"
   ],
   "answer": 0,
   "why": "O is the fifteenth letter."
  },
  {
   "q": "Under the given rules, what corrects P16?",
   "options": [
    "O16",
    "P15",
    "O15",
    "P17"
   ],
   "answer": 0,
   "why": "The letter must be O and the number must be 15 + 1 = 16."
  },
  {
   "q": "Which part of P16 fails the stated progression?",
   "options": [
    "The letter",
    "The number only",
    "Neither part",
    "Both parts necessarily"
   ],
   "answer": 0,
   "why": "P is 16 but the required letter position is 15; the number 16 fits the stated rule."
  },
  {
   "q": "For O15 under the same rules, which component is wrong?",
   "options": [
    "The number",
    "The letter",
    "Both components",
    "Neither component"
   ],
   "answer": 0,
   "why": "O is position 15, but the required number is 16."
  },
  {
   "q": "Without a specified rule, can a different rule fit the printed sequence?",
   "options": [
    "Yes",
    "No",
    "Only if the first term is removed",
    "Only if P is assigned position 15"
   ],
   "answer": 0,
   "why": "Finite printed terms can be consistent with more than one rule."
  }
 ],
 "misconceptions": [
  "Claiming P is the fifteenth letter.",
  "Changing 16 even though the stated number rule requires it.",
  "Assuming only one component can ever be wrong.",
  "Treating the intended rule as proven from a short list."
 ],
 "memory": "Convert letters → check each stated track → correct only what fails → verify all terms.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These alphanumeric reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "J=10 and +5 gives O=15.",
  "Under the given rules P16 must be O16.",
  "A wrong-term conclusion is conditional on the rule."
 ]
},
"reasoning/rx-alpha-series/symbol-letter-number-mixed-series-r2": {
 "key": "reasoning/rx-alpha-series/symbol-letter-number-mixed-series-r2",
 "objectives": [
  "Identify the role of each item under a stated repeating type order.",
  "Follow separate letter, number and symbol tracks without confusing the next item with the next symbol.",
  "Check all given items and state when an unstated rule is ambiguous."
 ],
 "whyItMatters": "A written track and a check on every given term help you explain an answer rather than guess from a fragment.",
 "foundation": "An item may be a letter, a number or a symbol. In the worked series each group is explicitly ordered letter, number, symbol. The letter positions increase by 2 without wrapping, the numbers increase by 3, and symbols alternate # then @. A=1 through Z=26.",
 "steps": [
  {
   "h": "1 · Group the items",
   "body": "Read A, 3, #, C, 6, @, E, 9, # as (A,3,#), (C,6,@), (E,9,#). Each group follows the stated letter–number–symbol order."
  },
  {
   "h": "2 · Trace each stated track",
   "body": "Letters A, C, E have positions 1, 3, 5; add 2 to get position 7, G. Numbers 3, 6, 9 increase by 3, so the next number is 12. The symbols #, @, # alternate, so the next symbol is @."
  },
  {
   "h": "3 · Answer the actual question",
   "body": "The last item shown is a symbol. Because the stated type order repeats, the very next item is the next letter G. The next symbol is @, but it occurs after G and 12; it is not the next item overall."
  },
  {
   "h": "4 · Verify the given data",
   "body": "Check that each complete group has the correct type order and every visible track follows its rule. If a track reaches beyond Z and no wrapping is stated, do not silently cycle to A."
  },
  {
   "h": "5 · Explain the limits",
   "body": "Separating tracks is useful when the question defines or supports those tracks; it is not the only possible approach to every mixed sequence. Without the stated type order or rules, different continuations may fit a short list."
  }
 ],
 "visual": {
  "title": "Separate the stated repeating groups",
  "head": [
   "Group",
   "Letter (position)",
   "Number",
   "Symbol"
  ],
  "rows": [
   [
    "1",
    "A (1)",
    "3",
    "#"
   ],
   [
    "2",
    "C (3)",
    "6",
    "@"
   ],
   [
    "3",
    "E (5)",
    "9",
    "#"
   ],
   [
    "4 under stated rules",
    "G (7)",
    "12",
    "@"
   ]
  ],
  "note": "The next item overall after group 3 is G; the next symbol @ is the third item of group 4."
 },
 "examples": [
  {
   "title": "Next item",
   "steps": [
    "The displayed series ends with the third group’s symbol #.",
    "The next group begins with a letter; E + 2 alphabet positions is G."
   ],
   "answer": "G"
  },
  {
   "title": "Next symbol",
   "steps": [
    "The symbol track is #, @, #, … under the stated alternation.",
    "The next symbol is reached after the next letter and number."
   ],
   "answer": "@"
  },
  {
   "title": "Complete the group",
   "steps": [
    "G is followed by the next number 12.",
    "Then use the next symbol @."
   ],
   "answer": "G, 12, @"
  }
 ],
 "checks": [
  {
   "q": "What item comes immediately after the final # under the stated type order?",
   "options": [
    "G",
    "@",
    "12",
    "F"
   ],
   "answer": 0,
   "why": "A new letter–number–symbol group begins; the next letter is G."
  },
  {
   "q": "What is the next number after 3, 6, 9 under the stated rule?",
   "options": [
    "12",
    "10",
    "11",
    "15"
   ],
   "answer": 0,
   "why": "The number track adds 3."
  },
  {
   "q": "What is the next symbol after #, @, # under the stated alternation?",
   "options": [
    "@",
    "#",
    "G",
    "12"
   ],
   "answer": 0,
   "why": "The alternating track goes #, @, #, @."
  },
  {
   "q": "What are the next three items after the shown series?",
   "options": [
    "G, 12, @",
    "@, G, 12",
    "G, 12, #",
    "F, 12, @"
   ],
   "answer": 0,
   "why": "The next group is letter G, number 12 and symbol @."
  },
  {
   "q": "Is the next symbol necessarily the next item overall in this example?",
   "options": [
    "No",
    "Yes",
    "Only when the number is 12",
    "Only when the letter is G"
   ],
   "answer": 0,
   "why": "A letter and number occur before the next symbol."
  },
  {
   "q": "If neither type order nor track rules are supplied and different continuations fit, is a next item necessarily unique?",
   "options": [
    "No",
    "Yes",
    "Always G",
    "Always @"
   ],
   "answer": 0,
   "why": "A short mixed list can fit more than one rule."
  }
 ],
 "misconceptions": [
  "Answering the next symbol when asked for the next item.",
  "Changing the stated order of letter, number and symbol.",
  "Assuming a track repeats or wraps without a rule.",
  "Treating one method as the only method for every mixed series."
 ],
 "memory": "Group by the stated order → trace each track → identify what is asked → verify.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These alphanumeric reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "After the final #, the next item is G.",
  "The next symbol is @, after G and 12.",
  "Unstated rules can leave multiple possible continuations."
 ]
},
"reasoning/rx-alpha-series/series-completion-find-the-blank-in-the-middle-r3": {
 "key": "reasoning/rx-alpha-series/series-completion-find-the-blank-in-the-middle-r3",
 "objectives": [
  "Use both sides of a blank when applying a stated difference rule.",
  "Check every transition after filling a missing term.",
  "Compare two different rules that fit the same visible numbers."
 ],
 "whyItMatters": "A written track and a check on every given term help you explain an answer rather than guess from a fragment.",
 "foundation": "The visible series is 5, 9, __, 29, 45. In the first worked question the consecutive increases are explicitly +4, +8, +12 and +16, in that order. A blank represents one missing term, so two adjacent differences meet at it.",
 "steps": [
  {
   "h": "1 · Move forward from the left",
   "body": "Start with 5 and add the stated +4 to obtain 9. The next stated increase is +8, so the blank is 9 + 8 = 17."
  },
  {
   "h": "2 · Check the right side",
   "body": "From 17 add +12 to obtain 29, then add +16 to obtain 45. The full completed sequence 5, 9, 17, 29, 45 fits all four stated steps."
  },
  {
   "h": "3 · Check a competing value",
   "body": "A blank of 13 makes 9→13 equal +4, not the stated +8. It fails the first question’s rules, even though later terms can be fitted under a different rule."
  },
  {
   "h": "4 · Compare an alternative stated rule",
   "body": "With a different stated sequence of increases +4, +4, +16, +16, the same visible values 5, 9, __, 29, 45 give a blank of 13. Both 13 and 17 are compatible with the visible numbers under their respective explicit rules."
  },
  {
   "h": "5 · Explain what is forced",
   "body": "Given the first four-step rule, 17 is forced. If no rule is specified, the visible values alone do not force a unique blank. Check the supplied convention and both sides of the blank instead of using only the left side."
  }
 ],
 "visual": {
  "title": "Trace both sides of the blank",
  "head": [
   "Transition",
   "Stated increase",
   "Result"
  ],
  "rows": [
   [
    "5 → 9",
    "+4",
    "9"
   ],
   [
    "9 → blank",
    "+8",
    "17"
   ],
   [
    "17 → 29",
    "+12",
    "29"
   ],
   [
    "29 → 45",
    "+16",
    "45"
   ]
  ],
  "note": "This table uses the first stated rule. The alternative +4, +4, +16, +16 rule fits the same visible values with a different blank."
 },
 "examples": [
  {
   "title": "Forward and backward check",
   "steps": [
    "The stated step from 9 is +8, giving 17.",
    "The next stated step +12 gives 29."
   ],
   "answer": "The blank is 17"
  },
  {
   "title": "Alternative explicit rule",
   "steps": [
    "Start 5, add +4 then +4 to reach 13.",
    "Add +16 and +16 to reach 29 and 45."
   ],
   "answer": "The blank is 13 under that different rule"
  },
  {
   "title": "Reject a partial fit",
   "steps": [
    "A proposed 13 follows 9 by +4.",
    "The first question specifically requires +8 at this transition."
   ],
   "answer": "13 fails the first stated rule"
  }
 ],
 "checks": [
  {
   "q": "Under +4, +8, +12, +16, what is the blank in 5, 9, __, 29, 45?",
   "options": [
    "17",
    "13",
    "15",
    "21"
   ],
   "answer": 0,
   "why": "The stated second increase is 9 + 8 = 17."
  },
  {
   "q": "How does 17 reach 29 in the first rule?",
   "options": [
    "Add 12",
    "Add 8",
    "Add 16",
    "Subtract 12"
   ],
   "answer": 0,
   "why": "17 + 12 = 29."
  },
  {
   "q": "Does a blank of 13 satisfy the stated +8 step after 9?",
   "options": [
    "No",
    "Yes",
    "Only if the next step is +16",
    "Only when 45 is removed"
   ],
   "answer": 0,
   "why": "9 + 8 is 17, not 13."
  },
  {
   "q": "Under the alternative steps +4, +4, +16, +16, what is the blank?",
   "options": [
    "13",
    "17",
    "21",
    "25"
   ],
   "answer": 0,
   "why": "9 + 4 = 13, then 13 + 16 = 29."
  },
  {
   "q": "Why inspect terms after the blank?",
   "options": [
    "They test whether the full rule fits",
    "They never affect the answer",
    "Only the first two terms matter",
    "They prove every pattern is unique"
   ],
   "answer": 0,
   "why": "A proposed missing value must satisfy the rule on both sides."
  },
  {
   "q": "Without a specified rule, do the visible numbers alone force 17?",
   "options": [
    "No",
    "Yes",
    "Only if 13 is ignored",
    "Only for even numbers"
   ],
   "answer": 0,
   "why": "Both explicit step rules fit the visible values but give different blanks."
  }
 ],
 "misconceptions": [
  "Checking only terms before the gap.",
  "Assuming one candidate rule is the only possible rule.",
  "Using the next difference at the wrong transition.",
  "Forgetting that the blank has a step on each side."
 ],
 "memory": "State the rule → fill from one side → check the other side → compare alternatives.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These alphanumeric reasoning examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "The first stated rule gives 17.",
  "A different explicit rule gives 13 for the same visible terms.",
  "An unstated rule can leave the blank undetermined."
 ]
},
"reasoning/rx-coding-lab/position-arithmetic-codes-r1": {
 "key": "reasoning/rx-coding-lab/position-arithmetic-codes-r1",
 "objectives": [
  "Convert letters to A=1 through Z=26.",
  "Apply and check a stated position-sum code.",
  "Show why a single coded example may not identify a unique rule."
 ],
 "whyItMatters": "A code is a stated transformation. Writing each position or source letter makes a calculation and its assumptions checkable.",
 "foundation": "A position-sum code assigns each English letter its alphabetical position and adds those values. This is one explicitly defined code, not a universal coding convention. For these examples use A=1, B=2, C=3, …, Z=26.",
 "steps": [
  {
   "h": "1 · Find each letter’s position",
   "body": "For CAT: C=3, A=1 and T=20. Write these values before adding; the written order is a useful way to check that no letter is omitted."
  },
  {
   "h": "2 · Apply the stated operation",
   "body": "Add 3 + 1 + 20 to get 24. Under the stated position-sum rule, CAT is coded 24. Repeated letters must each be counted."
  },
  {
   "h": "3 · Test a second word",
   "body": "BAD has B=2, A=1, D=4; 2 + 1 + 4 = 7. Both BAD→7 and CAT→24 fit the stated position-sum rule."
  },
  {
   "h": "4 · Compare another rule",
   "body": "Consider a different fictional rule: add positions, then add 1 if the word contains C. BAD has no C and still codes to 7, but CAT contains C and codes to 25. The one example BAD→7 is compatible with both rules."
  },
  {
   "h": "5 · Explain what the evidence proves",
   "body": "If the position-sum rule is supplied, CAT→24 is fixed. If only BAD→7 is given without a rule, the two examples of possible rules show that CAT’s code need not be unique. More examples may narrow choices but do not automatically prove a unique rule."
  }
 ],
 "visual": {
  "title": "Position-sum working",
  "head": [
   "Word",
   "Letter values",
   "Sum"
  ],
  "rows": [
   [
    "CAT",
    "3 + 1 + 20",
    "24"
   ],
   [
    "BAD",
    "2 + 1 + 4",
    "7"
   ],
   [
    "BEE",
    "2 + 5 + 5",
    "12"
   ]
  ],
  "note": "The table uses the stated sum rule. The separate conditional rule in the lesson is a counterexample, not a claim about actual exam conventions."
 },
 "examples": [
  {
   "title": "CAT under sum",
   "steps": [
    "C=3, A=1, T=20.",
    "Add the three values."
   ],
   "answer": "24"
  },
  {
   "title": "Count repeated letters",
   "steps": [
    "B=2 and each E=5.",
    "Add both copies of E: 2 + 5 + 5."
   ],
   "answer": "BEE codes to 12"
  },
  {
   "title": "One example is insufficient",
   "steps": [
    "Both the sum rule and sum-plus-one-if-C give BAD→7.",
    "For CAT they give 24 and 25 respectively."
   ],
   "answer": "BAD→7 alone does not force CAT’s code"
  }
 ],
 "checks": [
  {
   "q": "What is C’s alphabet position?",
   "options": [
    "3",
    "2",
    "4",
    "20"
   ],
   "answer": 0,
   "why": "C is the third letter."
  },
  {
   "q": "Under the stated position-sum rule, what is CAT?",
   "options": [
    "24",
    "23",
    "25",
    "26"
   ],
   "answer": 0,
   "why": "C=3, A=1 and T=20; their sum is 24."
  },
  {
   "q": "Under the same sum rule, what is BAD?",
   "options": [
    "7",
    "6",
    "8",
    "14"
   ],
   "answer": 0,
   "why": "B=2, A=1 and D=4; their sum is 7."
  },
  {
   "q": "Under the sum rule, what is BEE?",
   "options": [
    "12",
    "7",
    "10",
    "15"
   ],
   "answer": 0,
   "why": "Both E letters count: 2 + 5 + 5 = 12."
  },
  {
   "q": "Under the alternative sum-plus-one-if-C rule, what is CAT?",
   "options": [
    "25",
    "24",
    "7",
    "26"
   ],
   "answer": 0,
   "why": "CAT sums to 24 and contains C, so add one."
  },
  {
   "q": "Does BAD→7 alone prove CAT must code to 24?",
   "options": [
    "No",
    "Yes",
    "Only if BAD has three letters",
    "Only if C=3"
   ],
   "answer": 0,
   "why": "Two explicit rules fit BAD→7 but give CAT different codes."
  }
 ],
 "misconceptions": [
  "Forgetting repeated letters.",
  "Mistaking an observed example for a uniquely proven rule.",
  "Adding the conditional extra point to a word that does not contain C.",
  "Assuming an unstated rule is official or universal."
 ],
 "memory": "Convert letters → apply the stated operation → check all examples → test alternatives.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These coding examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Under the sum rule CAT=24 and BAD=7.",
  "BEE counts both E letters.",
  "One example need not determine a unique code."
 ]
},
"reasoning/rx-coding-lab/letter-coding-by-word-structure-r2": {
 "key": "reasoning/rx-coding-lab/letter-coding-by-word-structure-r2",
 "objectives": [
  "Trace where each output letter comes from.",
  "Distinguish complete reversal from exchanging only the two ends.",
  "Use additional examples or a stated operation when one pair is ambiguous."
 ],
 "whyItMatters": "A code is a stated transformation. Writing each position or source letter makes a calculation and its assumptions checkable.",
 "foundation": "These examples use positions within a word or letter string. Reversal reads every letter from last to first. An end-swap exchanges only the first and last letters while leaving all middle positions unchanged. The two operations can agree on some short or symmetric strings.",
 "steps": [
  {
   "h": "1 · Label five positions",
   "body": "For ABCDE, write positions 1=A, 2=B, 3=C, 4=D, 5=E. This artificial string makes the movement of each position easy to follow."
  },
  {
   "h": "2 · Reverse all positions",
   "body": "Reversal takes positions 5,4,3,2,1, giving EDCBA. The middle C remains in position 3 because the length is odd."
  },
  {
   "h": "3 · Swap only the ends",
   "body": "End-swap takes positions 5,2,3,4,1, giving EBCDA. The middle C also remains in position 3. So the middle letter alone cannot distinguish these two operations on this string."
  },
  {
   "h": "4 · Compare another word",
   "body": "For LIGHT, reversal gives THGIL; swapping only the ends gives TIGHL. Both start with T, end with L and keep middle G; the second and fourth positions distinguish them."
  },
  {
   "h": "5 · Explain the evidence",
   "body": "If the operation is explicitly reversal, use it on every letter. If only one example is shown, test whether another operation also fits it; for a three-letter string ABC, reversal and end-swap both yield CBA, so that one pair alone cannot tell them apart."
  }
 ],
 "visual": {
  "title": "Trace the output positions",
  "head": [
   "Operation",
   "Source positions",
   "ABCDE becomes"
  ],
  "rows": [
   [
    "Reverse",
    "5, 4, 3, 2, 1",
    "EDCBA"
   ],
   [
    "Swap first and last only",
    "5, 2, 3, 4, 1",
    "EBCDA"
   ],
   [
    "Middle position",
    "3 stays 3 in both",
    "C in both"
   ]
  ],
  "note": "The table is for five positions. Check all positions rather than relying on a shared middle letter."
 },
 "examples": [
  {
   "title": "Reverse ABCDE",
   "steps": [
    "Read positions 5 through 1."
   ],
   "answer": "EDCBA"
  },
  {
   "title": "Swap the ends",
   "steps": [
    "Take position 5, then keep positions 2,3,4, then position 1."
   ],
   "answer": "EBCDA"
  },
  {
   "title": "Ambiguous short example",
   "steps": [
    "ABC reversed is CBA.",
    "Swapping only the ends of ABC also gives CBA."
   ],
   "answer": "ABC→CBA alone does not distinguish the two rules"
  }
 ],
 "checks": [
  {
   "q": "What is the reversal of ABCDE?",
   "options": [
    "EDCBA",
    "EBCDA",
    "ABCDE",
    "DCBAE"
   ],
   "answer": 0,
   "why": "Reversal reads every position 5,4,3,2,1."
  },
  {
   "q": "What results from swapping only the ends of ABCDE?",
   "options": [
    "EBCDA",
    "EDCBA",
    "ABCDE",
    "EBDCA"
   ],
   "answer": 0,
   "why": "Middle positions B,C,D stay in order while A and E exchange."
  },
  {
   "q": "Which letter stays in the middle of ABCDE under both operations?",
   "options": [
    "C",
    "A",
    "B",
    "E"
   ],
   "answer": 0,
   "why": "The third position remains C for both operations."
  },
  {
   "q": "What is the reversal of LIGHT?",
   "options": [
    "THGIL",
    "TIGHL",
    "LIGHT",
    "THIGL"
   ],
   "answer": 0,
   "why": "Reading L,I,G,H,T backwards gives T,H,G,I,L."
  },
  {
   "q": "What is LIGHT after swapping only the first and last letters?",
   "options": [
    "TIGHL",
    "THGIL",
    "LIGHT",
    "TGHIL"
   ],
   "answer": 0,
   "why": "The middle I,G,H stays in order while L and T exchange."
  },
  {
   "q": "Does ABC→CBA alone distinguish reversal from end-swap?",
   "options": [
    "No",
    "Yes",
    "Only if A=1",
    "Only if the alphabet wraps"
   ],
   "answer": 0,
   "why": "Both operations produce CBA from a three-letter ABC."
  }
 ],
 "misconceptions": [
  "Checking only the unchanged middle letter.",
  "Treating reversal as merely exchanging ends.",
  "Forgetting repeated letters when tracing a word.",
  "Assuming one example always proves a unique transformation."
 ],
 "memory": "Label positions → trace every output → compare candidate operations → explain ambiguity.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These coding examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "ABCDE reverses to EDCBA.",
  "Swapping only its ends gives EBCDA.",
  "Both operations keep the middle C in this odd-length example."
 ]
},
"reasoning/rx-nonverbal-lab/counting-squares-and-line-segments-r8": {
 "key": "reasoning/rx-nonverbal-lab/counting-squares-and-line-segments-r8",
 "objectives": [
  "Count square boundaries of different orientations in a specified drawing.",
  "Distinguish a maximal drawn straight line from a segment between marked points.",
  "Explain a complete count without double counting."
 ],
 "whyItMatters": "The word “line” can mean different things. A stated counting convention and a record of each boundary make an answer checkable.",
 "foundation": "First diagram: a square has a complete vertical and horizontal midline, making a 2×2 grid. A diamond joins the four midpoints of the outer square: top P, right Q, bottom R, left S. All grid and diamond edges shown are drawn. Second diagram: A, B, C, D are four distinct marked points in order on one continuous straight stroke. Count only what the stated task asks.",
 "steps": [
  {
   "h": "1 · Count grid-aligned squares",
   "body": "There are four unit squares, one in each cell, plus the whole outside square. Each boundary lies on horizontal or vertical grid lines. Total: 4 + 1 = 5."
  },
  {
   "h": "2 · Check the tilted boundary",
   "body": "P, Q, R and S are midpoints of equal sides. The four drawn diamond edges have equal length and adjacent edges meet at right angles, so PQRS is one tilted square. It is different from the five grid-aligned squares."
  },
  {
   "h": "3 · Confirm the illustrated square total",
   "body": "This drawing has five grid-aligned squares and the one tilted square: 6. The only slanted drawn lines are the four diamond sides; no smaller tilted square has four complete drawn sides. Do not assume this answer for a different figure."
  },
  {
   "h": "4 · Count marked-point segments",
   "body": "In the second diagram, a segment is the part of the stroke between two distinct marked endpoints. Starting at A gives AB, AC and AD; starting at B gives BC and BD; starting at C gives CD. Six distinct segments include the longer composite segments AC, AD and BD."
  },
  {
   "h": "5 · Compare the line convention",
   "body": "If the question instead counts maximal continuous straight strokes in this second drawing, all four points lie on one such stroke: 1. Six segments and one maximal stroke answer different questions. If the convention is not clear, say so rather than guessing."
  },
  {
   "h": "6 · Explain and transfer",
   "body": "Try five marked points on one continuous stroke: four choices from the first point, three from the second, two from the third and one from the fourth, for 4+3+2+1=10 segments. Explain why reversing endpoints does not make a new segment."
  }
 ],
 "visual": {
  "title": "Two diagrams, two counting conventions",
  "head": [
   "Task",
   "What counts",
   "Result"
  ],
  "rows": [
   [
    "Grid-aligned squares",
    "four cells and the outer boundary",
    "5"
   ],
   [
    "Tilted squares",
    "the midpoint diamond PQRS",
    "1"
   ],
   [
    "Segments on A–D",
    "AB, AC, AD, BC, BD, CD",
    "6"
   ],
   [
    "Maximal straight stroke A–D",
    "one continuous drawn stroke",
    "1"
   ]
  ],
  "note": "These totals are for the pictures shown. A segment is identified by its marked endpoints; the stroke count uses the explicitly stated maximal-continuous-stroke convention."
 },
 "examples": [
  {
   "title": "The diamond is a square",
   "steps": [
    "P, Q, R and S are side midpoints of the outer square.",
    "Its four drawn edges have equal length and adjacent edges are perpendicular."
   ],
   "answer": "PQRS is one tilted square"
  },
  {
   "title": "All segments beginning at A",
   "steps": [
    "Pair A with each later marked point B, C and D.",
    "Do not count BA again: it is the same boundary as AB."
   ],
   "answer": "AB, AC and AD: three segments"
  },
  {
   "title": "A new five-point stroke",
   "steps": [
    "Count endpoint pairs by first point: 4, then 3, then 2, then 1.",
    "The continuous stroke itself remains one maximal stroke."
   ],
   "answer": "10 segments, or 1 maximal stroke under the stated conventions"
  }
 ],
 "checks": [
  {
   "q": "How many grid-aligned squares are in the first diagram?",
   "options": [
    "5",
    "4",
    "6",
    "8"
   ],
   "answer": 0,
   "why": "There are four cell squares and the whole outer square."
  },
  {
   "q": "How many tilted squares are drawn in the first diagram?",
   "options": [
    "1",
    "0",
    "4",
    "5"
   ],
   "answer": 0,
   "why": "Only the midpoint diamond has four complete slanted sides."
  },
  {
   "q": "How many total squares are in this particular first diagram?",
   "options": [
    "6",
    "5",
    "8",
    "4"
   ],
   "answer": 0,
   "why": "The five grid-aligned squares and one tilted square make six."
  },
  {
   "q": "How many marked-point segments are on the A–D stroke?",
   "options": [
    "6",
    "4",
    "3",
    "1"
   ],
   "answer": 0,
   "why": "The six unordered endpoint pairs are AB, AC, AD, BC, BD and CD."
  },
  {
   "q": "How many maximal continuous straight strokes are in the second diagram?",
   "options": [
    "1",
    "6",
    "4",
    "3"
   ],
   "answer": 0,
   "why": "A, B, C and D all lie on one continuous straight stroke."
  },
  {
   "q": "Five marked points on one continuous stroke give how many segments between marked points?",
   "options": [
    "10",
    "5",
    "4",
    "20"
   ],
   "answer": 0,
   "why": "Choose two different endpoints: 4 + 3 + 2 + 1 = 10; reversed endpoints do not create new segments."
  }
 ],
 "misconceptions": [
  "Ignoring a tilted square whose complete sides are drawn.",
  "Counting the same square boundary or segment twice.",
  "Treating an intersection as an extra maximal stroke.",
  "Using a count from one picture on another without checking its drawn edges."
 ],
 "memory": "State the picture and convention → list distinct boundaries or endpoint pairs → check larger and tilted shapes.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1, checked 6 November 2026). These non-verbal examples are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "The shown grid and diamond have 5 + 1 = 6 squares.",
  "Four marked points yield six segments under the endpoint-pair convention.",
  "The same drawing has one maximal continuous straight stroke."
 ]
},
"reasoning/rx-syllogism-lab/possibility-conclusions-in-syllogism-r1": {
 "key": "reasoning/rx-syllogism-lab/possibility-conclusions-in-syllogism-r1",
 "objectives": [
  "Explain the difference between possible and certain.",
  "Build a model that satisfies all premises.",
  "Recognise when a proposed possibility conflicts with a premise."
 ],
 "whyItMatters": "A plan may be possible without being guaranteed. Separating these ideas helps you avoid claiming more than the clues establish.",
 "foundation": "A group is a collection of objects. “Some A are B” means at least one object belongs to both groups; “no A are B” means their overlap is empty. A model is one imagined arrangement satisfying every premise. Here “possible” means at least one model exists; “certain” means every model satisfies the conclusion. Use these conventions only when they match the question.",
 "steps": [
  {
   "h": "1 · Try an everyday starting point",
   "body": "Suppose some library cards are red. At least one card is both a library card and red. The premise does not tell us that another library card exists."
  },
  {
   "h": "2 · Build one possible arrangement",
   "body": "Imagine exactly one library card, and it is red. The premise is satisfied and every library card is red. Thus “all library cards are red” is possible under this premise."
  },
  {
   "h": "3 · Test whether it is certain",
   "body": "Now imagine two library cards: one red and one green. The same premise is still satisfied, but not all library cards are red. Therefore “all are red” is not certain."
  },
  {
   "h": "4 · Check all premises together",
   "body": "If a new premise says some library cards are not red, no arrangement can make all library cards red while satisfying both premises. The claimed possibility is then impossible."
  },
  {
   "h": "5 · Explain with a witness or conflict",
   "body": "To show possibility, describe one complete arrangement satisfying every premise and the proposed outcome. To show that an outcome is not certain, give a premise-satisfying arrangement where it fails. Do not mistake an inconsistent set of premises for a valid witness."
  }
 ],
 "visual": {
  "title": "Two arrangements, one premise",
  "head": [
   "Arrangement",
   "Some cards red?",
   "All cards red?"
  ],
  "rows": [
   [
    "One card: red",
    "Yes",
    "Yes"
   ],
   [
    "Two cards: red and green",
    "Yes",
    "No"
   ]
  ],
  "note": "Both arrangements satisfy the same premise. The first witnesses possibility; the second disproves certainty."
 },
 "examples": [
  {
   "title": "Witness",
   "steps": [
    "One card is red; it is the only library card.",
    "Both the premise and the proposed outcome hold."
   ],
   "answer": "All are red is possible"
  },
  {
   "title": "Counterexample",
   "steps": [
    "One card is red, one is green.",
    "Some are red but not all are red."
   ],
   "answer": "All are red is not certain"
  },
  {
   "title": "Conflict",
   "steps": [
    "Some cards are not red.",
    "All cards red would leave no non-red card."
   ],
   "answer": "The two claims cannot both hold"
  }
 ],
 "checks": [
  {
   "q": "What does “some cards are red” guarantee?",
   "options": [
    "At least one card is red",
    "Every card is red",
    "No card is red",
    "Exactly two cards are red"
   ],
   "answer": 0,
   "why": "“Some” means at least one, not all or exactly two."
  },
  {
   "q": "Some cards are red. Is it possible that all cards are red?",
   "options": [
    "Yes",
    "No",
    "Only if no card exists",
    "Only if exactly two cards exist"
   ],
   "answer": 0,
   "why": "One red card and no other cards satisfies both statements."
  },
  {
   "q": "Some cards are red. Must all cards be red?",
   "options": [
    "No",
    "Yes",
    "Only on weekends",
    "Only when there are no cards"
   ],
   "answer": 0,
   "why": "One red and one green card satisfies the premise but makes “all red” false."
  },
  {
   "q": "Some cards are red and some are not red. Can all cards be red?",
   "options": [
    "No",
    "Yes",
    "Only if there are three",
    "Only if every red card is green"
   ],
   "answer": 0,
   "why": "The non-red card required by the second premise conflicts with all cards being red."
  },
  {
   "q": "What proves an outcome is possible under consistent premises?",
   "options": [
    "One complete model satisfying premises and outcome",
    "An outcome that sounds familiar",
    "A model that breaks a premise",
    "A claim that the outcome is certain"
   ],
   "answer": 0,
   "why": "A valid witness must satisfy every premise and the proposed outcome."
  },
  {
   "q": "What disproves a must-follow conclusion?",
   "options": [
    "A premise-satisfying model where it fails",
    "A model that violates a premise",
    "Repeating the conclusion",
    "A model where it holds"
   ],
   "answer": 0,
   "why": "One valid counterexample is enough to show that it is not forced."
  }
 ],
 "misconceptions": [
  "Confusing one possible model with a conclusion true in every model.",
  "Ignoring one of the stated premises.",
  "Using a model that contradicts a premise.",
  "Adding objects not required and treating them as compulsory."
 ],
 "memory": "Possible: build one witness. Certain: check every allowed case or find a counterexample.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1). These syllogism exercises are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "A witness shows possibility, not certainty.",
  "A valid counterexample disproves a must-follow claim.",
  "All premises must be satisfied at once."
 ]
},
"reasoning/rx-syllogism-lab/all-some-no-statement-drills-r3": {
 "key": "reasoning/rx-syllogism-lab/all-some-no-statement-drills-r3",
 "objectives": [
  "Interpret all, no and some using a clear existence convention.",
  "Convert no and some safely, and recognise an invalid reversal of all.",
  "Use a counterexample rather than assuming a group exists."
 ],
 "whyItMatters": "Words like “all” and “some” look small, but changing one can change the whole conclusion.",
 "foundation": "Use A and B for groups of objects. “All A are B” means every A, if any, is B; it does not by itself say that an A exists. “No A are B” means there is no shared object. “Some A are B” means at least one shared object. “Some A are not B” means at least one A lies outside B. This is the standard set convention for this lesson; follow a different explicit exam convention if supplied.",
 "steps": [
  {
   "h": "1 · Start with a shared object",
   "body": "Suppose some pens are blue. One object is both a pen and blue. The same object proves that some blue things are pens. This reversal works for “some”."
  },
  {
   "h": "2 · Test no by exchanging groups",
   "body": "No pens are books says the pen-book overlap is empty. The same empty overlap means no books are pens. It does not say that a pen or a book exists."
  },
  {
   "h": "3 · Do not invent an object",
   "body": "All pens are objects can be true even when there are no pens. So this statement alone does not prove some pens exist or that some objects are pens."
  },
  {
   "h": "4 · Check the direction of all",
   "body": "Even when pens exist, all pens being objects does not mean all objects are pens. A book can be an object without being a pen. “All” does not generally reverse."
  },
  {
   "h": "5 · Some outside does not reverse",
   "body": "Some pens are not books does not guarantee some books are not pens. A model with one pen, no books, and that pen outside the empty book group satisfies the premise but makes the proposed reverse false."
  },
  {
   "h": "6 · Explain with a concrete model",
   "body": "For every proposed conversion, name the object if existence is stated; otherwise allow an empty group. To reject a forced conclusion, describe a model that keeps the premise true and makes the conclusion false."
  }
 ],
 "visual": {
  "title": "Safe conversions under this convention",
  "head": [
   "Premise",
   "Safe conclusion",
   "Existence?"
  ],
  "rows": [
   [
    "Some A are B",
    "Some B are A",
    "Yes: at least one shared object"
   ],
   [
    "No A are B",
    "No B are A",
    "Not guaranteed"
   ],
   [
    "All A are B",
    "All B are A is not guaranteed",
    "A existence not guaranteed"
   ],
   [
    "Some A are not B",
    "Some B are not A is not guaranteed",
    "An A outside B exists"
   ]
  ],
  "note": "A nonempty A group is an extra premise, not an automatic consequence of “all A are B”."
 },
 "examples": [
  {
   "title": "Some converts",
   "steps": [
    "The same blue pen belongs to both groups.",
    "Name it from either group first."
   ],
   "answer": "Some blue things are pens"
  },
  {
   "title": "No does not create a pen",
   "steps": [
    "Take an empty pen group and an empty book group.",
    "No pens are books is true; no pen exists."
   ],
   "answer": "Some pens are not books is not forced"
  },
  {
   "title": "All does not reverse",
   "steps": [
    "All pens may be objects.",
    "A book can also be an object without being a pen."
   ],
   "answer": "Not all objects need be pens"
  }
 ],
 "checks": [
  {
   "q": "Some pens are blue. Which follows?",
   "options": [
    "Some blue things are pens",
    "All blue things are pens",
    "No blue things are pens",
    "All pens are blue"
   ],
   "answer": 0,
   "why": "The same shared object is both blue and a pen."
  },
  {
   "q": "No pens are books. Which follows?",
   "options": [
    "No books are pens",
    "Some pens exist",
    "Some books exist",
    "All books are pens"
   ],
   "answer": 0,
   "why": "An empty overlap remains empty when group names are exchanged."
  },
  {
   "q": "No pens are books. Must some pen exist?",
   "options": [
    "No",
    "Yes",
    "Only if books exist",
    "Only if all pens are blue"
   ],
   "answer": 0,
   "why": "An empty pen group satisfies the premise, so existence is not forced."
  },
  {
   "q": "All A are B. Must some A exist under this lesson’s convention?",
   "options": [
    "No",
    "Yes",
    "Only if B is empty",
    "Only if A equals B"
   ],
   "answer": 0,
   "why": "The universal statement allows an empty A group."
  },
  {
   "q": "All pens are objects. Must all objects be pens?",
   "options": [
    "No",
    "Yes",
    "Only if some pen exists",
    "Only if a pen is blue"
   ],
   "answer": 0,
   "why": "An object such as a book can be outside the pen group."
  },
  {
   "q": "Some A are not B. Must some B be not A?",
   "options": [
    "No",
    "Yes",
    "Only if A is nonempty",
    "Always if A is a pen"
   ],
   "answer": 0,
   "why": "One A and an empty B satisfy the premise but leave no B outside A."
  }
 ],
 "misconceptions": [
  "Assuming every named group contains an object.",
  "Reversing an all statement without support.",
  "Converting “some A are not B” as if it were symmetric.",
  "Treating a possible model as a necessary conclusion."
 ],
 "memory": "All does not create; some supplies a witness; no is symmetric.",
 "examLens": "Historical WBPSC WBCS 2025 Preliminary GS-II lists logical reasoning and analytical ability: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1). These syllogism exercises are editorial applications, not separately enumerated; examples and checks are original, not PYQs. Current applicability and frequency are unverified.",
 "recap": [
  "Some and no reverse safely as stated.",
  "A universal alone need not establish existence.",
  "Some-not does not generally reverse."
 ]
}
};
