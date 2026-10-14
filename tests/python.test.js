// Vérifie l'affichage Python (src/platform/python.js) : générateur officiel blockly/python, blocs sans interface.
import { test } from "node:test";
import assert from "node:assert/strict";
import Blockly from "blockly/core.js";
import "blockly/blocks.js";
import En from "blockly/msg/en.js";
import { programToPython } from "../src/platform/python.js";
import { registerBlocks, defineBlocks } from "../src/platform/blocks.js";
import { chargerProgramme } from "../src/platform/depart.js";
import { PAQUETS } from "../src/langues/index.js";
import { textesDu } from "../src/platform/i18n.js";

Blockly.setLocale(En);
const stmt = { previousStatement: null, nextStatement: null };
const champ = (name) => ({ type: "field_input", name, text: "" });
defineBlocks(Blockly, [
  { type: "note", message0: "n %1 %2", args0: [champ("NOTE"), champ("DUREE")], ...stmt },
  { type: "son", message0: "s %1 %2", args0: [champ("SON"), champ("DUREE")], ...stmt },
  { type: "silence", message0: "r %1", args0: [champ("DUREE")], ...stmt },
  { type: "instrument", message0: "i %1", args0: [champ("INSTR")], ...stmt },
]);

/** Construit une chaîne de blocs [{type, champs, DO: [...], ELSE: [...]}] sous un drapeau. */
function programme(ws, liste) {
  const bloc = (n) => {
    const b = ws.newBlock(n.type);
    for (const [k, v] of Object.entries(n.champs ?? {})) {
      b.setFieldValue(String(v), k);
    }
    if (n.times !== undefined) { // bloc ombre du nombre de répétitions
      const t = ws.newBlock("math_number"); t.setFieldValue(String(n.times), "NUM"); t.setShadow(true);
      b.getInput("TIMES").connection.connect(t.outputConnection);
    }
    for (const nom of ["DO", "ELSE"]) if (n[nom]) chaine(n[nom], b.getInput(nom).connection);
    return b;
  };
  const chaine = (nodes, connexion) => {
    for (const n of nodes) { const b = bloc(n); connexion.connect(b.previousConnection); connexion = b.nextConnection; }
  };
  const depart = ws.newBlock("drapeau");
  chaine(liste, depart.nextConnection);
  return depart;
}

const python = (id, liste, pistes = false) => {
  registerBlocks(Blockly, textesDu({ id }).blocks);
  const ws = new Blockly.Workspace();
  try { return programToPython(ws, textesDu({ id }), [programme(ws, liste)], pistes); } finally { ws.dispose(); }
};

const cond = (cond) => ({ type: "condition_jeu", cond });
const A = { type: "avancer" }, G = { type: "tourner_gauche" };
const rep = (n, body) => ({ type: "controls_repeat_ext", times: n, body });
const si = (c, body, els) => ({ type: "controls_if", ifs: [{ cond: cond(c), body }], else: els });

/** Python d'un programme de nœuds (même format que les solutions de tests/solutions), posé en vrais blocs. */
const pythonDe = (id, nodes) => {
  registerBlocks(Blockly, textesDu({ id }).blocks);
  const ws = new Blockly.Workspace();
  try {
    const depart = ws.newBlock("drapeau");
    chargerProgramme(ws, depart, nodes);
    return programToPython(ws, textesDu({ id }), [depart]);
  } finally { ws.dispose(); }
};

test("séquence, boucle, condition et boucle imbriquée", () => {
  const code = pythonDe("crabe", [
    rep(3, [A, rep(2, [G])]),
    si("devant", [A]),
    si("gauche", [G], [{ type: "ramasser" }]),
    { type: "controls_whileUntil", mode: "UNTIL", cond: cond("arrivee"), body: [A] },
  ]);
  assert.equal(code, [
    "for i in range(3):",
    "    move_forward()",
    "    for j in range(2):",
    "        turn_left()",
    "if path_ahead():",
    "    move_forward()",
    "if path_left():",
    "    turn_left()",
    "else:",
    "    pick_up_shell()",
    "while not is_home():",
    "    move_forward()",
    "",
  ].join("\n"));
});

test("un bloc de contrôle vide donne « pass »", () => {
  assert.equal(pythonDe("dragon", [rep(2, [])]), "for i in range(2):\n    pass\n");
});

test("variables, comparaison, procédure avec paramètre : Python officiel", () => {
  const code = pythonDe("crabe", [
    { type: "procedures_defnoreturn", name: "avancer n", params: ["n"], body: [rep({ type: "variables_get", name: "n" }, [A])] },
    { type: "variables_set", name: "x", value: 0 },
    { type: "controls_whileUntil", mode: "WHILE", cond: { type: "logic_compare", op: "LT", a: { type: "variables_get", name: "x" }, b: 3 }, body: [{ type: "procedures_callnoreturn", name: "avancer n", args: [2] }, { type: "math_change", name: "x", delta: 1 }] },
  ]);
  assert.match(code, /def avancer_n\(n\):\n {4}global x\n {4}for i in range\(int\(n\)\):\n {8}move_forward\(\)/);
  assert.match(code, /x = 0\nwhile x < 3:\n {4}avancer_n\(2\)\n {4}x = \(x if isinstance\(x, Number\) else 0\) \+ 1\n$/);
  assert.match(code, /^from numbers import Number/);
});

test("studio musique : une fonction par piste branchée sur le drapeau", () => {
  const code = python("musique", [
    { type: "instrument", champs: { INSTR: "piano" } },
    { type: "controls_repeat_ext", times: 2, DO: [{ type: "note", champs: { NOTE: "do", DUREE: "0.5" } }, { type: "silence", champs: { DUREE: 1 } }] },
  ], true);
  assert.match(code, /^def track_1\(\):\n {4}set_instrument\("piano"\)\n {4}for i in range\(2\):\n {8}play_note\("C", 0\.5\)\n {8}rest\(1\)\n\nwhen_flag_clicked\(track_1\)\n$/);
});

test("un programme vide donne un texte vide", () => {
  assert.equal(python("crabe", []), "");
  assert.equal(python("musique", [], true), "");
});

test("dans toutes les langues, les noms de fonctions sont des identifiants Python valides", () => {
  for (const [lang, p] of Object.entries(PAQUETS)) {
    for (const [jeu, textes] of Object.entries({ ...PAQUETS.en.jeux, ...p.jeux })) {
      const c = { ...PAQUETS.en.jeux[jeu].code, ...p.jeux?.[jeu]?.code };
      const noms = [...Object.values(c.appels ?? {}), ...(c.arrivee ? [c.arrivee] : []), ...Object.values(c.conditions ?? {}), ...["quand", "note", "son", "silence", "instrument"].map((k) => c[k]).filter(Boolean)];
      for (const n of noms) assert.match(n.replace(/;$/, "").replace(/\(\)$/, "").replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase(), /^[a-z][a-z0-9_]*$/, `${lang}/${jeu} : « ${n} »`);
    }
  }
});
