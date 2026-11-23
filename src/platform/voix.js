// Lecture à voix haute : fichiers audio générés à l'avance (src/voix/<langue>/<empreinte du texte>.mp3, voir tools/voix).
// Pas de voix du navigateur (trop mauvaise) : une phrase sans fichier reste muette, le jeu reste jouable avec les images.
import { audio } from "./audio.js";
import { empreinte } from "./voix-hash.js";

const FICHIERS = import.meta.glob("../voix/*/*.mp3", { eager: true, query: "?url", import: "default" });
const url = (langue, texte) => FICHIERS[`../voix/${langue}/${empreinte(texte)}.mp3`];
let lecteur = null;

/** Vrai si la langue a au moins une phrase enregistrée. */
export const voixDisponible = (langue) => typeof Audio !== "undefined" && Object.keys(FICHIERS).some((f) => f.startsWith(`../voix/${langue}/`));

/** Dit la phrase dans la langue donnée (remplace ce qui était en train d'être dit). Muet si le son est coupé ou si le fichier manque. */
export function parler(texte, langue) {
  taire();
  const u = url(langue, texte);
  if (!u || audio.muet) return;
  try { lecteur = new Audio(u); lecteur.play().catch(() => {}); } catch { /* audio indisponible */ }
}

export function taire() {
  try { lecteur?.pause(); } catch { /* rien */ }
  lecteur = null;
}
