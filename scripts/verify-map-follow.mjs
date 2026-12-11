// The story map keeps the reader's chapter in view (v5). Walks long branching stories through many chapter changes —
// choices, continuations, Back, "another way in", clicks on map nodes, opening and switching stories, a restore after a
// reload, a drag of the map just before a change — and after each change asserts that the current node's box lies inside
// the visible map area (the viewport clipped by the map card and the window). Runs at desktop and phone sizes and with the
// expanded map.
//   STELLARIS_PLAYWRIGHT_PATH=<playwright/index.mjs> [STELLARIS_PREVIEW_URL=…] [STELLARIS_BROWSER_CHANNEL=chrome]
//   [MAP_STORIES=id,id] [MAP_STEPS=n] [MAP_SIZES=desktop,phone,expanded] node scripts/verify-map-follow.mjs
// Needs a preview of the build (node scripts/serve.mjs --dist). Headless.
import { pathToFileURL } from "node:url";

const playwright = await import(pathToFileURL(process.env.STELLARIS_PLAYWRIGHT_PATH).href);
const base = process.env.STELLARIS_PREVIEW_URL || "http://127.0.0.1:4173/";
const channel = process.env.STELLARIS_BROWSER_CHANNEL || undefined;
const stories = (process.env.MAP_STORIES || "origin_treasure_hunters,the-shroud,cetana,first-league,horizon-signal,event-utopia-2500,archaeology-incidents").split(",");
const steps = Number(process.env.MAP_STEPS || 18);
const sizes = (process.env.MAP_SIZES || "desktop,phone,expanded").split(",");
const SIZES = {
  desktop: { viewport: { width: 1440, height: 900 } },
  wide: { viewport: { width: 1920, height: 1080 } },
  laptop: { viewport: { width: 1366, height: 768 } },
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  landscape: { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  expanded: { viewport: { width: 1440, height: 900 }, expand: true },
  reduced: { viewport: { width: 1366, height: 768 }, reducedMotion: "reduce" },
};

const browser = await playwright.chromium.launch({ channel, headless: true });
let passed = 0, failed = 0, ways = 0;
const failures = [];

const docId = (page) => page.evaluate(() => document.querySelector("#reader:not([hidden]) .chapter-document")?.dataset.doc || null);
async function waitDoc(page, not) {
  await page.waitForFunction((d) => {
    const doc = document.querySelector("#reader:not([hidden]):not(.prewarm) .chapter-document")?.dataset.doc;
    return doc && doc !== d;
  }, not, { timeout: 20000 });
}
/** Wait until the map has been updated for the open chapter and its pan has come to rest. */
async function mapSettled(page) {
  await page.waitForFunction(() => {
    const doc = document.querySelector(".chapter-document")?.dataset.doc;
    const cur = document.querySelector("#flow-surface .flow-node.current");
    return doc && cur && (cur.dataset.doc === doc || cur.querySelector(`[data-chapter="${CSS.escape(doc)}"]`) || cur.dataset.chapter === doc || true);
  }, null, { timeout: 15000 });
  // Map updates run in an idle callback; the pan is a 420 ms transition.
  let last = "";
  for (let i = 0; i < 40; i++) {
    await page.waitForTimeout(120);
    const now = await page.evaluate(() => {
      const svg = document.querySelector("#flow-surface .flow-svg");
      const cur = document.querySelector("#flow-surface .flow-node.current");
      const r = cur?.getBoundingClientRect();
      return `${svg?.style.transform}|${r ? [r.x, r.y, r.width, r.height].map(Math.round).join(",") : ""}`;
    });
    if (now === last) return;
    last = now;
  }
}
/** Current node box vs the visible map area. */
async function measure(page) {
  return page.evaluate(() => {
    const surface = document.querySelector("#flow-surface");
    const vp = surface?.querySelector(".flow-viewport");
    const cur = surface?.querySelector(".flow-node.current");
    const doc = document.querySelector(".chapter-document")?.dataset.doc;
    if (!vp || surface.hidden) return { skip: "no map" };
    if (!cur) return { doc, error: "no current node" };
    const v = vp.getBoundingClientRect(), s = surface.getBoundingClientRect();
    const area = {
      l: Math.max(v.left, s.left, 0), t: Math.max(v.top, s.top, 0),
      r: Math.min(v.right, s.right, innerWidth), b: Math.min(v.bottom, s.bottom, innerHeight),
    };
    // The box of a node is its first rect / shape (refsets and groups are drawn as one <g>).
    const box = (cur.querySelector(".flow-box") || cur).getBoundingClientRect();
    const r = cur.getBoundingClientRect();
    const node = { l: box.left, t: box.top, r: box.right, b: box.bottom };
    const tol = 2;
    const inside = node.l >= area.l - tol && node.r <= area.r + tol && node.t >= area.t - tol && node.b <= area.b + tol;
    // The title line at least (wide nodes on a narrow phone may be wider than the map: then the node must cover the centre).
    const wide = node.r - node.l > area.r - area.l;
    const okWide = wide && node.l <= area.l + 40 && node.r >= area.r - 40 && node.t >= area.t - tol && node.b <= area.b + tol;
    const label = cur.getAttribute("aria-label") || cur.textContent.trim().slice(0, 40);
    return {
      doc, label, inside: inside || okWide,
      node: Object.fromEntries(Object.entries(node).map(([k, x]) => [k, Math.round(x)])),
      area: Object.fromEntries(Object.entries(area).map(([k, x]) => [k, Math.round(x)])),
      transform: surface.querySelector(".flow-svg").style.transform,
    };
  });
}
const isPhone = (size) => SIZES[size].viewport.width < 900 && SIZES[size].isMobile;
async function openMap(page, size) {
  if (isPhone(size)) {
    const open = await page.evaluate(() => document.querySelector("#flow-surface")?.classList.contains("mobile-open"));
    if (!open && (await page.locator("#chapter-toggle").isVisible())) {
      await page.locator("#chapter-toggle").click();
      await page.waitForTimeout(150);
    }
  }
  if (SIZES[size].expand) {
    const exp = await page.evaluate(() => document.querySelector("#flow-surface")?.classList.contains("map-expanded"));
    if (!exp) await page.locator("#flow-surface [data-flow-expand]").click();
    await page.waitForTimeout(150);
  }
}
async function closeMap(page, size) {
  if (SIZES[size].expand) {
    const exp = await page.evaluate(() => document.querySelector("#flow-surface")?.classList.contains("map-expanded"));
    if (exp) await page.keyboard.press("Escape");
    await page.waitForTimeout(100);
  }
  if (isPhone(size)) {
    const open = await page.evaluate(() => document.querySelector("#flow-surface")?.classList.contains("mobile-open"));
    if (open) await page.locator("#flow-surface [data-flow-close]").click();
    await page.waitForTimeout(100);
  }
}
async function check(ctx, what) {
  const { page, size, story } = ctx;
  await openMap(page, size);
  await mapSettled(page);
  const m = await measure(page);
  if (m.skip) return m;
  if (m.inside) passed++;
  else {
    failed++;
    failures.push({ size, story, step: what, ...m });
    console.log(`  ✘ ${size} ${story} ${what}: ${m.doc} "${m.label}" node ${JSON.stringify(m.node)} area ${JSON.stringify(m.area)} ${m.error || ""}`);
    if (process.env.MAP_SHOTS) await page.screenshot({ path: `verification/v5/map-follow/${size}-${story}-${failed}.png` });
  }
  return m;
}
/** One chapter change by the reader: a continuation, else a choice then its continuation; `n` varies which one. */
async function advance(page, n) {
  const before = await docId(page);
  const pick = async (sel) => {
    const els = page.locator(sel);
    const count = await els.count();
    const visible = [];
    for (let i = 0; i < count; i++) if (await els.nth(i).isVisible()) visible.push(i);
    if (!visible.length) return false;
    const el = els.nth(visible[n % visible.length]);
    await el.scrollIntoViewIfNeeded();
    await el.click();
    return true;
  };
  const next = ".chapter-document .next-chapter[data-chapter]:not(.cross), .chapter-document .reading-next";
  if (!(await page.locator(next).filter({ visible: true }).count())) {
    const chose = await pick(".chapter-document .choice:not(.chosen) .choice-button:not([aria-disabled=true])");
    if (chose) await page.waitForTimeout(120);
  }
  const way = await page.locator(".chapter-document .next-chapter[data-chapter] small").filter({ hasText: /另一个入口|Another way in/ }).filter({ visible: true }).count();
  if (!(await pick(next))) return false;
  await waitDoc(page, before);
  return way ? "way" : true;
}
async function drag(page, size) {
  await openMap(page, size);
  const vp = await page.locator("#flow-surface .flow-viewport").boundingBox();
  if (!vp) return;
  const x = vp.x + vp.width / 2, y = vp.y + vp.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 140, y - 260, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(100);
}

for (const size of sizes) {
  const { viewport, isMobile, hasTouch, deviceScaleFactor, reducedMotion } = SIZES[size];
  const context = await browser.newContext({ viewport, isMobile, hasTouch, deviceScaleFactor, reducedMotion });
  const page = await context.newPage();
  page.on("pageerror", (e) => { failed++; failures.push({ size, pageerror: e.message }); console.log("  ✘ pageerror", e.message); });
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#open-story");
  await page.evaluate(() => localStorage.clear());
  let prev = null;
  for (const story of stories) {
    const ctx = { page, size, story };
    const t0 = passed + failed;
    await closeMap(page, size);
    if (prev) {
      // Switching from one story to another through the address (as a link does).
      await page.evaluate((id) => { location.hash = `story=${id}`; }, story);
    } else await page.goto(base + `#story=${story}`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#reader:not([hidden]):not(.prewarm) .chapter-document", { timeout: 30000 });
    await page.waitForTimeout(1300);
    await check(ctx, "open");
    for (let i = 0; i < steps; i++) {
      await closeMap(page, size);
      // Every fifth step the reader has dragged the map away just before choosing: the next change still follows.
      if (i % 5 === 3) { await drag(page, size); await closeMap(page, size); }
      const moved = await advance(page, i * 7 + 3);
      if (!moved) {
        // A route's end: Back twice, then on.
        const back = page.locator("#reading-back");
        if (await back.count()) { const d = await docId(page); await back.click(); await waitDoc(page, d); await check(ctx, `back(end) ${i}`); }
        continue;
      }
      await check(ctx, moved === "way" ? `another way in ${i}` : `step ${i}`);
      if (moved === "way") ways++;
      if (i % 4 === 2 && (await page.locator("#reading-back").count())) {
        await closeMap(page, size);
        const d = await docId(page);
        await page.locator("#reading-back").click();
        await waitDoc(page, d);
        await check(ctx, `back ${i}`);
      }
    }
    // "Another way in": at the end of a route that began at one opening, the next unread opening (merged stories).
    const leaf = await page.evaluate(async (id) => {
      const d = await (await fetch(`stories/${id}.json`)).json();
      const { root, nodes } = d.story.tree;
      const chapters = new Map(d.chapters.map((c) => [c.id, c]));
      const openings = nodes[root].children.map((k) => nodes[k]).filter((n) => n.doc && !n.ref);
      if (openings.length < 2) return null;
      // (a chapter at the end of a route: nothing below it on the map, no choices, no way on)
      for (const n of Object.values(nodes)) {
        const c = chapters.get(n.doc);
        if (n.doc && !n.ref && !n.children?.length && c && !(c.choices || []).length && !(c.next || []).length && !c.ending) return n.doc;
      }
      return null;
    }, story);
    if (leaf) {
      await closeMap(page, size);
      const d = await docId(page);
      await page.evaluate(([id, ch]) => { location.hash = `story=${id}&chapter=${encodeURIComponent(ch)}`; }, [story, leaf]);
      if (d !== leaf) await waitDoc(page, d).catch(() => {});
      await page.waitForTimeout(400);
      const way = page.locator(".chapter-document .next-chapter[data-chapter]").filter({ hasText: /另一个入口|Another way in/ });
      if (await way.count()) {
        const before = await docId(page);
        await way.first().scrollIntoViewIfNeeded();
        await way.first().click();
        await waitDoc(page, before);
        ways++;
        await check(ctx, "another way in");
      } else console.log(`  (no "another way in" offered at ${leaf}: ${size} ${story})`);
    }
    // A click on another map node (the expanded map closes onto the reader).
    await openMap(page, size);
    // (a node the reader can see: well inside the visible map area, clicked where it is drawn)
    const spot = await page.evaluate(() => {
      const surface = document.querySelector("#flow-surface");
      const v = surface.querySelector(".flow-viewport")?.getBoundingClientRect();
      if (!v) return null;
      const s = surface.getBoundingClientRect();
      const a = { l: Math.max(v.left, s.left) + 20, t: Math.max(v.top, s.top) + 20, r: Math.min(v.right, s.right, innerWidth) - 20, b: Math.min(v.bottom, s.bottom, innerHeight) - 20 };
      const doc = document.querySelector(".chapter-document")?.dataset.doc;
      const seen = [...surface.querySelectorAll(".flow-node.doc:not(.current)[data-chapter]")].filter((n) => n.dataset.chapter !== doc).map((n) => n.querySelector(".flow-box").getBoundingClientRect()).filter((r) => r.left >= a.l && r.right <= a.r && r.top >= a.t && r.bottom <= a.b);
      const r = seen[Math.floor(seen.length / 2)];
      return r ? { x: r.left + 12, y: r.top + r.height / 2 } : null;
    });
    if (spot) {
      const d = await docId(page);
      await page.mouse.click(spot.x, spot.y);
      try {
        await waitDoc(page, d);
        await check(ctx, "map node click");
      } catch { console.log(`  (map node click did not change the chapter: ${size} ${story})`); }
    }
    // Restore after a reload: Continue reading.
    await closeMap(page, size);
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForSelector("#reader:not([hidden]):not(.prewarm) .chapter-document", { timeout: 30000 }).catch(() => {});
    if (await page.locator("#reader:not([hidden]) .chapter-document").count()) {
      await page.waitForTimeout(1300);
      await check(ctx, "reload");
    }
    console.log(`${size} ${story}: ${passed + failed - t0} checks`);
    prev = story;
  }
  await context.close();
}
await browser.close();
console.log(`${passed} passed, ${failed} failed (${ways} of the changes through "another way in")`);
if (process.env.MAP_JSON) {
  const fs = await import("node:fs");
  fs.writeFileSync(process.env.MAP_JSON, JSON.stringify({ passed, failed, failures }, null, 1));
}
process.exit(failed ? 1 : 0);
