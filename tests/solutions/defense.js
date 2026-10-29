const monter = { type: "monter" };
const descendre = { type: "descendre" };
const tirer = { type: "tirer" };
const recharger = { type: "recharger" };
const si = (c, body) => ({ type: "si", cond: c, body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });

// Le programme est exécuté une fois par tour.
const suivre = siSinon("ennemi_ici", [tirer], [siSinon("ennemi_haut", [monter], [si("ennemi_bas", [descendre])])]);
export const SOLUTIONS = {
  "01-un-seul-couloir": [si("ennemi_ici", [tirer])],
  "02-haut-et-bas": [si("ennemi_haut", [monter]), si("ennemi_bas", [descendre]), si("ennemi_ici", [tirer])],
  "03-tout-le-terrain": [suivre],
  "04-les-balles": [siSinon("balles_vides", [recharger], [si("ennemi_ici", [tirer])])],
  "05-le-plan-de-lazyy": [suivre],
  "06-le-grand-match": [siSinon("balles_vides", [recharger], [suivre])],
};
