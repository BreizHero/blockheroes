// Jeu « Mission Cosmos » : tout ce qui est propre au vaisseau est dans ce dossier.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "espace",
  ordre: 5,
  rules,
  levels,
  createRenderer,
};
