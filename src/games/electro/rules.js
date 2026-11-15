// Règles du jeu « Électro » (sans navigateur : utilisées aussi par les tests).
// Les blocs sont des composants électroniques posés en série sous la pile ; le bloc « en parallèle » a deux branches.
// Le courant revient toujours à la pile : on regarde seulement s'il peut passer. Pas de chiffres, des règles simples :
// - un interrupteur ouvert coupe le courant dans sa branche ;
// - un fil sans aucun composant qui consomme (une branche vide, par exemple) fait un court-circuit ;
// - une LED sans résistance dans son circuit grille ;
// - deux ampoules l'une derrière l'autre brillent moins fort (« faible ») ; chacune sur sa branche, elles brillent à fond.
// Niveau : parametres = { allume: { ampoule: 2, led: 0… } (nombre exact de composants allumés par type),
// exige?: { interrupteur: 2… } (composants à utiliser au moins), eclat?: "fort" (toutes les ampoules allumées à fond) }.

const EMETTEURS = ["led", "ampoule", "buzzer"];
const CONSOMMATEURS = ["resistance", ...EMETTEURS];

/** Le courant peut-il traverser cette suite de composants ? */
export function conduit(liste) {
  return liste.every((n) => n.type === "interrupteur" ? n.etat !== "ouvert" : n.type === "parallele" ? conduit(n.a ?? []) || conduit(n.b ?? []) : true);
}

/** Plus petit nombre de consommateurs sur un chemin qui conduit (Infinity si rien ne conduit) : 0 = court-circuit. */
export function chemin(liste) {
  let total = 0;
  for (const n of liste) {
    if (n.type === "interrupteur") { if (n.etat === "ouvert") return Infinity; }
    else if (n.type === "parallele") total += Math.min(chemin(n.a ?? []), chemin(n.b ?? []));
    else if (CONSOMMATEURS.includes(n.type)) total++;
  }
  return total;
}

/**
 * Évalue le circuit : renvoie { arbre, court, grille } où « arbre » est la copie annotée des composants
 * (courant : le courant y passe ; allume ; eclat : "fort" ou "faible" ; grille).
 */
export function evaluer(circuit) {
  let grille = false;
  const annoter = (liste, courant, protege, ampoulesAmont) => {
    const protegee = protege || liste.some((n) => n.type === "resistance");
    const ampoules = ampoulesAmont + liste.filter((n) => n.type === "ampoule").length;
    return liste.map((n) => {
      const c = courant && conduit(liste);
      if (n.type === "parallele") {
        const a = n.a ?? [], b = n.b ?? [];
        const fil = (l) => conduit(l) && chemin(l) === 0; // branche sans consommateur : le courant passe par là
        const court = c && (fil(a) !== fil(b)) ? (fil(a) ? "a" : "b") : null; // l'autre branche est court-circuitée
        return { type: "parallele", courant: c, a: annoter(a, c && court !== "b", protegee, ampoules), b: annoter(b, c && court !== "a", protegee, ampoules) };
      }
      const r = { type: n.type, courant: c };
      if (n.type === "interrupteur") r.etat = n.etat ?? "ferme";
      if (EMETTEURS.includes(n.type)) {
        r.allume = c;
        if (n.type === "ampoule" || n.type === "buzzer") r.eclat = ampoules <= 1 ? "fort" : "faible";
        if (n.type === "led" && c && !protegee) { r.allume = false; r.grille = true; grille = true; }
      }
      return r;
    });
  };
  const court = circuit.length > 0 && conduit(circuit) && chemin(circuit) === 0; // un circuit vide n'est pas un court-circuit
  const arbre = annoter(circuit, !court, false, 0);
  return { arbre, court, grille };
}

/** Parcourt les composants annotés (y compris dans les branches). */
export function parcourir(arbre, f) {
  for (const n of arbre) { f(n); if (n.type === "parallele") { parcourir(n.a, f); parcourir(n.b, f); } }
}
const compter = (circuit, type) => { let k = 0; parcourir(circuit, (n) => { if (n.type === type) k++; }); return k; };

function copie(n) {
  if (n.type === "parallele") return { type: "parallele", a: (n.body ?? []).map(copie), b: (n.else ?? []).map(copie) };
  return n.etat !== undefined ? { type: n.type, etat: n.etat } : { type: n.type };
}

const ajoute = (s, api, node) => { s.circuit.push(copie(node)); api.push("action", node, { key: node.type }); };

export const rules = {
  chars: { start: null, goal: null, target: "" },
  isBlocked: () => false,
  init(s) { s.circuit = []; },
  snap: (s) => { const e = evaluer(s.circuit); return { arbre: e.arbre, court: e.court, grille: e.grille }; },
  atGoal: () => true, // le circuit est jugé une fois posé : voir verdict
  verdict(s, level) {
    const p = level.params ?? {};
    const e = evaluer(s.circuit);
    if (e.court) return "court_circuit";
    if (e.grille) return "led_grillee";
    for (const [type, n] of Object.entries(p.exige ?? {})) if (compter(s.circuit, type) < n) return "manque";
    for (const [type, n] of Object.entries(p.allume ?? {})) {
      let k = 0; parcourir(e.arbre, (x) => { if (x.type === type && x.allume) k++; });
      if (k !== n) return "short";
    }
    if (p.eclat === "fort") { let faible = false; parcourir(e.arbre, (x) => { if (x.allume && x.eclat === "faible") faible = true; }); if (faible) return "faible"; }
    return "win";
  },
  actions: { interrupteur: ajoute, resistance: ajoute, led: ajoute, ampoule: ajoute, buzzer: ajoute, parallele: ajoute },
};
