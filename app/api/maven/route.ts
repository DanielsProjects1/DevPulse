export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const stack = searchParams.get("stack") || "Java";

  const r = await fetch(
    `https://search.maven.org/solrsearch/select?q=${stack.toLowerCase()}&rows=10&wt=json`,
    { next: { revalidate: 3600 } }
  );

  if (!r.ok) return Response.json({ error: "Maven API failed" }, { status: r.status });

  const json = await r.json();

  const packages = json.response.docs.map((doc: any) => ({
    id: doc.id,
    name: doc.a,
    group: doc.g,
    version: doc.latestVersion,
    url: `https://search.maven.org/artifact/${doc.g}/${doc.a}`,
  }));

  return Response.json({ packages });
}