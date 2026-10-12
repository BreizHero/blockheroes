// Vérifie que le programme de départ d'un niveau de débogage se pose en blocs, puis se relit à l'identique.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Blockly from "blockly/core.js";
import { chargerProgramme } from "../src/platform/depart.js";
import { blocksToProgram } from "../src/platform/program.js";
import { registerBlocks } from "../src/platform/blocks.js";
import { textesDu } from "../src/platform/i18n.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const gamesDir = path.join(here, "../src/games");
const sansId = (p = []) => p.map(({ id, ...n }) => ({ ...n, body: n.body ? sansId(n.body) : undefined, else: n.else ? sansId(n.else) : undefined }));
const nettoyer = (p = []) => JSON.parse(JSON.stringify(sansId(p)));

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
        assert.deepEqual(nettoyer(blocksToProgram(start.getNextBlock())), nettoyer(niveau.depart));
      } finally { ws.dispose(); }
    });
  }
}
