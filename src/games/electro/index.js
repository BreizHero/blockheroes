// Jeu « Électro » : les blocs sont des composants électroniques (pile, interrupteur, résistance, LED, ampoule, buzzer, branches en parallèle).
// On assemble un circuit ; le jeu regarde si le courant passe et ce qui s'allume.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "electro",
  ordre: 22,
  rules,
  levels,
  createRenderer,
};
