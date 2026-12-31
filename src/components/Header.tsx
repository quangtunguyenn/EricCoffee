"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories, products } from "@/data/products";
import { nav, site } from "@/data/site";
import { setDrawer, useCart } from "@/lib/cart";
import { vnd } from "@/lib/format";
import Img from "./Img";
import Logo from "./Logo";
import { Arrow, Bag, Phone, Pin, Zalo } from "./Icons";

/** Bốn ô mua nhanh trong menu di động */
const shelves = categories.map((c) => {
  const list = products.filter((p) => p.category === c.id);
  return { ...c, thumb: list[0].thumb, from: Math.min(...list.map((p) => p.price)) };
});

export default function Header() {
  const path = usePathname();
  const count = Object.keys(useCart()).length;
  // Menu gắn với đường dẫn đang mở, nên chuyển trang là tự đóng
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;
  const [seen, setSeen] = useState(false); // ảnh trong menu chỉ tải khi menu được mở lần đầu
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    document.documentElement.classList.add("is-locked");
    window.addEventListener("keydown", onKey);
    return () => { document.documentElement.classList.remove("is-locked"); window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="topbar">
        <a href={site.map} target="_blank" rel="noreferrer"><Pin /><span><span className="topbar__more">Thôn 10, </span>{site.address.replace("Thôn 10, ", "")}</span></a>
        <p>Gửi mẫu cho xưởng rang và quán, giao sỉ toàn quốc</p>
        <a href={`tel:${site.phone}`}><Phone />{site.phoneLabel}</a>
      </div>
      <div className="header__bar">
        <Link href="/" className="header__logo" aria-label="Eric Coffee, về trang chủ"><Logo /></Link>
        <nav className="header__nav" aria-label="Menu chính">
          {nav.filter((n) => n.href !== "/bao-gia").map((n) => <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>{n.label}</Link>)}
        </nav>
        <button type="button" className="header__cart" aria-label={`Mở giỏ hàng, ${count} mặt hàng`} onClick={() => setDrawer(true)}><Bag /><span>Giỏ hàng</span>{count > 0 && <i className="badge" key={count}>{count}</i>}</button>
        <Link className="btn btn--solid header__cta" href="/bao-gia?nhu-cau=gia">Báo giá sỉ</Link>
        <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Đóng menu" : "Mở menu"} onClick={() => { setSeen(true); setOpenAt(open ? null : path); }}><i /><i /></button>
      </div>
      <div className="menu" id="menu" inert={!open} data-lenis-prevent>
        <ul className="menu__shop" aria-label="Mua nhanh">
          {shelves.map((c) => <li key={c.id}><Link href={`/san-pham?loai=${c.id}`} onClick={() => setOpenAt(null)}>{seen ? <Img name={c.thumb} alt="" sizes="60px" focus="50% 50%" /> : <i />}<span><b>{c.label}</b>từ {vnd(c.from)}</span></Link></li>)}
        </ul>
        <nav aria-label="Menu di động">
          {[{ href: "/", label: "Trang chủ" }, ...nav].map((n) => <Link key={n.href} href={n.href} aria-current={(n.href === "/" ? path === "/" : path.startsWith(n.href)) ? "page" : undefined} onClick={() => setOpenAt(null)}>{n.label}<Arrow /></Link>)}
        </nav>
        <div className="menu__contact">
          <a className="btn btn--caramel" href={`tel:${site.phone}`}><Phone />Gọi xưởng</a>
          <a className="btn btn--line btn--light" href={site.zalo} target="_blank" rel="noreferrer"><Zalo />Nhắn Zalo</a>
          <p><a href={site.map} target="_blank" rel="noreferrer"><Pin />{site.address}</a></p>
        </div>
      </div>
    </header>
  );
}
