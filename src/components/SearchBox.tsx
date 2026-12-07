import { useRef } from 'react'
import { CloseIcon, SearchIcon } from './icons'

interface Props {
  value: string
  onChange: (value: string) => void
}

/** Ô tìm kiếm lọc ngay khi gõ. Chữ 16px để iOS không tự phóng to khi bấm vào. */
export default function SearchBox({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div role="search" className="relative">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && onChange('')}
        placeholder="Tìm sản phẩm, ví dụ: dây nhảy"
        aria-label="Tìm sản phẩm"
        autoComplete="off"
        enterKeyHint="search"
        className="min-h-12 w-full rounded-full border border-line bg-surface pr-12 pl-12 text-base text-ink shadow-soft transition outline-none placeholder:text-muted/80 focus:border-primary-strong/60 focus:shadow-glow [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('')
            inputRef.current?.focus()
          }}
          aria-label="Xoá tìm kiếm"
          className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-ink"
        >
          <CloseIcon className="size-4" />
        </button>
      )}
    </div>
  )
}
