// Lecture à voix haute (synthèse vocale du navigateur) : les consignes et les résultats pour ceux qui ne lisent pas encore.
// Marche sans internet quand le système a une voix de la langue ; sinon, silence (le jeu reste jouable avec les images).
import { audio } from "./audio.js";

const CODES = { fr: "fr-FR", en: "en-US", de: "de-DE", hi: "hi-IN", ru: "ru-RU", ar: "ar-SA" };

export const voixDisponible = () => typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";

/** Lit le texte dans la langue donnée (remplace ce qui était en train d'être lu). Muet si le son est coupé. */
export function parler(texte, langue) {
  if (!voixDisponible() || audio.muet || !texte) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte);
    u.lang = CODES[langue] ?? langue;
    u.rate = 0.9;
    speechSynthesis.speak(u);
  } catch { /* synthèse vocale indisponible */ }
}

export function taire() {
  try { if (voixDisponible()) speechSynthesis.cancel(); } catch { /* rien */ }
}
