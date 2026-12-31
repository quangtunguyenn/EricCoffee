"use client";
import { useRef } from "react";
import { steps } from "@/data/content";
import { foldWhenPassed } from "@/lib/fold";
import { useMotion } from "@/lib/motion";
import Img from "./Img";
import TornEdge from "./TornEdge";

/** Màn hình rộng: cuộn dọc kéo dải ảnh chạy ngang, xem xong thì cuộn ngược lên chỉ còn khoảng nửa màn hình. Màn hình nhỏ: vuốt ngang bằng tay. */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useMotion(root, (kit) => kit.near([root.current!], () => {
    const { gsap, ScrollTrigger } = kit;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const el = root.current!, tr = track.current!;
      const dist = () => Math.max(0, tr.scrollWidth - document.documentElement.clientWidth);
      let short = false;
      const setLen = () => el.style.setProperty("--travel", `${short ? Math.min(dist(), window.innerHeight * 0.55) : dist()}px`);
      setLen();
      ScrollTrigger.addEventListener("refreshInit", setLen);
      const run = gsap.to(tr, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } });
      gsap.fromTo(".process__bar i", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      gsap.utils.toArray<HTMLElement>(".step__media img").forEach((img) => {
        gsap.fromTo(img, { xPercent: -5 }, { xPercent: 5, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: run, start: "left right", end: "right left", scrub: true } });
      });
      const unfold = foldWhenPassed(kit, el, (folded) => { short = folded; setLen(); });
      return () => { unfold(); ScrollTrigger.removeEventListener("refreshInit", setLen); el.style.removeProperty("--travel"); };
    });
  }, 200));

  return (
    <section className="process" ref={root}>
      <TornEdge tone="brown" seed={57} />
      <div className="process__pin">
        <div className="process__track" ref={track}>
          <header className="process__intro">
            <h2 data-split>Từ cành cà phê đến thùng hàng</h2>
            <p>Sáu việc nối nhau ở Di Linh. Ảnh chụp tại rẫy và tại xưởng trong những ngày làm hàng.</p>
          </header>
          <ol>
            {steps.map((s, i) => (
              <li className="step" key={s.title}>
                <div className="step__media"><Img name={s.image} alt={s.alt} sizes="(max-width: 900px) 78vw, 32vw" focus={s.focus} /></div>
                <h3><span>{i + 1}</span>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="process__bar" aria-hidden><i /></div>
      </div>
    </section>
  );
}
