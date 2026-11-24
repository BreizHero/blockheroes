// Règles propres au donjon de Tilo : monstres, portes, clés, levier et grilles.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLevel, simulate } from "../src/platform/engine.js";
import { rules } from "../src/games/donjon/rules.js";

const niveau = (nom) => parseLevel(JSON.parse(fs.readFileSync(new URL(`../src/games/donjon/levels/${nom}.json`, import.meta.url))), nom, rules);
const A = { type: "avancer" }, O = { type: "ouvrir" }, F = { type: "frapper" }, L = { type: "activer" }, D = { type: "tourner_droite" };

test("donjon : marcher sur un monstre réveillé, c'est perdu", () => {
  assert.equal(simulate(niveau("02-l-epee-de-bois"), [A], rules).outcome, "monstre");
});

test("donjon : frapper dans le vide ne marche pas", () => {
  assert.equal(simulate(niveau("01-le-premier-coffre"), [F], rules).outcome, "actionfail");
});

test("donjon : une porte ne s'ouvre pas sans clé, et reste un mur", () => {
  const l1 = niveau("01-le-premier-coffre");
  assert.equal(simulate(l1, [A, A, A], rules).outcome, "crash");
  assert.equal(simulate(l1, [A, A, O, O, O], rules).outcome, "actionfail");
});

test("donjon : ouvrir une porte sans clé dans la poche", () => {
  const l = parseLevel({ carte: ["#####", "#TDP#", "#####"], direction: "est", blocs: ["avancer", "ouvrir"] }, "essai", rules);
  assert.equal(simulate(l, [O], rules).outcome, "sanscle");
});

test("donjon : la grille reste fermée tant que le levier n'est pas actionné", () => {
  const l = niveau("03-le-levier");
  assert.equal(simulate(l, [A, A, A, D, A], rules).outcome, "crash");
  assert.equal(simulate(l, [A, A, L, A, D, A, A], rules).outcome, "win");
});

test("donjon : il faut ouvrir tous les coffres", () => {
  assert.equal(simulate(niveau("04-la-salle-aux-tresors"), Array(8).fill(A), rules).outcome, "targets");
});
