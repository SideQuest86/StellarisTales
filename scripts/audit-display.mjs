// What a reader sees (v5): every string of every story on the shelves (and of retired ones reachable by links), worded the
// way the reader words it (src/name-fill.js with the reviewed names, the neutral phrases, no sample names), checked for
// script keys showing through, "this name" fallbacks, raw record ids, empty titles; then links between stories and
// chapters (continuations, cross-story links, aliases), chapters no route reaches, story titles and guides.
//   node scripts/audit-display.mjs [--json verification/v5/display-audit.json] [--strict]
// Reads public/stories (compiled) and public/summaries. --strict exits 1 on any finding in a visible story.
import fs from "node:fs";
import { fillNames, cleanRefs, plainNames, stripCodes } from "../src/name-fill.js";
import { evaluate } from "../src/reading.js";

const args = process.argv.slice(2);
const out = args.includes("--json") ? args[args.indexOf("--json") + 1] : null;
const strict = args.includes("--strict");
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const index = read("public/stories/index.json");
const names = read("public/stories/names.json");
const records = read("public/stories/records.json");
const aliases = index.aliases || {};
const byId = new Map(index.stories.map((s) => [s.id, s]));
const findings = [];
const add = (story, kind, where, text) => findings.push({ story, visible: byId.get(story)?.visible !== false, kind, where, text: String(text).slice(0, 200) });

// Raw script showing through after wording: [Key], $KEY$, £icon£, §colour, \n written out, %KEY%, bare loc keys.
const RAW = [
  [/\[[^\]\n]{2,60}\]/, "bracket key"],
  [/\$[A-Za-z_@][\w.@|]*\$/, "dollar key"],
  [/£[^£\s]*£?/, "icon key"],
  [/§[A-Za-z!]/, "colour code"],
  [/\\n|\\t/, "escaped newline"],
  [/%[A-Z_]{3,}%/, "percent key"],
  [/\b[a-z]+(?:_[a-z0-9]+){2,}\b/, "snake_case key"],
  [/\b[A-Z][A-Z0-9]+(?:_[A-Z0-9]+){2,}\b/, "LOC_KEY"],
  [/\b(?:event|special_projects|anomalies|situations|event_chains|archaeological_site_types|astral_rifts)[.:][\w.]+/, "record id"],
];
const FALLBACK = /这个名字|\bthis name\b/;
const fill = (text, lang, chapterNames) =>
  stripCodes(plainNames(cleanRefs(fillNames(String(text || ""), { lang, chapterNames, names, evaluate, ctx: { profile: {}, assumptions: {} } }), lang)));
function scan(story, where, value, chapterNames, opts = {}) {
  for (const lang of ["zh", "en"]) {
    const raw = value?.[lang];
    if (raw == null || raw === "") continue;
    // (a malfunctioning machine's own words, distar.5064: "<<FAILING_TO_READ_SPECIES_NAME>>")
    const text = (opts.plain ? String(raw) : fill(raw, lang, chapterNames)).replace(/<<[A-Z_]+>>/g, "");
    for (const [re, kind] of RAW) {
      if (kind === "snake_case key" && lang === "zh" && !/[a-z]_[a-z]/.test(text)) continue;
      const m = text.match(re);
      if (m && !(kind === "LOC_KEY" && /^(?:FTL|AI|USA|UN|DNA|N\/A)/.test(m[0]))) add(story, `raw: ${kind}`, `${where} [${lang}]`, m[0] + " … " + text.slice(Math.max(0, m.index - 40), m.index + 60));
    }
    if (FALLBACK.test(text)) add(story, "fallback name", `${where} [${lang}]`, text.slice(0, 160));
  }
}

const chapterHome = new Map(); // chapter id -> story id
const storyFiles = new Map();
for (const s of index.stories) {
  const d = read(`public/stories/${s.id}.json`);
  storyFiles.set(s.id, d);
  for (const c of d.chapters) if (!chapterHome.has(c.id)) chapterHome.set(c.id, s.id);
}
let strings = 0, chapters = 0;
for (const s of index.stories) {
  const d = storyFiles.get(s.id);
  const visible = s.visible !== false;
  // Story title (shelf, search, cards): its reviewed names.
  for (const lang of ["zh", "en"]) if (!s.title?.[lang]) add(s.id, "story title missing", lang, "");
  scan(s.id, "story title", s.title, s.names);
  const ids = new Set(d.chapters.map((c) => c.id));
  for (const c of d.chapters) {
    chapters++;
    const where = c.id;
    if (!c.title?.zh || !c.title?.en) add(s.id, "chapter title missing", where, JSON.stringify(c.title || {}));
    scan(s.id, `${where} title`, c.title, c.names);
    for (const [i, t] of (c.texts || []).entries()) { strings++; scan(s.id, `${where} text ${i}`, t, c.names); }
    for (const [i, t] of (c.sections || []).entries()) { strings++; scan(s.id, `${where} section ${i}`, t, c.names); }
    for (const [i, o] of (c.choices || []).entries()) {
      strings++;
      scan(s.id, `${where} choice ${i}`, o.label, c.names);
      for (const r of o.responses || []) scan(s.id, `${where} choice ${i} response`, r, c.names);
      for (const r of o.tooltips || []) scan(s.id, `${where} choice ${i} tooltip`, r, c.names);
    }
    // Links: continuations into this story or another one.
    for (const e of c.next || []) {
      const target = e.target || e.doc || e.to;
      if (!target) continue;
      const home = e.story ? (aliases[e.story] || e.story) : null;
      if (e.story && !byId.has(home)) add(s.id, "broken link: story", where, `${e.story} → ${target}`);
      else if (home && home !== s.id && !storyFiles.get(home)?.chapters.some((x) => x.id === target)) add(s.id, "broken link: chapter in other story", where, `${home} → ${target}`);
      else if (!home && !ids.has(target) && !records[target]) add(s.id, "broken link: chapter", where, target);
    }
  }
  // Chapters no route reaches (not in the tree, so the map cannot show them and no link leads there).
  const tree = d.story.tree;
  if (tree) {
    const inTree = new Set(Object.values(tree.nodes).map((n) => n.doc).filter(Boolean));
    for (const c of d.chapters) if (!inTree.has(c.id) && !c.hidden) add(s.id, "chapter not on the map", c.id, local(c.title));
  }
  // Map labels and endings are the project's wording.
  for (const [doc, label] of Object.entries(d.story.nodeLabels || {})) scan(s.id, `map label ${doc}`, label, d.chapters.find((c) => c.id === doc)?.names);
  // Guide.
  const guide = `public/summaries/${s.id}.md`;
  if (visible) {
    if (!fs.existsSync(guide)) add(s.id, "guide missing", guide, "");
    else {
      const md = fs.readFileSync(guide, "utf8");
      const heads = md.match(/^#{1,3} .*$/gm) || [];
      const dup = heads.filter((h, i) => heads.indexOf(h) !== i && /^## /.test(h));
      for (const h of new Set(dup)) add(s.id, "guide: repeated section", guide, h);
      for (const a of Object.entries(aliases).filter(([, to]) => to === s.id).map(([from]) => from)) {
        // An absorbed story's id named as if it were still a story (outside the "merged in" review lines).
        const body = md.replace(/^.*(?:merged|并入|合并).*$/gim, "");
        if (new RegExp(`\\b${a.replace(/[-]/g, "\\-")}\\b`).test(body)) add(s.id, "guide names an absorbed id", guide, a);
      }
      const title = md.match(/^# (.*)$/m)?.[1] || "";
      if (!title) add(s.id, "guide: no title", guide, "");
      if (!/[㐀-鿿]/.test(md)) add(s.id, "guide: no Chinese", guide, "");
      if (!/[A-Za-z]{4,}\s+[A-Za-z]{3,}\s+[A-Za-z]{3,}/.test(md.replace(/`[^`]*`/g, ""))) add(s.id, "guide: no English", guide, "");
      for (const m of md.matchAll(/\[[A-Z][A-Za-z_.:]*Get[A-Za-z]*\]|\$[A-Z_]{3,}\$|£\w+£|§[A-Za-z]/g)) add(s.id, "guide: raw key", guide, m[0]);
    }
  }
}
function local(v) { return v?.zh || v?.en || ""; }

// Duplicate story titles on the same shelf (two cards that read alike).
const titles = new Map();
for (const s of index.stories.filter((x) => x.visible !== false)) {
  for (const lang of ["zh", "en"]) {
    const t = fill(s.title?.[lang], lang, s.names).trim();
    const k = `${s.category}|${lang}|${t}`;
    if (titles.has(k)) add(s.id, "duplicate shelf title", lang, `${t} (also ${titles.get(k)})`);
    else titles.set(k, s.id);
  }
}

const visibleFindings = findings.filter((f) => f.visible);
const count = (list) => list.reduce((m, f) => ((m[f.kind] = (m[f.kind] || 0) + 1), m), {});
const summary = {
  stories: index.stories.length, visible: index.stories.filter((s) => s.visible !== false).length, chapters, strings,
  visibleFindings: count(visibleFindings), retiredFindings: count(findings.filter((f) => !f.visible)),
};
console.log(JSON.stringify(summary, null, 1));
if (out) fs.writeFileSync(out, JSON.stringify({ summary, findings }, null, 1));
if (strict && visibleFindings.length) process.exit(1);
