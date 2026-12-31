"use client";
import Link from "next/link";
import { useRef } from "react";
import { site } from "@/data/site";
import { useMotion } from "@/lib/motion";
import Img, { type ImageName } from "./Img";
import { Arrow } from "./Icons";
import TornEdge from "./TornEdge";

const cols: [ImageName, string, string?][][] = [
  [["van-hanh-may", "Thợ rang lấy mẫu hạt từ máy rang"], ["kho-hang", "Thùng hàng chờ gửi trong xưởng", "wide"], ["canh-ca-phe", "Cành cà phê sai quả"], ["xa-hat", "Xả hạt từ nia xuống khay"]],
  [["dong-tay", "Hai tay nâng hạt vừa rang", "wide"], ["coc-giua-ray", "Cốc cà phê đen giữa rẫy"], ["bon-goi", "Bốn mã cà phê trên bàn gỗ"], ["dong-thung", "Xếp túi cà phê vào thùng"]],
  [["may-rang", "Máy rang đang xả mẻ"], ["dac-san-ban-go", "Mã Đặc Sản cạnh ly cà phê"], ["kho-rong", "Kiện hàng xếp kín xưởng", "wide"], ["tho-rang", "Thợ rang bên nia làm nguội"]],
  [["khay-ram-vua", "Khay hạt rang vừa"], ["boc-hang", "Anh em Eric Coffee xếp hàng lên xe"], ["loc-bot", "Bột cà phê và hạt rang", "wide"], ["kiem-hat", "Kiểm tra màu hạt sau khi rang"]],
];

export default function GalleryStrip() {
  const root = useRef<HTMLElement>(null);
  useMotion(root, ({ gsap, near }) => near([root.current!], () => {
    gsap.utils.toArray<HTMLElement>(".strip__col").forEach((c, i) => {
      gsap.fromTo(c, { yPercent: i % 2 ? -16 : 5 }, { yPercent: i % 2 ? 3 : -15, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 } });
    });
  }, 150));
  return (
    <section className="strip" ref={root}>
      <TornEdge tone="coal" seed={34} />
      <div className="wrap strip__head">
        <h2 data-split>Ảnh chụp tại rẫy và tại xưởng</h2>
        <div data-rise>
          <p>Khoảng 75.000 người đang theo dõi việc làm hàng mỗi ngày trên fanpage Eric Coffee.</p>
          <div className="strip__cta">
            <Link className="btn btn--caramel" href="/thu-vien">Mở thư viện ảnh<Arrow /></Link>
            <a className="btn btn--line btn--light" href={site.facebook} target="_blank" rel="noreferrer">Xem fanpage</a>
          </div>
        </div>
      </div>
      <div className="strip__window">
        {cols.map((c, i) => <div className="strip__col" key={i}>{c.map(([n, alt, w]) => <div className={`strip__cell ${w ?? ""}`} key={n}><Img name={n} alt={alt} sizes="(max-width: 760px) 50vw, 26vw" /></div>)}</div>)}
      </div>
    </section>
  );
}
