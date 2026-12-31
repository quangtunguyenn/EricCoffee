import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import Img from "@/components/Img";
import ProductCard from "@/components/ProductCard";
import { articles, getArticle } from "@/data/articles";
import { getProduct } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { title: a.title, description: a.excerpt, alternates: { canonical: `/kien-thuc/${a.slug}` }, openGraph: { type: "article", title: a.title, description: a.excerpt, images: [`/images/${a.image}.jpg`] } } : {};
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  return (
    <>
      <article className="page read">
        <div className="wrap read__top">
          <div>
            <nav className="crumbs" aria-label="Đường dẫn"><Link href="/kien-thuc">Kiến thức</Link><Link href="/kien-thuc">{a.topic}</Link></nav>
            <h1 className="enter">{a.title}</h1>
            <p className="lead">{a.excerpt}</p>
          </div>
          <div className="read__pic" data-unveil><Img name={a.image} alt={a.alt} sizes="(max-width: 900px) 100vw, 48vw" focus={a.focus} preload /></div>
        </div>
        <div className="wrap read__grid">
          <div className="read__body">{a.body.map((s) => <section key={s.h}><h2>{s.h}</h2>{s.p.map((t) => <p key={t}>{t}</p>)}</section>)}</div>
          <aside><h2>Nhắc đến trong bài</h2><div className="read__goods">{a.related.map((s) => getProduct(s)!).map((p) => <ProductCard key={p.slug} p={p} sizes="(max-width: 900px) 50vw, 18vw" />)}</div></aside>
        </div>
      </article>
      <section className="section related"><div className="wrap"><h2 data-split>Đọc tiếp</h2><div className="read__more" data-rise="children">{articles.filter((o) => o !== a).map((o) => <ArticleCard key={o.slug} a={o} />)}</div></div></section>
    </>
  );
}
