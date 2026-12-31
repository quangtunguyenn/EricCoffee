import Link from "next/link";
import Img from "./Img";
import { Arrow } from "./Icons";

export default function About() {
  return (
    <section className="section about">
      <div className="wrap about__grid">
        <div className="about__pics">
          <div className="about__a" data-unveil><Img name="van-hanh-may" alt="Thợ rang lấy mẫu hạt từ máy rang của xưởng" sizes="(max-width: 900px) 78vw, 34vw" focus="50% 40%" /></div>
          <div className="about__b" data-drift="-70"><Img name="hai-qua-chin" alt="Người hái ôm cành cà phê chín đỏ giữa rẫy" sizes="(max-width: 900px) 44vw, 19vw" focus="50% 15%" /></div>
          <p className="script" aria-hidden>Nơi bắt đầu tất cả</p>
        </div>
        <div className="about__copy">
          <h2 data-split>Về chúng tôi, một xưởng rang giữa vùng cà phê Di Linh</h2>
          <div className="about__text" data-rise="children">
            <p>Eric Coffee đặt xưởng ở Thôn 10, Hòa Ninh, Di Linh. Vùng nguyên liệu ở ngay quanh xưởng. Hơn 5 năm làm nghề, chúng tôi bán cả nhân xanh cho xưởng rang khác lẫn cà phê đóng túi cho quán, đại lý và người uống ở nhà.</p>
            <p>Hạt vào xưởng được sàng theo cỡ, qua bắn màu rồi lựa lại bằng tay. Đạt rồi mới lên máy rang của chính mình. Mỗi mã phối thế nào đều ghi ra để bạn biết mình đang uống gì.</p>
          </div>
          <dl className="about__facts" data-rise="children">
            <div><dt><span data-count="75000">75.000</span></dt><dd>người theo dõi fanpage</dd></div>
            <div><dt>Hơn <span data-count="5">5</span></dt><dd>năm làm nghề cà phê</dd></div>
            <div><dt><span data-count="8">8</span></dt><dd>dòng hàng, từ nhân xanh đến bột</dd></div>
          </dl>
          <Link className="btn btn--line" href="/ve-chung-toi">Xem xưởng làm việc<Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
