// Ilustrasi serat optik beranimasi, dipakai di hero kalau slide belum punya foto/video.
const STRANDS = ['#4ADE80', '#2DD4BF', '#22D3EE', '#3B82F6', '#8B5CF6', '#22D3EE', '#4ADE80'];

export default function FiberArt() {
  return (
    <svg className="m-fiber" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" fill="none">
      {STRANDS.map((c, i) => {
        const d = `M -40 ${760 - i * 22} C ${330 + i * 30} ${720 - i * 10}, ${620 + i * 25} ${140 + i * 52}, 1480 ${40 + i * 74}`;
        return (
          <g key={i} stroke={c} strokeLinecap="round">
            <path d={d} strokeWidth="1.2" opacity=".28" />
            <path className="m-pulse" d={d} strokeWidth="3" pathLength="1000" style={{ animationDuration: `${4 + (i % 4) * 1.3}s`, animationDelay: `-${i * 0.9}s` }} />
          </g>
        );
      })}
    </svg>
  );
}
