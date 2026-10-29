// Règles de l'atelier de Jim (sans navigateur : utilisées aussi par les tests).
// Jim répare une machine : il visse les vis desserrées "*" et rejoint l'établi "E".
// Buggster a mis des courts-circuits "x" : on ne peut pas y passer.

export const rules = {
  chars: { start: "J", goal: "E", target: "*" },
  isBlocked: (ch) => ch === "#" || ch === "x",
  actions: {
    visser(s, api, node) {
      const k = api.here();
      if (!s.targets.has(k)) api.fail(node);
      s.targets.delete(k);
      api.push("action", node, { key: k });
    },
  },
  conditions: {
    vis: (s, api) => s.targets.has(api.here()),
    court_circuit: (s, api) => {
      const [x, y] = api.ahead().split(",").map(Number);
      return api.level.map[y]?.[x] === "x";
    },
  },
};
