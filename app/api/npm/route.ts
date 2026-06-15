export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const stack = searchParams.get("stack") || "React";

  const keyword = stack.toLowerCase();

  const res = await fetch(
    `https://registry.npmjs.org/-/v1/search?text=${keyword}&size=10&ranking=popularity`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) return Response.json({ error: "NPM API failed" }, { status: res.status });

  const json = await res.json();

  const packages = json.objects.map((obj: any) => ({
    name: obj.package.name,
    version: obj.package.version,
    description: obj.package.description ?? "",
    url: `https://www.npmjs.com/package/${obj.package.name}`,
    date: obj.package.date,
  }));

  return Response.json({ packages });
}