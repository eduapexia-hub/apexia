/* Step 637: original fraction simplification teaching for an existing route. */
import type { DeepLesson } from "./deepLessons";
export const DEEP_MATHS_SIMPLIFY: Record<string, DeepLesson> = {
  "mathematics/arith-drills/simplification-fractions-brackets-mixed-1": {
    key:"mathematics/arith-drills/simplification-fractions-brackets-mixed-1",
    objectives:["Read mixed numbers, fraction bars and brackets before calculating.","Add and subtract fractions with common denominators and divide by a nonzero fraction.","Simplify a mixed expression step by step, including signs and appropriate cancellation.","Recognise ambiguous grouping and check whether every divisor is nonzero."],
    whyItMatters:"You have half a litre of juice and add a third of a litre. How much is that? To add parts fairly, first make them the same size: halves and thirds can both be expressed as sixths.",
    foundation:"Review whole-number operations, fractions and order of operations. A fraction a/b means a ÷ b, with b ≠ 0. Equivalent fractions have the same value: multiply or divide numerator and denominator by the same nonzero number. Parentheses and a fraction bar group the expressions they enclose.",
    steps:[
      {h:"1 · Read the grouping first",body:"For 3/4 + 1/6, each slash forms its own fraction. For (3+1)/(4+6), the entire numerator and denominator are grouped; the two expressions are different. Evaluate brackets and the grouped top and bottom before the outer division. A denominator or divisor cannot be zero. When a word such as 'of' makes grouping unclear, use explicit brackets or the convention stated in the question rather than inventing one universal rule."},
      {h:"2 · Make parts the same size to add",body:"To add 3/4 + 1/6, a common denominator is 12. Convert 3/4 = 9/12 and 1/6 = 2/12, then add: 9/12 + 2/12 = 11/12. Subtraction uses the same common-denominator idea: 3/4 − 1/6 = 9/12 − 2/12 = 7/12. Do not add denominators separately; 1/2 + 1/3 = 5/6, not 2/5."},
      {h:"3 · Multiply and divide",body:"Multiply numerators and denominators: (2/3)×(3/4) = 6/12 = 1/2. For division by a nonzero fraction, multiply by its reciprocal: (2/3)÷(3/4) = (2/3)×(4/3) = 8/9. The reciprocal of 0 does not exist, so division by 0 is undefined. Signs follow ordinary rules: (−2/3)÷(4/5) = (−2/3)×(5/4) = −5/6."},
      {h:"4 · Cancel factors, not terms",body:"In a product, common nonzero factors can be divided out across numerator and denominator: (3/5)×(25/9) = (3×25)/(5×9) = 5/3. This works because the same factor is removed from top and bottom. You cannot cancel individual terms across addition: (2+3)/3 = 5/3, not 2. Compute the sum or factor the whole expression before cancelling."},
      {h:"5 · Work one expression in passes",body:"Evaluate [(3/5)×(25/9)] ÷ (5/3). The bracketed product is 5/3; then divide by 5/3, giving (5/3)×(3/5) = 1. The divisor 5/3 is nonzero. Each line preserves the entire expression; no 'of first' convention is needed when the grouping is explicit."},
      {h:"6 · Mixed numbers and the order",body:"A positive mixed number 2 1/3 means 2 + 1/3 = 7/3. Thus (2 1/3)×(3/7) = (7/3)×(3/7) = 1. After brackets and powers, multiplication and division have equal priority and are evaluated left to right; addition and subtraction follow left to right. For 1/2 ÷ 1/4 × 2, this gives 2 × 2 = 4, not (1/2) ÷ (1/4 × 2) = 1."},
      {h:"7 · Check the answer",body:"Check denominators and divisors, signs and grouping first. For simple positive sums, estimate whether the result is reasonable: 3/4 + 1/6 is less than 3/4 + 1/4 = 1, so 11/12 fits. Reducing a fraction is helpful but an equivalent unreduced fraction is still a correct value. Never claim a check proves an answer merely because it looks plausible."}
    ],
    visual:{title:"Use equal-sized parts for addition",head:["Original","Convert to twelfths","Result"],rows:[["3/4","9/12","9/12"],["1/6","2/12","2/12"],["Add","9/12 + 2/12","11/12"],["Subtract","9/12 − 2/12","7/12"]],note:"The denominator describes the size of each part; after the parts match, add or subtract their counts."},
    examples:[
      {title:"Easy · Add fractions",steps:["Find 1/2 + 1/3.","Use sixths: 1/2 = 3/6 and 1/3 = 2/6.","Add the numerators: 3/6 + 2/6 = 5/6."],answer:"5/6"},
      {title:"Medium · Divide fractions",steps:["Find (−2/3) ÷ (4/5).","The divisor 4/5 is nonzero; multiply by its reciprocal 5/4.","(−2×5)/(3×4) = −10/12 = −5/6."],answer:"−5/6"},
      {title:"Apply · Brackets and division",steps:["Evaluate [(3/5)×(25/9)] ÷ (5/3).","The bracketed product reduces to 5/3.","(5/3)÷(5/3) = 1."],answer:"1"},
      {title:"Extension · Mixed number",steps:["Evaluate (2 1/3)×(3/7).","Convert the positive mixed number: 2 1/3 = 7/3.","(7/3)×(3/7) = 1."],answer:"1"}
    ],
    checks:[
      {q:"What is 1/2 + 1/3?",options:["2/5","5/6","1/5","1"],answer:1,why:"Use sixths: 3/6 + 2/6 = 5/6."},
      {q:"What is 3/4 − 1/6?",options:["2/10","1/2","7/12","11/12"],answer:2,why:"Use twelfths: 9/12 − 2/12 = 7/12."},
      {q:"What is (2/3) ÷ (3/4)?",options:["1/2","8/9","9/8","2"],answer:1,why:"Multiply by the divisor's reciprocal: (2/3)×(4/3) = 8/9."},
      {q:"What is (−2/3) ÷ (4/5)?",options:["−5/6","5/6","−8/15","−6/5"],answer:0,why:"(−2/3)×(5/4) = −10/12 = −5/6."},
      {q:"What is 1/2 ÷ 1/4 × 2, using left-to-right division and multiplication?",options:["1","2","4","8"],answer:2,why:"1/2 ÷ 1/4 = 2, then 2 × 2 = 4."},
      {q:"What is (2+3)/3?",options:["2","1","5/3","5"],answer:2,why:"Add the numerator first: (2+3)/3 = 5/3; you cannot cancel the 3 across a sum."},
      {q:"What is 2/3 ÷ 0?",options:["0","2/3","3/2","Undefined"],answer:3,why:"Division by zero is undefined; zero has no reciprocal."},
      {q:"What is (2 1/3) × (3/7)?",options:["1","2","7/3","7/9"],answer:0,why:"The positive mixed number 2 1/3 = 7/3, and (7/3)×(3/7) = 1."}
    ],
    misconceptions:["Adding denominators when adding fractions instead of making equal-sized parts.","Flipping the first fraction rather than the nonzero divisor when dividing.","Cancelling individual terms across addition instead of common factors of a product.","Assuming 'of' has a single unambiguous grouping without checking brackets or the stated convention.","Dividing by zero or treating an unreduced but equivalent fraction as mathematically wrong."],
    memory:"Read grouping → check nonzero divisors → equal denominators for addition → multiply by reciprocal for division → check.",
    examLens:"The historical WBPSC Clerkship 2023 Part I arithmetic syllabus explicitly lists fractions and simplification. Official source: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix, checked 6 November 2026). This is historical evidence, not proof of current-cycle requirements or frequency. Examples and checks are original, not past questions.",
    recap:["Use common denominators for addition or subtraction; multiply tops and bottoms for products.","Divide by a nonzero fraction by multiplying by its reciprocal.","Use explicit grouping and left-to-right multiplication/division; cancel factors, not terms.","Check signs and denominators; equivalent fractions need not be reduced to have the same value."]
  }
};
