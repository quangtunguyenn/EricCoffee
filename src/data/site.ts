/** Tên miền: ưu tiên biến tự đặt, sau đó tới tên miền Vercel tự cấp khi build */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Eric Coffee",
  url: process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000"),
  tagline: "Nơi bắt đầu tất cả",
  phone: "0912548922",
  phoneLabel: "0912 548 922",
  phoneIntl: "+84912548922",
  zalo: "https://zalo.me/0912548922",
  facebook: "https://www.facebook.com/profile.php?id=100067122606120",
  messenger: "https://m.me/100067122606120",
  address: "Thôn 10, Hòa Ninh, Di Linh, Lâm Đồng",
  mapEmbed: "https://maps.google.com/maps?z=13&output=embed&q=" + encodeURIComponent("Hòa Ninh, Di Linh, Lâm Đồng"),
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Hòa Ninh, Di Linh, Lâm Đồng"),
} as const;

export const nav = [
  { href: "/san-pham", label: "Sản phẩm" },
  { href: "/ve-chung-toi", label: "Về chúng tôi" },
  { href: "/kien-thuc", label: "Kiến thức" },
  { href: "/thu-vien", label: "Thư viện" },
  { href: "/bao-gia", label: "Báo giá sỉ" },
] as const;
