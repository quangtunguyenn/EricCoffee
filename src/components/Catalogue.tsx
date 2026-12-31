"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categories, products } from "@/data/products";
import { ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { useRef } from "react";
import { Arrow } from "./Icons";
import ProductCard from "./ProductCard";

export default function Catalogue() {
  const raw = useSearchParams().get("loai");
  const cat = categories.some((c) => c.id === raw) ? raw : "all";
  const list = cat === "all" ? products : products.filter((p) => p.category === cat);
  const grid = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(grid.current!.children, { y: 34, autoAlpha: 0, duration: 0.7, stagger: 0.05, clearProps: "all" });
    ScrollTrigger.refresh();
  }, { dependencies: [cat], revertOnUpdate: true });

  return (
    <>
      <div className="tabs" role="group" aria-label="Lọc theo loại">
        {[{ id: "all", label: "Tất cả" }, ...categories].map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => window.history.replaceState(null, "", c.id === "all" ? "/san-pham" : `/san-pham?loai=${c.id}`)}>{c.label}</button>
        ))}
      </div>
      <div className="grid" ref={grid}>
        {list.map((p) => <ProductCard key={p.slug} p={p} sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw" />)}
        <aside className="grid__note">
          <h3>Muốn nếm thử trước?</h3>
          <p>Chọn vài mã, xưởng thống nhất loại mẫu và cách gửi với bạn qua Zalo.</p>
          <Link className="btn btn--caramel" href="/bao-gia?nhu-cau=mau">Xin gửi mẫu<Arrow /></Link>
        </aside>
      </div>
    </>
  );
}
