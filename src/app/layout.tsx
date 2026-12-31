import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import CartDrawer from "@/components/CartDrawer";
import FloatingContact from "@/components/FloatingContact";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/data/site";
import "@/styles/base.css";
import "@/styles/chrome.css";
import "@/styles/home.css";
import "@/styles/pages.css";
import "@/styles/shop.css";

// Font tự lưu, đã lược còn chữ Việt và Latin (src/fonts). Newsreader giữ trục nét theo cỡ chữ, độ đậm cố định 500.
const display = localFont({ src: [{ path: "../fonts/newsreader-500.woff2", weight: "500", style: "normal" }, { path: "../fonts/newsreader-500-nghieng.woff2", weight: "500", style: "italic" }], variable: "--font-display", display: "swap", adjustFontFallback: "Times New Roman" });
const body = localFont({ src: [{ path: "../fonts/be-vietnam-pro-400.woff2", weight: "400" }, { path: "../fonts/be-vietnam-pro-500.woff2", weight: "500" }, { path: "../fonts/be-vietnam-pro-600.woff2", weight: "600" }], variable: "--font-body", display: "swap", preload: false });
const script = localFont({ src: "../fonts/ephesis-400.woff2", variable: "--font-script", display: "swap", preload: false, adjustFontFallback: false });

const description = "Cà phê nhân S16, S18 lựa màu kỹ, cà phê rang mộc nguyên chất và cà phê bột từ xưởng rang Eric Coffee ở Di Linh, Lâm Đồng. Gửi mẫu, giao sỉ toàn quốc.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Eric Coffee | Cà phê nhân và rang mộc Di Linh", template: "%s | Eric Coffee" },
  description,
  openGraph: { type: "website", locale: "vi_VN", siteName: site.name, title: "Eric Coffee | Cà phê nhân và rang mộc Di Linh", description, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "16x16 32x32 48x48" }, { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" }, { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { themeColor: "#F5EFE6" };

const business = {
  "@context": "https://schema.org", "@type": "Store", name: site.name, description, url: site.url,
  image: `${site.url}/og.jpg`, logo: `${site.url}/icon-512.png`, telephone: site.phoneIntl, sameAs: [site.facebook],
  address: { "@type": "PostalAddress", streetAddress: "Thôn 10, Hòa Ninh, Di Linh", addressRegion: "Lâm Đồng", addressCountry: "VN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${display.variable} ${body.variable} ${script.variable}`}>
      <body>
        <a className="skip" href="#noi-dung">Tới nội dung chính</a>
        <SmoothScroll />
        <Header />
        <div id="noi-dung">{children}</div>
        <FloatingContact />
        <CartDrawer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </body>
    </html>
  );
}
