import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import Brew from "@/components/Brew";
import Compare from "@/components/Compare";
import { articles } from "@/data/articles";

export const metadata: Metadata = { title: "Kiến thức cà phê", description: "Cỡ hạt S16, S18, cách nhận biết cà phê rang mộc, chọn mã cho quán, bảo quản và pha cà phê.", alternates: { canonical: "/kien-thuc" } };

export default function ArticlesPage() {
  return (
    <>
      <section className="page">
        <div className="wrap">
          <header className="page__head"><h1 className="enter">Kiến thức cà phê</h1><p className="lead enter">Những điều khách hay hỏi xưởng trước khi mua, viết ngắn để bạn đọc xong là dùng được.</p></header>
          <h2 className="sr">Bài viết</h2>
          <div className="posts__grid" data-rise="children">{articles.map((a, i) => <ArticleCard key={a.slug} a={a} lead={i === 0} preload={i === 0} />)}</div>
        </div>
      </section>
      <Brew />
      <Compare />
    </>
  );
}
