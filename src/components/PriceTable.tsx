import Link from "next/link";
import { priceDate, products } from "@/data/products";
import { site } from "@/data/site";
import { vnd } from "@/lib/format";
import AddToCart from "./AddToCart";
import Img from "./Img";
import OrderSteps from "./OrderSteps";
import TornEdge from "./TornEdge";

export default function PriceTable() {
  return (
    <section className="section prices" id="bang-gia">
      <TornEdge tone="kraft" seed={62} />
      <div className="wrap">
        <div className="prices__head">
          <h2 data-split>Bảng giá tháng {priceDate}</h2>
          <p className="lead" data-rise>Giá tham khảo, chưa gồm phí giao. Nhân xanh lên xuống theo ngày nên xưởng xác nhận lại trước khi đóng hàng. Cần hơn 100 kg, <a className="textlink" href={`tel:${site.phone}`}>gọi {site.phoneLabel}</a> để có giá riêng.</p>
        </div>
        <div className="prices__sheet" data-rise>
          <table>
            <thead><tr><th scope="col">Sản phẩm</th><th scope="col">Loại hạt</th><th scope="col">Giá lẻ</th><th scope="col">Giá sỉ</th><th scope="col"><span className="sr">Thêm vào giỏ</span></th></tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.slug} style={{ "--tone": p.tone } as React.CSSProperties}>
                  <th scope="row"><Link href={`/san-pham/${p.slug}`}><span className="prices__pic"><Img name={p.thumb} alt="" sizes="76px" focus="50% 50%" /></span>{p.full}</Link></th>
                  <td>{p.blend.map((b) => (b.share && b.share < 100 ? `${b.share}% ${b.label}` : b.label)).join(", ")}</td>
                  <td data-label="Giá lẻ"><b>{vnd(p.price)}</b>/{p.unit}</td>
                  <td data-label="Giá sỉ">{p.bulk ? <><b>{vnd(p.bulk.price)}</b>/kg<small>từ {p.bulk.from} kg</small></> : "Không áp dụng"}</td>
                  <td><AddToCart slug={p.slug} name={p.full} unit={p.unit} short /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="prices__sub">Đặt hàng thế nào</h3>
        <OrderSteps />
      </div>
    </section>
  );
}
