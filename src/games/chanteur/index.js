// Jeu « Le robot chanteur » : John-Bot joue une mélodie avec des blocs de son pendant qu'il traverse la scène.
// Premier jeu à utiliser les blocs de son de la plateforme (jouer_note, bruitage : voir platform/audio.js) :
// les tests vérifient la mélodie dans la trace du moteur, sans navigateur.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "chanteur",
  ordre: 20,
  rules,
  levels,
  createRenderer,
};
