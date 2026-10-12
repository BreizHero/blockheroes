// Règles du jeu de l'espace (sans navigateur : utilisées aussi par les tests).
// Le vaisseau guide le robot jusqu'à la baie d'amarrage, en ramassant les cristaux et en évitant les mines.

export const rules = {
  chars: { start: "V", goal: "R", target: "*" },
  // "#" astéroïde et "x" mine : infranchissables (s'y cogner fait échouer la mission). Les cristaux "*" se ramassent sur place.
  isBlocked: (ch) => ch === "#" || ch === "x",
  actions: {
    ramasser(s, api, node) {
      const k = api.here();
      if (!s.targets.has(k)) api.fail(node);
      s.targets.delete(k);
      api.push("action", node, { key: k });
    },
  },
  conditions: {
    cristal: (s, api) => s.targets.has(api.here()),
    mine: (s, api) => {
      const [x, y] = api.ahead().split(",").map(Number);
      return api.level.map[y]?.[x] === "x";
    },
  },
};
