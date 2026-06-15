export async function GET() {
  const res = await fetch("https://ekkoe.vercel.app/api/v1/apis/latest-maven-releases", {
    headers: { Authorization: `Bearer ${process.env.EKKOE_API_KEY}` },
    next: { revalidate: 3600 },
  });

  if (!res.ok) return Response.json({ error: "Ekkoe API failed" }, { status: res.status });

  const { data } = await res.json();

  return Response.json({ answer: data.answer });
}