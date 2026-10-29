import { cond } from "./officiels.js";
const colorer = { type: "colorer" };
const decolorer = { type: "decolorer" };
const si = (c, body) => ({ type: "si", cond: c, body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });
const siO = (c, body, otherwise) => ({ type: "controls_if", ifs: [{ cond: c, body }], else: otherwise });
const ou = (a, b) => ({ type: "logic_operation", op: "OR", a, b });

// Le programme est exécuté pour chaque fil, à chaque génération.
// Règle 90 : un fil est coloré si un seul de ses deux voisins l'est.
export const regle90 = [siSinon("colore_gauche", [siSinon("colore_droite", [decolorer], [colorer])], [siSinon("colore_droite", [colorer], [decolorer])])];
// Règle 30 : gauche OU-EXCLUSIF (moi OU droite)
const moiOuDroite = ou(cond("colore"), cond("colore_droite"));
export const regle30 = [siO(cond("colore_gauche"), [siO(moiOuDroite, [decolorer], [colorer])], [siO(moiOuDroite, [colorer], [decolorer])])];
export const SOLUTIONS = {
  "01-un-fil-colore": [si("colore_gauche", [colorer])],
  "02-dans-les-deux-sens": [si("colore_gauche", [colorer]), si("colore_droite", [colorer])],
  "03-le-fil-qui-s-eteint": [si("colore", [decolorer]), si("colore_gauche", [colorer]), si("colore_droite", [colorer])],
  "04-le-triangle-de-divi": regle90,
  "05-la-copie-ratee": regle90,
  "06-le-tissage-chaotique": regle30,
};
