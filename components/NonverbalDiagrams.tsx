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
  return null;
}
