// Vérifie que chaque parcours (src/parcours/*.json) pointe vers des niveaux qui existent : npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { messages } from "../src/platform/ui/messages.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(here, "../src/parcours");
const gamesDir = path.join(here, "../src/games");

for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json")).sort()) {
  const p = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  test(`parcours ${f} : chaque étape existe`, () => {
    assert.ok(p.etapes.length > 0, "parcours vide");
    for (const e of p.etapes) {
      assert.ok(fs.existsSync(path.join(gamesDir, e.jeu, "levels", `${e.niveau}.json`)), `niveau introuvable : ${e.jeu}/${e.niveau}`);
      assert.ok(e.notion in messages().notions, `notion inconnue « ${e.notion} » (à ajouter dans ui/messages.js)`);
    }
    const vus = new Set(p.etapes.map((e) => `${e.jeu}/${e.niveau}`));
    assert.equal(vus.size, p.etapes.length, "une étape apparaît deux fois");
  });
}
