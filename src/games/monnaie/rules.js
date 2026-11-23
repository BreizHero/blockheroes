// Règles de la boutique de Lina (sans navigateur : utilisées aussi par les tests).
// Lina parcourt la rue du marché, ramasse des pièces et doit arriver au comptoir « B » avec EXACTEMENT le prix du niveau
// (parametres.prix). Les montants sont en centièmes de la monnaie (1 € = 100 centimes) : la monnaie choisie ne change
// que l'affichage (voir devise.js). Lettres des pièces sur la carte : voir VALEURS.
// parametres.centimes : on ne paie qu'avec des pièces plus petites que l'unité (moins de 100 centièmes).

/** Valeur (en centièmes) de chaque lettre de pièce ou de billet sur la carte. */
export const VALEURS = { a: 1, b: 2, c: 5, d: 10, e: 20, f: 50, g: 100, h: 200, i: 500, j: 1000 };

const valeurIci = (s, api) => VALEURS[api.level.map[s.y][s.x]];
const libre = (s, api) => valeurIci(s, api) !== undefined && !s.prises.has(api.here());

export const rules = {
  chars: { start: "L", goal: "B", target: "" },
  isBlocked: (ch) => ch === "#",
  init(s) { Object.assign(s, { total: 0, prises: new Set() }); },
  snap: (s) => ({ total: s.total }),
  // au comptoir : la somme doit être juste (trop, ou pas assez, le marchand refuse)
  verdict: (s, level) => (s.total === level.params.prix ? "win" : s.total > level.params.prix ? "trop" : "pasassez"),
  actions: {
    prendre(s, api, node) {
      if (!libre(s, api)) api.fail(node);
      if (api.level.params.centimes && valeurIci(s, api) >= 100) s.over = "unite"; // une pièce d'une unité ou plus : refusée
      const k = api.here();
      s.prises.add(k);
      s.total += valeurIci(s, api);
      api.push("action", node, { key: k, total: s.total });
    },
  },
  conditions: {
    piece: (s, api) => libre(s, api),
    rentre: (s, api) => libre(s, api) && s.total + valeurIci(s, api) <= api.level.params.prix,
    paye: (s, api) => s.total === api.level.params.prix,
    centimes: (s, api) => libre(s, api) && valeurIci(s, api) < 100,
  },
};
