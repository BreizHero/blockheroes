// Jeu « Studio musique » : on compose avec des blocs (notes, batterie, instruments, pistes en parallèle).
// Ce n'est pas un jeu sur grille : il a son propre moteur (engine.js), son synthétiseur (audio.js),
// sa frise (renderer.js) et son écran (mount.js), et réutilise le reste de la plateforme.
import { parseLevel, compile, modele } from "./engine.js";
import { createRenderer } from "./renderer.js";
import { mountMusique } from "./mount.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort().map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", "")));

export default {
  id: "musique",
  ordre: 4,
  levels,
  mount: mountMusique,
  /** Aperçu de l'accueil : la partition du niveau « Le groupe ». */
  preview(canvas) {
    const r = createRenderer(canvas, { compact: true });
    r.setWidth(520);
    const level = levels.find((l) => l.pistes?.length > 2) ?? levels[0];
    const p = modele(level);
    return () => r.draw(p, null, { minTemps: p.duree });
  },
  compile,
};
