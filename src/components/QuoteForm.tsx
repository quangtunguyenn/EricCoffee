"use client";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { cartLines, cartTotal, setQty, useCart } from "@/lib/cart";
import { vnd } from "@/lib/format";
import CartLines from "./CartLines";
import { Arrow, Check, Phone } from "./Icons";

const needs = [["dat", "Đặt hàng"], ["gia", "Báo giá sỉ"], ["mau", "Gửi mẫu"]] as const;
type Need = (typeof needs)[number][0];
const wish: Record<Need, string> = { dat: "đặt hàng", gia: "nhận báo giá sỉ", mau: "xin gửi mẫu" };
const roles = ["Xưởng rang", "Quán cà phê", "Đại lý", "Mua lẻ"];
const amounts = ["Chưa rõ", "Dưới 10 kg", "10 đến 50 kg", "50 đến 200 kg", "Trên 200 kg"];
type Errors = Partial<Record<"name" | "phone" | "cart", string>>;

export default function QuoteForm() {
  const cart = useCart();
  const lines = cartLines(cart);
  const asked = useSearchParams().get("nhu-cau");
  const [picked, setPicked] = useState<Need | null>(null);
  // Chưa bấm chọn thì đoán theo liên kết dẫn tới và theo giỏ hàng
  const need: Need = picked ?? needs.find(([id]) => id === asked)?.[0] ?? (lines.length ? "dat" : "gia");
  const [errors, setErrors] = useState<Errors>({});
  const [note, setNote] = useState<{ text: string; copied: boolean } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const phone = get("phone").replace(/[\s.\-()]/g, "");
    const errs: Errors = {};
    if (need === "dat" && !lines.length) errs.cart = "Chọn ít nhất một sản phẩm để đặt hàng.";
    if (get("name").length < 2) errs.name = "Bạn điền giúp tên để xưởng tiện xưng hô.";
    if (!/^(\+?84|0)\d{9}$/.test(phone)) errs.phone = "Số điện thoại cần đủ 10 số, ví dụ 0912 345 678.";
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      form.current?.querySelector<HTMLInputElement>(first === "cart" ? ".chips input[type=checkbox]" : `[name="${first}"]`)?.focus();
      return;
    }
    const order = need === "dat"
      ? ["Đơn hàng:", ...lines.map((l) => `- ${l.p.full}: ${l.qty} ${l.p.unit} x ${vnd(l.unit)} = ${vnd(l.total)}`), `Tạm tính: ${vnd(cartTotal(cart))} (giá trên web, chưa gồm phí giao)`]
      : [`Sản phẩm: ${lines.map((l) => l.p.full).join(", ") || "nhờ xưởng tư vấn"}`, need === "gia" && `Số lượng dự kiến: ${get("amount")}`];
    const text = [
      `Chào Eric Coffee, tôi muốn ${wish[need]}.`,
      `Tên: ${get("name")}`, `SĐT/Zalo: ${phone}`, get("role") && `Tôi là: ${get("role")}`,
      ...order,
      get("place") && `Nơi nhận: ${get("place")}`, get("message") && `Ghi chú: ${get("message")}`,
    ].filter(Boolean).join("\n");
    let copied = true;
    try { await navigator.clipboard.writeText(text); } catch { copied = false; }
    setNote({ text, copied });
    requestAnimationFrame(() => done.current?.focus());
  };

  return (
    <div className="slip">
      <div className="slip__top"><span className="logo" aria-hidden /><h3>{need === "dat" ? "Phiếu đặt hàng" : need === "gia" ? "Phiếu báo giá sỉ" : "Phiếu xin mẫu"}</h3></div>
      {note && (
        <div className="slip__done" ref={done} tabIndex={-1} role="status">
          <h4><Check />Phiếu đã soạn xong</h4>
          <p>{note.copied ? "Nội dung đã được sao chép. Mở Zalo, dán vào khung chat rồi gửi cho xưởng." : "Bạn chép nội dung dưới đây, mở Zalo rồi gửi cho xưởng."}</p>
          <pre>{note.text}</pre>
          <div className="slip__actions">
            <a className="btn btn--caramel" href={site.zalo} target="_blank" rel="noreferrer">Mở Zalo để gửi<Arrow /></a>
            <a className="btn btn--line" href={`tel:${site.phone}`}><Phone />Gọi {site.phoneLabel}</a>
            <button type="button" className="textlink" onClick={() => setNote(null)}>Sửa lại phiếu</button>
          </div>
        </div>
      )}
      <form ref={form} onSubmit={submit} noValidate hidden={!!note}>
        <fieldset className="seg"><legend>Bạn cần</legend>
          {needs.map(([id, label]) => <label key={id}><input type="radio" name="need" value={id} checked={need === id} onChange={() => { setPicked(id); setErrors({}); }} /><span>{label}</span></label>)}
        </fieldset>
        <fieldset className="chips"><legend>{need === "dat" ? "Chọn sản phẩm" : "Sản phẩm quan tâm"}</legend>
          {products.map((p) => <label key={p.slug}><input type="checkbox" checked={!!cart[p.slug]} onChange={() => setQty(p.slug, cart[p.slug] ? 0 : 1)} aria-describedby="err-cart" /><span>{p.name}</span></label>)}
          <small id="err-cart" className="slip__err">{lines.length ? "" : errors.cart}</small>
        </fieldset>
        {need === "dat" && lines.length > 0 && (
          <div className="slip__order">
            <CartLines />
            <p className="total"><span>Tạm tính, chưa gồm phí giao</span><strong>{vnd(cartTotal(cart))}</strong></p>
          </div>
        )}
        <div className="slip__two">
          <label className="field">Họ tên<input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="err-name" /><small id="err-name">{errors.name}</small></label>
          <label className="field">Số điện thoại hoặc Zalo<input name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby="err-phone" /><small id="err-phone">{errors.phone}</small></label>
        </div>
        <fieldset className="chips"><legend>Bạn là</legend>
          {roles.map((r) => <label key={r}><input type="radio" name="role" value={r} /><span>{r}</span></label>)}
        </fieldset>
        <div className={need === "gia" ? "slip__two" : undefined}>
          {need === "gia" && <label className="field">Số lượng dự kiến<select name="amount">{amounts.map((a) => <option key={a}>{a}</option>)}</select></label>}
          <label className="field">{need === "gia" ? "Tỉnh, thành nhận hàng" : "Địa chỉ nhận hàng"}<input name="place" autoComplete="street-address" /></label>
        </div>
        <label className="field">Ghi chú<textarea name="message" rows={2} placeholder="Ví dụ: pha phin, cần xay sẵn, cần giao trước cuối tuần" /></label>
        <div className="consent">
          <label><input type="checkbox" name="consent" /><span className="consent__box"><Check /></span>Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư</label>
          <button type="button" className="consent__link">Điều khoản và chính sách riêng tư</button>
        </div>
        <button type="submit" className="btn btn--caramel slip__submit">Soạn phiếu gửi Zalo<Arrow /></button>
      </form>
    </div>
  );
}
