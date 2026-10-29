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
const V = act("visser");
const snake = [until([si("vis", [V]), siSinon("devant", [A], [siSinon("gauche", [G], [D])])])];
export const SOLUTIONS = {
  "01-une-vis-desserree": [A, A, V, A, A],
  "02-la-chaine-de-montage": [rep(4, [A, V, A]), A],
  "03-la-vis-trop-tot": [A, A, A, V, A, A],
  "04-la-boucle-trop-courte": [rep(3, [A, V, A]), D, A, A],
  "05-le-mauvais-virage": [A, V, A, D, A, A],
  "06-la-condition-a-l-envers": [until([si("vis", [V]), siSinon("devant", [A], [D])])],
  "07-la-vis-oubliee": [definir("tighten_screw", [], [A, V, A]), appeler("tighten_screw"), appeler("tighten_screw"), appeler("tighten_screw"), A],
  "08-le-grand-atelier": snake,
};
