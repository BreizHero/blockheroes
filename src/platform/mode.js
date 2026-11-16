// Mode d'affichage des jeux : « images » (pictogrammes seuls, pour ceux qui ne lisent pas encore), « mixte » (pictogramme et mot)
// ou « mots » (texte seul, le jeu d'origine). Choix gardé par joueur ; lu au montage d'un jeu (pour en changer : le remonter).
import { createStorage } from "./storage.js";

export const MODES = ["images", "mixte", "mots"];
const stock = () => createStorage("blockheroes-mode");

/** Le mode du joueur actif ("mots" par défaut). */
export function mode() {
  const m = stock().get("choix", "mots");
  return MODES.includes(m) ? m : "mots";
}

export function reglerMode(m) {
  if (!MODES.includes(m)) return;
  stock().set("choix", m);
  appliquerAuCorps();
}

/** Pose le mode sur <body data-mode> pour les styles (page.css). */
export function appliquerAuCorps() {
  if (typeof document !== "undefined") document.body.dataset.mode = mode();
}
