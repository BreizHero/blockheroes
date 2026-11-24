import { definir, appeler } from "./officiels.js";
const A = { type: "avancer" };
const O = { type: "ouvrir" };
const F = { type: "frapper" };
const L = { type: "activer" };
const D = { type: "tourner_droite" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (c, body) => ({ type: "si", cond: c, body });

// Une solution la plus courte par niveau (clé = nom du fichier sans .json).
export const SOLUTIONS = {
  "01-le-premier-coffre": [A, A, O, O, A, A],
  "02-l-epee-de-bois": [rep(3, [F, A, A])],
  "03-le-levier": [A, A, L, A, D, A, A],
  "04-la-salle-aux-tresors": [rep(8, [A, si("coffre", [O])])],
  "05-le-couloir-des-surprises": [until([si("coffre", [O]), si("porte", [O]), si("monstre", [F]), A])],
  "06-le-geste-du-gardien": [definir("salle", [], [F, A, A, O, O, A]), appeler("salle"), appeler("salle"), appeler("salle"), A],
  "07-le-donjon-a-l-envers": [A, O, O, A, F, rep(3, [A]), L, D, rep(2, [A]), D, rep(5, [A])],
};
