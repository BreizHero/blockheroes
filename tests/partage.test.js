// Niveaux partagés : le code d'un labyrinthe dessiné par un élève doit être sûr à jouer, d'où qu'il vienne.
import { test } from "node:test";
import assert from "node:assert/strict";
import { encoder, decoder, verifierCarte, niveauPartage, sortieAtteignable } from "../src/platform/partage.js";
import { simulate } from "../src/platform/engine.js";
import { rules } from "../src/games/labyrinthe/rules.js";
import { SOLUTIONS } from "./solutions/labyrinthe.js";

const carte = ["#####", "#R..#", "###.#", "#S..#", "#####"];

test("partage : un code se décode en la même carte et le même nombre de blocs", () => {
  const d = decoder(encoder(carte, 7));
  assert.deepEqual(d, { carte, blocs: 7, direction: "est", outils: ["avancer", "tourner_gauche", "tourner_droite", "repeter", "jusqua", "si", "si_sinon"], max: 0 });
});

test("partage : la direction, les blocs permis et la limite de blocs voyagent dans le code", () => {
  const d = decoder(encoder(carte, 4, { direction: "sud", outils: ["avancer", "tourner_droite", "repeter"], max: 6 }));
  assert.equal(d.direction, "sud");
  assert.deepEqual(d.outils, ["avancer", "tourner_droite", "repeter"]);
  assert.equal(d.max, 6);
  const niveau = niveauPartage({ rules }, d, "x");
  assert.deepEqual(niveau.tools, ["avancer", "tourner_droite", "repeter"]);
  assert.equal(niveau.max, 6);
  assert.equal(niveau.dir, 1);
});

test("partage : les anciens codes (v1) restent valables", () => {
  const v1 = btoa(`v1~5~${carte.join("|")}`);
  const d = decoder(v1);
  assert.equal(d.direction, "est");
  assert.equal(d.max, 0);
});

test("partage : un code v2 sans le bloc « avancer » ou avec une lettre inconnue est refusé", () => {
  const sans = btoa(`v2~5~e~gd~0~${carte.join("|")}`);
  const inconnue = btoa(`v2~5~e~aZ~0~${carte.join("|")}`);
  const direction = btoa(`v2~5~x~a~0~${carte.join("|")}`);
  for (const c of [sans, inconnue, direction]) assert.equal(decoder(c), null);
});

test("partage : le code est du base64url (sans / + = # ni espace) : sûr dans une adresse", () => {
  assert.match(encoder(carte, 7), /^[A-Za-z0-9_-]+$/);
});

test("partage : une carte sans chemin, sans départ ou trop grande est refusée", () => {
  assert.equal(verifierCarte(["#####", "#R#S#", "#####"]), "chemin");
  assert.equal(verifierCarte(["#####", "#...#", "#####"]), "departSortie");
  assert.equal(verifierCarte(["#####", "#RRS#", "#####"]), "departSortie");
  assert.equal(verifierCarte(["###", "#R#S", "###"]), "taille");
  assert.equal(verifierCarte(["#R.S#", "x####"]), "taille");
  assert.equal(verifierCarte(Array.from({ length: 40 }, () => "#".repeat(5))), "taille");
  assert.equal(verifierCarte(carte), null);
  assert.equal(sortieAtteignable(carte), true);
});

test("partage : un code invalide ou malveillant est refusé sans erreur", () => {
  for (const mauvais of ["", "n'importe quoi", "%%%", encoder(["#####", "#R#S#", "#####"], 3), btoa("v1~0~#R.S#"), btoa("v2~3~#R.S#"), btoa("v1~x~#R.S#"), btoa("v1~3~<script>"), undefined]) {
    assert.equal(decoder(mauvais), null, String(mauvais));
  }
});

test("partage : un niveau partagé se joue avec la règle de la main droite", () => {
  const labyrinthe = { rules };
  const niveau = niveauPartage(labyrinthe, { carte, blocs: 6 }, "abc");
  assert.equal(niveau.texteId, "partage");
  assert.equal(niveau.best, 6);
  assert.equal(simulate(niveau, SOLUTIONS["03-la-main-sur-le-mur"], rules).outcome, "win");
});
