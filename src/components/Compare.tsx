import Link from "next/link";
import { compare } from "@/data/content";
import Img from "./Img";
import { Arrow } from "./Icons";
import TornEdge from "./TornEdge";

export default function Compare() {
  return (
    <section className="section compare">
      <TornEdge tone="cream" seed={44} />
      <div className="wrap compare__grid">
        <div className="compare__copy">
          <h2 data-split>Phân biệt cà phê mộc và cà phê tẩm</h2>
          <p className="lead" data-rise>Không cần dụng cụ. Bạn xay một ít, rót nước nóng rồi nhìn, sờ và ngửi.</p>
          <table data-rise>
            <thead><tr><td /><th scope="col">Rang mộc</th><th scope="col">Tẩm phụ gia</th></tr></thead>
            <tbody>{compare.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
          <Link className="btn btn--line" href="/kien-thuc/nhan-biet-ca-phe-moc">Đọc cách kiểm tra<Arrow /></Link>
        </div>
        <div className="compare__pic" data-unveil><Img name="xuc-hat-go" alt="Xẻng hạt cà phê rang mộc trên bàn gỗ" sizes="(max-width: 900px) 100vw, 40vw" /></div>
      </div>
    </section>
  );
}
