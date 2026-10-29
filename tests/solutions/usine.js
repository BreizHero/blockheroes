import { cond, compare, lire, changer } from "./officiels.js";
const garder = { type: "garder" };
const rejeter = { type: "rejeter" };
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });
const siO = (c, body, otherwise) => ({ type: "controls_if", ifs: [{ cond: c, body }], else: otherwise });
const et = (a, b) => ({ type: "logic_operation", op: "AND", a, b });
const ou = (a, b) => ({ type: "logic_operation", op: "OR", a, b });
const non = (a) => ({ type: "logic_negate", a });

// Le programme est exécuté pour chaque pièce.
export const SOLUTIONS = {
  "01-tout-garder": [garder],
  "02-les-pieces-cassees": [siSinon("casse", [rejeter], [garder])],
  "03-rouge-ou-grande": [siO(ou(cond("rouge"), cond("grande")), [garder], [rejeter])],
  "04-rouge-et-intacte": [siO(et(cond("rouge"), non(cond("casse"))), [garder], [rejeter])],
  "05-les-trois-premieres": [siO(et(non(cond("casse")), compare("LT", lire("gardees"), 3)), [garder, changer("gardees", 1)], [rejeter])],
  "06-le-tri-de-buggster": [siO(ou(cond("rouge"), cond("grande")), [garder], [rejeter])],
};
