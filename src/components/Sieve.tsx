"use client";
import { useRef, useState } from "react";
import { foldWhenPassed } from "@/lib/fold";
import { useMotion } from "@/lib/motion";

const notes = [
  { title: "Trên sàng 18", text: "Hạt từ khoảng 7,14 mm nằm lại ở tầng đầu. Đây là lô S18, hạt lớn và đều." },
  { title: "Trên sàng 16", text: "Hạt nhỏ hơn rơi tiếp, hạt từ khoảng 6,35 mm nằm lại ở tầng hai. Đây là lô S16." },
  { title: "Lựa màu, lựa tay", text: "Hạt lọt sàng không vào hai lô này. Phần giữ lại còn qua bắn màu và lựa tay từng mẻ." },
];

type BeanDot = { cls: 0 | 1 | 2; len: number; start: number; xs: number[]; rest: number; rot: number; spin: number; shade: number };

const TRAY = [0.36, 0.68];
const FALL = 0.13, DWELL = 0.055;

/** Dựng sẵn quỹ đạo và chỗ nằm của từng hạt, để cảnh chỉ phụ thuộc vào vị trí cuộn và tua ngược được. */
function buildBeans(w: number, h: number) {
  let s = 20;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const unit = Math.max(20, Math.min(36, w * 0.052));
  const left = w * 0.09, right = w * 0.91;
  const floors = [h * TRAY[0], h * TRAY[1], h - 4];
  const counts = [62, 70, 52].map((n) => Math.round(n * Math.min(1, w / 560)));
  const all: BeanDot[] = [];
  counts.forEach((n, c) => {
    const cls = c as 0 | 1 | 2;
    const len = unit * [1, 0.8, 0.6][c];
    const pile = new Float32Array(Math.ceil(w / 3));
    for (let i = 0; i < n; i++) {
      const start = (i / n) * 0.5 + rnd() * 0.02;
      const spread = 0.55 * rnd() + 0.45 * ((rnd() + rnd()) / 2);
      const support = (at: number) => {
        let top = 0;
        for (let k = Math.floor((at - len * 0.4) / 3); k <= Math.ceil((at + len * 0.4) / 3); k++) top = Math.max(top, pile[k]);
        return top;
      };
      // Hạt lăn về chỗ thấp hơn cho đến khi nằm yên, nên đống hạt thoải ra chứ không dựng cột
      let x = left + len + spread * (right - left - len * 2), top = support(x);
      for (let k = 0; k < 90; k++) {
        const l = x - 3 > left + len * 0.5 ? support(x - 3) : Infinity, r = x + 3 < right - len * 0.5 ? support(x + 3) : Infinity;
        const next = Math.min(l, r);
        if (next > top || (next === top && k > 24)) break;
        x += l < r || (l === r && i % 2) ? -3 : 3;
        top = next;
      }
      for (let k = Math.floor((x - len * 0.4) / 3); k <= Math.ceil((x + len * 0.4) / 3); k++) pile[k] = top + len * 0.46;
      const xs = [0, 1, 2].map((k) => (k === cls ? x : left + len + rnd() * (right - left - len * 2)));
      all.push({ cls, len, start, xs, rest: floors[c] - top - len * 0.33, rot: (rnd() - 0.5) * 0.9, spin: (rnd() - 0.5) * 9, shade: Math.floor(rnd() * 4) });
    }
  });
  return { beans: all, floors, left, right, unit };
}

function sprite(tone: [string, string, string], dpr: number) {
  const c = document.createElement("canvas");
  c.width = 80 * dpr; c.height = 56 * dpr;
  const g = c.getContext("2d")!;
  g.scale(dpr, dpr); g.translate(40, 28);
  const grad = g.createRadialGradient(-9, -10, 3, 0, 0, 40);
  grad.addColorStop(0, tone[0]); grad.addColorStop(0.55, tone[1]); grad.addColorStop(1, tone[2]);
  g.fillStyle = grad;
  g.beginPath(); g.ellipse(0, 0, 38, 25, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(48,44,26,.62)"; g.lineWidth = 3.4; g.lineCap = "round";
  g.beginPath(); g.moveTo(-34, 3); g.bezierCurveTo(-14, -9, 10, 11, 34, -3); g.stroke();
  g.strokeStyle = "rgba(255,250,225,.28)"; g.lineWidth = 1.4;
  g.beginPath(); g.moveTo(-32, 6.500); g.bezierCurveTo(-13, -5, 10, 15, 32, 1); g.stroke();
  return c;
}

export default function Sieve() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);

  useMotion(root, (kit) => kit.near([root.current!], () => {
    const { ScrollTrigger } = kit;
    const cv = canvas.current!, ctx = cv.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const sprites = ([["#D9D5B4", "#B4AF88", "#7F7B58"], ["#CFCDB0", "#A5A47E", "#706F4E"], ["#E0D8B6", "#BEB189", "#89795A"], ["#C9CCB0", "#9DA17F", "#686D50"]] as [string, string, string][]).map((t) => sprite(t, dpr));
    let scene = buildBeans(1, 1), w = 0, h = 0, target = 0, now = 0, shake = 0, raf = 0, step = -1, short = false;

    const size = () => {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene = buildBeans(w, h);
    };

    const tray = (y: number, dx: number, gap: number) => {
      const { left, right } = scene, a = left - 12 + dx, b = right + 12 + dx;
      ctx.fillStyle = "#C8A27A";
      ctx.fillRect(a - 9, y - 46, 9, 62); ctx.fillRect(b, y - 46, 9, 62);
      ctx.fillStyle = "rgba(200,162,122,.16)"; ctx.fillRect(a, y + 5, b - a, 11);
      ctx.strokeStyle = "#E9DCC8"; ctx.lineWidth = 3; ctx.setLineDash([gap * 0.45, gap * 0.8]);
      ctx.beginPath(); ctx.moveTo(a, y + 2); ctx.lineTo(b, y + 2); ctx.stroke(); ctx.setLineDash([]);
    };

    const draw = (time: number) => {
      const before = now;
      now += (target - now) * 0.12;
      shake += (Math.min(1, Math.abs(now - before) * 260) - shake) * 0.12;
      const wob = Math.sin(time / 26) * 5 * shake;
      ctx.clearRect(0, 0, w, h);
      const t = now * 1.02;
      for (const pass of [0, 1]) {
        for (const b of scene.beans) {
          let u = t - b.start;
          if (u <= 0) continue;
          let y = -40, x = b.xs[0], rot = b.rot, resting = false;
          for (let k = 0; k <= b.cls; k++) {
            const from = k === 0 ? -40 : scene.floors[k - 1] - b.len * 0.3;
            const to = k === b.cls ? b.rest : scene.floors[k] - b.len * 0.3;
            if (u < FALL) { const p = u / FALL; y = from + (to - from) * p * p; x = b.xs[k]; rot = b.rot + (1 - p) * b.spin; break; }
            u -= FALL; y = to; x = b.xs[k];
            if (k === b.cls) { resting = true; break; }
            if (u < DWELL) { const p = u / DWELL; x = b.xs[k] + (b.xs[k + 1] - b.xs[k]) * p * p * (3 - 2 * p); rot = b.rot + p * 2; break; }
            u -= DWELL;
          }
          if ((pass === 1) !== resting) continue;
          ctx.save();
          ctx.translate(x + (resting && b.cls < 2 ? wob : 0), y); ctx.rotate(rot);
          ctx.drawImage(sprites[b.shade], -b.len / 2, -b.len * 0.35, b.len, b.len * 0.7);
          ctx.restore();
        }
        if (pass === 0) { tray(scene.floors[0], wob, scene.unit * 0.95); tray(scene.floors[1], -wob, scene.unit * 0.76); }
      }
      raf = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(size);
    ro.observe(cv); size();
    ScrollTrigger.create({
      trigger: root.current, start: "top 55%", end: "bottom bottom",
      onUpdate: (s) => {
        if (short) return;
        target = s.progress;
        const next = s.progress < 0.42 ? 0 : s.progress < 0.72 ? 1 : 2;
        if (next !== step) { step = next; setActive(next); }
      },
      onRefresh: (s) => { if (!short) target = s.progress; },
    });
    ScrollTrigger.create({
      trigger: root.current, start: "top bottom", end: "bottom top",
      onToggle: (s) => { cancelAnimationFrame(raf); if (s.isActive) raf = requestAnimationFrame(draw); },
    });
    // Đã xem hết thì sàng giữ nguyên cảnh hạt nằm yên, cuộn ngược lên chỉ đi qua một màn hình
    const unfold = foldWhenPassed(kit, root.current!, (folded) => {
      short = folded;
      root.current?.classList.toggle("is-short", folded);
      if (folded) now = target = 1;
      else { now = target = 0; step = 0; setActive(0); }
    });
    return () => { unfold(); cancelAnimationFrame(raf); ro.disconnect(); };
  }, 150));

  return (
    <section className="sieve" ref={root} id="sang-hat">
      <div className="sieve__pin">
        <div className="wrap sieve__grid">
          <div className="sieve__copy">
            <h2 data-split>Hạt phải qua sàng trước khi lên máy rang</h2>
            <ol>
              {notes.map((n, i) => <li key={n.title} className={i === active ? "is-active" : ""}><h3>{n.title}</h3><p>{n.text}</p></li>)}
            </ol>
          </div>
          <div className="sieve__scene">
            <canvas ref={canvas} role="img" aria-label="Minh họa hạt cà phê nhân rơi qua sàng S18 rồi sàng S16, hạt lớn nằm lại ở từng tầng" />
            <span className="sieve__tag" style={{ top: `${TRAY[0] * 100}%` }}>Sàng S18</span>
            <span className="sieve__tag" style={{ top: `${TRAY[1] * 100}%` }}>Sàng S16</span>
            <small>Hình minh họa, cỡ hạt được phóng to để dễ thấy.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
