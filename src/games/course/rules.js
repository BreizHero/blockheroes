// Règles de la course contre Atalanta (sans navigateur : utilisées aussi par les tests).
// Rooney traverse le stade ; Atalanta suit une ronde (une liste de cases, répétée sans fin) et avance d'une étape à chaque
// pas de Rooney (avancer, tourner ou attendre). Si elles se retrouvent sur la même case (ou se croisent), Rooney est pris.
// Niveau : parametres = { ronde: ["x,y", …] } : la case d'Atalanta à chaque instant (l'instant 0 est le départ).

const case_ = (c) => { const [x, y] = c.split(",").map(Number); return { x, y }; };

export const rules = {
  chars: { start: "R", goal: "G", target: "" },
  isBlocked: (ch) => ch === "#",
  init(s, level) {
    s.ronde = level.params.ronde.map(case_);
    Object.assign(s, { t: 0, pos: s.ronde[0], avant: { x: s.x, y: s.y } });
  },
  /** Le temps passe d'un cran : Atalanta avance, et on regarde si elle a pris Rooney. */
  afterStep(s) {
    const ancienne = s.pos;
    s.t++;
    s.pos = s.ronde[s.t % s.ronde.length];
    const rencontre = s.pos.x === s.x && s.pos.y === s.y;
    const croisement = s.pos.x === s.avant.x && s.pos.y === s.avant.y && ancienne.x === s.x && ancienne.y === s.y;
    if (rencontre || croisement) s.over = "pris";
    s.avant = { x: s.x, y: s.y };
  },
  snap: (s) => ({ pos: s.pos, t: s.t }),
  actions: {
    attendre(s, api, node) { api.push("action", node, { key: "attendre" }); },
  },
  conditions: {
    // vrai si avancer d'une case mène à une rencontre avec Atalanta (arrivée sur la même case, ou croisement)
    danger_devant(s, api) {
      const { x, y } = case_(api.ahead());
      const ch = api.level.map[y]?.[x];
      if (ch === undefined || ch === "#") return false;
      const suivante = s.ronde[(s.t + 1) % s.ronde.length];
      return (suivante.x === x && suivante.y === y) || (suivante.x === s.x && suivante.y === s.y && s.pos.x === x && s.pos.y === y);
    },
  },
};
