"use client";
import Link from "next/link";
import { useState } from "react";
import { audiences } from "@/data/content";
import Img from "./Img";
import { Arrow } from "./Icons";
import TornEdge from "./TornEdge";

export default function Audience() {
  const [on, setOn] = useState(0);
  return (
    <section className="section audience">
      <TornEdge tone="cream" seed={12} />
      <div className="wrap audience__grid">
        <div className="audience__media" data-unveil>
          {audiences.map((a, i) => <div key={a.title} className={i === on ? "is-on" : ""} aria-hidden={i !== on}><Img name={a.image} alt={a.alt} sizes="(max-width: 900px) 100vw, 44vw" focus={a.focus} /></div>)}
        </div>
        <div>
          <h2 data-split>Bạn lấy cà phê cho ai?</h2>
          <ul className="audience__list" data-rise="children">
            {audiences.map((a, i) => (
              <li key={a.title} className={i === on ? "is-on" : ""} onMouseEnter={() => setOn(i)}>
                <button type="button" aria-expanded={i === on} onClick={() => setOn(i)}>{a.title}<span>{a.picks}</span></button>
                <div className="audience__body"><p>{a.text}</p></div>
              </li>
            ))}
          </ul>
          <Link className="btn btn--caramel" href="/bao-gia?nhu-cau=mau">Xin gửi mẫu thử<Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
