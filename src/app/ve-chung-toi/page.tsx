import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import Img from "@/components/Img";
import Process from "@/components/Process";
import Seal from "@/components/Seal";
import TornEdge from "@/components/TornEdge";
import Verify from "@/components/Verify";
import Visit from "@/components/Visit";

export const metadata: Metadata = { title: "Về chúng tôi", description: "Xưởng rang Eric Coffee ở Di Linh, Lâm Đồng: máy rang riêng, hạt sàng size và lựa tay từng mẻ.", alternates: { canonical: "/ve-chung-toi" } };

export default function AboutPage() {
  return (
    <>
      <section className="page story">
        <div className="wrap story__top">
          <div className="story__copy">
            <h1 className="enter">Về chúng tôi</h1>
            <p className="lead enter">Eric Coffee đặt xưởng tại Hòa Ninh, Di Linh. Hơn 5 năm làm nghề, chúng tôi vẫn giữ một cách làm: hạt phải đạt cỡ, đều màu, rồi mới vào máy rang.</p>
            <p data-rise>Xưởng bán nhân xanh cho các xưởng rang khác, và rang, đóng túi cho quán, đại lý, người uống ở nhà. Dù lấy một ký hay cả lô, bạn đều làm việc với chính nơi sàng hạt và rang mẻ đó.</p>
            <dl className="about__facts" data-rise="children">
              <div><dt><span data-count="75000">75.000</span></dt><dd>người theo dõi fanpage</dd></div>
              <div><dt>Hơn <span data-count="5">5</span></dt><dd>năm làm nghề cà phê</dd></div>
              <div><dt>S16, S18</dt><dd>nhân sàng riêng từng cỡ</dd></div>
            </dl>
            <Link className="btn btn--caramel" href="/bao-gia">Nhận báo giá sỉ<Arrow /></Link>
          </div>
          <div className="story__pics">
            <div className="story__a" data-unveil><Img name="van-hanh-may" alt="Thợ rang lấy mẫu hạt từ máy rang của xưởng" sizes="(max-width: 900px) 60vw, 32vw" focus="50% 45%" preload /></div>
            <div className="story__b" data-unveil><Img name="canh-ca-phe" alt="Cành cà phê sai quả ở Di Linh" sizes="(max-width: 900px) 40vw, 22vw" /></div>
            <Seal />
          </div>
        </div>
      </section>
      <Process />
      <section className="section craft">
        <TornEdge tone="cream" seed={44} />
        <div className="wrap craft__row">
          <div className="craft__pic" data-unveil><Img name="kiem-hat" alt="Thợ rang đeo găng kiểm tra khay hạt" sizes="(max-width: 900px) 100vw, 44vw" focus="50% 30%" /></div>
          <div><h2 data-split>Máy rang của mình, mẻ rang của mình</h2>
            <p data-rise>Có máy riêng nên xưởng quyết định được thời điểm rang, độ rang và cách phối từng mã. Mẻ nào ra cũng được xem lại màu hạt trước khi đóng túi.</p>
            <p data-rise>Bạn cần độ rang khác với năm mã có sẵn thì ghi trong phiếu, xưởng sẽ trao đổi trực tiếp.</p></div>
        </div>
        <div className="wrap craft__row craft__row--flip">
          <div className="craft__pic" data-unveil><Img name="boc-hang" alt="Anh em Eric Coffee xếp hàng lên xe" sizes="(max-width: 900px) 100vw, 44vw" focus="50% 20%" /></div>
          <div><h2 data-split>Đóng thùng tại xưởng, gửi đi các tỉnh</h2>
            <p data-rise>Hàng được đóng túi, vào thùng và dán tem ngay tại xưởng. Đơn sỉ cho quán, đại lý và đơn lẻ đi chung một quy trình.</p>
            <p data-rise><Link className="btn btn--line" href="/thu-vien">Xem ảnh những ngày làm hàng<Arrow /></Link></p></div>
        </div>
      </section>
      <Verify />
      <Visit />
    </>
  );
}
