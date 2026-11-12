// Jeu « Studio libre » : le Studio musique sans objectif. Tous les blocs utiles à la musique sont là (notes,
// silences, batterie, instruments, vitesse, volume, décalage des notes, accords, répétitions, plusieurs pistes) et
// le joueur compose ce qu'il veut. Même moteur, même écran et mêmes textes de blocs que « musique » (heriteDe).
import { parseLevel, compile } from "../musique/engine.js";
import { createRenderer } from "../musique/renderer.js";
import { mountMusique } from "../musique/mount.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort().map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", "")));

// partition d'exemple pour l'aperçu de l'accueil : mélodie, accord et batterie
const N = (note, duree = 1) => ({ type: "note", note, duree: String(duree) });
const S = (son, duree = 1) => ({ type: "son", son, duree: String(duree) });
const exemple = compile([
  [{ type: "tempo", tempo: "rapide" }, N("do", 0.5), N("mi", 0.5), N("sol", 0.5), N("do_aigu", 0.5), { type: "accord", body: [N("do", 2), N("mi", 2), N("sol", 2)] }],
  [{ type: "instrument", instrument: "basse" }, N("do", 2), N("sol_grave", 2), N("do", 2)],
  [{ type: "repeter", n: 4, body: [S("boum"), S("tchak")] }],
]);

export default {
  id: "studio",
  ordre: 4.5,
  heriteDe: "musique",
  libre: true, // sans objectif : ni progression, ni étoiles
  levels,
  mount: mountMusique,
  preview(canvas) {
    const r = createRenderer(canvas, { compact: true });
    r.setWidth(520);
    return () => r.draw(exemple, null, { minTemps: exemple.duree });
  },
  compile,
};
