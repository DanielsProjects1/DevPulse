import { ArrowUpRight, Star } from "lucide-react"
import type {
  Cve,
  NewsItem,
  NpmPkg,
  Repo,
  Severity,
} from "@/lib/devpulse-data"

const severityStyles: Record<Severity, string> = {
  critical: "border-red-500/30 bg-red-500/10 text-red-400",
  high: "border-orange-500/30 bg-orange-500/10 text-orange-400",
  medium: "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
}

const rowClass =
  "group flex items-center justify-between gap-2 rounded-md px-2 py-2 transition-colors hover:bg-gray-800/60"

export function RepoList({ repos }: { repos: Repo[] }) {
  return (
    <ul className="flex flex-col">
      {repos.map((repo) => (
        <li key={repo.name}>
          <a href={repo.url} target="_blank" rel="noopener noreferrer" className={rowClass}>
            <span className="min-w-0">
              <span className="block truncate font-mono text-sm text-gray-100 group-hover:text-white">
                {repo.name}
              </span>
              <span className="block truncate text-xs text-gray-500">{repo.desc}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-gray-400">
              <Star className="size-3 fill-yellow-500/70 text-yellow-500/70" aria-hidden="true" />
              {repo.stars}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function CveList({ cves }: { cves: Cve[] }) {
  return (
    <ul className="flex flex-col">
      {cves.map((cve) => (
        <li key={cve.id} className="flex items-start justify-between gap-2 rounded-md px-2 py-2">
          <span className="min-w-0">
            <span className="block font-mono text-xs text-gray-400">{cve.id}</span>
            <span className="block text-sm text-gray-100">{cve.title}</span>
          </span>
          <span
            className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${severityStyles[cve.severity]}`}
          >
            {cve.severity}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function NpmList({ packages }: { packages: NpmPkg[] }) {
  return (
    <ul className="flex flex-col">
      {packages.map((pkg) => (
        <li key={pkg.name}>
          <a href={pkg.url} target="_blank" rel="noopener noreferrer" className={rowClass}>
            <span className="truncate font-mono text-sm text-gray-100 group-hover:text-white">
              {pkg.name}
            </span>
            <span className="shrink-0 rounded border border-gray-800 bg-gray-950 px-1.5 py-0.5 font-mono text-xs text-emerald-400">
              {pkg.version}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function MavenProse({ text }: { text: string }) {
  return (
    <p className="px-2 py-2 text-sm leading-relaxed text-gray-400">{text}</p>
  )
}

export function NewsList({ news }: { news: NewsItem[] }) {
  return (
    <ul className="flex flex-col">
      {news.map((item) => (
        <li key={item.title}>
          <a href={item.url} target="_blank" rel="noopener noreferrer" className={rowClass}>
            <span className="min-w-0">
              <span className="block truncate text-sm text-gray-100 group-hover:text-white">
                {item.title}
              </span>
              <span className="block text-xs text-gray-500">{item.source}</span>
            </span>
            <ArrowUpRight
              className="size-4 shrink-0 text-gray-600 transition-colors group-hover:text-gray-300"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}