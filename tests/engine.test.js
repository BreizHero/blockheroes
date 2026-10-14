// Tests du moteur et de tous les niveaux de tous les jeux, sans navigateur : npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseLevel, simulate, countNodes, walkNodes } from "../src/platform/engine.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const gamesDir = path.join(here, "../src/games");
const games = fs.readdirSync(gamesDir).filter((g) => fs.existsSync(path.join(gamesDir, g, "rules.js")));

const loadGame = async (id) => {
  const { rules } = await import(`../src/games/${id}/rules.js`);
  const dir = path.join(gamesDir, id, "levels");
  const levels = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()
    .map((f) => parseLevel(JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")), f.replace(".json", ""), rules));
  const solutionsFile = path.join(here, "solutions", `${id}.js`);
  const { SOLUTIONS } = fs.existsSync(solutionsFile) ? await import(`./solutions/${id}.js`) : { SOLUTIONS: {} };
  return { rules, levels, SOLUTIONS };
};

for (const id of games) {
  const { rules, levels, SOLUTIONS } = await loadGame(id);

  for (const l of levels) {
    test(`${id} / ${l.id} : la solution de référence gagne avec le nombre de blocs annoncé`, () => {
      const program = SOLUTIONS[l.id];
      assert.ok(program, `solution manquante dans tests/solutions/${id}.js`);
      assert.equal(simulate(l, program, rules).outcome, "win");
      assert.equal(countNodes(program), l.best, "« meilleur » ne correspond pas à la solution");
      if (l.max) assert.ok(countNodes(program) <= l.max, "la solution dépasse « max »");
    });
    test(`${id} / ${l.id} : la solution n'utilise que les blocs proposés`, () => {
      const used = new Set();
      walkNodes(SOLUTIONS[l.id], (n) => used.add(n.type));
      for (const t of used) assert.ok(l.tools.includes(t), `bloc « ${t} » absent de la palette`);
    });
    if (l.depart) {
      test(`${id} / ${l.id} : le programme de départ est bogué mais n'utilise que les blocs proposés`, () => {
        assert.notEqual(simulate(l, l.depart, rules).outcome, "win", "le programme de départ ne doit pas déjà gagner");
        const used = new Set();
        walkNodes(l.depart, (n) => used.add(n.type));
        for (const t of used) assert.ok(l.tools.includes(t), `bloc « ${t} » absent de la palette`);
      });
    }
  }
}

test("crabe : se cogner contre le corail", async () => {
  const { rules, levels } = await loadGame("crabe");
  const l = levels.find((x) => x.id === "02-le-virage");
  assert.equal(simulate(l, [{ type: "avancer" }, { type: "avancer" }, { type: "avancer" }], rules).outcome, "crash");
});

test("crabe : programme trop court", async () => {
  const { rules, levels } = await loadGame("crabe");
  assert.equal(simulate(levels[0], [{ type: "avancer" }], rules).outcome, "short");
});

test("crabe : boucle infinie détectée", async () => {
  const { rules, levels } = await loadGame("crabe");
  const l = levels.find((x) => x.id === "07-le-tourbillon");
  assert.equal(simulate(l, [{ type: "controls_whileUntil", mode: "UNTIL", cond: { type: "condition_jeu", cond: "arrivee" }, body: [{ type: "controls_if", ifs: [{ cond: { type: "condition_jeu", cond: "gauche" }, body: [{ type: "avancer" }] }] }] }], rules).outcome, "boucle");
});

test("crabe : coquillage oublié", async () => {
  const { rules, levels } = await loadGame("crabe");
  const l = levels.find((x) => x.id === "06-les-coquillages");
  const r = simulate(l, Array.from({ length: 6 }, () => ({ type: "avancer" })), rules);
  assert.equal(r.outcome, "targets");
  assert.equal(r.left, 3);
});

test("dragon : souffler sans lanterne devant échoue", async () => {
  const { rules, levels } = await loadGame("dragon");
  assert.equal(simulate(levels[1], [{ type: "souffler" }], rules).outcome, "actionfail");
});

test("dragon : une lanterne bloque le passage", async () => {
  const { rules, levels } = await loadGame("dragon");
  const l = levels.find((x) => x.id === "02-premiere-lanterne");
  const p = [{ type: "avancer" }, { type: "avancer" }, { type: "tourner_gauche" }, { type: "avancer" }];
  assert.equal(simulate(l, p, rules).outcome, "crash");
});

test("dragon : arriver au nid sans tout allumer ne suffit pas", async () => {
  const { rules, levels } = await loadGame("dragon");
  const l = levels.find((x) => x.id === "02-premiere-lanterne");
  const r = simulate(l, [1, 2, 3, 4].map(() => ({ type: "avancer" })), rules);
  assert.equal(r.outcome, "targets");
  assert.equal(r.left, 1);
});

test("carte invalide refusée", async () => {
  const { rules } = await loadGame("crabe");
  assert.throws(() => parseLevel({ carte: ["#C.#", "##"], blocs: [], meilleur: 1 }, "test", rules));
});

test("football : tirer sans voir le but est raté", async () => {
  const { rules, levels } = await loadGame("football");
  assert.equal(simulate(levels[0], [{ type: "tirer" }], rules).outcome, "actionfail");
});

test("football : on ne peut pas entrer dans le but", async () => {
  const { rules, levels } = await loadGame("football");
  const r = simulate(levels[0], [{ type: "avancer" }, { type: "avancer" }, { type: "avancer" }, { type: "tourner_droite" }, { type: "avancer" }, { type: "avancer" }], rules);
  assert.equal(r.outcome, "crash");
});

test("football : marquer sans faire la passe", async () => {
  const { rules, levels } = await loadGame("football");
  const l = levels.find((x) => x.id === "04-le-une-deux");
  const r = simulate(l, [{ type: "tourner_droite" }, { type: "avancer" }, { type: "avancer" }, { type: "tourner_gauche" }, { type: "tirer" }], rules);
  assert.equal(r.outcome, "targets");
  assert.equal(r.left, 1);
});

test("football : une seule boucle ne suffit pas pour l'échauffement", async () => {
  const { levels } = await loadGame("football");
  const l = levels.find((x) => x.id === "06-l-echauffement");
  const plat = [{ type: "controls_repeat_ext", times: 3, body: [{ type: "avancer" }, { type: "avancer" }, { type: "avancer" }, { type: "tourner_droite" }, { type: "avancer" }, { type: "tourner_gauche" }] }, { type: "tirer" }];
  assert.ok(countNodes(plat) > l.max);
});

