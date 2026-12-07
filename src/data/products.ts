import type { Product } from '../types/product'

/**
 * DANH SÁCH SẢN PHẨM
 * ------------------------------------------------------------------
 * Chỉ cần sửa file này để thêm / sửa / xóa sản phẩm.
 *
 * - id:          mã duy nhất (không trùng nhau)
 * - order:       (tuỳ chọn) thứ tự hiển thị, số nhỏ hiện trước (1, 2, 3…).
 *                Muốn đưa món nào lên đầu chỉ cần đổi số, không cần di chuyển cả khối.
 * - name:        tên sản phẩm
 * - description: một câu ngắn, giọng kể chuyện ("Giữ form chuẩn, đỡ đau cổ tay")
 * - image:       (tuỳ chọn) ảnh trong public/products hoặc link ảnh, nên là ảnh vuông ~800x800.
 *                Bỏ trống → dùng ảnh mặc định (public/products/default.svg)
 * - categories:  một hoặc nhiều danh mục trong src/config/site.ts, ví dụ ['Nam'] hoặc ['Nam', 'Nữ']
 * - price:       (tuỳ chọn) ví dụ "129.000đ"
 * - badge:       (tuỳ chọn) ví dụ "Đáng mua", "Bán chạy", "Mới"
 * - shopeeUrl:   link Shopee (affiliate). Để trống → card hiện "Sắp có link"
 *
 * Sản phẩm không có order sẽ xếp sau cùng, theo thứ tự trong mảng.
 */
export const products: Product[] = [
  {
    id: '01',
    order: 1,
    name: 'Dây nhảy không dây bóng lớn có đếm',
    description: 'Nhảy trong phòng nhỏ không sợ vướng, máy tự đếm số vòng',
    categories: ['Nữ'],
    shopeeUrl: 'https://s.shopee.vn/1LhutOys3p',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mt3ne7wt1uytae.webp',
  },
  {
    id: '02',
    order: 2,
    name: 'Dây kháng lực',
    description: 'Gọn nhẹ, tập mông, chân, tay ở nhà hay mang đi đâu cũng được',
    categories: ['Nam', 'Nữ'],
    shopeeUrl: 'https://s.shopee.vn/8KrfE1nliW',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mv5h87gwa3gn7a.webp',
  },
  {
    id: '03',
    order: 3,
    name: 'Viên uống kẽm DHC',
    description: 'Bổ sung kẽm mỗi ngày cho người tập luyện đều đặn',
    categories: ['Nam'],
    shopeeUrl: 'https://s.shopee.vn/80EopTIcjZ',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mj0t1u4bwv0mc3.webp',
  },
  {
    id: '04',
    order: 4,
    name: 'Dây nhảy đếm số',
    description: 'Đếm vòng nhảy tự động, dễ theo dõi buổi tập cardio',
    categories: ['Nam'],
    shopeeUrl: 'https://s.shopee.vn/AKcjbqopC5',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mpt61nn404r144.webp',
  },
  {
    id: '05',
    order: 5,
    name: 'Dây nhảy không dây bóng lớn có đếm',
    description: 'Bóng nặng vừa tay, quay như dây thật mà không lo vấp',
    categories: ['Nam', 'Nữ'],
    shopeeUrl: 'https://s.shopee.vn/1gKlHxquMV',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mudalcei6m8284.webp',
  },
  {
    id: '06',
    order: 6,
    name: 'Dây miniband Aolikes kháng lực',
    description: 'Đeo quanh đùi tập mông, khởi động trước buổi tập chân',
    categories: ['Nữ'],
    shopeeUrl: 'https://s.shopee.vn/9AQmEeWOag',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m4bb766hadan46.webp',
  },
  {
    id: '07',
    order: 7,
    name: 'Găng tay tập gym chính hãng',
    description: 'Cầm tạ chắc tay, đỡ chai và trơn tay khi kéo xà',
    categories: ['Nam'],
    shopeeUrl: 'https://s.shopee.vn/8VB5RU2WHp',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lqn1rqon13v66a.webp',
  },
  {
    id: '08',
    order: 8,
    name: 'Kìm bóp tay có máy đếm',
    description: 'Tập lực cầm nắm mọi lúc, có số đếm để biết mình tiến bộ',
    categories: ['Nam'],
    shopeeUrl: 'https://s.shopee.vn/2VtsIXvRJ1',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lstn0bd0cmh0a2.webp',
  },
  {
    id: '09',
    order: 9,
    name: 'Nước súc miệng Valentine',
    description: 'Giúp ngăn ngừa nhiệt miệng, hôi miệng, hơi thở thơm mát cả ngày',
    categories: ['Nam', 'Nữ'],
    shopeeUrl: 'https://s.shopee.vn/2qWj8opTcR',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mwa2q22ngc256d.webp',
  },
]
