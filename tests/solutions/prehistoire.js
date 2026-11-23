import { cond, compare, lire, changer } from "./officiels.js";
const A = { type: "avancer" };
const R = { type: "ramasser" };
const F = { type: "allumer" };
const Pe = { type: "peindre" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (c, body) => ({ type: "si", cond: c, body });
const siO = (c, body) => ({ type: "controls_if", ifs: [{ cond: c, body }] });
const et = (a, b) => ({ type: "logic_operation", op: "AND", a, b });

// Une solution la plus courte par niveau (clé = nom du fichier sans .json).
export const SOLUTIONS = {
  "01-le-premier-silex": [A, A, R, A, A],
  "02-le-fagot": [rep(4, [A, R]), A],
  "03-le-feu": [A, R, A, R, A, F, A],
  "04-la-grotte-peinte": [rep(3, [A, A, Pe]), A, A],
  "05-la-cueillette": [rep(6, [A, si("baies", [R])]), A],
  "06-l-hiver": [until([A, siO(et(cond("bois"), compare("LT", lire("fagots"), 3)), [R, changer("fagots", 1)])])],
  "07-le-feu-qui-ne-prend-pas": [A, R, A, R, A, F, A],
};
