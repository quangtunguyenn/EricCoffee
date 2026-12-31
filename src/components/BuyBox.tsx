"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/data/products";
import { addToCart, unitPrice } from "@/lib/cart";
import { vnd } from "@/lib/format";
import { Bag } from "./Icons";
import Stepper from "./Stepper";

export default function BuyBox({ p }: { p: Product }) {
  const [qty, setQty] = useState(1);
  const router = useRouter();
  const wholesale = !!p.bulk && qty >= p.bulk.from;
  return (
    <div className="buy">
      <dl className="buy__tiers">
        <div className={wholesale ? "" : "is-on"}><dt>{p.bulk ? `Dưới ${p.bulk.from} kg` : "Trọn bộ"}</dt><dd>{vnd(p.price)}<span>/{p.unit}</span></dd></div>
        {p.bulk && <div className={wholesale ? "is-on" : ""}><dt>Từ {p.bulk.from} kg</dt><dd>{vnd(p.bulk.price)}<span>/{p.unit}</span></dd></div>}
      </dl>
      <div className="buy__row">
        <Stepper value={qty} onChange={setQty} label={p.full} unit={p.unit} min={1} />
        <p aria-live="polite">Tạm tính <strong>{vnd(unitPrice(p, qty) * qty)}</strong></p>
      </div>
      <div className="buy__row">
        <button type="button" className="btn btn--caramel" onClick={() => addToCart(p.slug, qty)}><Bag />Thêm vào giỏ</button>
        <button type="button" className="btn btn--solid" onClick={() => { addToCart(p.slug, qty, false); router.push("/bao-gia"); }}>Đặt hàng ngay</button>
      </div>
    </div>
  );
}
