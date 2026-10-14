// Une solution la plus courte par niveau du dragon (clé = nom du fichier sans .json).

const V = { type: "avancer" };
const G = { type: "tourner_gauche" };
const D = { type: "tourner_droite" };
const F = { type: "souffler" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (cond, body) => ({ type: "si", cond, body });
const siSinon = (cond, body, otherwise) => ({ type: "si_sinon", cond, body, else: otherwise });

import { definir, appeler } from "./officiels.js";

export const SOLUTIONS = {
  "01-premier-envol": [V, V, V],
  "02-premiere-lanterne": [V, V, G, F, D, V, V],
  "03-l-allee-des-lanternes": [rep(3, [V, G, F, D, V]), V],
  "04-le-tour-de-la-montagne": [until([siSinon("devant", [V], [D])])],
  "05-lanternes-cachees": [until([G, si("lanterne", [F]), D, V])],
  "06-la-grande-tournee": [until([si("lanterne", [F]), siSinon("devant", [V], [D])])],
  "07-la-torche-capricieuse": [until([G, si("lanterne", [F]), D, V])],
  "08-la-recette-du-dragon": [definir("allumer", [], [V, G, F, D]), appeler("allumer"), appeler("allumer"), appeler("allumer"), V],
};
