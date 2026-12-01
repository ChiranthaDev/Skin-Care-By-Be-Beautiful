import { append, body, clean, isEmail, tooMany } from "@/lib/store";

export async function POST(req: Request) {
  const d = await body(req);
  if (!d) return Response.json({ error: "Please try again." }, { status: 400 });
  if (clean(d.website, 50)) return Response.json({ ok: true });
  if (tooMany(req, "contact")) return Response.json({ error: "Too many messages. Please wait a few minutes." }, { status: 429 });
  const name = clean(d.name, 80);
  const email = clean(d.email, 120);
  const subject = clean(d.subject, 120);
  const message = clean(d.message, 3000);
  if (!name || !isEmail(email) || !message) return Response.json({ error: "Enter your name, a valid email and a message." }, { status: 400 });
  await append("messages", { name, email, subject, message, at: new Date().toISOString() });
  return Response.json({ ok: true });
}
