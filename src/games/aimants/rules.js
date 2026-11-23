// Règles du robot aimanté Ferro (sans navigateur : utilisées aussi par les tests).
// Ferro porte un aimant. « attirer » ramasse l'objet de sa case s'il est en fer ou en acier (clou « c », trombone « t ») ;
// l'aimant n'attire pas l'aluminium (canette « o »), le bois (« w ») ni le plastique (bouchon « p »).
// Des aimants posés sur le chemin montrent un pôle : « n » (nord) ou « s » (sud). En entrant dans leur case :
// même pôle que l'aimant de Ferro → ils se repoussent et l'aimant posé s'envole ; pôles opposés → ils se collent (perdu).
// « retourner » tourne l'aimant de Ferro : son pôle avant passe de nord à sud, ou l'inverse. Ferro part avec le pôle nord devant.

export const MAGNETIQUES = "ct";
const pole = { n: "N", s: "S" };
const objet = (s, api) => api.level.map[s.y][s.x];

export const rules = {
  chars: { start: "R", goal: "E", target: MAGNETIQUES },
  isBlocked: (ch) => ch === "#",
  init(s, level) {
    s.pole = "N";
    s.aimants = new Map(); // case → pôle des aimants encore posés
    level.map.forEach((row, y) => [...row].forEach((ch, x) => { if (pole[ch]) s.aimants.set(`${x},${y}`, pole[ch]); }));
  },
  snap: (s) => ({ pole: s.pole, aimants: [...s.aimants.keys()] }),
  // en entrant dans la case d'un aimant posé : il est repoussé (même pôle) ou les deux se collent (pôles opposés)
  afterStep(s, api, kind) {
    if (kind !== "move") return;
    const k = api.here();
    if (!s.aimants.has(k)) return;
    if (s.aimants.get(k) === s.pole) s.aimants.delete(k);
    else s.over = "colle";
  },
  actions: {
    attirer(s, api, node) {
      const k = api.here();
      if (!MAGNETIQUES.includes(objet(s, api)) || !s.targets.has(k)) api.fail(node);
      s.targets.delete(k);
      api.push("action", node, { key: k });
    },
    retourner(s, api, node) {
      s.pole = s.pole === "N" ? "S" : "N";
      api.push("action", node, { key: "pole" });
    },
  },
  conditions: {
    metal: (s, api) => MAGNETIQUES.includes(objet(s, api)) && s.targets.has(api.here()),
    aimant: (s, api) => s.aimants.has(api.ahead()),
    oppose: (s, api) => s.aimants.has(api.ahead()) && s.aimants.get(api.ahead()) !== s.pole,
  },
};
