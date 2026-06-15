export async function GET() {
  const res = await fetch(
    "https://ekkoe.vercel.app/api/v1/apis/top-trending-github-repos",
    {
      headers: { Authorization: `Bearer ${process.env.EKKOE_API_KEY}` },
      next: { revalidate: 300 }, // cache 5 min, matches Ekkoe's TTL
    }
  );

  if (!res.ok) return Response.json({ error: "Ekkoe fetch failed" }, { status: res.status });

  const { data, meta } = await res.json();
  console.log("raw answer: ", data.answer);

  const repos = [...(data.answer as string).matchAll(/\*\*([a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+)\*\*/g)]
  .map((match) => ({
    slug: match[1],
    url: `https://github.com/${match[1]}`,
  }));

  return Response.json({ repos, cachedAt: meta.cachedAt });
}