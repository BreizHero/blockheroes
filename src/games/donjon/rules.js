// Règles du donjon de Tilo (sans navigateur : utilisées aussi par les tests).
// Tilo ouvre les coffres « c » (chaque coffre contient une clé), ouvre les portes « D » avec une clé (la clé reste dans la serrure),
// chasse les monstres « m » avec son épée de bois (marcher sur un monstre réveillé : perdu),
// actionne le levier « i » qui lève toutes les grilles « g », puis sort par le portail « P ».

const ici = (s, api) => api.level.map[s.y][s.x];
const devant = (s, api) => { const [x, y] = api.ahead().split(",").map(Number); return api.level.map[y]?.[x]; };

export const rules = {
  chars: { start: "T", goal: "P", target: "c" },
  // portes et grilles fermées tant que l'état ne dit pas le contraire (s absent : contrôle des cartes, tout est fermé)
  isBlocked: (ch, x, y, s) => ch === "#" || (ch === "D" && !s?.faits.has(`${x},${y}`)) || (ch === "g" && !s?.levier),
  init(s) { Object.assign(s, { cles: 0, levier: false, faits: new Set() }); },
  snap: (s) => ({ cles: s.cles, levier: s.levier }),
  afterStep(s, api, kind) {
    if (kind === "move" && ici(s, api) === "m" && !s.faits.has(api.here())) s.over = "monstre";
  },
  actions: {
    ouvrir(s, api, node) {
      const k = api.here(), a = api.ahead();
      if (ici(s, api) === "c" && !s.faits.has(k)) {
        s.cles++; s.faits.add(k); s.targets.delete(k);
        return api.push("action", node, { key: k });
      }
      if (devant(s, api) === "D" && !s.faits.has(a)) {
        if (s.cles < 1) { s.over = "sanscle"; return api.push("actionfail", node); }
        s.cles--; s.faits.add(a);
        return api.push("action", node, { key: a });
      }
      api.fail(node);
    },
    frapper(s, api, node) {
      const a = api.ahead();
      if (devant(s, api) !== "m" || s.faits.has(a)) api.fail(node);
      s.faits.add(a);
      api.push("action", node, { key: a });
    },
    activer(s, api, node) {
      if (ici(s, api) !== "i" || s.levier) api.fail(node);
      s.levier = true; s.faits.add(api.here());
      api.push("action", node, { key: api.here() });
    },
  },
  conditions: {
    monstre: (s, api) => devant(s, api) === "m" && !s.faits.has(api.ahead()),
    porte: (s, api) => devant(s, api) === "D" && !s.faits.has(api.ahead()),
    coffre: (s, api) => ici(s, api) === "c" && !s.faits.has(api.here()),
    levier: (s, api) => ici(s, api) === "i" && !s.levier,
  },
};
