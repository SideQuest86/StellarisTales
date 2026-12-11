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
const SHIP = /\b(?:ship|vessel|probe|starship|cruiser|corvette|destroyer|battleship|titan|arkship|freighter|constructor|colony ship|science ship|survey ship|fleet)$/;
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
/** The reviewed phrase as the name of a referent: "this planet", "the planet", "that planet" and "this world" are one planet, "the star"
 *  and "this system" one system ("that planet" points back; a second planet in the same chapter is kept apart by the chapter). */
function phraseOf(kind, entry) {
  let en = String(entry.en || "").toLowerCase().trim().replace(/[’']s$/, "").replace(/\s+/g, " ");
  if (kind === "planet" || kind === "system") en = en.replace(/^(?:the|this|that)\b/, "this");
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

// The game's scope words: a key that starts with one names something relative to the event (From is whoever fired it); any
// other start is a saved event target (gray_homeworld, intemporal_leader), one object for the whole chain.
const SCOPE_WORDS = /^(?:root|this|from|fromfrom|fromfromfrom|fromfromfromfrom|prev|prevprev|prevprevprev|prevprevprevprev|owner|controller|space_owner|solar_system|system|star|planet|leader|ruler|heir|capital|capital_scope|species|fleet|ship|country|empire|overlord|federation|pop|army|orbit|galactic_object|starbase|scope|first_contact|contact_country|target)$/;
const chainOf = (key) => {
  const parts = String(key).split("|")[0].replace(/^event_target:/i, "").toLowerCase().split(".");
  parts.pop();
  if (parts[0] === "this") parts[0] = "root";
  if (parts[0] === "root" && parts.length > 1) parts.shift(); // (Owner is Root.Owner)
  return parts;
};
// An empire the game names in its own way (fallen, awakened, a crisis, pre-FTL…), read from the review's phrase and note or
// from the saved target's own name (crisis_country, outraged_FE, FirstSleeper): it and its kin keep their phrases.
const SPECIAL_WORDS = /\b(?:fallen|enclave|pre-ftl|primitive|assimilator|marauder|horde|crisis|awakened|guardian|shroud|sleeper|scourge|unbidden|contingency|khan)\b|堕落|觉醒|天灾|前FTL|原始|掠夺者|大汗/i;
const SPECIAL_CHAIN = /fallen|crisis|pre_?ftl|primitive|marauder|enclave|sleeper|awakened|warinheavenfe|(?:^|_)fe(?:_|$)|assimilator|horde|curator|artisan|caravan|guardian|scourge|unbidden|contingency|khan/;
const EMPIRE_TAIL = /^Get(?:Name|RealName|SpeciesName|SpeciesNamePlural|NamePlural|Adj|SpeciesAdj)$/;
// The review says an empire is the reader's own ("our people", "members of our species", "your empire's name appears here"):
// every name of that scope in the chapter is then the reader's own (its species, its ruler).
const OURS = /^(?:our|your)$|^我们的?$|^(?:our|your)\s+(?:empire|people|species|kind|nation|ruler|leader|capital|civili[sz]ation|homeworld|government|realm|country)\b|\b(?:of|among) (?:our|your) (?:species|people|kind|empire)\b|^我们的?(?:帝国|人民|物种|统治者|首都|文明)/;
const OURS_NOTE = /\byour (?:empire|species|ruler|capital|country|civili[sz]ation|people)\b/;
// What an empire's people, ruler and ships hang off: "From.Ruler" and "From.Species" belong to the empire at "From".
const ownerChain = (chain) => (/^(?:ruler|leader|heir|species|capital|capital_scope|home_planet)$/.test(chain.at(-1) || "") ? chain.slice(0, -1) : chain);
const ownerKey = (chain) => ownerChain(chain).join(".") || "root"; // (Ruler.GetName: the root's own ruler)

/**
 * Sample names for one story: a function (key, entry, context) -> { zh, en, kind, own } | null.
 * pools: public/data/sample-names.json; storyId: the story; own: ownEmpire(...); chapters: the story's chapters (their
 * `names` and texts); tree: the story map (story.tree), opening: the doc the reader's route began at (a story's opening).
 *
 * Every name of the story is assigned when the sampler is made, from the whole story in a fixed order (openings, chapter ids,
 * keys), so the reader's order (the map before the text, a chapter opened from a link) never changes a name: the same story
 * always gives the same name, on every visit. What a placeholder names is read from its first occurrence, with the text right
 * before it ("our " makes a person or a ruler one of ours, "military unit " a machine).
 *
 * One referent, one name, within each opening's routes (a merged story's other openings are readings of their own):
 * - a reviewed phrase ("the dark knight", "this planet") is one referent whatever key the game reaches it by; two keys with
 *   one phrase in one chapter are two;
 * - a saved event target (gray_homeworld, intemporal_leader) is one referent in every chapter, whatever its phrase;
 * - a chapter's placeholder entry with `referent` (content/stories placeholderDocs) is one referent with every entry of the
 *   story with that label (the review's word, where the phrase is not enough); `sample` says whose it is: "own" (the
 *   reader's), "other" (another's, though the phrase says "our": a rival speaking) or "none" (keep the phrase).
 * And names agree with each other: an empire, its species, people, ruler, homeworld and ships come from one of the game's
 * ready-made empires (linked in a chapter by their keys: [From.GetName], [From.GetSpeciesName], [From.Ruler.GetName]); a planet
 * is named after its system's star ([From.GetName] and [From.System.GetName]; or the one system the opening names). An empire
 * the game names in its own way (fallen, awakened, a crisis, pre-FTL: by phrase, note or saved target) keeps its phrases with
 * its kin, and so does every other empire of a story where such empires are as many as the rest. Names do not repeat within a
 * story while the pool lasts.
 */
export function storySampler(pools, storyId, own, chapters = [], { tree = null, opening = null } = {}) {
  if (!pools || !own) return () => null;
  // (another empire is of another people: a second human empire beside the reader's humans reads as the reader's own)
  const others = pools.empires.filter((e) => e.key !== own.key && e.species.en !== own.species.en);
  const ownList = pools.lists[own.list];
  const machineLists = Object.keys(pools.lists).filter((k) => pools.lists[k].machine).sort();
  const taken = new Set(), takenEmpires = new Set();
  const pick = (pool, seed, label = (x) => x.en, used = taken) => {
    if (!pool?.length) return null;
    const start = hashString(seed) % pool.length;
    for (let i = 0; i < pool.length; i++) {
      const item = pool[(start + i) % pool.length];
      if (!used.has(label(item))) return item;
    }
    return pool[start];
  };
  const shipPool = (list) => (list?.ships?.length ? list.ships : Object.keys(pools.lists).sort().flatMap((k) => pools.lists[k].ships).slice(0, 200));
  const fmt = pools.planetFormat || { zh: "$PARENT$$NUMERAL$", en: "$PARENT$ $NUMERAL$" };
  const planetOf = (star, seed) => {
    const start = hashString(seed + "|n") % ROMAN.length;
    let name = null;
    for (let i = 0; i < ROMAN.length && (!name || taken.has(name.en)); i++) {
      const n = ROMAN[(start + i) % ROMAN.length];
      name = { zh: fmt.zh.replace("$PARENT$", star.zh).replace("$NUMERAL$", n), en: fmt.en.replace("$PARENT$", star.en).replace("$NUMERAL$", n) };
    }
    return name;
  };

  // 1. The referents: one per (opening, chapter, key), grouped by phrase, label and saved target.
  const byId = new Map(chapters.map((c) => [c.id, c]));
  const scopes = routeScopes(tree, byId);
  const chapterOf = new WeakMap(); // a chapter's names entry -> its chapter id
  for (const c of chapters) for (const entry of Object.values(c.names || {})) if (entry && typeof entry === "object") chapterOf.set(entry, c.id);
  const refs = [];
  const marks = []; // placeholders of a special empire (sampled or not)
  const loose = []; // an empire's other names the phrase alone does not sample (GetRealName "the civilisation")
  const at = new Map(); // `${scope}|${chapter}|${key}` -> ref
  const clusters = new Map(); // scoped phrase id -> [{ keys, chapters }]: the referents that phrase names
  const oursIn = (c) => new Set(Object.entries(c.names || {}).filter(([, e]) => e && e.sample !== "other" && e.sample !== "none" && (e.sample === "own" || OURS.test(String(e.en || "").trim().toLowerCase()) || OURS.test(String(e.zh || "").trim()) || OURS_NOTE.test(String(e.note?.en || "").toLowerCase())))
    .map(([k]) => ownerKey(chainOf(k))));
  const othersIn = (c) => new Set(Object.entries(c.names || {}).filter(([, e]) => e && (e.sample === "other" || (e.sample !== "own" && OTHERS.test(String(e.en || "").toLowerCase())))).map(([k]) => ownerKey(chainOf(k))));
  for (const [scope, docs] of scopes) {
    // (the root's owner the review calls ours in one chapter is ours in its opening, unless a chapter calls it another's)
    const owned = new Set([...docs].flatMap((d) => [...oursIn(byId.get(d))]).filter((k) => /(?:^|\.)owner$/.test(k)));
    for (const id of [...docs].sort()) {
      const c = byId.get(id);
      const strings = chapterStrings(c);
      const others = othersIn(c);
      // (and the event's own root and its owner: a story event is the reader's, its Root their country, planet, ship or leader)
      const ours = new Set([...oursIn(c), ...[...owned, "root", "owner"].filter((k) => !others.has(k))]);
      for (const key of Object.keys(c.names || {}).sort()) {
        const entry = c.names[key];
        if (entry?.sample === "none") continue; // (the review keeps the phrase)
        const tail = String(key).split("|")[0].split(".").at(-1);
        const empireish = EMPIRE_TAIL.test(tail) && entry && !OWN.test(String(entry.en || "").trim().toLowerCase());
        const atEmpire = ownerChain(chainOf(key)).length === chainOf(key).length; // (not a leader's or a planet's name)
        if (empireish && atEmpire && (entry.sample === "own" || (entry.sample !== "other" && ours.has(ownerKey(chainOf(key))))) && !sampleKind(key, entry) && !entry.default && !entry.omit?.length
          && !OTHERS.test(String(entry.en || "").toLowerCase()) && !SPECIAL_WORDS.test(`${entry.en || ""} ${entry.zh || ""} ${entry.note?.en || ""}`)) {
          // (a name of the reader's own empire the phrase alone does not sample: "members of our species")
          const phrase = `${entry.en || ""} ${entry.note?.en || ""}`.toLowerCase();
          const kind = /Adj$/.test(tail) ? "adjective" : /Plural$/.test(tail) ? "plural" : tail === "GetSpeciesName" ? "species"
            : /^Get(?:Name|RealName)$/.test(tail) && /\b(?:empire|nation|civili[sz]ation|country|realm|state|government|polity)\b/.test(phrase) && !/\b(?:people|species|kind|fleet|ship|planet|world|leader)\b/.test(String(entry.en || "").toLowerCase()) ? "empire" : null;
          if (kind) {
            const ref = { kind, mine: true, machine: false, key: norm(key), id: `${kind}|own|${scope}|${c.id}|${key}`, scope, chapter: c.id, chain: chainOf(key), tail, entry };
            at.set(`${scope}|${c.id}|${key}`, ref);
            refs.push(ref);
          }
          continue;
        }
        if (empireish) {
          const chain = chainOf(key);
          const special = SPECIAL_WORDS.test(`${entry.en || ""} ${entry.zh || ""} ${entry.note?.en || ""}`) || (chain.length && !SCOPE_WORDS.test(chain[0]) && SPECIAL_CHAIN.test(chain[0]));
          if (special) marks.push({ scope, chapter: c.id, chain, saved: chain.length && !SCOPE_WORDS.test(chain[0]) });
          else if (atEmpire && !sampleKind(key, entry) && !entry.default && !entry.omit?.length && !/^(?:they|them|their|these|those)\b/i.test(entry.en || "")) {
            loose.push({ scope, chapter: c.id, key, entry, chain, tail });
          }
        }
        // (the reader's capital or homeworld under a bare phrase, "capital": the review's note says whose)
        const homeKey = /^Get(?:Name|HomeWorldName)$/.test(tail) && (tail === "GetHomeWorldName" || /^(?:capital|capital_scope|home_planet)$/.test(chainOf(key).at(-1) || ""));
        if (homeKey && !sampleKind(key, entry) && !entry.default && !entry.omit?.length && entry.sample !== "other"
          && (entry.sample === "own" || ours.has(ownerKey(chainOf(key)))) && !OTHERS.test(String(entry.en || "").toLowerCase()) && /\bcapital|homeworld|home world|首都|母星/i.test(`${entry.en || ""} ${entry.zh || ""}`)) {
          const ref = { kind: "capital", mine: true, machine: false, key: norm(key), id: "capital|own", scope, chapter: c.id, chain: chainOf(key), tail, entry };
          at.set(`${scope}|${c.id}|${key}`, ref);
          refs.push(ref);
          continue;
        }
        if (!sampleKind(key, entry)) continue;
        const token = `[${key}]`;
        let before = "";
        for (const t of strings) {
          const i = (t.en || "").indexOf(token), iZh = (t.zh || "").indexOf(token);
          if (i >= 0 || iZh >= 0) { before = i >= 0 ? t.en.slice(Math.max(0, i - 30), i) : t.zh.slice(Math.max(0, iZh - 8), iZh); break; }
        }
        const ref = { ...refOf(key, entry, before), scope, chapter: c.id, chain: chainOf(key), tail: String(key).split("|")[0].split(".").at(-1), entry };
        // What the key names, where it says so itself (From.Species, Root.Capital, Owner.Leader): over a vague phrase.
        const last = ref.chain.at(-1) || "";
        if (/^Get(?:Name|RealName)$/.test(ref.tail)) {
          if (last === "species") ref.kind = "species";
          else if (/^(?:leader|heir)$/.test(last)) ref.kind = "person";
          else if (last === "ruler") ref.kind = ref.mine ? "ruler" : "person";
          else if (/^(?:capital|capital_scope|home_planet|planet)$/.test(last) && ref.kind !== "capital") ref.kind = "planet";
          else if (/^(?:solar_system|system|star)$/.test(last)) ref.kind = "system";
          else if (last === "fleet") ref.kind = "ship";
        }
        const otherWords = OTHERS.test(String(entry.en || "").toLowerCase()) || SPECIAL_WORDS.test(`${entry.en || ""} ${entry.zh || ""} ${entry.note?.en || ""}`);
        // The reader's own capital and home system (Root.Capital, GetHomeWorldName, capital_scope, Root.Home_Planet.System).
        const home = ref.tail === "GetHomeWorldName" || /^(?:capital|capital_scope|home_planet)$/.test(last);
        const homeSystem = ref.kind === "system" && /^(?:capital|capital_scope|home_planet)$/.test(ref.chain.at(-2) || "");
        if (entry.sample !== "other" && (entry.sample === "own" || (!otherWords && ours.has(ownerKey(homeSystem ? ref.chain.slice(0, -1) : ref.chain)))) && ((home && /^(?:planet|capital)$/.test(ref.kind)) || homeSystem)) {
          ref.kind = homeSystem ? "system" : "capital";
          ref.mine = true;
        }
        if (entry.sample === "other") {
          // (the review says it is another's, whatever its phrase says: "our empire" in a rival's mouth)
          ref.mine = false;
          if (ref.kind === "capital") ref.kind = "planet";
          if (ref.kind === "ruler") ref.kind = "person";
        } else if (entry.sample === "own" || (ours.has(ownerKey(ref.chain)) && /^(?:empire|species|plural|ruler|person)$/.test(ref.kind) && !OTHERS.test(String(entry.en || "").toLowerCase())
          && !SPECIAL_WORDS.test(`${entry.en || ""} ${entry.zh || ""} ${entry.note?.en || ""}`))) {
          // (the reader's own empire, said so by another name of its scope in the chapter)
          if (ref.kind === "person" && (ref.chain.at(-1) === "ruler" || /^Get(?:RulerName|RegnalName)$/.test(ref.tail))) ref.kind = "ruler";
          ref.mine = true;
          ref.id = `${ref.kind}|own|${phraseOf(ref.kind, entry)}`;
        }
        ref.id = `${ref.kind}|${ref.mine ? "own" : "other"}|${phraseOf(ref.kind, entry)}`;
        if (entry.referent) {
          ref.id = `@${entry.referent}`;
        } else {
          // one referent per phrase in this opening's routes, unless the chapter already has the phrase under another key
          ref.id = `${scope}|${ref.id}`;
          const group = clusters.get(ref.id) || [];
          clusters.set(ref.id, group);
          // (two saved targets are two things: a cluster holds at most one, whatever their phrase)
          const named = ref.chain.length && !SCOPE_WORDS.test(ref.chain[0]);
          const free = group.filter((g) => !g.chapters.has(c.id) && !(named && [...g.keys].some((k) => k !== ref.key && g.named?.has(k))));
          const home = free.find((g) => g.keys.has(ref.key)) || free[0] || (group.push({ keys: new Set(), chapters: new Set() }), group.at(-1));
          home.keys.add(ref.key);
          home.chapters.add(c.id);
          if (named) (home.named ||= new Set()).add(ref.key);
          const n = group.indexOf(home);
          if (n) ref.id += `#${n + 1}`;
        }
        at.set(`${scope}|${c.id}|${key}`, ref);
        refs.push(ref);
      }
    }
  }
  const unionFind = () => {
    const up = new Map();
    const find = (x) => { while (up.has(x) && up.get(x) !== x) x = up.get(x); return x; };
    const union = (a, b) => { const [x, y] = [find(a), find(b)].sort(); if (x !== y) up.set(y, x); };
    return { find, union };
  };
  const same = unionFind();
  // (the review's own/other on a saved target holds in every chapter that names it)
  const forced = new Map();
  for (const r of refs) if (r.chain.length && !SCOPE_WORDS.test(r.chain[0]) && /^(?:own|other)$/.test(r.entry?.sample || "")) forced.set(r.key, r.entry.sample);
  for (const r of refs) {
    const f = forced.get(r.key);
    if (!f || r.entry?.sample) continue;
    if (f === "other") { r.mine = false; if (r.kind === "capital") r.kind = "planet"; if (r.kind === "ruler") r.kind = "person"; }
    else r.mine = true;
  }
  const targets = new Map();
  const labelsOf = new Map(); // saved-target key -> the review's labels for it
  for (const r of refs) if (r.id.startsWith("@")) (labelsOf.get(r.key) || labelsOf.set(r.key, new Set()).get(r.key)).add(r.id);
  for (const r of refs) {
    if (!r.chain.length || SCOPE_WORDS.test(r.chain[0]) || (labelsOf.get(r.key)?.size || 0) > 1) continue;
    const k = r.key; // (one object in every opening of the story)
    if (targets.has(k)) same.union(targets.get(k), r.id);
    else targets.set(k, r.id);
  }
  const root = (r) => same.find(r.id);

  // 2. How names agree: empires with their species, people, rulers, homeworlds and ships; planets with their systems.
  const family = unionFind(); // over referents: one ready-made empire per family
  const EMPIRE_KINDS = /^(?:empire|species|plural|adjective)$/;
  // (one thing the review names several ways, "@f3-the-target" and "@f3-the-target~adj": one family)
  const ways = new Map();
  for (const r of refs) if (r.id.startsWith("@")) { const base = r.id.split("~")[0]; if (ways.has(base)) family.union(root(ways.get(base)), root(r)); else ways.set(base, r); }
  const starOf = new Map(); // planet referent -> system referent
  const homeOf = new Set(); // planet referents that are an empire's homeworld
  const byChapter = new Map();
  for (const r of refs) (byChapter.get(`${r.scope}|${r.chapter}`) || byChapter.set(`${r.scope}|${r.chapter}`, []).get(`${r.scope}|${r.chapter}`)).push(r);
  // (an empire named in a chapter gives its other names there too: its real name, its species)
  const named = refs.filter((r) => !r.mine);
  for (const l of loose) {
    const list = byChapter.get(`${l.scope}|${l.chapter}`) || [];
    const owner = ownerChain(l.chain).join(".");
    // (in its chapter, or through a reviewed referent of its scope there: "unknown aliens" is the contact empire of the story)
    const labels = Object.entries(byId.get(l.chapter)?.names || {}).filter(([k, e]) => e?.referent && ownerChain(chainOf(k)).join(".") === owner).map(([, e]) => `@${e.referent}`);
    const here = list.find((r) => !r.mine && EMPIRE_KINDS.test(r.kind) && ownerChain(r.chain).join(".") === owner);
    const labelled = refs.find((r) => !r.mine && EMPIRE_KINDS.test(r.kind) && labels.some((l) => l.split("~")[0] === r.id.split("~")[0]));
    if (here && labelled) family.union(root(here), root(labelled)); // (one empire, however the review grouped its names)
    const partner = labelled || here
      // (or, for a real name, a species or a plural, the one empire its opening names at that key: the contact empire of a
      // first contact; a GetName left as a phrase may be what the game shows before it knows the name, "unknown aliens")
      || (l.tail !== "GetName" && ((all) => (new Set(all.map(root)).size === 1 ? all[0] : null))(named.filter((r) => r.kind === "empire" && r.scope === l.scope && ownerChain(r.chain).join(".") === owner)));
    if (!partner) continue;
    const kind = /Adj$/.test(l.tail) ? "adjective" : /Plural$/.test(l.tail) ? "plural" : l.tail === "GetSpeciesName" ? "species" : partner.kind === "empire" && /^Get(?:Name|RealName)$/.test(l.tail) ? "empire" : null;
    if (!kind) continue;
    const ref = { kind, mine: false, machine: false, key: norm(l.key), id: `${l.scope}|${l.chapter}|${l.key}`, scope: l.scope, chapter: l.chapter, chain: l.chain, tail: l.tail, entry: l.entry };
    at.set(`${l.scope}|${l.chapter}|${l.key}`, ref);
    refs.push(ref);
    list.push(ref);
    if (!list.includes(partner)) family.union(root(partner), root(ref));
  }
  for (const list of byChapter.values()) {
    const owners = new Map();
    for (const r of list) {
      if (r.mine) continue;
      const home = r.kind === "planet" && (r.tail === "GetHomeWorldName" || /^(?:capital|capital_scope|home_planet)$/.test(r.chain.at(-1) || ""));
      if (!/^(?:empire|species|plural|adjective|person|ruler|ship)$/.test(r.kind) && !home) continue;
      const k = ownerChain(r.chain).join(".");
      (owners.get(k) || owners.set(k, []).get(k)).push([r, home]);
    }
    for (const group of owners.values()) {
      if (!group.some(([r]) => EMPIRE_KINDS.test(r.kind))) continue; // (people of one scope are not an empire by themselves)
      for (const [r, home] of group) { family.union(root(group[0][0]), root(r)); if (home) homeOf.add(root(r)); }
    }
    for (const p of list) {
      if (p.kind !== "planet" || p.mine) continue;
      const here = p.chain.join(".");
      const sys = list.find((s) => s.kind === "system" && !s.mine && (s.tail === "GetStarName" ? s.chain.join(".") === here : /^(?:system|solar_system|star)$/.test(s.chain.at(-1) || "") && s.chain.slice(0, -1).join(".") === here));
      if (sys && !starOf.has(root(p))) starOf.set(root(p), root(sys));
    }
  }
  // A special empire keeps its phrases, and so do its kin: in its chapter (its scope's keys), in the whole story (a saved
  // target), and every other empire of a story where special empires are as many as the rest (War in Heaven).
  const neutral = new Set(); // families
  const kin = (r) => !r.mine && /^(?:empire|species|plural|adjective|person|ruler|ship|planet)$/.test(r.kind);
  for (const m of marks) {
    const owner = ownerChain(m.chain).join(".");
    for (const r of refs) {
      if (!kin(r) || ownerChain(r.chain).join(".") !== owner) continue;
      if (m.saved ? true : r.scope === m.scope && r.chapter === m.chapter) neutral.add(family.find(root(r)));
    }
  }
  const empireChains = (pred) => new Set(refs.filter((r) => !r.mine && EMPIRE_KINDS.test(r.kind) && pred(r)).map((r) => ownerChain(r.chain).join(".")));
  const specialChains = new Set(marks.map((m) => ownerChain(m.chain).join(".")));
  const plainChains = empireChains((r) => !neutral.has(family.find(root(r))));
  if (specialChains.size && specialChains.size >= plainChains.size) for (const r of refs) if (!r.mine && EMPIRE_KINDS.test(r.kind)) neutral.add(family.find(root(r)));

  // (a planet with no system of its own is in the one system its opening names, if it names one)
  for (const [scope] of scopes) {
    const systems = [...new Set(refs.filter((r) => r.scope === scope && r.kind === "system" && !r.mine).map(root))];
    if (systems.length !== 1) continue;
    for (const p of refs) if (p.scope === scope && p.kind === "planet" && !p.mine && !homeOf.has(root(p)) && !starOf.has(root(p))) starOf.set(root(p), systems[0]);
  }

  // 3. The names, referent by referent: own names first (they are fixed), systems before their planets, then by id.
  const given = new Map(); // referent -> name
  const empires = new Map(); // family -> ready-made empire
  const empireOf = (id) => {
    const f = family.find(id);
    if (!empires.has(f)) {
      const named = refs.some((r) => family.find(root(r)) === f && EMPIRE_KINDS.test(r.kind));
      empires.set(f, pick(others, `${storyId}|empire|${f}`, (e) => e.key, named ? takenEmpires : new Set()));
      if (named) takenEmpires.add(empires.get(f).key);
    }
    return empires.get(f);
  };
  const nameFor = (ref, id) => {
    const { kind, mine, machine } = ref;
    const seed = `${storyId}|${id}`;
    if (mine && kind === "empire") return own.empire;
    if (mine && kind === "capital") return own.capital;
    if (mine && kind === "system") return own.system;
    if (mine && kind === "species") return own.species;
    if (mine && kind === "plural") return own.plural;
    if (mine && kind === "adjective") return own.adjective;
    if (mine && kind === "ruler") return own.ruler || pick(ownList?.characters, seed);
    if (kind === "system") return pick(pools.stars, seed);
    if (kind === "planet") {
      if (homeOf.has(id) && !taken.has(empireOf(id).capital.en)) return empireOf(id).capital;
      const star = starOf.has(id) ? given.get(starOf.get(id)) : pick(pools.stars, seed + "|star");
      return star && planetOf(star, seed);
    }
    if (mine && kind === "ship") return pick(shipPool(ownList), seed);
    if (mine && kind === "person") return pick(machine && !ownList?.machine ? pools.lists[machineLists[hashString(storyId) % machineLists.length]]?.characters : ownList?.characters, seed);
    const e = empireOf(id);
    if (kind === "empire") return e.empire;
    if (kind === "species") return e.species;
    if (kind === "plural") return e.plural;
    if (kind === "adjective") return e.adjective;
    if (kind === "ship") return pick(shipPool(pools.lists[e.list]), seed);
    if (kind === "ruler" && e.ruler && !taken.has(e.ruler.en)) return e.ruler;
    // a machine character takes a machine name; anyone else, a name of their empire's people
    const list = machine && !pools.lists[e.list]?.machine ? pools.lists[machineLists[hashString(storyId) % machineLists.length]] : pools.lists[e.list];
    return pick(list?.characters, seed);
  };
  const give = (ref) => {
    const id = root(ref);
    if (given.has(id)) return given.get(id);
    const name = neutral.has(family.find(id)) && kin(ref) ? null : nameFor(ref, id);
    const out = name ? { zh: name.zh, en: name.en, kind: ref.kind, own: ref.mine } : null;
    if (out) taken.add(out.en);
    given.set(id, out);
    return out;
  };
  const rank = (r) => (r.mine ? 0 : r.kind === "system" ? 1 : 2);
  for (const r of [...refs].sort((a, b) => rank(a) - rank(b) || (root(a) < root(b) ? -1 : root(a) > root(b) ? 1 : 0))) give(r);

  const home = opening && scopes.has(opening) ? opening : null;
  return (key, entry, context = {}) => {
    if (entry?.sample === "none") return null;
    const chapter = chapterOf.get(entry);
    if (chapter !== undefined) {
      // the reader's opening if its routes reach the chapter, else the first opening that does
      const scope = home && scopes.get(home).has(chapter) ? home : [...scopes.keys()].find((s) => scopes.get(s).has(chapter));
      const ref = at.get(`${scope}|${chapter}|${key}`);
      if (ref) return give(ref);
    }
    // (a wording outside the chapters, a title's: what the same phrase names in the reader's opening)
    const ref = refOf(key, entry, String(context.before || ""));
    if (!ref) return null;
    const scoped = { ...ref, id: `${home ?? [...scopes.keys()][0]}|${ref.id}` };
    if (given.has(same.find(scoped.id))) return given.get(same.find(scoped.id));
    return give({ ...ref, id: `${storyId}|loose|${ref.id}` });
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
