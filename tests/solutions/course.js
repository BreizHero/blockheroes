const A = { type: "avancer" };
const D = { type: "tourner_droite" };
const attendre = { type: "attendre" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });

// Chaque pas (avancer, tourner, attendre) fait avancer Atalanta d'une étape de sa ronde.
const prudent = [until([siSinon("danger_devant", [attendre], [A])])];
export const SOLUTIONS = {
  "01-le-feu-rouge": [A, attendre, rep(3, [A])],
  "02-le-bon-moment": prudent,
  "03-le-virage": [until([siSinon("danger_devant", [attendre], [siSinon("devant", [A], [D])])])],
  "04-deux-passages": prudent,
  "05-le-feu-vert": prudent,
};
