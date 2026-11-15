// Éditeur de circuit sur canvas : on place des composants, on les déplace, on les pivote, on tire des fils entre les points
// de la grille ; toucher un interrupteur le bascule. Le dessin est dans dessin.js, le calcul dans engine.js.
import { COLONNES, LIGNES, LONGUEUR, DEFAUT, VALEURS, bornes } from "./engine.js";
import { miseEnPage, dessinerCircuit } from "./dessin.js";

const dansLaGrille = (x, y) => x >= 0 && y >= 0 && x <= COLONNES - 1 && y <= LIGNES - 1;
const entier = (v, min, max) => Math.max(min, Math.min(max, Math.round(v)));

function distanceSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
  const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
  return { d: Math.hypot(px - (ax + t * dx), py - (ay + t * dy)), x: ax + t * dx, y: ay + t * dy };
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {object} o  { circuit, etat: () => état de la simulation, noms, quandChange(), quandSelection(sel) }
 */
export function creerEditeur(canvas, o) {
  const ctx = canvas.getContext("2d");
  let circuit = o.circuit;
  let selection = null; // { sorte: "comp" | "fil", id }
  let geste = null; // { mode: "comp" | "trace" | "vide", … }
  let apercu = null;
  let largeur = 0, hauteur = 0;
  let compteur = 1;
  const nouvelId = (prefixe) => { let id; do id = `${prefixe}${compteur++}`; while (circuit.composants.some((c) => c.id === id) || circuit.fils.some((f) => f.id === id)); return id; };

  function tailler() {
    const r = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    largeur = Math.max(50, r.width); hauteur = Math.max(50, r.height);
    canvas.width = Math.round(largeur * dpr); canvas.height = Math.round(hauteur * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const suivi = typeof ResizeObserver === "function" ? new ResizeObserver(tailler) : null;
  suivi?.observe(canvas);
  tailler();

  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    const m = miseEnPage(largeur, hauteur);
    const px = e.clientX - r.left, py = e.clientY - r.top;
    const [gx, gy] = m.grille(px, py);
    return { px, py, gx, gy, cell: m.cell };
  };
  const trouve = (id) => circuit.composants.find((c) => c.id === id);

  function selectionner(sel) {
    selection = sel;
    o.quandSelection?.(sel ? (sel.sorte === "comp" ? { ...sel, comp: trouve(sel.id) } : sel) : null);
  }
  const change = () => o.quandChange?.();

  /* ----- fils ----- */
  const strictementDedans = (f, p) => {
    const [ax, ay] = f.a, [bx, by] = f.b;
    if (ax === bx && p[0] === ax) return p[1] > Math.min(ay, by) && p[1] < Math.max(ay, by);
    if (ay === by && p[1] === ay) return p[0] > Math.min(ax, bx) && p[0] < Math.max(ax, bx);
    return false;
  };
  /** Ajoute un fil droit ; un fil existant dont l'intérieur est touché par une extrémité est coupé en deux pour que ça se connecte. */
  function ajouterFil(a, b) {
    if (a[0] === b[0] && a[1] === b[1]) return;
    for (const f of [...circuit.fils]) for (const p of [a, b]) {
      if (strictementDedans(f, p)) { circuit.fils.push({ id: nouvelId("w"), a: [...p], b: [...f.b], ...(f.fixe ? { fixe: true } : {}) }); f.b = [...p]; }
    }
    const meme = (f) => (f.a[0] === a[0] && f.a[1] === a[1] && f.b[0] === b[0] && f.b[1] === b[1]) || (f.a[0] === b[0] && f.a[1] === b[1] && f.b[0] === a[0] && f.b[1] === a[1]);
    if (!circuit.fils.some(meme)) circuit.fils.push({ id: nouvelId("w"), a: [...a], b: [...b] });
  }
  const trajet = (d, f) => { // en L : d'abord à l'horizontale, puis à la verticale
    const coin = [f[0], d[1]];
    return [d, coin, f].filter((p, i, t) => i === 0 || p[0] !== t[i - 1][0] || p[1] !== t[i - 1][1]);
  };

  /* ----- composants ----- */
  const occupe = (c) => circuit.composants.some((d) => {
    const [a, b] = bornes(d), [p, q] = bornes(c);
    return distanceSegment(p[0], p[1], a[0], a[1], b[0], b[1]).d < 1 || distanceSegment(q[0], q[1], a[0], a[1], b[0], b[1]).d < 1 || distanceSegment((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, a[0], a[1], b[0], b[1]).d < 1;
  });
  function ajouter(type) {
    const c = { id: nouvelId("c"), type, x: 0, y: 0, rot: 0, ...(DEFAUT[type] !== undefined ? { v: DEFAUT[type] } : {}) };
    search: for (let y = 3; y < LIGNES - 2; y += 2) for (let x = 6; x <= COLONNES - 1 - LONGUEUR; x += 1) { c.x = x; c.y = y; if (!occupe(c)) break search; }
    circuit.composants.push(c);
    selectionner({ sorte: "comp", id: c.id });
    change();
    return c;
  }
  function pivoter() {
    const c = selection?.sorte === "comp" && trouve(selection.id);
    if (!c || c.fixe) return;
    const avant = c.rot;
    c.rot = (c.rot + 1) % 4;
    const [, q] = bornes(c);
    if (!dansLaGrille(q[0], q[1])) c.rot = avant; // ne sort pas de la grille
    selectionner(selection); change();
  }
  function supprimer() {
    if (!selection) return;
    if (selection.sorte === "comp") { const c = trouve(selection.id); if (!c || c.fixe) return; circuit.composants = circuit.composants.filter((d) => d !== c); }
    else { const f = circuit.fils.find((w) => w.id === selection.id); if (!f || f.fixe) return; circuit.fils = circuit.fils.filter((w) => w !== f); }
    selectionner(null); change();
  }
  function valeurPlus(delta) {
    const c = selection?.sorte === "comp" && trouve(selection.id);
    const liste = c && VALEURS[c.type];
    if (!liste || c.fixe) return;
    c.v = entier((c.v ?? DEFAUT[c.type]) + delta, 0, liste.length - 1);
    selectionner(selection); change();
  }

  /* ----- souris et doigts ----- */
  canvas.style.touchAction = "none";
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture?.(e.pointerId);
    const p = point(e);
    const rayon = Math.max(0.45, 14 / p.cell);
    const arrondi = [entier(p.gx, 0, COLONNES - 1), entier(p.gy, 0, LIGNES - 1)];
    // 1. une borne : on commence un fil
    for (const c of circuit.composants) for (const b of bornes(c)) if (Math.hypot(p.gx - b[0], p.gy - b[1]) < rayon) { geste = { mode: "trace", depart: [...b], x0: p.px, y0: p.py, bouge: false }; return; }
    // 2. un composant : on le sélectionne (et on peut le déplacer)
    for (const c of [...circuit.composants].reverse()) {
      const [a, b] = bornes(c);
      if (distanceSegment(p.gx, p.gy, a[0], a[1], b[0], b[1]).d < 0.7) {
        selectionner({ sorte: "comp", id: c.id });
        geste = { mode: "comp", c, dx: p.gx - c.x, dy: p.gy - c.y, x0: p.px, y0: p.py, bouge: false };
        return;
      }
    }
    // 3. un fil : on le sélectionne, ou on tire un nouveau fil depuis ce point
    for (const f of circuit.fils) {
      const s = distanceSegment(p.gx, p.gy, f.a[0], f.a[1], f.b[0], f.b[1]);
      if (s.d < 0.3) { selectionner({ sorte: "fil", id: f.id }); geste = { mode: "trace", depart: [entier(s.x, 0, COLONNES - 1), entier(s.y, 0, LIGNES - 1)], x0: p.px, y0: p.py, bouge: false, surFil: true }; return; }
    }
    selectionner(null);
    geste = { mode: "trace", depart: arrondi, x0: p.px, y0: p.py, bouge: false };
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!geste) return;
    const p = point(e);
    if (!geste.bouge && Math.hypot(p.px - geste.x0, p.py - geste.y0) > 5) geste.bouge = true;
    if (!geste.bouge) return;
    if (geste.mode === "trace") {
      apercu = trajet(geste.depart, [entier(p.gx, 0, COLONNES - 1), entier(p.gy, 0, LIGNES - 1)]);
    } else if (geste.mode === "comp" && !geste.c.fixe) {
      const c = geste.c, x = entier(p.gx - geste.dx, 0, COLONNES - 1), y = entier(p.gy - geste.dy, 0, LIGNES - 1);
      const ancien = [c.x, c.y];
      c.x = x; c.y = y;
      const [, q] = bornes(c);
      if (!dansLaGrille(q[0], q[1])) { c.x = ancien[0]; c.y = ancien[1]; }
    }
  });
  const fin = (e) => {
    if (!geste) return;
    const g = geste; geste = null;
    if (g.mode === "trace" && g.bouge && apercu) {
      for (let i = 1; i < apercu.length; i++) ajouterFil(apercu[i - 1], apercu[i]);
      apercu = null; change();
    } else if (g.mode === "comp") {
      if (!g.bouge && g.c.type === "interrupteur") { g.c.ouvert = !g.c.ouvert; selectionner(selection); }
      change();
    }
    apercu = null;
  };
  canvas.addEventListener("pointerup", fin);
  canvas.addEventListener("pointercancel", fin);
  canvas.tabIndex = 0;
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "Delete" || e.key === "Backspace") { supprimer(); e.preventDefault(); }
    else if (e.key === "r" || e.key === "R") pivoter();
    else if (e.key === "+" || e.key === "ArrowUp") valeurPlus(1);
    else if (e.key === "-" || e.key === "ArrowDown") valeurPlus(-1);
  });

  return {
    ajouter, pivoter, supprimer, valeurPlus,
    choisir(id) { selectionner(id ? { sorte: "comp", id } : null); },
    get selection() { return selection; },
    get circuit() { return circuit; },
    /** Remplace le circuit (changement de niveau). */
    charger(nouveau) { circuit = nouveau; selection = null; geste = null; apercu = null; o.quandSelection?.(null); },
    dessiner(t) { dessinerCircuit(ctx, circuit, o.etat?.(), { largeur, hauteur, t, selection, noms: o.noms, apercu, reel: o.reel?.() }); },
    detruire() { suivi?.disconnect(); },
  };
}
