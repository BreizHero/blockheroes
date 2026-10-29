// Règles du détecteur (sans navigateur : utilisées aussi par les tests).
// Anna avance dans un fil de messages. Chaque case est un message : "." sans signe suspect, "s" sans source,
// "v" très partagé, "*" les deux à la fois. Les messages à signaler sont les « cibles » du niveau (par défaut "*",
// ou les caractères de « cibles » dans le JSON). Signaler un vrai message est une erreur.
// Mr. Brain Thief bloque des passages avec des écrans "x".

export const rules = {
  chars: { start: "A", goal: "F", target: "*" },
  isBlocked: (ch) => ch === "#" || ch === "x",
  actions: {
    signaler(s, api, node) {
      const k = api.here();
      if (!s.targets.has(k)) api.fail(node);
      s.targets.delete(k);
      api.push("action", node, { key: k });
    },
  },
  conditions: {
    sans_source: (s, api) => "s*".includes(api.level.map[s.y][s.x]),
    tres_partage: (s, api) => "v*".includes(api.level.map[s.y][s.x]),
  },
};
