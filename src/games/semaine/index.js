// Jeu « La semaine de Goki » : Goki gère son énergie jour après jour, Dex voudrait qu'il joue toute la nuit.
// Jeu par tours : le programme est la journée type, les variables servent de mémoire d'un jour à l'autre.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "semaine",
  ordre: 18,
  rules,
  levels,
  createRenderer,
};
