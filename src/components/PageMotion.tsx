"use client";
import { useRef, type ReactNode } from "react";
import { useMotion } from "@/lib/motion";

/**
 * Chuyển động dùng chung, bật bằng thuộc tính trong markup:
 * data-split     tiêu đề hiện từng dòng
 * data-rise      khối con trồi lên lần lượt
 * data-unveil    ảnh mở ra theo mép cắt
 * data-count     số chạy từ 0 lên
 * data-drift     ảnh trôi lệch theo cuộn, giá trị là quãng trôi (px)
 * Mỗi khối chỉ được dựng khi sắp cuộn tới, nên trang dài mấy cũng không nặng lúc mở.
 */
export default function PageMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useMotion(root, ({ gsap, ScrollTrigger, SplitText, near }) => {
    const all = (q: string) => gsap.utils.toArray<HTMLElement>(q, root.current);

    near(all("[data-split], [data-rise], [data-unveil], [data-count]"), (el) => {
      const once = (start: string) => ({ trigger: el, start, once: true });
      const { split, rise, unveil, count } = el.dataset;
      if (split !== undefined) {
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
          onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: "power4.out", scrollTrigger: once("top 88%") }),
        });
      }
      if (rise !== undefined) {
        gsap.from(rise === "children" ? Array.from(el.children) : el, { y: 46, autoAlpha: 0, duration: 0.95, stagger: 0.09, clearProps: "transform,opacity,visibility", scrollTrigger: once("top 88%") });
      }
      if (unveil !== undefined) {
        const tl = gsap.timeline({ scrollTrigger: once("top 85%") });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power4.inOut", clearProps: "clipPath" });
        const img = el.querySelector("img");
        if (img) tl.from(img, { scale: 1.28, duration: 1.7, ease: "power3.out", clearProps: "scale" }, 0);
      }
      if (count !== undefined) {
        const end = Number(count), o = { v: 0 };
        const show = () => { el.textContent = String(Math.round(o.v)).replace(/\B(?=(\d{3})+$)/g, "."); };
        gsap.to(o, { v: end, duration: end > 20 ? 1.9 : 1, ease: "power2.out", onStart: show, onUpdate: show, scrollTrigger: once("top 90%") });
      }
    });

    // Khối trôi theo cuộn được đo theo khung cha, dựng sớm hơn để không khựng khi vào màn hình
    near(all("[data-drift]"), (el) => {
      const d = Number(el.dataset.drift);
      gsap.fromTo(el, { y: -d }, { y: d, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 } });
    }, 120);

    // Font tới muộn có thể đổi chiều cao trang
    if (document.fonts.status !== "loaded") document.fonts.ready.then(() => ScrollTrigger.refresh());
  });

  return <div ref={root}>{children}</div>;
}
