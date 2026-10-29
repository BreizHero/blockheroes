// Règles du convoi (sans navigateur : utilisées aussi par les tests).
// T-Fox guide le groupe jusqu'au refuge "G" : personne ne doit rester derrière, donc chaque ami "*" doit être rejoint.
// Lord Me First a bloqué des passages avec ses barricades "x".

export const rules = {
  chars: { start: "T", goal: "G", target: "*" },
  isBlocked: (ch) => ch === "#" || ch === "x",
  actions: {
    aider(s, api, node) {
      const k = api.here();
      if (!s.targets.has(k)) api.fail(node);
      s.targets.delete(k);
      api.push("action", node, { key: k });
    },
  },
  conditions: {
    ami: (s, api) => s.targets.has(api.here()),
    barricade: (s, api) => {
      const [x, y] = api.ahead().split(",").map(Number);
      return api.level.map[y]?.[x] === "x";
    },
  },
};
