// Sauvegarde locale : reprise de la progression des niveaux renommés. Un localStorage factice remplace celui du navigateur.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createStorage, RENOMMES } from "../src/platform/storage.js";

beforeEach(() => {
  const data = new Map();
  globalThis.localStorage = {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: (k) => data.delete(k),
    keys: () => [...data.keys()],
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
