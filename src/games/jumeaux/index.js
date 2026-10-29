// Jeu « Les jumeaux » : Ronney et Farah exécutent le même programme, à tour de rôle, et doivent se coordonner (plaques et portes).
// Deux héros : le dessin lit leurs positions dans view.snap (et non view.x / view.y).
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "jumeaux",
  ordre: 19,
  rules,
  levels,
  createRenderer,
};
