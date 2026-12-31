import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { products } from "@/data/products";
import { nav, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), ...products.map((p) => `/san-pham/${p.slug}`), ...articles.map((a) => `/kien-thuc/${a.slug}`)].map((p) => ({ url: site.url + p }));
}
