// Jeu « La course contre Atalanta » : Rooney traverse le stade pendant qu'Atalanta suit sa ronde.
// Chaque pas de Rooney fait avancer Atalanta : il faut gérer le temps (attendre, tester le danger devant).
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "course",
  ordre: 17,
  rules,
  levels,
  createRenderer,
};
