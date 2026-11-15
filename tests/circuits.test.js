// Labo des circuits : le simulateur (lois d'Ohm, diode, condensateur, pannes) et les niveaux avec leurs solutions.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { creerSimulation, courantsFils, evaluer, parseLevel } from "../src/games/circuits/engine.js";
import { SOLUTIONS } from "./solutions/circuits.js";

const dossier = new URL("../src/games/circuits/levels/", import.meta.url);
const niveaux = fs.readdirSync(dossier).filter((f) => f.endsWith(".json")).sort()
  .map((f) => parseLevel(JSON.parse(fs.readFileSync(new URL(f, dossier), "utf8")), f.replace(".json", "")));
const complet = (niv, plus = { composants: [], fils: [] }) => ({ composants: [...niv.depart.composants, ...plus.composants], fils: [...niv.depart.fils, ...plus.fils] });
const niveau = (id) => niveaux.find((n) => n.id === id);
const proche = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b} (± ${tol})`);

const c = (id, type, x, y, rot, v, plus = {}) => ({ id, type, x, y, rot, ...(v === undefined ? {} : { v }), ...plus });
const w = (id, a, b) => ({ id, a, b });
// boucle pile 9 V (borne + en (5,2)) → composant P → composant Q → retour
const boucle = (p, q, v = 4) => ({ composants: [c("p", "pile", 5, 2, 2, v), p, q], fils: [w("w1", [5, 2], [8, 2]), w("w2", [11, 2], [11, 6]), w("w3", [11, 6], [8, 6]), w("w4", [5, 6], [2, 6]), w("w5", [2, 6], [2, 2])] });

test("circuits : loi d'Ohm — 9 V sur 470 Ω puis une LED rouge : 15 mA, la LED est allumée", () => {
  const circuit = boucle(c("r", "resistance", 8, 2, 0, 5), c("l", "led", 8, 6, 2, 0));
  const sim = creerSimulation(circuit); sim.avancer(1);
  const { comps } = sim.etat;
  proche(comps.get("r").i, 0.015, 0.001);
  proche(comps.get("l").v, 1.92, 0.1); // seuil de la LED rouge
  assert.ok(comps.get("l").lum > 0.9);
});

test("circuits : une LED branchée à l'envers ne conduit pas", () => {
  const circuit = boucle(c("r", "resistance", 8, 2, 0, 5), c("l", "led", 5, 6, 0, 0));
  const sim = creerSimulation(circuit); sim.avancer(1);
  assert.equal(sim.etat.comps.get("l").lum, 0);
  proche(sim.etat.comps.get("r").i, 0, 1e-6);
});

test("circuits : une LED sans résistance grille, et un circuit ouvert ne laisse passer aucun courant", () => {
  const sans = boucle(c("i", "interrupteur", 8, 2, 0, undefined, { ouvert: true }), c("l", "led", 8, 6, 2, 0));
  const ouvert = creerSimulation(sans); ouvert.avancer(1);
  proche(ouvert.etat.comps.get("l").i, 0, 1e-6);
  const direct = { composants: [c("p", "pile", 5, 2, 2, 4), c("l", "led", 8, 6, 2, 0)], fils: boucle(null, null).fils.filter((f) => f.id !== "w1" && f.id !== "w2").concat([w("a", [5, 2], [11, 2]), w("b", [11, 2], [11, 6]), w("c", [11, 6], [8, 6])]) };
  const sim = creerSimulation(direct); sim.avancer(1);
  assert.equal(sim.etat.comps.get("l").grille, true);
});

test("circuits : un court-circuit met la pile en surcharge", () => {
  const circuit = { composants: [c("p", "pile", 5, 2, 2, 1)], fils: [w("w", [5, 2], [2, 2])] };
  const sim = creerSimulation(circuit); sim.avancer(0.1);
  assert.equal(sim.etat.surcharge, true);
});

test("circuits : deux ampoules en série brillent moins qu'en parallèle", () => {
  // série : pile + → a1 → a2 → pile − (a2 va de (8,8) à (11,8) : on le relie à l'envers)
  const s = { composants: [c("p", "pile", 3, 5, 1, 1), c("a1", "ampoule", 6, 5, 0), c("a2", "ampoule", 11, 8, 2)], fils: [w("1", [3, 5], [6, 5]), w("2", [9, 5], [11, 5]), w("3", [11, 5], [11, 8]), w("4", [8, 8], [3, 8])] };
  const sim = creerSimulation(s); sim.avancer(2);
  assert.ok(sim.etat.comps.get("a1").lum < 0.4, "en série : faible");
  const p = niveau("05-en-parallele");
  const r = evaluer(p, complet(p, SOLUTIONS["05-en-parallele"]));
  assert.equal(r.ok, true);
  assert.ok(r.etat.comps.get("c1").lum > 0.85);
});

test("circuits : un condensateur se charge à travers une résistance (constante de temps R·C)", () => {
  // 5 V (rang 3 → 6 V ici) : R = 1 kΩ, C = 100 µF → τ = 0,1 s
  const circuit = boucle(c("r", "resistance", 8, 2, 0, 6), c("k", "condensateur", 8, 6, 2, 1), 3);
  const sim = creerSimulation(circuit);
  sim.avancer(0.1);
  const v1 = sim.etat.comps.get("k").v;
  proche(v1, 6 * (1 - Math.exp(-1)), 0.4); // ≈ 63 % de la tension de la pile après τ
  sim.avancer(1);
  proche(sim.etat.comps.get("k").v, 6, 0.1);
  proche(sim.etat.comps.get("k").i, 0, 0.001);
});

test("circuits : les courants des fils suivent le courant des composants", () => {
  const circuit = boucle(c("r", "resistance", 8, 2, 0, 5), c("l", "led", 8, 6, 2, 0));
  const sim = creerSimulation(circuit); sim.avancer(1);
  const f = courantsFils(circuit, sim.etat);
  for (const id of ["w1", "w2", "w3", "w4", "w5"]) proche(f.get(id), 0.015, 0.001);
});

for (const niv of niveaux) {
  test(`circuits / ${niv.id} : la solution de référence atteint l'objectif avec le nombre de composants annoncé`, () => {
    const sol = SOLUTIONS[niv.id];
    assert.ok(sol, `solution manquante dans tests/solutions/circuits.js`);
    if (niv.bac) return;
    const r = evaluer(niv, complet(niv, sol));
    assert.equal(r.ok, true, `cause : ${r.cause}`);
    assert.equal(sol.composants.length, niv.best, "« meilleur » ne correspond pas à la solution");
    for (const comp of sol.composants) assert.ok(niv.disponibles.includes(comp.type), `${comp.type} absent des composants proposés`);
  });
}

test("circuits : un circuit vide n'atteint aucun objectif", () => {
  for (const niv of niveaux.filter((n) => !n.bac)) assert.equal(evaluer(niv, complet(niv)).ok, false, niv.id);
});

test("circuits : les erreurs typiques sont refusées avec la bonne cause", () => {
  const led = niveau("03-proteger-la-led");
  // sans résistance : la LED grille
  const sans = { composants: [c("c1", "led", 8, 5, 1, 0)], fils: [w("s1", [3, 5], [8, 5]), w("s2", [8, 8], [3, 8])] };
  assert.equal(evaluer(led, complet(led, sans)).cause, "grille");
  // résistance trop faible (47 Ω) : trop de courant, la LED grille
  const faible = { composants: [c("c1", "resistance", 6, 5, 0, 1), c("c2", "led", 11, 5, 1, 0)], fils: [w("s1", [3, 5], [6, 5]), w("s2", [9, 5], [11, 5]), w("s3", [11, 8], [3, 8])] };
  assert.equal(evaluer(led, complet(led, faible)).cause, "grille");
  // résistance trop forte (10 kΩ) : la LED reste trop faible
  const forte = { composants: [c("c1", "resistance", 6, 5, 0, 9), c("c2", "led", 11, 5, 1, 0)], fils: [w("s1", [3, 5], [6, 5]), w("s2", [9, 5], [11, 5]), w("s3", [11, 8], [3, 8])] };
  assert.equal(evaluer(led, complet(led, forte)).cause, "allume");
  // deux ampoules en série : trop faible pour le niveau « en parallèle »
  const p = niveau("05-en-parallele");
  const serie = { composants: [c("c1", "ampoule", 6, 5, 0), c("c2", "ampoule", 11, 8, 2)], fils: [w("s1", [3, 5], [6, 5]), w("s2", [9, 5], [11, 5]), w("s3", [11, 5], [11, 8]), w("s4", [8, 8], [3, 8])] };
  assert.equal(evaluer(p, complet(p, serie)).cause, "allume");
});
