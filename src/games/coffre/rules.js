// Règles du coffre aux chiffres (sans navigateur : utilisées aussi par les tests).
// Matheo croise des chiffres (1 à 9) et les note : le coffre "C" s'ouvre quand le total noté est exactement le code
// du niveau (parametres.code). Un chiffre ne se note qu'une fois. 404-Evil Hacker a posé des pare-feux "x".

const DIGIT = /^[1-9]$/;
const noted = (s) => (s.noted ??= new Set());

export const rules = {
  chars: { start: "M", goal: "C", target: "*" },
  isBlocked: (ch) => ch === "#" || ch === "x",
  atGoal: (s, level) => s.x === level.goal.x && s.y === level.goal.y && (s.total ?? 0) === level.params.code,
  actions: {
    noter(s, api, node) {
      const k = api.here();
      const ch = api.level.map[s.y][s.x];
      if (!DIGIT.test(ch) || noted(s).has(k)) api.fail(node);
      noted(s).add(k);
      s.total = (s.total ?? 0) + Number(ch);
      api.push("action", node, { key: k, total: s.total });
    },
  },
  conditions: {
    chiffre: (s, api) => DIGIT.test(api.level.map[s.y][s.x]) && !noted(s).has(api.here()),
    pair: (s, api) => DIGIT.test(api.level.map[s.y][s.x]) && api.level.map[s.y][s.x] % 2 === 0,
    impair: (s, api) => DIGIT.test(api.level.map[s.y][s.x]) && api.level.map[s.y][s.x] % 2 === 1,
    grand: (s, api) => DIGIT.test(api.level.map[s.y][s.x]) && api.level.map[s.y][s.x] >= 5,
    assez: (s, api) => (s.total ?? 0) >= api.level.params.code,
  },
};
