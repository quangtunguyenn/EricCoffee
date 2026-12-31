"use client";
import { useRef } from "react";
import { orderSteps } from "@/data/content";
import { getProduct } from "@/data/products";
import { vnd } from "@/lib/format";
import { useMotion } from "@/lib/motion";
import { Bean, Zalo } from "./Icons";
import Img from "./Img";
import Logo from "./Logo";

const sample = [["ma-2", 2], ["ma-dac-san", 1]] as const;
const lines = sample.map(([slug, qty]) => { const p = getProduct(slug)!; return { p, qty, sum: p.price * qty }; });
const total = vnd(lines.reduce((s, l) => s + l.sum, 0));

/** Bốn cảnh nhỏ kể một đơn mẫu đi từ giỏ hàng tới lúc lên xe. Chỉ để minh họa, phần chữ bên dưới đã nói đủ ý. */
const scenes = [
  <div className="order__cart" key="cart">
    <p>Giỏ hàng<i className="badge">{lines.length}</i></p>
    {lines.map(({ p, qty, sum }) => <div key={p.slug} data-pop><Img name={p.thumb} alt="" sizes="56px" focus="50% 50%" /><span><b>{p.name}</b>{qty} kg</span><em>{vnd(sum)}</em></div>)}
    <p data-pop>Tạm tính<strong>{total}</strong></p>
  </div>,
  <div className="order__chat" key="chat">
    <p><Zalo />Eric Coffee</p>
    <div data-pop>Chào Eric Coffee, tôi muốn đặt:<br />{lines.map(({ p, qty }) => <span key={p.slug}>{p.name}, {qty} kg<br /></span>)}Tạm tính {total}</div>
    <small data-pop>Đã gửi</small>
  </div>,
  <div className="order__shot" key="reply">
    <Img name="xuc-dong-goi" alt="" sizes="(max-width: 1100px) 78vw, 24vw" focus="40% 20%" />
    <div className="order__reply" data-pop><span><Logo /></span><p>Xưởng nhận đơn rồi nhé. Phí giao và ngày gửi như sau…</p></div>
  </div>,
  <div className="order__shot" key="ship">
    <Img name="xe-ban-tai" alt="" sizes="(max-width: 1100px) 78vw, 24vw" focus="50% 62%" />
    <dl className="order__label" data-pop><div><dt>Từ</dt><dd>Xưởng Eric Coffee, Di Linh</dd></div><div><dt>Đến</dt><dd>Địa chỉ của bạn</dd></div></dl>
  </div>,
];

export default function OrderSteps() {
  const root = useRef<HTMLOListElement>(null);

  useMotion(root, ({ gsap, near }) => near([root.current!], () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 78%", once: true } });
    gsap.utils.toArray<HTMLElement>(".order__step").forEach((li, i) => {
      const at = i * 0.38, q = gsap.utils.selector(li);
      tl.from(q(".order__pic"), { clipPath: "inset(100% 0% 0% 0%)", duration: 0.95, ease: "power4.out", clearProps: "clipPath" }, at)
        .from(q(".order__rail b, h3, .order__text"), { y: 22, autoAlpha: 0, duration: 0.7, stagger: 0.06, clearProps: "all" }, at + 0.15)
        .from(q("[data-pop]"), { y: 18, scale: 0.94, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "back.out(1.6)", clearProps: "all" }, at + 0.4);
      if (q(".order__line").length) tl
        .from(q(".order__line svg"), { clipPath: "inset(-20px 100% -20px 0%)", duration: 0.75, ease: "power1.inOut", clearProps: "clipPath" }, at + 0.3)
        .fromTo(q(".order__line i"), { left: "0%", rotation: 0 }, { left: "100%", rotation: 300, duration: 0.75, ease: "power1.inOut" }, at + 0.3)
        .to(q(".order__line i"), { autoAlpha: 0, scale: 0.4, duration: 0.25 }, at + 1);
    });
  }));

  return (
    <ol className="order" ref={root}>
      {orderSteps.map(([t, d], i) => (
        <li className="order__step" key={t}>
          <div className="order__pic" aria-hidden>{scenes[i]}</div>
          <div className="order__rail" aria-hidden>
            <b>{i + 1}</b>
            {i < orderSteps.length - 1 && <span className="order__line"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M2 15C40-6 70 36 104 15S168-2 198 15" /></svg><i><Bean /></i></span>}
          </div>
          <h3>{t}</h3>
          <p className="order__text">{d}</p>
        </li>
      ))}
    </ol>
  );
}
