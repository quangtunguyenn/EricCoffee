import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Chỉ dùng WebP: nén nhanh hơn AVIF nhiều, khách đầu tiên không phải chờ ảnh
    formats: ["image/webp"],
    qualities: [75],
    deviceSizes: [420, 640, 828, 1080, 1280, 1536, 2048],
    minimumCacheTTL: 2678400,
  },
  poweredByHeader: false,
  redirects: async () => [{ source: "/xuong-rang", destination: "/ve-chung-toi", permanent: true }],
};

export default nextConfig;
