// Reading journey (v5): reads long stories the way a reader does, both languages, desktop and phone, and measures what
// breaks the flow after each chapter change: where focus and the scroll position land, text jumping (layout shifts), how
// long the change takes, whether the map and the text agree about where the reader is, whether there is a way on or
// back, and words that read like system text. A choice is followed by its continuation; route ends go Back.
//   STELLARIS_PLAYWRIGHT_PATH=… [STELLARIS_PREVIEW_URL=…] [JOURNEY_STORIES=a,b] [JOURNEY_STEPS=12]
//   [JOURNEY_JSON=verification/v5/journey.json] [JOURNEY_SHOTS=dir] node scripts/verify-reading-journey.mjs
// Exit 1 on a hard failure (no current chapter on the map, map and text disagree, focus or scroll lost, a dead end, a
// chapter change over 1.5 s, a layout shift over 0.1, a page error). Soft findings (system-like words) are listed.
import fs from "node:fs";
import { pathToFileURL } from "node:url";

const playwright = await import(pathToFileURL(process.env.STELLARIS_PLAYWRIGHT_PATH).href);
const base = process.env.STELLARIS_PREVIEW_URL || "http://127.0.0.1:4173/";
const stories = (process.env.JOURNEY_STORIES ||
  "cetana,contingency,the-shroud,event-utopia-2500,origin_unplugged,origin_treasure_hunters,origin_legendary_leader,shroudwalker-divination,curators,horizon-signal,event-anomaly-5007,event-bio-1,event-fircon-6000,first-league,vultaum,rift-siege-on-paradise").split(",");
const steps = Number(process.env.JOURNEY_STEPS || 12);
const shots = process.env.JOURNEY_SHOTS;
if (shots) fs.mkdirSync(shots, { recursive: true });
const browser = await playwright.chromium.launch({ channel: process.env.STELLARIS_BROWSER_CHANNEL || undefined, headless: true });
const SIZES = {
  desktop: { viewport: { width: 1440, height: 900 } },
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};
const hard = [], soft = [], timings = [];
let changes = 0;
// Words that read as script or system text in the reader's own text (the game's prose, choices, conditions, captions).
const SYSTEM = [/\b[a-z]+_[a-z_]+\b/, /\bflag\b/i, /\b(?:AND|OR|NOT)\b/, /= ?(?:yes|no)\b/, /\[|\]|\$|£|§/, /\bundefined\b|\bnull\b|NaN/, /\bevent\.\d|special_projects:|anomalies:/];

async function doc(page) {
  return page.evaluate(() => document.querySelector("#reader:not([hidden]):not(.prewarm) .chapter-document")?.dataset.doc || null);
}
async function settle(page) {
  let last = "";
  for (let i = 0; i < 30; i++) {
    await page.waitForTimeout(100);
    const now = await page.evaluate(() => `${document.querySelector(".chapter-document")?.dataset.doc}|${document.querySelector("#flow-surface .flow-node.current")?.dataset.chapter}|${document.querySelector("#flow-surface .flow-svg")?.style.transform}`);
    if (now === last) return;
    last = now;
  }
}
async function observe(page) {
  return page.evaluate(() => {
    const d = document.querySelector(".chapter-document");
    const panel = document.querySelector(".reader-panel");
    const title = document.querySelector("#reader-title");
    const r = title?.getBoundingClientRect();
    const cur = document.querySelector("#flow-surface .flow-node.current");
    const mapShown = !document.querySelector("#flow-surface")?.hidden && getComputedStyle(document.querySelector("#flow-surface")).display !== "none";
    const ways = [...d.querySelectorAll(".choice-button:not([aria-disabled=true]), .next-chapter, .reading-next, #reading-back, .route-back")].filter((b) => b.offsetParent !== null).length;
    // The reader's own text: the narrative, choices, continuation captions, endings (not the guide, effects or notes).
    const parts = [...d.querySelectorAll(".narrative, .choice-button, .continuation, .chapter-end, .chapter-eyebrow, .choice-note, .reading-context, h1")].map((n) => n.innerText).join("\n");
    return {
      doc: d?.dataset.doc,
      focus: document.activeElement === title ? "title" : document.activeElement?.id || document.activeElement?.className || document.activeElement?.tagName,
      scroll: panel ? Math.round(panel.scrollTop) : null,
      titleTop: r ? Math.round(r.top) : null,
      titleVisible: r ? r.bottom > 0 && r.top < innerHeight : false,
      mapDoc: mapShown ? cur?.dataset.chapter || cur?.querySelector("[data-chapter]")?.dataset.chapter || "(none)" : null,
      ways,
      text: parts,
    };
  });
}
async function step(page, ctx, n) {
  const before = await doc(page);
  // Choose: an unexpanded choice, then its continuation; or a continuation; at a route end Back.
  const choices = page.locator(".chapter-document .choice:not(.chosen) .choice-button:not([aria-disabled=true])");
  const nexts = () => page.locator(".chapter-document .next-chapter[data-chapter], .chapter-document .reading-next");
  let how = "";
  if (!(await nexts().filter({ visible: true }).count()) && (await choices.count())) {
    const i = n % (await choices.count());
    await choices.nth(i).scrollIntoViewIfNeeded();
    await choices.nth(i).click();
    await page.waitForTimeout(250);
    // After a choice: the way on is in view or one short scroll away.
    const gap = await page.evaluate(() => {
      const b = [...document.querySelectorAll(".chapter-document .next-chapter, .chapter-document .reading-next")].find((x) => x.offsetParent !== null);
      if (!b) return null;
      const r = b.getBoundingClientRect();
      return Math.round(r.top - innerHeight);
    });
    if (gap !== null && gap > 900) soft.push({ ...ctx, doc: before, issue: `after the choice its continuation is ${gap}px below the screen` });
    how = "choice";
  }
  const visibleNext = [];
  const all = nexts();
  for (let i = 0; i < (await all.count()); i++) if (await all.nth(i).isVisible()) visibleNext.push(i);
  let target;
  if (visibleNext.length) {
    target = all.nth(visibleNext[n % visibleNext.length]);
    how += (how ? "+" : "") + "continue";
  } else if (await page.locator("#reading-back, .route-back").first().isVisible().catch(() => false)) {
    target = page.locator("#reading-back, .route-back").first();
    how = "back";
  } else if (await page.locator(".chapter-document .ending-next").filter({ visible: true }).count()) {
    // A route's end at the story's first chapter: the way on is the next story (a reader goes there, or picks another choice).
    return "end";
  } else return false;
  await target.scrollIntoViewIfNeeded();
  await page.evaluate(() => { window.__shift = 0; window.__po?.disconnect(); window.__po = new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__shift += e.value; }); window.__po.observe({ type: "layout-shift" }); });
  const t0 = Date.now();
  await target.click();
  await page.waitForFunction((d) => { const x = document.querySelector("#reader:not([hidden]):not(.prewarm) .chapter-document")?.dataset.doc; return x && x !== d; }, before, { timeout: 15000 });
  const ms = Date.now() - t0;
  await settle(page);
  const o = await observe(page);
  const shift = await page.evaluate(() => window.__shift);
  changes++;
  timings.push(ms);
  const at = { ...ctx, doc: o.doc, how };
  if (ms > 1500) hard.push({ ...at, issue: `chapter change took ${ms} ms` });
  if (shift > 0.1) hard.push({ ...at, issue: `layout shift ${shift.toFixed(3)}` });
  if (o.focus !== "title") hard.push({ ...at, issue: `focus on ${o.focus}, not the chapter title` });
  if (!o.titleVisible) hard.push({ ...at, issue: `chapter title not on screen (top ${o.titleTop}, scroll ${o.scroll})` });
  if (o.mapDoc && o.mapDoc !== "(none)" && o.mapDoc !== o.doc) hard.push({ ...at, issue: `map shows ${o.mapDoc}, text ${o.doc}` });
  if (o.mapDoc === "(none)") hard.push({ ...at, issue: "no current chapter on the map" });
  if (!o.ways) hard.push({ ...at, issue: "no way on or back" });
  for (const re of SYSTEM) {
    const m = o.text.match(re);
    if (m) soft.push({ ...at, issue: `system-like: "${m[0]}" … ${o.text.slice(Math.max(0, m.index - 50), m.index + 60).replace(/\s+/g, " ")}` });
  }
  if (shots && changes % 7 === 0) await page.screenshot({ path: `${shots}/${ctx.size}-${ctx.lang}-${ctx.story}-${n}.png` });
  return true;
}

for (const size of Object.keys(SIZES)) {
  for (const lang of ["zh", "en"]) {
    const context = await browser.newContext(SIZES[size]);
    const page = await context.newPage();
    page.on("pageerror", (e) => hard.push({ size, lang, issue: `page error: ${e.message}` }));
    await page.goto(base, { waitUntil: "domcontentloaded" });
    await page.evaluate((l) => { localStorage.clear(); localStorage.setItem("st-language", l); }, lang);
    for (const story of stories) {
      const ctx = { size, lang, story };
      await page.goto(base + `#story=${story}`, { waitUntil: "domcontentloaded" });
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForSelector("#reader:not([hidden]):not(.prewarm) .chapter-document", { timeout: 30000 });
      await page.waitForTimeout(1200);
      for (let n = 0; n < steps; n++) {
        const went = await step(page, ctx, n * 3 + 1);
        if (went === "end") break;
        if (!went) { hard.push({ ...ctx, doc: await doc(page), issue: "stuck: no choice, continuation or Back" }); break; }
      }
      await page.evaluate(() => localStorage.removeItem("st-progress"));
    }
    await context.close();
  }
}
await browser.close();
timings.sort((a, b) => a - b);
const pct = (p) => timings[Math.min(timings.length - 1, Math.floor(timings.length * p))];
const summary = { stories: stories.length, changes, hard: hard.length, soft: soft.length, changeMs: { p50: pct(0.5), p95: pct(0.95), max: timings.at(-1) } };
console.log(JSON.stringify(summary));
for (const h of hard) console.log("✘", h.size, h.lang, h.story, h.doc || "", h.how || "", "—", h.issue);
const softKinds = {};
for (const s of soft) { const k = s.issue.slice(0, 60); (softKinds[k] ||= []).push(`${s.size}/${s.lang}/${s.story}/${s.doc}`); }
for (const [k, v] of Object.entries(softKinds).slice(0, 40)) console.log("·", k, `(${v.length})`, v.slice(0, 2).join(" "));
if (process.env.JOURNEY_JSON) fs.writeFileSync(process.env.JOURNEY_JSON, JSON.stringify({ summary, hard, soft }, null, 1));
process.exit(hard.length ? 1 : 0);
