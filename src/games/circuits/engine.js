// Simulateur de circuits électriques (sans navigateur : utilisé par l'écran et par les tests).
// Un circuit : { composants: [{ id, type, x, y, rot, v, ouvert?, fixe? }], fils: [{ id, a: [x, y], b: [x, y] }] }
// Les composants ont deux bornes posées sur la grille ; les fils relient des points de la grille ; tout ce qui se touche
// par un point est au même potentiel. Calcul : analyse nodale modifiée (lois d'Ohm et de Kirchhoff), avec un pas de temps
// pour les condensateurs (Euler implicite), la LED comme une diode (seuil + petite résistance), les pannes (LED ou ampoule qui grille).

export const COLONNES = 26;
export const LIGNES = 16;
export const LONGUEUR = 3; // distance entre les deux bornes d'un composant, en cases
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

export const TYPES = ["pile", "resistance", "led", "ampoule", "interrupteur", "buzzer", "condensateur"];
// valeurs proposées (le champ « v » d'un composant est un rang dans la liste)
export const VALEURS = {
  pile: [1.5, 3, 4.5, 6, 9], // volts
  resistance: [10, 47, 100, 220, 330, 470, 1000, 2200, 4700, 10000], // ohms
  led: [1.8, 2.0, 2.1, 3.0], // tension de seuil : rouge, jaune, verte, bleue
  ampoule: [3, 6], // tension nominale en volts
  condensateur: [10e-6, 100e-6, 470e-6, 1000e-6], // farads
};
export const DEFAUT = { pile: 1, resistance: 3, led: 0, ampoule: 0, condensateur: 1 };

const R_PILE = 0.5; // résistance interne d'une pile
const R_LED = 8; // résistance de la LED quand elle conduit
const I_LED_MAX = 0.03; // au-delà (pendant 50 ms), la LED grille
const I_LED_NORMAL = 0.015; // courant d'éclairage normal
const P_AMPOULE = 0.3; // puissance nominale d'une ampoule (W)
const R_BUZZER = 150;
const I_BUZZER = 0.004; // le buzzer sonne au-dessus de ce courant
const I_PILE_MAX = 2; // au-delà, la pile est en surcharge (court-circuit)
const G_OUVERT = 1e-9;
const GMIN = 1e-9;
const PAS_MAX = 0.01;

export const valeur = (c) => VALEURS[c.type]?.[c.v ?? DEFAUT[c.type] ?? 0];
export const bornes = (c) => { const [dx, dy] = DIRS[((c.rot ?? 0) % 4 + 4) % 4]; return [[c.x, c.y], [c.x + dx * LONGUEUR, c.y + dy * LONGUEUR]]; };
export const cle = (p) => `${p[0]},${p[1]}`;

/** Les nœuds : points reliés par des fils ou posés au même endroit. Renvoie { rang(cle), n } ; rang = numéro du nœud d'un point. */
export function noeuds(circuit) {
  const parent = new Map();
  const trouve = (k) => { if (!parent.has(k)) parent.set(k, k); let r = k; while (parent.get(r) !== r) r = parent.get(r); while (parent.get(k) !== r) { const s = parent.get(k); parent.set(k, r); k = s; } return r; };
  const unir = (a, b) => parent.set(trouve(a), trouve(b));
  for (const f of circuit.fils) unir(cle(f.a), cle(f.b));
  for (const c of circuit.composants) for (const p of bornes(c)) trouve(cle(p));
  const rangs = new Map();
  const rang = (k) => { const r = trouve(k); if (!rangs.has(r)) rangs.set(r, rangs.size); return rangs.get(r); };
  for (const k of [...parent.keys()]) rang(k);
  return { rang, n: rangs.size };
}

/** Résout A·x = b (élimination de Gauss avec pivot). */
function resoudre(A, b) {
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k;
    if (Math.abs(A[p][i]) < 1e-18) A[p][i] = 1e-18;
    [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]];
    for (let k = i + 1; k < n; k++) {
      const f = A[k][i] / A[i][i];
      if (f === 0) continue;
      for (let j = i; j < n; j++) A[k][j] -= f * A[i][j];
      b[k] -= f * b[i];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i];
    for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j];
    x[i] = s / A[i][i];
  }
  return x;
}

/** Simulation d'un circuit. Les composants gardent leur état d'un pas à l'autre (charge, LED grillée…), par id. */
export function creerSimulation(circuit) {
  const memoire = new Map(); // id → { charge, passante, chauffe, grille, lum }
  const mem = (id) => { if (!memoire.has(id)) memoire.set(id, { charge: 0, passante: false, chauffe: 0, grille: false, lum: 0 }); return memoire.get(id); };
  const sim = { circuit, t: 0, etat: { comps: new Map(), surcharge: false, tensions: new Map() } };

  function pas(h) {
    const { rang, n } = noeuds(circuit);
    const piles = circuit.composants.filter((c) => c.type === "pile");
    const premier = piles[0] ? bornes(piles[0])[1] : circuit.composants.length ? bornes(circuit.composants[0])[0] : null;
    if (!premier) { sim.t += h; return; }
    const masse = rang(cle(premier));
    const idx = new Array(n).fill(-1);
    let m = 0;
    for (let k = 0; k < n; k++) if (k !== masse) idx[k] = m++;
    const taille = m + piles.length;
    const bornesDe = (c) => bornes(c).map((p) => rang(cle(p)));

    const construire = () => {
      const A = Array.from({ length: taille }, () => new Array(taille).fill(0));
      const b = new Array(taille).fill(0);
      const G = (a, c, g) => {
        const ia = idx[a], ic = idx[c];
        if (ia >= 0) A[ia][ia] += g;
        if (ic >= 0) A[ic][ic] += g;
        if (ia >= 0 && ic >= 0) { A[ia][ic] -= g; A[ic][ia] -= g; }
      };
      const I = (a, c, i) => { if (idx[a] >= 0) b[idx[a]] += i; if (idx[c] >= 0) b[idx[c]] -= i; }; // courant i injecté en a, retiré en c
      for (let k = 0; k < n; k++) if (idx[k] >= 0) A[idx[k]][idx[k]] += GMIN;
      let source = 0;
      for (const c of circuit.composants) {
        const [a, bb] = bornesDe(c);
        const s = mem(c.id);
        switch (c.type) {
          case "resistance": G(a, bb, s.grille ? G_OUVERT : 1 / valeur(c)); break;
          case "ampoule": G(a, bb, s.grille ? G_OUVERT : P_AMPOULE / valeur(c) ** 2); break;
          case "buzzer": G(a, bb, 1 / R_BUZZER); break;
          case "interrupteur": G(a, bb, c.ouvert ? G_OUVERT : 100); break;
          case "led":
            if (s.grille || !s.passante) G(a, bb, G_OUVERT);
            else { G(a, bb, 1 / R_LED); I(a, bb, valeur(c) / R_LED); }
            break;
          case "condensateur": G(a, bb, valeur(c) / h); I(a, bb, (valeur(c) / h) * s.charge); break;
          case "pile": {
            const r = m + source++;
            if (idx[a] >= 0) { A[idx[a]][r] -= 1; A[r][idx[a]] += 1; }
            if (idx[bb] >= 0) { A[idx[bb]][r] += 1; A[r][idx[bb]] -= 1; }
            A[r][r] += R_PILE;
            b[r] = valeur(c);
            break;
          }
          default:
        }
      }
      return { A, b };
    };

    let x;
    for (let tour = 0; tour < 30; tour++) { // les LED conduisent ou non : on itère jusqu'à ce que tout soit cohérent
      const { A, b } = construire();
      x = resoudre(A, b);
      const V = (k) => (idx[k] >= 0 ? x[idx[k]] : 0);
      let change = false;
      for (const c of circuit.composants) {
        if (c.type !== "led") continue;
        const s = mem(c.id);
        const [a, bb] = bornesDe(c);
        const vd = V(a) - V(bb);
        if (s.passante && (vd - valeur(c)) / R_LED < 0) { s.passante = false; change = true; }
        else if (!s.passante && vd > valeur(c)) { s.passante = true; change = true; }
      }
      if (!change) break;
    }

    const V = (k) => (idx[k] >= 0 ? x[idx[k]] : 0);
    const comps = new Map();
    let surcharge = false, source = 0;
    for (const c of circuit.composants) {
      const [a, bb] = bornesDe(c);
      const s = mem(c.id);
      const v = V(a) - V(bb);
      let i = 0;
      switch (c.type) {
        case "resistance": i = s.grille ? 0 : v / valeur(c); break;
        case "ampoule": i = s.grille ? 0 : (v * P_AMPOULE) / valeur(c) ** 2; break;
        case "buzzer": i = v / R_BUZZER; break;
        case "interrupteur": i = v * (c.ouvert ? G_OUVERT : 100); break;
        case "led": i = s.grille || !s.passante ? 0 : (v - valeur(c)) / R_LED; break;
        case "condensateur": i = (valeur(c) / h) * (v - s.charge); break;
        case "pile": { const j = x[m + source++]; i = -j; if (j > I_PILE_MAX) surcharge = true; break; } // j : courant fourni par la borne +
        default:
      }
      const p = Math.abs(v * i);
      const r = { v, i, p, lum: 0, sonne: false, grille: s.grille };
      if (c.type === "led") {
        if (Math.abs(i) > I_LED_MAX) s.chauffe += h; else s.chauffe = Math.max(0, s.chauffe - h);
        if (s.chauffe > 0.05) s.grille = true;
        s.lum = s.grille ? 0 : Math.min(1, Math.max(0, i) / I_LED_NORMAL);
      } else if (c.type === "ampoule") {
        if (p > 2 * P_AMPOULE) s.chauffe += h; else s.chauffe = Math.max(0, s.chauffe - h);
        if (s.chauffe > 0.1) s.grille = true;
        const cible = s.grille ? 0 : Math.min(1, p / P_AMPOULE);
        s.lum += (cible - s.lum) * (1 - Math.exp(-h / 0.12)); // le filament chauffe et refroidit en quelques dixièmes de seconde
      } else if (c.type === "condensateur") s.charge = v;
      r.lum = s.lum; r.grille = s.grille; r.sonne = c.type === "buzzer" && Math.abs(i) > I_BUZZER;
      comps.set(c.id, r);
    }
    const tensions = new Map();
    for (const c of circuit.composants) for (const p of bornes(c)) tensions.set(cle(p), V(rang(cle(p))));
    for (const f of circuit.fils) for (const p of [f.a, f.b]) tensions.set(cle(p), V(rang(cle(p))));
    sim.etat = { comps, surcharge, tensions };
    sim.t += h;
  }

  sim.avancer = (dt) => { let reste = dt; while (reste > 1e-9) { const h = Math.min(reste, PAS_MAX); pas(h); reste -= h; } return sim.etat; };
  sim.remettre = () => { memoire.clear(); sim.t = 0; sim.etat = { comps: new Map(), surcharge: false, tensions: new Map() }; };
  return sim;
}

/** Courant dans chaque fil (id → ampères, positif de a vers b), déduit des courants des composants : les fils forment un arbre par nœud. */
export function courantsFils(circuit, etat) {
  const pts = new Map(); // clé → { inj, adj: [{ vers, fil, sens }] }
  const pt = (k) => { if (!pts.has(k)) pts.set(k, { inj: 0, adj: [] }); return pts.get(k); };
  for (const f of circuit.fils) {
    const ka = cle(f.a), kb = cle(f.b);
    pt(ka).adj.push({ vers: kb, fil: f.id, sens: 1 }); pt(kb).adj.push({ vers: ka, fil: f.id, sens: -1 });
  }
  for (const c of circuit.composants) {
    const r = etat.comps.get(c.id);
    if (!r) continue;
    const [a, b] = bornes(c);
    pt(cle(a)).inj -= r.i; pt(cle(b)).inj += r.i; // le courant ressort de l'élément par sa borne b
  }
  const resultat = new Map(circuit.fils.map((f) => [f.id, 0]));
  const vu = new Set();
  for (const racine of pts.keys()) {
    if (vu.has(racine)) continue;
    const ordre = [], parent = new Map([[racine, null]]);
    vu.add(racine);
    for (let i = 0, file = [racine]; i < file.length; i++) {
      const k = file[i]; ordre.push(k);
      for (const e of pts.get(k).adj) if (!vu.has(e.vers)) { vu.add(e.vers); parent.set(e.vers, { de: k, fil: e.fil, sens: e.sens }); file.push(e.vers); }
    }
    const somme = new Map(ordre.map((k) => [k, pts.get(k).inj]));
    for (let i = ordre.length - 1; i > 0; i--) {
      const k = ordre[i], p = parent.get(k);
      somme.set(p.de, somme.get(p.de) + somme.get(k));
      // le courant va de k vers son parent (p.de) : positif de a vers b si k est le point a du fil (sens de l'arête p.de → k vaut -1 quand k est a)
      resultat.set(p.fil, somme.get(k) * (p.sens === -1 ? 1 : -1));
    }
  }
  return resultat;
}

const compte = (circuit, type) => circuit.composants.filter((c) => c.type === type).length;

/**
 * Le circuit atteint-il l'objectif du niveau ? { ok, cause } ; cause : surcharge, grille, exige, allume, fond, courant, sonne.
 * objectif = { allume: { ampoule: 2 }, fond: true, exige: { interrupteur: 1 }, courant: { led: [min, max] }, sonne: true }
 */
export function verifier(niveau, circuit, etat) {
  const o = niveau.objectif ?? {};
  if (etat.surcharge) return { ok: false, cause: "surcharge" };
  if ([...etat.comps.values()].some((r) => r.grille)) return { ok: false, cause: "grille" };
  for (const [type, n] of Object.entries(o.exige ?? {})) if (compte(circuit, type) < n) return { ok: false, cause: "exige" };
  const des = (type) => circuit.composants.filter((c) => c.type === type).map((c) => etat.comps.get(c.id) ?? { lum: 0, i: 0 });
  for (const [type, n] of Object.entries(o.allume ?? {})) {
    const k = des(type).filter((r) => r.lum >= 0.5).length;
    if (n === 0 ? k !== 0 : k < n) return { ok: false, cause: "allume" };
  }
  if (o.fond && des("ampoule").some((r) => r.lum >= 0.5 && r.lum < 0.85)) return { ok: false, cause: "fond" };
  for (const [type, [min, max]] of Object.entries(o.courant ?? {})) {
    const rs = des(type);
    if (!rs.length || rs.some((r) => Math.abs(r.i) < min || Math.abs(r.i) > max)) return { ok: false, cause: "courant" };
  }
  if (o.sonne && ![...etat.comps.values()].some((r) => r.sonne)) return { ok: false, cause: "sonne" };
  return { ok: true, cause: null };
}

/** Simule `secondes` de temps et juge le circuit (tests, solutions de référence). */
export function evaluer(niveau, circuit, secondes = 2) {
  const sim = creerSimulation(circuit);
  sim.avancer(secondes);
  return { ...verifier(niveau, circuit, sim.etat), etat: sim.etat };
}

/** Niveau lu depuis son JSON : le circuit de départ (composants fixes) et les valeurs par défaut. */
export function parseLevel(json, id) {
  return {
    id,
    disponibles: json.disponibles ?? [],
    objectif: json.objectif ?? {},
    best: json.meilleur ?? null,
    bac: !!json.bac,
    depart: {
      composants: (json.composants ?? []).map((c, i) => ({ id: `f${i + 1}`, rot: 0, fixe: true, ...c })),
      fils: (json.fils ?? []).map((f, i) => ({ id: `w${i + 1}`, ...f })),
    },
  };
}
