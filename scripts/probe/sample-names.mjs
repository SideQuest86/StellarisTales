// Prints the open chapter's sample / substituted names for a list of story:chapter links, in both languages (v5 spot check).
//   node scripts/probe/sample-names.mjs story[:chapter] ...   (STELLARIS_PREVIEW_URL, SAMPLES=off to compare)
import { pathToFileURL } from "node:url";
const playwright = await import(pathToFileURL(process.env.STELLARIS_PLAYWRIGHT_PATH).href);
const base = process.env.STELLARIS_PREVIEW_URL || "http://127.0.0.1:4173/";
const browser = await playwright.chromium.launch({ channel: process.env.STELLARIS_BROWSER_CHANNEL || undefined, headless: true });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
page.on("pageerror", (e) => console.log("pageerror", e.message));
await page.goto(base, { waitUntil: "domcontentloaded" });
await page.evaluate((off) => { localStorage.clear(); if (off) localStorage.setItem("st-samples", "off"); }, process.env.SAMPLES === "off");
for (const arg of process.argv.slice(2)) {
  const [story, chapter] = arg.split(":").length > 2 ? [arg.split(":")[0], arg.split(":").slice(1).join(":")] : arg.split(":");
  for (const lang of ["zh", "en"]) {
    await page.evaluate((l) => localStorage.setItem("st-language", l), lang);
    await page.goto(base + `#story=${story}${chapter ? `&chapter=${encodeURIComponent(chapter)}` : ""}`, { waitUntil: "domcontentloaded" });
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForSelector("#reader:not([hidden]):not(.prewarm) .chapter-document", { timeout: 30000 });
    await page.waitForTimeout(500);
    const out = await page.evaluate(() => {
      const doc = document.querySelector(".chapter-document");
      const spans = [...doc.querySelectorAll(".game-name")].map((s) => `${s.textContent} «${s.dataset.note}»`);
      const sentences = [...doc.querySelectorAll(".game-name")].map((s) => (s.closest("p, button, h1, li, span.next-text") || s.parentElement).textContent.replace(/\s+/g, " ").trim().slice(0, 220));
      return { id: doc.dataset.doc, title: document.querySelector("#reader-title")?.textContent, spans: [...new Set(spans)], sentences: [...new Set(sentences)] };
    });
    console.log(`\n== ${story} ${out.id} [${lang}] ${out.title}`);
    for (const s of out.spans) console.log("  name:", s);
    for (const s of out.sentences.slice(0, 6)) console.log("  >", s);
  }
}
await browser.close();
