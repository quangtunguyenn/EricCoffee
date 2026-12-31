import type { ImageName } from "@/components/Img";

export type Article = { slug: string; title: string; excerpt: string; image: ImageName; alt: string; focus?: string; topic: string; body: { h: string; p: string[] }[]; related: string[] };

export const articles: Article[] = [
  {
    slug: "s16-s18-la-gi", topic: "Cà phê nhân", title: "S16, S18 trên bao cà phê nhân nghĩa là gì?",
    excerpt: "Con số sau chữ S cho biết hạt to cỡ nào, và vì sao xưởng rang quan tâm đến nó.",
    image: "nhan-va-rang", alt: "Khay nhân xanh đặt cạnh khay hạt đã rang", focus: "50% 35%", related: ["nhan-xanh-s18", "nhan-xanh-s16"],
    body: [
      { h: "Cỡ sàng được đo thế nào", p: ["S là viết tắt của screen, tức sàng. Con số đi kèm là đường kính lỗ sàng, tính theo phần 64 của một inch. S16 ứng với lỗ khoảng 6,35 mm, S18 khoảng 7,14 mm.", "Người ta đổ hạt lên sàng lỗ lớn trước. Hạt nằm lại trên sàng 18 là S18. Hạt lọt xuống rồi nằm lại ở sàng 16 là S16."] },
      { h: "Hạt to có ngon hơn không", p: ["Không hẳn. Cỡ hạt nói về độ đồng đều nhiều hơn là về vị. Vị còn tùy giống, độ chín lúc hái, cách sơ chế và cách rang.", "Điều cỡ hạt giúp được là mẻ rang. Hạt nhỏ hút nhiệt nhanh hơn hạt to. Nếu trộn lẫn, hạt nhỏ đã sậm màu trong khi hạt to còn chưa tới."] },
      { h: "Nên chọn cỡ nào", p: ["Rang bán hạt nguyên thì S18 cho vẻ ngoài đẹp và đều. Rang để xay hoặc phối số lượng lớn thì S16 hợp túi tiền hơn, miễn là đã lựa màu kỹ.", "Trước khi lấy cả lô, bạn nên xin mẫu, rang thử một mẻ nhỏ và nếm. Đó là cách kiểm tra chắc nhất."] },
    ],
  },
  {
    slug: "nhan-biet-ca-phe-moc", topic: "Cà phê rang", title: "Năm cách nhận biết cà phê rang mộc tại nhà",
    excerpt: "Nhìn màu bột, xem bột nở, ngửi mùi. Không cần dụng cụ gì đặc biệt.",
    image: "khay-bot", alt: "Khay cà phê bột và ly espresso", related: ["ma-1", "ca-phe-bot"],
    body: [
      { h: "Nhìn và sờ bột", p: ["Cà phê rang mộc xay ra có màu nâu, đậm nhạt tùy độ rang. Bột đen sậm đều thường là rang quá tay hoặc có thêm phụ gia tạo màu.", "Bốc một nhúm bột lên tay. Bột mộc tơi và nhẹ. Bột có tẩm đường hoặc bơ thường dính tay và dễ vón cục."] },
      { h: "Rót nước và quan sát", p: ["Hạt mới rang còn giữ khí. Khi gặp nước nóng, bột nở phồng lên và sủi bọt. Bột có trộn đậu hoặc bắp thường ít nở hơn.", "Lưu ý là cà phê mộc để lâu cũng nở ít đi vì đã thoát hết khí. Vì vậy nên xem thêm ngày sản xuất."] },
      { h: "Xem màu nước và ngửi mùi", p: ["Nước cà phê mộc có màu nâu cánh gián và khá trong khi soi ra ánh sáng. Nước đen đặc, sánh thường do phụ gia.", "Mùi cà phê mộc dịu và bay dần. Mùi thơm gắt, bám trên tay hoặc trong ly rất lâu là dấu hiệu của hương liệu."] },
      { h: "Đọc nhãn", p: ["Nhãn rõ ràng sẽ ghi thành phần. Ở Eric Coffee, Mã 3 rang cùng bơ Pháp và túi ghi đúng như vậy, để người mua tự chọn."] },
    ],
  },
  {
    slug: "chon-ma-cho-quan", topic: "Mở quán", title: "Chọn cà phê cho quán: bắt đầu từ khách của bạn",
    excerpt: "Quán bán cà phê sữa đá sẽ cần loại hạt khác với quán bán espresso.",
    image: "nam-goi", alt: "Các mã cà phê Eric Coffee trên bàn gỗ", focus: "50% 55%", related: ["ma-2", "ma-3", "combo-dung-thu"],
    body: [
      { h: "Món nào bán chạy nhất", p: ["Hãy bắt đầu từ món khách gọi nhiều nhất. Cà phê sữa đá cần nền đậm để không bị sữa và đá át mất, nên Robusta chiếm phần lớn là hợp lý. Mã 1, Mã 2 và Mã 3 đi theo hướng này.", "Quán bán nhiều cà phê đen hoặc pha máy uống nóng nên nghiêng về bản phối có Arabica, vì mùi thơm lộ rõ hơn khi không có sữa."] },
      { h: "Thử theo đúng cách quán pha", p: ["Pha thử bằng chính phin hoặc máy của quán, với đúng loại sữa và lượng đá đang bán. Một mã ngon khi uống nóng có thể nhạt đi khi thêm đá.", "Mời vài khách quen nếm hai ly không ghi tên. Phản ứng của họ đáng tin hơn cảm giác của người pha."] },
      { h: "Tính giá vốn một ly", p: ["Lấy giá một ký chia cho số ly pha được. Nếu dùng 20 g mỗi ly thì một ký được 50 ly. Hạt 162.000đ một ký tương đương khoảng 3.240đ tiền cà phê mỗi ly.", "Chênh lệch giữa hai mã thường chỉ vài trăm đồng một ly, trong khi khách nhận ra vị khác ngay."] },
    ],
  },
  {
    slug: "bao-quan-ca-phe-rang", topic: "Mẹo hay", title: "Giữ cà phê rang thơm lâu hơn",
    excerpt: "Bốn thứ làm cà phê mất mùi là không khí, ánh sáng, nhiệt và hơi ẩm.",
    image: "ke-hang", alt: "Kệ hàng Eric Coffee xếp đầy túi cà phê", focus: "50% 45%", related: ["ma-dac-biet", "ma-dac-san"],
    body: [
      { h: "Để ở đâu", p: ["Để túi ở chỗ khô, mát và tối, xa bếp và cửa sổ. Dùng xong thì ép bớt không khí rồi kéo kín miệng túi, hoặc chuyển sang hộp kín.", "Không nên để ngăn mát rồi lấy ra lấy vào hằng ngày. Hơi nước đọng lại làm hạt ẩm và ám mùi thức ăn."] },
      { h: "Mua bao nhiêu là vừa", p: ["Mua lượng uống hết trong khoảng một tháng sau khi mở túi. Quán nên chia nhiều lần nhận hàng thay vì trữ quá nhiều.", "Hạn dùng ghi trên túi là thời gian còn an toàn để dùng. Mùi thơm thì đẹp nhất ở giai đoạn đầu."] },
      { h: "Xay lúc nào", p: ["Xay ngay trước khi pha là tốt nhất, vì bột mất mùi nhanh hơn hạt nhiều lần. Nếu không có máy xay, hãy mua bột với lượng nhỏ và dùng sớm."] },
    ],
  },
];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
