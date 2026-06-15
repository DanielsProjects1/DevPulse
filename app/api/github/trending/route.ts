export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const stack = searchParams.get("stack") || "React";

  // Map stack name to GitHub topic
  const topicMap: Record<string, string> = {
    React: "react",
    Java: "java",
    Python: "python",
    Rust: "rust",
  };

  const topic = topicMap[stack] ?? stack.toLowerCase();
  const date = new Date();
  date.setDate(date.getDate() - 7);
  const since = date.toISOString().split("T")[0]; // e.g. 2026-06-08

  const r = await fetch(
    `https://api.github.com/search/repositories?q=topic:${topic}+created:>${since}&sort=stars&order=desc&per_page=10`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      next: { revalidate: 3600 },
    }
  );

  if (!r.ok) return Response.json({ error: "GitHub API failed" }, { status: r.status });

  const { items } = await r.json();

  const repos = items.map((repo: any) => ({
    slug: repo.full_name,
    url: repo.html_url,
    stars: repo.stargazers_count,
    description: repo.description,
  }));

  return Response.json({ repos });
}