import { cond, repeter, tantQue, compare, poser, lire, changer, definir, appeler } from "./officiels.js";
const A = { type: "avancer" };
const G = { type: "tourner_gauche" };
const D = { type: "tourner_droite" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (c, body) => ({ type: "si", cond: c, body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });
const siO = (c, body) => ({ type: "controls_if", ifs: [{ cond: c, body }] });
const et = (a, b) => ({ type: "logic_operation", op: "AND", a, b });
const ou = (a, b) => ({ type: "logic_operation", op: "OR", a, b });
const non = (a) => ({ type: "logic_negate", a });
const act = (type) => ({ type });

// Une solution la plus courte par niveau (clé = nom du fichier sans .json).
const PR = act("prendre");
export const SOLUTIONS = {
  "01-le-premier-fruit": [A, A, PR, A, A],
  "02-le-panier": [rep(3, [A, PR, A]), A],
  "03-pas-de-malbouffe": [until([si("sain", [PR]), A])],
  "04-les-portions": [poser("portions", 0), tantQue(compare("LT", lire("portions"), 3), [si("sain", [PR, changer("portions", 1)]), A])],
  "05-la-recette": [definir("pick_food", [], [A, PR, D, A, PR, G]), appeler("pick_food"), appeler("pick_food"), appeler("pick_food"), A],
  "06-le-marche": [until([si("sain", [PR]), siSinon("devant", [A], [siSinon("gauche", [G], [D])])])],
  "07-le-plat-incomplet": [until([si("sain", [PR]), A])],
};
