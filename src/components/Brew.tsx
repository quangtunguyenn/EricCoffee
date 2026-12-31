"use client";
import Link from "next/link";
import { useState } from "react";
import { brews } from "@/data/content";
import Img from "./Img";
import { Arrow } from "./Icons";

export default function Brew() {
  const [on, setOn] = useState(0);
  const b = brews[on];
  return (
    <section className="section brew">
      <div className="wrap brew__grid">
        <div className="brew__pics" data-unveil>{brews.map((x, i) => <div key={x.id} className={i === on ? "is-on" : ""} aria-hidden={i !== on}><Img name={x.image} alt={x.alt} sizes="(max-width: 900px) 100vw, 46vw" focus="50% 30%" /></div>)}</div>
        <div>
          <h2 data-split>Mua về rồi, pha sao cho ngon?</h2>
          <div className="tabs" role="group" aria-label="Chọn cách pha">{brews.map((x, i) => <button key={x.id} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{x.name}</button>)}</div>
          <div className="brew__recipe" key={b.id} aria-live="polite">
            <dl>{b.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <ol>{b.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            <Link className="btn btn--solid" href={`/san-pham/${b.slug}`}>{b.pick}<Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
