// Les phrases lues à voix haute (mode « images ») : titre + consigne de chaque niveau, et les messages fixes des jeux.
// Le texte est lu dans src/langues/<code>.js ; src/platform/mount-game.js lit exactement les mêmes chaînes.
import { empreinte } from "../../src/platform/voix-hash.js";

export const LANGUES = ["fr", "en", "de", "ru", "hi", "ar"];

export async function phrases(code) {
  const m = await import(`../../src/langues/${code}.js`);
  const L = m.default ?? Object.values(m)[0];
  const textes = new Set();
  for (const jeu of Object.values(L.niveaux ?? {})) {
    for (const n of Object.values(jeu)) if (n.titre && n.consigne) textes.add(`${n.titre}. ${n.consigne}`);
  }
  for (const jeu of Object.values(L.jeux ?? {})) {
    for (const v of Object.values(jeu.messages ?? {})) if (typeof v === "string" && /\p{L}/u.test(v)) textes.add(v);
  }
  return [...textes].map((texte) => ({ texte, fichier: `${empreinte(texte)}.mp3` }));
}
