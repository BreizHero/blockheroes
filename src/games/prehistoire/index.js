// Jeu « La tribu d'Oka » : la vie à l'âge de pierre (silex, bois, feu, peintures de grotte, cueillette, réserves pour l'hiver).
// Tout ce qui est propre à ce jeu est dans ce dossier.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "prehistoire",
  ordre: 29,
  rules,
  levels,
  createRenderer,
};
