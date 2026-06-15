"use client";
import { useEffect, useState } from "react";

type Package = { name: string; version: string; description: string; url: string; date: string };

export default function NpmReleases({ stack }: { stack: string }) {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/npm?stack=${stack}`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load");
        return r.json();
      })
      .then(({ packages }) => setPackages(packages))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [stack]);

  if (loading) return <p className="text-gray-400 text-sm">Loading...</p>;
  if (error) return <p className="text-red-400 text-sm">Error: {error}</p>;
  if (packages.length === 0) return <p className="text-gray-400 text-sm">No packages found.</p>;

  return (
    <ul className="space-y-3">
      {packages.map((pkg) => (
        <li key={pkg.name}>
          <div className="flex items-center gap-2 mb-0.5">
            <a
              href={pkg.url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 hover:underline text-sm font-mono"
            >
              {pkg.name}
            </a>
            <span className="text-gray-500 text-xs">v{pkg.version}</span>
          </div>
          {pkg.description && (
            <p className="text-gray-400 text-xs truncate">{pkg.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}