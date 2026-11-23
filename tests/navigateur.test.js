// Tests dans un vrai navigateur (Chromium headless) : npm run test:navigateur
// Lance Vite, ouvre tests/navigateur/harness.html (chaque niveau de chaque jeu, solutions en vrais blocs, bouton Exécuter),
// puis parcourt l'application elle-même : parcours, étapes et langues. Demande Chromium et Node 20+ (WebSocket).
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const racine = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const chromium = ["chromium", "chromium-browser", "google-chrome", "chrome"].find((b) => spawnSync("which", [b]).status === 0);
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/** Lance Chromium et renvoie un petit client du protocole DevTools. */
async function lancerNavigateur(profil) {
  const processus = spawn(chromium, ["--headless", "--no-sandbox", "--disable-gpu", "--force-prefers-reduced-motion", "--remote-debugging-port=0", `--user-data-dir=${profil}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((resolve, reject) => {
    let sortie = "";
    processus.stderr.on("data", (d) => { sortie += d; const m = sortie.match(/DevTools listening on (ws:\/\/\S+)/); if (m) resolve(m[1]); });
    processus.on("exit", () => reject(new Error(`Chromium s'est arrêté : ${sortie}`)));
    setTimeout(() => reject(new Error("Chromium ne répond pas")), 20000);
  });
  const socket = new WebSocket(wsUrl);
  await new Promise((r) => socket.addEventListener("open", r, { once: true }));
  let id = 0;
  const attente = new Map();
  const ecouteurs = [];
  socket.addEventListener("message", ({ data }) => {
    const m = JSON.parse(data);
    if (m.id && attente.has(m.id)) { const { resolve, reject } = attente.get(m.id); attente.delete(m.id); m.error ? reject(new Error(m.error.message)) : resolve(m.result); }
    else ecouteurs.forEach((f) => f(m));
  });
  const envoyer = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    attente.set(++id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });
  const { targetId } = await envoyer("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await envoyer("Target.attachToTarget", { targetId, flatten: true });
  const page = (method, params) => envoyer(method, params, sessionId);
  const erreurs = [];
  ecouteurs.push((m) => { if (m.method === "Runtime.exceptionThrown") erreurs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); });
  await page("Page.enable");
  await page("Runtime.enable");
  return {
    erreurs,
    async evaluer(expression) {
      const r = await page("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    },
    async ouvrir(url) {
      const charge = new Promise((r) => { const f = (m) => { if (m.method === "Page.loadEventFired") { ecouteurs.splice(ecouteurs.indexOf(f), 1); r(); } }; ecouteurs.push(f); });
      await page("Page.navigate", { url });
      await charge;
    },
    /** Ferme la connexion puis attend la fin de Chromium (il écrit encore dans son profil). */
    async fermer() {
      socket.close();
      const fini = new Promise((r) => processus.once("exit", r));
      processus.kill();
      await fini;
    },
  };
}

test("navigateur", { skip: !chromium || typeof WebSocket === "undefined" ? "Chromium ou WebSocket (Node 20 : --experimental-websocket) indisponible" : false, timeout: 600000 }, async (t) => {
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), "bh-chromium-"));
  const serveur = await createServer({ root: racine, logLevel: "error", server: { host: "127.0.0.1", port: 0 } });
  let nav;
  try {
    await serveur.listen();
    const base = serveur.resolvedUrls.local[0];
    nav = await lancerNavigateur(profil);

    // 1. chaque niveau de chaque jeu
    await nav.ouvrir(`${base}tests/navigateur/harness.html?lang=en`);
    for (const r of await nav.evaluer("window.__fin")) await t.test(r.nom, () => assert.ok(r.ok, r.detail));

    // 2. l'application : parcours (chaque étape) et langues
    const lire = () => nav.evaluer(`({ titre: document.querySelector("[data-ref=levelTitle]")?.textContent?.trim() ?? "", dir: document.documentElement.dir, lang: document.documentElement.lang })`);
    await nav.ouvrir(`${base}index.html?lang=en`);
    for (const f of fs.readdirSync(path.join(racine, "src/parcours")).filter((x) => x.endsWith(".json")).sort()) {
      const p = JSON.parse(fs.readFileSync(path.join(racine, "src/parcours", f), "utf8"));
      const pid = f.replace(/^\d+-/, "").replace(".json", "");
      for (let i = 0; i < p.etapes.length; i++) {
        await nav.evaluer(`location.hash = "parcours/${pid}/${i}"`);
        await pause(400);
        const r = await lire();
        await t.test(`parcours ${pid} / étape ${i + 1} : le niveau s'affiche`, () => assert.ok(r.titre, "pas de titre de niveau"));
      }
    }
    for (const [lang, dir] of [["fr", "ltr"], ["de", "ltr"], ["hi", "ltr"], ["ru", "ltr"], ["ar", "rtl"]]) {
      await nav.ouvrir(`${base}index.html?lang=${lang}#crabe`);
      await pause(600);
      const r = await lire();
      await t.test(`langue ${lang} : le jeu s'affiche, sens d'écriture ${dir}`, () => { assert.ok(r.titre); assert.equal(r.dir, dir); assert.equal(r.lang, lang); });
    }
    // 3. « Crée ton niveau » (#creer) et un niveau partagé (#partage/<code>)
    await nav.ouvrir(`${base}index.html?lang=en#creer`);
    await pause(1500); // machine lente ou chargée : laisser l'éditeur se dessiner
    const cases = await nav.evaluer(`document.querySelectorAll(".bh-creer-case").length`);
    await t.test("créer : l'éditeur affiche la grille de 13 × 9 cases", () => assert.equal(cases, 117));
    await nav.evaluer(`document.querySelector("[data-ref=tester]").click()`);
    await pause(1000);
    const test = await nav.evaluer(`({ jeu: !!document.querySelector(".blockheroes [data-ref=run]"), titre: document.querySelector("[data-ref=levelTitle]")?.textContent?.trim() })`);
    await t.test("créer : « Test my maze » monte le labyrinthe dessiné", () => { assert.ok(test.jeu); assert.equal(test.titre, "A friend’s maze"); });
    const code = await nav.evaluer(`import("/src/platform/partage.js").then((m) => m.encoder(["#####", "#R..#", "###.#", "#S..#", "#####"], 6))`);
    await nav.evaluer(`location.hash = "partage/${code}"`);
    await pause(800);
    const partage = await nav.evaluer(`({ jeu: !!document.querySelector(".blockheroes [data-ref=run]"), niveaux: document.querySelectorAll(".bh-lvl").length })`);
    await t.test("partage : un code valide monte un niveau jouable", () => { assert.ok(partage.jeu); assert.equal(partage.niveaux, 1); });
    await nav.evaluer(`location.hash = "partage/pas-un-code"`);
    await pause(500);
    const invalide = await nav.evaluer(`document.querySelector("h1")?.textContent?.trim()`);
    await t.test("partage : un code invalide affiche un message", () => assert.equal(invalide, "This link is not a valid maze."));
    await t.test("aucune exception dans l'application", () => assert.deepEqual(nav.erreurs, []));
  } finally {
    await nav?.fermer();
    await serveur.close();
    fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
});
