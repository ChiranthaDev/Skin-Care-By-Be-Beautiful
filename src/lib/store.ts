/**
 * Saves orders, messages and sign-ups as files in the data folder.
 * Good for this computer or a server with its own disk. On hosting without a disk
 * (Vercel and similar) swap this file for a database.
 */
import { promises as fs } from "fs";
import path from "path";

const DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
let queue: Promise<unknown> = Promise.resolve();

export function append(file: "orders" | "messages" | "newsletter", row: Record<string, unknown>) {
  const job = queue.then(async () => {
    await fs.mkdir(DIR, { recursive: true });
    const target = path.join(DIR, `${file}.json`);
    let list: unknown[] = [];
    try {
      list = JSON.parse(await fs.readFile(target, "utf8"));
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    }
    if (file === "newsletter" && list.some((x) => (x as { email?: string }).email === row.email)) return;
    list.push(row);
    const tmp = `${target}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(list, null, 2), "utf8");
    await fs.rename(tmp, target);
  });
  queue = job.catch(() => undefined);
  return job;
}

const hits = new Map<string, number[]>();

/** At most `max` requests per visitor in ten minutes. */
export function tooMany(req: Request, bucket: string, max = 8) {
  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

export const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, max) : "";

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function body(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const text = await req.text();
    if (text.length > 20_000) return null;
    const j = JSON.parse(text);
    return j && typeof j === "object" && !Array.isArray(j) ? j : null;
  } catch {
    return null;
  }
}
