# Eric Coffee

Website bán hàng cho xưởng rang Eric Coffee (Di Linh, Lâm Đồng). Next.js 16, React 19, TypeScript, GSAP ScrollTrigger, Lenis.

## Chạy dự án

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Đưa lên Vercel

Nhập repo vào Vercel, để nguyên thiết lập Next.js rồi bấm Deploy. Khi gắn tên miền riêng, thêm biến môi trường `NEXT_PUBLIC_SITE_URL` là tên miền đó (ví dụ `https://ten-mien.vn`) và deploy lại.

## Sửa nội dung ở đâu

| Việc | Tệp |
| --- | --- |
| Số điện thoại, Zalo, Facebook, địa chỉ, menu | `src/data/site.ts` |
| Sản phẩm, **giá lẻ, giá sỉ, mức khối lượng tính sỉ**, tỷ lệ phối | `src/data/products.ts` (đổi giá thì đổi cả `priceDate`) |
| Lý do chọn, các bước đặt hàng, cách pha, bảng so sánh, quy trình, nhóm khách, hỏi đáp, thư viện ảnh | `src/data/content.ts` |
| Bài viết Kiến thức | `src/data/articles.ts` |
| Kích thước ảnh và màu nền lúc chờ tải | `src/data/images.json` (ảnh ở `public/images`) |
| Ảnh đầu trang chủ | `public/dau-trang`, nén sẵn 5 cỡ, mỗi cỡ một tệp AVIF và một tệp WebP. Đổi ảnh thì thay đủ 10 tệp |
| Font chữ | `src/fonts`, đã lược còn chữ Việt và Latin |
| Ảnh nhỏ trong bảng giá | `thumb` trong `src/data/products.ts` (ảnh vuông `nho-*.jpg`) |
| Màu, cỡ chữ, khoảng cách | `src/styles/base.css` |

## Cần biết

- **Giỏ hàng** lưu trong trình duyệt của khách (`src/lib/cart.ts`), đủ khối lượng thì tự đổi sang giá sỉ.
- **Phiếu đặt hàng, báo giá, xin mẫu** chưa nối máy chủ. Trang kiểm tra thông tin, soạn tin nhắn, sao chép và mở Zalo để khách tự gửi. Muốn lưu đơn hoặc nhận email thì nối API trong hàm `submit` của `src/components/QuoteForm.tsx`.
- **Ô đồng ý và nút chính sách** trong phiếu chỉ mang tính tượng trưng, chưa gắn nội dung.
- **Chuyển động luôn chạy**, kể cả khi máy bật giảm chuyển động (yêu cầu của dự án). GSAP chỉ nạp sau khi trang đã hiện hoặc khi khách bắt đầu cuộn, và mỗi phần chỉ dựng khi sắp cuộn tới (`src/lib/motion.ts`). Đừng import GSAP thẳng trong component. Tùy chọn cuộn mượt nằm ở `src/components/SmoothScroll.tsx`; không thêm `prefers-reduced-motion` vào CSS.
- **Ảnh** ở `public/images` đã nén sẵn. Next.js tự thu nhỏ theo màn hình và đổi sang WebP, mức nén đặt ở `src/components/Img.tsx`.
