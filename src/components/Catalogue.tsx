"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categories, products } from "@/data/products";
import { useMotion } from "@/lib/motion";
import { useRef, type RefObject } from "react";
import { Arrow } from "./Icons";
import ProductCard from "./ProductCard";

/** Cũng là nội dung chờ của Suspense, nhờ vậy HTML gửi về đã có đủ sản phẩm. */
export function CatalogueList({ cat = "all", grid }: { cat?: string; grid?: RefObject<HTMLDivElement | null> }) {
  const list = cat === "all" ? products : products.filter((p) => p.category === cat);
  return (
    <>
      <div className="tabs" role="group" aria-label="Lọc theo loại">
        {[{ id: "all", label: "Tất cả" }, ...categories].map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => window.history.replaceState(null, "", c.id === "all" ? "/san-pham" : `/san-pham?loai=${c.id}`)}>{c.label}</button>
        ))}
      </div>
      <h2 className="sr">Danh sách sản phẩm</h2>
      <div className="grid" ref={grid}>
        {list.map((p, i) => <ProductCard key={p.slug} p={p} preload={i === 0} sizes="(max-width: 1000px) 48vw, 23vw" />)}
        <aside className="grid__note">
          <h3>Muốn nếm thử trước?</h3>
          <p>Chọn vài mã, xưởng thống nhất loại mẫu và cách gửi với bạn qua Zalo.</p>
          <Link className="btn btn--caramel" href="/bao-gia?nhu-cau=mau">Xin gửi mẫu<Arrow /></Link>
        </aside>
      </div>
    </>
  );
}

export default function Catalogue() {
  const raw = useSearchParams().get("loai");
  const cat = categories.some((c) => c.id === raw) ? raw! : "all";
  const grid = useRef<HTMLDivElement>(null);

  useMotion(grid, ({ gsap, ScrollTrigger, cold }) => {
    if (cold) return;
    gsap.from(grid.current!.children, { y: 34, autoAlpha: 0, duration: 0.7, stagger: 0.05, clearProps: "all" });
    ScrollTrigger.refresh();
  }, [cat]);

  return <CatalogueList cat={cat} grid={grid} />;
}
