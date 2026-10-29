// Règles de la semaine de Goki (sans navigateur : utilisées aussi par les tests).
// Jeu « par tours » : le programme est la journée type de Goki, exécutée une fois par jour. Les variables du programme gardent
// leur valeur d'un jour à l'autre (compteurs, mémoire d'hier). Chaque jour, Goki dépense de l'énergie, puis choisit jusqu'à
// 3 activités : manger (+2), dormir (+3), faire du sport (-4, +1 de forme). Dex voudrait qu'il passe la nuit à jouer…
// Niveau : parametres = { jours, energie (au départ), conso (par jour), forme (à atteindre), energieMin?, courbature? }.

const MAX = 10;

function activite(s, api, node, type) {
  if (s.libres <= 0) api.fail(node); // plus de temps aujourd'hui
  s.libres--;
  s.action = type;
  return () => api.push("action", node, { key: type });
}

export const rules = {
  chars: { start: null, goal: null, target: "" },
  isBlocked: () => false,
  init(s, level) {
    Object.assign(s, { energie: level.params.energie ?? 6, forme: 0, jour: 0, libres: 0, sportHier: false, sportAujourdhui: false, action: null, fini: false, ok: true });
  },
  snap: (s) => ({ jour: s.jour, energie: s.energie, forme: s.forme, libres: s.libres, action: s.action, fini: s.fini, ok: s.ok }),
  atGoal: (s) => s.fini && s.ok,
  play(s, api, run) {
    const p = api.level.params;
    s.jour++;
    s.energie -= p.conso ?? 2;
    Object.assign(s, { libres: 3, action: null, sportAujourdhui: false });
    if (s.energie <= 0) { s.energie = 0; s.over = "epuise"; }
    api.tick(); // le jour se lève
    run();
    s.sportHier = s.sportAujourdhui;
    if (s.jour >= p.jours) {
      s.fini = true;
      s.ok = s.forme >= p.forme && s.energie >= (p.energieMin ?? 1);
      api.tick();
      return true;
    }
    return false;
  },
  actions: {
    manger(s, api, node) { const fin = activite(s, api, node, "manger"); s.energie = Math.min(MAX, s.energie + 2); fin(); },
    dormir(s, api, node) { const fin = activite(s, api, node, "dormir"); s.energie = Math.min(MAX, s.energie + 3); fin(); },
    sport(s, api, node) {
      const fin = activite(s, api, node, "sport");
      if (s.energie < 4) s.over = "epuise"; // pas assez d'énergie pour courir
      else if (api.level.params.courbature && s.sportHier) s.over = "courbature"; // deux jours de suite : trop
      else { s.energie -= 4; s.forme++; s.sportAujourdhui = true; }
      fin();
    },
  },
  conditions: {
    energie_basse: (s) => s.energie <= 3,
    energie_haute: (s) => s.energie >= 7,
    dernier_jour: (s, api) => s.jour === api.level.params.jours,
  },
};
