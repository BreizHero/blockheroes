// Règles du football (sans navigateur : utilisées aussi par les tests).
// Le joueur dribble avec le ballon. Il ne peut pas entrer dans le but : il doit tirer quand le but est
// en ligne droite devant lui, sans obstacle. Les coéquipiers "T" doivent tous recevoir une passe (une-deux).

const DX = [1, 0, -1, 0];
const DY = [0, 1, 0, -1];

/** Première case non vide en ligne droite devant le joueur : { ch, key } (ou ch "#" au bord du terrain). */
function regard(s, level) {
  let x = s.x, y = s.y;
  for (;;) {
    x += DX[s.dir]; y += DY[s.dir];
    const ch = level.map[y]?.[x] ?? "#";
    if (ch !== "." && ch !== "J") return { ch, key: `${x},${y}` };
  }
}

export const rules = {
  chars: { start: "J", goal: "B", target: "T" },
  // "#" hors du terrain, "D" défenseur, "T" coéquipier, "B" but : on ne passe pas à travers.
  isBlocked: (ch) => ch === "#" || ch === "D" || ch === "T" || ch === "B",
  atGoal: (s) => !!s.marque,
  actions: {
    passer(s, api, node) {
      const r = regard(s, api.level);
      if (r.ch !== "T") api.fail(node);
      s.targets.delete(r.key);
      api.push("action", node, { key: r.key, geste: "passe" });
    },
    tirer(s, api, node) {
      const r = regard(s, api.level);
      if (r.ch !== "B") api.fail(node);
      s.marque = true;
      api.push("action", node, { key: r.key, geste: "tir" });
    },
  },
  conditions: {
    coequipier: (s, api) => regard(s, api.level).ch === "T",
    but: (s, api) => regard(s, api.level).ch === "B",
  },
};
