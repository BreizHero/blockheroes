// Jeu « La défense de Farah » : les joueurs de LaZYY avancent vers le but, Farah réagit à chaque tour.
// Jeu par tours : le programme est une règle de réaction, exécutée une fois par tour (notion d'évènement).
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "defense",
  ordre: 15,
  rules,
  levels,
  createRenderer,
};
