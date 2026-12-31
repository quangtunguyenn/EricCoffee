"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { getProduct } from "@/data/products";
import { cartTotal, clearAdded, setDrawer, useAdded, useCart, useDrawer } from "@/lib/cart";
import { vnd } from "@/lib/format";
import AddToCart from "./AddToCart";
import CartLines from "./CartLines";
import { Arrow, Check, Close } from "./Icons";

export default function CartDrawer() {
  const ref = useRef<HTMLDialogElement>(null);
  const cart = useCart(), open = useDrawer(), added = useAdded();
  const empty = Object.keys(cart).length === 0;
  const close = () => setDrawer(false);

  useEffect(() => {
    const d = ref.current!;
    if (!open) { if (d.open) d.close(); return; }
    d.showModal();
    document.documentElement.classList.add("is-locked");
    return () => document.documentElement.classList.remove("is-locked");
  }, [open]);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(clearAdded, 3600);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <>
      <dialog className="drawer" ref={ref} aria-label="Giỏ hàng" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="drawer__body" data-lenis-prevent>
          <header><h2>Giỏ hàng</h2><button type="button" aria-label="Đóng giỏ hàng" onClick={close}><Close /></button></header>
          {empty ? (
            <div className="drawer__empty">
              <p>Giỏ đang trống. Chưa biết chọn mã nào thì thử combo 4 mã trước.</p>
              <AddToCart slug="combo-dung-thu" name="Combo dùng thử" unit="combo" />
              <Link className="btn btn--line" href="/san-pham" onClick={close}>Xem tất cả sản phẩm<Arrow /></Link>
            </div>
          ) : (
            <>
              <CartLines />
              <footer>
                <p className="total"><span>Tạm tính</span><strong>{vnd(cartTotal(cart))}</strong></p>
                <p>Chưa gồm phí giao. Xưởng xác nhận giá trước khi đóng hàng.</p>
                <Link className="btn btn--caramel" href="/bao-gia" onClick={close}>Tiếp tục đặt hàng<Arrow /></Link>
              </footer>
            </>
          )}
        </div>
      </dialog>
      <div className={`toast ${added && !open ? "is-on" : ""}`} role="status">
        {added && <><Check /><span>Đã thêm {getProduct(added.slug)?.name}</span><button type="button" onClick={() => setDrawer(true)}>Xem giỏ</button></>}
      </div>
    </>
  );
}
