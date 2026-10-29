// Course contre Atalanta : le temps passe à chaque pas, un programme qui marche pour une ronde ne marche pas pour toutes.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLevel, simulate, simulateAll } from "../src/platform/engine.js";
import { rules } from "../src/games/course/rules.js";
import { SOLUTIONS } from "./solutions/course.js";

const niveau = (id) => parseLevel(JSON.parse(fs.readFileSync(new URL(`../src/games/course/levels/${id}.json`, import.meta.url), "utf8")), id, rules);
const A = { type: "avancer" };

test("course : foncer tout droit se fait prendre, attendre au bon moment passe", () => {
  const n = niveau("01-le-feu-rouge");
  assert.equal(simulate(n, [A, A, A, A], rules).outcome, "pris");
  assert.equal(simulate(n, SOLUTIONS["01-le-feu-rouge"], rules).outcome, "win");
});

test("course : le programme réglé pour une seule ronde échoue quand la ronde change (variantes)", () => {
  const n = niveau("02-le-bon-moment");
  assert.equal(simulate(n, SOLUTIONS["01-le-feu-rouge"], rules).outcome, "win"); // marche pour la première ronde
  assert.equal(simulateAll(n, SOLUTIONS["01-le-feu-rouge"], rules).outcome, "pris"); // pas pour les autres
});

test("course : se croiser sans se toucher compte aussi comme être pris", () => {
  const n = parseLevel({ carte: ["#####", "#R.G#", "#####"], blocs: [], meilleur: 1, parametres: { ronde: ["2,1", "1,1", "2,1"] } }, "croisement", rules);
  // Rooney va en (2,1) pendant qu'Atalanta passe de (2,1) à (1,1) : ils échangent leurs cases
  assert.equal(simulate(n, [A], rules).outcome, "pris");
});

test("course : le détecteur de danger voit l'arrivée sur la case devant et le croisement", () => {
  const niv = { map: ["#####", "#R.G#", "#####"] };
  const api = { ahead: () => "2,1", level: niv };
  const ronde = [{ x: 3, y: 1 }, { x: 2, y: 1 }, { x: 1, y: 1 }];
  const etat = (t, pos) => ({ x: 1, y: 1, t, pos, ronde });
  assert.equal(rules.conditions.danger_devant(etat(0, ronde[0]), api), true); // elle sera sur la case devant au prochain pas
  assert.equal(rules.conditions.danger_devant(etat(1, ronde[1]), api), true); // elle est devant et viendra sur ma case : croisement
  assert.equal(rules.conditions.danger_devant(etat(2, ronde[2]), api), false);
});

test("course : le programme de départ du niveau de débogage échoue sur au moins une ronde", () => {
  const n = niveau("05-le-feu-vert");
  assert.notEqual(simulateAll(n, n.depart, rules).outcome, "win");
});
