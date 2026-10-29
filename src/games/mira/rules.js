// Règles de l'atelier de Mira (sans navigateur : utilisées aussi par les tests).
// Mira dessine avec sa tortue : elle peint les cases du modèle "*" puis finit sur le point d'arrivée "F".
// Peindre ailleurs que sur le modèle est une erreur. Atalanta laisse des obstacles "x".

export const rules = {
  chars: { start: "M", goal: "F", target: "*" },
  isBlocked: (ch) => ch === "#" || ch === "x",
  actions: {
    peindre(s, api, node) {
      const k = api.here();
      if (!s.targets.has(k)) api.fail(node);
      s.targets.delete(k);
      api.push("action", node, { key: k });
    },
  },
  conditions: {
    modele: (s, api) => s.targets.has(api.here()),
    obstacle: (s, api) => {
      const [x, y] = api.ahead().split(",").map(Number);
      return api.level.map[y]?.[x] === "x";
    },
  },
};
