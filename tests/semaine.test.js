// Semaine de Goki : chaque niveau demande une idée de plus, les programmes plus simples échouent.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLevel, simulate } from "../src/platform/engine.js";
import { rules } from "../src/games/semaine/rules.js";
import { SOLUTIONS } from "./solutions/semaine.js";

const niveau = (id) => parseLevel(JSON.parse(fs.readFileSync(new URL(`../src/games/semaine/levels/${id}.json`, import.meta.url), "utf8")), id, rules);
const sport = { type: "sport" }, manger = { type: "manger" }, dormir = { type: "dormir" };

for (const [programme, sur, issue] of [
  [[], "01-une-journee-normale", "epuise"], // ne rien faire : Goki n'a plus d'énergie au troisième jour
  [[sport, manger, dormir], "02-du-sport", "epuise"], // l'ordre compte : le sport d'abord épuise
  [[manger, dormir, sport], "03-garder-de-l-energie", "epuise"], // du sport tous les jours : trop fatigant
  [[manger, dormir, sport], "04-un-jour-sur-deux", "courbature"], // sport deux jours de suite
  [SOLUTIONS["03-garder-de-l-energie"], "04-un-jour-sur-deux", "courbature"], // sport dès que l'énergie est haute : parfois deux jours de suite
]) {
  test(`semaine : « ${sur} » refuse ${JSON.stringify(programme).slice(0, 40)}… (${issue})`, () => {
    assert.equal(simulate(niveau(sur), programme, rules).outcome, issue);
  });
}

test("semaine : quatre activités dans la journée, c'est trop", () => {
  assert.equal(simulate(niveau("01-une-journee-normale"), [manger, dormir, manger, dormir], rules).outcome, "actionfail");
});

test("semaine : un jour sur deux, sans la variable, la forme ne suffit pas", () => {
  assert.equal(simulate(niveau("04-un-jour-sur-deux"), [manger, dormir], rules).outcome, "short");
});

test("semaine : les variables gardent leur valeur d'un jour à l'autre", () => {
  const r = simulate(niveau("04-un-jour-sur-deux"), SOLUTIONS["04-un-jour-sur-deux"], rules);
  assert.equal(r.outcome, "win");
  assert.equal(r.trace.filter((t) => t.kind === "action" && t.key === "sport").length, 4);
});

test("semaine : le programme de départ du planning oublie de remettre la variable à zéro", () => {
  const n = niveau("05-le-planning-oublie");
  assert.equal(simulate(n, n.depart, rules).outcome, "short");
});
