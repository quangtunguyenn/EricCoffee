import Link from "next/link";
import { getProduct, roasted } from "@/data/products";
import AddToCart from "./AddToCart";
import { Arrow } from "./Icons";
import Img from "./Img";
import Price from "./Price";
import ProductCard from "./ProductCard";
import TornEdge from "./TornEdge";

const combo = getProduct("combo-dung-thu")!;

export default function Shelf() {
  return (
    <section className="section shelf">
      <TornEdge tone="cream" seed={23} />
      <div className="wrap">
        <div className="shelf__head">
          <h2 data-split>Năm mã rang mộc, chọn theo vị bạn quen uống</h2>
          <Link className="btn btn--line" href="/san-pham">Tất cả sản phẩm<Arrow /></Link>
        </div>
        <div className="shelf__row" data-rise="children">
          {roasted.map((p) => <ProductCard key={p.slug} p={p} sizes="(max-width: 760px) 70vw, (max-width: 1200px) 34vw, 19vw" />)}
        </div>
        <div className="combo" data-rise>
          <div className="combo__pic"><Img name="bon-goi" alt="Bốn mã cà phê Eric Coffee xếp trên bàn gỗ" sizes="(max-width: 900px) 100vw, 44vw" focus="50% 40%" /></div>
          <div className="combo__copy">
            <h3><Link href="/san-pham/combo-dung-thu">Chưa biết chọn mã nào? Thử cả bốn.</Link></h3>
            <p>Bốn mã rang mộc chia túi nhỏ, tổng 200 g. Pha cùng một cách, nếm cạnh nhau rồi mới quyết.</p>
            <Price p={combo} />
            <AddToCart slug={combo.slug} name={combo.full} unit={combo.unit} />
          </div>
        </div>
      </div>
    </section>
  );
}
