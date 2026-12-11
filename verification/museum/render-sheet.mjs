// Comparison sheet: node verification/museum/render-sheet.mjs <out.png> <key>:<labelA>=<glb>... ; see spec JSON arg instead:
// node verification/museum/render-sheet.mjs out.png spec.json  (spec = [{key,label,glb,shipped}]) ; serves the repo root on 4191.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const { chromium } = await import(pathToFileURL(process.env.STELLARIS_PLAYWRIGHT_PATH).href);
const [out, specFile] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(specFile, "utf8"));
const root = path.resolve(".");
const srv = http.createServer((q, s) => { const f = path.join(root, decodeURIComponent(new URL(q.url, "http://x").pathname)); fs.readFile(f, (e, d) => { if (e) { s.writeHead(404).end(); return; } s.writeHead(200, { "Content-Type": f.endsWith(".js") ? "text/javascript" : f.endsWith(".html") ? "text/html" : "application/octet-stream" }).end(d); }); }).listen(4191);
const b = await chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=d3d11", "--force-high-performance-gpu", "--ignore-gpu-blocklist"] });
const p = await b.newPage(); p.on("pageerror", e => console.log("ERR", e.message));
await p.goto("http://127.0.0.1:4191/verification/museum/render-sheet.html"); await p.waitForFunction(() => window.ready);
const rows = spec.map(r => ({ icon: `/public/museum/img/${r.key}.webp`, url: "/" + r.glb, label: r.label, shipped: r.shipped }));
const data = await p.evaluate(r => window.sheet(r), rows);
fs.writeFileSync(out, Buffer.from(data.split(",")[1], "base64")); await b.close(); srv.close(); console.log("wrote", out);

