// Jeu « Le métier à tisser » : Maya tisse une tapisserie rangée par rangée, Divi en fait des copies.
// Automate cellulaire : le programme est la règle de chaque fil, exécutée pour chaque fil à chaque génération.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "metier",
  ordre: 16,
  rules,
  levels,
  createRenderer,
};
