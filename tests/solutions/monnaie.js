import { cond } from "./officiels.js";
const A = { type: "avancer" };
const D = { type: "tourner_droite" };
const P = { type: "prendre" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (c, body) => ({ type: "si", cond: c, body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });
const siO = (c, body) => ({ type: "controls_if", ifs: [{ cond: c, body }] });
const et = (a, b) => ({ type: "logic_operation", op: "AND", a, b });
const jusquA = (c, body) => ({ type: "controls_whileUntil", mode: "UNTIL", cond: c, body });

// Une solution la plus courte par niveau (clé = nom du fichier sans .json).
export const SOLUTIONS = {
  "01-cent-centimes": [A, P, A, P, A],
  "02-cinq-pieces": [rep(5, [A, P]), A],
  "03-pas-trop": [rep(6, [A, si("rentre", [P])]), A],
  "04-le-compte-est-bon": [jusquA(cond("paye"), [A, P]), until([A])],
  "05-que-des-centimes": [rep(7, [A, siO(et(cond("centimes"), cond("rentre")), [P])]), A],
  "06-trop-de-pieces": [rep(7, [A, si("rentre", [P])]), A],
  "07-la-grande-rue": [until([si("rentre", [P]), siSinon("devant", [A], [D])])],
};
