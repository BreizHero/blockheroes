// La règle de la main droite sort de tout labyrinthe parfait : on la vérifie sur beaucoup de labyrinthes, pas seulement ceux des niveaux.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLevel, simulate } from "../src/platform/engine.js";
import { rules } from "../src/games/labyrinthe/rules.js";
import { SOLUTIONS } from "./solutions/labyrinthe.js";

test("labyrinthe : la main droite gagne sur 150 labyrinthes de tailles différentes", () => {
  const programme = SOLUTIONS["03-la-main-sur-le-mur"];
  for (let i = 0; i < 150; i++) {
    const [{ carte }] = rules.generer({ nombre: 1, largeur: 2 + (i % 7), hauteur: 2 + (i % 5), graine: `essai-${i}` });
    const niveau = parseLevel({ carte, blocs: [], meilleur: 1, maxPas: 5000 }, "test", rules);
    assert.equal(simulate(niveau, programme, rules).outcome, "win", carte.join("\n"));
  }
});

test("labyrinthe : une graine donne toujours les mêmes labyrinthes, « jour » change chaque jour", () => {
  const spec = { nombre: 2, largeur: 4, hauteur: 3, graine: "x" };
  assert.deepEqual(rules.generer(spec), rules.generer(spec));
  assert.notDeepEqual(rules.generer(spec), rules.generer({ ...spec, graine: "y" }));
  assert.equal(rules.generer({ ...spec, graine: "jour" }).length, 2);
});

test("labyrinthe : un programme qui marche sur une carte mais pas sur les autres échoue (variantes)", async () => {
  const { simulateAll } = await import("../src/platform/engine.js");
  const niveau = parseLevel({ carte: ["#######", "#R...##", "####.##", "####S##", "#######"], blocs: [], meilleur: 1,
    variantes: [{ carte: ["#########", "#R.....##", "######.##", "######.##", "######S##", "#########"] }] }, "t", rules);
  const A = { type: "avancer" }, D = { type: "tourner_droite" };
  const fixe = [A, A, A, D, A, A];
  assert.equal(simulate(niveau, fixe, rules).outcome, "win");
  assert.notEqual(simulateAll(niveau, fixe, rules).outcome, "win");
});
