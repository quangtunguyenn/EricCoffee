import { reasons as r } from "@/data/content";
import { site } from "@/data/site";
import Img from "./Img";
import { Arrow } from "./Icons";
import TornEdge from "./TornEdge";

const Text = ({ of: o }: { of: { title: string; text: string } }) => <div className="why__text"><h3>{o.title}</h3><p>{o.text}</p></div>;

export default function Reasons() {
  return (
    <section className="section why">
      <TornEdge tone="kraft" seed={18} />
      <div className="wrap">
        <div className="why__head"><h2 data-split>Vì sao chọn Eric Coffee</h2><p className="lead" data-rise>Bảy điều dưới đây đều nhìn thấy được, hỏi được, và thử được trước khi bạn trả tiền cho một lô lớn.</p></div>
        <div className="why__grid" data-rise="children">
          <article className="why__photo why__origin"><Img name="canh-ca-phe" alt="Cành cà phê sai quả ở Di Linh" sizes="(max-width: 760px) 100vw, 48vw" /><Text of={r.origin} /></article>
          <article className="why__label"><div><Img name="tui-do-sen-da" alt="Túi Eric Coffee có in danh sách mã và ô đánh dấu loại hạt" sizes="(max-width: 760px) 100vw, 25vw" focus="50% 40%" /></div><Text of={r.label} /></article>
          <article className="why__years"><strong><span data-count="5">5</span>+</strong><p>{r.years}</p></article>
          <article className="why__sieve"><div aria-hidden>{["S18", "S16"].map((s) => <p key={s}><b>{s}</b>{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</p>)}</div><Text of={r.sieve} /></article>
          <a className="why__fans" href={site.facebook} target="_blank" rel="noreferrer"><strong><span data-count="75">75</span>K</strong><p>{r.fans}<Arrow /></p></a>
          <article className="why__photo why__hand"><Img name="kiem-hat" alt="Thợ rang đeo găng kiểm tra khay hạt" sizes="(max-width: 760px) 100vw, 25vw" focus="50% 25%" /><Text of={r.hand} /></article>
          <article className="why__photo why__machine"><Img name="may-rang-goc-rong" alt="Máy rang của xưởng Eric Coffee" sizes="(max-width: 760px) 100vw, 48vw" focus="50% 20%" /><Text of={r.machine} /></article>
        </div>
      </div>
    </section>
  );
}
