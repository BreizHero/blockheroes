// Pictogrammes des blocs et des conditions, pour les modes « images » et « images et mots » (voir mode.js).
// Dessins originaux, sur une grille de 32 × 32, en traits blancs arrondis (ils se posent sur les blocs colorés).
// icone(nom) renvoie une adresse « data: » utilisable par un champ image de Blockly ; undefined si le dessin n'existe pas.

const B = "#ffffff"; // trait principal
const trait = (d, c = B, w = 3.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const plein = (d, c = B) => `<path d="${d}" fill="${c}" stroke="none"/>`;
const rond = (x, y, r, c = B) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const anneau = (x, y, r, c = B, w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;

/** Petite carte 3 × 3 vue d'en haut : le héros au centre, la case regardée en jaune (haut = devant). */
const carte = (col, ligne, vers) => {
  let s = "";
  for (let l = 0; l < 3; l++) for (let c = 0; c < 3; c++) {
    const x = 3 + c * 9.5, y = 3 + l * 9.5, cible = c === col && l === ligne;
    s += `<rect x="${x}" y="${y}" width="8" height="8" rx="2" fill="${cible ? "#ffd84d" : "rgba(255,255,255,.18)"}" stroke="${cible ? "#ffd84d" : "rgba(255,255,255,.45)"}" stroke-width="1"/>`;
  }
  s += rond(16, 16, 3.2, "#38e8ff"); // le héros
  s += trait(vers, "#38e8ff", 2.2);
  return s;
};

const DESSINS = {
  // blocs communs
  avancer: trait("M16 27V7M8 15l8-8 8 8", B, 4),
  gauche: trait("M23 28V16c0-4-3-7-7-7H8M13 4L8 9l5 5", B, 3.6),
  droite: trait("M9 28V16c0-4 3-7 7-7h8M19 4l5 5-5 5", B, 3.6),
  repeter: trait("M26 16a10 10 0 1 1-3.4-7.5M26 4v7h-7", B, 3.6),
  jusqua: trait("M27 17a10 10 0 1 1-3.4-7.5M27 5v7h-7", B, 3) + trait("M14 11v11", "#ffd84d", 2.6) + plein("M14.5 11.5l8 2.6-8 2.9z", "#ffd84d"),
  si: anneau(16, 16, 12.5, B, 2.4) + trait("M11.5 13a4.6 4.6 0 1 1 6.6 4.1c-1.4.8-2.1 1.7-2.1 3.1", B, 3) + rond(16, 24.6, 1.9),
  sinon: trait("M5 11h21M20 5l6 6-6 6M27 21H6M12 15l-6 6 6 6", B, 3.2),
  // conditions : le héros (point bleu) et la case qui compte en jaune
  cond_devant: carte(1, 0, "M16 13V9.5M13.8 11.5L16 9.3l2.2 2.2"),
  cond_gauche: carte(0, 1, "M13 16H9.5M11.5 13.8L9.3 16l2.2 2.2"),
  cond_droite: carte(2, 1, "M19 16h3.5M20.5 13.8L22.7 16l-2.2 2.2"),
  cond_arrivee: trait("M9 28V5", B, 3) + plein("M10.5 6l15 4.5-15 5z", "#4cbf56"),
  // objets que l'on cherche, en jaune ou en couleur
  cond_coquillage: plein("M16 6c-6 0-10 5-10 11 0 4 3 7 6 7h8c3 0 6-3 6-7 0-6-4-11-10-11z", "#ffb8d1") + trait("M16 8v15M11 10l2 14M21 10l-2 14", "#d05a86", 2),
  cond_cristal: plein("M16 3l9 9-9 17-9-17z", "#7dd3fc") + trait("M7 12h18M12 12l4 17M20 12l-4 17M12 12l4-9 4 9", "#e0f4ff", 1.8),
  cond_lanterne: trait("M12 7h8M16 3v4", B, 2.6) + plein("M10 9h12l-1 15H11z", "#ffcb2e") + trait("M10 9h12l-1 15H11zM12 27h8", "#b07d00", 2),
  cond_mine: rond(16, 18, 9, "#ff6b6b") + trait("M16 9V5M19 5h-6", B, 3) + trait("M9 11l-3-3M23 11l3-3M6 18H3M29 18h-3", "#ff6b6b", 2.6),
  cond_but: trait("M5 27V10h22v17", B, 3.2) + trait("M5 15h22M5 20h22M11 10v17M17 10v17M23 10v17", "rgba(255,255,255,.55)", 1.4),
  cond_coequipier: rond(16, 9, 5, "#ffd84d") + plein("M7 28c0-7 4-12 9-12s9 5 9 12z", "#38e8ff"),
  // actions propres aux jeux
  ramasser: trait("M7 16h18l-2.5 11h-13z", B, 3) + trait("M16 4v13M10.5 11.5L16 17l5.5-5.5", "#ffd84d", 3.4),
  souffler: plein("M16 3c1 5 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1 4 2.5 4.5C14 12 14 7 16 3z", "#ff8a3d") + plein("M16 16c1 3 4 4 4 7a4 4 0 0 1-8 0c0-2 2-3 4-7z", "#ffd84d"),
  passer: anneau(9, 23, 5.2, B, 2.6) + plein("M9 20.2l2.3 1.7-.9 2.7H7.6l-.9-2.7z") + trait("M14.5 19l4.5-4.5M14.5 14h5v5", "#ffd84d", 3) + rond(24.5, 7.5, 3.6, "#ffd84d") + plein("M18 21c0-5 3-8.5 6.5-8.5S31 16 31 21z", "#38e8ff"),
  tirer: anneau(9, 23, 5.2, B, 2.6) + plein("M9 20.2l2.3 1.7-.9 2.7H7.6l-.9-2.7z") + trait("M14.5 19l5-5M15 13.5h5v5", "#ffd84d", 3) + trait("M19 15V4h11v11", B, 2.6) + trait("M19 8h11M19 12h11M23 4v11M27 4v11", "rgba(255,255,255,.5)", 1.2),
};

const adresse = (nom) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${DESSINS[nom]}</svg>`);

/** Le pictogramme « nom » comme adresse d'image, ou undefined s'il n'existe pas. */
export const icone = (nom) => (DESSINS[nom] ? adresse(nom) : undefined);
export const aIcone = (nom) => nom in DESSINS;
export const NOMS_ICONES = Object.keys(DESSINS);

/** Dessin brut, pour les contrôles (feuille de contact des tests). */
export const dessin = (nom) => DESSINS[nom];
