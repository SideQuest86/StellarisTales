// What a reader reads, written down: walks long stories in the real page from the opening to the end of a route, several
// routes a story, and saves the text on screen chapter by chapter (title, narrative, choices, the reply, the ways on), the
// same steps in Chinese and English, for a person or a reviewer to read through.
//   STELLARIS_PLAYWRIGHT_PATH=… [STELLARIS_PREVIEW_URL=…] [JOURNEY_STORIES=a,b] [ROUTES=3] [MAX=45]
//   node scripts/probe/reading-transcript.mjs <out dir>
import fs from "node:fs";
import { pathToFileURL } from "node:url";
const playwright = await import(pathToFileURL(process.env.STELLARIS_PLAYWRIGHT_PATH).href);
const base = process.env.STELLARIS_PREVIEW_URL || "http://127.0.0.1:4173/";
const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const stories = (process.env.JOURNEY_STORIES ||
  "cetana,contingency,the-shroud,event-utopia-2500,origin_unplugged,origin_treasure_hunters,origin_legendary_leader,shroudwalker-divination,curators,horizon-signal,event-anomaly-5007,event-bio-1,event-fircon-6000,first-league,vultaum,rift-siege-on-paradise").split(",");
const routes = Number(process.env.ROUTES || 3), max = Number(process.env.MAX || 45);
const browser = await playwright.chromium.launch({ channel: process.env.STELLARIS_BROWSER_CHANNEL || undefined, headless: true });
const DOC = "#reader:not([hidden]):not(.prewarm) .chapter-document";
const errors = [];
const read = (page) => page.evaluate((sel) => {
  const d = document.querySelector(sel);
  const shown = (n) => n.offsetParent !== null;
  return { doc: d.dataset.doc, text: d.innerText.replace(/\n{3,}/g, "\n\n").trim(),
    choices: [...d.querySelectorAll(".choice:not(.chosen) .choice-button:not([aria-disabled=true])")].map((b, i) => shown(b) ? i : -1).filter((i) => i >= 0).length,
    next: [...d.querySelectorAll(".next-chapter[data-chapter]")].map((b, i) => ({ i, to: b.dataset.chapter, label: b.innerText.replace(/\s+/g, " ").trim(), shown: shown(b) })).filter((x) => x.shown) };
}, DOC);
async function walk(page, story, route, lang, plan) {
  await page.evaluate((l) => { localStorage.clear(); localStorage.setItem("st-language", l); }, lang);
  await page.goto(base + `#story=${story}`, { waitUntil: "domcontentloaded" });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector(DOC, { timeout: 30000 });
  await page.waitForTimeout(700);
  const lines = [], steps = [], seen = new Set();
  for (let n = 0; n < max; n++) {
    let o = await read(page);
    seen.add(o.doc);
    lines.push(`\n### ${n + 1}. ${o.doc}\n\n${o.text}`);
    const s = plan ? plan[n] : {};
    if (!s) break;
    if (!o.next.length && o.choices) {
      // (the option is remembered by its place in the story's data: one language may show two options as one)
      const open = `${DOC} .choice:not(.chosen) .choice-button:not([aria-disabled=true])`;
      if (!plan) s.choice = await page.locator(open).nth((route * 7 + n * route + (route ? 1 : 0)) % o.choices).getAttribute("data-choice-source");
      const b = page.locator(`${open}[data-choice-source="${s.choice}"]`);
      if (s.choice === undefined || !(await b.count())) { lines.push("\n> !! the option the other language chose is not shown here"); break; }
      const label = (await b.innerText()).replace(/\s+/g, " ").trim();
      await b.click();
      await page.waitForTimeout(300);
      const before = o.text;
      o = await read(page);
      const fresh = o.text.split("\n").filter((l) => l.trim() && !before.includes(l.trim()));
      lines.push(`\n> CHOSE: ${label}\n\nNew on screen after the choice:\n${fresh.join("\n")}`);
    }
    const ways = o.next.filter((x) => !seen.has(x.to));
    const go = plan ? o.next.find((x) => x.to === s.to) : ways[route % (ways.length || 1)];
    if (!plan) { steps.push(s); s.to = go?.to; }
    if (!go) { lines.push(plan && s.to ? `\n> !! the other language goes on to ${s.to} here` : "\n> END OF THE ROUTE"); break; }
    lines.push(`\n> WENT ON BY: ${go.label}`);
    const from = o.doc;
    await page.locator(`${DOC} .next-chapter[data-chapter]`).nth(go.i).click();
    await page.waitForFunction(([sel, d]) => { const x = document.querySelector(sel)?.dataset.doc; return x && x !== d; }, [DOC, from], { timeout: 15000 });
    await page.waitForTimeout(150);
  }
  return { text: lines.join("\n"), steps, chapters: seen.size, seen };
}
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(base, { waitUntil: "domcontentloaded" });
for (const story of stories) {
  const text = { en: "", zh: "" }, all = new Set(), lens = [], told = new Set();
  for (let r = 0; r < routes; r++) {
    const en = await walk(page, story, r, "en");
    const key = JSON.stringify(en.steps);
    if (told.has(key)) continue;
    told.add(key);
    const zh = await walk(page, story, r, "zh", en.steps);
    text.en += `\n\n## Route ${r + 1}\n${en.text}`;
    text.zh += `\n\n## Route ${r + 1}\n${zh.text}`;
    en.seen.forEach((x) => all.add(x));
    lens.push(`${en.chapters}/${zh.chapters}`);
  }
  for (const l of ["en", "zh"]) fs.writeFileSync(`${out}/${story}.${l}.md`, `# ${story} (${l})${text[l]}\n`);
  console.log(story, "routes en/zh chapters", lens.join(" "), "distinct", all.size, "KB", Math.round((text.en.length + text.zh.length) / 1000));
}
await browser.close();
console.log("page errors", errors.length, errors.slice(0, 3));
