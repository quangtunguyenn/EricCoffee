import type { Metadata } from "next";
import GalleryWall from "@/components/GalleryWall";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Thư viện ảnh", description: "Ảnh chụp tại rẫy cà phê, xưởng rang và những ngày đóng hàng của Eric Coffee ở Di Linh.", alternates: { canonical: "/thu-vien" } };

export default function GalleryPage() {
  return (
    <section className="page">
      <div className="wrap">
        <header className="page__head">
          <h1 className="enter">Một ngày ở xưởng, qua ảnh</h1>
          <p className="lead enter">Toàn bộ là ảnh của Eric Coffee. Ảnh mới được đăng thường xuyên trên <a className="textlink" href={site.facebook} target="_blank" rel="noreferrer">fanpage</a>.</p>
        </header>
        <GalleryWall />
      </div>
    </section>
  );
}
