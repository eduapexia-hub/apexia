/* Scoped instructional diagrams for the two non-verbal lessons; no third-party assets. */
export default function NonverbalDiagrams({ lessonKey }: { lessonKey: string }) {
  if (lessonKey === "reasoning/rx-nonverbal/mirror-water-images-r2") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 320 160" className="w-full max-w-md" role="img" aria-labelledby="mirror-diagram-title">
        <title id="mirror-diagram-title">Vertical mirror: point two units right moves two units left, while height stays the same; right arrow becomes left arrow.</title>
        <line x1="160" y1="10" x2="160" y2="145" stroke="#9A580C" strokeWidth="3" strokeDasharray="6 4" />
        <text x="168" y="26" fill="#703808" fontSize="13">mirror x=0</text>
        <line x1="80" y1="75" x2="240" y2="75" stroke="#C38A25" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="80" cy="75" r="7" fill="#9A580C" /><circle cx="240" cy="75" r="7" fill="#9A580C" />
        <text x="37" y="56" fill="#703808" fontSize="14">(−2,1)</text><text x="215" y="56" fill="#703808" fontSize="14">(2,1)</text>
        <line x1="120" y1="114" x2="68" y2="114" stroke="#9A580C" strokeWidth="4" /><polyline points="78,105 68,114 78,123" fill="none" stroke="#9A580C" strokeWidth="4" />
        <line x1="200" y1="114" x2="252" y2="114" stroke="#9A580C" strokeWidth="4" /><polyline points="242,105 252,114 242,123" fill="none" stroke="#9A580C" strokeWidth="4" />
        <text x="44" y="146" fill="#703808" fontSize="13">image</text><text x="222" y="146" fill="#703808" fontSize="13">original</text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium">The mirror is the dashed line. The points are equally far from it; height is unchanged. The arrow reverses left–right.</figcaption>
    </figure>
  );
  if (lessonKey === "reasoning/rx-nonverbal/paper-folding-cutting-r3") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 320 190" className="w-full max-w-md" role="img" aria-labelledby="fold-diagram-title">
        <title id="fold-diagram-title">Unfolded square with vertical and horizontal centre creases. Off-crease point at three comma three reflects to four positions. A different point on the vertical crease at two comma three reflects to two positions.</title>
        <rect x="20" y="15" width="160" height="160" fill="#FFFDF5" stroke="#9A580C" strokeWidth="3" />
        <line x1="100" y1="15" x2="100" y2="175" stroke="#B67714" strokeWidth="2" strokeDasharray="6 4" /><line x1="20" y1="95" x2="180" y2="95" stroke="#B67714" strokeWidth="2" strokeDasharray="6 4" />
        <circle cx="60" cy="55" r="7" fill="#9A580C" /><circle cx="140" cy="55" r="7" fill="#9A580C" /><circle cx="60" cy="135" r="7" fill="#9A580C" /><circle cx="140" cy="135" r="7" fill="#9A580C" />
        <rect x="94" y="49" width="12" height="12" fill="#D79B1E" stroke="#70400B" strokeWidth="1" /><rect x="94" y="129" width="12" height="12" fill="#D79B1E" stroke="#70400B" strokeWidth="1" />
        <text x="192" y="42" fill="#703808" fontSize="13">● (3,3) case:</text><text x="192" y="61" fill="#703808" fontSize="13">4 positions</text>
        <text x="192" y="96" fill="#703808" fontSize="13">■ (2,3) case:</text><text x="192" y="115" fill="#703808" fontSize="13">2 positions</text>
        <text x="192" y="151" fill="#703808" fontSize="12">dashes = creases</text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium">Two separate punch cases are shown on the opened square: circles for a point away from both creases; squares for a point on the vertical crease. These are idealised points, not finite cut shapes.</figcaption>
    </figure>
  );
  const series = lessonKey === "reasoning/rx-nonverbal/figure-series-rotation-count-element-changes-r1";
  const analogy = lessonKey === "reasoning/rx-nonverbal-lab/figure-analogy-relation-between-figures-r1";
  if (series || analogy) {
    const angles = series ? [0, 90, 180, 270] : [0, 90, 180, 270];
    const dots = series ? [1, 2, 3, 4] : [1, 2, 2, 3];
    const labels = series ? ["1", "2", "3", "next"] : ["A", "B", "C", "D"];
    return (
      <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
        <svg viewBox="0 0 320 120" className="w-full max-w-md" role="img" aria-labelledby="figure-pattern-title">
          <title id="figure-pattern-title">{series ? "Figure series: arrows point up, right, down, then left while dot counts are one, two, three, then four." : "Analogy: A has an up arrow and one dot, B has a right arrow and two dots; C has a down arrow and two dots, D has a left arrow and three dots."}</title>
          {angles.map((angle, i) => <g key={i} transform={`translate(${i * 80},0)`}>
            <text x="34" y="16" textAnchor="middle" fill="#703808" fontSize="13">{labels[i]}</text>
            <rect x="5" y="23" width="65" height="82" rx="6" fill="#FFFDF5" stroke="#9A580C" strokeWidth="2" />
            <g transform={`translate(37.5,55) rotate(${angle})`} stroke="#9A580C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <line x1="0" y1="14" x2="0" y2="-13" /><polyline points="-7,-6 0,-13 7,-6" />
            </g>
            {Array.from({length:dots[i]},(_,j)=><circle key={j} cx={17+j*13} cy="91" r="4" fill="#9A580C" />)}
          </g>)}
        </svg>
        <figcaption className="mt-1 text-sm font-medium">{series ? "The shown rule turns the arrow 90° clockwise and adds one dot at each step; the last frame is the resulting next figure. Other unstated rules may also fit a short series." : "A to B: turn the arrow 90° clockwise and add one dot. Apply both instructions to C to obtain D. Dot positions simply show the count."}</figcaption>
      </figure>
    );
  }
  if (lessonKey === "reasoning/rx-nonverbal-lab/figure-classification-odd-figure-out-r2") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 320 115" className="w-full max-w-md" role="img" aria-labelledby="classification-title">
        <title id="classification-title">Four figures: A is a square with one dot, B a triangle with one dot, C a circle with one dot, D a square with two dots.</title>
        {["A", "B", "C", "D"].map((label,i)=><text key={label} x={40+80*i} y="17" textAnchor="middle" fill="#703808" fontSize="14">{label}</text>)}
        <rect x="20" y="35" width="40" height="40" fill="none" stroke="#9A580C" strokeWidth="3" />
        <polygon points="120,32 99,75 141,75" fill="none" stroke="#9A580C" strokeWidth="3" />
        <circle cx="200" cy="55" r="20" fill="none" stroke="#9A580C" strokeWidth="3" />
        <rect x="260" y="35" width="40" height="40" fill="none" stroke="#9A580C" strokeWidth="3" />
        <circle cx="40" cy="56" r="4" fill="#9A580C" /><circle cx="120" cy="59" r="4" fill="#9A580C" /><circle cx="200" cy="56" r="4" fill="#9A580C" />
        <circle cx="272" cy="56" r="4" fill="#9A580C" /><circle cx="288" cy="56" r="4" fill="#9A580C" />
      </svg>
      <figcaption className="mt-1 text-sm font-medium">With the rule “three have exactly one dot”, D is odd. With the different rule “three have polygon outlines”, C is odd. State which rule the task supplies.</figcaption>
    </figure>
  );
  if (lessonKey === "reasoning/rx-nonverbal-lab/counting-triangles-squares-lines-r3") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 240 220" className="w-full max-w-xs" role="img" aria-labelledby="triangles-title">
        <title id="triangles-title">Square ABCD with A top left, B top right, C bottom right, D bottom left; diagonals AC and BD cross at O.</title>
        <rect x="35" y="25" width="160" height="160" fill="#FFFDF5" stroke="#9A580C" strokeWidth="3" />
        <line x1="35" y1="25" x2="195" y2="185" stroke="#9A580C" strokeWidth="3" /><line x1="195" y1="25" x2="35" y2="185" stroke="#9A580C" strokeWidth="3" />
        <circle cx="115" cy="105" r="4" fill="#9A580C" />
        <text x="15" y="21" fill="#703808" fontSize="15">A</text><text x="201" y="21" fill="#703808" fontSize="15">B</text><text x="201" y="203" fill="#703808" fontSize="15">C</text><text x="15" y="203" fill="#703808" fontSize="15">D</text><text x="122" y="104" fill="#703808" fontSize="15">O</text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium">The four small triangles meet at O. Each diagonal also forms two larger half-square triangles; each has three corner vertices.</figcaption>
    </figure>
  );
  if (lessonKey === "reasoning/rx-nonverbal-lab/counting-squares-and-line-segments-r8") return (
    <div className="mt-3 space-y-4">
      <figure className="rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
        <svg viewBox="0 0 240 220" className="w-full max-w-xs" role="img" aria-labelledby="square-count-title">
          <title id="square-count-title">Outer square with vertical and horizontal midlines, making four cells; diamond P Q R S joins the top, right, bottom and left midpoints. All four diamond sides and all grid lines are drawn.</title>
          <rect x="40" y="20" width="160" height="160" fill="#FFFDF5" stroke="#9A580C" strokeWidth="3" />
          <path d="M120 20 V180 M40 100 H200 M120 20 L200 100 L120 180 L40 100 Z" fill="none" stroke="#9A580C" strokeWidth="3" />
          <text x="115" y="15" fill="#703808" fontSize="15">P</text><text x="206" y="105" fill="#703808" fontSize="15">Q</text><text x="115" y="201" fill="#703808" fontSize="15">R</text><text x="24" y="105" fill="#703808" fontSize="15">S</text>
        </svg>
        <figcaption className="font-medium">Four unit squares, the outer square, and the tilted midpoint square PQRS.</figcaption>
      </figure>
      <figure className="rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
        <svg viewBox="0 0 240 70" className="w-full max-w-xs" role="img" aria-labelledby="segment-count-title">
          <title id="segment-count-title">One continuous horizontal stroke with four marked points A, B, C, D from left to right.</title>
          <line x1="25" y1="30" x2="215" y2="30" stroke="#9A580C" strokeWidth="3" />
          {[['A',25],['B',85],['C',155],['D',215]].map(([name,x])=><g key={String(name)}><circle cx={Number(x)} cy="30" r="4" fill="#9A580C"/><text x={Number(x)} y="53" textAnchor="middle" fontSize="15" fill="#703808">{name}</text></g>)}
        </svg>
        <figcaption className="font-medium">One continuous stroke. Count endpoint pairs when the question asks for segments.</figcaption>
      </figure>
    </div>
  );
  if (lessonKey === "reasoning/rx-nonverbal-lab/cube-nets-dice-opposite-faces-deep-r4") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 250 180" className="w-full max-w-xs" role="img" aria-labelledby="cube-net-title">
        <title id="cube-net-title">Cube net: squares A B C D in one horizontal row, with E above B and F below B. Opposite pairs after folding are A and C, B and D, E and F.</title>
        {[["A",20,65],["B",65,65],["C",110,65],["D",155,65],["E",65,20],["F",65,110]].map(([label,x,y])=><g key={String(label)}><rect x={Number(x)} y={Number(y)} width="45" height="45" fill="#FFFDF5" stroke="#9A580C" strokeWidth="2" /><text x={Number(x)+22.5} y={Number(y)+29} textAnchor="middle" fill="#703808" fontSize="18">{label}</text></g>)}
      </svg>
      <figcaption className="mt-1 text-sm font-medium">This is one specific net. Fold the four-square strip around the sides; E and F close the remaining opposite faces.</figcaption>
    </figure>
  );
  if (lessonKey === "reasoning/rx-nonverbal-lab/embedded-figures-advanced-rotations-r6") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 320 165" className="w-full max-w-md" role="img" aria-labelledby="embedded-title">
        <title id="embedded-title">Target triangle on the left: its base joins A to B and its apex is O. Host on the right: square ABCD with both diagonals meeting at O. The target is the triangle A B O in the host.</title>
        <text x="63" y="14" fill="#703808" textAnchor="middle" fontSize="13">target</text><text x="230" y="14" fill="#703808" textAnchor="middle" fontSize="13">host</text>
        <polygon points="20,30 120,30 70,80" fill="none" stroke="#9A580C" strokeWidth="3" />
        <rect x="180" y="30" width="100" height="100" fill="none" stroke="#9A580C" strokeWidth="3" /><line x1="180" y1="30" x2="280" y2="130" stroke="#9A580C" strokeWidth="3" /><line x1="280" y1="30" x2="180" y2="130" stroke="#9A580C" strokeWidth="3" />
        <text x="6" y="28" fill="#703808" fontSize="13">A</text><text x="122" y="28" fill="#703808" fontSize="13">B</text><text x="72" y="96" fill="#703808" fontSize="13">O</text>
        <text x="165" y="28" fill="#703808" fontSize="13">A</text><text x="283" y="28" fill="#703808" fontSize="13">B</text><text x="283" y="147" fill="#703808" fontSize="13">C</text><text x="165" y="147" fill="#703808" fontSize="13">D</text><text x="234" y="77" fill="#703808" fontSize="13">O</text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium">Trace A→B→O→A in the host. Extra host lines do not erase the target. This example uses the same orientation and size; rotate only if the question permits it.</figcaption>
    </figure>
  );
  if (lessonKey === "reasoning/rx-nonverbal-lab/dot-problems-region-logic-r5") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 260 175" className="w-full max-w-md" role="img" aria-labelledby="region-title">
        <title id="region-title">Two overlapping circles A and B within a box. P is inside only A, Q inside both, R inside only B and S outside both. None is on a boundary.</title>
        <rect x="8" y="15" width="244" height="150" fill="#FFFDF5" stroke="#B67714" strokeWidth="2" />
        <circle cx="95" cy="85" r="55" fill="none" stroke="#9A580C" strokeWidth="3" /><circle cx="155" cy="85" r="55" fill="none" stroke="#9A580C" strokeWidth="3" />
        <text x="60" y="37" fill="#703808" fontSize="15">A</text><text x="180" y="37" fill="#703808" fontSize="15">B</text>
        {[["P",65,85],["Q",125,85],["R",185,85],["S",225,145]].map(([name,x,y])=><g key={String(name)}><circle cx={Number(x)} cy={Number(y)} r="4" fill="#703808"/><text x={Number(x)+6} y={Number(y)-6} fill="#703808" fontSize="14">{name}</text></g>)}
      </svg>
      <figcaption className="mt-1 text-sm font-medium">P is inside A only; Q is inside both; R is inside B only; S is outside both. Membership, not dot colour, is the clue.</figcaption>
    </figure>
  );
  if (lessonKey === "reasoning/rx-nonverbal-lab/pattern-completion-symmetry-drills-r7") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 240 195" className="w-full max-w-xs" role="img" aria-labelledby="symmetry-title">
        <title id="symmetry-title">Three by three grid. Top row filled filled empty; middle row empty empty empty; bottom row empty unknown filled. Under 180-degree rotation the unknown bottom-middle cell must be filled.</title>
        {[[0,0,true],[0,1,true],[0,2,false],[1,0,false],[1,1,false],[1,2,false],[2,0,false],[2,1,false],[2,2,true]].map(([row,col,filled])=><rect key={`${row}-${col}`} x={30+Number(col)*45} y={20+Number(row)*45} width="45" height="45" fill={filled?'#B67714':'#FFFDF5'} stroke="#703808" strokeWidth="2"/>)}
        <text x="97.5" y="142" textAnchor="middle" fill="#703808" fontSize="24">?</text>
        <text x="180" y="60" fill="#703808" fontSize="13">180°</text><text x="180" y="80" fill="#703808" fontSize="13">about</text><text x="180" y="100" fill="#703808" fontSize="13">centre</text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium">The question mark is bottom-middle. A half-turn pairs it with the filled top-middle cell, so the missing cell must be filled.</figcaption>
    </figure>
  );
  if (lessonKey === "reasoning/rx-nonverbal/embedded-figures-counting-dice-r4") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 300 165" className="w-full max-w-md" role="img" aria-labelledby="basic-grid-title">
        <title id="basic-grid-title">Target L on the left: A to B to C, right then down. A two-by-two square grid on the right has A at the top left, B at the top middle and C at the centre. The L is present along the grid lines; the grid has four small squares and one large square.</title>
        <text x="46" y="18" textAnchor="middle" fill="#703808" fontSize="13">target L</text><text x="205" y="18" textAnchor="middle" fill="#703808" fontSize="13">host grid</text>
        <polyline points="20,36 65,36 65,81" fill="none" stroke="#9A580C" strokeWidth="3" />
        <text x="7" y="34" fill="#703808" fontSize="13">A</text><text x="68" y="34" fill="#703808" fontSize="13">B</text><text x="68" y="96" fill="#703808" fontSize="13">C</text>
        <rect x="160" y="30" width="90" height="90" fill="none" stroke="#9A580C" strokeWidth="3" /><line x1="205" y1="30" x2="205" y2="120" stroke="#9A580C" strokeWidth="3" /><line x1="160" y1="75" x2="250" y2="75" stroke="#9A580C" strokeWidth="3" />
        <text x="145" y="28" fill="#703808" fontSize="13">A</text><text x="207" y="27" fill="#703808" fontSize="13">B</text><text x="208" y="73" fill="#703808" fontSize="13">C</text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium">Trace A→B→C in the host. The same grid contains four unit squares and one larger square; count the outside square too.</figcaption>
    </figure>
  );
  if (lessonKey === "reasoning/rx-nonverbal/figure-matrix-completion-r5") return (
    <figure className="mt-3 rounded-xl border border-[var(--color-gold)] bg-[#FFF9E6] p-3">
      <svg viewBox="0 0 265 180" className="w-full max-w-md" role="img" aria-labelledby="figure-matrix-title">
        <title id="figure-matrix-title">Two-row, three-column matrix. First row has one, two and three dots; second row has two, three and an unknown number. The stated rule adds one dot moving right and adds one dot moving down, so the unknown number is four.</title>
        {[0,1].map(r=>[0,1,2].map(c=><rect key={`${r}-${c}`} x={30+c*65} y={20+r*65} width="65" height="65" fill="#FFFDF5" stroke="#9A580C" strokeWidth="2"/>))}
        {[[0,0,1],[0,1,2],[0,2,3],[1,0,2],[1,1,3]].map(([r,c,n])=><g key={`${r}-${c}`}>{Array.from({length:n},(_,i)=><circle key={i} cx={42+c*65+i*15} cy={52+r*65} r="4" fill="#703808"/>)}</g>)}
        <text x="192" y="126" textAnchor="middle" fill="#703808" fontSize="24">?</text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium">The given rule adds one dot moving right and one moving down. Both paths give four dots for the missing bottom-right cell.</figcaption>
    </figure>
  );
  return null;
}
