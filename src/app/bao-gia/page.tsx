import type { Metadata } from "next";
import QuoteSection from "@/components/QuoteSection";
import Visit from "@/components/Visit";

export const metadata: Metadata = { title: "Đặt hàng, báo giá sỉ", description: "Đặt hàng, nhận báo giá sỉ cà phê nhân, rang mộc, cà phê bột và xin gửi mẫu từ xưởng Eric Coffee, Di Linh.", alternates: { canonical: "/bao-gia" } };

export default function QuotePage() {
  return <><div className="quote-page"><QuoteSection as="h1" torn={false} /></div><Visit /></>;
}
