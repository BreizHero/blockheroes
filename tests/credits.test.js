// Crédits : chaque contenu tiers est listé avec son auteur et sa licence ; chaque échantillon sonore du studio
// musique (src/games/musique/samples) est documenté avec son fichier d'origine, et inversement.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CREDITS, ECHANTILLONS } from "../src/platform/credits.js";
import { PAQUETS } from "../src/langues/index.js";

const racine = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

test("chaque échantillon du studio musique est documenté, et chaque source documentée existe", () => {
  const dossier = path.join(racine, "src/games/musique/samples");
  const fichiers = fs.readdirSync(dossier).filter((f) => f.endsWith(".mp3")).sort();
  assert.deepEqual(fichiers, Object.keys(ECHANTILLONS).sort());
  // chaque échantillon est aussi rattaché à une des sources de la page « Crédits »
  const rattaches = CREDITS.flatMap((c) => Object.keys(c.fichiers ?? {})).sort();
  assert.deepEqual(rattaches, fichiers);
  for (const [fichier, source] of Object.entries(ECHANTILLONS)) {
    if (fichier.startsWith("effet-")) {
      // bruitages (Wikimedia Commons) : « titre — auteur — licence — page » ; la licence autorise l'usage commercial
      assert.match(source, / — (CC0|Public domain|CC BY (2\.5|3\.0|4\.0)) — https:\/\/commons\.wikimedia\.org\/wiki\/File:/, fichier);
    } else {
      assert.match(source, /\.wav$/, fichier);
    }
  }
  const taille = fichiers.reduce((n, f) => n + fs.statSync(path.join(dossier, f)).size, 0);
  assert.ok(taille < 600 * 1024, `échantillons trop lourds : ${taille} octets`);
});

test("chaque contenu tiers a un auteur, une licence, un lien https et un texte d'usage dans les 6 langues", () => {
  assert.ok(CREDITS.length >= 5);
  for (const c of CREDITS) {
    for (const champ of ["id", "nom", "auteur", "licence", "url", "usage"]) assert.ok(c[champ], `${c.id} : ${champ} manquant`);
    assert.match(c.url, /^https:\/\//, c.id);
    for (const [code, paquet] of Object.entries(PAQUETS)) {
      assert.ok(paquet.ui.credits.usages[c.usage], `${code} : usage « ${c.usage} » manquant`);
    }
  }
  assert.equal(new Set(CREDITS.map((c) => c.id)).size, CREDITS.length);
});
