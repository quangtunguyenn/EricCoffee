import { site } from "@/data/site";
import { Arrow, Phone, Pin } from "./Icons";
import TornEdge from "./TornEdge";

export default function Visit() {
  return (
    <section className="section visit">
      <TornEdge tone="cream" seed={83} />
      <div className="wrap visit__grid">
        <div>
          <h2 data-split>Đường đến xưởng</h2>
          <ul data-rise="children">
            <li><Pin /><div><b>Địa chỉ</b><p>{site.address}</p></div></li>
            <li><Phone /><div><b>Điện thoại và Zalo</b><p><a href={`tel:${site.phone}`}>{site.phoneLabel}</a></p></div></li>
          </ul>
          <p className="visit__note">Muốn ghé xưởng thì gọi trước để hẹn giờ và được chỉ đường tới tận nơi.</p>
          <a className="btn btn--line" href={site.map} target="_blank" rel="noreferrer">Mở Google Maps<Arrow /></a>
        </div>
        <iframe src={site.mapEmbed} title="Bản đồ khu vực Hòa Ninh, Di Linh, Lâm Đồng" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}
