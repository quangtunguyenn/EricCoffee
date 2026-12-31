import Link from "next/link";
import { articles } from "@/data/articles";
import ArticleCard from "./ArticleCard";
import { Arrow } from "./Icons";
import TornEdge from "./TornEdge";

export default function Articles() {
  return (
    <section className="section posts">
      <TornEdge tone="cream" seed={29} />
      <div className="wrap">
        <div className="shelf__head"><h2 data-split>Kiến thức trước khi mua</h2><Link className="btn btn--line" href="/kien-thuc">Đọc tất cả<Arrow /></Link></div>
        <div className="posts__grid" data-rise="children">{articles.map((a, i) => <ArticleCard key={a.slug} a={a} lead={i === 0} />)}</div>
      </div>
    </section>
  );
}
