"use client";
import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { whenAwake } from "@/lib/motion";
import { setLenis } from "@/lib/smooth";

/**
 * Cuộn mượt cho chuột, đồng bộ với ScrollTrigger. Màn hình cảm ứng dùng cuộn sẵn có của máy nên không tải thư viện này.
 * Luôn chạy kể cả khi máy bật giảm chuyển động, theo yêu cầu dự án.
 */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();
  const last = useRef(path);

  useEffect(() => {
    if (!window.matchMedia("(any-pointer: fine)").matches) return;
    let stop: (() => void) | undefined, gone = false;
    whenAwake(async ({ gsap, ScrollTrigger }) => {
      const { default: Lenis } = await import("lenis");
      if (gone) return;
      const l = new Lenis({ lerp: 0.11, anchors: { offset: -90 }, respectReducedMotion: false });
      const tick = (t: number) => l.raf(t * 1000);
      lenis.current = l;
      setLenis(l);
      l.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      stop = () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; setLenis(null); };
    });
    return () => { gone = true; stop?.(); };
  }, []);

  useEffect(() => {
    if (last.current === path) return;
    last.current = path;
    if (!window.location.hash) lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [path]);

  return null;
}
