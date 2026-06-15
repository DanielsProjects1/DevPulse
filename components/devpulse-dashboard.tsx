"use client"

import { useState, useEffect } from "react"
import { Activity, GitBranch, Newspaper, Package, ShieldAlert, Boxes } from "lucide-react"
import type { Stack } from "@/lib/devpulse-data"
import { STACKS } from "@/lib/devpulse-data"
import { DashboardCard } from "@/components/dashboard-card"
import { StackSelector } from "@/components/stack-selector"
import { CveList, MavenProse, NewsList, NpmList, RepoList } from "@/components/dashboard-cards"

export function DevPulseDashboard() {
  const [stack, setStack] = useState<Stack>("React")
  const [repos, setRepos] = useState([])
  const [cves, setCves] = useState([])
  const [packages, setPackages] = useState([])
  const [maven, setMaven] = useState("")
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)

    Promise.all([
      fetch(`/api/github/trending?stack=${stack}`).then(r => r.json()),
      fetch(`/api/cves?stack=${stack}`).then(r => r.json()),
      fetch(`/api/npm?stack=${stack}`).then(r => r.json()),
      fetch(`/api/maven`).then(r => r.json()),
      fetch(`/api/ekkoe/dev-news`).then(r => r.json()),
    ]).then(([reposData, cvesData, npmData, mavenData, newsData]) => {
      setRepos(reposData.repos?.map((r: any) => ({
        name: r.slug,
        url: r.url,
        stars: r.stars?.toLocaleString() ?? "—",
        desc: r.description ?? "",
      })) ?? [])

      setCves(cvesData.cves?.map((c: any) => ({
        id: c.id,
        title: c.summary,
        severity: c.severity?.toLowerCase() ?? "medium",
      })) ?? [])

      setPackages(npmData.packages?.map((p: any) => ({
        name: p.name,
        version: p.version,
        url: p.url,
      })) ?? [])

      setMaven(mavenData.answer ?? "")

      setNews(newsData.articles?.map((a: any) => ({
        title: a.title,
        source: "TechCrunch",
        url: a.url,
      })) ?? [])
    }).finally(() => setLoading(false))
  }, [stack])

  return (
    <main className="min-h-screen bg-gray-950 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Activity className="size-5 text-emerald-400" aria-hidden="true" />
            <div>
              <h1 className="text-lg font-semibold text-gray-100">DevPulse</h1>
              <p className="text-xs text-gray-500">The pulse of the {stack} ecosystem</p>
            </div>
          </div>
          <StackSelector active={stack} onChange={setStack} />
        </header>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <DashboardCard title="Trending Repos" icon={GitBranch} count={`${repos.length}`}>
            {loading ? <p className="px-2 py-2 text-sm text-gray-500">Loading...</p> : <RepoList repos={repos} />}
          </DashboardCard>

          <DashboardCard title="Recent CVEs" icon={ShieldAlert} count={`${cves.length}`}>
            {loading ? <p className="px-2 py-2 text-sm text-gray-500">Loading...</p> : <CveList cves={cves} />}
          </DashboardCard>

          <DashboardCard title="NPM Packages" icon={Package} count={`${packages.length}`}>
            {loading ? <p className="px-2 py-2 text-sm text-gray-500">Loading...</p> : <NpmList packages={packages} />}
          </DashboardCard>

          <DashboardCard title="Maven Releases" icon={Boxes}>
            {loading ? <p className="px-2 py-2 text-sm text-gray-500">Loading...</p> : <MavenProse text={maven} />}
          </DashboardCard>

          <DashboardCard title="Developer News" icon={Newspaper} count={`${news.length}`} className="md:col-span-2 lg:col-span-2">
            {loading ? <p className="px-2 py-2 text-sm text-gray-500">Loading...</p> : <NewsList news={news} />}
          </DashboardCard>
        </div>
      </div>
    </main>
  )
}