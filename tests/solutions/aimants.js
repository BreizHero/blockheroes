const A = { type: "avancer" };
const At = { type: "attirer" };
const Ret = { type: "retourner" };
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const si = (c, body) => ({ type: "si", cond: c, body });

// Une solution la plus courte par niveau (clé = nom du fichier sans .json).
export const SOLUTIONS = {
  "01-le-premier-clou": [A, A, At, A, A],
  "02-les-trombones": [rep(4, [A, At]), A],
  "03-pas-tout-est-en-fer": [rep(6, [A, si("metal", [At])]), A],
  "04-repousser": [Ret, rep(5, [A])],
  "05-nord-ou-sud": [rep(10, [si("oppose", [Ret]), A])],
  "06-le-grand-tri": [until([si("metal", [At]), si("oppose", [Ret]), A])],
  "07-l-aimant-a-l-envers": [rep(8, [si("oppose", [Ret]), A])],
};
