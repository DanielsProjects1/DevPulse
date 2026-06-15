import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

export function DashboardCard({
  title,
  icon: Icon,
  count,
  children,
  className,
}: {
  title: string
  icon: LucideIcon
  count?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      className={`flex flex-col rounded-lg border border-gray-800 bg-gray-900/40 ${className ?? ""}`}
    >
      <header className="flex items-center justify-between border-b border-gray-800 px-4 py-3">
        <div className="flex items-center gap-2">
          <Icon className="size-4 text-gray-400" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-gray-100">{title}</h2>
        </div>
        {count ? (
          <span className="rounded border border-gray-800 bg-gray-950 px-1.5 py-0.5 font-mono text-xs text-gray-400">
            {count}
          </span>
        ) : null}
      </header>
      <div className="flex-1 p-2">{children}</div>
    </section>
  )
}