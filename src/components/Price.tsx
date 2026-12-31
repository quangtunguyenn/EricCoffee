import type { Product } from "@/data/products";
import { vnd } from "@/lib/format";

export default function Price({ p }: { p: Product }) {
  return (
    <p className="price">
      <strong>{vnd(p.price)}</strong><span>/{p.unit}</span>
      <small>{p.bulk ? `Từ ${p.bulk.from} kg: ${vnd(p.bulk.price)}/kg` : "Mua một lần để chọn vị"}</small>
    </p>
  );
}
