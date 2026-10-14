// Une solution la plus courte par niveau, pour vérifier que chaque niveau est faisable.
// En ajoutant un niveau, ajoutez sa solution ici (clé = nom du fichier sans .json).

const A = { type: "avancer" };
const G = { type: "tourner_gauche" };
const D = { type: "tourner_droite" };
const R = { type: "ramasser" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (cond, body) => ({ type: "si", cond, body });
const siSinon = (cond, body, otherwise) => ({ type: "si_sinon", cond, body, else: otherwise });

import { cond, repeter, tantQue, compare, poser, lire, changer, definir, appeler } from "./officiels.js";

export const SOLUTIONS = {
  "01-premiers-pas": [A, A, A],
  "02-le-virage": [A, A, D, A, A],
  "03-zigzag": [A, D, A, G, A, D, A, G, A, D, A, G, A],
  "04-repeter": [rep(7, [A])],
  "05-l-escalier": [rep(4, [A, D, A, G]), A],
  "06-les-coquillages": [rep(3, [A, R, A])],
  "07-le-tourbillon": [until([siSinon("devant", [A], [D])])],
  "08-le-labyrinthe": [until([siSinon("devant", [A], [siSinon("gauche", [G], [D])])])],
  "09-la-chasse-aux-tresors": [until([si("coquillage", [R]), siSinon("devant", [A], [D])])],
  "10-le-programme-deraille": [rep(3, [A, R, A, A])],
  "11-le-compteur": [poser("n", 4), repeter(lire("n"), [A]), D, repeter(lire("n"), [A])],
  "12-le-sac-a-coquillages": [poser("sac", 0), tantQue(compare("LT", lire("sac"), 3), [si("coquillage", [R, changer("sac", 1)]), A])],
  "13-le-geste-oublie": [definir("pick_step", [], [A, R, D, A, G]), appeler("pick_step"), appeler("pick_step"), appeler("pick_step")],
};
