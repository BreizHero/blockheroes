// Jeu « Le tapis de tri » : Jim trie des pièces qui défilent, Buggster en glisse des défectueuses.
// Jeu par tours : le programme s'exécute pour chaque pièce, les conditions décrivent la pièce.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "usine",
  ordre: 14,
  rules,
  levels,
  createRenderer,
};
