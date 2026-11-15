// Contrôle de la mise en page : chaque jeu, à plusieurs tailles d'écran, doit tenir dans la fenêtre (pas de défilement,
// bouton Exécuter visible). Lance Vite et Chromium (lourds : à lancer avec nice, sur peu de jeux et de tailles).
// Usage : nice -n 19 node --experimental-websocket tools/mesure-ecran.mjs [jeu1,jeu2|tous] [LxH,...] [--capture=dossier] [--niveau=N] [--js=code]
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const { createServer } = await import(`${RACINE}/node_modules/vite/dist/node/index.js`);
const arg = process.argv.slice(2);
const capture = (arg.find((a) => a.startsWith("--capture=")) ?? "").slice(10);
const pos = arg.filter((a) => !a.startsWith("--"));
const TOUS = ["crabe","dragon","espace","football","musique","labo","atelier","convoi","mira","coffre","detecteur","cuisine","labyrinthe","usine","defense","metier","course","semaine","jumeaux","chanteur","circuit","electro","circuits"];
const jeux = !pos[0] || pos[0] === "tous" ? TOUS : pos[0].split(",");
const tailles = (pos[1] ?? "1920x1080,1366x768,1280x720,1024x768,768x1024,390x844,844x390,360x640").split(",").map((s) => s.split("x").map(Number));
const js = (arg.find((a) => a.startsWith("--js=")) ?? "").slice(5); // code exécuté après le chargement (ex. cliquer sur un bouton)
const niveau = (arg.find((a) => a.startsWith("--niveau=")) ?? "").slice(9);
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const profil = fs.mkdtempSync(path.join(os.tmpdir(), "bh-mesure-"));
const serveur = await createServer({ root: RACINE, configFile: false, base: "./", logLevel: "error", server: { host: "127.0.0.1", port: 0, watch: null } }); // ni fichier de config ni surveillance de fichiers (inutiles ici ; la limite inotify du système peut être saturée)
await serveur.listen();
const base = serveur.resolvedUrls.local[0];
const proc = spawn("chromium", ["--headless", "--no-sandbox", "--disable-gpu", "--force-prefers-reduced-motion", "--remote-debugging-port=0", `--user-data-dir=${profil}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsUrl = await new Promise((res, rej) => { let s = ""; proc.stderr.on("data", (d) => { s += d; const m = s.match(/DevTools listening on (ws:\/\/\S+)/); if (m) res(m[1]); }); setTimeout(() => rej(new Error("timeout chromium")), 20000); });
const sock = new WebSocket(wsUrl); await new Promise((r) => sock.addEventListener("open", r, { once: true }));
let id = 0; const att = new Map(); const ecout = []; const erreurs = [];
ecout.push((m) => { if (m.method === "Runtime.exceptionThrown") erreurs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); });
sock.addEventListener("message", ({ data }) => { const m = JSON.parse(data); if (m.id && att.has(m.id)) { const { resolve, reject } = att.get(m.id); att.delete(m.id); m.error ? reject(new Error(m.error.message)) : resolve(m.result); } else ecout.forEach((f) => f(m)); });
const env = (method, params = {}, sessionId) => new Promise((resolve, reject) => { att.set(++id, { resolve, reject }); sock.send(JSON.stringify({ id, method, params, sessionId })); });
const { targetId } = await env("Target.createTarget", { url: "about:blank" });
const { sessionId } = await env("Target.attachToTarget", { targetId, flatten: true });
const page = (m, p) => env(m, p, sessionId);
await page("Page.enable"); await page("Runtime.enable");
const evaluer = async (expr) => { const r = await page("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text); return r.result.value; };
if (capture) fs.mkdirSync(capture, { recursive: true });
const MESURE = `(() => {
  const e = document.scrollingElement, r = (s) => { const x = document.querySelector(s); if (!x) return null; const b = x.getBoundingClientRect(); return { h: Math.round(b.height), w: Math.round(b.width), bas: Math.round(b.bottom), haut: Math.round(b.top), droite: Math.round(b.right) }; };
  return { sh: e.scrollHeight, ih: innerHeight, sw: e.scrollWidth, iw: innerWidth, run: r("[data-ref=run]") ?? r("[data-ref=tester]"), canvas: r("[data-ref=stage]") ?? r(".bh-creer-grille"), blockly: r("[data-ref=blockly]"), feedback: r("[data-ref=feedback]"), mission: r(".bh-mission") };
})()`;
let mal = 0, total = 0;
for (const jeu of jeux) for (const [w, h] of tailles) {
  await page("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 });
  await page("Page.navigate", { url: `${base}index.html?lang=fr#${jeu}` });
  await pause(1800);
  if (niveau) { await evaluer(`window.blockheroes?.loadLevel(${Number(niveau)})`); await pause(500); }
  if (js) { const r = await evaluer(js); if (r !== undefined) console.log("  →", String(r).slice(0, 400)); await pause(900); }
  const m = await evaluer(MESURE);
  total++;
  const defauts = [];
  if (m.sh > m.ih + 1) defauts.push(`défile +${m.sh - m.ih}px`);
  if (m.sw > m.iw + 1) defauts.push(`déborde en largeur +${m.sw - m.iw}px`);
  if (!m.run) defauts.push("bouton absent"); else if (m.run.bas > m.ih || m.run.droite > m.iw) defauts.push("bouton hors écran");
  if (m.canvas && (m.canvas.h < 50 || m.canvas.w < 150)) defauts.push(`scène trop petite ${m.canvas.w}x${m.canvas.h}`);
  if (m.blockly && m.blockly.h < 110) defauts.push(`blocs trop petits ${m.blockly.w}x${m.blockly.h}`);
  if (defauts.length) mal++;
  console.log(`${defauts.length ? "✗" : "✓"} ${jeu.padEnd(11)} ${w}x${h}  scène ${m.canvas ? m.canvas.w + "x" + m.canvas.h : "-"}  blocs ${m.blockly ? m.blockly.w + "x" + m.blockly.h : "-"}  ${defauts.join(", ")}`);
  if (capture) { const { data } = await page("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(path.join(capture, `${jeu}-${w}x${h}.png`), Buffer.from(data, "base64")); }
}
console.log(`\n${total - mal}/${total} tailles sans défaut`);
if (erreurs.length) console.log(`${erreurs.length} exception(s) JavaScript :`, [...new Set(erreurs)].slice(0, 5));
sock.close(); proc.kill(); await serveur.close(); process.exit(0);
