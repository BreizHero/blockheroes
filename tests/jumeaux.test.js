// Les jumeaux : le même programme pour deux héros, qui doivent se coordonner.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLevel, simulate } from "../src/platform/engine.js";
import { rules } from "../src/games/jumeaux/rules.js";
import { SOLUTIONS } from "./solutions/jumeaux.js";

const niveau = (id) => parseLevel(JSON.parse(fs.readFileSync(new URL(`../src/games/jumeaux/levels/${id}.json`, import.meta.url), "utf8")), id, rules);
const avance = { type: "si", cond: "devant", body: [{ type: "avancer" }] };

test("jumeaux : chaque héros exécute tout le programme, à tour de rôle", () => {
  const r = simulate(niveau("01-deux-couloirs"), [avance], rules);
  assert.equal(r.outcome, "win");
  const dernier = r.trace.at(-1).snap.agents;
  assert.deepEqual(dernier.map((a) => [a.x, a.y]), [[6, 1], [4, 3]]);
});

test("jumeaux : sans attendre sur la plaque, la porte reste fermée et ils sont bloqués", () => {
  const r = simulate(niveau("02-la-porte"), [avance], rules);
  assert.equal(r.outcome, "bloque");
});

test("jumeaux : le programme de départ du niveau de débogage ne les fait pas gagner", () => {
  const n = niveau("03-la-plaque-oubliee");
  assert.equal(simulate(n, n.depart, rules).outcome, "bloque");
});

test("jumeaux : la chaîne demande de savoir qui l'on est", () => {
  const n = niveau("04-la-chaine");
  assert.equal(simulate(n, SOLUTIONS["02-la-porte"], rules).outcome, "bloque"); // sans « moi_ronney », Ronney attend Farah au but et Farah attend Ronney
  assert.equal(simulate(n, SOLUTIONS["04-la-chaine"], rules).outcome, "win");
});

test("jumeaux : une porte se ferme quand plus personne n'est sur sa plaque", () => {
  const n = niveau("02-la-porte");
  // Farah avance tout droit : elle quitte la plaque, la porte de Ronney se referme
  const r = simulate(n, [avance], rules);
  assert.equal(r.trace.at(-1).snap.ouvertes.D, false);
});
