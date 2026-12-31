"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Bean } from "./Icons";

const words = ["Cà phê nhân S16, S18", "Rang mộc nguyên chất", "Cà phê bột", "Gửi mẫu cho xưởng rang", "Giao sỉ toàn quốc"];

/** Băng chữ chạy ngang, nhanh chậm và đổi chiều theo tay cuộn. */
export default function Tape() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const loop = gsap.to(".tape__track", { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
    loop.totalTime(38 * 50); // có sẵn quãng để chạy ngược
    ScrollTrigger.create({
      trigger: root.current, start: "top bottom", end: "bottom top",
      onUpdate: (s) => {
        const v = gsap.utils.clamp(-5, 5, s.getVelocity() / 320);
        gsap.killTweensOf(loop, "timeScale");
        gsap.timeline().to(loop, { timeScale: s.direction * (1 + Math.abs(v)), duration: 0.2, overwrite: true }).to(loop, { timeScale: s.direction, duration: 1.1 });
      },
    });
  }, { scope: root });
  return (
    <div className="tape" ref={root}>
      <div className="tape__track">
        {[0, 1, 2, 3].map((k) => <ul key={k} aria-hidden={k > 0}>{words.map((w) => <li key={w}>{w}<Bean /></li>)}</ul>)}
      </div>
    </div>
  );
}
