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
const S = act("signaler");
const SS = cond("sans_source"), TP = cond("tres_partage");
export const SOLUTIONS = {
  "01-le-premier-faux": [A, A, S, A, A],
  "02-le-fil": [rep(3, [A, S, A]), A],
  "03-tout-n-est-pas-faux": [until([siO(et(SS, TP), [S]), A])],
  "04-ou-bien-ou-bien": [until([siO(ou(SS, TP), [S]), A])],
  "05-sans-source-mais-calme": [until([siO(et(SS, non(TP)), [S]), A])],
  "06-le-grand-fil": [until([siO(et(SS, TP), [S]), siSinon("devant", [A], [siSinon("gauche", [G], [D])])])],
  "07-le-filtre-troue": [until([siO(et(SS, TP), [S]), A])],
};
