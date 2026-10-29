const A = { type: "avancer" };
const D = { type: "tourner_droite" };
const note = (n) => ({ type: "jouer_note", note: n });
const bruit = (n) => ({ type: "bruitage", bruit: n });
const rep = (n, body) => ({ type: "repeter", n, body });
const until = (body) => ({ type: "jusqua", body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });

export const SOLUTIONS = {
  "01-do-re-mi": [note("do"), A, note("re"), A, note("mi"), A],
  "02-quatre-fois": [rep(4, [note("do"), A])],
  "03-deux-notes": [rep(3, [note("do"), A, note("re"), A])],
  "04-la-couleur-des-notes": [until([siSinon("doree", [note("do")], [note("re")]), A])],
  "05-le-sonar": [until([siSinon("obstacle", [bruit("bip"), D], [A])])],
  "06-la-fausse-note": [until([siSinon("doree", [note("do")], [note("re")]), A])],
};
