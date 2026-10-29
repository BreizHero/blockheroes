import { cond, compare, lire, poser } from "./officiels.js";
const manger = { type: "manger" };
const dormir = { type: "dormir" };
const sport = { type: "sport" };
const si = (c, body) => ({ type: "si", cond: c, body });
const siO = (c, body, otherwise) => ({ type: "controls_if", ifs: [{ cond: c, body }], else: otherwise });

// Le programme est la journée type : il est exécuté une fois par jour, les variables se souviennent d'un jour à l'autre.
const unJourSurDeux = [manger, dormir, siO(compare("EQ", lire("hier"), 0), [sport, poser("hier", 1)], [poser("hier", 0)])];
export const SOLUTIONS = {
  "01-une-journee-normale": [manger, dormir],
  "02-du-sport": [manger, dormir, sport],
  "03-garder-de-l-energie": [manger, dormir, si("energie_haute", [sport])],
  "04-un-jour-sur-deux": unJourSurDeux,
  "05-le-planning-oublie": unJourSurDeux,
};
