// Défense de Farah : chaque niveau demande une idée de plus, les programmes plus simples doivent échouer.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLevel, simulateAll } from "../src/platform/engine.js";
import { rules } from "../src/games/defense/rules.js";
import { SOLUTIONS } from "./solutions/defense.js";

const niveau = (id) => parseLevel(JSON.parse(fs.readFileSync(new URL(`../src/games/defense/levels/${id}.json`, import.meta.url), "utf8")), id, rules);

for (const [programme, sur, issue] of [
  ["02-haut-et-bas", "03-tout-le-terrain", "but"], // deux « si » à la suite : Farah oscille quand des joueurs sont des deux côtés
  ["01-un-seul-couloir", "02-haut-et-bas", "but"], // sans se déplacer, elle laisse passer les autres voies
  ["03-tout-le-terrain", "04-les-balles", "sansballe"], // sans recharger, plus de balle
  ["03-tout-le-terrain", "06-le-grand-match", "sansballe"],
  ["04-les-balles", "06-le-grand-match", "but"],
]) {
  test(`défense : le programme de « ${programme} » échoue sur « ${sur} » (${issue})`, () => {
    assert.equal(simulateAll(niveau(sur), SOLUTIONS[programme], rules).outcome, issue);
  });
}

test("défense : un seul tir par tour, et un tir dans le vide est une erreur", () => {
  const n = niveau("01-un-seul-couloir");
  assert.equal(simulateAll(n, [{ type: "tirer" }], rules).outcome, "actionfail");
  assert.equal(simulateAll(n, [{ type: "si", cond: "ennemi_ici", body: [{ type: "tirer" }, { type: "tirer" }] }], rules).outcome, "actionfail");
});

test("défense : sortir du terrain est une erreur", () => {
  assert.equal(simulateAll(niveau("01-un-seul-couloir"), [{ type: "monter" }, { type: "monter" }], rules).outcome, "crash");
});
