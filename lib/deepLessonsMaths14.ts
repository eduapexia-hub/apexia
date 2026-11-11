/* Learn Phase 3: Mensuration 2D, lessons 1–3. Original examples; builder-led Step 621 review. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_MENSURATION: Record<string, DeepLesson> = {
  "mathematics/mensuration-2d/triangles-area-special-types-1": {
    key:"mathematics/mensuration-2d/triangles-area-special-types-1",
    objectives:["Find a triangle's area using a base and its perpendicular height.","Identify a right triangle and use Pythagoras to find a missing side.","Find an area from three side lengths using Heron's formula, with valid sides."],
    whyItMatters:"To estimate material for a triangular patch, we need area, not just the length around its edge. The same distinction helps in geometric problems.",
    foundation:"Area measures surface in square units; perimeter is the distance around a shape in length units. A perpendicular height meets the chosen base at a right angle, even when its foot falls on an extension of that base. A right angle is 90°.",
    steps:[
      {h:"1 · Why one half?",body:"Draw a rectangle with base 8 cm and height 5 cm, then cut it along a diagonal. The two triangles have equal area, so each has half the rectangle's 8 × 5 = 40 cm²: 20 cm². In general, triangle area = ½ × base × perpendicular height. The base and height must use the same length unit."},
      {h:"2 · The chosen height must be perpendicular",body:"If a triangle has base 10 cm and perpendicular height 6 cm, area = ½ × 10 × 6 = 30 cm². A sloping side is not necessarily the height. You may choose a different base, but you must use its corresponding perpendicular height."},
      {h:"3 · Right triangles and side lengths",body:"A right triangle has one 90° angle. Its longest side, opposite that angle, is the hypotenuse. For legs a and b and hypotenuse c, a² + b² = c². Legs 3 and 4 give c = √(9 + 16) = 5; their area is ½ × 3 × 4 = 6 square units because the legs are perpendicular."},
      {h:"4 · When all three sides are given",body:"Heron's formula: set s = (a + b + c)/2, then area = √[s(s − a)(s − b)(s − c)]. For sides 13, 14, 15, s = 21 and area = √(21 × 8 × 7 × 6) = √7056 = 84 square units. First check that all three side lengths are positive and the sum of every two sides is greater than the third; equality gives a degenerate straight-line case, not a non-degenerate triangle."},
      {h:"5 · Equal-side triangles",body:"An equilateral triangle has three equal positive sides. Its altitude bisects the base: each half is a/2. Pythagoras gives height √(a² − (a/2)²) = √3 a/2. Half the base times this height gives area √3 a²/4. Keep the square root exact unless an approximation is requested."}
    ],
    visual:{title:"Base and height, not a sloping side",head:["Triangle","Base","Perpendicular height","Area"],rows:[["Right triangle","8 cm","5 cm","½ × 8 × 5 = 20 cm²"],["Another triangle","10 cm","6 cm","½ × 10 × 6 = 30 cm²"]],note:"Changing the chosen base also changes the corresponding perpendicular height."},
    examples:[
      {title:"Easy · Base and height",steps:["Base 10 cm, perpendicular height 6 cm.","Area = ½ × base × height.","Area = ½ × 10 × 6 = 30 cm²."],answer:"30 cm²"},
      {title:"Medium · Right triangle",steps:["The perpendicular legs measure 3 cm and 4 cm.","Hypotenuse = √(3² + 4²) = 5 cm.","Area = ½ × 3 × 4 = 6 cm²."],answer:"Hypotenuse 5 cm; area 6 cm²"},
      {title:"Apply · Three sides",steps:["Sides 13, 14 and 15 cm satisfy the triangle inequalities.","Semiperimeter s = (13 + 14 + 15)/2 = 21 cm.","Area = √(21 × 8 × 7 × 6) = 84 cm²."],answer:"84 cm²"}
    ],
    checks:[
      {q:"A triangle has base 12 cm and perpendicular height 5 cm. Its area is:",options:["17 cm²","30 cm²","60 cm²","120 cm²"],answer:1,why:"Area = ½ × 12 × 5 = 30 cm²."},
      {q:"A right triangle has legs 6 cm and 8 cm. Its hypotenuse is:",options:["10 cm","14 cm","7 cm","12 cm"],answer:0,why:"c² = 6² + 8² = 100, so c = 10 cm."},
      {q:"Can sides 2 cm, 3 cm and 6 cm form a triangle?",options:["Yes, always","No, 2 + 3 is less than 6","Only if it is right-angled","Yes, if its height is 1 cm"],answer:1,why:"For a non-degenerate triangle, every two sides must sum to more than the third; 2 + 3 < 6."},
      {q:"Can positive lengths 2 cm, 3 cm and 5 cm form a non-degenerate triangle?",options:["Yes, an equilateral triangle","No, their sum is equal to the longest side","Yes, a right triangle","Only with area 5 cm²"],answer:1,why:"2 + 3 = 5: the points lie on a straight line, a degenerate case, not a non-degenerate triangle."}
    ],
    misconceptions:["The sloping side is not automatically the height; height is perpendicular to the selected base.","Do not add side lengths to obtain area: that gives perimeter.","Pythagoras applies to right triangles; the hypotenuse is opposite the right angle."],
    memory:"Area: half of base × matching perpendicular height. Pythagoras: leg² + leg² = hypotenuse².",
    examLens:"Original practice, not past questions. A specific examination's inclusion of these triangle methods requires checking its applicable official syllabus; a Madhyamik-standard reference alone does not establish every subtopic.",
    recap:["Area = ½ × base × perpendicular height.","In a right triangle a² + b² = c², with c the hypotenuse.","For three valid sides, Heron's formula uses semiperimeter first.","Next compare rectangle, square and other quadrilateral areas."]
  },
  "mathematics/mensuration-2d/quadrilaterals-squares-to-trapeziums-2": {
    key:"mathematics/mensuration-2d/quadrilaterals-squares-to-trapeziums-2",
    objectives:["Distinguish perimeter from area for rectangles and squares.","Explain area as rows of equal square units and convert units before multiplying.","Use perpendicular height for parallelograms and trapeziums.","Find rhombus area from diagonals and calculate a path as a difference of areas."],
    whyItMatters:"A boundary fence needs length, while flooring needs area. Choosing the right quantity prevents an answer in the wrong units.",
    foundation:"A quadrilateral has four sides. Parallel lines do not meet; perpendicular lines meet at 90°. Area counts square units; perimeter adds boundary lengths. Use a consistent unit throughout.",
    steps:[
      {h:"1 · Rectangle and square",body:"Imagine a 6 m by 4 m rectangle covered without gaps or overlaps by 1 m × 1 m squares. Each row has 6 squares and there are 4 rows, so there are 6 × 4 = 24 square metres. This explains area = length × breadth; area measures the surface, not the boundary. Its perimeter is 6 + 4 + 6 + 4 = 20 m. A square is a rectangle with equal sides: for side a, area a² and perimeter 4a. The two questions use different units."},
      {h:"1A · Convert before finding area",body:"Length and breadth must use the same unit. A 2 m by 50 cm rectangle is 2 m by 0.5 m, so its area is 2 × 0.5 = 1 m². Equivalently it is 200 cm by 50 cm: area 10,000 cm². Since 1 m = 100 cm, a 1 m × 1 m square is 100 cm × 100 cm, so 1 m² = 10,000 cm², not 100 cm². Converting an area squares the length conversion factor."},
      {h:"2 · Slant does not change the height rule",body:"A parallelogram has two pairs of parallel opposite sides. If its base is 8 cm and perpendicular height 5 cm, area = 8 × 5 = 40 cm². A sloping side cannot replace the height unless it is perpendicular to the base."},
      {h:"3 · Two parallel sides or two diagonals",body:"For a trapezium with parallel sides 6 and 10 cm, separated by a perpendicular distance of 4 cm, area = ½ × (6 + 10) × 4 = 32 cm². For a rhombus with diagonals 10 and 24 cm, area = ½ × 10 × 24 = 120 cm². Its perpendicular diagonals divide it into four right triangles; adding their areas gives half the product of the diagonal lengths. Diagonals connect opposite corners; they are not the side lengths."},
      {h:"4 · A path inside a rectangle",body:"A rectangular garden is 10 m by 8 m, with a 1 m-wide path just inside all four edges. Outer area = 80 m². The remaining inner rectangle is (10 − 2) by (8 − 2) = 8 m by 6 m, area 48 m². Path area = 80 − 48 = 32 m². Subtract the width twice from each dimension because the path lies on both sides. This inner-rectangle method requires 2w less than each outer dimension for a positive inner rectangle; if the border reaches or exceeds the centre, do not use negative inner dimensions."}
    ],
    visual:{title:"Choose the measurement for the job",head:["Shape","Area","Perimeter / warning"],rows:[["Rectangle","length × breadth","2 × (length + breadth)"],["Square","side²","4 × side"],["Parallelogram","base × perpendicular height","A sloping side is not necessarily height"],["Trapezium","½ × sum of parallel sides × height","Height is the perpendicular gap"],["Rhombus","½ × diagonal 1 × diagonal 2","Use diagonals, not sides"]],note:"All lengths must use the same unit; resulting area uses square units."},
    examples:[
      {title:"Easy · Floor and boundary",steps:["Rectangle: length 6 m, breadth 4 m.","Area = 6 × 4 = 24 m².","Perimeter = 2 × (6 + 4) = 20 m."],answer:"24 m²; perimeter 20 m"},
      {title:"Foundation · Square and mixed units",steps:["A square tile has side 50 cm: 50 × 50 = 2,500 cm².","A rectangle is 2 m by 50 cm: first convert 2 m to 200 cm.","Rectangle area = 200 × 50 = 10,000 cm² = 1 m².","Exactly four such square tiles cover that area only when they fit without gaps, overlaps or cutting waste."],answer:"Square: 2,500 cm²; rectangle: 10,000 cm²"},
      {title:"Medium · Trapezium",steps:["Parallel sides 6 cm and 10 cm, perpendicular gap 4 cm.","Average parallel side = (6 + 10)/2 = 8 cm.","Area = 8 × 4 = 32 cm²."],answer:"32 cm²"},
      {title:"Apply · Inside path",steps:["A 10 m × 8 m garden has a 1 m path inside every edge.","Inner dimensions = 8 m × 6 m; outer area 80 m², inner area 48 m².","Path = 80 − 48 = 32 m²."],answer:"32 m²"}
    ],
    checks:[
      {q:"A rectangle is 6 m by 4 m. What is its area?",options:["20 m²","24 m²","10 m²","24 m"],answer:1,why:"Area = length × breadth = 6 × 4 = 24 m²."},
      {q:"A square has side 5 cm. What is its perimeter?",options:["10 cm","20 cm","25 cm²","25 cm"],answer:1,why:"Perimeter = 4 × 5 = 20 cm, a length."},
      {q:"A trapezium has parallel sides 6 cm and 10 cm, with perpendicular height 4 cm. What is its area?",options:["16 cm²","24 cm²","32 cm²","64 cm²"],answer:2,why:"Area = ½ × (6 + 10) × 4 = 32 cm²."},
      {q:"A 10 m by 8 m rectangle has a 1 m-wide path just inside all edges. What is the path area?",options:["32 m²","48 m²","36 m²","80 m²"],answer:0,why:"Outer area is 80 m²; the inner dimensions are 8 m by 6 m, area 48 m². The path is 80 − 48 = 32 m²."},
      {q:"A square has side 5 cm. What is its area?",options:["10 cm²","20 cm²","25 cm²","25 cm"],answer:2,why:"Area = side × side = 5 × 5 = 25 cm². Its perimeter is 20 cm, a different quantity."},
      {q:"A rectangle is 2 m by 50 cm. What is its area?",options:["100 m²","1 m²","10 m²","100 cm²"],answer:1,why:"50 cm = 0.5 m, so 2 × 0.5 = 1 m². Convert before multiplying."},
      {q:"How many square centimetres are in 1 m²?",options:["100","1,000","10,000","100,000"],answer:2,why:"1 m² is a square 100 cm by 100 cm: 100 × 100 = 10,000 cm²."},
      {q:"A 2 m × 50 cm rectangle is covered by 50 cm × 50 cm square tiles, with no gaps, overlaps or waste. How many tiles are needed?",options:["2","4","8","40"],answer:1,why:"The rectangle is 200 cm × 50 cm, so four 50 cm tiles fit along its length and one along its width: 4 × 1 = 4."}
    ],
    misconceptions:["Area is measured in square units; perimeter is measured in length units.","A parallelogram's sloping side is not necessarily its perpendicular height.","An inside border removes its width from both ends of each inner dimension."],
    memory:"Floor = area; fence = perimeter. For a path: outer area minus inner area.",
    examLens:"WBPSC's historical Clerkship 2023 Part I arithmetic syllabus explicitly lists area of rectangles and squares: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix). Other shapes are extensions. This does not establish later-cycle applicability or question frequency. Examples and checks are original, not past questions.",
    recap:["Rectangle area = length × breadth; square area = side².","Perimeter adds boundary lengths.","Use perpendicular height for parallelograms and trapeziums.","A path can be outer area minus inner area."]
  },
  "mathematics/mensuration-2d/circles-rounds-of-marks-3": {
    key:"mathematics/mensuration-2d/circles-rounds-of-marks-3",
    objectives:["Distinguish radius and diameter and calculate circumference and area.","Use a central angle to find sector area or arc length.","Calculate a semicircle's perimeter, including its straight edge."],
    whyItMatters:"A wheel's boundary is a length, while the surface of a circular plate is an area. The radius connects both, but they grow differently.",
    foundation:"A circle consists of points at the same distance from a centre. Radius r is that distance; diameter d = 2r crosses the centre. π is the ratio of circumference to diameter; 22/7 and 3.14 are approximations, not exact values.",
    steps:[
      {h:"1 · Boundary versus surface",body:"Circumference C = πd = 2πr is a length. Area A = πr² is a surface in square units. For r = 7 cm, the exact circumference is 14π cm and area is 49π cm². Using π ≈ 22/7 gives approximately 44 cm and 154 cm²."},
      {h:"2 · Start with radius",body:"If diameter is 14 cm, radius is 7 cm, not 14 cm. Substituting the diameter as the radius doubles the circumference and quadruples the area. Label r before calculating."},
      {h:"3 · A sector is a fraction of a full turn",body:"A full turn is 360°. For central angle θ between 0° and 360°, sector area = (θ/360°) × πr² and arc length = (θ/360°) × 2πr. These are area and curved length; for a sector strictly between 0° and 360°, its perimeter also includes two radii. For a 90° sector, each is one quarter of the corresponding full-circle quantity. Arc length follows the curved edge only."},
      {h:"4 · The semicircle boundary includes a diameter",body:"A semicircle's area is ½πr². Its perimeter is half the circumference plus the straight diameter: πr + 2r. For r = 7 cm, this is 7π + 14 cm, approximately 36 cm using π ≈ 22/7."},
      {h:"5 · Wheels and scaling",body:"If a wheel rolls without slipping, each complete revolution covers one circumference. Distance ÷ circumference gives revolutions, with units matched first. Doubling the radius doubles circumference but multiplies area by four because r is squared."}
    ],
    visual:{title:"A circle with radius 7 cm",head:["Quantity","Exact expression","Approximation using 22/7"],rows:[["Diameter","2 × 7","14 cm"],["Circumference","14π cm","44 cm"],["Area","49π cm²","154 cm²"],["Semicircle perimeter","7π + 14 cm","36 cm"]],note:"π is irrational; values using 22/7 are approximations. The semicircle perimeter includes its straight edge."},
    examples:[
      {title:"Easy · Radius from diameter",steps:["A circle has diameter 14 cm.","Radius = 14 ÷ 2 = 7 cm.","Exact circumference = πd = 14π cm."],answer:"Radius 7 cm; circumference 14π cm"},
      {title:"Medium · Sector",steps:["A circle of radius 6 cm has a sector of 90°.","Full area = π × 6² = 36π cm²; the sector is 90/360 = 1/4.","Sector area = 9π cm²."],answer:"9π cm²"},
      {title:"Apply · Semicircle perimeter",steps:["Radius is 7 cm.","Curved edge = half of 2πr = 7π cm; straight edge = diameter = 14 cm.","Total perimeter = 7π + 14 cm, approximately 36 cm using 22/7."],answer:"7π + 14 cm"}
    ],
    checks:[
      {q:"A circle has diameter 10 cm. What is its radius?",options:["2 cm","5 cm","10 cm","20 cm"],answer:1,why:"Radius is half the diameter: 10 ÷ 2 = 5 cm."},
      {q:"What is the exact area of a circle with radius 3 cm?",options:["6π cm²","9π cm²","3π cm²","9π cm"],answer:1,why:"Area = πr² = π × 3² = 9π cm²."},
      {q:"What fraction of a circle is a 90° sector?",options:["1/2","1/3","1/4","1/6"],answer:2,why:"A full circle is 360°, so the share is 90/360 = 1/4."},
      {q:"What is the exact perimeter of a semicircle of radius 3 cm?",options:["3π cm","3π + 6 cm","9π cm","6π cm"],answer:1,why:"Half the circumference is 3π cm and the diameter is 6 cm, so the complete boundary is 3π + 6 cm."}
    ],
    misconceptions:["Do not use diameter in place of radius in πr².","Circumference is a length; area is in square units.","A semicircle's perimeter includes both the curved edge and its diameter.","22/7 is an approximation to π, not its exact value."],
    memory:"Radius first. Boundary 2πr; surface πr²; semicircle boundary adds the diameter.",
    examLens:"Original practice. Circle-specific coverage should be verified against the current official syllabus for the selected examination; do not assume it from a general arithmetic label.",
    recap:["d = 2r, circumference = 2πr and area = πr².","For 0° ≤ θ ≤ 360°, sector share = central angle ÷ 360°; arc length alone excludes the straight radii.","Semicircle perimeter = πr + 2r.","Next: combine and subtract shapes in shaded regions."]
  }
};
