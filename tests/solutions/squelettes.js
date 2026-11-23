const os = (type) => ({ type });
const rep = (n, body) => ({ type: "repeter", n, body });
const [crane, vertebre, cote, bras, jambe, nageoire, carapace, pince, patte] =
  ["crane", "vertebre", "cote", "bras", "jambe", "nageoire", "carapace", "pince", "patte"].map(os);

// Une solution la plus courte par niveau (clé = nom du fichier sans .json) : les os, de la tête vers la queue.
export const SOLUTIONS = {
  "01-l-humain": [crane, vertebre, vertebre, vertebre, cote, bras, bras, jambe, jambe],
  "02-le-poisson": [crane, nageoire, rep(6, [vertebre, cote]), nageoire],
  "03-le-singe": [crane, rep(3, [vertebre]), cote, rep(2, [bras]), rep(2, [jambe]), rep(6, [vertebre])],
  "04-la-tortue": [crane, rep(2, [vertebre]), carapace, rep(2, [bras]), rep(2, [jambe]), rep(3, [vertebre])],
  "05-le-crabe": [carapace, rep(2, [pince]), rep(8, [patte])],
  "06-le-chimpanze": [crane, rep(3, [vertebre]), cote, rep(2, [bras]), rep(2, [jambe])],
};
