// Une solution la plus courte par niveau, pour vérifier que chaque niveau est faisable.
// En ajoutant un niveau, ajoutez sa solution ici (clé = nom du fichier sans .json).

const A = { type: "avancer" };
const G = { type: "tourner_gauche" };
const D = { type: "tourner_droite" };
const R = { type: "ramasser" };
const cond = (c) => ({ type: "condition_jeu", cond: c });
const rep = (n, body) => ({ type: "controls_repeat_ext", times: n, body });
const until = (body) => ({ type: "controls_whileUntil", mode: "UNTIL", cond: cond("arrivee"), body });
const si = (c, body) => ({ type: "controls_if", ifs: [{ cond: cond(c), body }] });
const siSinon = (c, body, els) => ({ type: "controls_if", ifs: [{ cond: cond(c), body }], else: els });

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
};
