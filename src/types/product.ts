import type { CATEGORIES } from '../config/site'

export type Category = (typeof CATEGORIES)[number]

export interface Product {
  id: string
  /** Thứ tự hiển thị: số nhỏ hiện trước. Bỏ trống → xếp cuối, theo thứ tự trong file. */
  order?: number
  name: string
  description: string
  /**
   * Ảnh sản phẩm: đường dẫn trong public (ví dụ "/products/tripod.jpg") hoặc link ảnh đầy đủ.
   * Bỏ trống → dùng ảnh mặc định.
   */
  image?: string
  /** Một hoặc nhiều danh mục, ví dụ ['Nam', 'Nữ'] cho sản phẩm dùng được cho cả hai */
  categories: Category[]
  price?: string
  badge?: string
  /** Bỏ trống hoặc chuỗi rỗng → card hiển thị trạng thái "Sắp có link" */
  shopeeUrl?: string
}
