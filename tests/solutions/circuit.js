import { cond } from "./officiels.js";
const on = { type: "allumer_led" }, off = { type: "eteindre_led" }, sonner = { type: "sonner" };
const si = (c, body) => ({ type: "si", cond: c, body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });
const siO = (c, body, otherwise) => ({ type: "controls_if", ifs: [{ cond: c, body }], else: otherwise });
const et = (a, b) => ({ type: "logic_operation", op: "AND", a, b });

// Le programme est loop() : il est exécuté à chaque cycle. La LED garde son état d'un cycle à l'autre.
export const SOLUTIONS = {
  "01-la-premiere-led": [on],
  "02-le-clignotant": [siSinon("led_allumee", [off], [on])],
  "03-le-bouton": [siSinon("bouton_appuye", [on], [off])],
  "04-la-veilleuse-et-l-alarme": [si("bouton_appuye", [sonner]), siSinon("il_fait_nuit", [on], [off])],
  "05-la-lampe-de-lecture": [siO(et(cond("il_fait_nuit"), cond("bouton_appuye")), [on], [off])],
};
