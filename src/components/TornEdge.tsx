/** Mép giấy kraft xé tay. Đường xé sinh từ một hạt giống cố định để máy chủ và trình duyệt vẽ giống nhau. */
function tear(seed: number, base: number, rough: number, floor = 60) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let y = base, d = `M0 ${floor}L0 ${base}`;
  for (let x = 0; x < 1440; ) {
    x = Math.min(1440, x + 5 + rnd() * 17);
    y += (rnd() - 0.5) * rough + (base + Math.sin(x / 170 + seed) * 7 - y) * 0.22;
    d += `L${x.toFixed(1)} ${Math.max(3, Math.min(54, y)).toFixed(1)}`;
  }
  return d + `L1440 ${floor}Z`;
}

export default function TornEdge({ seed = 7, tone }: { seed?: number; tone: "cream" | "coal" | "brown" | "kraft" }) {
  return (
    <svg className={`torn torn--${tone}`} viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
      <path className="torn__fibre" d={tear(seed + 40, 22, 9, 55)} />
      <path className="torn__sheet" d={tear(seed, 33, 8)} />
    </svg>
  );
}
