// Sauvegarde locale (navigateur de l'élève). Tout est protégé : le jeu marche aussi sans stockage.
// Pour centraliser plus tard (serveur), c'est ce module qu'il faudra remplacer.

// Niveaux renommés : { préfixe du jeu : { ancien id : nouvel id } }. La progression et le programme enregistrés
// sous l'ancien id sont repris sous le nouveau (football : ajout de niveaux dans la réorganisation).
export const RENOMMES = {
  "blockheroes-football": {
    "02-le-une-deux": "04-le-une-deux",
    "03-le-slalom": "05-le-slalom",
    "04-l-echauffement": "06-l-echauffement",
    "05-voir-le-but": "07-voir-le-but",
    "06-la-grande-finale": "09-la-grande-finale",
    "07-le-tir-manque": "10-le-tir-manque",
  },
};

/** Reprend sous les nouveaux ids ce qui était enregistré sous les anciens (sans écraser ce qui existe déjà). */
function migrer(prefix, read, write, remove) {
  const renommes = RENOMMES[prefix];
  if (!renommes) return;
  const progress = read("progression", {});
  let change = false;
  for (const [ancien, nouveau] of Object.entries(renommes)) {
    if (ancien in progress) {
      progress[nouveau] = Math.max(progress[nouveau] || 0, progress[ancien]);
      delete progress[ancien];
      change = true;
    }
    const programme = read(`programme-${ancien}`, null);
    if (programme) {
      if (!read(`programme-${nouveau}`, null)) write(`programme-${nouveau}`, programme);
      remove(`programme-${ancien}`);
    }
  }
  if (change) write("progression", progress);
}

/* ----- Joueurs : plusieurs élèves partagent le même ordinateur, chacun garde sa progression -----
   « Invité » (id "") garde les clés d'origine « <jeu>-progression », « <jeu>-programme-<niveau> » ;
   un joueur nommé a les siennes : « <jeu>~<id>-progression »… */
const CLE_JOUEURS = "blockheroes-joueurs";
const CLE_JOUEUR = "blockheroes-joueur";
const lire = (cle, defaut) => { try { const v = localStorage.getItem(cle); return v ? JSON.parse(v) : defaut; } catch { return defaut; } };
const ecrire = (cle, valeur) => { try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch { /* stockage indisponible */ } };
const cles = () => {
  try {
    if (typeof localStorage.length === "number") return Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i));
    return localStorage.keys?.() ?? [];
  } catch { return []; }
};

export const joueurs = {
  /** Joueurs nommés : [{ id, nom }] (l'invité n'y figure pas). */
  liste: () => lire(CLE_JOUEURS, []),
  /** Id du joueur actif ("" = invité). */
  actif: () => { const id = lire(CLE_JOUEUR, ""); return joueurs.liste().some((j) => j.id === id) ? id : ""; },
  choisir: (id) => ecrire(CLE_JOUEUR, id),
  nomDe: (id) => joueurs.liste().find((j) => j.id === id)?.nom ?? "",
  /** Crée un joueur (ou retrouve celui qui porte déjà ce prénom) et renvoie son id ; "" si le prénom est vide. */
  creer(nom) {
    nom = String(nom ?? "").trim().replace(/\s+/g, " ").slice(0, 24);
    if (!nom) return "";
    const liste = joueurs.liste();
    const existant = liste.find((j) => j.nom.toLowerCase() === nom.toLowerCase());
    if (existant) return existant.id;
    const id = `j${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;
    ecrire(CLE_JOUEURS, [...liste, { id, nom }]);
    return id;
  },
  /** Efface la progression et les programmes enregistrés d'un joueur ("" = invité) ; le joueur lui-même reste. */
  effacer(id) {
    for (const cle of cles()) {
      const sien = id ? cle.includes(`~${id}-`) : /^blockheroes[^~]*-(progression|programme-.+)$/.test(cle);
      if (sien) { try { localStorage.removeItem(cle); } catch { /* stockage indisponible */ } }
    }
  },
  /** Supprime un joueur nommé et sa progression ; l'invité devient le joueur actif. */
  supprimer(id) {
    if (!id) return;
    joueurs.effacer(id);
    ecrire(CLE_JOUEURS, joueurs.liste().filter((j) => j.id !== id));
    if (lire(CLE_JOUEUR, "") === id) joueurs.choisir("");
  },
};

export function createStorage(prefix = "blockheroes") {
  const nom = (key) => { const id = joueurs.actif(); return id ? `${prefix}~${id}-${key}` : `${prefix}-${key}`; };
  const read = (key, fallback) => {
    try { const v = localStorage.getItem(nom(key)); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(nom(key), JSON.stringify(value)); } catch { /* stockage indisponible */ }
  };
  const remove = (key) => { try { localStorage.removeItem(nom(key)); } catch { /* stockage indisponible */ } };
  migrer(prefix, read, write, remove);
  return {
    getProgress: () => read("progression", {}),
    setProgress: (p) => write("progression", p),
    getProgram: (levelId) => read(`programme-${levelId}`, null),
    setProgram: (levelId, json) => write(`programme-${levelId}`, json),
    /** Une valeur libre (réglage), propre au joueur actif. */
    get: read,
    set: write,
  };
}
