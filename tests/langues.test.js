// Vérifie chaque langue de src/langues/ : même structure que l'anglais (en.js, langue par défaut et de repli)
// et rien d'oublié (chaque jeu, niveau, parcours et lien de l'accueil est traduit) : npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PAQUETS } from "../src/langues/index.js";
import { LANGUE_PAR_DEFAUT, textesDu, texteNiveau, texteParcours } from "../src/platform/i18n.js";
import { messages } from "../src/platform/ui/messages.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, "../src");
const jsons = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.replace(".json", ""));
const jeux = fs.readdirSync(path.join(src, "games")).filter((g) => fs.existsSync(path.join(src, "games", g, "levels")));
const parcours = jsons(path.join(src, "parcours")).map((f) => f.replace(/^\d+-/, ""));
const ref = PAQUETS.en;

// Compare la forme de deux valeurs : mêmes clés, fonctions au même endroit avec le même nombre de paramètres.
function memeForme(a, b, chemin, erreurs) {
  if (typeof b === "function") {
    if (typeof a !== "function") erreurs.push(`${chemin} doit être une fonction`);
    else if (a.length !== b.length) erreurs.push(`${chemin} : ${b.length} paramètre(s) attendu(s)`);
    else for (const args of [[1, 1, true], [2, 3, false], [5, 9, true]]) {
      const r = a(...args.slice(0, a.length).map((x) => (typeof x === "number" ? x : x)));
      if (typeof r !== "string" || !r) erreurs.push(`${chemin} ne renvoie pas de texte`);
    }
  } else if (b && typeof b === "object" && !Array.isArray(b)) {
    if (!a || typeof a !== "object") return erreurs.push(`${chemin} manquant`);
    for (const k of Object.keys(b)) {
      if (!(k in a)) erreurs.push(`${chemin}.${k} manquant`);
      else memeForme(a[k], b[k], `${chemin}.${k}`, erreurs);
    }
    for (const k of Object.keys(a)) if (!(k in b) && chemin !== "") erreurs.push(`${chemin}.${k} en trop (absent de en.js)`);
  } else if (typeof b === "string") {
    if (typeof a !== "string" || !a.trim()) erreurs.push(`${chemin} : texte vide ou manquant`);
  } else if (Array.isArray(b)) {
    if (!Array.isArray(a) || a.length !== b.length) erreurs.push(`${chemin} : liste de ${b.length} éléments attendue`);
  }
  return erreurs;
}

test("l'anglais est la langue par défaut et de repli", () => {
  assert.equal(LANGUE_PAR_DEFAUT, "en");
  assert.equal(messages().run, ref.ui.run); // hors navigateur, la langue courante est la langue par défaut
});

test("aucun texte n'est écrit dans les JSON : titres, consignes et descriptions sont dans src/langues/", () => {
  const fichiers = [
    ...jeux.flatMap((j) => jsons(path.join(src, "games", j, "levels")).map((n) => path.join(src, "games", j, "levels", `${n}.json`))),
    ...jsons(path.join(src, "parcours")).map((n) => path.join(src, "parcours", `${n}.json`)),
  ];
  for (const f of fichiers) {
    const data = JSON.parse(fs.readFileSync(f, "utf8"));
    for (const champ of ["titre", "consigne", "description"]) assert.ok(!(champ in data), `${path.relative(src, f)} : « ${champ} » doit être dans src/langues/`);
  }
});

test("un texte manquant dans une langue retombe sur l'anglais", () => {
  const jeu = { id: "crabe" }, niveau = { id: "01-premiers-pas" }, p = { id: "premiers-pas" };
  assert.equal(textesDu(jeu).titre, ref.jeux.crabe.titre);
  assert.equal(texteNiveau(jeu, niveau, "titre"), ref.niveaux.crabe["01-premiers-pas"].titre);
  assert.equal(texteParcours(p, "titre"), ref.parcours["premiers-pas"].titre);
});

for (const [code, p] of Object.entries(PAQUETS)) {
  test(`langue « ${code} » : couvre chaque jeu, niveau, parcours et lien`, () => {
    for (const j of jeux) {
      assert.ok(p.jeux[j], `jeu « ${j} » manquant`);
      for (const n of jsons(path.join(src, "games", j, "levels"))) {
        const nv = p.niveaux[j]?.[n];
        assert.ok(nv?.titre && nv?.consigne, `niveau ${j}/${n} manquant`);
      }
    }
    for (const x of parcours) assert.ok(p.parcours[x]?.titre && p.parcours[x]?.description, `parcours « ${x} » manquant`);
  });
}

for (const [code, p] of Object.entries(PAQUETS)) {
  test(`langue « ${code} » : même structure que en.js, textes non vides`, () => {
    assert.equal(p.code, code);
    assert.ok(["ltr", "rtl"].includes(p.direction), "direction : ltr ou rtl");
    const erreurs = memeForme(p, ref, "", []).filter((e) => !/^\.(code|nom|direction)/.test(e));
    assert.deepEqual(erreurs, []);
  });
}
