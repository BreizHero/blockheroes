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

export function createStorage(prefix = "blockheroes") {
  const read = (key, fallback) => {
    try { const v = localStorage.getItem(`${prefix}-${key}`); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(`${prefix}-${key}`, JSON.stringify(value)); } catch { /* stockage indisponible */ }
  };
  const remove = (key) => { try { localStorage.removeItem(`${prefix}-${key}`); } catch { /* stockage indisponible */ } };
  migrer(prefix, read, write, remove);
  return {
    getProgress: () => read("progression", {}),
    setProgress: (p) => write("progression", p),
    getProgram: (levelId) => read(`programme-${levelId}`, null),
    setProgram: (levelId, json) => write(`programme-${levelId}`, json),
  };
}
