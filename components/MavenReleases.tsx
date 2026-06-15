"use client";
import { useEffect, useState } from "react";

export default function MavenReleases() {
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/maven")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load");
        return r.json();
      })
      .then(({ answer }) => setAnswer(answer))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-gray-400 text-sm">Loading...</p>;
  if (error) return <p className="text-red-400 text-sm">Error: {error}</p>;
  if (!answer) return <p className="text-gray-400 text-sm">No data found.</p>;

//   return <p className="text-gray-300 text-sm leading-relaxed">{answer}</p>;\
  return (
    <p
        className="text-gray-300 text-sm leading-relaxed"
        dangerouslySetInnerHTML={{
        __html: answer
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\n/g, "<br/>"),
        }}
    />
    );
}