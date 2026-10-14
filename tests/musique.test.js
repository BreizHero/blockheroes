// Tests du studio musique, sans navigateur : npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseLevel, compile, check, countNodes, modele } from "../src/games/musique/engine.js";
import { SOLUTIONS } from "./solutions/musique.js";
import { toolboxFor } from "../src/platform/blocks.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(here, "../src/games/musique/levels");
const levels = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()
  .map((f) => parseLevel(JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")), f.replace(".json", "")));
const N = (note, duree = 1) => ({ type: "note", note, duree: String(duree) });
const S = (son) => ({ type: "son", son, duree: "1" });

for (const l of levels) {
  test(`musique / ${l.id} : la solution de référence gagne`, () => {
    const sol = SOLUTIONS[l.id];
    assert.ok(sol, "solution manquante dans tests/solutions/musique.js");
    assert.equal(check(l, compile(sol)).outcome, "win");
    if (l.best) assert.equal(countNodes(sol), l.best, "« meilleur » ne correspond pas à la solution");
    if (l.max) assert.ok(countNodes(sol) <= l.max, "la solution dépasse « max »");
  });
  test(`musique / ${l.id} : la palette se construit`, () => {
    const { contents } = toolboxFor(l);
    assert.deepEqual(contents.map((b) => b.type), l.tools);
  });
  test(`musique / ${l.id} : blocs proposés`, () => {
    const used = new Set();
    const walk = (p = []) => p.forEach((n) => { used.add(n.type); walk(n.body); });
    SOLUTIONS[l.id].forEach(walk);
    if (SOLUTIONS[l.id].length > 1) used.add("drapeau");
    for (const t of used) assert.ok(l.tools.includes(t), `bloc « ${t} » absent de la palette`);
  });
  if (l.pistes) {
    test(`musique / ${l.id} : le modèle à écouter est la bonne réponse`, () => {
      assert.equal(check(l, modele(l)).outcome, "win");
    });
  }
}

const niveau = (id) => levels.find((l) => l.id === id);

test("musique : une fausse note est signalée avec sa position", () => {
  const r = check(niveau("01-premieres-notes"), compile([[N("do"), N("mi"), N("mi")]]));
  assert.equal(r.outcome, "faux");
  assert.equal(r.index, 1);
  assert.equal(r.attendu.son, "re");
  assert.equal(r.joue.son, "mi");
});

test("musique : une mauvaise durée est une erreur", () => {
  const r = check(niveau("01-premieres-notes"), compile([[N("do"), N("re", 2), N("mi")]]));
  assert.equal(r.outcome, "faux");
  assert.equal(r.index, 1);
});

test("musique : note en trop", () => {
  assert.equal(check(niveau("01-premieres-notes"), compile([[N("do"), N("re"), N("mi"), N("fa")]])).kind, "tropLong");
});

test("musique : il manque une piste", () => {
  assert.equal(check(niveau("05-en-meme-temps"), compile([[N("do")]])).outcome, "pistes");
});

test("musique : l'ordre des pistes n'a pas d'importance", () => {
  const [a, b] = SOLUTIONS["05-en-meme-temps"];
  assert.equal(check(niveau("05-en-meme-temps"), compile([b, a])).outcome, "win");
});

test("musique : mauvais instrument", () => {
  const sol = SOLUTIONS["06-le-groupe"];
  const r = check(niveau("06-le-groupe"), compile([sol[0], sol[1].slice(1), sol[2]]));
  assert.equal(r.outcome, "faux");
  assert.equal(r.kind, "instrument");
});

test("musique : les pistes jouent en même temps", () => {
  const p = compile([[N("do"), N("re")], [S("boum"), S("tchak"), S("boum")]]);
  assert.equal(p.pistes[1].events[0].t, 0);
  assert.equal(p.duree, 3);
});

test("musique : studio libre trop court, puis vide", () => {
  assert.equal(check(niveau("07-studio-libre"), compile([[N("do")]])).outcome, "court");
  assert.equal(check(niveau("07-studio-libre"), compile([[]])).outcome, "vide");
});

test("musique : répétition géante arrêtée", () => {
  const p = compile([[{ type: "controls_repeat_ext", times: 20, body: [{ type: "controls_repeat_ext", times: 20, body: [{ type: "controls_repeat_ext", times: 20, body: [N("do")] }] }] }]]);
  assert.ok(p.tropLong);
});
