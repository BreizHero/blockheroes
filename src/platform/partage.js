// Niveaux partagés : un labyrinthe dessiné par un élève tient dans un code court (dans l'adresse : #partage/<code>).
// Format du code : base64url de « v1~<nombre de blocs de sa solution>~<ligne>|<ligne>|… » (# mur, . chemin, R départ, S sortie).
// Un code venu de n'importe où est vérifié avant d'être joué : taille, caractères, un départ, une sortie, un chemin.
import { parseLevel } from "./engine.js";

export const TAILLE_MAX = { colonnes: 21, lignes: 15 };
const BLOCS = ["avancer", "tourner_gauche", "tourner_droite", "repeter", "jusqua", "si", "si_sinon"];

const vers64 = (texte) => btoa(String.fromCharCode(...new TextEncoder().encode(texte))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const de64 = (code) => new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));

/** Vrai si la sortie « S » se trouve sur un chemin continu depuis le départ « R ». */
export function sortieAtteignable(carte) {
  let depart = null;
  carte.forEach((l, y) => [...l].forEach((c, x) => { if (c === "R") depart = [x, y]; }));
  if (!depart) return false;
  const vus = new Set([depart.join()]);
  const pile = [depart];
  while (pile.length) {
    const [x, y] = pile.pop();
    if (carte[y][x] === "S") return true;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const [nx, ny] = [x + dx, y + dy];
      if (carte[ny]?.[nx] && carte[ny][nx] !== "#" && !vus.has(`${nx},${ny}`)) { vus.add(`${nx},${ny}`); pile.push([nx, ny]); }
    }
  }
  return false;
}

/** Contrôle une carte ; renvoie un texte d'erreur (clé de ui.creer) ou null si elle est jouable. */
export function verifierCarte(carte) {
  if (!Array.isArray(carte) || !carte.length || carte.length > TAILLE_MAX.lignes) return "taille";
  const cols = carte[0]?.length;
  if (!cols || cols > TAILLE_MAX.colonnes || carte.some((l) => typeof l !== "string" || l.length !== cols || /[^#.RS]/.test(l))) return "taille";
  const compte = (ch) => carte.join("").split(ch).length - 1;
  if (compte("R") !== 1 || compte("S") !== 1) return "departSortie";
  return sortieAtteignable(carte) ? null : "chemin";
}

export function encoder(carte, blocs) {
  return vers64(`v1~${blocs}~${carte.join("|")}`);
}

/** Décode un code de partage ; renvoie { carte, blocs } ou null si le code n'est pas valide. */
export function decoder(code) {
  try {
    const [version, blocs, lignes] = de64(String(code)).split("~");
    const carte = lignes?.split("|");
    if (version !== "v1" || !(Number(blocs) >= 1) || verifierCarte(carte)) return null;
    return { carte, blocs: Math.round(Number(blocs)) };
  } catch { return null; }
}

/** Niveau jouable (comme ceux du labyrinthe) fait d'une carte partagée. Ses textes sont ceux du niveau « partage ». */
export function niveauPartage(game, { carte, blocs }, code = "") {
  const niveau = parseLevel({ carte, direction: "est", blocs: BLOCS, meilleur: blocs, maxPas: 800 }, `partage-${code.slice(-12)}`, game.rules);
  niveau.texteId = "partage";
  return niveau;
}
