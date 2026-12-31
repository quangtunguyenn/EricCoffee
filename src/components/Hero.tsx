"use client";
import Link from "next/link";
import { useRef } from "react";
import { useMotion } from "@/lib/motion";
import AddToCart from "./AddToCart";
import Img from "./Img";
import { Arrow } from "./Icons";
import Seal from "./Seal";

const facts = [
  ["75K", "người theo dõi fanpage"],
  ["5+ năm", "làm nghề cà phê"],
  ["S16, S18", "nhân sàng size, lựa màu"],
];

const cover = (type: string) => [480, 640, 828, 1080, 1284].map((w) => `/dau-trang/${w}.${type} ${w}w`).join(", ");
const coverSizes = "(max-width: 900px) 95vw, 54vw";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  // Phần mở màn chạy bằng CSS để không chờ JavaScript. Ở đây chỉ lo chuyển động theo cuộn.
  useMotion(root, ({ gsap }) => {
    const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero__photo img", { yPercent: 9, scale: 1.08, ease: "none", scrollTrigger: st });
    gsap.to(".hero__copy", { y: -70, ease: "none", scrollTrigger: st });
    gsap.to(".hero .seal__ring", { rotation: 200, ease: "none", transformOrigin: "50% 50%", scrollTrigger: st });
  });

  return (
    <section className="hero" ref={root}>
      <div className="hero__copy">
        <h1>
          <span className="hero__line"><span>Hạt sàng kỹ,</span></span>
          <span className="hero__line"><span>rang mộc</span></span>
          <span className="hero__line"><span><em>tại Di Linh.</em></span></span>
        </h1>
        <p className="lead hero__lead">Eric Coffee có xưởng và máy rang riêng ngay vùng nguyên liệu. Chúng tôi bán cà phê nhân, cà phê rang mộc, cà phê bột, gửi mẫu và giao sỉ toàn quốc.</p>
        <div className="hero__cta">
          <Link className="btn btn--caramel" href="/san-pham">Mua cà phê<Arrow /></Link>
          <Link className="btn btn--line" href="/bao-gia?nhu-cau=gia">Nhận báo giá sỉ</Link>
        </div>
        <dl className="hero__facts">{facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </div>
      <div className="hero__stage">
        <div className="hero__photo">
          {/* Ảnh đầu trang nén sẵn thành AVIF trong public/dau-trang, để lần mở đầu không phải chờ máy chủ xử lý ảnh */}
          <picture>
            <source type="image/avif" srcSet={cover("avif")} sizes={coverSizes} />
            <img src="/dau-trang/828.webp" srcSet={cover("webp")} sizes={coverSizes} width={1284} height={1926} fetchPriority="high" alt="Năm mã cà phê Eric Coffee trên bàn gỗ, phía sau là máy rang của xưởng" style={{ objectPosition: "50% 80%" }} />
          </picture>
        </div>
        <Seal />
        <div className="hero__offer">
          <div><Img name="goi-mau" alt="" sizes="110px" focus="40% 40%" /></div>
          <p><Link href="/san-pham/combo-dung-thu">Combo dùng thử 4 mã</Link><span><b>50.000đ</b>, tổng 200 g</span></p>
          <AddToCart slug="combo-dung-thu" name="Combo dùng thử" unit="combo" short />
        </div>
      </div>
    </section>
  );
}
