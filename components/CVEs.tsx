"use client";
import { useEffect, useState } from "react";

type CVE = { id: string; summary: string; severity: string; url: string; published: string };

const severityColor: Record<string, string> = {
  CRITICAL: "text-red-500",
  HIGH: "text-orange-400",
  MODERATE: "text-yellow-400",
  LOW: "text-green-400",
  UNKNOWN: "text-gray-400",
};

export default function CVEs({ stack }: { stack: string }) {
  const [cves, setCves] = useState<CVE[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/cves?stack=${stack}`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load");
        return r.json();
      })
      .then(({ cves }) => setCves(cves))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [stack]);

  if (loading) return <p className="text-gray-400 text-sm">Loading...</p>;
  if (error) return <p className="text-red-400 text-sm">Error: {error}</p>;
  if (cves.length === 0) return <p className="text-gray-400 text-sm">No vulnerabilities found.</p>;

  return (
    <ul className="space-y-3">
      {cves.map((cve) => (
        <li key={cve.id}>
          <div className="flex items-center gap-2 mb-0.5">
            <a
              href={cve.url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 hover:underline text-sm font-mono"
            >
              {cve.id}
            </a>
            <span className={`text-xs font-medium ${severityColor[cve.severity] ?? "text-gray-400"}`}>
              {cve.severity}
            </span>
          </div>
          <p className="text-gray-400 text-xs">{cve.summary}</p>
        </li>
      ))}
    </ul>
  );
}