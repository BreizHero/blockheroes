// Modes d'affichage « images » et « images et mots » : chaque bloc des jeux de déplacement a son pictogramme, et les blocs
// restent des blocs qui marchent (mêmes champs et mêmes entrées) : les solutions des niveaux, posées en vrais blocs, gagnent.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// stockage de navigateur simulé : le mode se lit dans le localStorage (voir src/platform/mode.js)
const memoire = new Map();
globalThis.localStorage = { getItem: (k) => memoire.get(k) ?? null, setItem: (k, v) => memoire.set(k, String(v)), removeItem: (k) => memoire.delete(k), get length() { return memoire.size; }, key: (i) => [...memoire.keys()][i] };
const regler = (m) => memoire.set("blockheroes-mode-choix", JSON.stringify(m));

const { default: Blockly } = await import("blockly/core.js");
await import("blockly/blocks.js");
const { default: En } = await import("blockly/msg/en.js");
const { registerBlocks, START_BLOCK } = await import("../src/platform/blocks.js");
const { chargerProgramme } = await import("../src/platform/depart.js");
const { workspaceToProgram } = await import("../src/platform/program.js");
const { parseLevel, simulateAll } = await import("../src/platform/engine.js");
const { textesDu } = await import("../src/platform/i18n.js");
const { aIcone, NOMS_ICONES } = await import("../src/platform/icones.js");
const { mode, MODES } = await import("../src/platform/mode.js");
Blockly.setLocale(En);

const here = path.dirname(fileURLToPath(import.meta.url));
const JEUX = ["crabe", "dragon", "football", "espace", "labyrinthe"];
const OFFICIELS = /^(controls_|logic_|variables_|math_|procedures_|lists_|condition_jeu)/;

async function charger(id) {
  const { rules } = await import(`../src/games/${id}/rules.js`);
  const dir = path.join(here, "../src/games", id, "levels");
  const levels = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()
    .map((f) => parseLevel(JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")), f.replace(".json", ""), rules));
  const { SOLUTIONS } = await import(`./solutions/${id}.js`);
  return { rules, levels, SOLUTIONS, T: textesDu({ id }) };
}

test("modes : « mots » par défaut, et le choix est relu", () => {
  memoire.clear();
  assert.equal(mode(), "mots");
  for (const m of MODES) { regler(m); assert.equal(mode(), m); }
  regler("n'importe quoi");
  assert.equal(mode(), "mots");
});

test("modes : chaque bloc et chaque condition des jeux de déplacement a son pictogramme", async () => {
  for (const id of JEUX) {
    const { levels, T } = await charger(id);
    const types = new Set(levels.flatMap((l) => l.tools));
    for (const t of types) if (!OFFICIELS.test(t) && t !== START_BLOCK) assert.ok(["repeter", "avancer", "tourner_gauche", "tourner_droite", "jusqua", "si", "si_sinon"].includes(t) || aIcone(t), `${id} : pas de pictogramme pour le bloc « ${t} »`);
    for (const [, cond] of T.blocks.conditions) assert.ok(aIcone(`cond_${cond}`), `${id} : pas de pictogramme pour la condition « ${cond} »`);
  }
  for (const nom of ["avancer", "gauche", "droite", "repeter", "jusqua", "si", "sinon", "cond_arrivee"]) assert.ok(NOMS_ICONES.includes(nom), `pictogramme « ${nom} » manquant`);
});

for (const m of ["images", "mixte"]) {
  for (const id of JEUX) {
    test(`modes : ${id} en mode « ${m} » : les solutions posées en vrais blocs gagnent, et les blocs ont leur pictogramme`, async () => {
      regler(m);
      const { rules, levels, SOLUTIONS, T } = await charger(id);
      registerBlocks(Blockly, T.blocks);
      for (const l of levels) {
        const ws = new Blockly.Workspace();
        const start = ws.newBlock(START_BLOCK);
        chargerProgramme(ws, start, SOLUTIONS[l.id]);
        const r = simulateAll(l, workspaceToProgram(ws, start), rules);
        assert.equal(r.outcome, "win", `${id} / ${l.id} (${m})`);
        ws.dispose();
      }
      // chaque bloc de la palette porte une image ; en mode « images », aucun texte (sauf les listes déroulantes, en images aussi)
      const ws = new Blockly.Workspace();
      for (const type of new Set(levels.flatMap((l) => l.tools))) {
        if (OFFICIELS.test(type)) continue;
        const b = ws.newBlock(type);
        const champs = b.inputList.flatMap((i) => i.fieldRow);
        assert.ok(champs.some((f) => f instanceof Blockly.FieldImage), `${id} : « ${type} » sans image (${m})`);
        if (m === "images") assert.ok(!champs.some((f) => f instanceof Blockly.FieldLabel && String(f.getValue()).trim()), `${id} : « ${type} » garde du texte en mode images`);
      }
      ws.dispose();
    });
  }
}

test("modes : en mode « mots », les blocs sont ceux d'origine (aucune image sauf le drapeau)", async () => {
  regler("mots");
  const { T } = await charger("crabe");
  registerBlocks(Blockly, T.blocks);
  const ws = new Blockly.Workspace();
  for (const type of ["avancer", "tourner_gauche", "repeter", "si", "jusqua"]) {
    const champs = ws.newBlock(type).inputList.flatMap((i) => i.fieldRow);
    assert.ok(!champs.some((f) => f instanceof Blockly.FieldImage), type);
  }
  ws.dispose();
});
