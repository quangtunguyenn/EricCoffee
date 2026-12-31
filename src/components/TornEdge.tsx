/** Mép giấy kraft xé tay. Đường xé sinh từ một hạt giống cố định để máy chủ và trình duyệt vẽ giống nhau. */
function tear(seed: number, base: number, rough: number, floor = 60) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  // Tọa độ tương đối, đơn vị một phần mười, để mã đường vẽ gọn một nửa
  const r = (n: number) => Math.round(n * 10);
  let y = base, px = 0, py = r(base), d = `M0 ${r(floor)}V${py}l`;
  for (let x = 0; x < 1440; ) {
    x = Math.min(1440, x + 5 + rnd() * 17);
    y += (rnd() - 0.5) * rough + (base + Math.sin(x / 170 + seed) * 7 - y) * 0.22;
    const nx = r(x), ny = r(Math.max(3, Math.min(54, y))), dy = ny - py;
    d += `${px ? " " : ""}${nx - px}${dy < 0 ? "" : " "}${dy}`;
    px = nx; py = ny;
  }
  return d + `V${r(floor)}Z`;
}

export default function TornEdge({ seed = 7, tone }: { seed?: number; tone: "cream" | "coal" | "brown" | "kraft" }) {
  return (
    <svg className={`torn torn--${tone}`} viewBox="0 0 14400 600" preserveAspectRatio="none" aria-hidden>
      <path className="torn__fibre" d={tear(seed + 40, 22, 9, 55)} />
      <path className="torn__sheet" d={tear(seed, 33, 8)} />
    </svg>
  );
}
