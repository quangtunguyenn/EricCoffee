import type { Product } from "@/data/products";

/** Thanh tỷ lệ phối. Chỉ chia theo phần trăm khi bao bì có ghi tỷ lệ. */
export default function Blend({ blend }: { blend: Product["blend"] }) {
  const shares = blend.filter((b) => b.share);
  return (
    <div className="blend">
      {shares.length > 0 && <div className="blend__bar" aria-hidden>{shares.map((b) => <i key={b.label} style={{ flexGrow: b.share }} />)}</div>}
      <p>{blend.map((b) => (b.share ? `${b.share}% ${b.label}` : b.label)).join(" + ")}</p>
    </div>
  );
}
