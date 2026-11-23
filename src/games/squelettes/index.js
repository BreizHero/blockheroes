// Jeu « Le muséum des squelettes » : poser les os d'un animal dans l'ordre (humain, poisson, singe, tortue, crabe…),
// chacun avec ses particularités. Jeu sans grille. Tout ce qui est propre à ce jeu est dans ce dossier.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "squelettes",
  ordre: 28,
  rules,
  levels,
  createRenderer,
};
