import type { Metadata } from "next";
import { Suspense } from "react";
import Catalogue from "@/components/Catalogue";
import OrderSteps from "@/components/OrderSteps";
import { priceDate } from "@/data/products";

export const metadata: Metadata = { title: "Sản phẩm", description: "Cà phê nhân xanh S16, S18, năm mã cà phê rang mộc và cà phê bột nguyên chất của Eric Coffee.", alternates: { canonical: "/san-pham" } };

export default function ProductsPage() {
  return (
    <section className="page">
      <div className="wrap">
        <header className="page__head">
          <h1 data-split>Cà phê của xưởng</h1>
          <p className="lead" data-rise>Giá tham khảo tháng {priceDate}, chưa gồm phí giao. Đủ khối lượng sỉ thì giỏ hàng tự đổi sang giá sỉ.</p>
        </header>
        <Suspense fallback={<div className="grid" style={{ minHeight: "100vh" }} />}><Catalogue /></Suspense>
        <h2 className="prices__sub">Đặt hàng thế nào</h2>
        <OrderSteps />
      </div>
    </section>
  );
}
