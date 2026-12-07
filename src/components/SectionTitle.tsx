export default function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <div className="mb-4">
      <h2 id={id} className="font-display text-[1.35rem] leading-snug font-extrabold tracking-tight text-ink italic sm:text-2xl">
        {title}
      </h2>
    </div>
  )
}
