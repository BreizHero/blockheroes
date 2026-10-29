// Jeu « Le robot aveugle » : John-Bot ne voit pas la carte, et Dex en change à chaque partie.
// Même programme pour plusieurs labyrinthes (variantes) : on écrit un algorithme, pas un trajet.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "labyrinthe",
  ordre: 13,
  rules,
  levels,
  createRenderer,
};
