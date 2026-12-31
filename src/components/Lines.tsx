import Link from "next/link";
import { fromPrice, type Category } from "@/data/products";
import { vnd } from "@/lib/format";
import Img, { type ImageName } from "./Img";
import { Arrow } from "./Icons";

const lines: { cat: Category; title: string; text: string; href: string; image: ImageName; alt: string; focus: string }[] = [
  { cat: "nhan", title: "Cà phê nhân", text: "Nhân xanh sàng S16, S18, qua trọng lượng, bắn màu và lựa tay từng mẻ.", href: "/san-pham?loai=nhan", image: "nhan-xanh", alt: "Khay nhân xanh cỡ hạt lớn, đã lựa đều màu", focus: "50% 40%" },
  { cat: "rang", title: "Cà phê rang mộc", text: "Năm mã đóng túi, từ 100% Robusta đến bản phối ba loại hạt.", href: "/san-pham?loai=rang", image: "khay-ram-dam", alt: "Đôi tay đeo găng nâng khay hạt vừa rang", focus: "50% 25%" },
  { cat: "bot", title: "Cà phê bột", text: "Xay từ chính hạt rang của xưởng, không trộn thêm gì vào bột.", href: "/san-pham?loai=bot", image: "bot-ca-phe", alt: "Muỗng cà phê bột trên nền hạt rang", focus: "48% 50%" },
];

export default function Lines() {
  return (
    <section className="section lines">
      <div className="wrap">
        <div className="lines__head">
          <h2 data-split>Ba dòng hàng, một xưởng làm ra</h2>
          <p className="lead" data-rise>Xưởng tự lo từ khâu sàng hạt đến mẻ rang. Bạn hỏi giá và đặt hàng với chính nơi làm ra cà phê.</p>
        </div>
        <div className="lines__grid">
          {lines.map((l) => (
            <Link key={l.title} href={l.href} className="line">
              <div className="line__media" data-unveil><Img name={l.image} alt={l.alt} sizes="(max-width: 760px) 100vw, 40vw" focus={l.focus} /></div>
              <h3>{l.title}<Arrow /></h3>
              <p>{l.text}</p>
              <p className="line__price">Giá sỉ từ <b>{vnd(fromPrice(l.cat))}</b>/kg</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
