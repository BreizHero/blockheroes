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
const P = act("peindre");
export const SOLUTIONS = {
  "01-le-premier-trait": [A, P, A],
  "02-la-ligne": [rep(5, [A, P]), A],
  "03-l-escalier": [rep(3, [A, P, D, A, P, G]), A],
  "04-le-carre": [rep(3, [A, P, A, P, D]), A],
  "05-le-grand-cadre": [rep(3, [rep(3, [A, P]), D]), A, P, A],
  "06-trois-carres": [definir("draw_square", [], [rep(4, [A, P, D])]), A, rep(3, [appeler("draw_square"), A, A])],
  "07-le-carre-qui-deborde": [rep(3, [A, P, A, P, D]), A],
};
