import { append, body, clean, isEmail, tooMany } from "@/lib/store";

export async function POST(req: Request) {
  const d = await body(req);
  if (!d) return Response.json({ error: "Please try again." }, { status: 400 });
  if (clean(d.website, 50)) return Response.json({ ok: true });
  if (tooMany(req, "news")) return Response.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  const email = clean(d.email, 120).toLowerCase();
  if (!isEmail(email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  await append("newsletter", { email, at: new Date().toISOString() });
  return Response.json({ ok: true });
}
