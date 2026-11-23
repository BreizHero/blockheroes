// Jeu « Le robot aimanté » : Ferro attire le fer et l'acier, laisse le reste, et joue avec les pôles nord et sud
// (même pôle : ça repousse ; pôles opposés : ça colle). Tout ce qui est propre à ce jeu est dans ce dossier.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "aimants",
  ordre: 27,
  rules,
  levels,
  createRenderer,
};
