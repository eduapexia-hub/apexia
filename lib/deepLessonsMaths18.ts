/* Learn Phase 3: logarithm foundations, original examples; builder-led Step 626 review. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_LOGS: Record<string, DeepLesson> = {
  "mathematics/algebra/logarithms-powers-in-reverse-7": {
    key:"mathematics/algebra/logarithms-powers-in-reverse-7",
    objectives:["Translate between an exponential statement and a logarithm.","State the conditions for a real logarithm and work with positive, zero and negative exponents.","Derive product, quotient, power and change-of-base rules from exponent laws.","Solve basic logarithm equations and reject values outside the permitted domain."],
    whyItMatters:"A logarithm answers a simple reverse question: 'What power of this base gives that number?' If 2³ = 8, the answer for base 2 and number 8 is 3. This language is also useful for quantities that change by multiplication.",
    foundation:"A positive whole-number power is repeated multiplication: 2³ = 2 × 2 × 2 = 8. Fractional exponents extend the idea: 2¹ᐟ² = √2; they are not a fractional count of repeated multiplications. For a nonzero base, a⁰ = 1 and a⁻¹ = 1/a. When multiplying powers of the same base, add exponents: aᵐaⁿ = aᵐ⁺ⁿ. A logarithm reverses this operation. For real logarithms, use a positive base b other than 1, and a positive argument N.",
    steps:[
      {h:"1 · A logarithm is the missing exponent",body:"The statements log_b N = x and bˣ = N mean exactly the same thing. Since 2³ = 8, log₂8 = 3. Since 10⁰ = 1, log₁₀1 = 0. Since 2⁻² = 1/4, log₂(1/4) = −2. To check an answer, turn it back into a power."},
      {h:"2 · Check the allowed values first",body:"For log_b N in real numbers, b > 0, b ≠ 1, and N > 0. So log₂0 and log₂(−4) are not real logarithms; a negative logarithm result, however, can be valid, as log₂(1/4) = −2 shows. Base 1 is invalid because 1 raised to any real power is always 1, so it cannot identify a unique exponent."},
      {h:"3 · Why products add and quotients subtract",body:"Suppose M = bᵘ and N = bᵛ with M, N > 0. Then MN = bᵘ⁺ᵛ, so log_b(MN) = log_b M + log_b N. Similarly M/N = bᵘ⁻ᵛ, giving log_b(M/N) = log_b M − log_b N. For example, log₂8 + log₂4 = 3 + 2 = 5 = log₂32. The bases must match, and each original logarithm must have a positive argument; a positive product alone does not make logs of negative factors valid. For example, log₂(−2) + log₂(−4) is not a real expression even though (−2)(−4) = 8."},
      {h:"4 · Powers and changing the base",body:"For M > 0, log_b(Mᵏ) = k log_b M: raising bᵘ to k gives bᵘᵏ. To change base, let x = log_b N, so bˣ = N. Taking log_c of both sides gives x log_c b = log_c N; hence log_b N = log_c N / log_c b, where b > 0, b ≠ 1, c > 0, c ≠ 1 and N > 0. The denominator is nonzero because b ≠ 1. Example: log₂8 = log₁₀8 / log₁₀2 = 3. 'Common log' usually means base 10; ln means base e. Check any convention stated in the question."},
      {h:"5 · Solve and verify",body:"Solve log₂(x − 1) = 3. The domain requires x − 1 > 0, or x > 1. Translate into a power: x − 1 = 2³ = 8, so x = 9. Check: 9 > 1 and log₂8 = 3. For a second example, solve log₂(x − 1) + log₂(x − 3) = 3. Both arguments must be positive, so x > 3. Combining gives (x − 1)(x − 3) = 8, or (x − 5)(x + 1) = 0. The algebraic roots are 5 and −1, but −1 fails the original domain; x = 5 checks because log₂4 + log₂2 = 2 + 1 = 3. Do not apply the product rule to a sum of arguments: log₂(2 + 4) = log₂6, not log₂2 + log₂4 = 3."}
    ],
    visual:{title:"Powers and logarithms say the same thing",head:["Power statement","Logarithm statement","Exponent"],rows:[["2³ = 8","log₂8 = 3","3"],["10⁰ = 1","log₁₀1 = 0","0"],["2⁻² = 1/4","log₂(1/4) = −2","−2"],["3² = 9","log₃9 = 2","2"]],note:"The base stays the same; the logarithm is the exponent. For real logs the argument must be positive."},
    examples:[
      {title:"Easy · Translate a power",steps:["Find log₃9.","Ask: 3 to what power gives 9?", "3² = 9, so log₃9 = 2."],answer:"2"},
      {title:"Medium · Use the product rule",steps:["Find log₂8 + log₂4.","log₂8 = 3 and log₂4 = 2.","Sum = 5; alternatively combine as log₂32 = 5."],answer:"5"},
      {title:"Apply · Solve with a domain",steps:["Solve log₂(x − 1) = 3.","Domain: x − 1 > 0. Rewrite as x − 1 = 2³ = 8.","x = 9; it satisfies the domain and the original equation."],answer:"x = 9"},
      {title:"Extension · Negative exponent",steps:["Find log₂(1/4).", "1/4 = 2⁻².","Therefore log₂(1/4) = −2. The argument 1/4 is positive."],answer:"−2"}
    ],
    checks:[
      {q:"What is log₂8?",options:["2","3","4","8"],answer:1,why:"2³ = 8, so the missing exponent is 3."},
      {q:"What is log₂(1/4)?",options:["−2","−1","1/2","2"],answer:0,why:"1/4 = 2⁻². A negative answer is allowed because the argument is positive."},
      {q:"For real logarithms, solve log₂(x − 1) = 3.",options:["x = 4","x = 7","x = 9","x = 10"],answer:2,why:"x − 1 = 2³ = 8, so x = 9; the argument is positive."},
      {q:"Which real logarithm is undefined?",options:["log₂(1/4)","log₂(−4)","log₂1","log₂8"],answer:1,why:"The argument of a real logarithm must be positive. A negative result is allowed, but a negative argument is not."},
      {q:"Solve log₂(x − 1) + log₂(x − 3) = 3 over the reals.",options:["x = 5 only","x = −1 only","x = 5 or −1","No real solution"],answer:0,why:"Both original arguments require x > 3. The algebraic roots are 5 and −1, but only 5 satisfies that domain."},
      {q:"Which expression equals log₂8 − log₂2?",options:["log₂6","log₂4","log₂10","log₂16"],answer:1,why:"The quotient rule gives log₂(8/2) = log₂4 = 2. Both arguments and the common base are valid."}
    ],
    misconceptions:["The logarithm is an exponent, not the number being raised.","For real logarithms, the argument must be positive; the result itself may be negative.","There is no general rule that turns log(M + N) into log M + log N.","Product and quotient rules require the same valid base and positive arguments."],
    memory:"Log asks: 'base to what power gives the argument?' Product multiplies inside and adds exponents outside.",
    examLens:"WBPSC's Audit and Accounts Service 2022 Main compulsory Paper D explicitly names logarithms, including definition, base, index and general properties. That verifies this historical paper only, not every exam or the current cycle. These examples are original, not past questions.",
    recap:["log_b N = x means bˣ = N; for real logs b > 0, b ≠ 1 and N > 0.","Same-base product → add logs; quotient → subtract; powers become multipliers.","For an equation, state the domain, solve and check the original.","Next: apply exponent and logarithm rules in progressively harder problems; coordinate geometry is a different topic and remains in the existing overview pending separate verification."]
  }
};
