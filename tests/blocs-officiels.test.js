// Blocs officiels de Blockly (variables, logique, maths, boucles, procédures, listes) :
// chaque solution du labo est posée en vrais blocs, relue par program.js, puis exécutée par le moteur pas à pas.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Blockly from "blockly/core.js";
import "blockly/blocks.js";
import En from "blockly/msg/en.js";
import { chargerProgramme } from "../src/platform/depart.js";
import { workspaceToProgram } from "../src/platform/program.js";
import { registerBlocks, toolboxFor } from "../src/platform/blocks.js";
import { parseLevel, simulate, countNodes } from "../src/platform/engine.js";
import { programToJs } from "../src/platform/javascript.js";
import { programToPython } from "../src/platform/python.js";
import { textesDu } from "../src/platform/i18n.js";
import { rules } from "../src/games/labo/rules.js";
import { SOLUTIONS } from "./solutions/labo.js";

Blockly.setLocale(En);
const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(here, "../src/games/labo/levels");
const niveaux = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()
  .map((f) => parseLevel(JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")), f.replace(".json", ""), rules));
const T = textesDu({ id: "labo" });

const sansId = (x) => JSON.parse(JSON.stringify(x, (k, v) => (k === "id" ? undefined : v)));
const enBlocs = (programme) => {
  registerBlocks(Blockly, T.blocks);
  const ws = new Blockly.Workspace();
  const start = ws.newBlock("drapeau");
  chargerProgramme(ws, start, programme);
  return { ws, start };
};

for (const l of niveaux) {
  test(`labo / ${l.id} : la solution posée en vrais blocs se relit à l'identique et gagne`, () => {
    const { ws, start } = enBlocs(SOLUTIONS[l.id]);
    try {
      const relu = workspaceToProgram(ws, start);
      assert.deepEqual(sansId(relu), sansId(SOLUTIONS[l.id]));
      assert.equal(simulate(l, relu, rules).outcome, "win");
      assert.equal(ws.getAllBlocks(false).filter((b) => b.type !== "drapeau" && !b.isShadow()).length, l.best, "blocs posés ≠ meilleur");
    } finally { ws.dispose(); }
  });
  test(`labo / ${l.id} : affichage JavaScript et Python`, () => {
    const { ws, start } = enBlocs(SOLUTIONS[l.id]);
    try {
      assert.ok(!programToJs(workspaceToProgram(ws, start), T.code).includes("undefined"));
      const py = programToPython(ws, T, [start]);
      assert.ok(py.trim() && !py.includes("undefined"), py);
    } finally { ws.dispose(); }
  });
  test(`labo / ${l.id} : la palette se construit`, () => {
    const { ws } = enBlocs([]);
    try {
      const { contents } = toolboxFor(l, ws, Blockly);
      for (const b of contents.filter((c) => c.kind === "block")) assert.ok(Blockly.Blocks[b.type], `bloc inconnu : ${b.type}`);
    } finally { ws.dispose(); }
  });
}

const niv = (carte) => parseLevel({ carte, blocs: ["avancer"], meilleur: 1 }, "x", rules);
const couloir = niv(["##########", "#C......G#", "##########"]);
const A = { type: "avancer" };
const exec = (programme, l = couloir) => simulate(l, programme, rules);

test("moteur : opérations logiques et comparaisons", () => {
  const nb = (op, a, b) => ({ type: "logic_compare", op, a, b });
  const vrai = (expr) => exec([{ type: "controls_if", ifs: [{ cond: expr, body: [A] }] }]).trace.length === 1;
  assert.ok(vrai(nb("EQ", 3, 3)) && !vrai(nb("EQ", 3, 4)));
  assert.ok(vrai(nb("NEQ", 3, 4)) && !vrai(nb("NEQ", 2, 2)));
  assert.ok(vrai(nb("LT", 2, 3)) && !vrai(nb("LT", 3, 3)));
  assert.ok(vrai(nb("LTE", 3, 3)) && !vrai(nb("LTE", 4, 3)));
  assert.ok(vrai(nb("GT", 4, 3)) && !vrai(nb("GT", 3, 3)));
  assert.ok(vrai(nb("GTE", 3, 3)) && !vrai(nb("GTE", 2, 3)));
  assert.ok(vrai({ type: "logic_operation", op: "AND", a: true, b: true }) && !vrai({ type: "logic_operation", op: "AND", a: true, b: false }));
  assert.ok(vrai({ type: "logic_operation", op: "OR", a: false, b: true }) && !vrai({ type: "logic_operation", op: "OR", a: false, b: false }));
  assert.ok(vrai({ type: "logic_negate", a: false }) && !vrai({ type: "logic_negate", a: true }));
});

test("moteur : arithmétique", () => {
  const pas = (expr) => exec([{ type: "controls_repeat_ext", times: expr, body: [A] }]).trace.length;
  const calc = (op, a, b) => ({ type: "math_arithmetic", op, a, b });
  assert.equal(pas(calc("ADD", 2, 3)), 5);
  assert.equal(pas(calc("MINUS", 7, 2)), 5);
  assert.equal(pas(calc("MULTIPLY", 2, 3)), 6);
  assert.equal(pas(calc("DIVIDE", 6, 3)), 2);
  assert.equal(pas(calc("POWER", 2, 3)), 8);
  assert.equal(pas(calc("ADD", calc("MULTIPLY", 2, 2), 1)), 5);
});

test("moteur : une variable jamais posée vaut 0, et change l'incrémente", () => {
  const r = exec([{ type: "math_change", name: "n", delta: 4 }, { type: "controls_repeat_ext", times: { type: "variables_get", name: "n" }, body: [A] }]);
  assert.equal(r.trace.filter((s) => s.kind === "move").length, 4);
});

test("moteur : listes (création, longueur, positions)", () => {
  const xs = { type: "variables_get", name: "xs" };
  const pas = (expr) => exec([{ type: "variables_set", name: "xs", value: { type: "lists_create_with", items: [2, 5, 7] } }, { type: "controls_repeat_ext", times: expr, body: [A] }]).trace.filter((s) => s.kind === "move").length;
  assert.equal(pas({ type: "lists_length", list: xs }), 3);
  assert.equal(pas({ type: "lists_getIndex", where: "FIRST", list: xs }), 2);
  assert.equal(pas({ type: "lists_getIndex", where: "LAST", list: xs }), 7);
  assert.equal(pas({ type: "lists_getIndex", where: "FROM_START", list: xs, at: 2 }), 5);
  assert.equal(pas({ type: "lists_getIndex", where: "FROM_END", list: xs, at: 2 }), 5);
});

test("moteur : procédure appelée avant sa définition, paramètres locaux", () => {
  const r = exec([
    { type: "variables_set", name: "n", value: 1 },
    { type: "procedures_callnoreturn", name: "p", args: [3] },
    { type: "procedures_defnoreturn", name: "p", params: ["n"], body: [{ type: "controls_repeat_ext", times: { type: "variables_get", name: "n" }, body: [A] }] },
    { type: "controls_repeat_ext", times: { type: "variables_get", name: "n" }, body: [A] }, // n global = 1 : le paramètre n'a pas fuité
  ]);
  assert.equal(r.trace.filter((s) => s.kind === "move").length, 4);
});

test("moteur : récursion infinie, boucle sans fin et division par zéro s'arrêtent (issue « boucle »)", () => {
  const rec = [{ type: "procedures_defnoreturn", name: "p", params: [], body: [{ type: "procedures_callnoreturn", name: "p", args: [] }] }, { type: "procedures_callnoreturn", name: "p", args: [] }];
  assert.equal(exec(rec).outcome, "boucle");
  assert.equal(exec([{ type: "controls_whileUntil", mode: "WHILE", cond: true, body: [] }]).outcome, "boucle");
  assert.equal(exec([{ type: "controls_repeat_ext", times: { type: "math_arithmetic", op: "DIVIDE", a: 1, b: 0 }, body: [A] }]).outcome, "crash");
});

test("moteur : les blocs sans mouvement laissent une trace (surbrillance pas à pas)", () => {
  const r = exec([{ type: "variables_set", id: "b1", name: "n", value: 1 }, { type: "math_change", id: "b2", name: "n", delta: 1 }]);
  assert.deepEqual(r.trace.map((s) => [s.kind, s.id]), [["think", "b1"], ["think", "b2"]]);
});

test("moteur : comptage des blocs (les nombres des blocs ombres ne comptent pas)", () => {
  assert.equal(countNodes([{ type: "controls_repeat_ext", times: 3, body: [A] }]), 2);
  assert.equal(countNodes([{ type: "controls_repeat_ext", times: { type: "math_arithmetic", op: "ADD", a: 1, b: 2 }, body: [A] }]), 3);
});

test("blocs officiels : le vocabulaire du jeu remplace le libellé d'origine de Blockly", () => {
  for (const jeu of ["crabe", "dragon", "football", "espace", "labo"]) {
    const textes = textesDu({ id: jeu });
    Blockly.setLocale(En);
    Object.assign(Blockly.Msg, textes.blocks.officiels);
    const ws = new Blockly.Workspace();
    try {
      const def = ws.newBlock("procedures_defnoreturn");
      assert.equal(def.inputList[0].fieldRow[0].getText(), textes.blocks.officiels.PROCEDURES_DEFNORETURN_TITLE, jeu);
    } finally { ws.dispose(); }
  }
  Blockly.setLocale(En); // les clés de Blockly retrouvent leur valeur d'origine
  const ws = new Blockly.Workspace();
  try { assert.equal(ws.newBlock("procedures_defnoreturn").inputList[0].fieldRow[0].getText(), "to"); } finally { ws.dispose(); }
});
