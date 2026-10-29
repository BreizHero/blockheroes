// Règles du tapis de tri de Jim (sans navigateur : utilisées aussi par les tests).
// Jeu « par tours » : le programme s'exécute une fois pour CHAQUE pièce qui arrive devant Jim.
// Les conditions décrivent la pièce ; garder ou rejeter la fait partir. Une erreur de tri arrête tout.
// Les variables gardent leur valeur d'une pièce à l'autre (compteurs).

const trier = (choix) => (s, api, node) => {
  if (s.decision) api.fail(node); // la pièce est déjà partie
  s.decision = choix;
  if (s.piece.dest === choix) s[choix === "garder" ? "gardes" : "rejetes"]++;
  else { s.ok = false; s.over = "erreur"; }
  api.push("action", node, { key: String(s.i) });
};

export const rules = {
  chars: { start: "J", goal: "E", target: "" }, // carte factice : le tri ne se passe pas sur une grille
  isBlocked: () => false,
  maxRounds: 40,
  init(s) { Object.assign(s, { i: -1, piece: null, decision: null, gardes: 0, rejetes: 0, ok: true, fini: false }); },
  snap: (s) => ({ i: s.i, decision: s.decision, ok: s.ok, gardes: s.gardes, rejetes: s.rejetes, fini: s.fini }),
  atGoal: (s) => s.fini && s.ok,
  play(s, api, run) {
    const pieces = api.level.params.pieces;
    if (s.decision === null && s.piece) { s.over = "oubli"; api.tick(); } // la pièce précédente est passée sans être triée
    if (++s.i >= pieces.length) { s.fini = true; s.piece = null; api.tick(); return true; }
    s.piece = pieces[s.i];
    s.decision = null;
    api.tick();
    run();
    return false;
  },
  actions: { garder: trier("garder"), rejeter: trier("rejeter") },
  conditions: {
    rouge: (s) => s.piece?.couleur === "rouge",
    grande: (s) => s.piece?.taille === "grande",
    casse: (s) => s.piece?.etat === "casse",
  },
};
