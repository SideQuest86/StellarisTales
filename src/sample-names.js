// Sample names for placeholders (v5). Pure (no DOM): the reader (src/app.js, through src/name-fill.js) and the tests use it.
//
// Where the game fills in one specific empire, planet, star system, species, person or ship from a save ([Root.GetName] …),
// the reader can show a sample name from the game's own name lists (public/data/sample-names.json, scripts/sample_names.py)
// instead of the neutral phrase ("this planet", "the scientist"). What a placeholder names is read from its getter and from
// the phrase the review gave it; a phrase for many, an adjective, a title or a phrase left out stays as it is.
//
// Stable and consistent: a story's samples are assigned from a hash of the story id and what is named (never chance),
// distinct within the story, the same in both languages and on every visit. The reader's own empire, its capital, home
// system, species and ruler are one archive-wide sample: the ready-made empire the reader picks in the empire profile.
// Samples are display only: the stored text and its tokens do not change, and search never sees them.

/** FNV-1a, 32 bit: a fixed spread of a string over the pools. */
export function hashString(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

const NAME_TAIL = /^Get(?:Name|FullName|LeaderName|RulerName|RegnalName|FirstName|StarName|HomeWorldName|SpeciesName|SpeciesNamePlural|NamePlural|RealName)$/;
const PERSON = /\b(?:leader|officer|scientist|admiral|general|governor|envoy|knight|spymaster|captain|commander|agent|explorer|researcher|pilot|official|emissary|champion|hero|heir|delegate|operative|diplomat|ruler|navigator|engineer|archaeologist|doctor|priest|prophet|warlord)$/;
const SHIP = /\b(?:ship|vessel|probe|starship|cruiser|corvette|destroyer|battleship|titan|arkship|freighter|constructor|colony ship|science ship|survey ship)$/;
const PLANET = /\b(?:planet|world|moon|colony|homeworld)$/;
const SYSTEM = /\b(?:system|star)$/;
const EMPIRE = /\b(?:empire|nation|civilization|civilisation|country|state)$/;
// Kinds of empire the game names in its own ways (enclaves, fallen empires, pre-FTL peoples, the crises…): kept neutral.
const NOT_AN_EMPIRE = /\b(?:fallen|enclave|federation|pre-ftl|primitive|assimilator|marauder|horde|crisis|awakened|guardian|machine|hive|megacorp|mercenary|corporate|criminal|caravaneer|curator|artisan|trader|shroud|unknown|alien)\b/;
const OTHERS = /\b(?:other|another|alien|enemy|foreign|rival|their|neighbo(?:u)?ring)\b/;
const MACHINE_WORDS = /\b(?:robot|machine|synth|synthetic|android|drone|unit|ai|automaton|droid)\b|机器|机械|合成|智械|人工智能|单位/i;
const OWN = /^(?:our|your)\b/;

/**
 * What a placeholder names, or null to keep its phrase.
 * key: the placeholder ("Root.GetName"); entry: its compiled wording ({zh, en, omit?, default?, note?}).
 * Returns { kind, own } with kind one of empire | capital | system | species | plural | ruler | person | ship | planet.
 */
export function sampleKind(key, entry) {
  if (!entry || entry.default || entry.omit?.length) return null;
  const chain = String(key).split("|")[0].split(".");
  const tail = chain.at(-1);
  if (!NAME_TAIL.test(tail)) return null;
  const en = String(entry.en || "").trim().toLowerCase().replace(/[’']s$/, "");
  if (!en || /\s(?:and|or)\s/.test(en)) return null;
  const head = chain[0].toLowerCase();
  const rooted = /^(?:root|this|owner)$/.test(head);
  const own = OWN.test(en);
  // A phrase for several (they, people, natives, these ships) is not one name.
  const plural = /^(?:they|them|people|these|those|some|several|many|all|both|every|each)\b/.test(en) || (/s$/.test(en) && !/(?:ss|us|is|species|ys|os)$/.test(en) && !/Plural$/.test(tail));
  if (plural) return null;
  if (/^Get(?:SpeciesNamePlural|NamePlural)$/.test(tail)) {
    if (own || /^(?:our|your) (?:people|species|kind)$/.test(en)) return { kind: "plural", own: true };
    return /^(?:the|this|that) (?:other )?species$/.test(en) ? { kind: "plural", own: false } : null;
  }
  if (tail === "GetSpeciesName") {
    if (own && /^(?:our|your)(?: (?:species|people|kind))?$/.test(en)) return { kind: "species", own: true };
    return /^(?:the|this|that) (?:other |alien )?species$/.test(en) ? { kind: "species", own: false } : null;
  }
  if (tail === "GetStarName") return SYSTEM.test(en) ? { kind: "system", own: false } : null;
  if (tail === "GetHomeWorldName") return own || (rooted && /^(?:the|our) homeworld$/.test(en)) ? { kind: "capital", own: true } : PLANET.test(en) ? { kind: "planet", own: false } : null;
  if (/^Get(?:RulerName|RegnalName)$/.test(tail)) {
    if (!/\bruler$/.test(en)) return PERSON.test(en) ? { kind: "person", own: own } : null;
    return rooted || own ? { kind: "ruler", own: true } : { kind: "person", own: false };
  }
  if (/^Get(?:LeaderName|FirstName|RealName|FullName)$/.test(tail)) return PERSON.test(en) ? { kind: "person", own: !OTHERS.test(en) } : null;
  // GetName: by what the reviewed phrase says it is.
  if (own && /^(?:our|your) (?:empire|nation|civilization|civilisation|country|realm|state)$/.test(en)) return { kind: "empire", own: true };
  if (own && /^(?:our|your) (?:capital|capital world|homeworld|home world|home planet)$/.test(en)) return { kind: "capital", own: true };
  if (own && /^(?:our|your) (?:home system|capital system)$/.test(en)) return { kind: "system", own: true };
  if (/\basteroid\b/.test(en)) return null;
  if (SHIP.test(en)) return { kind: "ship", own: !OTHERS.test(en) };
  if (PLANET.test(en)) return own ? null : { kind: "planet", own: false };
  if (SYSTEM.test(en)) return own ? null : { kind: "system", own: false };
  if (PERSON.test(en)) return { kind: "person", own: !OTHERS.test(en) };
  if (/^(?:the|this|that) (?:other )?species$/.test(en)) return { kind: "species", own: false };
  if (EMPIRE.test(en) && !own && !NOT_AN_EMPIRE.test(en)) return { kind: "empire", own: false };
  return null;
}

const ROMAN = ["II", "III", "IV", "V", "VI", "VII"];
const norm = (key) => String(key).split("|")[0].replace(/^(?:this|root)\b/i, "root").toLowerCase();

/** The reader's own sample empire: the ready-made empire chosen in the profile (default: the game's first). */
export function ownEmpire(pools, choice) {
  const list = pools?.empires || [];
  return list.find((e) => e.key === choice) || list[0] || null;
}

/** What one occurrence names, given the text right before it: { kind, mine, machine, id } or null. */
function refOf(key, entry, before = "") {
  const what = sampleKind(key, entry);
  if (!what) return null;
  const ours = /\b(?:our|your)\s+$/i.test(before) || /(?:我们的|我们|我国|我方)$/.test(before);
  // ("our [ruler]" reached from another scope is our ruler)
  const kind = ours && what.kind === "person" && /\bruler$/i.test(entry.en || "") ? "ruler" : what.kind;
  const mine = what.own || (ours && /^(?:person|ruler|ship)$/.test(kind));
  const machine = /\b(?:unit|drone|robot|android|synth|automaton)\s+$/i.test(before) || /(?:单元|单位|机器人|无人机)$/.test(before)
    || MACHINE_WORDS.test(`${entry.en} ${entry.zh} ${entry.note?.en || ""}`);
  return { kind, mine, machine, key: norm(key), id: `${kind}|${mine ? "own" : "other"}|${phraseOf(kind, entry)}` };
}
/** The reviewed phrase as the name of a referent: "this planet", "the planet" and "this world" are one planet, "the star"
 *  and "this system" one system ("that planet" stays apart: the review writes it for a second one). */
function phraseOf(kind, entry) {
  let en = String(entry.en || "").toLowerCase().trim().replace(/[’']s$/, "").replace(/\s+/g, " ");
  if (kind === "planet" || kind === "system") en = en.replace(/^(?:the|this)\b/, "this");
  if (kind === "planet") en = en.replace(/\b(?:planet|world)$/, "planet");
  if (kind === "system") en = en.replace(/\b(?:star|system|star system)$/, "system");
  return en;
}
/** Every text of a chapter the reader shows, in a fixed order ({zh, en} objects). */
function chapterStrings(c) {
  const out = [c.title, ...(c.texts || []), ...(c.sections || [])];
  for (const o of c.choices || []) out.push(o.label, ...(o.responses || []), ...(o.tooltips || []));
  return out.filter(Boolean);
}

/**
 * Sample names for one story: a function (key, entry, context) -> { zh, en, kind, own } | null.
 * pools: public/data/sample-names.json; storyId: the story; own: ownEmpire(...); chapters: the story's chapters (their
 * `names` and texts); tree: the story map (story.tree), opening: the doc the reader's route began at (a story's opening). Every name of the story is assigned when the sampler is made, from the whole story in a fixed order
 * (chapter ids, then keys), so the reader's order (the map before the text, a chapter opened from a link) never changes a
 * name: the same story always gives the same name, on every visit. What a placeholder names is read from its first
 * occurrence in that order, with the text right before it ("our " makes a person or a ruler one of ours, "military unit " a
 * machine). Whatever it names is one referent per reviewed phrase in a story ("the dark knight", "this planet"), whatever key
 * the game reaches it by: an anomaly's planet is [From.GetName] in one event and [gray_homeworld.GetName] in the next, and the
 * reader sees one name. Only two placeholders in one chapter with the same phrase are two referents (the second, and any key
 * seen with it, takes a name of its own), and where the phrase is not enough the review names the referent itself: a
 * chapter's placeholder entry with `referent` (content/stories placeholderDocs) is the same as every other entry of the story
 * with that label. Names do not repeat within a story while the pool lasts.
 */
export function storySampler(pools, storyId, own, chapters = [], { tree = null, opening = null } = {}) {
  if (!pools || !own) return () => null;
  const others = pools.empires.filter((e) => e.key !== own.key);
  const ownList = pools.lists[own.list];
  const machineLists = Object.keys(pools.lists).filter((k) => pools.lists[k].machine).sort();
  const taken = new Set();
  const pick = (pool, seed, label = (x) => x.en) => {
    if (!pool?.length) return null;
    const start = hashString(seed) % pool.length;
    for (let i = 0; i < pool.length; i++) {
      const item = pool[(start + i) % pool.length];
      if (!taken.has(label(item))) return item;
    }
    return pool[start];
  };
  const shipPool = (list) => (list?.ships?.length ? list.ships : Object.keys(pools.lists).sort().flatMap((k) => pools.lists[k].ships).slice(0, 200));
  const planet = (seed) => {
    const star = pick(pools.stars, seed + "|star");
    const numeral = ROMAN[hashString(seed + "|n") % ROMAN.length];
    const fmt = pools.planetFormat || { zh: "$PARENT$$NUMERAL$", en: "$PARENT$ $NUMERAL$" };
    return star && { zh: fmt.zh.replace("$PARENT$", star.zh).replace("$NUMERAL$", numeral), en: fmt.en.replace("$PARENT$", star.en).replace("$NUMERAL$", numeral) };
  };
  const nameFor = (ref, entry) => {
    const { kind, mine, machine, id } = ref;
    const seed = `${storyId}|${id}`;
    if (mine && kind === "empire") return own.empire;
    if (mine && kind === "capital") return own.capital;
    if (mine && kind === "system") return own.system;
    if (mine && kind === "species") return own.species;
    if (mine && kind === "plural") return own.plural;
    if (mine && kind === "ruler") return own.ruler || pick(ownList?.characters, seed);
    if (kind === "empire") return pick(others, seed, (e) => e.empire.en)?.empire;
    if (kind === "species") return pick(others, seed, (e) => e.species.en)?.species;
    if (kind === "plural") return pick(others, seed, (e) => e.plural.en)?.plural;
    if (kind === "system") return pick(pools.stars, seed);
    if (kind === "planet") return planet(seed);
    if (kind === "ship") return pick(shipPool(mine ? ownList : pools.lists[pick(others, seed + "|list", (e) => e.key)?.list]), seed);
    if (kind === "person") {
      // A machine character takes a machine name; one of another empire, a name of that empire's people.
      const list = machine && !ownList?.machine ? pools.lists[machineLists[hashString(storyId) % machineLists.length]]
        : mine ? ownList : pools.lists[pick(others, seed + "|list", (e) => e.key)?.list];
      return pick(list?.characters, seed);
    }
    return null;
  };
  const given = new Map(); // ref id -> name
  const give = (ref, entry) => {
    if (given.has(ref.id)) return given.get(ref.id);
    const name = nameFor(ref, entry);
    const out = name ? { zh: name.zh, en: name.en, kind: ref.kind, own: ref.mine } : null;
    if (out) taken.add(out.en);
    given.set(ref.id, out);
    return out;
  };
  const byId = new Map(chapters.map((c) => [c.id, c]));
  // Each opening is a reading of its own: its routes name their planet, scientist or ship, another opening (a merged story's
  // second anomaly) names its own. An opening's scope is the chapters its routes reach in the story map.
  const scopes = routeScopes(tree, byId);
  const chapterOf = new WeakMap(); // a chapter's names entry -> its chapter id
  for (const c of chapters) for (const entry of Object.values(c.names || {})) if (entry && typeof entry === "object") chapterOf.set(entry, c.id);
  const refs = [];
  const at = new Map(); // `${scope}|${chapter}|${key}` -> ref
  const clusters = new Map(); // scoped phrase id -> [{ keys, chapters }]: the referents that phrase names
  for (const [scope, docs] of scopes) {
    for (const id of [...docs].sort()) {
      const c = byId.get(id);
      const strings = chapterStrings(c);
      for (const key of Object.keys(c.names || {}).sort()) {
        const entry = c.names[key];
        if (!sampleKind(key, entry)) continue;
        const token = `[${key}]`;
        let before = "";
        for (const t of strings) {
          const i = (t.en || "").indexOf(token), iZh = (t.zh || "").indexOf(token);
          if (i >= 0 || iZh >= 0) { before = i >= 0 ? t.en.slice(Math.max(0, i - 30), i) : t.zh.slice(Math.max(0, iZh - 8), iZh); break; }
        }
        const ref = refOf(key, entry, before);
        if (entry.referent) {
          // the review's word on what the key names (placeholderDocs: {"referent": ...}): one referent in the whole story
          ref.id = `@${entry.referent}`;
        } else {
          // one referent per phrase in this opening's routes, unless the chapter already has the phrase under another key
          ref.id = `${scope}|${ref.id}`;
          const group = clusters.get(ref.id) || [];
          clusters.set(ref.id, group);
          const free = group.filter((g) => !g.chapters.has(c.id));
          const home = free.find((g) => g.keys.has(ref.key)) || free[0] || (group.push({ keys: new Set(), chapters: new Set() }), group.at(-1));
          home.keys.add(ref.key);
          home.chapters.add(c.id);
          const n = group.indexOf(home);
          if (n) ref.id += `#${n + 1}`;
        }
        at.set(`${scope}|${c.id}|${key}`, ref);
        refs.push([ref, entry]);
      }
    }
  }
  // Own names first (they are fixed), then the rest by id: the order of assignment is the story's, never the reader's.
  refs.sort(([a], [b]) => (a.mine !== b.mine ? (a.mine ? -1 : 1) : a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  for (const [ref, entry] of refs) give(ref, entry);
  const home = opening && scopes.has(opening) ? opening : null;
  return (key, entry, context = {}) => {
    const chapter = chapterOf.get(entry);
    if (chapter !== undefined) {
      // the reader's opening if its routes reach the chapter, else the first opening that does
      const scope = home && scopes.get(home).has(chapter) ? home : [...scopes.keys()].find((s) => scopes.get(s).has(chapter));
      const ref = at.get(`${scope}|${chapter}|${key}`);
      if (ref) return give(ref, entry);
    }
    // (a wording outside the chapters, a title's: what the same phrase names in the reader's opening)
    const ref = refOf(key, entry, String(context.before || ""));
    if (!ref) return null;
    const scoped = `${home ?? [...scopes.keys()][0]}|${ref.id}`;
    return given.has(scoped) ? given.get(scoped) : give(ref, entry);
  };
}

/** The chapters each opening's routes reach: opening doc -> Set of chapter ids, in the map's order (story.tree, n0's
 *  children). Without a map, one scope ("") holds every chapter; a chapter no route reaches joins the first opening's. */
function routeScopes(tree, byId) {
  const nodes = tree?.nodes || {};
  const scopes = new Map();
  for (const root of nodes.n0?.children || []) {
    const doc = nodes[root]?.doc;
    if (!doc || scopes.has(doc)) continue;
    const reached = new Set();
    const stack = [root], seen = new Set();
    while (stack.length) {
      const n = stack.pop();
      if (seen.has(n) || !nodes[n]) continue;
      seen.add(n);
      if (nodes[n].doc && byId.has(nodes[n].doc)) reached.add(nodes[n].doc);
      stack.push(...(nodes[n].children || []));
    }
    scopes.set(doc, reached);
  }
  if (!scopes.size) scopes.set("", new Set());
  const first = scopes.values().next().value;
  const all = new Set([...scopes.values()].flatMap((s) => [...s]));
  for (const id of byId.keys()) if (!all.has(id)) first.add(id);
  return scopes;
}

const SUBJECT = {
  empire: ["这个帝国", "this empire"], capital: ["首都", "the capital"], system: ["这个星系", "this system"], species: ["这个物种", "this species"],
  plural: ["这个物种", "this species"], ruler: ["统治者", "the ruler"], person: ["这位人物", "this character"], ship: ["这艘舰船", "this ship"],
  planet: ["这颗星球", "this planet"],
};
/** The tooltip of a sample name: an example, and what the game puts there (the reviewed phrase names it; a phrase too short
 *  to say it, "这位", names the kind). */
export function sampleNote(entry, lang, kind = "") {
  let zh = String(entry?.zh || "").trim();
  let en = String(entry?.en || "").trim().replace(/^(?:a|an)\s+/i, "the ");
  if (!zh || /^(?:这|那|该|此)?(?:位|个|颗|艘|支|名)?$/.test(zh)) zh = SUBJECT[kind]?.[0] || "存档中";
  if (!en || /^(?:this|that|the)$/i.test(en)) en = SUBJECT[kind]?.[1] || "what your game fills in";
  else if (!/^(?:the|this|that|these|those|our|your|their|its|his|her|my)\b/i.test(en)) en = "the " + en;
  return lang === "en"
    ? `An example name. In the game this is the name of ${en}, decided by your game.`
    : `示例名称。游戏里这里是${zh}的名字，由你的这局游戏决定。`;
}
