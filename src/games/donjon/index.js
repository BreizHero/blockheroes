// Jeu « Le donjon de Tilo » : aventure dans un donjon vu de dessus (coffres et clés, portes, monstres, leviers et grilles).
// Univers original de BlockHeroes. Tout ce qui est propre à ce jeu est dans ce dossier.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "donjon",
  ordre: 30,
  rules,
  levels,
  createRenderer,
};
