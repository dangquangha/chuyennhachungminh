import { SparkleIcon } from './icons'

export default function Badge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-black/85 px-2.5 py-1 text-xs font-semibold text-primary shadow-soft ring-1 ring-primary/40">
      <SparkleIcon className="size-3" />
      {children}
    </span>
  )
}
