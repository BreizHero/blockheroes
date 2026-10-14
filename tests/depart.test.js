// Vérifie que le programme de départ d'un niveau de débogage se pose en blocs, puis se relit à l'identique.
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
import { registerBlocks } from "../src/platform/blocks.js";
import { textesDu } from "../src/platform/i18n.js";

Blockly.setLocale(En);
const here = path.dirname(fileURLToPath(import.meta.url));
const gamesDir = path.join(here, "../src/games");
const nettoyer = (p = []) => JSON.parse(JSON.stringify(p, (k, v) => (k === "id" ? undefined : v)));

for (const jeu of fs.readdirSync(gamesDir).filter((g) => fs.existsSync(path.join(gamesDir, g, "rules.js")))) {
  const dir = path.join(gamesDir, jeu, "levels");
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const niveau = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    if (!niveau.depart) continue;
    test(`${jeu} / ${f} : le programme de départ se pose en blocs et se relit à l'identique`, () => {
      registerBlocks(Blockly, textesDu({ id: jeu }).blocks);
      const ws = new Blockly.Workspace();
      try {
        const start = ws.newBlock("drapeau");
        chargerProgramme(ws, start, niveau.depart);
        assert.deepEqual(nettoyer(workspaceToProgram(ws, start)), nettoyer(niveau.depart));
      } finally { ws.dispose(); }
    });
  }
}
