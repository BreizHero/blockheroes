// Règles de la défense de Farah (sans navigateur : utilisées aussi par les tests).
// Jeu « par tours » : à chaque tour les joueurs de LaZYY avancent d'une colonne vers le but (les lents, un tour sur deux),
// puis le programme s'exécute UNE fois : Farah réagit à ce qu'elle voit. Un seul tir (ou rechargement) par tour.
// Niveau : parametres = { voies, colonnes, depart, balles?, vagues: [{ tour, voie, lent? }] }.

const finir = (s, api, node, kind, raison) => { s.over = raison; api.push(kind, node); };

export const rules = {
  chars: { start: "F", goal: "B", target: "" }, // carte factice : le terrain n'est pas une grille de déplacement
  isBlocked: () => false,
  maxRounds: 60,
  init(s, level) {
    const p = level.params;
    Object.assign(s, { lane: p.voieDepart ?? 1, ennemis: [], t: 0, prochain: 0, balles: p.balles ?? null, tire: false, tue: null, fini: false });
  },
  snap: (s) => {
    const r = { lane: s.lane, ennemis: s.ennemis.map((e) => ({ ...e })), balles: s.balles, tue: s.tue };
    s.tue = null;
    return r;
  },
  atGoal: (s) => s.fini,
  play(s, api, run) {
    const p = api.level.params;
    for (const e of s.ennemis) if (s.t % e.v === 0) e.x--;
    for (const v of p.vagues.filter((w) => w.tour === s.t)) s.ennemis.push({ id: s.prochain++, x: p.colonnes - 1, y: v.voie, v: v.lent ? 2 : 1 });
    if (s.ennemis.some((e) => e.x <= 0)) s.over = "but";
    api.tick(); // les joueurs avancent (et le but encaissé arrête la partie)
    s.tire = false;
    run();
    s.t++;
    if (s.t > Math.max(...p.vagues.map((w) => w.tour)) && !s.ennemis.length) { s.fini = true; api.tick(); return true; }
    return false;
  },
  actions: {
    monter(s, api, node) {
      if (s.lane <= 0) return finir(s, api, node, "crash", "crash");
      s.lane--; api.push("move", node);
    },
    descendre(s, api, node) {
      if (s.lane >= api.level.params.voies - 1) return finir(s, api, node, "crash", "crash");
      s.lane++; api.push("move", node);
    },
    tirer(s, api, node) {
      if (s.tire) api.fail(node); // le ballon n'est pas prêt : un seul tir par tour
      if (s.balles !== null && s.balles <= 0) return finir(s, api, node, "actionfail", "sansballe");
      const cible = s.ennemis.filter((e) => e.y === s.lane).sort((a, b) => a.x - b.x)[0];
      if (!cible) api.fail(node); // tir dans le vide
      s.tire = true;
      if (s.balles !== null) s.balles--;
      s.ennemis = s.ennemis.filter((e) => e !== cible);
      s.tue = { x: cible.x, y: cible.y };
      api.push("action", node, { key: `${cible.id}` });
    },
    recharger(s, api, node) {
      if (s.tire) api.fail(node);
      s.tire = true;
      s.balles = api.level.params.balles;
      api.push("action", node, { key: "recharge" });
    },
  },
  conditions: {
    ennemi_ici: (s) => s.ennemis.some((e) => e.y === s.lane),
    ennemi_haut: (s) => s.ennemis.some((e) => e.y < s.lane),
    ennemi_bas: (s) => s.ennemis.some((e) => e.y > s.lane),
    balles_vides: (s) => s.balles !== null && s.balles <= 0,
  },
};
