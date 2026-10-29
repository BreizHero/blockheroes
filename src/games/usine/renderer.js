// Dessin du tapis de tri : pièces qui arrivent sur le tapis, Jim au poste de tri, bacs « garder » et « rejeter », Buggster qui rôde.
// Jeu « par tours » : tout est dessiné d'après view.snap (état au pas en cours), view.prev et view.p (voir animator.js).
import { loadImage, drawFigure } from "../../platform/figures.js";
import hero from "./hero.png";
import villain from "./villain.png";

const jim = loadImage(hero);
const buggster = loadImage(villain);
const COULEURS = { rouge: "#ff6b6b", bleu: "#38bdf8" };
const DEBUT = { i: 0, decision: null, ok: true, gardes: 0, rejetes: 0, fini: false };

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  const W = 9 * cell, H = 5 * cell;
  const STATION = { x: 5 * cell, y: 3.45 * cell };
  const BACS = { garder: { x: 7.9 * cell, y: 1.7 * cell }, rejeter: { x: 7.9 * cell, y: 3.75 * cell } };
  let level = null;

  function setLevel(l) {
    level = l;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.maxWidth = `${Math.round(W * 1.2)}px`;
  }

  const roundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };

  function piece(x, y, p, alpha = 1) {
    const r = (p.taille === "grande" ? 0.34 : 0.2) * cell;
    const couleur = COULEURS[p.couleur];
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = alpha; ctx.lineJoin = "round";
    ctx.shadowColor = couleur; ctx.shadowBlur = 10;
    ctx.fillStyle = `${couleur}33`; ctx.strokeStyle = couleur; ctx.lineWidth = 2.4;
    roundRect(-r, -r, 2 * r, 2 * r, r * 0.35); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2); ctx.stroke();
    if (p.etat === "casse") { // fissure
      ctx.strokeStyle = "#f1f5f9"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-r * 0.2, -r); ctx.lineTo(r * 0.15, -r * 0.35); ctx.lineTo(-r * 0.25, r * 0.15); ctx.lineTo(r * 0.2, r); ctx.stroke();
    }
    ctx.restore();
  }

  function bac(nom, couleur, n, erreur, t) {
    const { x, y } = BACS[nom];
    ctx.save(); ctx.translate(x, y);
    ctx.shadowColor = couleur; ctx.shadowBlur = erreur ? 18 : 8;
    ctx.strokeStyle = erreur ? "#ff6b6b" : couleur; ctx.fillStyle = `${couleur}22`; ctx.lineWidth = 2.4;
    roundRect(-cell * 0.65, -cell * 0.5, cell * 1.3, cell, 12); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.strokeStyle = couleur;
    ctx.beginPath();
    if (nom === "garder") { ctx.moveTo(-8, -cell * 0.12); ctx.lineTo(-2, -cell * 0.02); ctx.lineTo(10, -cell * 0.26); }
    else { ctx.moveTo(-8, -cell * 0.26); ctx.lineTo(8, -cell * 0.02); ctx.moveTo(8, -cell * 0.26); ctx.lineTo(-8, -cell * 0.02); }
    ctx.stroke();
    ctx.fillStyle = "#f1f5f9"; ctx.font = `bold ${Math.round(cell * 0.3)}px Outfit, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(String(n), 0, cell * 0.25);
    ctx.restore();
  }

  function draw(view, t) {
    if (!level) return;
    const snap = view.snap ?? DEBUT;
    const pieces = level.params.pieces;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const bump = Math.sin(t * 2) * 2;

    // tapis roulant
    ctx.save();
    ctx.fillStyle = "rgba(15,32,64,.9)"; ctx.strokeStyle = "#ff9d2e"; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.95;
    roundRect(cell * 0.1, STATION.y - cell * 0.5, cell * 6.3, cell, 14); ctx.fill(); ctx.stroke();
    ctx.globalAlpha = 0.25; ctx.strokeStyle = "#ff9d2e"; ctx.lineWidth = 2;
    for (let x = (t * 20) % 24; x < cell * 6.1; x += 24) { ctx.beginPath(); ctx.moveTo(cell * 0.2 + x, STATION.y + cell * 0.38); ctx.lineTo(cell * 0.2 + x, STATION.y + cell * 0.46); ctx.stroke(); }
    ctx.restore();

    // personnages : Buggster au bout du tapis, Jim derrière le poste de tri
    ctx.save(); ctx.shadowColor = "rgba(255,107,107,.55)"; ctx.shadowBlur = 12;
    if (!drawFigure(ctx, buggster, cell * 1.0, STATION.y - cell * 0.55 + bump, cell * 1.5)) { ctx.fillStyle = "#ff6b6b"; ctx.fillRect(cell * 0.9, STATION.y - cell * 1.5, 16, 16); }
    ctx.restore();
    ctx.save(); ctx.shadowColor = "rgba(20,203,202,.5)"; ctx.shadowBlur = 10;
    if (!drawFigure(ctx, jim, STATION.x, STATION.y - cell * 0.55, cell * 1.9)) { ctx.fillStyle = "#14cbca"; ctx.beginPath(); ctx.arc(STATION.x, STATION.y - cell, cell * 0.3, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();

    // pièces : en file sur le tapis (elles avancent d'un cran à chaque tour), la pièce en cours part vers son bac
    const tick = view.snap && !view.effect && view.prev && view.prev.i !== snap.i;
    const avant = view.prev ? view.prev.i : snap.i - 1;
    const decalage = (k) => (view.snap && !view.effect && (avant !== snap.i) && view.p < 1 ? (k - snap.i) + (snap.i - avant) * (1 - view.p) : k - snap.i);
    for (let k = pieces.length - 1; k >= snap.i; k--) {
      if (k === snap.i && snap.decision) continue;
      const x = STATION.x - decalage(k) * 1.15 * cell;
      if (x < cell * 0.45) continue;
      piece(x, STATION.y, pieces[k], k === snap.i || x > cell * 0.7 ? 1 : 0.5);
    }
    if (view.effect?.kind === "action" && snap.decision) {
      const to = BACS[snap.decision], p = view.effect.p;
      piece(STATION.x + (to.x - STATION.x) * p, STATION.y + (to.y - STATION.y) * p - Math.sin(p * Math.PI) * cell * 0.5, pieces[snap.i], 1 - p * 0.3);
    }
    void tick;

    // bacs
    const erreur = snap.ok === false;
    bac("garder", "#5fd97a", snap.gardes, false, t);
    bac("rejeter", "#ff6b6b", snap.rejetes, erreur, t);
    if (erreur) {
      ctx.save(); ctx.strokeStyle = "#ff6b6b"; ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(STATION.x - 14, STATION.y - 14); ctx.lineTo(STATION.x + 14, STATION.y + 14); ctx.moveTo(STATION.x + 14, STATION.y - 14); ctx.lineTo(STATION.x - 14, STATION.y + 14); ctx.stroke();
      ctx.restore();
    }
    if (view.done) {
      ctx.fillStyle = "#ffcb2e";
      for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(STATION.x + Math.cos(a) * 46, STATION.y - cell + Math.sin(a) * 46, 2.6, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  return { setLevel, draw };
}
