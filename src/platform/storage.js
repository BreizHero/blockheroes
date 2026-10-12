// Sauvegarde locale (navigateur de l'élève). Tout est protégé : le jeu marche aussi sans stockage.
// Pour centraliser plus tard (serveur), c'est ce module qu'il faudra remplacer.

export function createStorage(prefix = "blockheroes") {
  const read = (key, fallback) => {
    try { const v = localStorage.getItem(`${prefix}-${key}`); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(`${prefix}-${key}`, JSON.stringify(value)); } catch { /* stockage indisponible */ }
  };
  return {
    getProgress: () => read("progression", {}),
    setProgress: (p) => write("progression", p),
    getProgram: (levelId) => read(`programme-${levelId}`, null),
    setProgram: (levelId, json) => write(`programme-${levelId}`, json),
  };
}
