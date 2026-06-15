export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const stack = searchParams.get("stack") || "React";

  const res = await fetch("https://api.osv.dev/v1/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      package: { name: stack.toLowerCase(), ecosystem: "npm" },
      page_size: 10,
    }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return Response.json({ error: "OSV API failed" }, { status: res.status });

  const json = await res.json();

  const cves = (json.vulns ?? []).map((v: any) => ({
    id: v.id,
    summary: v.summary ?? "No summary available",
    severity: v.database_specific?.severity ?? "UNKNOWN",
    url: `https://osv.dev/vulnerability/${v.id}`,
    published: v.published,
  }));

  return Response.json({ cves });
}