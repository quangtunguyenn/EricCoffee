"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/smooth";

/** Cuộn mượt, đồng bộ với ScrollTrigger. Luôn chạy kể cả khi máy bật giảm chuyển động, theo yêu cầu dự án. */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    const l = new Lenis({ lerp: 0.11, anchors: { offset: -90 }, respectReducedMotion: false });
    const tick = (t: number) => l.raf(t * 1000);
    lenis.current = l;
    setLenis(l);
    l.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; setLenis(null); };
  }, []);

  useEffect(() => {
    if (!window.location.hash) lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [path]);

  return null;
}
