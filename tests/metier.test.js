// Métier à tisser : chaque niveau demande une règle de plus, les règles plus simples ne tissent pas le même modèle.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLevel, simulateAll } from "../src/platform/engine.js";
import { rules } from "../src/games/metier/rules.js";
import { SOLUTIONS, regle90, regle30 } from "./solutions/metier.js";

const niveau = (id) => parseLevel(JSON.parse(fs.readFileSync(new URL(`../src/games/metier/levels/${id}.json`, import.meta.url), "utf8")), id, rules);

for (const [programme, sur] of [
  ["01-un-fil-colore", "02-dans-les-deux-sens"],
  ["02-dans-les-deux-sens", "03-le-fil-qui-s-eteint"],
  ["03-le-fil-qui-s-eteint", "04-le-triangle-de-divi"],
  ["04-le-triangle-de-divi", "06-le-tissage-chaotique"],
]) {
  test(`métier : le programme de « ${programme} » ne tisse pas le modèle de « ${sur} »`, () => {
    assert.equal(simulateAll(niveau(sur), SOLUTIONS[programme], rules).outcome, "short");
  });
}

test("métier : sans action, les fils gardent leur couleur ; la dernière action l'emporte", () => {
  const n = niveau("01-un-fil-colore");
  assert.equal(simulateAll(n, [{ type: "colorer" }, { type: "decolorer" }], rules).outcome, "short");
  const r = simulateAll(n, [{ type: "decolorer" }, { type: "colorer" }], rules);
  assert.deepEqual(r.runs[0].result.trace.at(-1).snap.rows.at(-1).slice(0, 3), [1, 1, 1]);
});

test("métier : la règle 90 donne le triangle de Sierpiński (nombre de fils colorés = puissance de 2)", () => {
  const n = niveau("04-le-triangle-de-divi");
  const rows = simulateAll(n, regle90, rules).runs[0].result.trace.at(-1).snap.rows;
  for (const r of rows) assert.ok(Math.log2(r.filter(Boolean).length) % 1 === 0);
  assert.ok(regle30.length === 1);
});
