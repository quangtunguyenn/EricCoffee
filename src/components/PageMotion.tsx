"use client";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Chuyển động dùng chung, bật bằng thuộc tính trong markup:
 * data-split     tiêu đề hiện từng dòng
 * data-rise      khối con trồi lên lần lượt
 * data-unveil    ảnh mở ra theo mép cắt
 * data-count     số chạy từ 0 lên
 * data-drift     ảnh trôi lệch theo cuộn, giá trị là quãng trôi (px)
 */
export default function PageMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const all = (q: string) => gsap.utils.toArray<HTMLElement>(q, root.current);

    all("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
        onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
      });
    });
    all("[data-rise]").forEach((el) => {
      const items = el.dataset.rise === "children" ? Array.from(el.children) : [el];
      gsap.from(items, { y: 46, autoAlpha: 0, duration: 0.95, stagger: 0.09, clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    all("[data-unveil]").forEach((el) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power4.inOut", clearProps: "clipPath" });
      const img = el.querySelector("img");
      if (img) tl.from(img, { scale: 1.28, duration: 1.7, ease: "power3.out", clearProps: "scale" }, 0);
    });

    all("[data-count]").forEach((el) => {
      const end = Number(el.dataset.count), o = { v: 0 };
      const show = () => { el.textContent = String(Math.round(o.v)).replace(/\B(?=(\d{3})+$)/g, "."); };
      gsap.to(o, { v: end, duration: end > 20 ? 1.9 : 1, ease: "power2.out", onStart: show, onUpdate: show, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });
    all("[data-drift]").forEach((el) => {
      const d = Number(el.dataset.drift);
      gsap.fromTo(el, { y: -d }, { y: d, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 } });
    });

    // Ảnh tải chậm và font có thể đổi chiều cao trang
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
