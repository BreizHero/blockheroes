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
const N = act("noter");
const jusquA = (c, body) => ({ type: "controls_whileUntil", mode: "UNTIL", cond: c, body });
export const SOLUTIONS = {
  "01-le-premier-code": [A, N, A, N, A],
  "02-additionner": [rep(5, [A, N]), A],
  "03-sauter-les-pairs": [rep(8, [A, si("impair", [N])]), A],
  "04-le-bon-total": [jusquA(cond("assez"), [A, N]), A],
  "05-impair-et-grand": [rep(9, [A, siO(et(cond("impair"), cond("grand")), [N])]), A],
  "06-le-grand-coffre": [until([si("chiffre", [N]), siSinon("devant", [A], [siSinon("gauche", [G], [D])])])],
  "07-le-code-faux": [rep(7, [A, si("impair", [N])]), A],
};
