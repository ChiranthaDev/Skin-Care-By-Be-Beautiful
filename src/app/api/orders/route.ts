import { getProduct, money } from "@/data/products";
import { site, whatsappLink } from "@/data/site";
import { append, body, clean, tooMany } from "@/lib/store";

export async function POST(req: Request) {
  const d = await body(req);
  if (!d) return Response.json({ error: "Please try again." }, { status: 400 });
  if (clean(d.website, 50)) return Response.json({ error: "Please try again." }, { status: 400 });
  if (tooMany(req, "orders")) return Response.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });

  const name = clean(d.name, 80);
  const phone = clean(d.phone, 20);
  const address = clean(d.address, 240);
  const city = clean(d.city, 80);
  const payment = clean(d.payment, 60);
  const note = clean(d.note, 600);
  if (!name || !/^[+\d][\d\s-]{8,15}$/.test(phone) || !address || !city)
    return Response.json({ error: "Enter your name, phone number, address and city." }, { status: 400 });

  // Prices always come from the server, never from the browser.
  const raw = Array.isArray(d.lines) ? d.lines.slice(0, 40) : [];
  const lines = raw.flatMap((x) => {
    const l = x as { slug?: unknown; option?: unknown; qty?: unknown };
    const p = getProduct(String(l.slug));
    const o = p?.options.find((y) => y.id === l.option);
    const qty = Math.floor(Number(l.qty));
    if (!p || !o || !(qty >= 1 && qty <= 20)) return [];
    return [{ name: p.name, option: o.label, qty, price: o.price, total: o.price * qty }];
  });
  if (!lines.length) return Response.json({ error: "Your bag is empty." }, { status: 400 });

  const subtotal = lines.reduce((n, l) => n + l.total, 0);
  const free = subtotal >= site.freeDeliveryFrom;
  const now = new Date();
  const ref = `BB-${now.toISOString().slice(2, 10).replace(/-/g, "")}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;

  await append("orders", { ref, at: now.toISOString(), name, phone, address, city, payment, note, lines, subtotal, delivery: free ? "free" : "to confirm" });

  const text = [
    `Order ${ref}`,
    "",
    ...lines.map((l) => `${l.qty} x ${l.name} (${l.option}): ${money(l.total)}`),
    "",
    `Subtotal: ${money(subtotal)}`,
    `Delivery: ${free ? "Free" : "Please confirm"}`,
    `Payment: ${payment}`,
    "",
    name,
    phone,
    `${address}, ${city}`,
    ...(note ? ["", `Note: ${note}`] : []),
  ].join("\n");

  return Response.json({ ref, link: whatsappLink(text) });
}
