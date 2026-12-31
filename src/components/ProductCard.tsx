import Link from "next/link";
import type { Product } from "@/data/products";
import AddToCart from "./AddToCart";
import Blend from "./Blend";
import Img from "./Img";
import Price from "./Price";

export default function ProductCard({ p, sizes, preload }: { p: Product; sizes: string; preload?: boolean }) {
  return (
    <article className="card" style={{ "--tone": p.tone } as React.CSSProperties}>
      <Link href={`/san-pham/${p.slug}`} className="card__media" tabIndex={-1} aria-hidden>
        <Img name={p.image} alt="" sizes={sizes} focus={p.focus ?? (p.category === "rang" ? "45% 5%" : "50% 40%")} preload={preload} />
      </Link>
      <h3><Link href={`/san-pham/${p.slug}`}>{p.name}</Link></h3>
      <Blend blend={p.blend} />
      <p className="card__text">{p.summary}</p>
      <Price p={p} />
      <AddToCart slug={p.slug} name={p.full} unit={p.unit} />
    </article>
  );
}
