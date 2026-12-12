// Sample names for placeholders (v5): src/sample-names.js and its use in src/name-fill.js.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sampleKind, storySampler, ownEmpire, hashString, sampleNote } from "../src/sample-names.js";
import { fillNames, plainNames, OPEN, SEP, CLOSE } from "../src/name-fill.js";

const pools = JSON.parse(readFileSync(new URL("../public/data/sample-names.json", import.meta.url), "utf8"));
const own = ownEmpire(pools, "");

test("the pools hold the game's names in both languages", () => {
  assert.ok(pools.empires.length >= 20, "ready-made empires");
  assert.ok(pools.stars.length >= 100, "star names");
  for (const e of pools.empires) {
    for (const k of ["empire", "species", "plural", "capital", "system"]) {
      assert.ok(e[k].zh && e[k].en, `${e.key} ${k}`);
      assert.doesNotMatch(e[k].en + e[k].zh, /[\[\]$£§]/, `${e.key} ${k} is plain text`);
    }
    assert.ok(pools.lists[e.list]?.characters.length, `${e.key}'s name list has characters`);
  }
  for (const s of pools.stars) assert.match(s.zh, /[㐀-鿿]/, `${s.en} has its Chinese name`);
});

test("hash is fixed (seeded, never chance)", () => {
  assert.equal(hashString("horizon-signal|person|own|root.getleadername"), hashString("horizon-signal|person|own|root.getleadername"));
  assert.notEqual(hashString("a"), hashString("b"));
  assert.equal(hashString(""), 0x811c9dc5);
});

test("what a placeholder names: from its getter and its reviewed phrase", () => {
  const k = (key, en, extra = {}) => sampleKind(key, { zh: "x", en, ...extra });
  assert.deepEqual(k("Root.GetName", "our empire"), { kind: "empire", own: true });
  assert.deepEqual(k("Root.Capital.GetName", "our capital"), { kind: "capital", own: true });
  assert.deepEqual(k("Root.GetName", "this planet"), { kind: "planet", own: false });
  assert.deepEqual(k("Root.GetStarName", "this system"), { kind: "system", own: false });
  assert.deepEqual(k("FromFrom.GetName", "the other empire"), { kind: "empire", own: false });
  assert.deepEqual(k("Leader.GetName", "the previous scientist"), { kind: "person", own: true });
  assert.deepEqual(k("Root.GetRulerName", "the ruler"), { kind: "ruler", own: true });
  assert.deepEqual(k("ship.GetName", "our science ship"), { kind: "ship", own: true });
  assert.deepEqual(k("Root.GetSpeciesNamePlural", "our people"), { kind: "plural", own: true });
  assert.deepEqual(k("Root.GetSpeciesName", "the species"), { kind: "species", own: false });
  // kept as phrases: many, an adjective, a title, a pronoun, an enclave, a phrase left out, a default
  assert.equal(k("Root.GetSpeciesNamePlural", "natives"), null);
  assert.equal(k("Root.GetAdj", "our"), null);
  assert.equal(k("Root.GetRulerTitle", "ruler"), null);
  assert.equal(k("Root.GetSheHe", "they"), null);
  assert.equal(k("x.GetName", "the enclave"), null);
  assert.equal(k("x.GetName", "the fallen empire"), null);
  assert.equal(k("x.GetName", "these ships"), null);
  assert.equal(k("x.GetName", "this asteroid"), null);
  assert.equal(k("x.GetName", "", { omit: ["zh", "en"] }), null);
  assert.equal(k("x.GetName", "this name", { default: true }), null);
});

test("a story's samples are stable, distinct and the same in both languages", () => {
  const a = storySampler(pools, "horizon-signal", own);
  const b = storySampler(pools, "horizon-signal", own);
  const entry = { zh: "前一位科学家", en: "the previous scientist" };
  const one = a("Leader.GetName", entry);
  assert.ok(one?.zh && one?.en);
  // the same in every chapter (same key) and on every visit (a new sampler)
  assert.deepEqual(a("Leader.GetName", entry), one);
  assert.deepEqual(b("leader.GetName", entry), one, "case of the scope does not matter");
  // a person from the reader's own empire takes a name of its people
  assert.ok(pools.lists[own.list].characters.some((c) => c.en === one.en && c.zh === one.zh));
  // two people in one story never share a name
  const other = a("Captain.GetName", { zh: "舰长", en: "the captain" });
  assert.notEqual(other.en, one.en);
  // planets are named after a star, in the game's own format
  const planet = a("Root.GetName", { zh: "这颗星球", en: "this planet" });
  assert.match(planet.en, / (?:II|III|IV|V|VI|VII)$/);
  assert.ok(pools.stars.some((s) => planet.en.startsWith(s.en + " ") && planet.zh.startsWith(s.zh)));
  // another story gives other names (seeded by the story id)
  const c = storySampler(pools, "the-shroud", own);
  const several = ["A", "B", "C", "D", "E"].map((x) => c(`${x}.GetName`, { zh: "这颗星球", en: "this planet" }).en);
  const here = ["A", "B", "C", "D", "E"].map((x) => a(`${x}.GetName`, { zh: "这颗星球", en: "this planet" }).en);
  assert.notDeepEqual(several, here);
});

test("the reader's own empire is one archive-wide sample, chosen in the profile", () => {
  const our = { zh: "我们的帝国", en: "our empire" };
  const x = storySampler(pools, "story-a", own)("Root.GetName", our);
  const y = storySampler(pools, "story-b", own)("root.GetName", our);
  assert.deepEqual([x.zh, x.en], [own.empire.zh, own.empire.en]);
  assert.deepEqual([y.zh, y.en], [x.zh, x.en]);
  const second = ownEmpire(pools, pools.empires[1].key);
  assert.equal(storySampler(pools, "story-a", second)("Root.GetName", our).en, pools.empires[1].empire.en);
  // another empire in a story is never the reader's own
  for (const id of ["s1", "s2", "s3", "s4", "s5", "s6"]) {
    assert.notEqual(storySampler(pools, id, own)("From.GetName", { zh: "另一个帝国", en: "the other empire" }).en, own.empire.en);
  }
  // without pools or without an empire: no samples
  assert.equal(storySampler(null, "s", own)("Root.GetName", our), null);
  assert.equal(storySampler(pools, "s", null)("Root.GetName", our), null);
});

test("fillNames puts a sample in as a name, marked, with an example note in the reader's language", () => {
  const chapterNames = {
    "Leader.GetName": { zh: "这位科学家", en: "the scientist" },
    "Root.GetName": { zh: "我们的帝国", en: "our empire" },
    "Root.GetStarName": { zh: "这个星系", en: "this system" },
    "Root.GetAdj": { zh: "我方", en: "our" },
  };
  const sample = storySampler(pools, "test-story", own);
  const fill = (s, lang) => fillNames(s, { lang, chapterNames, sample });
  const en = fill("A scientist by the name of [Leader.GetName] reports from the [Root.GetStarName] system to the [Root.GetAdj] fleet.", "en");
  const person = sample("Leader.GetName", chapterNames["Leader.GetName"]);
  const star = sample("Root.GetStarName", chapterNames["Root.GetStarName"]);
  // the frame that only introduces a name is kept now that there is a name; an adjective stays a phrase
  assert.equal(plainNames(en), `A scientist by the name of ${person.en} reports from the ${star.en} system to the our fleet.`.replace("the our", "our"));
  assert.ok(en.includes(OPEN + sampleNote(chapterNames["Leader.GetName"], "en") + SEP + person.en + CLOSE), "marked with the example note");
  assert.match(sampleNote(chapterNames["Leader.GetName"], "en"), /^An example name\. .*the scientist.*your game/);
  const zh = fill("[Leader.GetName]在[Root.GetStarName]星系向[Root.GetName]报告。", "zh");
  assert.equal(plainNames(zh), `${person.zh}在${star.zh}星系向${own.empire.zh}报告。`);
  assert.match(zh, /示例名称。游戏里这里是这位科学家的名字/);
  // a person's name drops the article; an empire's keeps it
  assert.equal(plainNames(fill("We met the [Leader.GetName].", "en")), `We met ${person.en}.`);
  // without a sampler (search, other stories): the reviewed phrases, as before
  assert.equal(plainNames(fillNames("[Leader.GetName] reports.", { lang: "en", chapterNames })), "The scientist reports.");
});

test("a bare title before a sample name says its noun: our ruler Dolores Muwanga", () => {
  const chapterNames = { "Root.Owner.Ruler.GetTitle": { zh: "我们的", en: "our" }, "Root.Owner.Ruler.GetRegnalName": { zh: "统治者", en: "ruler" } };
  const sample = storySampler(pools, "test-story", own), s = "[Root.Owner.Ruler.GetTitle] [Root.Owner.Ruler.GetRegnalName]";
  const ruler = sample("Root.Owner.Ruler.GetRegnalName", chapterNames["Root.Owner.Ruler.GetRegnalName"]);
  assert.equal(plainNames(fillNames(`${s} has spoken.`, { lang: "en", chapterNames, sample })), `Our ruler ${ruler.en} has spoken.`);
  assert.equal(plainNames(fillNames(`${s.replace(" ", "")}讲话了。`, { lang: "zh", chapterNames, sample })), `我们的统治者${ruler.zh}讲话了。`);
  assert.equal(plainNames(fillNames(`${s} has spoken.`, { lang: "en", chapterNames })), "Our ruler has spoken.");
});

test("the reader turns samples off with the empire profile's setting (no sampler: phrases)", () => {
  const src = readFileSync(new URL("../src/app.js", import.meta.url), "utf8");
  assert.match(src, /sampleChoice === "off"/);
  assert.match(src, /data-profile-samples/);
  assert.match(src, /remember\("st-samples"/);
});

test("search never indexes sample names", () => {
  const src = readFileSync(new URL("../scripts/build-search-index.mjs", import.meta.url), "utf8");
  assert.doesNotMatch(src, /sample/i);
});

test("one phrase names one referent in a story; the words before a name say whose it is", () => {
  const a = storySampler(pools, "event-colony-3005", own);
  const knight = { zh: "这位黑暗骑士", en: "the dark knight" };
  assert.deepEqual(a("event_target:dark_knight.GetName", knight), a("Root.Leader.GetName", knight), "same phrase, same name");
  // "military unit [X]": a machine's name
  const b = storySampler(pools, "contingency", own);
  const unit = b("Root.GetName", { zh: "这位", en: "the commander" }, { before: "terminated military unit " });
  const machines = Object.values(pools.lists).filter((l) => l.machine).flatMap((l) => l.characters.map((c) => c.en));
  assert.ok(machines.includes(unit.en), `${unit.en} is a machine name`);
  // "our [X]" with a ruler reached from another scope: our ruler
  const c = storySampler(pools, "origin_legendary_leader", own);
  const ruler = c("FromFrom.GetRulerName", { zh: "统治者", en: "ruler" }, { before: "Enamored with their new form, our " });
  assert.equal(ruler.own, true);
  assert.equal(ruler.en, own.ruler.en, "our ruler is the sample empire's ruler");
  // the note always names what the game puts there, with its article
  assert.match(sampleNote({ zh: "这位", en: "the commander" }, "zh", "person"), /这位人物的名字/);
  assert.match(sampleNote({ zh: "恒星", en: "star" }, "en", "system"), /the name of the star,/);
});

test("a real story's names do not depend on the order the reader asks for them", () => {
  for (const id of ["horizon-signal", "origin_legendary_leader", "event-colony-3005", "cetana"]) {
    const story = JSON.parse(readFileSync(new URL(`../public/stories/${id}.json`, import.meta.url), "utf8"));
    const uses = story.chapters.flatMap((c) => Object.entries(c.names || {}).map(([k, e]) => [k, e]));
    const forward = storySampler(pools, id, own, story.chapters);
    const backward = storySampler(pools, id, own, story.chapters);
    const a = uses.map(([k, e]) => forward(k, e)?.en ?? null);
    const b = [...uses].reverse().map(([k, e]) => backward(k, e)?.en ?? null).reverse();
    assert.deepEqual(a, b, id);
    assert.ok(a.some(Boolean), `${id} has samples`);
    // the same in both languages: one pick gives both texts
    for (const [k, e] of uses) {
      const n = forward(k, e);
      if (n) assert.ok(n.zh && n.en, `${id} ${k}`);
    }
  }
});

test("one planet reached by different keys is one name; two in one chapter are two", () => {
  // the L-Cluster anomaly's planet is [From.GetName] there and [gray_homeworld.GetName] in Gray's call (graygoo.400 saves it)
  const story = JSON.parse(readFileSync(new URL("../public/stories/lcluster-gray.json", import.meta.url), "utf8"));
  const s = storySampler(pools, story.id, own, story.chapters);
  const at = (id, key) => { const c = story.chapters.find((x) => x.id === id); return s(key, c.names[key]).en; };
  assert.equal(at("anomalies:disco_gray_cat", "From.GetName"), at("graygoo.405", "gray_homeworld.GetName"));
  assert.equal(at("graygoo.400", "From.GetName"), at("graygoo.405", "gray_homeworld.GetName"));
  // "the planet" and "this world" are the same planet as "this planet"; "that planet" is another
  const planet = { zh: "这颗星球", en: "this planet" };
  const chapters = [
    { id: "a.1", texts: [{ en: "[From.GetName]", zh: "[From.GetName]" }], names: { "From.GetName": planet } },
    { id: "a.2", texts: [{ en: "[Root.GetName]", zh: "[Root.GetName]" }], names: { "Root.GetName": { zh: "这颗星球", en: "the planet" } } },
    { id: "a.3", texts: [{ en: "[x.GetName] [y.GetName] [z.GetName]", zh: "" }],
      names: { "x.GetName": { ...planet }, "y.GetName": { ...planet }, "z.GetName": { zh: "那颗星球", en: "that planet" } } },
  ];
  const t = storySampler(pools, "test-planets", own, chapters);
  const one = t("From.GetName", chapters[0].names["From.GetName"]).en;
  assert.equal(t("Root.GetName", chapters[1].names["Root.GetName"]).en, one);
  const x = t("x.GetName", chapters[2].names["x.GetName"]).en, y = t("y.GetName", chapters[2].names["y.GetName"]).en;
  assert.ok(x === one || y === one, "one of the two is the story's planet");
  assert.notEqual(x, y, "two planets in one chapter");
  assert.notEqual(t("z.GetName", chapters[2].names["z.GetName"]).en, one);
});

test("a merged story's openings name their own planets; the route's opening decides a shared chapter", () => {
  // the debris field and the atomic clock are two anomalies, two planets, in one story
  const story = JSON.parse(readFileSync(new URL("../public/stories/anomaly-ast-debris-field-1-cat-2.json", import.meta.url), "utf8"));
  const chapter = (id) => story.chapters.find((x) => x.id === id);
  const s = storySampler(pools, story.story.id, own, story.chapters, { tree: story.story.tree });
  const debris = s("Root.GetName", chapter("anomalies:ast_debris_field_1_cat_2").names["Root.GetName"]).en;
  const clock = s("Root.GetName", chapter("anomalies:atomic_clock_cat").names["Root.GetName"]).en;
  assert.notEqual(debris, clock);
  assert.equal(s("From.GetName", chapter("distar.1080").names["From.GetName"]).en, debris);
  assert.equal(s("From.GetName", chapter("distar.1045").names["From.GetName"]).en, clock);
  // a chapter both openings reach takes the reader's opening's names
  const tree = { nodes: { n0: { children: ["n1", "n2"] }, n1: { doc: "a", children: ["n3"] }, n2: { doc: "b", children: ["n4"] }, n3: { doc: "c" }, n4: { doc: "c" } } };
  const planet = () => ({ zh: "这颗星球", en: "this planet" });
  const chapters = ["a", "b", "c"].map((id) => ({ id, texts: [{ en: "[From.GetName]", zh: "[From.GetName]" }], names: { "From.GetName": planet() } }));
  const name = (opening, id) => storySampler(pools, "shared", own, chapters, { tree, opening })("From.GetName", chapters.find((c) => c.id === id).names["From.GetName"]).en;
  assert.notEqual(name("a", "a"), name("a", "b"));
  assert.equal(name("a", "c"), name("a", "a"));
  assert.equal(name("b", "c"), name("b", "b"));
  assert.equal(name(null, "c"), name("a", "a"), "opened on its own: the first opening's");
});

test("names agree: a saved target is one name, an empire's species and ruler are its own, a planet is named after its star", () => {
  const ch = (id, names) => ({ id, texts: [{ en: Object.keys(names).map((k) => `[${k}]`).join(" "), zh: "" }], names });
  const chapters = [
    ch("e.1", { "intemporal_leader.GetName": { zh: "科学家", en: "the scientist" }, "From.GetName": { zh: "另一个帝国", en: "the other empire" },
      "From.GetSpeciesName": { zh: "这个物种", en: "this species" }, "From.Ruler.GetName": { zh: "他们的统治者", en: "their ruler" } }),
    ch("e.2", { "intemporal_leader.GetName": { zh: "探险家", en: "the explorer" }, "Root.GetName": { zh: "这颗星球", en: "this planet" },
      "Root.System.GetName": { zh: "这个星系", en: "this system" }, "Root.Owner.GetName": { zh: "那个帝国", en: "that empire" } }),
  ];
  const s = storySampler(pools, "agree", own, chapters);
  const n = (c, k) => s(k, chapters.find((x) => x.id === c).names[k]);
  // a saved event target: one person, whatever the review called it in each chapter
  assert.equal(n("e.1", "intemporal_leader.GetName").en, n("e.2", "intemporal_leader.GetName").en);
  // an empire, its species and its ruler: one ready-made empire
  const empire = pools.empires.find((e) => e.empire.en === n("e.1", "From.GetName").en);
  assert.ok(empire && empire.key !== own.key);
  assert.equal(n("e.1", "From.GetSpeciesName").en, empire.species.en);
  const ruler = n("e.1", "From.Ruler.GetName").en;
  assert.ok(ruler === empire.ruler?.en || pools.lists[empire.list].characters.some((c) => c.en === ruler), ruler);
  // two empires in a story are two ready-made empires
  assert.notEqual(n("e.2", "Root.Owner.GetName").en, empire.empire.en);
  // a planet is named after its own system's star
  assert.ok(n("e.2", "Root.GetName").en.startsWith(n("e.2", "Root.System.GetName").en + " "));
  assert.ok(n("e.2", "Root.GetName").zh.startsWith(n("e.2", "Root.System.GetName").zh));
});

test("an empire the game names its own way keeps its phrases with its kin; a named empire's other names follow it", () => {
  const ch = (id, names) => ({ id, texts: [{ en: Object.keys(names).map((k) => `[${k}]`).join(" "), zh: "" }], names });
  // War in Heaven: the sleepers are awakened empires; "the rival empire" is one too (the story's empires are special)
  const wih = [ch("w.1", { "FirstSleeper.GetName": { zh: "先醒的帝国", en: "the first empire", note: { en: "the first awakened empire" } },
    "FirstSleeper.GetSpeciesName": { zh: "先醒种族", en: "the first species" }, "From.GetName": { zh: "宿敌帝国", en: "the rival empire" } })];
  const w = storySampler(pools, "wih", own, wih);
  for (const k of Object.keys(wih[0].names)) assert.equal(w(k, wih[0].names[k]), null, k);
  // a crisis country is no ready-made empire, whatever the phrase
  const crisis = [ch("c.1", { "crisis_country.GetName": { zh: "另一个帝国", en: "the other empire" }, "From.GetName": { zh: "另一个帝国", en: "the other empire" },
    "Root.Owner.GetName": { zh: "那个帝国", en: "that empire" } })];
  const c = storySampler(pools, "crisis", own, crisis);
  assert.equal(c("crisis_country.GetName", crisis[0].names["crisis_country.GetName"]), null);
  // the real name of a named empire is its name
  const fc = [ch("f.1", { "This.ContactCountry.GetName": { zh: "那个帝国", en: "other empire" }, "This.ContactCountry.GetRealName": { zh: "这个文明", en: "the civilisation" } })];
  const f = storySampler(pools, "fc", own, fc);
  assert.equal(f("This.ContactCountry.GetRealName", fc[0].names["This.ContactCountry.GetRealName"]).en, f("This.ContactCountry.GetName", fc[0].names["This.ContactCountry.GetName"]).en);
});

test("the reader's own and another's: Root and its capital are ours; a review override wins over the phrase", () => {
  const ch = (id, names) => ({ id, texts: [{ en: Object.keys(names).map((k) => `[${k}]`).join(" "), zh: "" }], names });
  const chapters = [ch("o.1", {
    "Root.GetSpeciesName": { zh: "这个物种", en: "the species" },
    "Root.Capital.GetName": { zh: "首都", en: "the capital", note: { en: "In the game, your capital's name appears here." } },
    "Root.Owner.Ruler.GetRegnalName": { zh: "统治者", en: "the ruler" },
    "This.GetName": { zh: "我们的帝国", en: "our empire", sample: "other" },
    "From.GetName": { zh: "另一个帝国", en: "the other empire" }, "From.GetAdj": { zh: "其他", en: "other" },
  })];
  const s = storySampler(pools, "ours", own, chapters);
  const n = (k) => s(k, chapters[0].names[k])?.en;
  assert.equal(n("Root.GetSpeciesName"), own.species.en);
  assert.equal(n("Root.Capital.GetName"), own.capital.en);
  assert.equal(n("Root.Owner.Ruler.GetRegnalName"), own.ruler.en);
  // "our empire" in a rival's mouth, said so by the review
  assert.notEqual(n("This.GetName"), own.empire.en);
  // another empire is of another people, and its adjective is its own
  const e = pools.empires.find((x) => x.empire.en === n("From.GetName"));
  assert.notEqual(e.species.en, own.species.en);
  assert.equal(n("From.GetAdj"), e.adjective.en);
  // "none" keeps the phrase
  assert.equal(s("From.GetName", { ...chapters[0].names["From.GetName"], sample: "none" }), null);
});
