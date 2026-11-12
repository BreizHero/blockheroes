// Sauvegarde locale : reprise de la progression des niveaux renommés. Un localStorage factice remplace celui du navigateur.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createStorage, joueurs, RENOMMES } from "../src/platform/storage.js";

beforeEach(() => {
  const data = new Map();
  globalThis.localStorage = {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: (k) => data.delete(k),
    keys: () => [...data.keys()],
    get length() { return data.size; },
    key: (i) => [...data.keys()][i] ?? null,
  };
});

test("football : étoiles et programme d'un niveau renommé sont repris sous le nouvel id", () => {
  localStorage.setItem("blockheroes-football-progression", JSON.stringify({ "01-coup-d-envoi": 3, "02-le-une-deux": 2, "06-la-grande-finale": 3 }));
  localStorage.setItem("blockheroes-football-programme-02-le-une-deux", JSON.stringify({ blocks: "x" }));
  const s = createStorage("blockheroes-football");
  assert.deepEqual(s.getProgress(), { "01-coup-d-envoi": 3, "04-le-une-deux": 2, "09-la-grande-finale": 3 });
  assert.deepEqual(s.getProgram("04-le-une-deux"), { blocks: "x" });
  assert.equal(s.getProgram("02-le-une-deux"), null);
});

test("la reprise est sans effet la deuxième fois et n'écrase pas un nouveau résultat", () => {
  localStorage.setItem("blockheroes-football-progression", JSON.stringify({ "03-le-slalom": 2, "05-le-slalom": 3 }));
  createStorage("blockheroes-football");
  assert.deepEqual(createStorage("blockheroes-football").getProgress(), { "05-le-slalom": 3 });
});

test("les autres jeux ne sont pas touchés", () => {
  localStorage.setItem("blockheroes-crabe-progression", JSON.stringify({ "02-le-une-deux": 1 }));
  assert.deepEqual(createStorage("blockheroes-crabe").getProgress(), { "02-le-une-deux": 1 });
});

test("sans stockage disponible, rien ne plante", () => {
  globalThis.localStorage = { getItem() { throw new Error("bloqué"); }, setItem() { throw new Error("bloqué"); }, removeItem() { throw new Error("bloqué"); } };
  assert.deepEqual(createStorage("blockheroes-football").getProgress(), {});
});

test("les nouveaux ids de RENOMMES existent bien", async () => {
  const { default: fs } = await import("node:fs");
  for (const nouveau of Object.values(RENOMMES["blockheroes-football"])) {
    assert.ok(fs.existsSync(new URL(`../src/games/football/levels/${nouveau}.json`, import.meta.url)), nouveau);
  }
});

test("joueurs : chacun garde sa progression, l'invité garde celle d'avant", () => {
  localStorage.setItem("blockheroes-crabe-progression", JSON.stringify({ "01": 3 }));
  assert.equal(joueurs.actif(), "");
  const lea = joueurs.creer("  Léa ");
  const tom = joueurs.creer("Tom");
  assert.deepEqual(joueurs.liste().map((j) => j.nom), ["Léa", "Tom"]);
  joueurs.choisir(lea);
  assert.deepEqual(createStorage("blockheroes-crabe").getProgress(), {});
  createStorage("blockheroes-crabe").setProgress({ "01": 2, "02": 1 });
  createStorage("blockheroes-crabe").setProgram("02", { blocks: "léa" });
  joueurs.choisir(tom);
  assert.deepEqual(createStorage("blockheroes-crabe").getProgress(), {});
  joueurs.choisir(lea);
  assert.deepEqual(createStorage("blockheroes-crabe").getProgress(), { "01": 2, "02": 1 });
  assert.deepEqual(createStorage("blockheroes-crabe").getProgram("02"), { blocks: "léa" });
  joueurs.choisir("");
  assert.deepEqual(createStorage("blockheroes-crabe").getProgress(), { "01": 3 });
});

test("joueurs : un prénom déjà pris retrouve le joueur, un prénom vide n'en crée pas", () => {
  const a = joueurs.creer("Zoé");
  assert.equal(joueurs.creer("zoé"), a);
  assert.equal(joueurs.creer("   "), "");
  assert.equal(joueurs.liste().length, 1);
});

test("joueurs : effacer vide la progression sans toucher aux autres ; supprimer retire le joueur", () => {
  localStorage.setItem("blockheroes-crabe-progression", JSON.stringify({ "01": 3 }));
  localStorage.setItem("blockheroes-son", "muet");
  const lea = joueurs.creer("Léa"), tom = joueurs.creer("Tom");
  joueurs.choisir(lea); createStorage("blockheroes-dragon").setProgress({ a: 1 });
  joueurs.choisir(tom); createStorage("blockheroes-dragon").setProgress({ b: 2 });
  joueurs.effacer(lea);
  joueurs.choisir(lea);
  assert.deepEqual(createStorage("blockheroes-dragon").getProgress(), {});
  joueurs.choisir(tom);
  assert.deepEqual(createStorage("blockheroes-dragon").getProgress(), { b: 2 });
  joueurs.supprimer(tom);
  assert.equal(joueurs.actif(), "");
  assert.deepEqual(joueurs.liste().map((j) => j.nom), ["Léa"]);
  assert.equal(localStorage.getItem("blockheroes-son"), "muet");
  joueurs.effacer("");
  assert.equal(localStorage.getItem("blockheroes-crabe-progression"), null);
  assert.equal(localStorage.getItem("blockheroes-son"), "muet");
});
