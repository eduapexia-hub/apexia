/* Learn Phase 3: shaded regions and first two 3D lessons. Original examples; builder-led Step 622 review. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_MENSURATION2: Record<string, DeepLesson> = {
  "mathematics/mensuration-2d/2d-combined-shaded-regions-4": {
    key:"mathematics/mensuration-2d/2d-combined-shaded-regions-4",
    objectives:["Split a combined figure into familiar, non-overlapping shapes.","Find shaded area by subtracting an unshaded part from a whole.","Identify radius correctly for a circle inscribed in a square."],
    whyItMatters:"A floor plan or garden may not be one simple shape. Breaking it into pieces lets familiar rectangle, triangle and circle areas do the work.",
    foundation:"Review rectangle area l × b, triangle area ½ × base × perpendicular height, and circle area πr². Area is in square units. An inscribed circle touches the sides of its enclosing square; its diameter equals the side of that square.",
    steps:[
      {h:"1 · Decide what is included",body:"Name the whole region and the shaded or unshaded pieces. If the unshaded piece lies entirely inside the whole, shaded area = whole area − unshaded area. Do not subtract a boundary length from an area."},
      {h:"2 · A circle inside a square",body:"A square has side 14 cm and an inscribed circle. Circle diameter = 14 cm, so radius = 7 cm. Square area = 196 cm²; circle area = 49π cm². The four shaded corners together have exact area 196 − 49π cm², approximately 42 cm² using π ≈ 22/7."},
      {h:"3 · Add separate pieces",body:"A shape consists of a 6 cm × 4 cm rectangle and a triangle sitting outside it along the 6 cm edge, with perpendicular triangle height 3 cm. The pieces share only an edge. Their areas add: 24 + ½ × 6 × 3 = 33 cm². If two pieces overlap in area, subtract their shared area once: total = area A + area B − overlap. For example, pieces of 12 and 8 cm² with a 3 cm² overlap have union area 12 + 8 − 3 = 17 cm². More than two overlapping pieces need further overlap bookkeeping."},
      {h:"4 · A frame inside a rectangle",body:"A 10 m × 8 m rectangle has a 1 m-wide border inside all four sides. The inner dimensions are 8 m × 6 m: the border takes 1 m from each end of both dimensions. Border area = 80 − 48 = 32 m². For border width w, the inner dimensions are 10 − 2w and 8 − 2w. This inner-rectangle calculation requires both dimensions to remain positive: 2w < 10 and 2w < 8. Do not use negative lengths if the border covers the interior."}
    ],
    visual:{title:"Square with an inscribed circle",head:["Part","Dimension","Area"],rows:[["Square","side 14 cm","196 cm²"],["Circle","diameter 14 cm; radius 7 cm","49π cm²"],["Four corners together","square minus circle","196 − 49π cm² ≈ 42 cm²"]],note:"The circle touches each side; its diameter—not its radius—is the square's side. Approximation uses π ≈ 22/7."},
    examples:[
      {title:"Easy · Add two rectangles",steps:["Two non-overlapping rectangles have areas 12 cm² and 8 cm².","They share at most an edge, so no area is counted twice.","Total area = 12 + 8 = 20 cm²."],answer:"20 cm²"},
      {title:"Medium · Inner path",steps:["A 10 m × 8 m rectangle has a 1 m border inside all four sides.","The inner rectangle is 8 m × 6 m; its area is 48 m².","Border = 80 − 48 = 32 m²."],answer:"32 m²"},
      {title:"Apply · Four corners",steps:["A circle is inscribed in a square of side 14 cm.","Square area = 196 cm²; radius = 7 cm, so circle area = 49π cm².","Corners = 196 − 49π cm², approximately 42 cm² using π ≈ 22/7."],answer:"196 − 49π cm² (approximately 42 cm²)"}
    ],
    checks:[
      {q:"Two non-overlapping regions have areas 12 cm² and 8 cm². Their combined area is:",options:["4 cm²","20 cm²","96 cm²","20 cm"],answer:1,why:"Add non-overlapping areas: 12 + 8 = 20 cm²."},
      {q:"A circle is inscribed in a square of side 14 cm. Its radius is:",options:["14 cm","28 cm","7 cm","3.5 cm"],answer:2,why:"The diameter equals the side, 14 cm; radius is half, 7 cm."},
      {q:"An inner border's outer area is 80 m² and inner area is 48 m². The border area is:",options:["128 m²","32 m²","32 m","40 m²"],answer:1,why:"Subtract the inner area from the outer area: 80 − 48 = 32 m²."},
      {q:"Two regions have areas 12 cm² and 8 cm²; their shared overlap is 3 cm². What is the area covered by either region?",options:["23 cm²","20 cm²","17 cm²","9 cm²"],answer:2,why:"Adding both counts the overlap twice. Subtract it once: 12 + 8 − 3 = 17 cm²."}
    ],
    misconceptions:["For an inscribed circle, the square's side is the diameter, not the radius.","Do not add overlapping pieces without removing the overlap.","Area is not perimeter; keep the units squared."],
    memory:"Label → split → add or subtract → check units. Inscribed circle: side = diameter.",
    examLens:"These are original examples. Rectangle and square areas are named in WBPSC Clerkship 2023; the combined shapes themselves require exam-specific verification.",
    recap:["Subtract a contained unshaded area from its whole.","Add non-overlapping pieces; subtract any double-counted overlap.","A circle inscribed in a square has diameter equal to the square's side.","Next: move from flat areas to surfaces and volumes of solids."]
  },
  "mathematics/mensuration-3d/cuboids-cubes-rooms-1": {
    key:"mathematics/mensuration-3d/cuboids-cubes-rooms-1",
    objectives:["Distinguish volume, total surface area and the area of selected faces.","Calculate a cuboid's volume, total surface and four-wall area.","Convert between cubic metres, cubic centimetres and litres."],
    whyItMatters:"A room's walls need paint; a tank's interior holds water. One task uses area and the other volume, even though both use the same dimensions.",
    foundation:"A cuboid is a box with rectangular faces; a cube has equal edges. Area measures surface in square units; volume measures space in cubic units. Use one length unit before multiplying. 1 litre = 1,000 cm³ and 1 m³ = 1,000 litres.",
    steps:[
      {h:"1 · Build volume from layers",body:"A cuboid has length l, breadth b and height h. The base has area l × b. Imagine stacking thin layers over height h: their total volume is base area × height = lbh. For whole-number heights in chosen units one can count unit-height layers directly; the same formula also holds for fractional heights. A 5 m × 4 m × 3 m room has volume 5 × 4 × 3 = 60 m³. For a cube of side a, volume is a³."},
      {h:"2 · Add the faces for total surface",body:"A closed cuboid has two faces each of area lb, bh and lh, so total surface area is 2(lb + bh + lh). For dimensions 5, 4 and 3 m, this is 2(20 + 12 + 15) = 94 m². A closed cube has six equal faces, giving surface area 6a²."},
      {h:"3 · Count only faces requested",body:"Four vertical walls of a 5 m × 4 m × 3 m room have area 2h(l + b) = 2 × 3 × 9 = 54 m². This excludes floor and ceiling. If doors and windows are not painted, subtract the total area of those openings once, provided they do not overlap. Painting both sides or multiple coats requires an explicitly stated additional calculation. An open-top tank has five faces, not all six."},
      {h:"4 · Capacity and diagonals",body:"1 m = 100 cm, hence 1 m³ = 100 × 100 × 100 = 1,000,000 cm³ = 1,000 litres. A tank with 2 m³ of unobstructed internal volume has capacity 2,000 litres when filled to that internal capacity; outside dimensions or thick walls do not automatically give the capacity. The cuboid's space diagonal is √(l² + b² + h²), found by applying Pythagoras first to the floor and then to height."}
    ],
    visual:{title:"One room, three different questions",head:["Question","Calculation for 5 m × 4 m × 3 m","Answer"],rows:[["Space inside","5 × 4 × 3","60 m³"],["Four walls only","2 × 3 × (5 + 4)","54 m²"],["All six faces","2 × (20 + 12 + 15)","94 m²"]],note:"Do not use total surface when the task asks for walls only; remove openings when specified."},
    examples:[
      {title:"Easy · Cube volume",steps:["A cube has side 3 cm.","Volume = side³ = 3 × 3 × 3.","Volume = 27 cm³."],answer:"27 cm³"},
      {title:"Medium · Four walls",steps:["Room dimensions 5 m × 4 m × 3 m; find wall area before subtracting openings.","Four walls = 2h(l + b).","2 × 3 × (5 + 4) = 54 m²."],answer:"54 m²"},
      {title:"Apply · Closed box",steps:["A closed box is 5 m × 4 m × 3 m.","The three face-pair areas are 20, 12 and 15 m².","Surface = 2(20 + 12 + 15) = 94 m²; volume = 60 m³."],answer:"94 m² surface; 60 m³ volume"}
    ],
    checks:[
      {q:"What is the volume of a cube of side 3 cm?",options:["9 cm³","18 cm³","27 cm³","27 cm²"],answer:2,why:"Volume = 3³ = 27 cm³."},
      {q:"How many litres are in 2 m³?",options:["20","200","2,000","2,000,000"],answer:2,why:"1 m³ = 1,000 litres, so 2 m³ = 2,000 litres."},
      {q:"Before subtracting openings, the four walls of a room 5 m by 4 m by 3 m high have area:",options:["54 m²","60 m²","94 m²","45 m²"],answer:0,why:"Four walls = 2 × height × (length + breadth) = 2 × 3 × 9 = 54 m²."},
      {q:"The four walls have area 54 m². A door and a window occupy 3 m² altogether, without overlap. What wall area receives one coat of paint?",options:["57 m²","51 m²","54 m²","27 m²"],answer:1,why:"Subtract the unpainted openings once: 54 − 3 = 51 m². Floor and ceiling were not included."}
    ],
    misconceptions:["Surface area is square units; volume is cubic units.","Four walls exclude floor and ceiling; a closed box includes all six faces.","Capacity depends on internal dimensions, not necessarily external dimensions."],
    memory:"Paint faces: area. Fill inside: volume. Count exactly which faces are included.",
    examLens:"Original practice. Check the current official syllabus for your selected examination before treating solid mensuration as required; a general arithmetic-standard statement does not verify each formula.",
    recap:["Cuboid volume lbh; closed surface 2(lb + bh + lh).","Four walls = 2h(l + b), before subtracting openings.","1 m³ = 1,000 litres; volume uses cubic units.","Next: round solids and their surfaces."]
  },
  "mathematics/mensuration-3d/cylinders-cones-spheres-2": {
    key:"mathematics/mensuration-3d/cylinders-cones-spheres-2",
    objectives:["Find the volume and surface area of a cylinder, cone and sphere.","Distinguish cone height from slant height.","Count circular bases correctly when a container is open or closed."],
    whyItMatters:"A tin, a funnel and a ball need different amounts of material or space. Identifying the shape and the surface actually requested comes before any formula.",
    foundation:"Review circle area πr² and circumference 2πr, as well as the difference between square-unit surface area and cubic-unit volume. π can be kept exact; 22/7 is an approximation. Assume right circular cylinders and cones with positive radius and height, ideal zero-thickness boundaries, and the surfaces stated. A practical container may have walls of nonzero thickness; use its internal dimensions for capacity.",
    steps:[
      {h:"1 · Cylinder: stack circles",body:"A cylinder of radius r and height h has base area πr². Stacking that area through the height gives volume πr²h. Unroll its curved wall into a rectangle of width 2πr and height h: curved area = 2πrh. A closed cylinder adds two circular ends, so total surface = 2πrh + 2πr²."},
      {h:"2 · Cone: height versus slant",body:"A right cone's vertical height h meets the base at its centre. Its slant height l runs from the top to the edge: l² = r² + h². A cone has one third the volume of a cylinder with the same base area and vertical height; this geometric result gives volume = ⅓πr²h. Curved area = πrl; total surface including the base = πrl + πr². For r = 3 cm, h = 4 cm, l = 5 cm; volume = 12π cm³ and curved area = 15π cm²."},
      {h:"3 · Sphere and hemisphere",body:"A sphere of radius r has volume 4πr³/3 and surface area 4πr². A hemisphere has half the sphere's volume, 2πr³/3, and curved area 2πr². A closed hemisphere also has a flat circular base, so total surface = 3πr². Do not add that base if only curved area is requested."},
      {h:"4 · Read whether ends are included",body:"For a cylinder with r = 2 cm and h = 5 cm, the curved area is 20π cm². Its two ends contribute 2 × 4π = 8π cm², so a closed cylinder has total surface 28π cm². An open-top cylinder has the curved area and only one base: 24π cm². Material thickness is ignored in these ideal figures. A tube open at both ends has only the curved surface 20π cm²; do not add bases it does not have."}
    ],
    visual:{title:"Choose the right quantity",head:["Shape","Volume","Curved area","Closed surface"],rows:[["Cylinder","πr²h","2πrh","2πrh + 2πr²"],["Cone","⅓πr²h","πrl","πrl + πr²"],["Sphere","4πr³/3","4πr²","4πr²"],["Hemisphere","2πr³/3","2πr²","3πr²"]],note:"For a right cone, l = √(r² + h²); l is not the vertical height."},
    examples:[
      {title:"Easy · Cylinder volume",steps:["A cylinder has radius 2 cm and height 5 cm.","Base area = π × 2² = 4π cm².","Volume = 4π × 5 = 20π cm³."],answer:"20π cm³"},
      {title:"Medium · Cone",steps:["A right cone has r = 3 cm, h = 4 cm.","Slant height = √(3² + 4²) = 5 cm.","Volume = ⅓π × 9 × 4 = 12π cm³; curved area = π × 3 × 5 = 15π cm²."],answer:"12π cm³ volume; 15π cm² curved area"},
      {title:"Apply · Open versus closed",steps:["Cylinder r = 2 cm, h = 5 cm.","Curved area = 2π × 2 × 5 = 20π cm²; each base is 4π cm².","Open top with one base = 24π cm²; closed with two = 28π cm²."],answer:"24π cm² open-top; 28π cm² closed"}
    ],
    checks:[
      {q:"A cylinder has radius 2 cm and height 5 cm. Its volume is:",options:["10π cm³","20π cm³","20π cm²","40π cm³"],answer:1,why:"Volume = πr²h = π × 4 × 5 = 20π cm³."},
      {q:"A right cone has radius 3 cm and vertical height 4 cm. Its slant height is:",options:["5 cm","7 cm","12 cm","25 cm"],answer:0,why:"Pythagoras gives l = √(3² + 4²) = 5 cm."},
      {q:"A closed hemisphere has radius r. Which area includes its flat circular base?",options:["2πr²","3πr²","4πr²","2πr³/3"],answer:1,why:"Curved surface 2πr² plus base πr² gives 3πr²."},
      {q:"A thin cylinder of radius 2 cm and height 5 cm is open at both circular ends. What is its curved surface area?",options:["20π cm²","24π cm²","28π cm²","20π cm³"],answer:0,why:"Only the curved surface is counted: 2πrh = 2π × 2 × 5 = 20π cm². There are no end discs."}
    ],
    misconceptions:["The cone's volume uses vertical height, while curved area uses slant height.","An open container may lack one or both circular ends; count the surfaces asked for.","Hemisphere total area includes its flat base; curved area does not."],
    memory:"Cylinder = base area × height; cone = one third of that volume. Count ends when finding surface.",
    examLens:"Original practice. Historical WBPSC Clerkship 2023 names area of rectangles and squares, not these solid formulas individually. Check the official syllabus for the specific examination and cycle.",
    recap:["Cylinder volume πr²h; cone volume ⅓πr²h.","Right cone: l² = r² + h², curved area πrl.","Sphere volume 4πr³/3 and area 4πr².","For a hemisphere add the base only when requested."]
  }
};
