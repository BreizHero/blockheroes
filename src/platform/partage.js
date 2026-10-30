// Niveaux partagés : un labyrinthe dessiné par un élève tient dans un code court (dans l'adresse : #partage/<code>).
// Format du code : base64url de « v2~<blocs de sa solution>~<direction e|s|o|n>~<blocs permis>~<limite de blocs, 0 : aucune>~<ligne>|<ligne>|… »
// (# mur, . chemin, R départ, S sortie ; blocs permis : a avancer, g tourner à gauche, d tourner à droite, r répéter, j jusqu'à, s si, t si/sinon).
// Les anciens codes « v1~<blocs>~<lignes> » restent valables (tous les blocs, départ vers l'est).
// Un code venu de n'importe où est vérifié avant d'être joué : taille, caractères, un départ, une sortie, un chemin.
import { parseLevel } from "./engine.js";

export const TAILLE_MAX = { colonnes: 25, lignes: 17 };
/** Les blocs que l'auteur peut donner à celui qui joue, avec leur lettre dans le code. */
export const BLOCS = { a: "avancer", g: "tourner_gauche", d: "tourner_droite", r: "repeter", j: "jusqua", s: "si", t: "si_sinon" };
export const DIRECTIONS = { e: "est", s: "sud", o: "ouest", n: "nord" };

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

/** options : { direction: "est"…, outils: ["avancer", …], max: nombre | 0 } (par défaut : vers l'est, tous les blocs, sans limite). */
export function encoder(carte, blocs, { direction = "est", outils = Object.values(BLOCS), max = 0 } = {}) {
  const lettre = (table, valeur) => Object.entries(table).find(([, v]) => v === valeur)?.[0] ?? "";
  const permis = Object.entries(BLOCS).filter(([, v]) => outils.includes(v)).map(([k]) => k).join("");
  return vers64(`v2~${blocs}~${lettre(DIRECTIONS, direction)}~${permis}~${Math.max(0, Math.round(max))}~${carte.join("|")}`);
}

/** Décode un code de partage ; renvoie { carte, blocs, direction, outils, max } ou null si le code n'est pas valide. */
export function decoder(code) {
  try {
    const morceaux = de64(String(code)).split("~");
    const [version, blocs] = morceaux;
    let direction = "est", outils = Object.values(BLOCS), max = 0, lignes;
    if (version === "v1" && morceaux.length === 3) lignes = morceaux[2];
    else if (version === "v2" && morceaux.length === 6) {
      direction = DIRECTIONS[morceaux[2]];
      outils = [...morceaux[3]].map((l) => BLOCS[l]);
      max = Number(morceaux[4]);
      lignes = morceaux[5];
      if (!direction || !outils.length || outils.includes(undefined) || !outils.includes("avancer") || !(max >= 0 && max <= 99) || !Number.isInteger(max)) return null;
    } else return null;
    const carte = lignes?.split("|");
    if (!(Number(blocs) >= 1) || verifierCarte(carte)) return null;
    return { carte, blocs: Math.round(Number(blocs)), direction, outils, max };
  } catch { return null; }
}

/** Niveau jouable (comme ceux du labyrinthe) fait d'une carte partagée. Ses textes sont ceux du niveau « partage ». */
export function niveauPartage(game, { carte, blocs, direction = "est", outils = Object.values(BLOCS), max = 0 }, code = "") {
  const donnees = { carte, direction, blocs: outils, meilleur: blocs, maxPas: 800 };
  if (max) donnees.max = max;
  const niveau = parseLevel(donnees, `partage-${code.slice(-12)}`, game.rules);
  niveau.texteId = "partage";
  return niveau;
}
