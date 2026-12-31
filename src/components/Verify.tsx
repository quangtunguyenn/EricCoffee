"use client";
import Link from "next/link";
import { useRef } from "react";
import { site } from "@/data/site";
import { useMotion } from "@/lib/motion";
import Img from "./Img";
import { Arrow } from "./Icons";

const ways = [
  { title: "Nếm thử trước", text: "Combo 4 mã, tổng 200 g, giá 50.000đ. Hợp vị rồi hãy đặt nhiều.", cta: "Xem combo", href: "/san-pham/combo-dung-thu" },
  { title: "Xem xưởng làm hàng", text: "Fanpage có ảnh máy rang, kho và những chuyến hàng của xưởng.", cta: "Mở fanpage", href: site.facebook },
  { title: "Gọi thẳng cho xưởng", text: "Hỏi về lô hạt, độ rang, cách giao. Gọi hoặc nhắn Zalo đều được.", cta: site.phoneLabel, href: `tel:${site.phone}` },
  { title: "Đọc nhãn trên túi", text: "Loại hạt in ngay trên bao bì. Nhận hàng, bạn đối chiếu được với trang này.", cta: "Xem từng mã", href: "/san-pham?loai=rang" },
];

/** Ảnh kho hàng mở rộng ra hết màn hình theo tay cuộn, rồi tới bốn cách tự kiểm chứng. */
export default function Verify() {
  const root = useRef<HTMLElement>(null);
  useMotion(root, ({ gsap, ScrollTrigger, near }) => near([root.current!], () => {
    const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } })
      .fromTo(".verify__photo img", { scale: 1.18 }, { scale: 1, duration: 100 }, 0)
      .fromTo(".verify__photo", { clipPath: "inset(14% 16% 10% 16% round 0px 160px 0px 0px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", duration: 75 }, 20);
    // Ảnh chỉ mở ra, không khép lại khi cuộn ngược. Về trạng thái đầu lúc cả phần này đã ở dưới màn hình.
    let best = 0;
    const open = (s: { progress: number }) => { if (s.progress > best) { best = s.progress; gsap.to(tl, { progress: best, duration: 0.5, overwrite: true }); } };
    ScrollTrigger.create({
      trigger: root.current, start: "top bottom", end: "top top", onUpdate: open, onRefresh: open,
      onLeaveBack: () => { best = 0; gsap.killTweensOf(tl); tl.progress(0); },
    });
  }, 150));
  return (
    <section className="verify" ref={root}>
      <div className="verify__photo">
        <Img name="kho-hang" alt="Thùng cà phê xếp trong xưởng Eric Coffee, chờ gửi đi" sizes="100vw" focus="50% 30%" />
        <h2 className="wrap" data-split>Đừng vội tin, hãy tự kiểm chứng</h2>
      </div>
      <ul className="wrap verify__ways" data-rise="children">
        {ways.map((w) => (
          <li key={w.title}><h3>{w.title}</h3><p>{w.text}</p>
            {w.href.startsWith("/") ? <Link href={w.href}>{w.cta}<Arrow /></Link> : <a href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{w.cta}<Arrow /></a>}
          </li>
        ))}
      </ul>
    </section>
  );
}
