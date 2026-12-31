import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blend from "@/components/Blend";
import BuyBox from "@/components/BuyBox";
import { Phone } from "@/components/Icons";
import Img from "@/components/Img";
import OrderSteps from "@/components/OrderSteps";
import ProductCard from "@/components/ProductCard";
import { categories, getProduct, priceDate, products } from "@/data/products";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.full, description: p.summary, alternates: { canonical: `/san-pham/${p.slug}` }, openGraph: { title: p.full, description: p.summary, images: [`/images/${p.image}.jpg`] } } : {};
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.id === p.category)!;
  const related = [...products.filter((o) => o.category === p.category), ...products.filter((o) => o.category !== p.category)].filter((o) => o.slug !== p.slug).slice(0, 4);
  return (
    <>
      <section className="page">
        <div className="wrap">
          <nav className="crumbs" aria-label="Đường dẫn"><Link href="/san-pham">Sản phẩm</Link><Link href={`/san-pham?loai=${cat.id}`}>{cat.label}</Link></nav>
          <div className="detail" style={{ "--tone": p.tone } as React.CSSProperties}>
            <div className="detail__media">
              <div className={`detail__main ${p.category === "rang" ? "is-tall" : ""}`} data-unveil><Img name={p.image} alt={p.alt} sizes="(max-width: 900px) 100vw, 46vw" focus={p.focus ?? (p.category === "rang" ? "50% 6%" : "50% 40%")} preload /></div>
              <div className="detail__thumbs" data-rise="children">{p.gallery.map((g) => <div key={g.image}><Img name={g.image} alt={g.alt} sizes="(max-width: 900px) 50vw, 23vw" /></div>)}</div>
            </div>
            <div className="detail__copy">
              <h1 data-split>{p.full}</h1>
              <p className="lead">{p.summary}</p>
              <Blend blend={p.blend} />
              <BuyBox p={p} />
              <p className="buy__note">Giá tham khảo tháng {priceDate}, chưa gồm phí giao. <a className="textlink" href={`tel:${site.phone}`}><Phone />Gọi hỏi giá hôm nay</a></p>
              <p>{p.body}</p>
              <dl className="specs">{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          </div>
          <h2 className="prices__sub">Đặt hàng thế nào</h2>
          <OrderSteps />
        </div>
      </section>
      <section className="section related">
        <div className="wrap"><h2 data-split>Xem thêm từ xưởng</h2><div className="grid" data-rise="children">{related.map((o) => <ProductCard key={o.slug} p={o} sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw" />)}</div></div>
      </section>
    </>
  );
}
