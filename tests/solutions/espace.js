// Une solution la plus courte par niveau de l'espace (clé = nom du fichier sans .json).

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
};
