import { Suspense } from "react";
import { site } from "@/data/site";
import Faq from "./Faq";
import { Phone, Pin } from "./Icons";
import QuoteForm from "./QuoteForm";
import TornEdge from "./TornEdge";

export default function QuoteSection({ as: H = "h2", torn = true }: { as?: "h1" | "h2"; torn?: boolean }) {
  return (
    <section className="section quote" id="bao-gia">
      {torn && <TornEdge tone="kraft" seed={71} />}
      <div className="wrap quote__grid">
        <div className="quote__side">
          <H data-split>Đặt hàng, báo giá, xin mẫu</H>
          <p className="lead" data-rise>Điền phiếu, trang sẽ soạn sẵn tin nhắn để bạn gửi thẳng cho xưởng qua Zalo. Cần gấp thì gọi luôn.</p>
          <ul className="quote__contact" data-rise="children">
            <li><Phone /><a href={`tel:${site.phone}`}>{site.phoneLabel}</a></li>
            <li><Pin /><a href={site.map} target="_blank" rel="noreferrer">{site.address}</a></li>
          </ul>
          <Faq />
        </div>
        <div data-rise><Suspense fallback={<div className="slip slip--wait" />}><QuoteForm /></Suspense></div>
      </div>
    </section>
  );
}
