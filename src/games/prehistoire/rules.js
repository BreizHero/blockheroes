// Règles de la tribu d'Oka, à l'âge de pierre (sans navigateur : utilisées aussi par les tests).
// Oka ramasse des silex « s », du bois « b » et des baies « v » ; les champignons « x » sont toxiques (perdu si on les ramasse).
// Il allume le feu dans un foyer « f » (il faut avoir un silex et du bois : le feu brûle un morceau de bois)
// et peint les parois de la grotte « p ». Il rentre à la grotte « G ».
// parametres.porter : Oka ne peut pas porter plus de bois que ça ; parametres.hiver : bois à rapporter pour l'hiver.

const NOMS = { s: "silex", b: "bois", v: "baies" };
const ici = (s, api) => api.level.map[s.y][s.x];
const libre = (s, api, ch) => ici(s, api) === ch && !s.faits.has(api.here());

export const rules = {
  chars: { start: "O", goal: "G", target: "sbvfp" },
  isBlocked: (ch) => ch === "#",
  init(s) { Object.assign(s, { silex: 0, bois: 0, baies: 0, faits: new Set() }); },
  snap: (s) => ({ silex: s.silex, bois: s.bois, baies: s.baies }),
  verdict: (s, level) => (s.bois < (level.params.hiver ?? 0) ? "froid" : s.targets.size ? "targets" : "win"),
  actions: {
    ramasser(s, api, node) {
      const ch = ici(s, api), k = api.here();
      if (ch === "x") s.over = "poison";
      else if (!NOMS[ch] || s.faits.has(k)) api.fail(node);
      else if (ch === "b" && s.bois >= (api.level.params.porter ?? Infinity)) s.over = "lourd";
      else { s[NOMS[ch]]++; s.faits.add(k); s.targets.delete(k); }
      api.push("action", node, { key: k });
    },
    allumer(s, api, node) {
      if (!libre(s, api, "f") || s.silex < 1 || s.bois < 1) api.fail(node);
      s.bois--;
      s.faits.add(api.here()); s.targets.delete(api.here());
      api.push("action", node, { key: api.here() });
    },
    peindre(s, api, node) {
      if (!libre(s, api, "p")) api.fail(node);
      s.faits.add(api.here()); s.targets.delete(api.here());
      api.push("action", node, { key: api.here() });
    },
  },
  conditions: {
    silex: (s, api) => libre(s, api, "s"),
    bois: (s, api) => libre(s, api, "b"),
    baies: (s, api) => libre(s, api, "v"),
    foyer: (s, api) => libre(s, api, "f"),
    paroi: (s, api) => libre(s, api, "p"),
  },
};
