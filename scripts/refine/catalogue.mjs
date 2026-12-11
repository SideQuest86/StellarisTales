// v5 story review: a catalogue of every story on the shelves, in batches grouped by source file, for the parallel reviewers.
// Per story: shelf, titles, size (chapters, choices), sources, how it starts, the opening text, cross-story links (in, out,
// shared chapters), stories it absorbed, and for stories of one or two chapters their whole text (with the reviewed names).
//   node scripts/refine/catalogue.mjs [--out docs/refine/v5/work/catalogue] [--batches 16]
// Output (not committed): <out>/batch-NN.md and <out>/index.json (story id -> batch).
import fs from "node:fs";
import path from "node:path";
import { fillNames, cleanRefs, plainNames } from "../../src/name-fill.js";
import { evaluate } from "../../src/reading.js";

const args = process.argv.slice(2);
const outDir = args.includes("--out") ? args[args.indexOf("--out") + 1] : "docs/refine/v5/work/catalogue";
const nBatches = Number(args.includes("--batches") ? args[args.indexOf("--batches") + 1] : 16);
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const index = read("public/stories/index.json");
const names = read("public/stories/names.json");
const aliases = index.aliases || {};
const fill = (t, lang, n) => plainNames(cleanRefs(fillNames(String(t || ""), { lang, chapterNames: n, names, evaluate, ctx: { profile: {}, assumptions: {} } }), lang)).replace(/§.|£[^£]*£/g, "").replace(/\s+/g, " ").trim();
const cut = (s, n) => (s.length > n ? s.slice(0, n) + "…" : s);

const files = new Map(index.stories.map((s) => [s.id, read(`public/stories/${s.id}.json`)]));
const home = new Map();
for (const [id, d] of files) for (const c of d.chapters) if (!home.has(c.id)) home.set(c.id, id);
const inbound = new Map();
for (const [id, d] of files) for (const c of d.chapters) for (const e of c.next || []) {
  const to = e.story ? aliases[e.story] || e.story : home.get(e.target);
  if (to && to !== id) (inbound.get(to) || inbound.set(to, new Set()).get(to)).add(id);
}
const visible = index.stories.filter((s) => s.visible !== false);
const entries = visible.map((s) => {
  const d = files.get(s.id);
  const frag = fs.existsSync(`content/stories/${s.id}.json`) ? read(`content/stories/${s.id}.json`) : {};
  const sources = frag.review?.sources || [];
  const outbound = new Set();
  for (const c of d.chapters) for (const e of c.next || []) {
    const to = e.story ? aliases[e.story] || e.story : home.get(e.target);
    if (to && to !== s.id) outbound.add(to);
  }
  const shared = d.chapters.filter((c) => [...files].some(([oid, od]) => oid !== s.id && od.chapters.some((x) => x.id === c.id))).map((c) => c.id);
  const start = d.chapters.find((c) => c.id === s.start) || d.chapters[0];
  const tree = d.story.tree;
  const openings = tree ? tree.nodes[tree.root].children.map((k) => tree.nodes[k]).filter((n) => n.doc && !n.ref).length : 1;
  const trig = tree ? Object.values(tree.nodes).find((n) => n.doc === start.id)?.via : null;
  const choices = d.chapters.reduce((n, c) => n + (c.choices || []).length, 0);
  const small = d.chapters.length <= 2;
  const lines = [
    `### ${s.id}`,
    `- shelf: ${s.category} · chapters: ${d.chapters.length} · choices: ${choices} · openings: ${openings}${frag.absorbed?.length ? ` · absorbed: ${frag.absorbed.join(", ")}` : ""}`,
    `- title: ${fill(s.title?.zh, "zh", s.names)} / ${fill(s.title?.en, "en", s.names)}`,
    `- sources: ${sources.join(", ") || "-"}`,
    `- starts: ${start.id} (${start.kind})${trig?.triggers ? " · " + trig.triggers.map((t) => t.en).join("; ") : ""}`,
    `- links out: ${[...outbound].join(", ") || "-"} · links in: ${[...(inbound.get(s.id) || [])].join(", ") || "-"}${shared.length ? ` · shared chapters: ${shared.join(", ")}` : ""}`,
  ];
  if (small) {
    for (const c of d.chapters) {
      lines.push(`- chapter ${c.id} «${fill(c.title?.en, "en", c.names)}»: ${cut((c.texts || []).map((t) => fill(t.en, "en", c.names)).join(" "), 700)}`);
      for (const o of c.choices || []) lines.push(`  - choice: ${cut(fill(o.label?.en, "en", c.names), 120)}${o.responses?.length ? " → " + cut(fill(o.responses[0].en, "en", c.names), 160) : ""}`);
    }
  } else {
    lines.push(`- opening text: ${cut((start.texts || []).map((t) => fill(t.en, "en", start.names)).join(" "), 400)}`);
    lines.push(`- chapter titles: ${cut(d.chapters.map((c) => fill(c.title?.en, "en", c.names)).join(" | "), 500)}`);
  }
  return { id: s.id, source: sources[0] || s.category, category: s.category, text: lines.join("\n") };
});
// Batches: stories of one source file stay together; batches are filled in order of shelf and source.
entries.sort((a, b) => (a.category + a.source + a.id < b.category + b.source + b.id ? -1 : 1));
const groups = [];
for (const e of entries) {
  const last = groups.at(-1);
  if (last && last.source === e.source && last.category === e.category) last.items.push(e);
  else groups.push({ source: e.source, category: e.category, items: [e] });
}
const per = Math.ceil(entries.length / nBatches);
const batches = [[]];
for (const g of groups) {
  if (batches.at(-1).length && batches.at(-1).length + g.items.length > per * 1.25) batches.push([]);
  batches.at(-1).push(...g.items);
}
fs.mkdirSync(outDir, { recursive: true });
const map = {};
batches.forEach((b, i) => {
  const name = `batch-${String(i + 1).padStart(2, "0")}`;
  for (const e of b) map[e.id] = name;
  fs.writeFileSync(path.join(outDir, `${name}.md`), `# ${name}: ${b.length} stories\n\n${b.map((e) => e.text).join("\n\n")}\n`);
});
fs.writeFileSync(path.join(outDir, "index.json"), JSON.stringify(map, null, 1));
console.log(`${entries.length} stories in ${batches.length} batches (${batches.map((b) => b.length).join(", ")}) -> ${outDir}`);
