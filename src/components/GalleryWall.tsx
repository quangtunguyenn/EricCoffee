"use client";
import { useEffect, useRef, useState } from "react";
import { gallery, galleryGroups, type GalleryGroup } from "@/data/content";
import { useMotion } from "@/lib/motion";
import Img, { imageSize } from "./Img";
import { Arrow, Close } from "./Icons";

export default function GalleryWall() {
  const [group, setGroup] = useState<GalleryGroup | "all">("all");
  const [at, setAt] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const list = group === "all" ? gallery : gallery.filter((g) => g.group === group);
  const cur = list[at] ?? list[0];
  const go = (d: number) => setAt((i) => (i + d + list.length) % list.length);

  useMotion(wall, ({ gsap, ScrollTrigger, cold }) => {
    const items = Array.from(wall.current!.children).filter((el) => !cold || el.getBoundingClientRect().top > window.innerHeight * 0.94);
    if (items.length) ScrollTrigger.batch(items, {
      start: "top 94%", once: true,
      onEnter: (els) => gsap.fromTo(els, { y: 44, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.06, clearProps: "all" }),
    });
    ScrollTrigger.refresh();
  }, [group]);

  useEffect(() => {
    const d = dialog.current!;
    const unlock = () => document.documentElement.classList.remove("is-locked");
    d.addEventListener("close", unlock);
    return () => { d.removeEventListener("close", unlock); unlock(); };
  }, []);

  const open = (i: number) => { setAt(i); dialog.current?.showModal(); document.documentElement.classList.add("is-locked"); };

  return (
    <>
      <div className="tabs" role="group" aria-label="Lọc ảnh">
        {[{ id: "all" as const, label: "Tất cả" }, ...galleryGroups].map((g) => <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => { setGroup(g.id); setAt(0); }}>{g.label}</button>)}
      </div>
      <div className="wall" ref={wall}>
        {list.map((g, i) => (
          <button key={g.image} type="button" onClick={() => open(i)} aria-label={`Phóng to: ${g.alt}`}>
            <Img name={g.image} alt={g.alt} sizes="(max-width: 560px) 50vw, (max-width: 1000px) 33vw, 25vw" preload={i === 0} /><span>{g.alt}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="viewer" aria-label="Xem ảnh lớn" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
        <figure key={cur.image} style={{ "--ratio": imageSize(cur.image).width / imageSize(cur.image).height } as React.CSSProperties}><Img name={cur.image} alt={cur.alt} sizes="90vw" /><figcaption>{cur.alt}<span>{at + 1} / {list.length}</span></figcaption></figure>
        <button type="button" className="viewer__close" aria-label="Đóng" onClick={() => dialog.current?.close()}><Close /></button>
        <button type="button" className="viewer__prev" aria-label="Ảnh trước" onClick={() => go(-1)}><Arrow /></button>
        <button type="button" className="viewer__next" aria-label="Ảnh sau" onClick={() => go(1)}><Arrow /></button>
      </dialog>
    </>
  );
}
