import { installNameTooltips } from "./name-tooltip.js";
import { titleCaseNames, fillNames, cleanRefs, stripCodes } from "./name-fill.js";
import { storySampler, ownEmpire } from "./sample-names.js";
import { guideElement } from "./markdown.js";
import { renderEffects, bindEffects, withoutSaid } from "./effects-panel.js";
import { createSearch } from "./search.js";
import { storyMap } from "./story-map.js";
import { FlowSurface } from "./flow-surface.js";
import { showAdapterHint } from "./gpu.js";
import { SoundtrackPlayer } from "./audio-player.js";
// [UI] chrome dictionary + reader enter/exit (src/i18n.js, src/reader-motion.js)
import { t, setLanguage, applyStaticText } from "./i18n.js";
import { revealReader } from "./reader-motion.js";
import { warmGlyphs, loadFontsWithin, docFontParts, mapFontParts } from "./glyph-warmup.js";
import * as progress from "./progress.js";
import { createSeen } from "./seen.js";
import { linkGuide } from "./guide-links.js";
import { typeset, leadLine, markIds, noteBody } from "./typeset.js";
import {
  evaluate, resolveBody, resolveChoices, mergeAlike, resolveEdges, pathFlags, storyFlags,
  impliedFacts, applyFacts, describe, namedOnly, passageTabs, partingWords,
} from "./reading.js";
const $ = (q) => document.querySelector(q),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const base = $("link[rel=icon]").getAttribute("href").includes("/public/")
  ? "./public/"
  : "./";
const asset = (p) => base + p;
const CATEGORIES = [
  ["origins", "起源故事", "ORIGINS"],
  ["precursors", "先驱者与遗迹", "PRECURSORS"],
  ["exploration", "深空异闻", "EXPLORATION"],
  ["rifts", "星界裂隙", "ASTRAL RIFTS"],
  ["crisis", "银河天灾", "CRISES"],
  ["leviathans", "星神与巨兽", "LEVIATHANS"],
  ["society", "文明纪事", "CIVILIZATIONS"],
  ["stories", "银河轶事", "CHRONICLES"],
];
let lang = document.documentElement.lang === "en" ? "en" : "zh", // set before first paint by index.html (stored choice, else the browser)
  reducedPreference = false,
  scene,
  stories = [],
  columns = [],
  selected,
  selectedColumn = 2,
  dossier = null,
  chapter = null,
  trail = [],
  readerTicket = 0,
  searchPage = 0,
  searchText = "",
  storyById = new Map(),
  storyAliases = {}, // ids of stories merged into another (index.json aliases): old addresses and saved trails still open
  recordToStory = {};
// Reading context (src/reading.js): one empire profile for the whole archive, assumptions for unknowable
// conditions per reading session, flags derived from the path. Docs on a path therefore never contradict.
let profile = {},
  profileNames = {},
  sampleChoice = "", // the empire profile's sample empire (a key of sample-names.json `empires`; "" the first; "off" no samples)
  assumptions = {},
  storyFlagSet = new Set(),
  docMap = new Map();
try {
  lang = localStorage.getItem("st-language") || (document.documentElement.lang === "en" ? "en" : "zh"); // index.html: the browser's language
  reducedPreference = localStorage.getItem("st-motion") === "reduced";
  profile = JSON.parse(localStorage.getItem("st-profile") || "{}");
  profileNames = JSON.parse(localStorage.getItem("st-profile-names") || "{}");
  sampleChoice = localStorage.getItem("st-samples") || "";
} catch {}
installNameTooltips();
const T = (zh, en) => (lang === "en" ? en : zh);
const media = matchMedia("(prefers-reduced-motion: reduce)"),
  reduced = () => reducedPreference || media.matches;
function remember(k, v) {
  try {
    localStorage.setItem(k, v);
  } catch {}
}
function local(value) {
  return value?.[lang] || value?.zh || value?.en || "";
}
// Placeholders: [..] names the game fills in from a save. Scripted localisation (names.json) resolves to the
// game's own wording for the reading profile; engine names use the doc's neutral, scope-aware wording. Inserted
// names are wrapped in private-use markers so the reader can show them as annotations, not as original prose.
let names = {}, namesLoading = null;
const OPEN = "\uE000", CLOSE = "\uE001";
// (the sample names' pools arrive with them: public/data/sample-names.json, src/sample-names.js; without them the reader
// shows the neutral phrases)
let samplePools = null, sampler = null, samplerKey = "";
function loadNames() {
  namesLoading ||= Promise.all([
    json("stories/names.json").then((n) => (names = n)),
    json("data/sample-names.json").then((p) => (samplePools = p)).catch(() => null),
  ]).catch(() => { namesLoading = null; });
  return namesLoading;
}
// Sample names for the open story (v5): one empire, planet, system, species, person or ship the game names from a save reads as a
// name from the game's own lists, the same in every chapter and both languages; "off" in the empire profile keeps the phrases.
// A merged story's openings are readings of their own: the route's opening decides whose planet "this planet" is.
function openSampler() {
  if (sampleChoice === "off" || !samplePools || !dossier) return null;
  const first = trail[0]?.story === dossier.story.id ? trail[0].chapter : "";
  const opening = first && (dossier.story.tree?.nodes?.n0?.children || []).some((n) => dossier.story.tree.nodes[n]?.doc === first) ? first : "";
  const key = `${dossier.story.id}|${sampleChoice}|${opening}`;
  if (key !== samplerKey) {
    samplerKey = key;
    sampler = storySampler(samplePools, dossier.story.id, ownEmpire(samplePools, sampleChoice), dossier.chapters, { tree: dossier.story.tree, opening: opening || null });
  }
  return sampler;
}
let nameContext = null; // the reading context of the doc being rendered (computed once per render)
let guideState = null; // the reading guide's open state and view across a language switch (renderChapter)
// Substitution rules live in src/name-fill.js (shared with the review tools in scripts/refine/).
const fill = (s, depth = 0, nested = null) =>
  fillNames(s, { lang, chapterNames: chapter?.names, names, evaluate, ctx: nameContext || { profile, assumptions }, nested, depth, sample: openSampler() });
function prose(s, keepMarks = false) {
  const text = stripCodes(cleanRefs(fill(String(s || "")), lang))
    // (brackets that held only an icon or a computed count say nothing: "头等舱旅客（£pop£ [GetPassengerWorkforce]）")
    .replace(/\s*[（(]\s*[）)]/g, "")
    // (Markdown's bold marks in the game's text are not shown as asterisks: "**Access Signal**")
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")
    // (a stray "=" after a sentence's stop in the game's text is a slip, not a word: "我国将对所有人开放。=")
    .replace(/([。！？.!?])=+(?=\s*$)/g, "$1");
  // Display typesetting (src/typeset.js): curly quotes, dashes, ellipses; never the words. Search snippets use proseWith().
  return typeset(keepMarks ? text : text.replace(/\uE000[^\uE002]*\uE002/g, "").replace(/\uE001/g, ""));
}
// Plain text of another document's (or a specimen's) game text, worded with that document's own reviewed names
// (search snippets): prose() uses the open chapter's names.
// (`sample`: the open story's sample names, for its own chapters' titles and map; search snippets and other stories use the phrases)
function proseWith(s, chapterNames, titled = false, l = lang, sample = null) {
  const filled = stripCodes(cleanRefs(fillNames(String(s || ""), { lang: l, chapterNames, names, evaluate, ctx: { profile, assumptions }, sample }), l));
  const text = titled ? titleCase(filled, l) : filled;
  return text.replace(/[^]*/g, "").replace(//g, "").replace(//g, "");
}
// A title outside the open chapter (captions, slates, lists, links): the game's names filled in with that story's or
// chapter's own wording, not the open chapter's. A story's title uses its index entry's reviewed `names`. (In another language l
// when it has one: a guide's other-language half names its links in that language.)
const titleWith = (title, chapterNames, l = lang, sample = null) => typeset(title?.[l] ? proseWith(title[l], chapterNames, true, l, sample) : proseWith(local(title), chapterNames, true, lang, sample));
// An English title in title case keeps it where the game fills in a name ("This System Stripped of Galactic Market Headquarters",
// "Drug Cartels Clash on This Planet"); a sentence-case title, or Chinese, is left as it is.
function titleCase(s, l = lang) {
  return l === "en" ? titleCaseNames(s) : s;
}
// The chapter's title in the other language, under the title: the game's names in that language's reviewed wording. Nothing when it
// says nothing more: the same words, a name with no wording ("this name"), or a fragment where a name was left out ("WE, THE").
function otherTitle(title) {
  const other = lang === "zh" ? "en" : "zh", text = title?.[other];
  if (!text || text === title[lang]) return "";
  const filled = stripCodes(cleanRefs(fillNames(text, { lang: other, chapterNames: chapter?.names, names, evaluate, ctx: nameContext || { profile, assumptions }, sample: openSampler() }), other))
    .replace(/[^]*/g, "").replace(/[]/g, "")
    .trim();
  if (!filled || filled === local(title) || /这个名字|\bthis name\b|……|…|[[\]$]/.test(filled) || /(?:\b(?:the|a|an|of|our|their|to|from|in|on)|[,，的之])$/i.test(filled)) return "";
  return filled;
}
// The story map's words, filled with the reviewed names of the chapter they belong to (flow-surface passes them); without
// a chapter, the open one's.
const mapProse = (s, chapterNames) => (chapterNames ? typeset(proseWith(s, chapterNames, false, lang, openSampler())) : prose(s));
// A condition in words. Its labels are the game's own tooltips, so they carry icons and names the game fills in ("£opinion£",
// "[enclave_country.GetName]"): they read through prose() like the text.
// (a flag with no name is left out: "If: earlier events" told a reader nothing, and an alternative made only of such flags leaves the
// whole condition unsaid, as describe() does for anything it cannot name)
const said = (when, opts) => { const s = describe(namedOnly(when, lang, profileNames), lang, profileNames, opts); return s ? prose(s) : s; };
const storyName = (s) => { const entry = storyById.get(s?.id) || s; return titleWith(entry?.title, entry?.names); };
// A short first line that starts with a hyphen ("-警告：具有挑战性的起源") is typeset as a line of its own (.lead-line), words and
// hyphen kept; the text below it follows as a paragraph.
const paragraph = (s) => {
  const text = prose(s, true), lead = leadLine(text);
  return (lead ? `<span class="lead-line">${esc(lead.lead)}</span>` : "") + paragraphBody(lead ? lead.rest : text);
};
const paragraphBody = (text) => esc(text)
  .replace(/\uE000([^\uE002\uE001]*)\uE002/g, (_, note) => `<span class="game-name" tabindex="0" role="note" data-note="${note}">`)
  .replace(/\uE001/g, "</span>")
  // A blank line in the game text is a paragraph break: typeset it as a measured gap (.pb), not as an empty line.
  .replace(/^\n+|\n+$/g, "")
  .replace(/\n{2,}/g, '<span class="pb"></span>')
  .replace(/\n/g, "<br>");
function toast(s) {
  $("#toast").textContent = s;
  $("#toast").classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $("#toast").classList.remove("show"), 3500);
}
async function json(path) {
  const failed = () => new Error(T("未能载入，请稍后重试。", "Could not load. Please try again."));
  const r = await fetch(asset(path)).catch(() => { throw failed(); }); // offline / blocked: same message as an HTTP error
  if (!r.ok) throw failed();
  return r.json();
}
const cache = new Map();
async function loadStory(id) {
  if (!cache.has(id)) {
    cache.set(
      id,
      json(`stories/${id}.json`).catch((e) => {
        cache.delete(id);
        throw e;
      }),
    );
    if (cache.size > 8) cache.delete(cache.keys().next().value);
  }
  return cache.get(id);
}
function applyMotion() {
  if(reduced())for(const selector of ['#selected-title','.chapter-document'])$(selector)?.getAnimations().forEach(animation=>animation.cancel());
  document.documentElement.classList.toggle("reduced-motion", reduced());
  $("#motion").setAttribute("aria-pressed", String(reduced()));
  // One short line in the phone masthead ("Reduce motion" wrapped onto two lines there); the state is aria-pressed too.
  $("#motion").textContent = phone.matches
    ? reduced() ? T("动态已减少", "Motion off") : T("减少动态", "Less motion")
    : reduced() ? T("动态已减少", "Motion reduced") : T("减少动态", "Reduce motion");
  scene?.wake();
}
const phone = matchMedia("(max-width: 700px)");
phone.addEventListener("change", applyMotion);
$("#motion").onclick = () => {
  reducedPreference = !reducedPreference;
  remember("st-motion", reducedPreference ? "reduced" : "full");
  applyMotion();
};
media.addEventListener("change", applyMotion);
// Reconcile preferences when returning from a throttled background tab.
window.addEventListener('focus', applyMotion);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)applyMotion();});
applyMotion();
function categoryName(column) {
  return t(`cat.${CATEGORIES[column][0]}`); // the localised label the category bar uses ("Civilizations", not "CIVILIZATIONS")
}
// The category rail scrolls sideways when its tabs do not fit (phones, landscape): a fade at the clipped end says so
// (.catalogue.fade-start / .fade-end), and the selected category is scrolled into the middle.
const rail = $("#categories");
let railColumn = -1;
function railEdges() {
  const room = rail.scrollWidth - rail.clientWidth;
  rail.classList.toggle("fade-end", room > 2 && rail.scrollLeft < room - 2);
  rail.classList.toggle("fade-start", room > 2 && rail.scrollLeft > 2);
}
function centerRail() {
  const tab = rail.querySelector(".active");
  if (!tab) return;
  if (rail.scrollWidth > rail.clientWidth + 2) {
    const r = rail.getBoundingClientRect(), b = tab.getBoundingClientRect();
    rail.scrollTo({ left: rail.scrollLeft + (b.left + b.width / 2) - (r.left + r.width / 2), behavior: reduced() ? "auto" : "smooth" });
  }
  railEdges();
}
rail.addEventListener("scroll", railEdges, { passive: true });
addEventListener("resize", railEdges);
// The teaser under the title. A hyphen-led first line ("-警告：具有挑战性的起源") is its own line above the teaser, outside the
// line clamp, instead of running into the first sentence.
// The teaser reads with its own document's reviewed names (excerpts.json `names`), never the open chapter's. It is the first
// 260 characters of that document, so a name the cut went through ("… [root.") goes with it.
function showExcerpt(story) {
  const text = typeset(proseWith(local(story.excerpt).replace(/\[[^\]]*$/, ""), story.excerpt?.names)), lead = leadLine(text), body = $("#selected-excerpt");
  let tag = $("#selected-lead");
  if (!tag) {
    tag = Object.assign(document.createElement("p"), { id: "selected-lead", className: "lead-line" });
    body.before(tag);
  }
  tag.hidden = !lead;
  tag.textContent = lead ? lead.lead : "";
  body.textContent = lead ? lead.rest : text;
  markClipped();
}
// The teaser's fade (style.css #selected-excerpt.is-clipped) only where the line clamp has cut it.
function markClipped() {
  const body = $("#selected-excerpt");
  requestAnimationFrame(() => body.classList.toggle("is-clipped", body.scrollHeight > body.clientHeight + 1));
}
addEventListener("resize", markClipped);
document.fonts?.ready.then(markClipped);
function showSelection(story, column, index) {
  selected = story;
  selectedColumn = column;
  $("#category-label").textContent = categoryName(column);
  $("#chapter-count").textContent = T(`${story.chapters}篇`, `${story.chapters} ${story.chapters === 1 ? "chapter" : "chapters"}`);
  readMark(story);
  storySpecimens(story);
  $("#selected-title").textContent = storyName(story);
  showExcerpt(story);
  $("#story-number").textContent = String(index + 1).padStart(2, "0");
  $("#story-total").textContent = `/ ${columns[column].stories.length}`;
  for (const b of $("#categories").querySelectorAll("[data-category]")) {
    b.classList.toggle("active", Number(b.dataset.category) === column);
    b.setAttribute(
      "aria-pressed",
      String(Number(b.dataset.category) === column),
    );
  }
  if (column !== railColumn && rail.querySelector(".active")) { railColumn = column; centerRail(); }
  if (!reduced()) {
    $("#selected-title")
      .getAnimations()
      .forEach((a) => a.cancel());
    $("#selected-title").animate(
      [
        { opacity: 0.25, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" },
    );
  }
}
function navigate(axis, direction) {
  if (scene) scene.navigate(axis, direction);
  else {
    if (axis === "lane")
      selectedColumn =
        (selectedColumn + direction + columns.length) % columns.length;
    const col = columns[selectedColumn],
      i = Math.max(0, col.stories.indexOf(selected));
    showSelection(
      col.stories[
        (i + (axis === "row" ? direction : 0) + col.stories.length) %
          col.stories.length
      ],
      selectedColumn,
      (i + (axis === "row" ? direction : 0) + col.stories.length) %
        col.stories.length,
    );
  }
}
$("#previous-story").onclick = () => navigate("row", -1);
$("#next-story").onclick = () => navigate("row", 1);
$("#previous-category").onclick = () => navigate("lane", -1);
$("#next-category").onclick = () => navigate("lane", 1);
$("#open-story").onclick = () => openStory(selected.id);
function setReader(open) {
  $("#reader").classList.remove("prewarm"); // a real opening or closing ends any idle warm-up render
  document.body.classList.toggle("reader-open", open);
  // [UI] animated enter/exit; the map fades out with the card instead of vanishing.
  revealReader($("#reader"), open, reduced());
  if (!open) {
    $("#flow-surface").classList.remove('mobile-open');
    panelScroll = -1;
  }
  $("#archive-hud").inert = open;
  $("#archive-hud").classList.toggle("concealed", open);
  $("#categories").inert = open;
  $("#categories").classList.toggle("concealed", open);
  scene?.setDetail(open);
  if (scene) scene.canvas.tabIndex = open ? -1 : 0;
}
function useDossier(data) {
  dossier = data;
  docMap = new Map(data.chapters.map((c) => [c.id, c]));
  storyFlagSet = storyFlags(data);
}
// Openings in flight (prewarmReader never starts while one is pending and yields to any that begins).
let openings = 0, pendingOpenings = 0;
function beginOpening() {
  openings++;
  pendingOpenings++;
  let ended = false;
  return () => { if (!ended) { ended = true; pendingOpenings--; } };
}
// Focus goes back to "Open story" when the reader closes, so keyboard and screen-reader users land where they left. After a
// tap or a click its ring is not drawn (it read as an error box around the row) until a key is pressed.
let pointerLast = false;
addEventListener("pointerdown", () => { pointerLast = true; }, { capture: true, passive: true });
addEventListener("keydown", () => {
  pointerLast = false;
  document.querySelector(".quiet-focus")?.classList.remove("quiet-focus");
}, { capture: true });
function returnFocus() {
  const open = $("#open-story");
  open.classList.toggle("quiet-focus", pointerLast);
  open.addEventListener("blur", () => open.classList.remove("quiet-focus"), { once: true });
  open.focus({ preventScroll: true });
}
async function openStory(id, start) {
  const ticket = ++readerTicket;
  const end = beginOpening();
  try {
    const [data] = await Promise.all([loadStory(id), loadNames()]);
    // Rare characters: their font slices are requested before the first layout (a late slice re-lays out the whole page).
    await loadFontsWithin(docFontParts(data.chapters.find((c) => c.id === (start || data.story.start)) || data.chapters[0], lang), 150);
    if (ticket !== readerTicket) return;
    visitedChapters.clear();
    assumptions = {};
    useDossier(data);
    chapter = docMap.get(start || data.story.start) || data.chapters[0];
    trail = [{ story: id, chapter: chapter.id }];
    saveSuspended = true; // a fresh opening leaves the saved progress alone until the reader navigates further
    scene?.selectStory(id);
    openingReader = $("#reader").hidden;
    setReader(true);
    renderChapter();
  } catch (e) {
    toast(e.message);
  } finally {
    end();
  }
}
// Reading progress (src/progress.js): saved after navigation / choices / assumptions, restored via "Continue reading".
let saveSuspended = false, saveTimer = 0, pendingProgress = null;
function persist() {
  if (saveSuspended || !dossier || !trail.length) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushProgress, 250);
}
function flushProgress() {
  if (!saveTimer) return;
  clearTimeout(saveTimer);
  saveTimer = 0;
  if (saveSuspended || !dossier || !trail.length) return;
  progress.save({ trail, assumptions, visited: [...visitedChapters] });
}
addEventListener("pagehide", flushProgress);
document.addEventListener("visibilitychange", () => { if (document.hidden) flushProgress(); });
// Every chapter ever opened, per story (src/seen.js): "Read 3 of 12" on the archive, specimens met in the Grand Archive.
const seen = createSeen();
addEventListener("pagehide", () => seen.flush());
document.addEventListener("visibilitychange", () => { if (document.hidden) seen.flush(); });
function readMark(story) {
  const n = story ? Math.min(seen.count(story.id), story.chapters) : 0;
  $("#read-count").hidden = $("#read-sep").hidden = !n;
  if (n) $("#read-count").textContent = n >= story.chapters ? T("已读完", "All read") : T(`已读 ${n}/${story.chapters}`, `${n} of ${story.chapters} read`);
}
// Loads the stories a saved trail touches and reconciles it with them; null when nothing valid remains.
async function restoreProgress(saved) {
  if (!saved) return null;
  for (const step of saved.trail) step.story = storyAliases[step.story] || step.story;
  const ids = [...new Set(saved.trail.map((s) => s.story))];
  const map = new Map();
  try {
    await Promise.all(ids.map(async (id) => map.set(id, await loadStory(id))));
  } catch { return undefined; } // offline / transient: keep the saved data, show nothing
  const state = progress.reconcile(saved, map);
  return state && { state, stories: map };
}
async function refreshContinue() {
  const saved = progress.load();
  const restored = await restoreProgress(saved);
  if (restored === null && saved) progress.clear(); // every step is gone: discard silently
  pendingProgress = restored || null;
  renderContinue();
  return pendingProgress;
}
function renderContinue() {
  const box = $("#continue-reading");
  if (!box) return;
  box.hidden = !pendingProgress;
  if (!pendingProgress) return;
  const last = pendingProgress.state.trail.at(-1);
  const story = pendingProgress.stories.get(last.story);
  const doc = story.chapters.find((c) => c.id === last.chapter);
  const storyTitle = storyName(story.story), docTitle = titleWith(doc.title, doc.names) || T("插曲", "Interlude");
  // A chapter title that already opens with the story's name ("The Horizon Signal: GRAVITY IS DESIRE") stands alone.
  const named = docTitle.startsWith(storyTitle) && /^(?:$|[\s:：·,，\-–—])/.test(docTitle.slice(storyTitle.length));
  const label = named ? docTitle : `${storyTitle} · ${docTitle}`;
  box.querySelector("[data-continue]").innerHTML = `<span>${esc(T("继续阅读", "Continue reading"))}</span><small>${esc(label)}</small>`;
  box.querySelector("[data-restart]").textContent = T("重新开始", "Start over");
}
function resumeProgress(restored) {
  const { state, stories } = restored;
  const last = state.trail.at(-1);
  const ticket = ++readerTicket;
  const end = beginOpening();
  return loadNames().then(() => {
    if (ticket !== readerTicket) return;
    visitedChapters.clear();
    for (const id of state.visited) visitedChapters.add(id);
    assumptions = { ...state.assumptions };
    trail = state.trail.map((s) => ({ ...s }));
    useDossier(stories.get(last.story));
    chapter = docMap.get(last.chapter);
    readingChapterId = null; // force the choice / reading position of the last step to be re-read from the trail
    saveSuspended = false;
    scene?.selectStory(last.story);
    openingReader = $("#reader").hidden;
    setReader(true);
    renderChapter();
  }).catch((e) => toast(e.message)).finally(end);
}
function restartProgress() {
  progress.clear();
  clearTimeout(saveTimer);
  saveTimer = 0;
  pendingProgress = null;
  renderContinue();
}
(function buildContinue() {
  const box = document.createElement("div");
  box.id = "continue-reading";
  box.className = "continue-reading";
  box.hidden = true;
  box.innerHTML = `<button type="button" class="continue-link" data-continue></button><button type="button" class="continue-restart" data-restart></button>`;
  $("#open-story").after(box);
  box.querySelector("[data-continue]").onclick = () => pendingProgress && resumeProgress(pendingProgress);
  box.querySelector("[data-restart]").onclick = () => { restartProgress(); returnFocus(); };
})();
// A direct link to exactly the document the saved trail ends on is the reader's own refresh: restore the trail.
// Escape (or leaving the #story= address) while a story is still downloading cancels that opening.
function cancelOpening() {
  if (pendingOpenings) readerTicket++;
}
async function openFromLink(storyId, chapterId) {
  storyId = storyAliases[storyId] || storyId;
  // A link to a story the archive does not have (mistyped, or from an older version) says so, instead of a "could not
  // load, try again" that no retry can fix; the address returns to the archive.
  if (storyById.size && !storyById.has(storyId)) {
    toast(T("档案里没有这则故事。", "This story is not in the archive."));
    history.replaceState(history.state, "", location.pathname + location.search);
    return;
  }
  const end = beginOpening();
  try {
    return await linkOpening(storyId, chapterId, readerTicket);
  } finally {
    end();
  }
}
async function linkOpening(storyId, chapterId, ticket) {
  const saved = progress.load();
  if (saved && saved.trail.at(-1).story === storyId) {
    const restored = await restoreProgress(saved);
    if (ticket !== readerTicket) return; // cancelled or overtaken while the saved path loaded
    if (restored) {
      const last = restored.state.trail.at(-1);
      const want = chapterId || restored.stories.get(storyId).story.start;
      if (last.chapter === want) return resumeProgress(restored);
    }
  }
  return openStory(storyId, chapterId);
}
// The first story opened in a page used to cost one ~50 ms frame (60 Hz desktop: 50–83 ms) while later openings,
// even of other stories, take a single frame: the reader's first layout (styles, fonts and text runs used nowhere
// else) is a once-per-page cost. Pay it in idle time instead: once the archive has settled, the opening document of
// the selected story is rendered into the reader while it is inert and fully transparent (.prewarm), laid out and
// painted for one frame, then hidden and emptied — no navigation, history, title, scene or saved-progress side
// effects. The story map follows in the next idle period the same way. Skipped if a story is opened meanwhile (a real
// opening takes the reader over: setReader drops .prewarm). It never touches readerTicket, so it cannot cancel an
// opening that is still waiting for its story to download.
let prewarming = false, prewarmed = false;
const idleOnce = () => new Promise((resolve) => (window.requestIdleCallback ? requestIdleCallback(() => resolve(), { timeout: 3000 }) : setTimeout(resolve, 200)));
const painted = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
// Each warm-up slice waits for a quiet moment: idle time and no input for 1.5 s (so it never lands in the middle of
// browsing the archive, whose motion continues briefly after each input).
let lastInput = 0;
for (const type of ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"]) addEventListener(type, () => { lastInput = performance.now(); }, { passive: true, capture: true });
async function quietMoment() {
  for (;;) {
    const wait = 1500 - (performance.now() - lastInput);
    if (wait <= 0) { await idleOnce(); if (performance.now() - lastInput >= 1500) return; }
    else await new Promise((resolve) => setTimeout(resolve, wait));
  }
}
// First stage, needing no download: the reader's own structure (eyebrow, title, subtitle, reading context, prose with
// an annotated name, choices, continuation, end controls) with neutral sample text in both scripts, so an opening
// soon after start-up — before the selected story has even been fetched — no longer pays the first-use cost.
function sampleReaderMarkup() {
  const zh = "星海之间的旧档案在灯下缓缓展开，记录着航行、发现与抉择。研究人员逐页核对，把每一次远航的见闻整理成册。";
  const en = "Old records unfold under the lamp: voyages, discoveries and choices, checked page by page and bound into a volume.";
  const para = (s) => `<section><p>${esc(s)} <span class="game-name" tabindex="0" role="note" data-note="">${esc(T("我们的科学船", "our science ship"))}</span></p></section>`;
  const button = (label) => `<div class="choice"><button class="choice-button" data-choice="0" aria-expanded="false"><span class="choice-symbol" aria-hidden="true">◇</span><span>${esc(label)}</span><b aria-hidden="true">→</b></button><div class="choice-response" hidden></div></div>`;
  return `<article class="chapter-document" data-doc=""><div class="chapter-eyebrow"><span>${esc(T("故事开端", "Opening"))}</span></div>`
    + `<h1 id="reader-title" tabindex="-1">${esc(T("档案", "Archive"))}</h1>`
    + `${profileSummary(`<p class="reader-subtitle" lang="${lang === "zh" ? "en" : "zh-CN"}">${esc(lang === "zh" ? en.slice(0, 40) : zh.slice(0, 12))}</p>`)}<div class="narrative">${para(T(zh, en))}${para(T(en, zh))}</div>`
    + `<section class="choices"><div class="section-heading"><span>${esc(T("你的选择", "Your choices"))}</span><i></i></div>${button(T(zh.slice(0, 18), en.slice(0, 50)))}${button(T(en.slice(0, 40), zh.slice(0, 14)))}</section>`
    + `<section class="continuation"><div class="section-heading"><span>${esc(T("故事继续", "The story continues"))}</span><i></i></div><button class="next-chapter"><span class="next-text"><span class="next-title">${esc(T("档案", "Archive"))}</span><small>${esc(T("继续", "Continue"))}</small></span><b aria-hidden="true">→</b></button></section>`
    + `<div class="chapter-end"><span class="reading-complete">${esc(T("选择一个回应", "Choose a response"))}</span><button class="chapter-directory-link">${esc(T("剧情脉络", "Story map"))}</button></div></article>`;
}
const warmReader = $("#reader");
const showWarm = () => { warmReader.classList.add("prewarm"); warmReader.inert = true; warmReader.hidden = false; };
const hideWarm = () => { warmReader.hidden = true; warmReader.classList.remove("prewarm"); };
async function prewarmSample() {
  await quietMoment();
  if (prewarmed || dossier || pendingOpenings || !warmReader.hidden) return;
  const mark = openings, t0 = performance.now();
  showWarm();
  $("#reading-content").innerHTML = sampleReaderMarkup();
  warmReader.querySelector(".chapter-document")?.getBoundingClientRect();
  window.__readerWarmup = { sampleMs: Math.round(performance.now() - t0) };
  await painted();
  if (mark === openings && !pendingOpenings) { hideWarm(); $("#reading-content").innerHTML = ""; }
}
async function prewarmReader() {
  if (prewarmed || dossier || !$("#reader").hidden || !selected) return;
  let data;
  try {
    [data] = await Promise.all([loadStory(selected.id), loadNames()]);
  } catch { return; }
  await quietMoment();
  if (prewarmed || dossier || pendingOpenings || !$("#reader").hidden) return;
  const reader = $("#reader");
  prewarming = prewarmed = true;
  const mark = openings;
  const own = () => mark === openings && !pendingOpenings;
  const doc = data.chapters.find((c) => c.id === data.story.start) || data.chapters[0];
  const show = () => { reader.classList.add("prewarm"); reader.inert = true; reader.hidden = false; };
  const hide = () => { reader.hidden = true; reader.classList.remove("prewarm"); };
  const timing = { ...window.__readerWarmup, story: data.story.id };
  // Slice 1: the document. Rendering is synchronous and the reading state is restored right after it, so only the
  // markup stays (transparent and inert) until it has been painted once.
  let t0 = performance.now();
  try {
    show();
    useDossier(data);
    chapter = docMap.get(doc.id);
    trail = [{ story: data.story.id, chapter: chapter.id }];
    saveSuspended = true;
    renderChapter();
    reader.querySelector(".chapter-document")?.getBoundingClientRect();
  } catch (e) {
    console.warn("reader warm-up skipped", e);
  } finally {
    prewarming = false;
    dossier = null; chapter = null; trail = [];
    visitedChapters.clear();
    readingChapterId = null;
    docMap = new Map();
  }
  timing.documentMs = Math.round(performance.now() - t0);
  await painted();
  if (own()) { hide(); $("#reading-content").innerHTML = ""; }
  // Slice 2 (next quiet moment): the story map, also a first-use cost.
  await quietMoment();
  if (own() && data.story.tree) {
    t0 = performance.now();
    try {
      show();
      flowSurface.update(data.story, data.chapters, doc.id, new Set([doc.id]), lang, mapProse, [{ story: data.story.id, chapter: doc.id }]);
      $("#flow-surface").getBoundingClientRect();
    } catch (e) {
      console.warn("map warm-up skipped", e);
    }
    timing.mapMs = Math.round(performance.now() - t0);
    await painted();
    if (own()) {
      hide();
      $("#flow-surface").hidden = true; // the next opening shows its own map once it is built
    }
  }
  timing.runs = (window.__readerWarmup?.runs || 0) + 1;
  window.__readerWarmup = timing;
}
let steppingBack = false;
function closeReader() {
  if (history.state?.map) return closeMap(closeReader); // step back over the phone map's entry first
  flushProgress();
  readerTicket++;
  setReader(false);
  readMark(selected); // chapters read just now count on the archive panel
  dossier = null;
  chapter = null;
  trail = [];
  if (history.state?.reader) {
    // Step back over the entry pushed when the reader opened; the hashchange this causes is not a navigation.
    steppingBack = true;
    history.back();
  } else history.replaceState(null, "", "#");
  document.title = t("site.title"); // [UI]
  refreshContinue();
  returnFocus();
}
$("#close-reader").onclick = closeReader;
// Last known scroll offset of the reader text; -1 when unknown (after the reader was hidden).
let panelScroll = -1;
// True for the render that opens a hidden reader (the map is built after the card settles).
let openingReader = false;
$(".reader-panel").addEventListener("scroll", (e) => (panelScroll = e.currentTarget.scrollTop), { passive: true });
let recordsLoading = null;
function loadRecords() {
  // The record → story map is only needed for #record= links and edges without a story id.
  recordsLoading ||= json("stories/records.json").then((map) => (recordToStory = map)).catch((e) => { recordsLoading = null; throw e; });
  return recordsLoading;
}
async function goChapter(id, storyId, back = false, sets = null) {
  const ticket = ++readerTicket;
  try {
    let data = dossier;
    if (!docMap.has(id)) {
      if (!storyId) await loadRecords();
      data = await loadStory(storyId || recordToStory[id]);
    }
    if (ticket !== readerTicket) return;
    const target = data.chapters.find((c) => c.id === id);
    if (!target) return;
    await loadFontsWithin(docFontParts(target, lang), 150);
    if (ticket !== readerTicket) return;
    if (!back) { trail.push({ story: data.story.id, chapter: id, ...(sets?.length ? { sets } : {}) }); saveSuspended = false; }
    // Cross-dossier references keep their own route rules and return history.
    if (data !== dossier) useDossier(data);
    chapter = target;
    renderChapter();
  } catch (e) {
    toast(e.message);
  }
}
function titleFor(id, storyId) {
  const c = docMap.get(id);
  if (c) return titleWith(c.title, c.names, lang, openSampler()) || T("篇章", "Chapter");
  const other = storyById.get(storyId || recordToStory[id]);
  return other ? storyName(other) : T("继续", "Continue");
}
function delayText(delays) {
  if (!delays?.length) return "";
  let low = 0, high = 0;
  for (const d of delays) {
    const value = (k) => Number.parseFloat(d[k]) || 0;
    const fixed = value("days") + value("months") * 30 + value("years") * 360;
    low += fixed;
    high += fixed + value("random") + value("random_days");
  }
  if (!low && !high) return "";
  const range = high > low ? `${Math.round(low)}–${Math.round(high)}` : `${Math.round(low)}`;
  return T(`约 ${range} 天后`, `after about ${range} ${range === "1" ? "day" : "days"}`);
}
// What a continue card says besides its title: the base chance of a random outcome (a figure, not a sentence), a caption
// of what is known about the way there (the label, the kind of link, a condition only when it has a real name, another
// story), and the delay — kept apart so outcomes that share one say it once, on their group (listButtons).
function edgeFacts(e) {
  const notes = [];
  // (a chance under half a percent is "<1%", not "0%": the archaeology incidents are about 0.02% each)
  const pct = e.chance != null ? e.chance * 100 : null;
  const chance = pct == null ? null : pct > 0 && pct < 0.5 ? "<1" : Math.round(pct);
  if (e.many) notes.push(T(`其中一篇（共 ${e.many} 篇）`, `one of ${e.many} chapters`));
  // (a stage's difficulty is the map's business: the card says "The encounter's next stage")
  if (e.label) notes.push(prose(local(e.label)).replace(/\s*[（(](?:difficulty|难度)\s*\d+[)）]/gi, "").replace(/\s*>=\s*/g, " ≥ ").replace(/\s*<=\s*/g, " ≤ "));
  else if (e.kind === "random" && !e.group) notes.push(T("随机结果 · 基础概率", "Random outcome · base chance") + (e.modified ? T("，受条件调整", ", adjusted by conditions") : ""));
  else if (e.kind === "research") notes.push(T("研究完成后", "When the research completes"));
  else if (e.kind === "project") notes.push(T("项目结束后", "When the project ends"));
  else if (e.hooks?.some((h) => /^on_progress_\d+$/.test(h))) { const p = e.hooks.find((h) => /^on_progress_\d+$/.test(h)).slice(12); notes.push(T(`进度达到 ${p}% 时`, `At ${p}% progress`)); }
  else if (e.kind === "failure") notes.push(T("失败时", "On failure"));
  else if (e.kind === "stage") notes.push(T("下一阶段", "Next stage"));
  else if (e.kind === "entry") notes.push(T("开端", "Opening"));
  if (!e.label && e.when) {
    const condition = e.when.map((w) => said(w)).filter(Boolean).join(T("；", "; "));
    if (condition) notes.push(T("条件：", "If: ") + condition);
  }
  if (e.story && e.story !== dossier.story.id) notes.push(T("进入另一则故事", "Leads into another story"));
  return { chance, modified: Boolean(e.modified), notes, delay: e.label ? "" : delayText(e.delay) };
}
// A card with no way on of its own (an event chain's entry in the journal) that the same choice opened beside the next chapter: the
// story goes on there, so the reader is sent on instead of told that nothing further is recorded.
function besideThis(current) {
  const { nodes } = dossier.story.tree || {};
  const from = trail.at(-2);
  if (!nodes || from?.story !== dossier.story.id) return [];
  const at = Object.values(nodes).find((n) => n.doc === current && nodes[n.parent]?.doc === from.chapter);
  if (!at?.via) return [];
  return (nodes[at.parent].children || []).map((k) => nodes[k]).filter((n) => n !== at && n.doc && n.doc !== current && !visitedChapters.has(n.doc)
    && n.via && n.via.option === at.via.option && !n.via.group && !at.via.group && n.via.kind !== "random" && !n.via.when && docMap.has(n.doc)).slice(0, 3);
}
// At the end of a route in a story with several openings (a set of incidents merged into one story, a chain with another way
// in): the first opening this reader has not read yet, before the next story of the shelf. An opening that is an alternative
// of the one read (the same random or if/else group) is not offered: only one of them happens.
function otherOpening(current) {
  const { root, nodes } = dossier.story.tree;
  let at = Object.values(nodes).find((n) => n.doc === current && !n.ref);
  while (at && at.parent && at.parent !== root) at = nodes[at.parent];
  const group = at?.via?.group;
  // One the empire profile rules out is not offered; one only for another kind of empire ("Hive Mind") comes after those open to
  // any, and says so.
  const ctx = { profile, assumptions }, fits = (n) => (n.via?.when || []).every((w) => evaluate(w, ctx) !== false);
  const named = (n) => (n.via?.when || []).filter((w) => evaluate(w, ctx) === null).map((w) => said(w)).filter(Boolean).join(T("；", "; "));
  const open = nodes[root].children.map((k) => nodes[k])
    .filter((n) => n.doc && !n.ref && n !== at && !visitedChapters.has(n.doc) && !(group && n.via?.group === group) && fits(n));
  const next = open.find((n) => !named(n)) || open[0];
  if (!next) return "";
  const only = named(next);
  const image = docMap.get(next.doc)?.image;
  const art = image && image !== chapter?.image ? `<img class="next-art" data-src="${asset(image)}" alt="" decoding="async">` : "";
  return `<button class="next-chapter${art ? " has-art" : ""}" data-chapter="${esc(next.doc)}" data-story="${esc(dossier.story.id)}"><span class="next-text"><small>${esc(T("另一个入口", "Another way in") + (only ? T(`；仅限：${only}`, ` · only for: ${only}`) : ""))}</small><span class="next-title">${esc(titleFor(next.doc))}</span></span>${art}<b aria-hidden="true">→</b></button>`;
}
// At an ending: the next story of the same archive row, so a finished route leads on instead of stopping.
function endingNext(story) {
  const col = columns.find((c) => c.stories.some((s) => s.id === story.id));
  const at = col ? col.stories.findIndex((s) => s.id === story.id) : -1;
  // The next story along the shelf that this reader has not opened yet (st-seen); the very next one when all have been.
  const after = at >= 0 ? col.stories.slice(at + 1) : [];
  const next = after.find((s) => !seen.count(s.id)) || after[0];
  if (!next) return "";
  const art = next.image ? `<img class="next-art" data-src="${asset(next.image)}" alt="" decoding="async">` : "";
  return `<button class="next-chapter ending-next${art ? " has-art" : ""}" data-open="${esc(next.id)}"><span class="next-text"><small>${esc(T("下一则故事", "Next story"))}</small><span class="next-title">${esc(storyName(next))}</span></span>${art}<b aria-hidden="true">→</b></button>`;
}
// The picture of the document a card leads to (or the other story's cover), when it differs from the current one.
function edgeArt(e) {
  const other = e.story && e.story !== dossier.story.id;
  const image = other ? storyById.get(e.story)?.image : docMap.get(e.target)?.image;
  return image && image !== chapter?.image ? `<img class="next-art" data-src="${asset(image)}" alt="" decoding="async">` : "";
}
// A continue card: title (what it leads to) over a caption, the chance of a random outcome as a figure, the picture of the
// document, and an arrow (a diagonal one when it leaves for another story).
function edgeButton(e, facts = edgeFacts(e), groupDelay = "") {
  const art = edgeArt(e);
  const cross = Boolean(e.story && e.story !== dossier.story.id);
  // (a caption that ends in the card's own title says it once: "阶段检定失败时随机：食物中毒" under 食物中毒)
  const title = e.titleOverride || titleFor(e.target, e.story);
  const notes = facts.notes.map((n) => (n.length > title.length && n.toLowerCase().endsWith(title.toLowerCase()) && /[：:·—–-]\s*$/.test(n.slice(0, -title.length)) ? n.slice(0, -title.length).replace(/\s*[：:·—–-]\s*$/, "") : n)).filter(Boolean);
  // (the separator stays at the end of a line: "下一阶段 · 进入另一则故事 ·" / "约 30 天后", never a line opening with "·")
  const caption = [...notes, ...(facts.delay && facts.delay !== groupDelay ? [facts.delay] : [])].join("\u00a0· ");
  const chance = facts.chance == null ? ""
    : `<i class="next-chance" title="${esc(T(`基础概率约 ${facts.chance}%`, `Base chance about ${facts.chance}%`) + (facts.modified ? T("，受条件调整", ", adjusted by conditions") : ""))}">${facts.chance}%</i>`;
  return `<button class="next-chapter${art ? " has-art" : ""}${cross ? " cross" : ""}" data-chapter="${esc(e.target)}" data-story="${esc(e.story || dossier.story.id)}"${e.sets ? ` data-sets="${esc(e.sets.join(" "))}"` : ""}><span class="next-text"><span class="next-title">${esc(title)}</span>${e.otherTitle ? `<small class="next-of" data-of="${esc(e.target)}" hidden></small>` : ""}${e.hint ? `<small>${esc(e.hint)}</small>` : ""}${caption ? `<small>${esc(caption)}</small>` : ""}</span>${chance}${art}<b aria-hidden="true">${cross ? "↗" : "→"}</b></button>`;
}
// The edges that remain possible, one card per document, edges of one random group listed together.
function edgeLists(edges) {
  const seen = new Set();
  const groups = new Map();
  for (const e of resolveEdges(edges, readingContext())) {
    if (seen.has(e.target)) continue;
    seen.add(e.target);
    const key = e.group || `single:${e.target}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(e);
  }
  return [...groups.values()];
}
// What makes two sets of cards the same set (a random group's own id differs from choice to choice).
const listsSignature = (lists) => lists.map((list) => list.map((e) => `${e.target}:${e.chance ?? ""}:${(e.sets || []).join(" ")}`).join(",")).join(";");
// Many outcomes of one group leading into the same other story (a dig's 40 possible incidents) read as one card: that
// story, "one of 40 chapters" and their combined chance. Each card would only repeat the other story's name and "<1%".
// Only interchangeable outcomes merge: each with a chance, of one kind, condition, flags and delay. (Conditional branches
// into one story, "if a galaxy planet exists" and "if not", stay apart: one card would show one branch's condition for all.)
function collapseCross(list) {
  const key = (e) => (e.story && e.story !== dossier.story.id && e.chance != null ? JSON.stringify([e.story, e.kind, e.when || null, e.sets || null, e.delay || null]) : null);
  const by = new Map();
  for (const e of list) { const k = key(e); if (k) by.set(k, [...(by.get(k) || []), e]); }
  const out = [], done = new Set();
  for (const e of list) {
    const k = key(e), many = k ? by.get(k) : null;
    if (!many || many.length < 3) { out.push(e); continue; }
    if (done.has(k)) continue;
    done.add(k);
    out.push({ ...many[0], many: many.length, label: null, chance: many.every((x) => x.chance != null) ? many.reduce((sum, x) => sum + x.chance, 0) : null });
  }
  return out;
}
function listButtons(lists) {
  // Cards that would share a title (two chapters both called "风暴校正") take the story map's curated label, written to tell
  // such chapters apart.
  // Cards to chapters the game wrote out more than once, word for word (three identical "Conduct Fleet Maneuvers" projects), are
  // one card: three looked like a choice that is not there.
  const twins = new Set();
  const merged = lists.map((group) => collapseCross(group).map((e) => ({ ...e }))).filter((list) => {
    const e = list.length === 1 && list[0], d = e && docMap.get(e.target);
    if (!d) return true;
    const sig = JSON.stringify([e.story || "", local(d.title), local(d.texts?.[0]), d.image || "", e.kind, e.label || null, e.chance ?? null, e.delay || null, e.when || null, e.sets || null]);
    return twins.has(sig) ? false : (twins.add(sig), true);
  });
  const count = new Map();
  for (const e of merged.flat()) { const t = titleFor(e.target, e.story); count.set(t, (count.get(t) || 0) + 1); }
  const labels = dossier.story.nodeLabels || {};
  for (const e of merged.flat())
    if (count.get(titleFor(e.target, e.story)) > 1 && labels[e.target] && !e.many) e.titleOverride = titleWith(labels[e.target], docMap.get(e.target)?.names);
  // Those with no such label keep the title, with a quiet line of the chapter's own words where they part ("Incoming Transmission" twice).
  const alike = new Map();
  for (const e of merged.flat()) {
    const t = titleFor(e.target, e.story), doc = docMap.get(e.target);
    if (count.get(t) > 1 && !e.titleOverride && !e.many && local(doc?.texts?.[0])) (alike.get(t) || alike.set(t, []).get(t)).push(e);
  }
  for (const group of alike.values()) {
    const words = group.map((e) => { const doc = docMap.get(e.target); return proseWith(local(doc.texts[0]), doc.names).replace(/\s+/g, " ").trim(); });
    if (group.length < 2 || words.every((w) => w === words[0])) continue;
    // (cards whose own captions already tell them apart need no cut-off words: "风暴消散" for the slayer and for the others)
    const caps = group.map((e) => (e.label ? prose(local(e.label)) : ""));
    if (caps.every(Boolean) && new Set(caps).size === group.length) continue;
    partingWords(words, lang === "zh" ? 24 : 44).forEach((hint, i) => { group[i].hint = typeset(hint); });
  }
  // A card titled like the open chapter ("Echoes from the Deep" three chapters running) would read as a link to itself: it carries
  // the next chapter's own words where they part from these.
  const here = chapter?.id;
  for (const e of merged.flat()) {
    if (e.hint || e.titleOverride || e.many || e.story && e.story !== dossier.story.id || !here || e.target === here || titleFor(e.target) !== titleFor(here)) continue;
    const hint = sameTitleHints([here, e.target]).get(e.target);
    if (hint) e.hint = hint;
  }
  // Cards into another story that share its name (its failure ending and its next stage, both "终末使者") name the chapter
  // each one opens; that story's data comes after the render (otherChapterTitles).
  for (const e of merged.flat())
    if (!e.hint && !e.titleOverride && !e.many && e.story && e.story !== dossier.story.id && count.get(titleFor(e.target, e.story)) > 1) e.otherTitle = true;
  // Three or more cards in a row with the same caption ("Appears on later surveys of the precursor region (any order)" under each
  // of four "Signs: …") say it once, above them.
  const caps = merged.map((list) => (list.length === 1 ? edgeFacts(list[0]) : null));
  const capText = (f) => (f && !f.chance && !f.delay && f.notes.length ? f.notes.join(" · ") : "");
  const capLead = new Map();
  for (let i = 0; i < merged.length; ) {
    let j = i;
    while (j < merged.length && capText(caps[j]) && capText(caps[j]) === capText(caps[i])) j++;
    if (j - i >= 3) { capLead.set(i, capText(caps[i])); for (let k = i; k < j; k++) caps[k] = { ...caps[k], notes: [], shared: true }; i = j; } else i++;
  }
  return merged.map((list, i) => {
    if (list.length === 1) return (capLead.has(i) ? `<small class="cards-lead">${esc(capLead.get(i))}</small>` : "") + edgeButton(list[0], caps[i]?.shared ? caps[i] : undefined);
    // Exclusive outcomes: one lead line (the delay they all share says it once there), then a ledger of the possibilities.
    const facts = list.map(edgeFacts);
    const delay = facts[0].delay && facts.every((f) => f.delay === facts[0].delay) ? facts[0].delay : "";
    const lead = T("以下结果互斥，只会发生其一", "Only one of these outcomes happens") + (delay ? " · " + delay : "");
    return `<div class="exclusive-outcomes${facts.some((f) => f.chance != null) ? " has-chance" : ""}" role="group" aria-label="${esc(lead)}"><small>${esc(lead)}</small>${list.map((e, i) => edgeButton(e, facts[i], delay)).join("")}</div>`;
  }).join("");
}
function edgeButtons(edges) {
  return listButtons(edgeLists(edges));
}
// Chapters listed together that share a title: each one's own words where their texts part (id -> words).
function sameTitleHints(ids) {
  const byTitle = new Map(), hints = new Map();
  for (const id of ids) {
    const doc = docMap.get(id);
    if (local(doc?.texts?.[0])) { const t = titleFor(id); (byTitle.get(t) || byTitle.set(t, []).get(t)).push(id); }
  }
  for (const group of byTitle.values()) {
    if (group.length < 2) continue;
    const words = group.map((id) => { const doc = docMap.get(id); return proseWith(local(doc.texts[0]), doc.names).replace(/\s+/g, " ").trim(); });
    if (words.every((w) => w === words[0])) continue;
    partingWords(words, lang === "zh" ? 24 : 44).forEach((hint, i) => hints.set(group[i], typeset(hint)));
  }
  return hints;
}
const visitedChapters = new Set();
const flowSurface = new FlowSurface($("#flow-surface"));
let readingIndex = 0,
  readingChapterId = null,
  passageIndex = 0;
let dialogueStep = 0;
let dialogueState='start', dialogueHistory=[], dialogueProfile=0, dialogueTextProfile=0;
const entryCache = new WeakMap();
/** Documents a reader can start a story from: its start and the tree root's entries. */
function storyEntries(story) {
  if (!entryCache.has(story)) {
    const nodes = story.tree?.nodes || {};
    // (a secondary opening, a merged story's further way in, does not count: the game may fire it only once a flag of the
    // story is set, as cyber.855 needs cyber_control_*; read from there, its text and choices had all vanished)
    const entries = new Set([story.start, ...(nodes.n0?.children || []).map((id) => nodes[id]).filter((n) => n?.doc && !n.via?.secondary).map((n) => n.doc)]);
    entryCache.set(story, entries);
  }
  return entryCache.get(story);
}
function readingContext() {
  // Flags set by docs and options chosen earlier on the path (only steps inside the current story are known).
  const earlier = trail.slice(0, -1).filter((step) => step.story === dossier.story.id);
  const { flags, cleared, open } = pathFlags(earlier, (step) => docMap.get(step.chapter));
  for (const f of [...(trail.at(-1)?.sets || []), ...(chapter?.sets || [])]) { flags.add(f); cleared.delete(f); open.delete(f); }
  // Story-local flags can only be known absent if this reading started at one of the story's entries and stayed in it.
  const inStory = trail.filter((step) => step.story === dossier.story.id);
  const pathFromEntry = inStory.length === trail.length && storyEntries(dossier.story).has(trail[0]?.chapter);
  return { profile, assumptions, flags, cleared, open, storyFlags: storyFlagSet, pathFromEntry };
}
function adopt(dnf) {
  // Choosing a reading implies facts; identity facts are kept archive-wide, the rest for this reading.
  if (!dnf || dnf.length !== 1) return;
  for (const atom of dnf[0]) if (atom.label) profileNames[atom.key] = atom.label;
  applyFacts(impliedFacts(dnf), profile, assumptions);
  remember("st-profile", JSON.stringify(profile));
  remember("st-profile-names", JSON.stringify(profileNames));
}
function treeNodeFor(id) {
  const nodes = dossier.story.tree?.nodes || {};
  for (const node of Object.values(nodes)) if (node.doc === id && !node.ref) return node;
  return null;
}
let profileOptions = null, profileOpen = false;
function loadProfileOptions() {
  return json("stories/profile.json").then((p) => (profileOptions = p)).catch(() => null);
}
// The head of a document under its title: the other-language subtitle (passed in) with the "Empire profile" toggle
// beside it on one line — a quiet text button, not a row of its own — then the active profile as chips, then the panel.
function profileSummary(subtitle = "") {
  const facts = Object.entries(profile)
    .filter(([key, value]) => (value || !key.startsWith("ethic_fanatic_")) && !(key.startsWith("ethic_") && profile[key.replace("ethic_", "ethic_fanatic_")]))
    .map(([key, value]) => {
      const name = local(profileNames[key]) || key.replace(/^(ethic|auth|origin|civic)_/, "").replace(/_/g, " ");
      const fanatic = key.startsWith("ethic_fanatic_") && !/狂热|Fanatic/.test(name) ? T("狂热", "Fanatic ") : "";
      return (value ? "" : T("非", "not ")) + fanatic + name;
    });
  const assumed = Object.keys(assumptions).length;
  const chips = facts.map((f) => `<b>${esc(f)}</b>`).join("") + (assumed ? `<b>${esc(T(`${assumed} 项情境假设`, `${assumed} assumed condition${assumed > 1 ? "s" : ""}`))}</b>` : "");
  const context = chips ? `<div class="reading-context"><span>${esc(T("阅读设定", "Reading as"))}</span>${chips}<button data-profile-reset>${esc(T("重置", "Reset"))}</button></div>` : "";
  return `<div class="reader-meta">${subtitle}<button type="button" class="profile-toggle" data-profile-open aria-expanded="${profileOpen}"${profileOpen ? ' aria-controls="profile-panel"' : ""}>${esc(T("文明设定", "Empire profile"))}</button></div>${context}${profileOpen ? profilePanel() : ""}`;
}
function profilePanel() {
  if (!profileOptions) return `<div class="profile-panel" id="profile-panel"><p>${esc(T("正在载入……", "Loading…"))}</p></div>`;
  const option = (value, label, selected) => `<option value="${esc(value)}"${selected ? " selected" : ""}>${esc(label)}</option>`;
  const axes = [];
  for (let i = 0; i < profileOptions.ethics.length; i += 2) {
    const [a, b] = [profileOptions.ethics[i], profileOptions.ethics[i + 1]];
    const current = profile[a.fanatic] ? a.fanatic : profile[a.key] ? a.key : profile[b.fanatic] ? b.fanatic : profile[b.key] ? b.key : "";
    axes.push(`<label><span>${esc(local(a.label))} / ${esc(local(b.label))}</span><select data-profile-axis="${i}">${option("", T("未指定", "Unspecified"), !current)}${option(a.fanatic, T("狂热", "Fanatic ") + local(a.label), current === a.fanatic)}${option(a.key, local(a.label), current === a.key)}${option(b.key, local(b.label), current === b.key)}${option(b.fanatic, T("狂热", "Fanatic ") + local(b.label), current === b.fanatic)}</select></label>`);
  }
  const g = profileOptions.gestalt, gv = profile[g.key];
  axes.push(`<label><span>${esc(local(g.label))}</span><select data-profile-gestalt>${option("", T("未指定", "Unspecified"), gv === undefined)}${option("yes", T("是", "Yes"), gv === true)}${option("no", T("否", "No"), gv === false)}</select></label>`);
  const auth = profileOptions.authorities.find((a) => profile[a.key])?.key || "";
  axes.push(`<label><span>${esc(T("政体", "Authority"))}</span><select data-profile-set="authorities">${option("", T("未指定", "Unspecified"), !auth)}${profileOptions.authorities.map((a) => option(a.key, local(a.label), a.key === auth)).join("")}</select></label>`);
  const origin = profileOptions.origins.find((o) => profile[o.key])?.key || "";
  axes.push(`<label><span>${esc(T("起源", "Origin"))}</span><select data-profile-set="origins">${option("", T("未指定", "Unspecified"), !origin)}${profileOptions.origins.map((o) => option(o.key, local(o.label), o.key === origin)).join("")}</select></label>`);
  // Sample names (v5): the ready-made empire whose names stand in for yours, or none (the neutral phrases).
  if (samplePools?.empires?.length) {
    const current = sampleChoice === "off" ? "off" : ownEmpire(samplePools, sampleChoice)?.key;
    axes.push(`<label class="profile-samples"><span>${esc(T("示例名称", "Sample names"))}</span><select data-profile-samples>${samplePools.empires.map((e) => option(e.key, `${local(e.empire)} · ${local(e.species)}`, e.key === current)).join("")}${option("off", T("不用示例名称", "No sample names"), current === "off")}</select></label>`);
  }
  return `<div class="profile-panel" id="profile-panel"><p>${esc(T("按所选文明显示相关文本与选项；未设定的项显示全部可能。", "Text and options follow the empire set here; anything unset shows every possibility."))}</p>${axes.join("")}</div>`;
}
function setProfileGroup(list, key) {
  for (const item of list) delete profile[item.key];
  if (key) {
    profile[key] = true;
    const item = list.find((i) => i.key === key);
    if (item) profileNames[key] = item.label;
  }
}
function onProfileChange(target) {
  if (target.dataset.profileAxis !== undefined) {
    const i = Number(target.dataset.profileAxis);
    const pair = profileOptions.ethics.slice(i, i + 2);
    for (const e of pair) { delete profile[e.key]; delete profile[e.fanatic]; profileNames[e.key] = e.label; profileNames[e.fanatic] = e.label; }
    const e = pair.find((x) => x.key === target.value || x.fanatic === target.value);
    if (e) { profile[e.key] = true; if (target.value === e.fanatic) profile[e.fanatic] = true; }
  } else if (target.dataset.profileGestalt !== undefined) {
    if (target.value === "") delete profile[profileOptions.gestalt.key];
    else profile[profileOptions.gestalt.key] = target.value === "yes";
    profileNames[profileOptions.gestalt.key] = profileOptions.gestalt.label;
  } else if (target.dataset.profileSet) setProfileGroup(profileOptions[target.dataset.profileSet], target.value);
  else if (target.dataset.profileSamples !== undefined) {
    sampleChoice = target.value;
    remember("st-samples", sampleChoice);
    flowSurface.wordsChanged();
  }
  remember("st-profile", JSON.stringify(profile));
  remember("st-profile-names", JSON.stringify(profileNames));
  renderChapter(true);
  document.querySelector(target.dataset.profileSamples !== undefined ? "[data-profile-samples]" : `[data-profile-axis="${target.dataset.profileAxis}"], [data-profile-set="${target.dataset.profileSet}"], [data-profile-gestalt]`)?.focus({ preventScroll: true });
}
document.addEventListener("change", (e) => {
  if (e.target.closest(".profile-panel select")) onProfileChange(e.target);
});
// An origin's opening screens are alternatives the game picks by the empire (a megacorporation's, a hive's, a nomadic one's):
// one telling at a time under tabs named for whom it is, the one for the reading profile first, not two or three near-identical
// texts in a row. Screens read in sequence (an intro and an outro, two parts) stay as they are. null when not such a chapter.
const INTRO_WORDS = {
  REGULAR: ["通常", "Standard"], DEFAULT: ["通常", "Standard"], MEGACORP: ["企业政府", "Corporate"], CORPORATE: ["企业政府", "Corporate"],
  HIVE: ["蜂巢思维", "Hive Mind"], MACHINE: ["机械智能", "Machine Intelligence"], MACH: ["机械智能", "Machine Intelligence"],
  GESTALT: ["格式塔意识", "Gestalt Consciousness"], NOMADS: ["游牧", "Nomadic"], NOMADIC: ["游牧", "Nomadic"],
  DEVOURING_SWARM: ["噬杀蜂群", "Devouring Swarm"], INDIVIDUALISTIC_MACHINE: ["个体主义机械", "Individualist Machines"],
  LITHOID: ["石质生命", "Lithoid"], PLANT: ["植物", "Plantoid"], PLANTOID: ["植物", "Plantoid"], FUNGOID: ["真菌", "Fungoid"],
  PEACEFUL: ["和平", "Peaceful"], SOL: ["太阳系", "Sol"],
};
const INTRO_PROFILE = { MEGACORP: "auth_corporate", CORPORATE: "auth_corporate", HIVE: "auth_hive_mind", MACHINE: "auth_machine_intelligence", MACH: "auth_machine_intelligence", GESTALT: "ethic_gestalt_consciousness" };
let introIndex = null; // the opening screen picked (null: the one for the profile)
function introTellings(c) {
  const keys = c.introKeys;
  if (!keys || keys.length !== c.sections?.length || keys.some((k) => /_(INTRO|OUTRO|PART_)/.test(k))) return null;
  const tokens = keys.map((k) => k.split("_"));
  let common = 0;
  while (tokens.every((t) => t[common] !== undefined && t[common] === tokens[0][common])) common++;
  const tails = tokens.map((t) => t.slice(common).join("_"));
  // (a tail of known words: "HIVE_SOL" is Hive Mind · Sol)
  const words = (tail) => {
    if (!tail) return [["通常", "Standard"]];
    if (INTRO_WORDS[tail]) return [INTRO_WORDS[tail]];
    const parts = tail.split("_");
    return parts.every((p) => INTRO_WORDS[p]) ? parts.map((p) => INTRO_WORDS[p]) : null;
  };
  const named = tails.map(words);
  const labels = named.every(Boolean) ? named.map((w) => w.map((x) => T(x[0], x[1])).join(" · ")) : null;
  const unique = labels && new Set(labels).size === labels.length ? labels : null;
  const own = tails.findIndex((tail) => tail.split("_").some((p) => profile[INTRO_PROFILE[p]] === true));
  return { labels: unique, start: own >= 0 ? own : 0 };
}
function renderBody(r, ctx) {
  // Reviewed V3 readings / dialogue text profiles keep their explicit passage selection.
  if (chapter.readings?.length || chapter.dialogue) return { html: r.texts.map((t) => `<section><p>${paragraph(local(t))}</p></section>`).join(""), tabs: "" };
  const passages = resolveBody(chapter, ctx);
  if (passageIndex >= passages.length) passageIndex = 0;
  const passage = passages[passageIndex];
  let tabs = "";
  if (passages.length > 1) {
    // The game shows one of these texts. A tab says what each depends on where that has a short name of its own ("Hive Mind",
    // "Not Hive Mind"; a whole sentence is left to the tooltip). Otherwise they are numbered under a line that says what the
    // numbers are, since bare numbers read as pages to turn. Very many, or many long names: one picker.
    const n = passages.length;
    const conditions = passages.map((p) => said(namedOnly(p.when, lang, profileNames), { max: 2 }));
    const labels = passageTabs(conditions.map((c) => (c.length <= (lang === "zh" ? 16 : 32) ? c : "")), T("其他", "Other"))
      ?.map((c) => (lang === "en" && /^(?:not|none of|unless) /.test(c) ? c[0].toUpperCase() + c.slice(1) : c));
    const count = lang === "zh" ? ["", "", "两", "三", "四", "五", "六", "七", "八", "九"][n] || n : ["", "", "two", "three", "four", "five", "six", "seven", "eight", "nine"][n] || n;
    const telling = T(`${count}种说法之一`, `One of ${count} tellings`);
    // A picker's option is the text's first words; two that open alike show where they part instead.
    const openings = () => partingWords(passages.map((p) => prose(local(p.paragraphs[0]?.parts[0]?.text)).replace(/\s+/g, " ").trim()), lang === "zh" ? 24 : 44);
    if (n > 9 || (labels && n > 4)) { const words = labels ? null : openings(); tabs = `<label class="reading-picker passage-picker"><span>${esc(telling)}</span><select id="passage-select" aria-label="${esc(telling)}">${passages.map((p, i) => `<option value="${i}"${i === passageIndex ? " selected" : ""}>${esc(labels ? labels[i] : `${i + 1}. ${words[i]}`)}</option>`).join("")}</select></label>`; }
    // (named tabs keep the line too: "Not forced reset / Forced reset" alone under a title read as the page's metadata)
    else tabs = `<div class="reading-tabs${labels ? "" : " compact"}" role="group" aria-label="${esc(telling)}"><span class="reading-tabs-label" aria-hidden="true">${esc(telling)}</span>${passages.map((p, i) =>
      `<button data-passage="${i}" aria-pressed="${i === passageIndex}"${labels ? "" : ` aria-label="${esc(T(`第${i + 1}种说法`, `Telling ${i + 1}`))}"`}${conditions[i] && labels?.[i]?.toLowerCase() !== conditions[i].toLowerCase() ? ` title="${esc(conditions[i])}"` : ""}>${esc(labels ? labels[i] : String(i + 1))}</button>`).join("")}</div>`;
  }
  // A piece that is only "ERROR" is the game's scripted-text default for a case it never reaches: not shown (five chapters
  // read "If: other conditions ERROR").
  const fallback = (part) => /^\s*(ERROR|错误)\s*$/i.test(local(part.text) || "");
  // A variant whose condition has no readable name is numbered ("情形一" / "Case 1"), not "If: other conditions" four times;
  // a variant as long as a paragraph starts on its own line (alternatives ran together, and the line before each badge was
  // justified across the column).
  const cn = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
  let unnamed = 0;
  // Pieces of one paragraph join as the game joins them; two Latin sentences that meet with no space ("…abandoned.Come now") get one.
  const join = (parts) => parts.reduce((out, [raw, html], i) => {
    const prev = i ? String(parts[i - 1][0] || "") : "";
    return out + (i && /[^\s㐀-鿿　-〿＀-￯]$/.test(prev) && /^[A-Za-z"“‘'(]/.test(String(raw || "")) ? " " : "") + html;
  }, "");
  // Variants that read the same once the game's text is filled in (four empire types, one scripted text) are one, under all
  // their conditions; when every variant of a paragraph reads the same, the text is said once with no condition (shroud.4500
  // showed its opening four times over).
  const variant = (part) => part.status === null && part.when;
  const alike = (parts) => {
    const out = [];
    for (const part of parts) {
      const same = variant(part) && out.find((q) => variant(q) && prose(local(q.text)) === prose(local(part.text)));
      if (same) same.when = [...same.when, ...part.when];
      else out.push(variant(part) ? { ...part } : part);
    }
    const left = out.filter(variant);
    if (left.length === 1 && parts.filter(variant).length > 1) left[0].status = true;
    return out;
  };
  const html = (passage?.paragraphs || []).map((para) => ({ ...para, parts: alike(para.parts.filter((part) => !fallback(part))) })).filter((para) => para.parts.length).map((para) => `<section><p>${join(para.parts.map((part) => {
    const text = paragraph(local(part.text));
    if (part.status !== null || !part.when) return [local(part.text), text];
    const named = said(part.when);
    const label = named ? T("若：", "If: ") + named : (unnamed++, T(`情形${cn[unnamed - 1] || unnamed}`, `Case ${unnamed}`));
    // (measured on the text as read: a scripted text is a short key until it is filled in)
    const block = prose(local(part.text)).length > 40 ? " variant-block" : "";
    return [local(part.text), `<span class="variant-piece${block}"><button class="variant-condition" data-adopt='${esc(JSON.stringify(part.when))}' title="${esc(T("按此情形阅读", "Read with this condition"))}">${esc(label)}</button>${text}</span>`];
  }))}</p></section>`).join("");
  return { html, tabs, passage };
}
function renderChapter(preservePosition = false) {
  const chapterChanged = readingChapterId !== chapter.id;
  // The empire profile is a setting, not part of the story: opened, it folds away again as soon as the reader moves on (another
  // chapter or story), so it never stands over the start of the next text.
  if (chapterChanged) profileOpen = false;
  visitedChapters.add(chapter.id);
  if (!prewarming) seen.mark(dossier.story.id, chapter.id);
  persist();
  if (readingChapterId !== chapter.id) {
    readingIndex = trail.at(-1)?.chapter===chapter.id ? (trail.at(-1).reading ?? 0) : 0;
    for(const step of [...trail].reverse()){
      const inherited=chapter.readings?.findIndex(view=>view.afterChoice?.chapter===step.chapter && view.afterChoice.key===step.choice && view.afterChoice.readings.includes(step.reading));
      if(inherited>=0){readingIndex=inherited;break;}
    }
    dialogueStep = 0;
    dialogueState='start'; dialogueHistory=[];
    dialogueProfile=0;
    dialogueTextProfile=0;
    passageIndex = 0;
    introIndex = null;
    if(chapter.dialogue?.textProfiles){
      for(const step of [...trail].reverse()){
        const index=chapter.dialogue.textProfiles.findIndex(profile=>profile.after.includes(step.chapter));
        if(index>=0){dialogueTextProfile=index;break;}
      }
    }
    readingChapterId = chapter.id;
  }
  const ctx = readingContext();
  nameContext = ctx;
  const selectedReading = chapter.readings?.[readingIndex];
  const r = {
    ...chapter,
    texts: selectedReading
      ? selectedReading.textIndices.map((i) => chapter.texts[i]).filter(Boolean)
      : chapter.texts,
    choices: selectedReading
      ? selectedReading.choiceIndices.map((i) => ({ ...chapter.choices[i], index: i }))
      : chapter.dialogue ? chapter.choices.map((c, i) => ({ ...c, index: i })) : resolveChoices(chapter, ctx),
  };
  if (chapter.dialogue?.states) {
    if(chapter.dialogue.textProfiles)r.texts=[chapter.texts[chapter.dialogue.textProfiles[dialogueTextProfile].textIndex]];
    const excluded=chapter.dialogue.responseProfiles?.[dialogueProfile]?.excluded || [];
    const historyKeys=new Set(dialogueHistory.map(index=>chapter.choices[index].key));
    r.choices=chapter.choices.map((choice,index)=>({...choice,index})).filter((choice)=>chapter.dialogue.states[dialogueState].includes(choice.key)&&!excluded.includes(choice.index)&&!(chapter.dialogue.consumedTopics?.[choice.key]||[]).some(key=>historyKeys.has(key)));
    r.choices=r.choices.map(choice=>{
      const next=choice.next.filter(edge=>(chapter.dialogue.edgeRequirements?.[edge.target]||[]).every(key=>historyKeys.has(key)));
      return next.length===choice.next.length?choice:{...choice,next};
    });
    r.texts=[...r.texts,...dialogueHistory.flatMap(index=>{
      const choice=chapter.choices[index];
      return [choice.label,...(choice.responses||[])];
    })];
    if(dialogueState!=='end')r.next=[];
  } else if (chapter.dialogue) {
    const steps=chapter.dialogue.steps;
    r.choices=[{...chapter.choices[steps[dialogueStep]], index: steps[dialogueStep]}];
    r.texts=[...r.texts,...steps.slice(0,dialogueStep).flatMap(index=>{
      const choice=chapter.choices[index];
      return [choice.label,...(choice.responses || [])];
    })];
    if (dialogueStep<steps.length-1) r.next=[];
  }
  if (!prewarming) scene?.setChapterArt(chapter.image, chapter.title, { heading: prose(local(chapter.title)) });
  // Scroll offsets come from the passive scroll listener: reading or writing scrollTop here would force a
  // synchronous layout of the half-built reader (a second full layout in the opening frame).
  const scrollPosition = panelScroll;
  const sameWords = (a, b) => local(a.label) === local(b.label) && JSON.stringify(a.responses) === JSON.stringify(b.responses)
    && JSON.stringify(a.next) === JSON.stringify(b.next);
  r.choices = mergeAlike(r.choices, sameWords);
  const story = dossier.story;
  $("#dossier-title").textContent = storyName(story);
  $("#dossier-size").textContent = T(`${story.chapters}篇`, `${story.chapters} ${story.chapters === 1 ? "chapter" : "chapters"}`);
  const readable = dossier.chapters;
  const node = treeNodeFor(r.id);
  const via = node?.via;
  // The line above the title sets the scene when the trigger is a moment in play ("When a fleet enters a system", "First
  // contact"). Mechanical triggers ("Triggered by game state", "Monthly check") and "Current chapter" are interface, not
  // story: the story map keeps them.
  const setting = via?.kind === "entry" ? (via.triggers || []).filter((x) => /^(When |On |At |First contact)/.test(x.en || "")) : [];
  const caption = setting.length ? setting.map(local).join(T("；", "; ")) : node?.parent === "n0" ? T("故事开端", "Opening") : "";
  // How the story continues from here.
  const nextEdges = resolveEdges(r.next, ctx);
  // Parallel groups (e.g. investigations in any order, N required before the gate). A chapter whose group offers others
  // below does not say its route or branch ends there (cetana's two optional storm encounters each said so above the other).
  const group = story.groups?.find((g) => g.kind === "parallel" && (g.members.includes(r.id) || g.gate === r.id));
  const groupGoesOn = !!group?.members.some((m) => m !== r.id);
  let nextReading;
  if (chapter.ending && !nextEdges.length) {
    const name = local(chapter.ending.label), note = local(chapter.ending.note); // a note that repeats the name is not shown
    nextReading = `<div class="reading-ending"><strong>${esc(name)}</strong>${note && note !== name ? `<p>${esc(note)}</p>` : ""}</div>${otherOpening(r.id) || endingNext(story)}`;
  } else if (r.choices.length) {
    nextReading = ""; // the "Your choices" heading above already says it
  } else if (!nextEdges.length) {
    // The way back sits under the line, not a scroll away at the chapter's top.
    const beside = groupGoesOn ? [] : besideThis(r.id);
    nextReading = beside.length ? beside.map((n) => `<button class="next-chapter" data-chapter="${esc(n.doc)}" data-story="${esc(dossier.story.id)}"><span class="next-text"><small>${esc(T("与此同时", "Meanwhile"))}</small><span class="next-title">${esc(titleFor(n.doc))}</span></span><b aria-hidden="true">→</b></button>`).join("") : (groupGoesOn ? "" : `<span class="reading-complete">${esc(T("此后再无记载。", "Nothing further is recorded."))}</span>`)
      + otherOpening(r.id)
      + (trail.length > 1 ? `<button type="button" class="route-back">${esc(T("← 上一章", "← Previous chapter"))}</button>` : "");
  } else nextReading = "";
  let groupPanel = "";
  if (group) {
    const done = group.members.filter((m) => visitedChapters.has(m)).length;
    // Members the game gives one title ("Signs of Precursor Activity" ten times) take the story map's label, written to tell them
    // apart ("Signs: Kuur Homeworld"), as the continue cards do; those without one carry their own words where they part.
    // (a member titled like the open chapter is told apart from it too: two perspectives both called "Proxy Warmongering Revealed")
    const others = group.members.filter((m) => m !== r.id), labels = dossier.story.nodeLabels || {};
    const titles = new Map([r.id, ...others].map((m) => [m, titleFor(m)]));
    const labelled = new Set(others.filter((m) => labels[m] && [r.id, ...others].some((o) => o !== m && titles.get(o) === titles.get(m))));
    for (const m of labelled) titles.set(m, titleWith(labels[m], docMap.get(m)?.names));
    const hints = sameTitleHints([r.id, ...others.filter((m) => !labelled.has(m))]);
    groupPanel = `<div class="flow-investigations"><small>${esc(local(group.label))} · <span class="nw">${esc(T(`已读 ${done} / ${group.members.length}`, `${done} of ${group.members.length} read`))}${group.required ? esc(T(`，需要 ${group.required} 项`, ` · ${group.required} required`)) : ""}</span></small><p>${esc(local(group.note))}</p>${others.map((m) => `<button class="reading-next${visitedChapters.has(m) ? " visited" : ""}" data-chapter="${esc(m)}"><span>${esc(titles.get(m))}${hints.has(m) ? `<small class="reading-hint">${esc(hints.get(m))}</small>` : ""}</span><b>→</b></button>`).join("")}</div>`;
  }
  if ((chapter.dialogue?.states && dialogueState!=='end') || (chapter.dialogue?.steps && dialogueStep<chapter.dialogue.steps.length-1)) {
    const ended=chapter.dialogue?.exits?.includes(trail.at(-1)?.choice);
    nextReading=`<span class="reading-complete" data-dialogue-status>${ended?T('对话已结束','Conversation complete'):T('继续对话','Continue the conversation')}</span>`;
  }
  // Where each choice leads. A card the continuation below already offers is not repeated under the choice; and when every
  // choice leads to the very same outcomes (event-arkship-65: 22 pilots, one race), they are listed once, in the
  // continuation, instead of once per choice.
  const outgoingOf = (c) => (c.next.length ? c.next : r.next.filter((e) => !c.terminal || e.sourceKind !== "stage"));
  const continued = new Set(nextEdges.map((e) => e.target));
  const ownLists = new Map(r.choices.map((c) => [c, edgeLists(outgoingOf(c).filter((e) => !continued.has(e.target)))]));
  const first = r.choices.length > 1 ? listsSignature(ownLists.get(r.choices[0])) : "";
  const shared = first && r.choices.every((c) => listsSignature(ownLists.get(c)) === first) ? ownLists.get(r.choices[0]) : [];
  const responseFor = (c) => {
    const dialogue = (c.responses || []).map(text => `<p class="dialogue-reply">${paragraph(local(text))}</p>`).join('');
    const tooltips = (c.tooltips || []).map(text => `<p class="choice-tooltip">${paragraph(local(text))}</p>`).join('');
    const cards = shared.length ? "" : listButtons(ownLists.get(c));
    // A choice that ends the route (anomaly.5007's "Absolutely not"): after its reply the reader is told so and offered the
    // way on that a route's end offers, another way into this story or the next story of the shelf, not left at a reply with
    // nothing under it.
    const ends = !cards && !outgoingOf(c).length && !chapter.ending && !groupGoesOn && !nextReading.includes("data-dialogue-status");
    const tail = ends ? `<span class="reading-complete">${esc(T("此后再无记载。", "Nothing further is recorded."))}</span>${otherOpening(r.id) || endingNext(story)}` : "";
    if (cards || dialogue || tooltips) return dialogue + tooltips + cards + tail;
    if (nextReading.includes("data-dialogue-status")) return nextReading;
    // Nothing of its own to add: its continuation (or the ending) follows the choices.
    return tail;
  };
  // A condition is noted only when it can be named (describe returns "" otherwise). One that every option shares (or nearly
  // every one, in a list of 6+: at most one exception per four) is said once under the heading, not under each option: the
  // Shroud's 49 boons each said "Only when: earlier events". The exceptions are marked (always shown, or their own condition).
  // The same for a requirement ("Requires: …") that the options share. Every exception must be markable: an option with no
  // condition says "Always shown" / "Always available", one with another named condition says it, an unavailable one says so.
  // A condition without a readable name, or one the empire profile has already settled (UNNAMED), cannot be marked
  // truthfully: then the line says "Most of these …" and no option claims to be always shown.
  const UNNAMED = "\u0000", MARKED = "\u0002";
  const shareOf = (list) => {
    const count = new Map();
    for (const w of list) if (w && w !== MARKED && w !== UNNAMED) count.set(w, (count.get(w) || 0) + 1);
    const [text, k] = [...count].sort((a, b) => b[1] - a[1])[0] || ["", 0];
    const n = list.length;
    // (two in three sharing it is enough: pirate.1 printed one condition under 8 of its 11 options)
    return k >= 3 && (k === n || (n >= 6 && n - k <= k / 2)) ? { text, all: k === n, loose: list.includes(UNNAMED) } : { text: "", all: false, loose: false };
  };
  const whens = r.choices.map((c) => (!c.when ? "" : c.visible === null ? said(c.when) || UNNAMED : UNNAMED));
  const needs = r.choices.map((c) => (!c.allow ? "" : c.allowed === null ? said(c.allow) || UNNAMED : c.allowed === false ? MARKED : UNNAMED));
  const sharedWhen = shareOf(whens), sharedNeed = shareOf(needs);
  const sharedWhenNote = (sharedWhen.text ? `<small class="choice-condition choices-when">${esc(sharedWhen.all
    ? T(`以下选项均仅在以下情形出现：${sharedWhen.text}`, `All of these appear only when: ${sharedWhen.text}`)
    : sharedWhen.loose ? T(`以下选项大多仅在以下情形出现：${sharedWhen.text}`, `Most of these appear only when: ${sharedWhen.text}`)
    : T(`除标注外，以下选项均仅在以下情形出现：${sharedWhen.text}`, `Unless marked, these appear only when: ${sharedWhen.text}`))}</small>` : "")
    + (sharedNeed.text ? `<small class="choice-condition choices-when">${esc(sharedNeed.all
    ? T(`以下选项均需要：${sharedNeed.text}`, `All of these require: ${sharedNeed.text}`)
    : sharedNeed.loose ? T(`以下选项大多需要：${sharedNeed.text}`, `Most of these require: ${sharedNeed.text}`)
    : T(`除标注外，以下选项均需要：${sharedNeed.text}`, `Unless marked, these require: ${sharedNeed.text}`))}</small>` : "");
  // A condition that is one "unless …" stands as its own sentence ("Unless we already have …", not "Requires: unless …").
  // (Chinese: "以下情形除外：「…」", not "需要：并非「…」")
  const unless = (s) => (/^unless /.test(s) && !/ · /.test(s) ? "U" + s.slice(1) : /^并非「[^」]*」$/.test(s) ? "以下情形除外：" + s.slice(2) : "");
  const choiceNote = (c, i) => {
    const notes = [];
    const when = whens[i], need = needs[i];
    if (sharedWhen.text && !sharedWhen.loose && !when) notes.push(T("始终出现", "Always shown"));
    // (an exception says only what it adds to the shared condition: "not Storm Chasers", not "not Storm Chasers · (not both …)")
    else if (when && when !== UNNAMED && when !== sharedWhen.text) notes.push(unless(when) || T("仅在以下情形出现：", "Only when: ") + (sharedWhen.text ? [` · (${sharedWhen.text})`, ` · （${sharedWhen.text}）`, ` · ${sharedWhen.text}`].reduce((s, x) => (s.endsWith(x) ? s.slice(0, -x.length) : s), when) : when));
    if (c.allowed === false) notes.push(T("不可选", "Unavailable") + (said(c.allow) ? T("：", ": ") + said(c.allow) : ""));
    // (a requirement that only repeats the option's own condition says nothing more: "Only when: Synthetic Fertility · Requires:
    // Synthetic Fertility")
    else if (need && need === when) {}
    else if (sharedNeed.text && !sharedNeed.loose && !need) notes.push(T("始终可选", "Always available"));
    // (the game's own label may already say it: "探测范围内需要一艘…", "在我们打开一处星界裂隙之前需要…", "We need at least 20 Opinion …")
    else if (need && need !== UNNAMED && need !== MARKED && need !== sharedNeed.text) notes.push(unless(need) || (/^(需要|Requires\b|Must\b|(?:We|You) (?:need|must)\b)/i.test(need) || /\b(?:is|are) required\b/i.test(need) || /^[^，。：]{0,30}(需要|必须)/.test(need) ? need : T("需要：", "Requires: ") + need));
    // (a condition cut after its first alternatives says the whole of it on hover)
    const cut = (s, w) => s && w && /(?: …| 等)$/.test(s) ? said(w, { max: 99 }) : "";
    const whole = [cut(when, c.when), cut(need, c.allow)].filter(Boolean).join(T("；", "; "));
    // (notes of different kinds part with a semicolon: " · " inside a condition means "and", "Only when: not Robot empire · Unavailable")
    return notes.length ? `<small class="choice-condition"${whole ? ` title="${esc(whole)}"` : ""}>${esc(notes.join(T("；", "; ")))}</small>` : "";
  };
  const continuation = edgeButtons(nextEdges) + listButtons(shared);
  const body = renderBody(r, ctx);
  // (a section that only repeats the chapter's title, an astral rift's name, is not text: the Garden read "The Garden" twice)
  const intro = introTellings({ introKeys: chapter.introKeys, sections: r.sections });
  const introAt = intro ? Math.min(introIndex ?? intro.start, r.sections.length - 1) : 0;
  const sections = (intro ? [r.sections[introAt]] : r.sections).filter((t, i, a) => local(t) && local(t) !== local(r.title) && !r.texts.some((x) => local(x) === local(t)) && a.findIndex((v) => local(v) === local(t)) === i);
  const introCount = intro ? (lang === "zh" ? ["", "", "两", "三", "四", "五", "六", "七", "八", "九"][r.sections.length] || r.sections.length : ["", "", "two", "three", "four", "five", "six", "seven", "eight", "nine"][r.sections.length] || r.sections.length) : 0;
  const introTabs = intro ? `<div class="reading-tabs${intro.labels ? "" : " compact"}" role="group" aria-label="${esc(T(`${introCount}种说法之一`, `One of ${introCount} tellings`))}"><span class="reading-tabs-label" aria-hidden="true">${esc(T(`${introCount}种说法之一`, `One of ${introCount} tellings`))}</span>${r.sections.map((_, i) => `<button data-intro="${i}" aria-pressed="${i === introAt}"${intro.labels ? "" : ` aria-label="${esc(T(`第${i + 1}种说法`, `Telling ${i + 1}`))}"`}>${esc(intro.labels ? intro.labels[i] : String(i + 1))}</button>`).join("")}</div>` : "";
  // Reviewer commentary names engine ids and script lines: a closed, quiet <details> in the UI language (the label says what
  // it is, so the note's own "Review note:" prefix is dropped), engine ids in <code>.
  const reviewNote = (label, value, extra = "") =>
    `<details class="review-note${extra}"><summary>${esc(label)}</summary><p${value?.[lang] ? "" : ` lang="${lang === "en" ? "zh-CN" : "en"}"`}>${markIds(noteBody(local(value)), esc)}</p></details>`;
  const unreachable = chapter.unreachable ? reviewNote(T("编者注：原版脚本中无法自然触发", "Editor’s note: not reachable in the shipped game"), chapter.unreachable, " unreachable-note") : "";
  // (several notes on one chapter share one panel: two closed "Editor's note" lines in a row read as a slip)
  const noteList = (chapter.notes || []).map((n) => reviewNote(T("编者注", "Editor’s note"), n));
  const notes = unreachable + (noteList.length > 1 ? noteList[0].replace("</details>", "") + noteList.slice(1).map((h) => h.replace(/^[\s\S]*?<\/summary>/, "").replace("</details>", "")).join("") + "</details>" : noteList.join(""));
  // A situation's other texts are its mechanics: stage and approach names, difficulty levels, what each approach does. They join
  // the foot panels, so its story paragraph runs straight on; elsewhere a section is prose and stays in the text.
  const situation = chapter.kind === "situation";
  const isLabel = (t) => { const s = prose(local(t)).trim(); return s.length <= (lang === "zh" ? 24 : 48) && !/[.!?。！？…”"]$/.test(s); };
  const situationLabels = situation ? sections.filter(isLabel) : [], situationNotes = situation ? sections.filter((t) => !isLabel(t)) : [];
  const situationPanel = situation && sections.length ? `<details class="review-note situation-detail"><summary>${esc(T("阶段与应对", "Stages and approaches"))}</summary>${situationLabels.length ? `<p class="situation-labels">${situationLabels.map((t) => esc(prose(local(t)))).join(" · ")}</p>` : ""}${situationNotes.map((t) => `<p>${paragraph(local(t))}</p>`).join("")}</details>` : "";
  const alsoIn = (chapter.alsoIn || []).filter((id) => storyById.has(id));
  const alsoInHtml = alsoIn.length ? `<div class="also-in"><small>${esc(T("此篇章也出现在：", "This chapter also appears in:"))}</small>${alsoIn.map((id) => `<button data-open="${esc(id)}">${esc(storyName(storyById.get(id)))}</button>`).join("")}</div>` : "";
  const readingTabs = chapter.readings?.length > 1 ? (chapter.readings.length <= 5 ? `<div class="reading-tabs" role="group" aria-label="${esc(T("文明视角", "Perspective"))}">${chapter.readings.map((v, i) => `<button data-reading="${i}" aria-pressed="${i === readingIndex}">${esc(prose(local(v.label)))}</button>`).join("")}</div>` : `<label class="reading-picker"><span>${esc(T("视角", "Perspective"))}</span><select id="reading-select" aria-label="${esc(T("文明视角", "Perspective"))}">${chapter.readings.map((v, i) => `<option value="${i}" ${i === readingIndex ? "selected" : ""}>${esc(prose(local(v.label)))}</option>`).join("")}</select></label>`) : "";
  // Options that read alike (four leaders the game names, each "The leader personally" here) carry a quiet ordinal.
  const optionHtml = r.choices.map((c) => paragraph(local(c.label) || T("继续", "Continue")));
  const optionText = optionHtml.map((h) => h.replace(/<[^>]*>/g, "").trim());
  const nth = optionText.map((t, i) => (optionText.filter((u) => u === t).length > 1 ? optionText.slice(0, i + 1).filter((u) => u === t).length : 0));
  $("#reading-content").innerHTML =
    `${r.image ? `<div class="chapter-art${chapterChanged ? "" : " same-chapter"}"><img src="${asset(r.image)}"${/^art\//.test(r.image) ? ` srcset="${asset(r.image)} 1x, ${asset(r.image.replace(/^art\//, "art-hd/"))} 2x"` : ""} alt="" loading="lazy" decoding="async"/></div>` : ""}<article class="chapter-document" data-doc="${esc(r.id)}">${trail.length > 1 ? `<div class="reader-trail"><button id="reading-back">${esc(T("← 上一章", "← Previous chapter"))}</button>${fromChip()}<button id="reading-restart" class="reading-restart">${esc(T("重新开始", "Start over"))}</button></div>` : ""}${caption ? `<div class="chapter-eyebrow"><span>${esc(caption)}</span></div>` : ""}<h1 id="reader-title" tabindex="-1">${esc(titleWith(r.title, chapter?.names, lang, openSampler()) || (r.id === story.start && storyName(story)) || T("插曲", "Interlude"))}</h1>${profileSummary(/* [UI] other-language title as a quiet subtitle */ otherTitle(r.title) ? `<p class="reader-subtitle" lang="${lang === "zh" ? "en" : "zh-CN"}">${esc(otherTitle(r.title))}</p>` : "")}${readingTabs}${body.tabs}${introTabs}<div class="narrative">${body.html}${situation ? "" : sections.map((t) => `<section><p>${paragraph(local(t))}</p></section>`).join("")}</div><section class="choices">${r.choices.length ? `<div class="section-heading"><span>${esc(T("你的选择", "Your choices"))}</span><i></i></div>${sharedWhenNote}` : ""}${r.choices.map((c, i) => `<div class="choice${c.allowed === false ? " unavailable" : ""}"><button class="choice-button" data-choice="${i}" data-choice-source="${c.index}" aria-expanded="false"${c.allowed === false ? ' aria-disabled="true"' : ""}><span class="choice-symbol" aria-hidden="true">◇</span><span>${optionHtml[i]}${nth[i] ? `<small class="choice-nth">${esc(T(`（${nth[i]}）`, ` (${nth[i]})`))}</small>` : ""}</span><b aria-hidden="true">→</b></button>${choiceNote(c, i)}<div class="choice-response" aria-live="polite" hidden>${responseFor(c)}</div></div>`).join("")}</section>${continuation ? `<section class="continuation"><div class="section-heading"><span>${esc(T("故事继续", "The story continues"))}</span><i></i></div>${continuation}</section>` : ""}${groupPanel}${alsoInHtml}<div class="chapter-end">${nextReading}<button class="chapter-directory-link">${esc(T("剧情脉络", "Story map"))}</button></div>${situationPanel}${notes}</article>`; // reviewer notes join the foot panels: the text runs straight into its choices
  for (const p of $("#reading-content").querySelectorAll(".narrative p"))
    if (/^[“‘]/.test(p.textContent) && !p.firstElementChild?.matches(".lead-line")) p.classList.add("q-open");
  showSpecimenLinks(r.id);
  showEffects(story, r.id, r.choices);
  const remembered=trail.at(-1);
  if(remembered?.chapter===chapter.id && remembered.reading===readingIndex && remembered.choice!==undefined){
    const index=r.choices.findIndex(option=>option.key===remembered.choice);
    const button=document.querySelector(`[data-choice="${index}"]`);
    if(button){button.setAttribute('aria-expanded','true');button.parentElement.querySelector('.choice-response').hidden=false;button.closest('.choice').classList.add('chosen');}
  }
  if(dossier.summary){
    const notesBox=document.createElement('details');
    notesBox.className='story-summary';
    const heading=document.createElement('summary');
    heading.textContent=T('故事导读（含剧透）','Reading guide · Spoilers');
    const download=document.createElement('a');
    download.href=asset(dossier.summary.path); download.download='';
    download.textContent=T('下载 Markdown','Download Markdown');
    const text=guideElement(dossier.summary.text,lang,{show:T('显示英文','Show Chinese'),hide:T('仅显示中文','English only'),only:T('这份导读只有英文。','This guide is written in Chinese only.')});
    notesBox.append(heading,download,text);
    notesBox.addEventListener('toggle',()=>{if(notesBox.open&&!notesBox.dataset.linked){notesBox.dataset.linked='1';linkGuideDocs(text,story,dossier.chapters);}});
    $('.chapter-document').append(notesBox);
    // (the page's language switched with the guide open: it stays open, in the view it was in, so the reader keeps the place)
    if (guideState) {
      if (guideState.all && text.dataset.show !== "all") text.querySelector(".md-lang-toggle")?.click();
      if (guideState.open) notesBox.open = true;
    }
  }
  guideState = null;
  $("#chapter-list").innerHTML = story.tree ? '' :
    `<div class="contents-title"><span>${esc(T("剧情脉络", "Story map"))}</span><button id="contents-close" aria-label="${esc(T("关闭剧情脉络", "Close story map"))}">×</button></div>` +
    storyMap(story, readable, r.id, visitedChapters, lang, mapProse, trail);
  $("#chapter-list").hidden = true;
  for (const [index,choice] of r.choices.entries()) {
    if (!choice.labelVariants?.length) continue;
    const button=document.querySelector(`[data-choice="${index}"]`);
    const label=document.createElement('label');
    label.className='reading-picker';
    label.innerHTML=`<span>${esc(T('回应视角','Response perspective'))}</span><select aria-label="${esc(T('回应视角','Response perspective'))}">${choice.labelVariants.map((variant,i)=>`<option value="${i}">${esc(local(variant.profile))}</option>`).join('')}</select>`;
    button.before(label);
    label.querySelector('select').onchange=e=>{
      button.children[1].innerHTML=paragraph(local(choice.labelVariants[Number(e.target.value)].label));
    };
  }
  if(chapter.dialogue?.responseProfiles){
    const picker=document.createElement('label');picker.className='reading-picker';
    const profileLabel=local(chapter.dialogue.profileLabel)||T('对话物种','Dialogue species');
    picker.innerHTML=`<span>${esc(profileLabel)}</span><select aria-label="${esc(profileLabel)}">${chapter.dialogue.responseProfiles.map((profile,i)=>`<option value="${i}" ${i===dialogueProfile?'selected':''}>${esc(local(profile.label))}</option>`).join('')}</select>`;
    document.querySelector('.narrative').before(picker);
    // The note repeats the select's own word; it is only worth its line when that word is too long for the select to show.
    const chosenLabel=local(chapter.dialogue.responseProfiles[dialogueProfile].label);
    if(chapter.dialogue.profileLabel && chosenLabel.length>(lang==='zh'?18:36)){
      const contextNote=document.createElement('p');contextNote.className='dialogue-context-note';
      contextNote.textContent=chosenLabel;
      picker.after(contextNote);
    }
    picker.querySelector('select').onchange=event=>{
      dialogueProfile=Number(event.target.value);dialogueState='start';dialogueHistory=[];
      if(trail.at(-1)?.chapter===chapter.id){delete trail.at(-1).choice;delete trail.at(-1).reading;}
      renderChapter(true);document.querySelector('.reading-picker select')?.focus({preventScroll:true});
    };
  }
  // When the reader opens, the map stays hidden until the extracted card settles (90 ms delay + 460 ms motion);
  // building it once the card rests keeps both the click frame and the extraction animation free of map work.
  // Chapter changes update it in the next idle period, so the new text and the map's relayout do not share a frame.
  const updateFlow = () => flowSurface.update(story, readable, r.id, visitedChapters, lang, mapProse, trail);
  const freshOpen = openingReader;
  const ticket = readerTicket;
  const later = (f) => () => { if (ticket === readerTicket) f(); };
  if (prewarming) {} // the invisible warm-up render (prewarmReader) leaves the map alone
  else if (reduced() || !story.tree) updateFlow();
  else if (openingReader) {
    // The tree is computed in an idle moment of the opening animation, so the map's own frame only lays it out.
    (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(later(() => flowSurface.prepare(story, readable)), { timeout: 450 });
    const mapFonts = loadFontsWithin(mapFontParts(story, readable, lang), 600); // requested now, awaited when the map is built
    // The map fills in slices (FlowSurface.fillNodes) instead of one 60–100 ms frame.
    const openFlow = () => flowSurface.update(story, readable, r.id, visitedChapters, lang, mapProse, trail, undefined, { progressive: true });
    setTimeout(later(() => mapFonts.then(later(openFlow))), 600);
  }
  else (window.requestIdleCallback || ((f) => setTimeout(f, 50)))(later(updateFlow), { timeout: 250 });
  // Continue-card pictures are full event art scaled down: decoding them on the opening or chapter-change frames cost
  // 20–40 ms (A/B, verification/round4/perf/story-chrome-ab-*.json), so they arrive once the text and map have settled.
  if (!prewarming)
    setTimeout(later(() => (window.requestIdleCallback || ((f) => setTimeout(f, 50)))(later(() => {
      for (const img of document.querySelectorAll(".chapter-document .next-art[data-src]")) {
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
      }
    }), { timeout: 1500 })), freshOpen ? 1100 : 350);
  openingReader = false;
  for (const small of document.querySelectorAll(".chapter-document .next-of")) {
    const button = small.closest("[data-story]");
    loadStory(button.dataset.story).then((data) => later(() => {
      const c = data?.chapters?.find((x) => x.id === small.dataset.of), name = c && titleWith(c.title, c.names);
      if (name && name !== button.querySelector(".next-title")?.textContent) { small.textContent = name; small.hidden = false; }
    })()).catch(() => {});
  }
  if(chapter.dialogue?.textProfiles){
    const picker=document.createElement('label');picker.className='reading-picker';
    picker.innerHTML=`<span>${esc(T('此前的经历','Earlier events'))}</span><select aria-label="${esc(T('此前的经历','Earlier events'))}">${chapter.dialogue.textProfiles.map((profile,i)=>`<option value="${i}" ${i===dialogueTextProfile?'selected':''}>${esc(local(profile.label))}</option>`).join('')}</select>`;
    document.querySelector('.narrative').before(picker);
    picker.querySelector('select').onchange=event=>{dialogueTextProfile=Number(event.target.value);renderChapter(true);};
  }
  $("#chapter-toggle").setAttribute("aria-expanded", String(Boolean(story.tree && $("#flow-surface").classList.contains('mobile-open'))));
  const targetScroll = preservePosition ? Math.max(0, scrollPosition) : 0;
  if (targetScroll !== panelScroll || preservePosition)
    requestAnimationFrame(() => {
      $(".reader-panel").scrollTop = targetScroll;
    });
  if (searchMarks && !prewarming) setTimeout(later(() => markSearch(story.id, r.id)), freshOpen ? 650 : 60);
  if (mapPending && !prewarming) {
    mapPending = false;
    if (history.state?.map && story.tree) setTimeout(later(() => flowSurface.show(true)), freshOpen ? 700 : 0);
  }
  for (const button of document.querySelectorAll("[data-reading]"))
    button.onclick = () => {
      readingIndex = Number(button.dataset.reading);
      if(trail.at(-1)?.chapter===chapter.id){delete trail.at(-1).choice;delete trail.at(-1).reading;}
      renderChapter(true);
      document
        .querySelector(`[data-reading="${readingIndex}"]`)
        ?.focus({ preventScroll: true });
    };
  // Picking a text remembers what its condition implies, which may hide the others; a condition that implies nothing (several
  // alternatives, an unnamed flag) hides none. Either way the text the reader picked is the one that opens.
  const pickPassage = (i) => {
    const picked = resolveBody(chapter, readingContext())[i];
    if (picked?.when) adopt(picked.when);
    const after = resolveBody(chapter, readingContext());
    const words = (p) => JSON.stringify([p.when, p.paragraphs.map((x) => x.parts.map((y) => y.text))]);
    const at = picked ? after.findIndex((p) => words(p) === words(picked)) : -1;
    passageIndex = Math.max(0, at >= 0 ? at : after.findIndex((p) => JSON.stringify(p.when) === JSON.stringify(picked?.when)));
    renderChapter(true);
  };
  for (const button of document.querySelectorAll("[data-intro]"))
    button.onclick = () => {
      introIndex = Number(button.dataset.intro);
      renderChapter(true);
      document.querySelector(`[data-intro="${introIndex}"]`)?.focus({ preventScroll: true });
    };
  for (const button of document.querySelectorAll("[data-passage]"))
    button.onclick = () => {
      pickPassage(Number(button.dataset.passage));
      (document.querySelector('[data-passage][aria-pressed="true"]') || document.querySelector("[data-passage]"))?.focus({ preventScroll: true });
    };
  if ($("#passage-select"))
    $("#passage-select").onchange = (e) => {
      pickPassage(Number(e.target.value));
      $("#passage-select")?.focus({ preventScroll: true });
    };
  if ($("#reading-select"))
    $("#reading-select").onchange = (e) => {
      readingIndex = Number(e.target.value);
      if(trail.at(-1)?.chapter===chapter.id){delete trail.at(-1).choice;delete trail.at(-1).reading;}
      renderChapter(true);
      $("#reading-select")?.focus({ preventScroll: true });
    };
  if (prewarming) return;
  if (chapterChanged) $("#reader-title").focus({ preventScroll: true });
  // A reader opened from the archive gets its own history entry, so the browser's Back closes it (closeReader steps
  // back over it); one opened by a #story= / #record= link already has the link's entry. Chapters replace it.
  const address = `#story=${encodeURIComponent(story.id)}&chapter=${encodeURIComponent(r.id)}`;
  if (freshOpen && !/^#(story|record)=/.test(location.hash)) history.pushState({ reader: 1 }, "", address);
  else history.replaceState(history.state, "", address);
  document.title = storyName(story) + " · Stellaris Tales";
  if (!reduced() && chapterChanged)
    $(".chapter-document").animate(
      [
        { opacity: 0, transform: "translateY(4px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" },
    );
}
// The phone's full-screen story map is a layer of its own with a history entry: Back (the system gesture) and Escape close
// the map before the reader, and a chapter picked on it opens once the map has closed.
let mapAfter = null;
const mapOpen = () => $("#flow-surface").classList.contains("mobile-open");
function closeMap(then) {
  if (mapOpen()) flowSurface.show(false);
  if (history.state?.map) {
    mapAfter = then || (() => {});
    history.back();
  } else then?.();
}
window.addEventListener("popstate", () => {
  if (mapAfter) {
    const then = mapAfter;
    mapAfter = null;
    return then();
  }
  if (!history.state?.map && mapOpen()) flowSurface.show(false);
  // Back (or Forward) onto the map's entry, left with the map open (a museum link from it): the map comes back, so no Back
  // press is spent on an entry that shows nothing new. A reader still opening shows it once its chapter is drawn.
  else if (history.state?.map && !mapOpen()) {
    if (dossier?.story.tree && document.body.classList.contains("reader-open")) flowSurface.show(true);
    else mapPending = true;
  }
});
let mapPending = false;
function toggleContents(force) {
  if (dossier?.story.tree) {
    if (!(force ?? !mapOpen())) return closeMap();
    flowSurface.show(true);
    if (matchMedia("(max-width: 700px)").matches && !history.state?.map) history.pushState({ map: 1 }, "", location.href);
    return;
  }
  const open = force ?? $("#chapter-list").hidden;
  $("#chapter-list").hidden = !open;
  $("#chapter-toggle").setAttribute("aria-expanded", String(open));
  if (open) $("#chapter-list .active")?.scrollIntoView({ block: "nearest" });
}
$("#chapter-toggle").onclick = () => toggleContents();
function switchLanguage() {
  const guide = $(".chapter-document .story-summary");
  guideState = guide ? { open: guide.open, all: guide.querySelector(".md-guide")?.dataset.show === "all" } : null;
  lang = lang === "zh" ? "en" : "zh";
  remember("st-language", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  applyMotion();
  renderChrome();
  if (selected)
    showSelection(
      selected,
      selectedColumn,
      columns[selectedColumn].stories.indexOf(selected),
    );
  if (chapter) renderChapter(true);
  renderContinue();
  renderSearch();
  document.dispatchEvent(new CustomEvent("st-language", { detail: lang }));
}
$("#language").onclick = switchLanguage;
$("#reader-language").onclick = switchLanguage;
function renderChrome() {
  // [UI] Static chrome comes from src/i18n.js (data-i18n attributes in index.html).
  setLanguage(lang);
  applyStaticText();
  applyMotion(); // the static text above resets the motion button's label
  if (!columns.length) return;
  // Catalogue bar: index, localized category name and its story count.
  $("#categories").innerHTML = CATEGORIES.map(
    (_, i) =>
      `<button type="button" data-category="${i}" class="${i === selectedColumn ? "active" : ""}" aria-pressed="${i === selectedColumn}"><span>${esc(t(`cat.${CATEGORIES[i][0]}`))}<em>${esc(t("catalogue.count", { n: columns[i].stories.length }))}</em></span></button>`,
  ).join("") +
    `<button type="button" id="museum-open" class="catalogue-museum" aria-label="${esc(t("header.museumLabel"))}"><span aria-hidden="true">◇</span><span>${esc(t("header.museum"))}</span></button>`;
  railEdges();
}
// Full-text search (src/search.js): story bodies, choices, names, effects and specimens. The index loads on the first
// open of the dialog; if it cannot load, the dialog falls back to the title/excerpt filter below.
function storyRowHtml(s, chip = "", extra = "") {
  const column = CATEGORIES.findIndex((c) => c[0] === s.category);
  return `<button class="search-story" data-open="${esc(s.id)}">${s.image ? `<img src="${asset(s.image)}" alt="" loading="lazy"/>` : '<span class="search-no-art">✧</span>'}<span><b>${esc(storyName(s))}</b><small>${chip}${esc(T(`${s.chapters}篇`, `${s.chapters} ${s.chapters === 1 ? "chapter" : "chapters"}`))}\u00a0· ${esc(column >= 0 ? categoryName(column) : T("银河故事", "Galactic story"))}${extra}</small></span><i>↗</i></button>`;
}
// A chapter opened from a search result marks the words the result showed, once, and brings the first visible one into
// view (words in a reply that is still closed stay marked for when it opens).
let searchMarks = null;
function markSearch(storyId, docId) {
  const want = searchMarks, root = document.querySelector(".chapter-document");
  if (!want || !root || want.story !== storyId || want.chapter !== docId) return;
  searchMarks = null;
  const re = new RegExp(want.words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "gi");
  const skip = "mark, select, summary, .story-summary, .fx, .review-note, .reader-trail";
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const nodes = [];
  for (let n; (n = walker.nextNode()); ) if (n.nodeValue.match(re)) nodes.push(n);
  for (const node of nodes) {
    const text = node.nodeValue, frag = document.createDocumentFragment();
    let at = 0;
    for (const m of text.matchAll(re)) {
      const mark = document.createElement("mark");
      mark.className = "search-mark";
      mark.textContent = m[0];
      frag.append(text.slice(at, m.index), mark);
      at = m.index + m[0].length;
    }
    frag.append(text.slice(at));
    node.replaceWith(frag);
  }
  // (a match in the text before one in the title: the title is in view anyway)
  const marks = [...root.querySelectorAll("mark.search-mark")].filter((m) => m.getClientRects().length);
  const first = marks.find((m) => !m.closest("h1")) || marks[0];
  first?.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
}
// The pager only shows when there is more than one page of results.
function pager(page, pages) {
  $(".search-pager").hidden = pages <= 1;
  $("#search-page").textContent = `${page + 1} / ${pages}`;
  $("#search-previous").disabled = page === 0;
  $("#search-next").disabled = page >= pages - 1;
}
const fullSearch = createSearch({
  base: "", getLang: () => lang, T, esc, prose, proseWith, fetchJson: json, asset,
  fetchBytes: async (p) => {
    const r = await fetch(asset(p));
    if (!r.ok) throw new Error("search shard");
    return new Uint8Array(await r.arrayBuffer());
  },
  getStories: () => stories, storyTitle: (s) => storyName(s), storyRow: storyRowHtml,
});
let searchSeq = 0, searchFallback = false;
async function renderFullSearch() {
  const seq = ++searchSeq;
  $("#search-count").textContent = T("搜索中……", "Searching…");
  let r;
  try {
    r = await fullSearch.search(searchText, searchPage);
  } catch {
    if (seq !== searchSeq) return;
    searchFallback = true;
    return renderSearch();
  }
  if (seq !== searchSeq) return;
  searchPage = r.page;
  $("#search-count").textContent = r.total ? r.countText(r.total) : ""; // "· 相近结果 / Close matches" for typo-tolerant results
  $("#search-results").innerHTML = r.html || `<p class="empty">${esc(T("没有匹配结果。", "No matches."))}</p>`;
  pager(r.page, r.pages);
  const shown = $("#search-results").children.length;
  await r.enrich($("#search-results"));
  if (seq !== searchSeq) return;
  const dropped = shown - $("#search-results").children.length;
  if (dropped > 0) $("#search-count").textContent = r.total - dropped ? r.countText(r.total - dropped) : "";
  if (!$("#search-results").children.length) $("#search-results").innerHTML = `<p class="empty">${esc(T("没有匹配结果。", "No matches."))}</p>`;
}
function renderSearch() {
  if (!stories.length) return;
  if (searchText.trim() && !searchFallback) return renderFullSearch();
  searchSeq++;
  const words =searchText.toLowerCase().trim().split(/\s+/).filter(Boolean),
    filtered = stories.filter(
      (s) =>
        s.visible &&
        words.every((w) =>
          `${s.title.zh} ${s.title.en} ${s.excerpt.zh} ${s.excerpt.en}`
            .toLowerCase()
            .includes(w),
        ),
    );
  const pages = Math.max(1, Math.ceil(filtered.length / 20));
  searchPage = Math.min(searchPage, pages - 1);
  $("#search-count").textContent = filtered.length ? T(`${filtered.length} 个故事`, `${filtered.length} ${filtered.length === 1 ? "story" : "stories"}`) : "";
  $("#search-results").innerHTML =
    filtered
      .slice(searchPage * 20, searchPage * 20 + 20)
      .map(
        (s) => {
          const column = CATEGORIES.findIndex((c) => c[0] === s.category);
          return `<button class="search-story" data-open="${esc(s.id)}">${s.image ? `<img src="${asset(s.image)}" alt="" loading="lazy"/>` : '<span class="search-no-art">✧</span>'}<span><b>${esc(storyName(s))}</b><small>${esc(T(`${s.chapters}篇`, `${s.chapters} ${s.chapters === 1 ? "chapter" : "chapters"}`))}\u00a0· ${esc(column >= 0 ? categoryName(column) : T("银河故事", "Galactic story"))}</small></span><i>↗</i></button>`;
        },
      )
      .join("") || `<p class="empty">${esc(T("没有匹配结果。", "No matches."))}</p>`;
  pager(searchPage, pages);
}
$("#search-open").onclick = () => {
  fullSearch.preload();
  loadNames(); // snippets word save-dependent names like the reader
  renderSearch();
  $("#search-dialog").showModal();
  $("#search-input").focus();
};
$("#search-close").onclick = () => $("#search-dialog").close();
// Keys in the dialog: Enter opens the first result; Up / Down walk the results (Up from the first returns to the field).
$("#search-dialog").addEventListener("keydown", (e) => {
  // (Escape leaves search at once: the search field's own first Escape only cleared the words)
  if (e.key === "Escape" && !e.isComposing && e.target === $("#search-input") && e.target.value) { e.preventDefault(); $("#search-dialog").close(); return; }
  if (e.isComposing || !["Enter", "ArrowDown", "ArrowUp"].includes(e.key)) return;
  const rows = [...$("#search-results").querySelectorAll(".search-story")];
  const at = rows.indexOf(document.activeElement), field = e.target === $("#search-input");
  if (e.key === "Enter" && field) {
    e.preventDefault();
    clearTimeout(renderSearch.timer);
    rows[0]?.click();
  } else if (e.key === "ArrowDown" && (field || at >= 0) && rows[at + 1]) {
    e.preventDefault();
    rows[at + 1].focus();
  } else if (e.key === "ArrowUp" && at >= 0) {
    e.preventDefault();
    (rows[at - 1] || $("#search-input")).focus();
  }
});
$("#search-input").oninput = (e) => {
  searchText = e.target.value;
  searchPage = 0;
  clearTimeout(renderSearch.timer);
  renderSearch.timer = setTimeout(renderSearch, 60);
};
$("#search-previous").onclick = () => {
  searchPage--;
  renderSearch();
};
$("#search-next").onclick = () => {
  searchPage++;
  renderSearch();
};
document.addEventListener("click", (e) => {
  const category = e.target.closest("[data-category]");
  if (category) {
    const n = Number(category.dataset.category);
    if (scene) scene.selectCategory(n);
    else showSelection(columns[n].stories[0], n, 0);
    return;
  }
  const hit = e.target.closest("[data-hash]");
  if (hit) {
    // Full-text search result: an exact chapter (#story=…&chapter=…) or a museum exhibit (#museum=…).
    const q = new URLSearchParams(hit.dataset.hash.slice(1));
    const words = [...new Set([...hit.querySelectorAll(".hit-snip mark")].map((m) => m.textContent.trim()).filter(Boolean))];
    searchMarks = q.has("story") && words.length ? { story: q.get("story"), chapter: q.get("chapter"), words } : null;
    $("#search-dialog").close();
    if (location.hash === hit.dataset.hash) parseHash();
    else location.hash = hit.dataset.hash;
    return;
  }
  const open = e.target.closest("[data-open]");
  if (open) {
    $("#search-dialog").close();
    openStory(open.dataset.open);
    return;
  }
  // (and when the reader goes back to the text: a press on the story outside the panel folds it, the text stays where it is)
  if (profileOpen && e.target.closest(".chapter-document") && !e.target.closest(".profile-panel, .reader-meta, .reading-context")) {
    profileOpen = false;
    $("#profile-panel")?.remove();
    document.querySelector("[data-profile-open]")?.setAttribute("aria-expanded", "false");
    document.querySelector("[data-profile-open]")?.removeAttribute("aria-controls");
  }
  if (e.target.closest("[data-profile-open]")) {
    profileOpen = !profileOpen;
    if (profileOpen && !profileOptions) loadProfileOptions().then(() => renderChapter(true));
    renderChapter(true);
    document.querySelector("[data-profile-open]")?.focus({ preventScroll: true });
    return;
  }
  if (e.target.closest("[data-profile-reset]")) {
    profile = {}; assumptions = {};
    remember("st-profile", "{}");
    renderChapter(true);
    return;
  }
  const adoptButton = e.target.closest("[data-adopt]");
  if (adoptButton) {
    adopt(JSON.parse(adoptButton.dataset.adopt));
    renderChapter(true);
    return;
  }
  const next = e.target.closest("[data-chapter]");
  if (next) {
    const go = () => goChapter(next.dataset.chapter, next.dataset.story, false, next.dataset.sets?.split(" "));
    if (next.closest("#flow-surface") && mapOpen()) closeMap(go);
    else go();
    return;
  }
  if (e.target.closest("#flow-surface [data-flow-close]")) closeMap(); // the map has closed itself; its entry goes too
  const choice = e.target.closest("[data-choice]");
  if (choice) {
    if (choice.getAttribute("aria-disabled") === "true") return;
    if(chapter.dialogue?.states && dialogueState!=='end'){
      const index=Number(choice.dataset.choiceSource);
      const key=chapter.choices[index].key;
      if(!chapter.dialogue.exits?.includes(key)){
      if(!dialogueHistory.includes(index))dialogueHistory.push(index);
      const targetState=chapter.dialogue.transitions[key]||dialogueState;
      const stateOrder=chapter.dialogue.stateOrder;
      if(!stateOrder || stateOrder.indexOf(targetState)>stateOrder.indexOf(dialogueState))dialogueState=targetState;
      renderChapter(true);
      document.querySelector('.choice-button')?.focus({preventScroll:true});
      return;
      }
    }
    if (chapter.dialogue?.steps && dialogueStep<chapter.dialogue.steps.length-1) {
      dialogueStep++;
      renderChapter(true);
      document.querySelector('.choice-button')?.focus({preventScroll:true});
      return;
    }
    const panel = choice.parentElement.querySelector(".choice-response"),
      open = panel.hidden;
    const step=trail.at(-1);
    const source=chapter.choices[Number(choice.dataset.choiceSource)];
    if(step?.chapter===chapter.id){
      if(open){step.choice=source.key;step.choiceIndex=Number(choice.dataset.choiceSource);step.reading=readingIndex;}
      else if(step.choice===source.key){delete step.choice;delete step.choiceIndex;delete step.reading;}
      persist();
    }
    if(open)for(const other of document.querySelectorAll('.choice-button')){
      if(other===choice)continue;
      other.setAttribute('aria-expanded','false');
      other.parentElement.querySelector('.choice-response').hidden=true;
      other.closest('.choice').classList.remove('chosen');
    }
    panel.hidden = !open;
    choice.setAttribute("aria-expanded", String(open));
    choice.closest(".choice").classList.toggle("chosen", open);
    // An opened reply that would end under the player (a phone) comes up into view, its option still on screen.
    if (open) requestAnimationFrame(() => {
      // (a choice with no reply of its own leads on through the cards below it: they come into view, marked for a moment)
      // (also when all it holds is its gameplay effects: the story itself goes on below)
      const own = [...panel.childNodes].filter((n) => !(n.nodeType === 1 && n.matches("details.fx")) && n.textContent.trim());
      const goesOn = !own.length && document.querySelector(".chapter-document .continuation");
      if (goesOn) {
        goesOn.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" });
        goesOn.classList.remove("led"); void goesOn.offsetWidth; goesOn.classList.add("led");
        return;
      }
      const box = panel.getBoundingClientRect(), limit = ($("#music-player")?.getBoundingClientRect().top || innerHeight) - 16;
      const by = Math.min(box.bottom - limit, choice.getBoundingClientRect().top - 72);
      if (by > 0) $(".reader-panel").scrollBy({ top: by, behavior: reduced() ? "auto" : "smooth" });
    });
    const ended=open && chapter.dialogue?.exits?.includes(source.key);
    for(const dialogueStatus of document.querySelectorAll('[data-dialogue-status]'))dialogueStatus.textContent=ended?T('对话已结束','Conversation complete'):T('继续对话','Continue the conversation');
    flowSurface.update(dossier.story, dossier.chapters, chapter.id, visitedChapters, lang, mapProse, trail);
    return;
  }
  if (e.target.closest("#reading-back, #from-story, .route-back") && trail.length > 1) {
    trail.pop();
    const step = trail.at(-1);
    goChapter(step.chapter, step.story, true);
  }
  if (e.target.closest("#reading-restart") && trail.length > 1) {
    const first = trail[0];
    restartProgress();
    openStory(first.story, first.chapter);
    return;
  }
  if (e.target.closest(".chapter-directory-link")) toggleContents(true);
  if (e.target.closest("#contents-close")) toggleContents(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!$("#playlist").hidden) {
      $("#playlist").hidden = true;
      $("#playlist-toggle").setAttribute("aria-expanded", "false");
    } else if (mapOpen() && !$("#reader").hidden && !$("#search-dialog").open) closeMap();
    else if (!$("#reader").hidden && !$("#reader").classList.contains("prewarm") && !$("#search-dialog").open) closeReader();
    else if (!$("#search-dialog").open) {
      // Before the archive has loaded, the story address is still waiting to be opened by start-up: drop it.
      if (!stories.length && /^#(story|record)=/.test(location.hash)) history.replaceState(null, "", "#");
      cancelOpening();
    }
  }
  if (
    e.key === "/" &&
    !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
  ) {
    e.preventDefault();
    $("#search-open").click();
  }
  // On the archive with nothing focused (after closing a story, or a click on the wall's margin), the arrows browse as they do
  // on the focused wall (left / right: shelves, up / down: stories) and Enter opens the story shown.
  // (also from the selection's own buttons, where focus returns when a story closes: arrows do nothing there by default)
  const idle = document.activeElement === document.body || !document.activeElement;
  const browsing = !document.body.classList.contains("reader-open") && !document.body.classList.contains("museum-open") &&
    !document.querySelector("dialog[open]") && $("#playlist").hidden && (idle || document.activeElement.closest("#archive-hud")) && selected;
  if (browsing && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const keys = { ArrowLeft: ["lane", -1], ArrowRight: ["lane", 1], ArrowUp: ["row", -1], ArrowDown: ["row", 1] };
    if (keys[e.key]) {
      e.preventDefault();
      navigate(...keys[e.key]);
    } else if (e.key === "Enter" && idle) {
      e.preventDefault();
      openStory(selected.id);
    }
  }
  // 1–9 pick the n-th visible choice or continue card while reading (not in fields, the map, search or the museum).
  if (/^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && !e.isComposing && readingKeys(e.target)) {
    const action = readerActions()[Number(e.key) - 1];
    if (action) {
      e.preventDefault();
      action.focus({ preventScroll: true });
      action.click();
    }
  }
});
const readingKeys = (target) =>
  !$("#reader").hidden && !$("#reader").classList.contains("prewarm") && !$("#search-dialog").open &&
  !document.body.classList.contains("museum-open") && !target.closest?.("input, textarea, select, [contenteditable], .flow-viewport, #playlist");
const ACTIONS = ".choice-button:not([aria-disabled=true]), .next-chapter, .reading-next";
const readerActions = () =>
  [...document.querySelectorAll(`.chapter-document :is(${ACTIONS})`)].filter((b) => b.offsetParent && !b.closest(".story-summary"));
// The key of a card shows on hover / keyboard focus (CSS: fine pointers only).
for (const type of ["pointerover", "focusin"])
  document.addEventListener(type, (e) => {
    const b = e.target.closest?.(`.chapter-document :is(${ACTIONS})`);
    if (!b) return;
    const n = readerActions().indexOf(b) + 1;
    if (n >= 1 && n <= 9) b.dataset.key = n;
    else delete b.dataset.key;
  });
// Documents that award a Grand Archive specimen link to its exhibit (museum/by-doc.json, written by
// scripts/extract-specimens.py; loaded once, on the first chapter that is rendered).
let specimenMap = null;
function showSpecimenLinks(docId) {
  const add = () => {
    const entry = specimenMap?.[docId];
    const article = document.querySelector(`.chapter-document[data-doc="${CSS.escape(docId)}"]`);
    if (!entry || !article || article.querySelector(".specimen-links")) return;
    const box = document.createElement("aside");
    box.className = "specimen-links";
    box.innerHTML = `<small>${esc(T("博物天枢 · 本篇所得标本", "Grand Archive · specimens from this chapter"))}</small>` +
      entry.specimens.map((key) => {
        const [zh, en] = (entry.names[key] || "|").split("|");
        return `<a href="#museum=${encodeURIComponent(key)}"><img src="${asset(`museum/img/${key}.webp`)}" alt="" width="36" height="36" loading="lazy">${esc(lang === "en" ? en || zh : zh || en)}</a>`;
      }).join("");
    let at = article.querySelector(".chapter-end"); // below the chapter's end and its effects (showEffects)
    while (at?.nextElementSibling?.matches(".fx")) at = at.nextElementSibling;
    at ? at.after(box) : article.append(box);
  };
  if (specimenMap) return add();
  json("museum/by-doc.json").then((m) => { specimenMap = m; add(); }).catch(() => { specimenMap = {}; });
}
// Gameplay effects (public/effects/<story>.json, scripts/compile-effects.py, docs/EFFECTS.md): loaded per story and
// shown in collapsed panels — under each choice's outcome, at the end of the document, and the origin's starting
// effects on an origin's first document. Labels pass through prose() so save-dependent names read naturally.
const effectsCache = new Map();
function storyEffects(id) {
  if (!effectsCache.has(id)) {
    effectsCache.set(id, json(`effects/${id}.json`).catch(() => ({})));
    if (effectsCache.size > 6) effectsCache.delete(effectsCache.keys().next().value);
  }
  return effectsCache.get(id);
}
async function showEffects(story, docId, choices) {
  const data = await storyEffects(story.id);
  const article = document.querySelector(".chapter-document");
  if (!article || article.dataset.doc !== docId || article.querySelector(".fx")) return;
  const opts = { lang, T, esc: (s) => esc(prose(String(s ?? ""))) };
  const entry = data.docs?.[docId] || {};
  for (const button of article.querySelectorAll("[data-choice]")) {
    // (a game tooltip the reply above has just said is not said again in its effects: "竞技场中的战斗即将开始。" twice)
    const choice = choices[Number(button.dataset.choice)];
    const effects = withoutSaid(entry.choices?.[choice?.index], (choice?.tooltips || []).map(local));
    const html = effects?.length ? renderEffects(effects, opts) : "";
    const target = button.parentElement.querySelector(".choice-response");
    if (html && target) target.insertAdjacentHTML("beforeend", html);
  }
  let block = "";
  if (data.origin && docId === story.start) block += renderEffects(data.origin, { ...opts, title: T("起源 · 开局效果", "Origin · starting effects") });
  if (entry.doc) block += renderEffects(entry.doc, opts);
  if (!block) return;
  // The chapter's end (an ending and its next story, a route's last line, a conversation's status) follows the choices
  // directly; the effects join the panels below it.
  const end = article.querySelector(".chapter-end");
  end ? end.insertAdjacentHTML("afterend", block) : article.insertAdjacentHTML("beforeend", block);
  bindEffects(article);
}
// On the first chapter after crossing into another story: "From <that story>" beside Back, stepping back like it.
function fromChip() {
  const prev = trail.length > 1 && trail.at(-2).story !== trail.at(-1).story ? storyById.get(trail.at(-2).story) : null;
  if (!prev) return "";
  const title = storyName(prev);
  return `<button class="from-chip" id="from-story" type="button" title="${esc(title)}">${esc(T(`来自《${title}》`, `From “${title}”`))}</button>`;
}
// Specimens a story can award (museum/by-story.json): up to four icons on the archive panel, each opening its exhibit.
let byStory = null;
function storySpecimens(story) {
  const box = $("#story-specimens");
  if (!box) return;
  const fill = () => {
    if (selected !== story) return;
    const list = (byStory?.[story.id] || []).slice(0, 4);
    box.hidden = !list.length;
    box.innerHTML = list.length ? `<span>${esc(T("藏有标本", "Specimens"))}</span>` + list.map(([key, names, rarity]) => {
      const [zh, en] = names.split("|"), name = lang === "en" ? en || zh : zh || en;
      return `<a class="story-specimen rarity-${esc(rarity)}" href="#museum=${encodeURIComponent(key)}" title="${esc(name)}" aria-label="${esc(T("标本：", "Specimen: ") + name)}"><img src="${asset(`museum/img/${key}.webp`)}" alt="" width="28" height="28" loading="lazy" decoding="async"></a>`;
    }).join("") : "";
  };
  if (byStory) return fill();
  box.hidden = true;
  (storySpecimens.loading ||= json("museum/by-story.json").catch(() => ({}))).then((m) => { byStory = m; fill(); });
}
// Guide ids -> chapter buttons (src/guide-links.js); ids of other stories resolve through records.json when it loads.
function linkGuideDocs(root, story, chapters) {
  const run = () => linkGuide(root, {
    storyId: story.id, chapters, title: (c, l) => titleWith(c?.title, c?.names, l),
    other: (id) => { const sid = recordToStory?.[id]; const s = sid && sid !== story.id && storyById.get(sid); return s ? { story: sid, label: (l) => titleWith(s.title, s.names, l) } : null; },
  });
  loadRecords().then(run, run);
}
// Specimens awarded by chapters the reader has opened (museum/by-doc.json × st-seen).
async function metSpecimens() {
  const docs = seen.docs();
  if (!docs.size) return new Set();
  specimenMap ||= await json("museum/by-doc.json").catch(() => ({}));
  const met = new Set();
  for (const [doc, entry] of Object.entries(specimenMap)) if (docs.has(doc)) for (const key of entry.specimens) met.add(key);
  return met;
}
// 博物天枢 · Grand Archive specimen museum: loaded on first use (#museum or #museum=<specimen key>).
let museum = null;
// The document a specimen link was followed from: closing the museum returns to it (with its saved path).
let museumReturn = null;
let museumLeave = null; // what to do once the browser has stepped back over an exhibit's history entry (see closeTo)
async function showMuseum(focusKey) {
  try {
    museum ||= await import("./museum.js");
    // A museum entry come back to (Back / Forward, e.g. from a story an exhibit linked to) keeps the return it was opened
    // with: the reader open now came from the museum, closing the museum must not lead back into it.
    const state = history.state, stamp = state?.museumFrom;
    if (dossier) {
      museumReturn = stamp !== undefined ? stamp || null : { story: dossier.story.id, chapter: chapter.id };
      // closeReader() resets the hash; keep the museum address (#museum=<key>) for sharing and back navigation.
      const hash = location.hash;
      closeReader();
      history.replaceState(state?.reader ? null : state, "", hash);
    } else if (!document.body.classList.contains("museum-open")) museumReturn = stamp || null;
    history.replaceState({ ...history.state, museumFrom: museumReturn || 0 }, "", location.hash);
    const metKeys = await metSpecimens();
    await museum.openMuseum({
      asset,
      focusKey,
      metKeys,
      closeTo: () => {
        scene?.wake(); // the archive stops drawing while the museum covers it
        const from = museumReturn;
        museumReturn = null;
        if (!location.hash.startsWith("#museum")) return; // left by a link: that link decides what opens
        const leave = () => {
          if (!from) return history.replaceState(null, "", "#");
          history.replaceState(null, "", `#story=${encodeURIComponent(from.story)}&chapter=${encodeURIComponent(from.chapter)}`);
          openFromLink(from.story, from.chapter);
        };
        if (history.state?.museumDetail) {
          // An exhibit opened by a tap has its own entry (museum.js): step back over it first, as closeReader does, then
          // leave. The address change that follows is this step, not a navigation (parseHash runs `leave` instead).
          museumLeave = leave;
          setTimeout(() => { if (museumLeave === leave) { museumLeave = null; leave(); } }, 600); // no address change came
          history.back();
        } else leave();
      },
    });
  } catch (e) {
    console.warn(e); // the browser's own message ("Failed to fetch") is English-only and says nothing more
    toast(T("博物天枢暂时无法打开，请稍后重试。", "The Grand Archive could not be opened. Please try again."));
  }
}
// The entry lives in the re-rendered catalogue nav, so the click is delegated on the nav itself.
$("#categories").addEventListener("click", (e) => {
  const entry = e.target.closest("#museum-open");
  if (!entry) return;
  location.hash = "museum";
  // Once built, the museum's (hidden) section is #museum: Chrome then clears focus on this fragment navigation, and
  // closing the museum could not return focus to the entry. Keep it there; the museum records it as its opener.
  entry.focus({ preventScroll: true });
});
function parseHash() {
  if (museumLeave) {
    const leave = museumLeave;
    museumLeave = null;
    return leave();
  }
  if (steppingBack) {
    steppingBack = false;
    if (!/^#(story|record|museum)/.test(location.hash)) return;
  }
  const q = new URLSearchParams(location.hash.slice(1));
  // (an address that opens a story or an exhibit while search is open, a link or Back: the reader is what is wanted, not a
  // dialog left over it)
  if (/^#(story|record|museum)/.test(location.hash) && $("#search-dialog").open) $("#search-dialog").close();
  if (location.hash.startsWith("#museum")) {
    // Already open: the exhibit just follows the address (Back / Forward, a search result), nothing is rebuilt.
    if (museum?.isOpen()) return museum.syncExhibit(q.get("museum") || null);
    return showMuseum(q.get("museum") || undefined);
  }
  museum?.closeMuseum();
  if (q.has("story")) openFromLink(q.get("story"), q.get("chapter"));
  else if (location.hash.startsWith("#record=")) {
    const id = decodeURIComponent(location.hash.slice(8));
    loadRecords().then(() => { if (recordToStory[id]) return openFromLink(recordToStory[id], id); }).catch((e) => toast(e.message));
  } else if (dossier) closeReader();
  else cancelOpening();
}
window.addEventListener("hashchange", parseHash);
// index.html ships the Chinese words: the page's own text goes into the visitor's language as soon as the app runs, not
// after the archive index has downloaded (an English visitor read "载入中 / 展开故事" for the first half second).
setLanguage(lang);
applyStaticText();
applyMotion();
$("#category-label").textContent = categoryName(2);
document.documentElement.classList.remove("i18n-pending");
try {
  // The 3D archive (three.js, ~400 KB, modulepreloaded in index.html) is not needed to read: the selection, the reader and
  // search work without it. It is imported beside the story index instead of before the app, so on a slow line the first
  // story's name shows when the index arrives, and the wall joins when its module does. The scene (renderer, atlas, shader
  // programs) is built as soon as it arrives and receives the story lists afterwards; `scene` is set only then, so nothing
  // else sees a half-ready scene.
  const indexLoading = json("stories/index.json");
  indexLoading.catch(() => {}); // the await below reports a failure; this only avoids an unhandled-rejection event
  const sceneLoading = import("./archive-scene.js").then(({ ArchiveScene }) => new ArchiveScene($("#scene"), {
    columns: [],
    onSelect: showSelection,
    onOpen: (s) => openStory(s.id),
    reduced,
    asset,
  }));
  sceneLoading.catch(() => {});
  const data = await indexLoading;
  stories = data.stories;
  for (const s of stories) s.excerpt ||= { zh: "", en: "" };
  storyById = new Map(stories.map((s) => [s.id, s]));
  storyAliases = data.aliases || {};
  // Excerpts are not needed to draw the archive; fetch them right after the first paint.
  json("stories/excerpts.json").then((excerpts) => {
    for (const s of stories) s.excerpt = excerpts[s.id] || s.excerpt;
    if (selected) showExcerpt(selected);
    if ($("#search-dialog").open) renderSearch();
  }).catch(() => {});
  columns = CATEGORIES.map(([id, title, en]) => ({
    id,
    title,
    en,
    stories: stories.filter((s) => s.visible && s.category === id),
  }));
  renderChrome(); // [UI] also builds the catalogue bar
  $("#archive-count").textContent = "";
  sceneLoading.then((built) => {
    scene = built;
    // Slates for stories without a picture set the title as the caption does ("Victory against the other empire").
    scene.storyTitle = (s, l) => (l === lang ? storyName(s) : "");
    scene.setColumns(columns);
    window.__archiveDiagnostics = () => scene.diagnostics();
    // Catch up with what happened before the wall arrived: the selected story, and a story opened from a link meanwhile.
    const reading = document.body.classList.contains("reader-open") && dossier;
    if (reading || selected) scene.selectStory(reading ? dossier.story.id : selected.id);
    if (reading) {
      scene.setDetail(true);
      scene.canvas.tabIndex = -1;
      if (chapter) scene.setChapterArt(chapter.image, chapter.title, { heading: prose(local(chapter.title)) });
    }
    // Integrated or software adapter: dismissible notice on how to move the browser to the discrete GPU.
    showAdapterHint(scene.gpu, { t });
  }).catch(() => {
    $("#scene-fallback").hidden = false;
    console.warn("3D archive unavailable; using accessible navigation.");
  });
  $("#scene").addEventListener("scene-lost", () => {
    $("#scene-fallback").hidden = false;
    toast(T("三维画面已暂停，分类和搜索仍可使用。", "The 3D view paused. Categories and search still work."));
  });
  showSelection(columns[2].stories[0], 2, 0);
  parseHash();
  if (!location.hash.startsWith("#story=") && !location.hash.startsWith("#record=")) refreshContinue();
  // After the archive has settled, prepare Chinese glyphs so the first story opens without a long layout frame.
  // Idle warm-ups after start-up: Chinese glyphs (src/glyph-warmup.js) and, in quiet moments, the reader (sample
  // document first, then the selected story's opening document and map).
  setTimeout(() => {
    const glyphsWarmed = warmGlyphs(json, async () => {
      // The selected story is what is opened first: its rare font slices arrive before the glyph warm-up, not in the middle of it.
      const [data] = await Promise.all([loadStory(selected.id), loadNames()]);
      const first = data.chapters.find((c) => c.id === data.story.start) || data.chapters[0];
      await loadFontsWithin([...docFontParts(first, lang), ...mapFontParts(data.story, data.chapters, lang)], 4000);
    });
    // The reader is warmed as before (sample document, then the first story), and once more after the glyph warm-up: its
    // thousands of glyphs in a dozen faces push part of what the first render warmed out of Chrome's font caches (measured: the
    // first click on the selected story then paid ~40 ms of layout instead of ~15), the second render puts it back.
    const early = idleOnce().then(prewarmSample).then(prewarmReader).catch(() => {});
    Promise.all([early, glyphsWarmed.catch(() => {})]).then(() => { prewarmed = false; }).then(idleOnce).then(prewarmReader);
  }, 1200);
} catch (e) {
  $("#category-label").textContent = "";
  $("#selected-title").textContent = T("档案暂时无法连接", "Archive unavailable");
  $("#selected-excerpt").textContent = e.message;
  $("#open-story").textContent = T("重新连接", "Reconnect");
  $("#open-story").onclick = () => location.reload();
}
// The soundtrack; if its playlist cannot load, pressing play tries again (the network may be back by then).
async function startSoundtrack() {
  try {
    new SoundtrackPlayer(await json("music/playlist.json"), asset, toast);
    return true;
  } catch (e) {
    $("#track-title").textContent = T("原声音乐暂时未能载入", "The soundtrack could not be loaded");
    toast(e.message);
    return false;
  }
}
if (!(await startSoundtrack())) {
  const retry = async (e) => {
    e.stopImmediatePropagation();
    $("#play-pause").removeEventListener("click", retry, true);
    if (!(await startSoundtrack())) $("#play-pause").addEventListener("click", retry, true);
  };
  $("#play-pause").addEventListener("click", retry, true);
}
