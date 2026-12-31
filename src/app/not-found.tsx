import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page"><div className="wrap page__head">
      <h1>Không tìm thấy trang này</h1>
      <p className="lead">Đường dẫn có thể đã đổi. Bạn xem lại danh sách sản phẩm hoặc về trang chủ.</p>
      <p className="hero__cta"><Link className="btn btn--caramel" href="/san-pham">Xem sản phẩm</Link><Link className="btn btn--line" href="/">Về trang chủ</Link></p>
    </div></section>
  );
}
