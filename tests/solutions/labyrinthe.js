const A = { type: "avancer" };
const G = { type: "tourner_gauche" };
const D = { type: "tourner_droite" };
const until = (body) => ({ type: "jusqua", body });
const si = (c, body) => ({ type: "si", cond: c, body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });

// Règle de la main droite : valable dans tout labyrinthe parfait.
const mainDroite = [until([si("droite", [D]), siSinon("devant", [A], [G])])];
export const SOLUTIONS = {
  "01-deux-couloirs": [until([siSinon("devant", [A], [D])])],
  "02-droite-ou-gauche": [until([siSinon("devant", [A], [siSinon("gauche", [G], [D])])])],
  "03-la-main-sur-le-mur": mainDroite,
  "04-les-grands-labyrinthes": mainDroite,
  "05-le-defi-du-jour": mainDroite,
  "06-le-robot-qui-tourne": mainDroite,
};
