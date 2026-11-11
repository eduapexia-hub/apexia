/* Learn Phase 3: solids extension and Algebra prerequisites. Original examples; builder-led Step 623 review. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_SOLIDS_ALGEBRA: Record<string, DeepLesson> = {
  "mathematics/mensuration-3d/frustums-combined-solids-melting-3": {
    key:"mathematics/mensuration-3d/frustums-combined-solids-melting-3",
    objectives:["Recognise a cone frustum and distinguish its height from its slant height.","Find the volume of combined, non-overlapping solids.","Use conserved volume in a melting problem under clearly stated assumptions."],
    whyItMatters:"A bucket resembles a cone with its tip cut off, while a decorative object may join several solids. Separating the pieces makes their space and surfaces easier to reason about.",
    foundation:"Review cylinder and cone volumes, πr²h and ⅓πr²h. A frustum is the portion remaining when a cone is cut by a plane parallel to its base. A right circular cone frustum has circular ends with radii R and r, perpendicular height h, and slant height l. For the non-degenerate cut used here, R > r > 0 and h > 0; r = 0 is the limiting full cone. Volume is measured in cubic units.",
    steps:[
      {h:"1 · A cone with its top removed",body:"A frustum may be imagined as a large cone minus the smaller cone cut from its top. For R > r > 0, similarity gives the full cone height H = hR/(R − r), and the removed cone height h r/(R − r). Subtract their volumes: π/3 × [R²H − r²(hr/(R − r))] = (πh/3)(R³ − r³)/(R − r) = (πh/3)(R² + Rr + r²). Its slant height is l = √[h² + (R − r)²]. Curved surface area = π(R + r)l. For total surface area of a closed solid, add both end circles, πR² + πr²."},
      {h:"2 · Worked frustum",body:"Let R = 4 cm, r = 1 cm and h = 4 cm. The radius difference is 3 cm, so l = √(4² + 3²) = 5 cm. Volume = (π × 4/3)(16 + 4 + 1) = 28π cm³. Curved area = π(4 + 1) × 5 = 25π cm²; a closed solid additionally has 17π cm² of circular ends."},
      {h:"3 · Joined solids: volume versus exposed surface",body:"A cylinder and cone both have radius 3 cm and height 4 cm, joined at a circular base with no overlap in their interiors. Cylinder volume = 36π cm³; cone volume = 12π cm³. Total volume = 48π cm³. For outside surface, do not count the joined circular faces: they are internal. Cone slant height is 5 cm; cylinder curved area is 24π, cone curved area is 15π, and the exposed cylinder bottom is 9π. External surface = 48π cm², not the sum of both closed surface areas."},
      {h:"4 · Melting conserves material volume in an ideal model",body:"Suppose a solid cylinder of radius 3 cm and height 4 cm is melted into identical solid cubes of side 3 cm, with no loss, gaps or volume change. Cylinder volume = 36π cm³, each cube = 27 cm³; the exact ratio is 4π/3 ≈ 4.19, not a whole number. Under these assumptions it makes at most 4 complete cubes, with 36π − 108 cm³ left; it cannot make a whole number of these cubes with nothing left. For a whole-number example, a solid cube of side 6 cm is recast into cubes of side 2 cm: 216 ÷ 8 = 27 cubes."}
    ],
    visual:{title:"Separate the quantities",head:["Object","Given dimensions","Result"],rows:[["Frustum","R = 4 cm, r = 1 cm, h = 4 cm","volume 28π cm³; curved area 25π cm²"],["Cylinder + cone","both r = 3 cm, h = 4 cm","combined volume 48π cm³"],["Recast cube","6 cm edge into 2 cm edges","27 smaller cubes"]],note:"In the melting model assume no material loss and no change in volume. For surface area omit joined faces that are internal."},
    examples:[
      {title:"Easy · Recast cubes",steps:["A solid cube of side 6 cm is recast into solid cubes of side 2 cm, with no loss or volume change.","Original volume = 6³ = 216 cm³; each small cube = 2³ = 8 cm³.","Number = 216 ÷ 8 = 27."],answer:"27 cubes"},
      {title:"Medium · Two joined solids",steps:["A cylinder and cone have the same radius 3 cm and height 4 cm, joined at a base.","Cylinder volume = π × 3² × 4 = 36π cm³; cone volume = one third of this = 12π cm³.","Together the volume is 48π cm³."],answer:"48π cm³"},
      {title:"Apply · Frustum",steps:["A right circular frustum has R = 4 cm, r = 1 cm, h = 4 cm.","Volume = (πh/3)(R² + Rr + r²).", "Volume = (4π/3)(16 + 4 + 1) = 28π cm³."],answer:"28π cm³"}
    ],
    checks:[
      {q:"A solid cube of side 6 cm is recast into cubes of side 2 cm without loss or volume change. How many result?",options:["3","9","18","27"],answer:3,why:"Volume ratio = 6³/2³ = 216/8 = 27."},
      {q:"A cylinder and cone with the same radius and height have volumes 36π and 12π cm³. If joined without interior overlap, their total volume is:",options:["24π cm³","48π cm³","36π cm²","12π cm³"],answer:1,why:"Volumes add: 36π + 12π = 48π cm³."},
      {q:"A frustum has radii 4 cm and 1 cm and perpendicular height 4 cm. Its slant height is:",options:["3 cm","4 cm","5 cm","7 cm"],answer:2,why:"The radius difference is 3 cm; l = √(4² + 3²) = 5 cm."},
      {q:"A cylinder and a cone are joined at equal circular bases, each with radius 3 cm and height 4 cm. What is their exposed surface area?",options:["48π cm²","66π cm²","48π cm³","57π cm²"],answer:0,why:"Cylinder curved area 24π, cone curved area 15π, and exposed bottom 9π add to 48π cm²; the joined faces are internal."}
    ],
    misconceptions:["Frustum volume is not found by simply averaging the end areas and multiplying by height.","Do not include a joined face as part of the external surface.","Volume conservation during melting is an ideal assumption; losses or density changes require additional information."],
    memory:"Frustum: big cone minus small. Combined volume adds; exposed surface excludes joints. Recasting needs stated assumptions.",
    examLens:"Original practice. Frustum and melting requirements are not established for every exam by a general arithmetic-standard reference; check the applicable official syllabus.",
    recap:["Frustum volume = (πh/3)(R² + Rr + r²).","Add volumes of non-overlapping joined solids; remove internal faces from exterior surface.","Ideal recasting conserves material volume when no loss or volume change is assumed.","Review cones and cylinders if the dimensions feel unfamiliar."]
  },
  "mathematics/algebra/algebraic-identities-the-power-seven-1": {
    key:"mathematics/algebra/algebraic-identities-the-power-seven-1",
    objectives:["Interpret letters as numbers and expand brackets using multiplication.","Derive and use square and difference-of-squares identities.","Recognise cube identities and verify them by expansion."],
    whyItMatters:"An identity is a reusable arithmetic pattern. It can turn a calculation such as 49 × 51 into (50 − 1)(50 + 1), without relying on an unexplained trick.",
    foundation:"A letter such as a can stand for a number. a² means a × a, and ab means a × b. The distributive rule x(y + z) = xy + xz means each term inside a bracket is multiplied by x. An identity is true for every permitted value of its letters. For example, x² − 9 = (x − 3)(x + 3) for every real x, while x² − 9 = 0 holds only for x = 3 or x = −3.",
    steps:[
      {h:"1 · Expand a square carefully",body:"(a + b)² means (a + b)(a + b). Multiply both terms of the first bracket by both terms of the second: a² + ab + ba + b² = a² + 2ab + b². For subtraction, (a − b)² = a² − 2ab + b². The middle term is essential: (a + b)² is generally not a² + b². For a = 2 and b = 3, 25 ≠ 13. They do happen to be equal when ab = 0, so do not say never."},
      {h:"2 · Difference of squares",body:"(a + b)(a − b) = a² − ab + ab − b² = a² − b². With a = 50 and b = 1, 51 × 49 = 50² − 1² = 2,500 − 1 = 2,499. This product is not the same as (a − b)²."},
      {h:"3 · Cubes grow from another multiplication",body:"Multiply the square identity by (a + b): (a + b)³ = a³ + 3a²b + 3ab² + b³. Replacing b by −b gives (a − b)³ = a³ − 3a²b + 3ab² − b³. For example, (2 + 1)³ = 8 + 12 + 6 + 1 = 27."},
      {h:"4 · Factor sums and differences of cubes",body:"Two further identities are a³ − b³ = (a − b)(a² + ab + b²) and a³ + b³ = (a + b)(a² − ab + b²). Check them by multiplying brackets; the middle terms cancel. Together with the two square formulas, difference of squares and two cube expansions, these are seven useful patterns—not seven unrelated rules."},
      {h:"5 · Reciprocal and three-variable extensions",body:"If x + 1/x = 5, x must be nonzero because 1/x is undefined at zero. Squaring gives x² + 2 + 1/x² = 25, so x² + 1/x² = 23. Cubing gives x³ + 1/x³ + 3(x + 1/x) = 125, so x³ + 1/x³ = 110. Another identity is a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca); consequently, if a + b + c = 0, then a³ + b³ + c³ = 3abc."}
    ],
    visual:{title:"The square as four products",head:["First bracket term","Second bracket term","Product"],rows:[["a","a","a²"],["a","b","ab"],["b","a","ab"],["b","b","b²"]],note:"The two middle products combine to 2ab. Changing +b to −b changes the signs of the middle products."},
    examples:[
      {title:"Easy · Expand",steps:["Expand (x + 3)².","Use a² + 2ab + b² with a = x and b = 3.","Result = x² + 6x + 9."],answer:"x² + 6x + 9"},
      {title:"Medium · Mental calculation",steps:["Find 49 × 51.","Write (50 − 1)(50 + 1) = 50² − 1².","2,500 − 1 = 2,499."],answer:"2,499"},
      {title:"Apply · Factor a difference of cubes",steps:["Factor x³ − 8 as x³ − 2³.","Use a³ − b³ = (a − b)(a² + ab + b²).", "Result = (x − 2)(x² + 2x + 4)."],answer:"(x − 2)(x² + 2x + 4)"}
    ],
    checks:[
      {q:"Which expression equals (x + 3)²?",options:["x² + 9","x² + 6x + 9","x² + 3x + 9","x² − 6x + 9"],answer:1,why:"Expanding both brackets gives x² + 3x + 3x + 9 = x² + 6x + 9."},
      {q:"What is 49 × 51?",options:["2,499","2,500","2,401","2,601"],answer:0,why:"(50 − 1)(50 + 1) = 50² − 1² = 2,499."},
      {q:"Which is the factorisation of x² − 9?",options:["(x − 3)²","(x + 3)²","(x − 3)(x + 3)","(x − 9)(x + 1)"],answer:2,why:"Difference of squares: x² − 3² = (x − 3)(x + 3)."},
      {q:"For which value is 1/x undefined?",options:["x = 0","x = 1","x = −1","x = 2"],answer:0,why:"Division by zero is undefined, so x must be nonzero when 1/x appears."}
    ],
    misconceptions:["(a + b)² includes 2ab; it is not generally a² + b².","(a − b)² differs from (a − b)(a + b).","An identity holds for every permitted value, whereas an equation can hold for only particular values."],
    memory:"Multiply each term by each term; combine like products. The square's two middle pieces make 2ab.",
    examLens:"These original examples teach prerequisite algebra. Historical WB Audit and Accounts 2022 compulsory Paper D names progressions, logarithms and sets; that does not establish a separate identities requirement in every paper. Check the relevant official syllabus.",
    recap:["(a ± b)² = a² ± 2ab + b².","(a + b)(a − b) = a² − b².","Cube identities follow by multiplying and collecting terms.","Next: use letters to solve equations by keeping both sides balanced."]
  },
  "mathematics/algebra/linear-equations-one-two-unknowns-2": {
    key:"mathematics/algebra/linear-equations-one-two-unknowns-2",
    objectives:["Solve a one-variable linear equation using equal operations on both sides.","Translate a simple word problem into an equation and check the answer.","Solve two independent linear equations by elimination and recognise exceptional cases."],
    whyItMatters:"An unknown number need not be guessed. An equation records what is known, and balanced operations reveal what the unknown must be.",
    foundation:"A variable is a letter representing a number. An equation states that its two sides are equal. To keep the same solutions, add or subtract the same number on both sides, or multiply or divide both sides by the same nonzero number. Dividing by zero is undefined. Multiplying both sides by zero keeps equality but loses information and can introduce extra solutions.",
    steps:[
      {h:"1 · Think of a balanced scale",body:"Solve 3x + 5 = 20. Subtract 5 from both sides: 3x = 15. Divide both sides by 3: x = 5. Check in the original: 3 × 5 + 5 = 20. Each operation has a reason; terms do not magically jump across the equals sign."},
      {h:"2 · From words to symbols",body:"'A number doubled and increased by 3 is 15.' Let the number be x: 2x + 3 = 15. Subtract 3, then divide by 2: x = 6. Check: 2 × 6 + 3 = 15. State what the variable means before writing the equation."},
      {h:"3 · Two unknowns need sufficient information",body:"For x + y = 10 and x − y = 2, add the equations: 2x = 12, so x = 6. Substitute in x + y = 10 to get y = 4. Check both originals: 6 + 4 = 10 and 6 − 4 = 2. One equation in two unknowns generally permits many pairs; two equations do not always guarantee one solution."},
      {h:"4 · Exceptional cases",body:"x + y = 2 and 2x + 2y = 4 describe the same condition, so infinitely many real pairs satisfy them. x + y = 2 and x + y = 3 contradict each other, so there is no solution. If elimination produces 0 = 0, investigate whether the original conditions are dependent; if it produces 0 = a nonzero number, they are inconsistent. These examples use real-number pairs. A one-variable identity like 0x = 0 has infinitely many real solutions; 0x = 5 has none."},
      {h:"5 · Ages change together",body:"A father is three times his son's present age. In 12 years he will be twice the son's age. Let the son's present age be x; the father's is 3x. After 12 years both gain 12: 3x + 12 = 2(x + 12). Hence x = 12 and father = 36. Check future ages 24 and 48. Add years to ages, not to the ratio."}
    ],
    visual:{title:"Balanced steps: 3x + 5 = 20",head:["Action","Left","Right"],rows:[["Start","3x + 5","20"],["Subtract 5 from both","3x","15"],["Divide both by 3","x","5"],["Check original","3 × 5 + 5","20"]],note:"The same valid operation on each side preserves the balance."},
    examples:[
      {title:"Easy · One variable",steps:["Solve 3x + 5 = 20.","Subtract 5: 3x = 15; divide by 3: x = 5.","Check: 3(5) + 5 = 20."],answer:"x = 5"},
      {title:"Medium · Word problem",steps:["A number doubled and increased by 3 is 15. Let it be x.","2x + 3 = 15, so 2x = 12.","x = 6; 2(6) + 3 = 15."],answer:"6"},
      {title:"Apply · Two variables",steps:["Solve x + y = 10 and x − y = 2.","Add the equations: 2x = 12, so x = 6.","Substitute: y = 4. Both original equations check."],answer:"x = 6, y = 4"}
    ],
    checks:[
      {q:"Solve 2x + 3 = 15.",options:["x = 6","x = 9","x = 12","x = 5"],answer:0,why:"Subtract 3 from both sides: 2x = 12; divide by 2: x = 6."},
      {q:"If x + y = 10 and x − y = 2, what is y?",options:["2","4","6","8"],answer:1,why:"Adding gives 2x = 12, so x = 6 and y = 10 − 6 = 4."},
      {q:"How many real pairs satisfy both x + y = 2 and x + y = 3?",options:["None","One","Two","Infinitely many"],answer:0,why:"The same sum cannot simultaneously equal both 2 and 3; the equations contradict."},
      {q:"What happens if both sides of x = 5 are multiplied by zero?",options:["The equation still identifies x = 5 uniquely","The result 0 = 0 loses the original restriction","Division by zero occurs","It proves x = 0"],answer:1,why:"Multiplication gives 0 = 0, true for every real x; it no longer identifies the original solution x = 5."}
    ],
    misconceptions:["Apply the same operation to both sides, not only one side.","Never divide by zero; multiplying an equation by zero loses its original solution restriction.","Two equations may have one, no or infinitely many solutions; check independence and consistency."],
    memory:"Balance, simplify, solve, substitute back. For two variables, eliminate one then check both equations.",
    examLens:"Original prerequisite examples. WBPSC's WBCS 2024 mathematics optional paper includes systems of linear equations at a specialist level; this elementary lesson is a foundation, not full optional-paper coverage or proof of compulsory-paper inclusion.",
    recap:["Keep both sides balanced with valid operations.","Translate words into an equation and verify in the original.","Eliminate one variable in a suitable pair of equations.","Contradictory equations have no solution; dependent equations may have infinitely many."]
  }
};
