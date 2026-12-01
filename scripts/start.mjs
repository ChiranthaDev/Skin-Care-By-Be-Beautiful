// Starts the website on this computer and opens the browser.
// Rebuilds by itself when something in src or public has changed.
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);
const next = path.join(root, "node_modules", "next", "dist", "bin", "next");
const MARK = path.join(root, ".next", "built-at");

const newest = (p) => {
  const s = fs.statSync(p);
  if (!s.isDirectory()) return s.mtimeMs;
  return fs.readdirSync(p).reduce((m, f) => Math.max(m, newest(path.join(p, f))), s.mtimeMs);
};
const free = (port) =>
  new Promise((ok) => {
    const s = net.createServer();
    s.once("error", () => ok(false));
    s.listen(port, "127.0.0.1", () => s.close(() => ok(true)));
  });
const isOurs = async (port) => {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(4000) });
    return (await r.text()).includes("Be Beautiful by Ishanio");
  } catch {
    return false;
  }
};
const openBrowser = (port) => spawn("cmd", ["/c", "start", "", `http://localhost:${port}`], { stdio: "ignore", detached: true }).unref();

if (!fs.existsSync(next)) {
  console.log("First run: installing, this takes a few minutes.");
  if (spawnSync("npm install", { stdio: "inherit", shell: true }).status !== 0) process.exit(1);
}

const changed = Math.max(...["src", "public", "next.config.ts", "package.json"].map(newest));
const built = fs.existsSync(MARK) ? Number(fs.readFileSync(MARK, "utf8")) : 0;
const stale = changed > built;

if (!stale && (await isOurs(3200))) {
  console.log("Already running. Opening http://localhost:3200");
  openBrowser(3200);
  process.exit(0);
}

let port = 3200;
while (!(await free(port))) port++;

if (stale) {
  console.log("Preparing the website.");
  if (spawnSync(process.execPath, [next, "build"], { stdio: "inherit" }).status !== 0) {
    console.log("\nSomething in the files is not right. The message above says where.");
    process.exit(1);
  }
  fs.writeFileSync(MARK, String(Date.now()));
}

const server = spawn(process.execPath, [next, "start", "-H", "127.0.0.1", "-p", String(port)], { stdio: "inherit" });
for (let i = 0; i < 60 && !(await isOurs(port)); i++) await new Promise((r) => setTimeout(r, 500));
console.log(`\nOpen http://localhost:${port}\nKeep this window open while you use the website.\n`);
if (!process.argv.includes("--quiet")) openBrowser(port);
server.on("exit", (c) => process.exit(c ?? 0));
