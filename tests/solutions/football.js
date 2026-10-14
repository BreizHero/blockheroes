// Solutions de référence du football (A = dribbler, P = passe, T = tir).
const A = { type: "avancer" }, G = { type: "tourner_gauche" }, D = { type: "tourner_droite" };
const P = { type: "passer" }, T = { type: "tirer" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (cond, body) => ({ type: "si", cond, body });
const siSinon = (cond, body, els) => ({ type: "si_sinon", cond, body, else: els });

import { tantQue, compare, poser, lire, changer } from "./officiels.js";

export const SOLUTIONS = {
  "02-le-contournement": [A, D, A, A, G, A, T],
  "03-la-course": [rep(6, [A]), D, T],
  "08-la-passe-decisive": [rep(6, [G, si("coequipier", [P]), D, A]), T],
  "01-coup-d-envoi": [A, A, A, D, T],
  "04-le-une-deux": [P, D, A, A, G, T],
  "05-le-slalom": [rep(3, [A, D, A, G]), T],
  "06-l-echauffement": [rep(3, [rep(3, [A]), D, A, G]), T],
  "07-voir-le-but": [until([siSinon("but", [T], [siSinon("devant", [A], [D])])])],
  "09-la-grande-finale": [until([si("coequipier", [P]), siSinon("but", [T], [siSinon("devant", [A], [D])])])],
  "10-le-tir-manque": [rep(3, [A, D, A, G]), T],
  "11-le-compteur-de-passes": [poser("passes", 0), tantQue(compare("LT", lire("passes"), 3), [P, D, changer("passes", 1)]), T],
};
