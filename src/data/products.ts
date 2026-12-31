import type { ImageName } from "@/components/Img";

export type Category = "nhan" | "rang" | "bot" | "thu";

/** Tháng khảo sát giá. Đổi cùng lúc với cột price bên dưới. */
export const priceDate = "12/2026";

export const categories: { id: Category; label: string }[] = [
  { id: "nhan", label: "Cà phê nhân" },
  { id: "rang", label: "Rang mộc" },
  { id: "bot", label: "Cà phê bột" },
  { id: "thu", label: "Dùng thử" },
];

export type Product = {
  slug: string;
  name: string;
  /** Tên đầy đủ khi đứng một mình, ví dụ trong phiếu báo giá */
  full: string;
  category: Category;
  /** Giá lẻ cho một đơn vị, tính bằng đồng */
  price: number;
  unit: "kg" | "combo";
  /** Giá sỉ, áp dụng từ số lượng này trở lên */
  bulk?: { from: number; price: number };
  /** Ảnh vuông cắt cận, dùng cho bảng giá */
  thumb: ImageName;
  image: ImageName;
  alt: string;
  focus?: string;
  gallery: { image: ImageName; alt: string }[];
  /** Màu nhãn túi thật, dùng làm điểm nhận diện */
  tone: string;
  summary: string;
  body: string;
  blend: { label: string; share?: number }[];
  specs: [string, string][];
};

const roastSpecs: [string, string][] = [
  ["Kiểu rang", "Rang mộc, nguyên chất"],
  ["Quy cách", "Túi 1000 g, túi nhỏ hỏi khi đặt"],
  ["Dạng hàng", "Nguyên hạt hoặc xay bột"],
  ["Hạn dùng", "12 tháng từ ngày sản xuất"],
];

const greenSpecs = (hole: string): [string, string][] => [
  ["Cỡ sàng", hole],
  ["Xử lý", "Qua trọng lượng, bắn màu, lựa tay"],
  ["Vùng hàng", "Di Linh, Lâm Đồng"],
  ["Loại hạt", "Robusta. Arabica báo giá riêng"],
];

export const products: Product[] = [
  {
    slug: "nhan-xanh-s18", thumb: "nho-nhan-xanh-s18", price: 89000, unit: "kg", bulk: { from: 60, price: 84000 }, name: "Nhân xanh S18", full: "Cà phê nhân xanh S18", category: "nhan",
    image: "nhan-xanh", alt: "Khay cà phê nhân xanh cỡ hạt lớn, đều màu", tone: "#9C9A78",
    gallery: [{ image: "nhan-va-rang", alt: "Nhân xanh và hạt đã rang đặt cạnh nhau" }, { image: "nia-dao", alt: "Mẻ rang trong nia làm nguội" }],
    summary: "Hạt nằm lại trên sàng 18, cỡ lớn và đều, dành cho xưởng rang cần lô hàng đồng nhất.",
    body: "Hạt cùng cỡ thì chín cùng lúc. Lô S18 được sàng, qua trọng lượng, bắn màu rồi lựa tay lại trước khi đóng bao, để bạn canh lửa dễ hơn và mẻ rang lên màu đều hơn.",
    blend: [{ label: "Hạt trên sàng 18" }], specs: greenSpecs("S18, lỗ sàng khoảng 7,14 mm"),
  },
  {
    slug: "nhan-xanh-s16", thumb: "nho-nhan-xanh-s16", price: 85000, unit: "kg", bulk: { from: 60, price: 80000 }, name: "Nhân xanh S16", full: "Cà phê nhân xanh S16", category: "nhan",
    image: "nhan-va-rang", alt: "Hai khay cà phê nhân xanh và cà phê đã rang", focus: "20% 40%", tone: "#8B8A6B",
    gallery: [{ image: "nhan-xanh", alt: "Khay cà phê nhân xanh đã lựa màu" }, { image: "khay-ram-vua", alt: "Hạt sau khi rang vừa" }],
    summary: "Hạt nằm lại trên sàng 16, đã lựa màu kỹ, hợp cho lô rang số lượng.",
    body: "Hạt lọt sàng 18 và nằm lại ở sàng 16. Quy trình lựa giống hệt S18: qua trọng lượng, bắn màu, lựa tay. Bạn có thể lấy riêng S16 hoặc ghép chung S16 và S18.",
    blend: [{ label: "Hạt trên sàng 16" }], specs: greenSpecs("S16, lỗ sàng khoảng 6,35 mm"),
  },
  {
    slug: "ma-1", thumb: "nho-ma-1", price: 160000, unit: "kg", bulk: { from: 10, price: 148000 }, name: "Mã 1", full: "Rang mộc Mã 1", category: "rang",
    image: "ma-1", alt: "Túi cà phê Eric Coffee Mã 1 màu vàng, 100% Robusta", tone: "#F2AE12",
    gallery: [{ image: "khay-ram-dam", alt: "Khay hạt rang vừa ra khỏi máy" }, { image: "nam-goi", alt: "Các mã cà phê Eric Coffee trên bàn gỗ" }],
    summary: "100% Robusta, đậm và dày, cho người quen vị cà phê phin.",
    body: "Robusta cho thân vị dày, vị đắng rõ và nhiều crema khi pha máy. Mã 1 dùng Robusta nguyên chất, không phối thêm loại hạt nào khác.",
    blend: [{ label: "Robusta", share: 100 }], specs: roastSpecs,
  },
  {
    slug: "ma-2", thumb: "nho-ma-2", price: 175000, unit: "kg", bulk: { from: 10, price: 162000 }, name: "Mã 2", full: "Rang mộc Mã 2", category: "rang",
    image: "ma-2", alt: "Túi cà phê Eric Coffee Mã 2, phối Robusta và Arabica", tone: "#E3BE8D",
    gallery: [{ image: "ly-va-khay", alt: "Ly cà phê cạnh khay hạt rang" }, { image: "bon-goi", alt: "Bốn mã cà phê Eric Coffee" }],
    summary: "Robusta làm nền, thêm Arabica cho mùi thơm và hậu vị nhẹ hơn.",
    body: "Phần lớn là Robusta để giữ độ đậm, thêm một phần Arabica để cốc cà phê thơm hơn và bớt gắt. Công thức quen cho quán cần một vị dễ uống với nhiều khách.",
    blend: [{ label: "Robusta", share: 90 }, { label: "Arabica", share: 10 }], specs: roastSpecs,
  },
  {
    slug: "ma-3", thumb: "nho-ma-3", price: 180000, unit: "kg", bulk: { from: 10, price: 167000 }, name: "Mã 3", full: "Rang mộc Mã 3", category: "rang",
    image: "ma-3", alt: "Túi cà phê Eric Coffee Mã 3, phối Robusta, Arabica và bơ Pháp", tone: "#F0A283",
    gallery: [{ image: "ly-sua-da", alt: "Ly cà phê sữa đá Eric Coffee" }, { image: "nam-goi", alt: "Các mã cà phê Eric Coffee trên bàn gỗ" }],
    summary: "Nền phối của Mã 2, rang cùng bơ Pháp cho mùi béo và thơm sâu.",
    body: "Robusta và Arabica rang cùng bơ Pháp. Mùi béo của bơ đi hợp với sữa, nên mã này hay được chọn cho cà phê sữa đá.",
    blend: [{ label: "Robusta", share: 90 }, { label: "Arabica", share: 10 }, { label: "Bơ Pháp" }],
    specs: [["Kiểu rang", "Rang cùng bơ Pháp"], ...roastSpecs.slice(1)],
  },
  {
    slug: "ma-dac-biet", thumb: "nho-ma-dac-biet", price: 195000, unit: "kg", bulk: { from: 10, price: 180000 }, name: "Mã Đặc Biệt", full: "Rang mộc Mã Đặc Biệt", category: "rang",
    image: "ma-dac-biet", alt: "Túi cà phê Eric Coffee Mã Đặc Biệt, Robusta chín đỏ", tone: "#E9D08A",
    gallery: [{ image: "canh-ca-phe", alt: "Cành cà phê sai quả chín đỏ" }, { image: "coc-giua-ray", alt: "Cốc cà phê đen giữa rẫy cà phê" }],
    summary: "100% Robusta hái chín đỏ, vị đậm nhưng êm và sạch hơn.",
    body: "Chỉ dùng quả đã chín đỏ. Quả chín cho hạt chắc và ngọt hơn, nên cốc cà phê vẫn đậm chất Robusta mà bớt gắt.",
    blend: [{ label: "Robusta chín đỏ", share: 100 }], specs: roastSpecs,
  },
  {
    slug: "ma-dac-san", thumb: "nho-ma-dac-san", price: 220000, unit: "kg", bulk: { from: 10, price: 205000 }, name: "Mã Đặc Sản", full: "Rang mộc Mã Đặc Sản", category: "rang",
    image: "ma-dac-san", alt: "Túi cà phê Eric Coffee Mã Đặc Sản in hoa văn trống đồng", tone: "#C2A779",
    gallery: [{ image: "dac-san-ban-go", alt: "Gói Mã Đặc Sản cạnh ly cà phê trên bàn gỗ" }, { image: "xeng-hat", alt: "Xẻng hạt cà phê rang" }],
    summary: "Robusta sẻ, Arabica và Culi, ba loại hạt trong một túi.",
    body: "Robusta sẻ hạt nhỏ mà đậm, Arabica cho hương, Culi là hạt tròn đơn nhân cho vị dày. Đây là mã nhiều tầng vị nhất trong năm mã của xưởng.",
    blend: [{ label: "Robusta sẻ" }, { label: "Arabica" }, { label: "Culi" }], specs: roastSpecs,
  },
  {
    slug: "ca-phe-bot", thumb: "nho-ca-phe-bot", price: 160000, unit: "kg", bulk: { from: 10, price: 148000 }, name: "Cà phê bột", full: "Cà phê bột nguyên chất", category: "bot",
    image: "bot-ca-phe", alt: "Muỗng cà phê bột trên nền hạt rang", tone: "#6F4E37",
    gallery: [{ image: "khay-bot", alt: "Khay cà phê bột và ly espresso" }, { image: "loc-bot", alt: "Cà phê bột và hạt rang trong rây lọc" }],
    summary: "Xay từ hạt Mã 1 của xưởng, không thêm gì vào bột.",
    body: "Giá ghi ở đây là bột xay từ Mã 1. Chọn mã khác thì tính theo giá của mã đó. Ghi thêm bạn pha phin hay pha máy để xưởng tư vấn độ mịn phù hợp.",
    blend: [{ label: "Robusta", share: 100 }],
    specs: [["Nguyên liệu", "Hạt rang mộc của xưởng"], ["Mã có thể xay", "1, 2, 3, Đặc Biệt, Đặc Sản"], ["Cách pha", "Phin hoặc máy, ghi trong phiếu"], ["Hạn dùng", "12 tháng từ ngày sản xuất"]],
  },
  {
    slug: "combo-dung-thu", thumb: "nho-combo-dung-thu", price: 50000, unit: "combo", name: "Combo dùng thử", full: "Combo dùng thử 4 mã", category: "thu",
    image: "goi-mau", alt: "Túi hạt cà phê cạnh ly espresso và khay hạt rang", focus: "40% 40%", tone: "#C8A27A",
    gallery: [{ image: "ly-va-khay", alt: "Ly cà phê và khay hạt rang" }, { image: "bon-goi", alt: "Bốn mã cà phê Eric Coffee" }],
    summary: "Bốn mã rang mộc, tổng 200 g, để nếm và chọn trước khi mua nhiều.",
    body: "Mỗi mã một túi nhỏ, dán nhãn riêng để bạn pha so sánh. Hợp cho quán đang chọn vị mới và người mua lần đầu.",
    blend: [{ label: "4 mã, tổng 200 g" }],
    specs: [["Gồm có", "4 mã rang mộc"], ["Khối lượng", "Tổng 200 g"], ["Dạng hàng", "Nguyên hạt"], ["Hợp với", "Quán chọn vị, khách mua lần đầu"]],
  },
];

export const roasted = products.filter((p) => p.category === "rang");
/** Giá thấp nhất của một loại, dùng cho nhãn "từ ..." */
export const fromPrice = (c: Category) => Math.min(...products.filter((p) => p.category === c).map((p) => p.bulk?.price ?? p.price));
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
