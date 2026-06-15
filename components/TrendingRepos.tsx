"use client";
import { useEffect, useState } from "react";

type Repo = { slug: string; url: string; stars: number; description: string };

export default function TrendingRepos({ stack }: { stack: string }) {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/github/trending?stack=${stack}`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load");
        return r.json();
      })
      .then(({ repos }) => setRepos(repos))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [stack]);

  if (loading) return <p className="text-gray-400 text-sm">Loading...</p>;
  if (error) return <p className="text-red-400 text-sm">Error: {error}</p>;

  return (
    <ul className="space-y-3">
      {repos.map((repo) => (
        <li key={repo.slug}>
          <a
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 hover:underline text-sm font-mono block"
          >
            {repo.slug}
          </a>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="text-yellow-500 text-xs">⭐ {repo.stars.toLocaleString()}</span>
            {repo.description && (
              <span className="text-gray-500 text-xs truncate">{repo.description}</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}