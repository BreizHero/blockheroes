// Une solution la plus courte par niveau du dragon (clé = nom du fichier sans .json).

const V = { type: "avancer" };
const G = { type: "tourner_gauche" };
const D = { type: "tourner_droite" };
const F = { type: "souffler" };
const cond = (c) => ({ type: "condition_jeu", cond: c });
const rep = (n, body) => ({ type: "controls_repeat_ext", times: n, body });
const until = (body) => ({ type: "controls_whileUntil", mode: "UNTIL", cond: cond("arrivee"), body });
const si = (c, body) => ({ type: "controls_if", ifs: [{ cond: cond(c), body }] });
const siSinon = (c, body, els) => ({ type: "controls_if", ifs: [{ cond: cond(c), body }], else: els });

export const SOLUTIONS = {
  "01-premier-envol": [V, V, V],
  "02-premiere-lanterne": [V, V, G, F, D, V, V],
  "03-l-allee-des-lanternes": [rep(3, [V, G, F, D, V]), V],
  "04-le-tour-de-la-montagne": [until([siSinon("devant", [V], [D])])],
  "05-lanternes-cachees": [until([G, si("lanterne", [F]), D, V])],
  "06-la-grande-tournee": [until([si("lanterne", [F]), siSinon("devant", [V], [D])])],
  "07-la-torche-capricieuse": [until([G, si("lanterne", [F]), D, V])],
};
