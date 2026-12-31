"use client";
import type { Product } from "@/data/products";
import { addToCart, setQty, useCart } from "@/lib/cart";
import { Plus } from "./Icons";
import Stepper from "./Stepper";

/** Nút thêm trên thẻ sản phẩm. Đã có trong giỏ thì đổi thành ô chỉnh số lượng. */
export default function AddToCart({ slug, name, unit, short }: { slug: string; name: string; unit: Product["unit"]; short?: boolean }) {
  const qty = useCart()[slug] ?? 0;
  if (qty > 0) return <Stepper value={qty} onChange={(n) => setQty(slug, n)} label={name} unit={unit} />;
  return <button type="button" className="add" aria-label={`${short ? "Thêm" : "Thêm vào giỏ"}: ${name}`} onClick={() => addToCart(slug)}><Plus /><span>{short ? "Thêm" : "Thêm vào giỏ"}</span></button>;
}
