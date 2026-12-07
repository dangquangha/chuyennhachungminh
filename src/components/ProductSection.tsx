import { useMemo, useRef, useState } from 'react'
import type { Product } from '../types/product'
import { CATEGORIES } from '../config/site'
import { matchesSearch } from '../lib/products'
import CategoryFilter, { ALL } from './CategoryFilter'
import SearchBox from './SearchBox'
import ProductCard from './ProductCard'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

/** Chỉ hiện bộ lọc khi đủ sản phẩm và có từ 2 danh mục trở lên */
const MIN_PRODUCTS_FOR_FILTER = 6

export default function ProductSection({ products }: { products: Product[] }) {
  const [active, setActive] = useState<string>(ALL)
  const [query, setQuery] = useState('')
  const sectionRef = useRef<HTMLElement>(null)

  // Lọc theo ô tìm kiếm trước, số đếm trên từng danh mục phản ánh kết quả tìm
  const matched = useMemo(() => products.filter((p) => matchesSearch(p, query)), [products, query])

  const categories = useMemo(() => CATEGORIES.filter((c) => products.some((p) => p.categories.includes(c))), [products])

  const counts = useMemo(() => {
    const counts: Record<string, number> = { [ALL]: matched.length }
    for (const c of categories) counts[c] = 0
    for (const p of matched) for (const c of new Set(p.categories)) counts[c] = (counts[c] ?? 0) + 1
    return counts
  }, [matched, categories])

  const showFilter = products.length >= MIN_PRODUCTS_FOR_FILTER && categories.length > 1
  const visible = active === ALL ? matched : matched.filter((p) => (p.categories as string[]).includes(active))
  const searching = query.trim() !== ''

  const scrollToTop = () => {
    // Nếu đã cuộn qua đầu danh sách, đưa người dùng về đầu để thấy kết quả lọc
    const el = sectionRef.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' })
  }

  const handleCategory = (cat: string) => {
    setActive(cat)
    scrollToTop()
  }

  const handleSearch = (value: string) => {
    setQuery(value)
    scrollToTop()
  }

  const resetFilters = () => {
    setQuery('')
    setActive(ALL)
  }

  return (
    <section ref={sectionRef} id="san-pham" aria-labelledby="products-title" className="mt-5 scroll-mt-2">
      <SectionTitle id="products-title" title="Đồ tập mình đã dùng" subtitle={`${products.length} món đã được chia sẻ trên TikTok`} />

      {/* Ô tìm kiếm + bộ lọc dính trên đầu khi cuộn */}
      <div className="sticky top-0 z-10 -mx-4 flex flex-col gap-3 bg-bg/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <SearchBox value={query} onChange={handleSearch} />
        {showFilter && <CategoryFilter categories={categories} active={active} onChange={handleCategory} counts={counts} />}
      </div>

      <p className="sr-only" aria-live="polite">
        Đang hiển thị {visible.length} sản phẩm
        {active !== ALL ? ` trong danh mục ${active}` : ''}
        {searching ? ` cho từ khoá ${query.trim()}` : ''}
      </p>

      {visible.length > 0 ? (
        <Reveal>
          <ul key={active} className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            {/* 3 card đầu nằm trong màn hình đầu tiên → tải ảnh ngay */}
            {visible.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 3} />
            ))}
          </ul>
        </Reveal>
      ) : (
        <div className="mt-4 rounded-[18px] border border-dashed border-line bg-surface px-5 py-8 text-center">
          {searching ? (
            <>
              <p className="text-ink">
                Không tìm thấy sản phẩm nào cho “<span className="font-semibold">{query.trim()}</span>”
                {active !== ALL ? ` trong mục ${active}` : ''}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex min-h-11 items-center rounded-full border border-primary-strong/30 px-5 text-sm font-semibold text-primary-strong transition hover:border-primary-strong active:scale-[0.97]"
              >
                Xem tất cả sản phẩm
              </button>
            </>
          ) : (
            <p className="text-muted">Danh mục này chưa có sản phẩm, quay lại sau nhé 💪</p>
          )}
        </div>
      )}
    </section>
  )
}
