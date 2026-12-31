import Link from "next/link";
import { products } from "@/data/products";
import { nav, site } from "@/data/site";
import Logo from "./Logo";
import TornEdge from "./TornEdge";

export default function Footer() {
  return (
    <footer className="footer">
      <TornEdge tone="coal" seed={91} />
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Logo />
          <p className="script">{site.tagline}</p>
        </div>
        <div>
          <h2>Liên hệ</h2>
          <p>{site.address}</p>
          <p><a href={`tel:${site.phone}`}>{site.phoneLabel}</a></p>
          <p><a href={site.map} target="_blank" rel="noreferrer">Xem khu vực trên bản đồ</a></p>
        </div>
        <div>
          <h2>Sản phẩm</h2>
          <ul>{products.map((p) => <li key={p.slug}><Link href={`/san-pham/${p.slug}`}>{p.name}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Liên kết</h2>
          <ul>
            {nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
            <li><a href={site.facebook} target="_blank" rel="noreferrer">Fanpage</a></li>
            <li><a href={site.zalo} target="_blank" rel="noreferrer">Zalo</a></li>
          </ul>
        </div>
      </div>
      <p className="wrap footer__legal">© {new Date().getFullYear()} Eric Coffee. Cà phê Di Linh, Lâm Đồng.</p>
    </footer>
  );
}
