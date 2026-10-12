// Solutions de référence du football (A = dribbler, P = passe, T = tir).
const A = { type: "avancer" }, G = { type: "tourner_gauche" }, D = { type: "tourner_droite" };
const P = { type: "passer" }, T = { type: "tirer" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (cond, body) => ({ type: "si", cond, body });
const siSinon = (cond, body, els) => ({ type: "si_sinon", cond, body, else: els });

export const SOLUTIONS = {
  "01-coup-d-envoi": [A, A, A, D, T],
  "02-le-une-deux": [P, D, A, A, G, T],
  "03-le-slalom": [rep(3, [A, D, A, G]), T],
  "04-l-echauffement": [rep(3, [rep(3, [A]), D, A, G]), T],
  "05-voir-le-but": [until([siSinon("but", [T], [siSinon("devant", [A], [D])])])],
  "06-la-grande-finale": [until([si("coequipier", [P]), siSinon("but", [T], [siSinon("devant", [A], [D])])])],
};
