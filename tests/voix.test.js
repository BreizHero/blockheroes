// Lecture à voix haute : chaque phrase lue dans les langues qui ont des voix a son fichier audio, et aucun fichier n'est orphelin.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { phrases } from "../tools/voix/phrases.mjs";

const racine = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dossier = path.join(racine, "src/voix");
const langues = fs.existsSync(dossier) ? fs.readdirSync(dossier) : [];

test("des voix existent pour fr, en et de", () => {
  for (const c of ["fr", "en", "de"]) assert.ok(langues.includes(c), `voix ${c} manquante`);
});

for (const code of langues) {
  test(`voix ${code} : une phrase = un fichier, pas de fichier en trop`, async () => {
    const attendus = (await phrases(code)).map((p) => p.fichier).sort();
    const presents = fs.readdirSync(path.join(dossier, code)).filter((f) => f.endsWith(".mp3")).sort();
    assert.deepEqual(presents, attendus);
  });
}
