// Règles du jeu du crabe (sans navigateur : utilisées aussi par les tests).

export const rules = {
  chars: { start: "C", goal: "G", target: "*" },
  // "#" corail : infranchissable. Les coquillages "*" se ramassent sur place.
  isBlocked: (ch) => ch === "#",
  actions: {
    ramasser(s, api, node) {
      const k = api.here();
      if (!s.targets.has(k)) api.fail(node);
      s.targets.delete(k);
      api.push("action", node, { key: k });
    },
  },
  conditions: {
    coquillage: (s, api) => s.targets.has(api.here()),
  },
};
