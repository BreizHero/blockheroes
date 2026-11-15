// Électro : le courant passe-t-il, qu'est-ce qui s'allume ? Chaque niveau demande une idée de plus.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLevel, simulate } from "../src/platform/engine.js";
import { rules, evaluer, parcourir } from "../src/games/electro/rules.js";

const niveau = (id) => parseLevel(JSON.parse(fs.readFileSync(new URL(`../src/games/electro/levels/${id}.json`, import.meta.url), "utf8")), id, rules);
const c = (type, etat) => (etat ? { type, etat } : { type });
const ampoule = c("ampoule"), led = c("led"), resistance = c("resistance"), buzzer = c("buzzer");
const inter = (etat) => c("interrupteur", etat);
const para = (body, otherwise) => ({ type: "parallele", body, else: otherwise });

for (const [programme, sur, issue] of [
  [[], "01-allume-l-ampoule", "short"], // rien n'est branché
  [[ampoule], "02-l-interrupteur", "manque"], // il faut un interrupteur
  [[inter("ferme"), ampoule], "02-l-interrupteur", "short"], // fermé : l'ampoule s'allume alors qu'elle doit rester éteinte
  [[led], "03-proteger-la-led", "led_grillee"], // pas de résistance
  [[ampoule], "04-deux-ampoules", "short"], // une seule ampoule
  [[ampoule, ampoule], "05-en-parallele", "faible"], // en série, elles brillent moins
  [[para([ampoule], [])], "05-en-parallele", "court_circuit"], // une branche vide : tout le courant passe par là
  [[para([inter("ferme"), ampoule], [inter("ferme"), buzzer])], "06-chacun-son-interrupteur", "short"], // le buzzer ne doit pas sonner
  [[inter("ferme"), led], "07-le-circuit-en-panne", "led_grillee"], // interrupteur fermé, mais pas de résistance
]) {
  test(`electro : « ${sur} » refuse ${JSON.stringify(programme).slice(0, 50)}… (${issue})`, () => {
    assert.equal(simulate(niveau(sur), programme, rules).outcome, issue);
  });
}

test("electro : un interrupteur ouvert coupe sa branche, l'autre branche reste alimentée", () => {
  const e = evaluer([{ type: "parallele", a: [inter("ouvert"), ampoule].map((n) => ({ ...n })), b: [{ ...buzzer }] }]);
  const vus = [];
  parcourir(e.arbre, (n) => { if (n.allume !== undefined) vus.push([n.type, n.allume]); });
  assert.deepEqual(vus, [["ampoule", false], ["buzzer", true]]);
});

test("electro : un fil en parallèle d'une ampoule la court-circuite sans éteindre le reste", () => {
  const e = evaluer([{ type: "ampoule" }, { type: "parallele", a: [], b: [{ type: "ampoule" }] }]);
  assert.equal(e.court, false);
  const vus = [];
  parcourir(e.arbre, (n) => { if (n.type === "ampoule") vus.push(n.allume); });
  assert.deepEqual(vus, [true, false]);
});

test("electro : une LED est protégée par une résistance dans son circuit, pas par une résistance d'une autre branche", () => {
  assert.equal(evaluer([resistance, led].map((n) => ({ ...n }))).grille, false);
  assert.equal(evaluer([{ type: "parallele", a: [{ ...led }], b: [{ ...resistance }, { ...ampoule }] }]).grille, true);
});

test("electro : le programme de départ de la panne a deux défauts", () => {
  const n = niveau("07-le-circuit-en-panne");
  assert.equal(simulate(n, n.depart, rules).outcome, "short"); // interrupteur ouvert : rien ne s'allume
  assert.equal(simulate(n, [inter("ferme"), led], rules).outcome, "led_grillee"); // fermé : la LED grille
});
