// Une solution la plus courte par niveau de l'espace (clé = nom du fichier sans .json).

const A = { type: "avancer" };
const G = { type: "tourner_gauche" };
const D = { type: "tourner_droite" };
const R = { type: "ramasser" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (cond, body) => ({ type: "si", cond, body });
const siSinon = (cond, body, otherwise) => ({ type: "si_sinon", cond, body, else: otherwise });

import { repeter, lire, definir, appeler } from "./officiels.js";

export const SOLUTIONS = {
  "01-decollage": [A, A, A, A],
  "02-virage-serre": [A, A, A, D, A, A],
  "03-demi-tour": [A, A, A, A, D, A, A, D, A, A, A, A],
  "04-ligne-droite": [rep(8, [A])],
  "05-escalier-d-asteroides": [rep(3, [A, D, A, G]), A],
  "06-premiers-cristaux": [rep(3, [A, A, R]), A],
  "07-le-tourbillon-spatial": [until([siSinon("devant", [A], [D])])],
  "08-champ-de-mines": [until([siSinon("devant", [A], [siSinon("mine", [G], [D])])])],
  "09-la-ceinture-de-cristaux": [until([si("cristal", [R]), siSinon("devant", [A], [siSinon("mine", [G], [D])])])],
  "10-navigation-en-panne": [until([si("cristal", [R]), siSinon("devant", [A], [D])])],
  "11-le-grand-slalom": [definir("voler_n", ["n"], [repeter(lire("n"), [A])]), appeler("voler_n", [4]), D, appeler("voler_n", [2]), D, appeler("voler_n", [3])],
};
