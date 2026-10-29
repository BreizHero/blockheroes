// Règles de la cuisine de Goki (sans navigateur : utilisées aussi par les tests).
// Goki remplit son plateau de bons aliments "*" avant de rejoindre la table "T". La malbouffe "x" se traverse,
// mais la prendre est une erreur.

export const rules = {
  chars: { start: "G", goal: "T", target: "*" },
  isBlocked: (ch) => ch === "#",
  actions: {
    prendre(s, api, node) {
      const k = api.here();
      if (!s.targets.has(k)) api.fail(node);
      s.targets.delete(k);
      api.push("action", node, { key: k });
    },
  },
  conditions: {
    sain: (s, api) => s.targets.has(api.here()),
    malbouffe: (s, api) => api.level.map[s.y][s.x] === "x",
  },
};
