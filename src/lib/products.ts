import type { Product } from '../types/product'

/**
 * Sắp xếp theo `order` tăng dần. Sản phẩm không có `order` xếp cuối;
 * trùng `order` (hoặc cùng không có) thì giữ thứ tự trong file (Array.sort là stable).
 */
export function sortProducts(products: readonly Product[]): Product[] {
  const rank = (p: Product) => p.order ?? Number.MAX_SAFE_INTEGER
  return [...products].sort((a, b) => rank(a) - rank(b))
}

/** Chuẩn hoá để tìm kiếm tiếng Việt không dấu, không phân biệt hoa thường: "Dây Nhảy" → "day nhay" */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

/** Sản phẩm khớp khi tên/mô tả chứa đủ mọi từ trong ô tìm kiếm (thứ tự từ không quan trọng) */
export function matchesSearch(product: Product, query: string): boolean {
  const words = normalizeText(query).split(' ').filter(Boolean)
  if (words.length === 0) return true
  const haystack = normalizeText(`${product.name} ${product.description}`)
  return words.every((w) => haystack.includes(w))
}
