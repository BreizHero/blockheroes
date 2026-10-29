// Règles du métier à tisser de Maya (sans navigateur : utilisées aussi par les tests).
// Automate cellulaire : une rangée de fils, colorés (1) ou non (0). À chaque génération, le programme s'exécute UNE fois
// pour chaque fil, qui lit la rangée précédente (lui-même et ses deux voisins) et décide de sa couleur au prochain tour.
// Sans action, le fil garde sa couleur ; la dernière action exécutée l'emporte. Hors de la rangée, les fils ne sont pas colorés.
// Gagné quand la tapisserie est identique au modèle de Divi (parametres.cible, une chaîne par génération).
// Niveau : parametres = { depart: "....1....", generations: 5, cible: ["…", …] }.

export const rules = {
  chars: { start: null, goal: null, target: "" }, // pas de grille de déplacement
  isBlocked: () => false,
  init(s, level) {
    Object.assign(s, { rows: [[...level.params.depart].map((c) => (c === "1" ? 1 : 0))], i: 0, ancienne: null, suivant: 0, fini: false, ok: true });
  },
  snap: (s) => ({ rows: s.rows.map((r) => r.slice()), fini: s.fini, ok: s.ok }),
  atGoal: (s) => s.fini && s.ok,
  play(s, api, run) {
    const p = api.level.params;
    const ancienne = s.rows[s.rows.length - 1];
    const rangee = [];
    for (let i = 0; i < ancienne.length; i++) {
      Object.assign(s, { i, ancienne, suivant: ancienne[i] });
      run();
      rangee.push(s.suivant);
    }
    s.rows.push(rangee);
    const fin = s.rows.length > p.generations;
    if (fin) { s.fini = true; s.ok = !p.cible || p.cible.every((r, k) => r === s.rows[k + 1].join("")); }
    api.tick();
    return fin;
  },
  actions: {
    colorer(s) { s.suivant = 1; },
    decolorer(s) { s.suivant = 0; },
  },
  conditions: {
    colore: (s) => s.ancienne[s.i] === 1,
    colore_gauche: (s) => s.ancienne[s.i - 1] === 1,
    colore_droite: (s) => s.ancienne[s.i + 1] === 1,
  },
};
