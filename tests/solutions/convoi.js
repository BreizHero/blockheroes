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
const AI = act("aider");
export const SOLUTIONS = {
  "01-un-ami-en-retard": [A, A, AI, A, A],
  "02-deux-amis": [rep(2, [A, AI, A]), A],
  "03-la-barricade": [A, AI, A, A, D, A, A, AI, G, A],
  "04-l-escalier-des-amis": [rep(3, [A, AI, D, A, G]), A],
  "05-un-oeil-sur-les-amis": [until([si("ami", [AI]), A])],
  "06-le-labyrinthe-de-lord": [until([si("ami", [AI]), siSinon("devant", [A], [siSinon("gauche", [G], [D])])])],
  "07-le-compte-est-bon": [poser("group", 0), tantQue(compare("LT", lire("group"), 3), [si("ami", [AI, changer("group", 1)]), A])],
  "08-la-fonction-du-convoi": [definir("join_friend", [], [A, AI, A]), appeler("join_friend"), appeler("join_friend"), appeler("join_friend"), appeler("join_friend"), A],
};
