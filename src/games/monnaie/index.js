// Jeu « La boutique de Lina » : payer le prix exact avec des pièces, dans la monnaie de son choix
// (euro par défaut, dollar, livre, roupie, rouble, dirham, bitcoin). Tout ce qui est propre à ce jeu est dans ce dossier.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "monnaie",
  ordre: 26,
  rules,
  levels,
  createRenderer,
};
