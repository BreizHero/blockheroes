// Robot chanteur : la mélodie jouée est lue dans la trace du moteur (sans navigateur ni haut-parleur).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLevel, simulate } from "../src/platform/engine.js";
import { rules } from "../src/games/chanteur/rules.js";
import { SOLUTIONS } from "./solutions/chanteur.js";

const niveau = (id) => parseLevel(JSON.parse(fs.readFileSync(new URL(`../src/games/chanteur/levels/${id}.json`, import.meta.url), "utf8")), id, rules);
const A = { type: "avancer" };

test("chanteur : chaque note ou bruitage joué est une étape « son » de la trace", () => {
  const r = simulate(niveau("01-do-re-mi"), SOLUTIONS["01-do-re-mi"], rules);
  assert.deepEqual(r.trace.filter((t) => t.kind === "son").map((t) => t.note), ["do", "re", "mi"]);
  assert.equal(r.outcome, "win");
});

test("chanteur : arriver sur la scène avec une mauvaise mélodie est une fausse note", () => {
  const n = niveau("01-do-re-mi");
  assert.equal(simulate(n, [{ type: "jouer_note", note: "do" }, A, { type: "jouer_note", note: "mi" }, A, A], rules).outcome, "faussenote");
  assert.equal(simulate(n, [A, A, A], rules).outcome, "faussenote"); // mélodie manquante
});

test("chanteur : l'ordre des notes compte, pas seulement leur nombre", () => {
  const n = niveau("04-la-couleur-des-notes");
  assert.equal(simulate(n, SOLUTIONS["04-la-couleur-des-notes"], rules).outcome, "win");
  assert.equal(simulate(n, niveau("06-la-fausse-note").depart, rules).outcome, "faussenote");
});

test("chanteur : les bruitages sont notés à part des notes", () => {
  const r = simulate(niveau("05-le-sonar"), SOLUTIONS["05-le-sonar"], rules);
  assert.deepEqual(r.trace.filter((t) => t.kind === "son").map((t) => t.bruit), ["bip", "bip"]);
});
