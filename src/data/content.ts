import type { ImageName } from "@/components/Img";

export const steps: { title: string; text: string; image: ImageName; alt: string; focus?: string }[] = [
  { title: "Hái ở vùng Di Linh", text: "Nguyên liệu lấy ngay tại vùng cà phê Di Linh, Lâm Đồng, nơi xưởng đang đặt.", image: "hai-qua-chin", alt: "Người hái ôm cành cà phê chín đỏ giữa rẫy", focus: "50% 22%" },
  { title: "Sàng size, lựa màu", text: "Nhân xanh lên sàng S16, S18, qua bắn màu rồi lựa tay lại từng mẻ.", image: "nhan-va-rang", alt: "Khay nhân xanh đã lựa đặt cạnh khay hạt rang", focus: "30% 40%" },
  { title: "Rang bằng máy của xưởng", text: "Thợ rang đứng máy, theo dõi nhiệt trên bảng điều khiển suốt mẻ.", image: "bang-dieu-khien", alt: "Thợ rang thao tác trên bảng điều khiển máy rang", focus: "60% 20%" },
  { title: "Làm nguội, xả hạt", text: "Hạt được đảo trên nia cho nguội đều trước khi xả ra khay.", image: "hat-roi", alt: "Hạt cà phê vừa rang rơi xuống khay", focus: "50% 20%" },
  { title: "Kiểm lại bằng tay", text: "Từng khay được xem lại màu và độ đều trước khi vào túi.", image: "kiem-hat", alt: "Thợ rang đeo găng kiểm tra khay hạt", focus: "50% 25%" },
  { title: "Đóng thùng, gửi đi", text: "Hàng đóng túi, vào thùng và lên xe đi các tỉnh.", image: "dong-thung", alt: "Dãy thùng hàng xếp đầy túi cà phê trong xưởng", focus: "50% 60%" },
];

export const audiences: { title: string; text: string; picks: string; image: ImageName; alt: string; focus?: string }[] = [
  { title: "Xưởng rang", text: "Lấy nhân xanh theo cỡ sàng, xem mẫu trước rồi mới chốt lô.", picks: "Nhân xanh S16, S18", image: "tho-rang", alt: "Thợ rang đứng bên nia làm nguội" },
  { title: "Quán cà phê", text: "Thử vài mã rang, chọn vị hợp khách của quán rồi đặt đều hàng tuần hoặc hàng tháng.", picks: "Mã 1, Mã 2, Mã 3", image: "ly-va-khay", alt: "Ly cà phê và khay hạt rang trên bàn gỗ", focus: "40% 50%" },
  { title: "Đại lý", text: "Lấy hàng đóng túi có nhãn Eric Coffee, xưởng đóng thùng và gửi tận nơi.", picks: "Đủ năm mã đóng túi", image: "kien-hang", alt: "Các kiện hàng dán băng keo vàng chờ gửi đi" },
  { title: "Người mua lẻ", text: "Muốn uống cà phê nguyên chất ở nhà, nguyên hạt hay xay bột đều có.", picks: "Mã Đặc Biệt, cà phê bột", image: "coc-giua-ray", alt: "Cốc cà phê đen giữa rẫy cà phê", focus: "50% 35%" },
];

export const faqs: { q: string; a: string }[] = [
  { q: "S16 và S18 khác nhau thế nào?", a: "Đó là cỡ lỗ sàng, tính theo phần 64 của một inch. S16 khoảng 6,35 mm, S18 khoảng 7,14 mm. Số càng lớn thì hạt càng to. Hạt cùng cỡ giúp mẻ rang chín đều hơn." },
  { q: "Tôi muốn thử mẫu trước khi lấy sỉ thì làm sao?", a: "Chọn “Gửi mẫu” trong phiếu, ghi mã bạn quan tâm và nơi nhận. Xưởng sẽ liên hệ để thống nhất loại mẫu và cách gửi." },
  { q: "Giá trên trang đã là giá chốt chưa?", a: "Đó là giá tham khảo theo tháng. Giá nhân xanh lên xuống theo ngày, nên xưởng xác nhận lại giá và phí giao với bạn trước khi đóng hàng." },
  { q: "Bao nhiêu ký thì được tính giá sỉ?", a: "Cà phê rang và bột từ 10 kg một mã, nhân xanh từ 60 kg. Giỏ hàng tự đổi sang giá sỉ khi đủ số lượng. Lấy nhiều hơn nữa thì gọi để có giá riêng." },
  { q: "Rang mộc là gì?", a: "Là rang hạt cà phê không tẩm hương liệu hay chất phụ gia. Riêng Mã 3 có rang cùng bơ Pháp và được ghi rõ trên túi." },
  { q: "Xưởng có giao đi tỉnh không?", a: "Có. Xưởng ở Di Linh, đóng thùng và giao sỉ toàn quốc. Phí và thời gian giao báo theo khối lượng và nơi nhận." },
];

export const reasons = {
  origin: { title: "Ở ngay vùng nguyên liệu", text: "Xưởng đặt tại Hòa Ninh, Di Linh, giữa vùng cà phê Lâm Đồng." },
  machine: { title: "Xưởng và máy rang riêng", text: "Tự rang nên chủ động độ rang và cách phối của từng mã." },
  sieve: { title: "Hạt sàng đúng cỡ", text: "Tách riêng S18 và S16, để mẻ rang chín đều." },
  hand: { title: "Lựa tay từng mẻ", text: "Qua bắn màu rồi vẫn được lựa lại bằng tay." },
  label: { title: "Trong túi có gì, ngoài túi ghi nấy", text: "Mỗi mã ghi rõ loại hạt. Mã nào có bơ cũng nói thẳng." },
  years: "năm làm nghề cà phê",
  fans: "người theo dõi fanpage",
};

export const orderSteps: [string, string][] = [
  ["Chọn hàng", "Thêm mã và số ký vào giỏ, trang tự tính tiền."],
  ["Gửi đơn qua Zalo", "Điền tên, số điện thoại. Tin nhắn được soạn sẵn."],
  ["Xưởng xác nhận", "Chốt giá, phí giao và cách thanh toán với bạn."],
  ["Đóng thùng, gửi đi", "Hàng đóng tại xưởng ở Di Linh và giao tận nơi."],
];

export const compare: [string, string, string][] = [
  ["Màu bột", "Nâu vừa đến nâu đậm", "Đen hoặc nâu đen, sậm đều"],
  ["Độ tơi", "Tơi, xốp, nhẹ tay", "Dễ vón, sờ hơi dính"],
  ["Khi rót nước", "Bột nở phồng, sủi bọt", "Ít nở, bột xẹp nhanh"],
  ["Màu nước", "Nâu cánh gián, trong", "Đen đặc, sánh"],
  ["Mùi", "Thơm dịu, bay dần theo thời gian", "Thơm gắt, bám rất lâu"],
];

export const brews: { id: string; name: string; image: ImageName; alt: string; facts: [string, string][]; steps: string[]; pick: string; slug: string }[] = [
  { id: "phin", name: "Pha phin", image: "dac-san-ban-go", alt: "Ly cà phê đen cạnh gói Mã Đặc Sản và khay hạt", facts: [["Bột", "20 đến 25 g"], ["Nước", "90 đến 100 ml"], ["Nhiệt độ", "92 đến 96°C"], ["Thời gian", "4 đến 5 phút"]], steps: ["Tráng phin và ly bằng nước sôi.", "Cho bột vào, lắc phẳng, đặt nắp gài nhẹ tay.", "Rót 20 ml nước, ủ 30 giây cho bột nở.", "Rót phần nước còn lại, đậy nắp và chờ nhỏ giọt."], pick: "Hợp nhất với Mã 1", slug: "ma-1" },
  { id: "may", name: "Pha máy", image: "pha-may", alt: "Hai tách espresso đang chảy từ máy pha", facts: [["Bột", "18 g"], ["Cà phê ra", "36 g"], ["Nhiệt độ", "90 đến 94°C"], ["Thời gian", "25 đến 30 giây"]], steps: ["Xay mịn ngay trước khi pha.", "Dàn bột đều, nén phẳng và chắc tay.", "Xả nước đầu vòi rồi gắn tay pha.", "Chảy nhanh thì xay mịn hơn, chảy chậm thì xay thô hơn."], pick: "Hợp nhất với Mã 2", slug: "ma-2" },
  { id: "lanh", name: "Ủ lạnh", image: "u-lanh", alt: "Rót cà phê ủ lạnh vào ly đá", facts: [["Bột", "100 g, xay thô"], ["Nước", "1 lít nước lọc"], ["Nhiệt độ", "Ngăn mát tủ lạnh"], ["Thời gian", "12 đến 16 giờ"]], steps: ["Trộn bột với nước cho ướt đều.", "Đậy kín, để ngăn mát qua đêm.", "Lọc qua vải hoặc giấy lọc.", "Giữ lạnh, thêm đá hoặc sữa khi uống."], pick: "Hợp nhất với Mã Đặc Sản", slug: "ma-dac-san" },
];

export type GalleryGroup = "ray" | "xuong" | "san-pham" | "giao-hang";
export const galleryGroups: { id: GalleryGroup; label: string }[] = [
  { id: "ray", label: "Rẫy cà phê" }, { id: "xuong", label: "Xưởng rang" }, { id: "san-pham", label: "Sản phẩm" }, { id: "giao-hang", label: "Đóng gói, giao hàng" },
];
export const gallery: { image: ImageName; alt: string; group: GalleryGroup }[] = [
  { image: "hai-qua-chin", alt: "Ôm cành cà phê chín đỏ giữa rẫy", group: "ray" },
  { image: "van-hanh-may", alt: "Thợ rang lấy mẫu hạt từ máy rang", group: "xuong" },
  { image: "bo-san-pham", alt: "Năm mã cà phê Eric Coffee trước máy rang", group: "san-pham" },
  { image: "kho-hang", alt: "Thùng hàng chờ gửi trong xưởng", group: "giao-hang" },
  { image: "hat-roi", alt: "Hạt vừa rang rơi xuống khay", group: "xuong" },
  { image: "canh-ca-phe", alt: "Cành cà phê sai quả ở Di Linh", group: "ray" },
  { image: "dong-tay", alt: "Hai tay nâng hạt cà phê vừa rang", group: "xuong" },
  { image: "dac-san-ban-go", alt: "Mã Đặc Sản cạnh ly cà phê", group: "san-pham" },
  { image: "bang-dieu-khien", alt: "Chỉnh nhiệt trên bảng điều khiển", group: "xuong" },
  { image: "dong-thung", alt: "Xếp túi cà phê vào thùng", group: "giao-hang" },
  { image: "coc-giua-ray", alt: "Cốc cà phê đen giữa rẫy", group: "ray" },
  { image: "khay-ram-dam", alt: "Khay hạt rang trên nia làm nguội", group: "xuong" },
  { image: "bon-goi", alt: "Bốn mã cà phê đóng túi trên bàn gỗ", group: "san-pham" },
  { image: "kiem-hat", alt: "Kiểm tra màu hạt sau khi rang", group: "xuong" },
  { image: "boc-hang", alt: "Anh em Eric Coffee xếp hàng lên xe", group: "giao-hang" },
  { image: "nhan-va-rang", alt: "Nhân xanh và hạt đã rang", group: "san-pham" },
  { image: "may-rang", alt: "Máy rang đang xả mẻ", group: "xuong" },
  { image: "ly-va-khay", alt: "Ly cà phê và khay hạt", group: "san-pham" },
  { image: "len-xe", alt: "Thùng hàng xếp kín xe tải", group: "giao-hang" },
  { image: "khay-ram-vua", alt: "Hạt rang vừa ngoài nắng", group: "san-pham" },
  { image: "tho-rang", alt: "Thợ rang đứng bên nia làm nguội", group: "xuong" },
  { image: "kien-hang", alt: "Kiện hàng dán băng keo vàng", group: "giao-hang" },
  { image: "xa-hat", alt: "Xả hạt từ nia xuống khay", group: "xuong" },
  { image: "tay-hat-ngang", alt: "Bàn tay đầy hạt cà phê rang", group: "san-pham" },
  { image: "kien-hang-cua", alt: "Niềm vui bên lô hàng chuẩn bị gửi", group: "giao-hang" },
  { image: "goi-mau", alt: "Túi hạt nguyên cạnh ly cà phê", group: "san-pham" },
  { image: "xe-ban-tai", alt: "Thùng hàng trên xe bán tải", group: "giao-hang" },
  { image: "ke-hang", alt: "Kệ hàng Eric Coffee xếp đầy các mã", group: "san-pham" },
  { image: "tui-do", alt: "Túi cà phê mộc màu đỏ trên thảm cỏ", group: "san-pham" },
];
