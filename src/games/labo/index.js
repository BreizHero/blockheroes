// Jeu « Labo des blocs » : banc d'essai des blocs officiels de Blockly (boucles, logique, maths, variables, procédures, listes).
// Même grille, mêmes règles et même dessin que le crabe : seuls les niveaux et les blocs proposés changent.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "../crabe/renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "labo",
  ordre: 6,
  rules,
  levels,
  createRenderer,
};
