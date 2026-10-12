// Vérifie l'affichage Python (src/platform/python.js) : générateur officiel blockly/python, blocs sans interface.
import { test } from "node:test";
import assert from "node:assert/strict";
import Blockly from "blockly/core.js";
import { programToPython } from "../src/platform/python.js";
import { registerBlocks, defineBlocks } from "../src/platform/blocks.js";
import { PAQUETS } from "../src/langues/index.js";
import { textesDu } from "../src/platform/i18n.js";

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

test("séquence, boucle, condition et boucle imbriquée", () => {
  const code = python("crabe", [
    { type: "repeter", champs: { N: 3 }, DO: [{ type: "avancer" }, { type: "repeter", champs: { N: 2 }, DO: [{ type: "tourner_gauche" }] }] },
    { type: "si", champs: { COND: "devant" }, DO: [{ type: "avancer" }] },
    { type: "si_sinon", champs: { COND: "gauche" }, DO: [{ type: "tourner_gauche" }], ELSE: [{ type: "ramasser" }] },
    { type: "jusqua", DO: [{ type: "avancer" }] },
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
  assert.equal(python("dragon", [{ type: "repeter", champs: { N: 2 } }]), "for i in range(2):\n    pass\n");
});

test("studio musique : une fonction par piste branchée sur le drapeau", () => {
  const code = python("musique", [
    { type: "instrument", champs: { INSTR: "piano" } },
    { type: "repeter", champs: { N: 2 }, DO: [{ type: "note", champs: { NOTE: "do", DUREE: "0.5" } }, { type: "silence", champs: { DUREE: 1 } }] },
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
