// Circuit : chaque niveau demande une idée de plus ; les programmes plus simples échouent.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseLevel, simulate } from "../src/platform/engine.js";
import { rules } from "../src/games/circuit/rules.js";

const niveau = (id) => parseLevel(JSON.parse(fs.readFileSync(new URL(`../src/games/circuit/levels/${id}.json`, import.meta.url), "utf8")), id, rules);
const on = { type: "allumer_led" }, off = { type: "eteindre_led" }, sonner = { type: "sonner" };
const si = (c, body) => ({ type: "si", cond: c, body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });

for (const [programme, sur, issue] of [
  [[], "01-la-premiere-led", "faux"], // rien n'est branché : la LED reste éteinte
  [[on], "02-le-clignotant", "faux"], // la LED reste allumée au lieu de clignoter
  [[si("bouton_appuye", [on])], "03-le-bouton", "faux"], // sans « sinon éteindre », la LED reste allumée après le bouton
  [[siSinon("bouton_appuye", [on], [off])], "04-la-veilleuse-et-l-alarme", "faux"], // le buzzer manque
  [[si("bouton_appuye", [sonner]), siSinon("il_fait_nuit", [on], [off])], "05-la-lampe-de-lecture", "faux"], // la nuit seule ne suffit pas
]) {
  test(`circuit : « ${sur} » refuse ${JSON.stringify(programme).slice(0, 40)}… (${issue})`, () => {
    assert.equal(simulate(niveau(sur), programme, rules).outcome, issue);
  });
}

test("circuit : la LED garde son état d'un cycle à l'autre, le buzzer non", () => {
  const r = simulate(niveau("01-la-premiere-led"), [on], rules);
  assert.equal(r.outcome, "win");
  assert.equal(r.trace.at(-1).snap.histoLed, "1111");
  const b = simulate(niveau("04-la-veilleuse-et-l-alarme"), [si("bouton_appuye", [sonner]), siSinon("il_fait_nuit", [on], [off])], rules);
  assert.equal(b.outcome, "win");
  assert.equal(b.trace.at(-1).snap.histoBuzzer, "00010010");
});

test("circuit : l'échec arrive au premier cycle qui ne correspond pas", () => {
  const r = simulate(niveau("02-le-clignotant"), [on], rules);
  assert.equal(r.trace.at(-1).snap.t, 2); // cycle 1 juste, cycle 2 faux (la LED devrait être éteinte)
});
