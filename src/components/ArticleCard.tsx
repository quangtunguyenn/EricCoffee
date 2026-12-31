import Link from "next/link";
import type { Article } from "@/data/articles";
import Img from "./Img";

export default function ArticleCard({ a, lead, preload }: { a: Article; lead?: boolean; preload?: boolean }) {
  return (
    <Link href={`/kien-thuc/${a.slug}`} className={`post ${lead ? "post--lead" : ""}`}>
      <div className="post__pic"><Img name={a.image} alt={a.alt} sizes={lead ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 40vw, 18vw"} focus={a.focus} preload={preload} /></div>
      <div><span>{a.topic}</span><h3>{a.title}</h3><p>{a.excerpt}</p></div>
    </Link>
  );
}
