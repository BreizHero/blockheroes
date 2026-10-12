// Règles du jeu du dragon (sans navigateur : utilisées aussi par les tests).

export const rules = {
  chars: { start: "D", goal: "N", target: "L" },
  // "#" montagne et "L" lanterne : infranchissables. Le dragon allume la lanterne placée devant lui.
  isBlocked: (ch) => ch === "#" || ch === "L",
  actions: {
    souffler(s, api, node) {
      const k = api.ahead();
      if (!s.targets.has(k)) api.fail(node);
      s.targets.delete(k);
      api.push("action", node, { key: k });
    },
  },
  conditions: {
    lanterne: (s, api) => s.targets.has(api.ahead()),
  },
};
