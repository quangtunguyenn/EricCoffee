"use client";
import { cartLines, setQty, useCart } from "@/lib/cart";
import { vnd } from "@/lib/format";
import Img from "./Img";
import Stepper from "./Stepper";

export default function CartLines() {
  return (
    <ul className="cartlines">
      {cartLines(useCart()).map(({ p, qty, unit, total }) => (
        <li key={p.slug}>
          <div className="cartlines__pic"><Img name={p.image} alt="" sizes="80px" focus={p.focus ?? (p.category === "rang" ? "45% 5%" : "50% 40%")} /></div>
          <div className="cartlines__name"><b>{p.full}</b><span>{vnd(unit)}/{p.unit}{unit < p.price && " (giá sỉ)"}</span></div>
          <Stepper value={qty} onChange={(n) => setQty(p.slug, n)} label={p.full} unit={p.unit} min={1} />
          <strong>{vnd(total)}</strong>
          <button type="button" className="textlink" aria-label={`Xóa ${p.full} khỏi giỏ`} onClick={() => setQty(p.slug, 0)}>Xóa</button>
        </li>
      ))}
    </ul>
  );
}
