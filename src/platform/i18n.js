// Langues de BlockHeroes. Chaque langue est un seul fichier dans src/langues/ (voir en.js), déclaré dans src/langues/index.js.
// L'anglais est la langue par défaut et de repli : un texte manquant dans une langue retombe sur l'anglais.
import { PAQUETS } from "../langues/index.js";

export const LANGUE_PAR_DEFAUT = "en";
export const LANGUES = Object.fromEntries(Object.entries(PAQUETS).map(([code, p]) => [code, p.nom]));
const CLE = "blockheroes-langue";

function detecter() {
  if (typeof location === "undefined") return LANGUE_PAR_DEFAUT; // hors navigateur (tests)
  const demandee = new URLSearchParams(location.search).get("lang");
  if (demandee in LANGUES) return demandee;
  try { const l = localStorage.getItem(CLE); if (l in LANGUES) return l; } catch { /* stockage indisponible */ }
  const nav = (globalThis.navigator?.language || "").slice(0, 2);
  return nav in LANGUES ? nav : LANGUE_PAR_DEFAUT;
}

let langue = detecter();

export const getLang = () => langue;
/** Paquet de la langue courante. */
export const paquet = () => PAQUETS[langue];
/** Sens d'écriture de la langue courante : "rtl" pour l'arabe, "ltr" sinon. */
export const direction = () => paquet()?.direction ?? "ltr";

export function setLang(l) {
  if (!(l in LANGUES)) return;
  langue = l;
  try { localStorage.setItem(CLE, l); } catch { /* stockage indisponible */ }
  appliquerALaPage();
}

/** Met la langue et le sens d'écriture sur la page (<html lang dir>). */
export function appliquerALaPage() {
  if (typeof document === "undefined") return;
  document.documentElement.lang = langue;
  document.documentElement.dir = direction();
}

const base = () => PAQUETS[LANGUE_PAR_DEFAUT];

/**
 * Textes d'un jeu ou d'un lien de l'accueil dans la langue courante (repli sur l'anglais).
 * « blocks » : les libellés des blocs du jeu, pris dans la section « blocs » de la langue.
 */
export const textesDu = (obj) => {
  const lire = (id) => ({ ...(base().jeux[id] ?? base().liens[id]), ...(paquet()?.jeux?.[id] ?? paquet()?.liens?.[id]) });
  let textes = lire(obj.id);
  // « heriteDe » : un jeu qui en prolonge un autre (le studio libre) reprend ses messages, ses noms de code et ses blocs
  if (obj.heriteDe) {
    const parent = lire(obj.heriteDe);
    textes = { ...parent, ...textes, messages: { ...parent.messages, ...textes.messages }, code: { ...parent.code, ...textes.code } };
  }
  const blocsDe = (id) => paquet()?.blocs?.[id] ?? base().blocs[id];
  const blocks = blocsDe(obj.id) ?? (obj.heriteDe ? blocsDe(obj.heriteDe) : undefined);
  // noms de code des blocs de son (communs à tous les jeux) : ui.sonCode
  if (textes.code) textes.code = { ...textes.code, communs: { ...base().ui.sonCode, ...paquet()?.ui?.sonCode } };
  return blocks ? { ...textes, blocks } : textes;
};

/** Titre ou consigne d'un niveau : champ "titre" ou "consigne". Un niveau fabriqué (niveau partagé) emprunte ceux de « texteId ». */
export const texteNiveau = (game, level, champ) => {
  const id = level.texteId ?? level.id;
  return paquet()?.niveaux?.[game.id]?.[id]?.[champ] ?? base().niveaux[game.id][id][champ];
};

/** Titre ou description d'un parcours. */
export const texteParcours = (p, champ) => paquet()?.parcours?.[p.id]?.[champ] ?? base().parcours[p.id][champ];
