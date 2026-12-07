/**
 * Thông tin chung của kênh. Sửa các link ở đây, không cần đụng vào component.
 */
export const SITE = {
  name: 'WHY BODY?',
  tagline: 'Giải mã cơ thể – tập đúng, khoẻ thật 💪',
  avatar: '/avatar.png',
  tiktokHandle: '@whybodyofficial',
  /** TODO: link tạm (handle viết thiếu chữ i), sẽ cập nhật link kênh chính thức sau */
  tiktokUrl: 'https://www.tiktok.com/@whybodyoffical',
  /** Fanpage Facebook. Để chuỗi rỗng để ẩn nút. */
  facebookUrl: 'https://www.facebook.com/whybodyofficial',
  /** Email liên hệ hợp tác, hiển thị cuối trang. Để chuỗi rỗng để ẩn. */
  contactEmail: 'quangha2611@gmail.com',
} as const

/** Danh mục sản phẩm. Thêm/bớt danh mục ở đây; filter tự ẩn danh mục chưa có sản phẩm. */
export const CATEGORIES = [
  'Dụng cụ tập',
  'Phụ kiện tập',
  'Thực phẩm bổ sung',
  'Trang phục tập',
  'Phục hồi & chăm sóc',
] as const
