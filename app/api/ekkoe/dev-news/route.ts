export async function GET() {
  const r = await fetch("https://ekkoe.vercel.app/api/v1/apis/recent-developer-news-headlines", {
    headers: { Authorization: `Bearer ${process.env.EKKOE_API_KEY}` },
    next: { revalidate: 300 },
  });

  if (!r.ok) return Response.json({ error: "Ekkoe API failed" }, { status: r.status });

  const { data } = await r.json();
  const answer: string = data.answer;

  // Parse "- headline" bullet lines
  const articles = answer
    .split("\n")
    .filter((line: string) => line.trim().startsWith("-"))
    .map((line: string) => ({
      title: line.replace(/^-\s*/, "").trim(),
      url: `https://techcrunch.com/search/?q=${encodeURIComponent(line.replace(/^-\s*/, "").trim())}`,
    }));

  return Response.json({ articles });
}