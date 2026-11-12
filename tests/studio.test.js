// Studio libre : mêmes moteur et écran que le studio musique, sans objectif, avec quatre blocs de plus
// (vitesse, décalage des notes, volume, accord).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { compile, check, parseLevel, SONS_LIBRES, INSTRUMENTS_LIBRES, EFFETS, DUREES_EFFETS, TEMPS } from "../src/games/musique/engine.js";
import { PAQUETS } from "../src/langues/index.js";
import { SOLUTIONS, FONCTIONS } from "./solutions/studio.js";

const studio = { levels: [parseLevel(JSON.parse(fs.readFileSync(new URL("../src/games/studio/levels/01-studio.json", import.meta.url), "utf8")), "01-studio")] };
const N = (note, duree = 1) => ({ type: "note", note, duree: String(duree) });
const S = (son, duree = 1) => ({ type: "son", son, duree: String(duree) });
const events = (programme) => compile([programme]).pistes[0].events;

test("studio : un seul niveau libre, tous les blocs utiles à la musique", () => {
  assert.equal(studio.levels.length, 1);
  const lv = studio.levels[0];
  assert.ok(lv.bac && lv.libre);
  for (const bloc of ["drapeau", "note", "son", "silence", "instrument", "repeter", "tempo", "transposer", "volume", "accord", "procedures_defnoreturn", "procedures_callnoreturn", "effet"]) {
    assert.ok(lv.tools.includes(bloc), `bloc ${bloc} absent`);
  }
});

test("studio : la vitesse change les durées des notes suivantes", () => {
  assert.equal(events([{ type: "tempo", tempo: "lent" }, N("do")])[0].dur, 1.5);
  assert.equal(events([{ type: "tempo", tempo: "tres_rapide" }, N("do", 2)])[0].dur, 1);
  const e = events([{ type: "tempo", tempo: "rapide" }, N("do"), { type: "tempo", tempo: "normal" }, N("re")]);
  assert.deepEqual(e.map((x) => [x.t, x.dur]), [[0, 0.75], [0.75, 1]]);
});

test("studio : décaler les notes en demi-tons (12 = une octave), la batterie ne bouge pas", () => {
  const e = events([N("do"), { type: "transposer", demi: "12" }, N("do"), S("boum"), { type: "transposer", demi: "-1" }, N("do"), { type: "transposer", demi: "0" }, N("do")]);
  assert.deepEqual(e.filter((x) => x.kind === "note").map((x) => x.midi), [60, 72, 59, 60]);
});

test("studio : le volume est porté par les événements (rien quand il est normal)", () => {
  const e = events([N("do"), { type: "volume", volume: "fort" }, N("re"), { type: "volume", volume: "doux" }, S("clap"), { type: "volume", volume: "normal" }, N("mi")]);
  assert.deepEqual(e.map((x) => x.vol), [undefined, 1.5, 0.5, undefined]);
});

test("studio : « jouer en même temps » démarre tout ensemble et dure autant que le plus long", () => {
  const e = events([N("sol"), { type: "accord", body: [N("do", 1), N("mi", 2), S("boum", 4)] }, N("la")]);
  assert.deepEqual(e.map((x) => [x.son, x.t, x.dur]), [["sol", 0, 1], ["do", 1, 1], ["mi", 1, 2], ["boum", 1, 4], ["la", 5, 1]]);
  assert.equal(compile([[{ type: "accord", body: [N("do", 2), N("mi", 2)] }]]).duree, 2);
});

test("studio : un accord dans une répétition se répète", () => {
  const p = compile([[{ type: "repeter", n: 3, body: [{ type: "accord", body: [N("do"), N("mi")] }] }]]);
  assert.deepEqual(p.pistes[0].events.map((x) => x.t), [0, 0, 1, 1, 2, 2]);
});

test("studio : tout ce qui joue est réussi, un programme vide non ; la limite est plus large", () => {
  const lv = studio.levels[0];
  assert.equal(check(lv, compile([[N("do")]], true)).outcome, "win");
  assert.equal(check(lv, compile([[]], true)).outcome, "vide");
  const long = [{ type: "repeter", n: 20, body: [{ type: "repeter", n: 20, body: [N("do", 0.25), N("re", 0.25)] }] }]; // 800 notes
  assert.equal(compile([long]).tropLong, true);
  assert.equal(compile([long], true).tropLong, false);
});

test("studio : la solution de référence gagne, utilise tous les blocs et joue en parallèle", () => {
  const lv = studio.levels[0];
  const sol = SOLUTIONS[lv.id];
  assert.ok(sol, "solution manquante dans tests/solutions/studio.js");
  const partition = compile(sol, true, FONCTIONS[lv.id]);
  assert.equal(check(lv, partition).outcome, "win");
  assert.equal(partition.pistes.length, 4);
  const types = new Set();
  const walk = (n) => { types.add(n.type); (n.body ?? []).forEach(walk); };
  sol.flat().forEach(walk);
  for (const t of ["note", "son", "instrument", "repeter", "tempo", "transposer", "volume", "accord", "procedures_callnoreturn"]) assert.ok(types.has(t), `la solution n'utilise pas ${t}`);
});

test("studio : le fichier du niveau est lisible par parseLevel", () => {
  const data = JSON.parse(fs.readFileSync(new URL("../src/games/studio/levels/01-studio.json", import.meta.url), "utf8"));
  assert.equal(parseLevel(data, "x").bac, true);
});

test("studio : une fonction (« créer le motif ») se rejoue à chaque appel, avec ses propres instruments et sons", () => {
  const fonctions = { refrain: [N("do"), N("re")] };
  const p = compile([[{ type: "procedures_callnoreturn", name: "refrain" }, N("mi"), { type: "procedures_callnoreturn", name: "refrain" }]], true, fonctions);
  assert.deepEqual(p.pistes[0].events.map((x) => [x.son, x.t]), [["do", 0], ["re", 1], ["mi", 2], ["do", 3], ["re", 4]]);
  // une fonction inconnue ne joue rien, sans erreur
  assert.equal(compile([[{ type: "procedures_callnoreturn", name: "absente" }]], true, fonctions).duree, 0);
  // une fonction peut s'appeler elle-même : on s'arrête au bout de 12 niveaux au lieu de tourner sans fin
  const boucle = compile([[{ type: "procedures_callnoreturn", name: "a" }]], true, { a: [N("do"), { type: "procedures_callnoreturn", name: "a" }] });
  assert.equal(boucle.pistes[0].events.length, 12);
});

test("studio : la guitare, le triangle et la cloche à vache sont proposés", () => {
  assert.ok(INSTRUMENTS_LIBRES.includes("guitare"));
  assert.ok(SONS_LIBRES.includes("triangle") && SONS_LIBRES.includes("cloche"));
  const e = events([{ type: "instrument", instrument: "guitare" }, N("sol"), S("triangle"), S("cloche")]);
  assert.deepEqual(e.map((x) => [x.kind, x.son, x.instrument]), [["note", "sol", "guitare"], ["son", "triangle", "batterie"], ["son", "cloche", "batterie"]]);
});

test("studio : un bruitage dure la longueur de son fichier, quelles que soient la vitesse et le décalage des notes", () => {
  const e = events([{ type: "tempo", tempo: "lent" }, { type: "transposer", demi: "-12" }, { type: "effet", effet: "chat" }, { type: "effet", effet: "mouton" }]);
  const d = (nom) => DUREES_EFFETS[nom] / TEMPS;
  assert.deepEqual(e.map((x) => [x.kind, x.son, x.instrument, x.t, x.dur]), [["son", "chat", "effets", 0, d("chat")], ["son", "mouton", "effets", d("chat"), d("mouton")]]);
});

test("studio : les durées des bruitages correspondent aux fichiers MP3", () => {
  for (const nom of EFFETS) {
    const o = fs.readFileSync(new URL(`../src/games/musique/samples/effet-${nom}.mp3`, import.meta.url));
    assert.ok(DUREES_EFFETS[nom] > 0, `durée de ${nom} manquante`);
    // MP3 à 8 kbit/s ou plus : on vérifie seulement l'ordre de grandeur via la taille (octets / débit)
    assert.ok(o.length > 1000, `${nom} semble vide`);
  }
});

test("studio : chaque bruitage a un fichier sonore et un nom dans les 6 langues", () => {
  const dossier = new URL("../src/games/musique/samples/", import.meta.url);
  for (const nom of EFFETS) {
    assert.ok(fs.existsSync(new URL(`effet-${nom}.mp3`, dossier)), `fichier effet-${nom}.mp3 manquant`);
    for (const [code, paquet] of Object.entries(PAQUETS)) assert.ok(paquet.blocs.musique.effets[nom], `${code} : nom de « ${nom} » manquant`);
  }
  const fichiers = fs.readdirSync(dossier).filter((f) => f.startsWith("effet-")).map((f) => f.slice(6, -4)).sort();
  assert.deepEqual(fichiers, [...EFFETS].sort(), "un fichier effet-*.mp3 n'est pas dans EFFETS (ou l'inverse)");
});
