// Consistency of the reader's sample names (v5): within each opening's routes, what still shows two names for what may be one
// referent, and any empire whose species or ruler comes from another ready-made empire.
//   node scripts/audit-sample-names.mjs [--json out.json]   (exit 1 on a mismatched empire; the rest is a review list)
import fs from "node:fs";
import { storySampler, ownEmpire, sampleKind } from "../src/sample-names.js";
const pools = JSON.parse(fs.readFileSync("public/data/sample-names.json", "utf8"));
const own = ownEmpire(pools);
const index = JSON.parse(fs.readFileSync("public/stories/index.json", "utf8"));
const ids = (index.stories || index).map((s) => s.id).filter(Boolean);
const byEmpire = new Map(pools.empires.flatMap((e) => [[`empire|${e.empire.en}`, e.key], [`species|${e.species.en}`, e.key], [`plural|${e.plural.en}`, e.key]]));
const out = { byPhrase: [], byKey: [], empires: [] };
for (const id of ids) {
  const file = `public/stories/${id}.json`;
  if (!fs.existsSync(file)) continue;
  const d = JSON.parse(fs.readFileSync(file, "utf8"));
  const nodes = d.story.tree?.nodes || {};
  const openings = (nodes.n0?.children || []).map((n) => [n, nodes[n]?.doc]).filter((x) => x[1]);
  const scopes = openings.length ? openings.map(([rootNode, doc]) => {
    const reach = new Set(), stack = [rootNode], seen = new Set();
    while (stack.length) { const n = stack.pop(); if (seen.has(n) || !nodes[n]) continue; seen.add(n); if (nodes[n].doc) reach.add(nodes[n].doc); stack.push(...(nodes[n].children || [])); }
    return [doc, reach];
  }) : [[null, new Set(d.chapters.map((c) => c.id))]];
  for (const [opening, reach] of scopes) {
    const s = storySampler(pools, d.story.id, own, d.chapters, { tree: d.story.tree, opening });
    const phrase = new Map(), key = new Map();
    for (const c of d.chapters) {
      if (!reach.has(c.id)) continue;
      const owners = new Map();
      for (const [k, e] of Object.entries(c.names || {})) {
        const n = s(k, e);
        if (!n) continue;
        const add = (m, g) => { if (!m.has(g)) m.set(g, new Map()); const x = m.get(g); if (!x.has(n.en)) x.set(n.en, []); x.get(n.en).push(`${c.id} ${k}`); };
        if (!e.referent) add(phrase, `${n.kind}|${String(e.en).toLowerCase()}`);
        add(key, `${n.kind}|${n.own}|${k.split("|")[0].toLowerCase()}`);
        const kind = sampleKind(k, e)?.kind;
        const empire = byEmpire.get(`${kind}|${n.en}`);
        if (empire && !n.own) { const chain = k.split(".").slice(0, -1).join(".").toLowerCase(); (owners.get(chain) || owners.set(chain, new Set()).get(chain)).add(empire); }
      }
      for (const [chain, set] of owners) if (set.size > 1) out.empires.push({ story: id, chapter: c.id, chain, empires: [...set] });
    }
    for (const [g, m] of phrase) if (m.size > 1) out.byPhrase.push({ story: id, opening, phrase: g, names: Object.fromEntries(m) });
    for (const [g, m] of key) if (m.size > 1) out.byKey.push({ story: id, opening, key: g, names: Object.fromEntries(m) });
  }
}
const at = process.argv.indexOf("--json");
if (at > 0) fs.writeFileSync(process.argv[at + 1], JSON.stringify(out, null, 1));
console.log(`one phrase, several names: ${out.byPhrase.length} (in ${new Set(out.byPhrase.map((x) => x.story)).size} stories)`);
console.log(`one key, several names: ${out.byKey.length} (in ${new Set(out.byKey.map((x) => x.story)).size} stories)`);
console.log(`an empire's names from two ready-made empires: ${out.empires.length}`);
process.exit(out.empires.length ? 1 : 0);
