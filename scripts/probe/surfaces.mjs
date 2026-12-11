// v5 UI review: screenshots of every surface at every size, in both languages, for contact sheets (scripts/probe/sheet.py).
//   node scripts/probe/surfaces.mjs [outDir] (STELLARIS_PREVIEW_URL, SURFACE_SIZES=phone,landscape,…, SURFACE_LANGS=zh,en)
// Also records page errors, horizontal overflow and elements that leave the viewport, per shot (outDir/surfaces.json).
import fs from "node:fs";
import { pathToFileURL } from "node:url";
const playwright = await import(pathToFileURL(process.env.STELLARIS_PLAYWRIGHT_PATH).href);
const base = process.env.STELLARIS_PREVIEW_URL || "http://127.0.0.1:4173/";
const out = process.argv[2] || "docs/refine/v5/work/surfaces";
fs.mkdirSync(out, { recursive: true });
const SIZES = {
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  landscape: { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  tablet: { viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  laptop: { viewport: { width: 1366, height: 768 } },
  desktop: { viewport: { width: 1920, height: 1080 } },
  large: { viewport: { width: 2560, height: 1440 } },
};
const sizes = (process.env.SURFACE_SIZES || Object.keys(SIZES).join(",")).split(",");
const langs = (process.env.SURFACE_LANGS || "zh,en").split(",");
const browser = await playwright.chromium.launch({ channel: process.env.STELLARIS_BROWSER_CHANNEL || undefined, headless: true, args: ["--enable-unsafe-swiftshader"] });
const report = [];
const ready = (page) => page.waitForSelector("#reader:not([hidden]):not(.prewarm) .chapter-document", { timeout: 30000 });
async function shot(page, ctx, name) {
  await page.waitForTimeout(700);
  const facts = await page.evaluate(() => {
    const over = document.documentElement.scrollWidth - innerWidth;
    const outside = [...document.querySelectorAll("button, a, input, select, h1, h2, p")].filter((e) => {
      if (!e.offsetParent || e.closest("[hidden], .flow-svg, .archive-scene, canvas, .visually-hidden, .sr-only")) return false;
      const r = e.getBoundingClientRect();
      return r.width > 0 && (r.right > innerWidth + 2 || r.left < -2) && getComputedStyle(e).position !== "fixed" && !e.closest("[class*=rail], .archive-row, .row, .catalogue");
    }).slice(0, 5).map((e) => `${e.tagName}.${e.className}`.slice(0, 60));
    return { overflowX: over, outside };
  });
  const file = `${ctx.size}-${ctx.lang}-${name}.png`;
  await page.screenshot({ path: `${out}/${file}` });
  report.push({ ...ctx, name, file, ...facts, errors: [...ctx.errors] });
  ctx.errors.length = 0;
}
for (const size of sizes) for (const lang of langs) {
  const context = await browser.newContext({ ...SIZES[size], reducedMotion: process.env.SURFACE_REDUCED ? "reduce" : "no-preference" });
  const page = await context.newPage();
  const ctx = { size, lang, errors: [] };
  page.on("pageerror", (e) => ctx.errors.push(e.message));
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.evaluate((l) => { localStorage.clear(); localStorage.setItem("st-language", l); }, lang);
  await page.reload({ waitUntil: "load" });
  await page.waitForSelector("#open-story");
  await page.waitForTimeout(2500);
  await shot(page, ctx, "01-archive");
  // Reader: a story with art, a choice made.
  await page.goto(base + "#story=horizon-signal&chapter=akx.9001", { waitUntil: "domcontentloaded" });
  await ready(page);
  await page.waitForTimeout(1500);
  await shot(page, ctx, "02-reader");
  const choice = page.locator(".choice-button:not([aria-disabled=true])").first();
  if (await choice.count()) { await choice.scrollIntoViewIfNeeded(); await choice.click(); }
  await shot(page, ctx, "03-choice");
  // Story map (phone: the full-screen map; elsewhere the expanded map).
  if (await page.locator("#chapter-toggle").isVisible()) await page.locator("#chapter-toggle").click();
  else if (await page.locator("[data-flow-expand]").isVisible()) await page.locator("[data-flow-expand]").click();
  await shot(page, ctx, "04-map");
  await page.keyboard.press("Escape");
  if (await page.locator("[data-flow-close]").isVisible().catch(() => false)) await page.locator("[data-flow-close]").click();
  // Empire profile with sample names.
  await page.locator("[data-profile-open]").first().click().catch(() => {});
  await page.locator(".profile-panel").scrollIntoViewIfNeeded().catch(() => {});
  await shot(page, ctx, "05-profile");
  // An ending: the next story / another way in.
  await page.goto(base + "#story=event-anomaly-5007", { waitUntil: "domcontentloaded" });
  await ready(page);
  await page.waitForTimeout(1200);
  await page.locator(".choice-button").nth(1).click();
  await page.locator(".choice.chosen .reading-complete").scrollIntoViewIfNeeded().catch(() => {});
  await shot(page, ctx, "06-route-end");
  // Search.
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#open-story");
  await page.locator("#search-open, [data-search-open], .search-button").first().click().catch(() => page.keyboard.press("/"));
  await page.waitForTimeout(300);
  await page.keyboard.type(lang === "zh" ? "虫洞" : "wormhole");
  await page.waitForTimeout(1800);
  await shot(page, ctx, "07-search");
  await page.keyboard.press("Escape");
  // Grand Archive: list and an exhibit.
  await page.goto(base + "#museum", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500);
  await shot(page, ctx, "08-museum");
  const tile = page.locator(".museum-exhibit").nth(3);
  if (await tile.count()) { await tile.click().catch(() => {}); await page.waitForTimeout(2500); }
  await shot(page, ctx, "09-exhibit");
  // Soundtrack playlist.
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#open-story");
  await page.waitForTimeout(800);
  await page.locator("#playlist-toggle, [data-playlist], .playlist-button, #music-player .track-name").first().click().catch(() => {});
  await page.waitForTimeout(600);
  await shot(page, ctx, "10-playlist");
  // Offline: story download fails.
  await page.keyboard.press("Escape");
  await page.route("**/stories/cetana.json", (r) => r.abort());
  await page.goto(base + "#story=cetana", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3000);
  await shot(page, ctx, "11-offline");
  await context.close();
  console.log(size, lang, "done");
}
await browser.close();
fs.writeFileSync(`${out}/surfaces.json`, JSON.stringify(report, null, 1));
const bad = report.filter((r) => r.overflowX > 1 || r.outside.length || r.errors.length);
console.log(`${report.length} shots, ${bad.length} with overflow, off-screen controls or page errors`);
for (const b of bad) console.log(" ", b.file, b.overflowX > 1 ? `overflowX ${b.overflowX}` : "", b.outside.join(" "), b.errors.join(" | "));
