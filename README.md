# WHY BODY?: trang link sản phẩm

Landing page đặt trong bio TikTok. Trang tổng hợp dụng cụ tập, phụ kiện gym và những món đồ kênh WHY BODY? đã review và dẫn người xem sang Shopee.

React 19 + TypeScript + Vite + Tailwind CSS v4. Mobile-first, HTML được prerender sẵn lúc build để trang hiện nhanh.

## Chạy project

Yêu cầu Node 20 trở lên.

```bash
npm install
npm run dev        # chạy local tại http://localhost:5173
npm run build      # build production vào thư mục dist/
npm run preview    # xem thử bản build
```

Thư mục `dist/` là site tĩnh, deploy được lên Vercel, Netlify, Cloudflare Pages, GitHub Pages…

## Cập nhật sản phẩm

**Chỉ cần sửa [`src/data/products.ts`](src/data/products.ts).** Không cần đụng vào component.

```ts
{
  id: '10',                               // không trùng với sản phẩm khác
  order: 1,                               // tuỳ chọn; số nhỏ hiện trước
  name: 'Tên sản phẩm',
  description: 'Một câu ngắn, dễ hiểu',
  image: '/products/ten-anh.webp',        // tuỳ chọn; bỏ trống → ảnh mặc định
  categories: ['Nam', 'Nữ'],              // một hoặc nhiều danh mục trong CATEGORIES (src/config/site.ts)
  price: '129.000đ',                      // tuỳ chọn
  badge: 'Đáng mua',                      // tuỳ chọn
  shopeeUrl: 'https://s.shopee.vn/xxxx',  // link affiliate; để trống → card hiện "Sắp có link"
}
```

- Thứ tự hiển thị theo `order`, số nhỏ hiện trước. Muốn đưa một món lên đầu, chỉ cần đổi số `order` (ví dụ `0` hoặc `-1`), không cần di chuyển cả khối code. Sản phẩm không có `order` xếp sau cùng, theo thứ tự trong file.
- Bộ lọc gồm "Tất cả", "Nam", "Nữ". Sản phẩm dùng được cho cả hai thì ghi `categories: ['Nam', 'Nữ']`, sẽ hiện ở cả hai tab. Bộ lọc chỉ hiện khi có từ 6 sản phẩm trở lên và ít nhất 2 danh mục; danh mục chưa có sản phẩm tự động bị ẩn.
- Nếu mảng rỗng, trang hiện thông báo "Mình đang cập nhật…".

**Ảnh sản phẩm:** dùng ảnh vuông khoảng 800×800, định dạng `.webp` hoặc `.jpg`, dung lượng dưới 100KB. Có thể đặt file vào `public/products/` hoặc dán link ảnh đầy đủ. Sản phẩm chưa có ảnh, hoặc có link ảnh bị lỗi, sẽ tự hiện ảnh mặc định `public/products/default.svg`.

## Thông tin kênh và link

Sửa trong [`src/config/site.ts`](src/config/site.ts): tên kênh, tagline, avatar, TikTok handle/URL, link Facebook, email liên hệ và danh mục.

Khi đã có domain thật, thay `https://whybody.vn/` trong [`index.html`](index.html) (canonical, `og:url`, `og:image`).

## Tracking

Toàn bộ code tracking nằm trong [`src/lib/tracking.ts`](src/lib/tracking.ts):

- `handleProductClick(product, placement)`: được gọi mỗi khi bấm vào sản phẩm.
- `trackEvent(...)`: tự gửi event tới **GA4** (`gtag`), **Meta Pixel** (`fbq`) và **TikTok Pixel** (`ttq`) nếu script tương ứng đã được nhúng. Chưa nhúng thì không có gì xảy ra.
- Link sản phẩm được giữ nguyên như link lấy từ Shopee Affiliate, không gắn thêm UTM: khi chuyển hướng, Shopee tự bỏ UTM lạ và chỉ giữ mã affiliate. Doanh thu theo từng link xem trong trang Shopee Affiliate.

**Vercel Web Analytics** đã được bật sẵn (`inject()` trong [`src/main.tsx`](src/main.tsx)). Sau khi deploy lên Vercel, vào project → tab **Analytics** → bấm **Enable** để bắt đầu xem lượt truy cập.

Để bật analytics, dán snippet của GA4, Meta hoặc TikTok vào `<head>` của `index.html`. Không cần sửa component.

Card sản phẩm dùng thẻ `<a target="_blank">` thay vì `window.open`, vì cách này ổn định hơn trong in-app browser của TikTok, không bị chặn popup và vẫn hỗ trợ nhấn giữ để copy link.

## Cấu trúc

```
src/
  config/site.ts        Thông tin kênh, link TikTok/Facebook, danh mục
  data/products.ts      Danh sách sản phẩm (file duy nhất cần sửa thường xuyên)
  types/product.ts      Kiểu dữ liệu Product
  lib/tracking.ts       Click tracking, kiểm tra URL
  hooks/useInView.ts    IntersectionObserver cho hiệu ứng fade-in
  components/
    Header                            Phần đầu trang (avatar, tên kênh, TikTok)
    ProductSection, CategoryFilter    Danh sách và bộ lọc (filter dính trên đầu khi cuộn)
    ProductCard, ProductLink,
    ProductImage, ProductCta, Badge   Các phần của card sản phẩm
    TikTokSection                     Khối theo dõi kênh (TikTok + Facebook)
    EmptyState, Reveal, SectionTitle, icons
  entry-server.tsx      Dùng khi build để prerender HTML
scripts/prerender.mjs   Ghi HTML đã render vào dist/index.html
```

## Ghi chú thiết kế

Nền sáng, màu lấy từ logo `public/logo.png`. Toàn bộ màu khai báo trong `@theme` của [`src/index.css`](src/index.css):

| Token | Màu | Dùng cho |
| --- | --- | --- |
| `bg` | `#F3FBFC` | Nền trang (trắng ánh xanh) |
| `surface` / `surface-2` | `#FFFFFF` / `#E6F7F8` | Card, khung ảnh |
| `primary` | `#00F6FB` | Cyan neon: nền nút CTA, chip đang chọn, glow (không dùng cho chữ) |
| `primary-strong` | `#00737A` | Teal đậm: giá, chữ nhấn, viền focus (đạt AA trên nền trắng) |
| `on-primary` | `#001416` | Chữ trên nền cyan (tương phản ~15:1) |
| `ink` | `#0B1417` | Chữ chính |
| `muted` | `#4E6267` | Chữ phụ (đạt AA) |
| `line` | `#D5ECEE` | Viền |

- Tiêu đề dùng Montserrat đậm nghiêng cho giống chữ trong logo, nội dung dùng Be Vietnam Pro.
- Avatar (`avatar.png`), `apple-touch-icon.png` và `og-image.png` được tạo từ `logo.png`. Nếu đổi logo, tạo lại các file này, ví dụ: `ffmpeg -i public/logo.png -vf scale=256:256 public/avatar.png`.
- Card sản phẩm dạng ngang (ảnh trái, nội dung phải): 1 cột trên điện thoại, 2 cột từ 768px trở lên.
- Animation tự tắt khi người dùng bật "Giảm chuyển động" trong cài đặt máy.
