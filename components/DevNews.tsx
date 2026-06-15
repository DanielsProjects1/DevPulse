// "use client";
// import { useEffect, useState } from "react";

// type Article = { title: string; summary: string; url: string };

// export default function DevNews() {
//   const [articles, setArticles] = useState<Article[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     fetch("/api/ekkoe/dev-news")
//       .then((r) => {
//         if (!r.ok) throw new Error("Failed to load");
//         return r.json();
//       })
//       .then(({ articles }) => setArticles(articles))
//       .catch((e) => setError(e.message))
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) return <p className="text-gray-400 text-sm">Loading...</p>;
//   if (error) return <p className="text-red-400 text-sm">Error: {error}</p>;
//   if (articles.length === 0) return <p className="text-gray-400 text-sm">No news found.</p>;

//   return (
//     <ul className="space-y-3">
//       {articles.map((article) => (
//         <li key={article.url}>
//           <a
//             href={article.url}
//             target="_blank"
//             rel="noreferrer"
//             className="text-blue-400 hover:underline text-sm block mb-0.5"
//           >
//             {article.title}
//           </a>
//           <p className="text-gray-400 text-xs">{article.summary}</p>
//         </li>
//       ))}
//     </ul>
//   );
// }

"use client";
import { useEffect, useState } from "react";

type Article = { title: string; url: string };

export default function DevNews() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/ekkoe/dev-news")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load");
        return r.json();
      })
      .then(({ articles }) => setArticles(articles))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-gray-400 text-sm">Loading...</p>;
  if (error) return <p className="text-red-400 text-sm">Error: {error}</p>;
  if (articles.length === 0) return <p className="text-gray-400 text-sm">No news found.</p>;

  return (
    <ul className="space-y-2">
      {articles.map((article) => (
        <li key={article.title}>
          <a
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 hover:underline text-sm block"
          >
            {article.title}
          </a>
        </li>
      ))}
    </ul>
  );
}