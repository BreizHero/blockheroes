// Dessin de la semaine de Goki : Goki et ses activités, jauges d'énergie et de forme, jours de la semaine, Dex qui guette.
// Jeu « par tours » : tout est dessiné d'après view.snap (état au pas en cours), view.prev et view.p (voir animator.js).
import { loadImage, drawFigure } from "../../platform/figures.js";
import hero from "./hero.png";
import villain from "./villain.png";

const goki = loadImage(hero);
const dex = loadImage(villain);
const MAX_ENERGIE = 10;

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  const W = 9.4 * cell, H = 4.2 * cell;
  let level = null;

  function setLevel(l) {
    level = l;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.maxWidth = `${Math.round(W * 1.15)}px`;
  }

  const roundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };

  // jauge de segments : icône à gauche, repère d'objectif facultatif
  function jauge(x, y, valeur, max, couleur, repere, dessinerIcone) {
    ctx.save(); ctx.translate(x, y);
    dessinerIcone(cell * 0.3, cell * 0.2);
    const w = (4.9 * cell) / max;
    for (let i = 0; i < max; i++) {
      roundRect(cell * 0.75 + i * w + 2, 0, w - 4, cell * 0.4, 5);
      ctx.fillStyle = "rgba(15,32,64,.85)"; ctx.fill();
      const plein = Math.max(0, Math.min(1, valeur - i));
      if (plein > 0) { ctx.save(); ctx.shadowColor = couleur; ctx.shadowBlur = 8; roundRect(cell * 0.75 + i * w + 2, 0, (w - 4) * plein, cell * 0.4, 5); ctx.fillStyle = couleur; ctx.fill(); ctx.restore(); }
    }
    if (repere !== undefined) {
      const rx = cell * 0.75 + repere * w;
      ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx, -7); ctx.lineTo(rx, cell * 0.4 + 7); ctx.stroke();
    }
    ctx.restore();
  }
  const eclair = (cx, cy) => { ctx.fillStyle = "#ffcb2e"; ctx.beginPath(); ctx.moveTo(cx + 3, cy - 12); ctx.lineTo(cx - 8, cy + 2); ctx.lineTo(cx - 1, cy + 2); ctx.lineTo(cx - 4, cy + 13); ctx.lineTo(cx + 8, cy - 2); ctx.lineTo(cx + 1, cy - 2); ctx.closePath(); ctx.fill(); };
  const haltere = (cx, cy) => { ctx.strokeStyle = "#5fd97a"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx - 9, cy); ctx.lineTo(cx + 9, cy); ctx.moveTo(cx - 9, cy - 6); ctx.lineTo(cx - 9, cy + 6); ctx.moveTo(cx + 9, cy - 6); ctx.lineTo(cx + 9, cy + 6); ctx.stroke(); };

  function icone(type, cx, cy, taille) {
    ctx.save(); ctx.translate(cx, cy); ctx.lineWidth = 3; ctx.lineCap = "round";
    if (type === "manger") { // pomme
      ctx.fillStyle = "#5fd97a"; ctx.strokeStyle = "#5fd97a"; ctx.beginPath(); ctx.arc(0, 2, taille * 0.45, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#a16207"; ctx.beginPath(); ctx.moveTo(0, -taille * 0.4); ctx.lineTo(3, -taille * 0.7); ctx.stroke();
    } else if (type === "dormir") { // lune
      ctx.fillStyle = "#a78bfa"; ctx.beginPath(); ctx.arc(0, 0, taille * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = "destination-out"; ctx.beginPath(); ctx.arc(taille * 0.3, -taille * 0.15, taille * 0.45, 0, Math.PI * 2); ctx.fill();
    } else { // haltère
      ctx.strokeStyle = "#ff9d2e"; ctx.beginPath(); ctx.moveTo(-taille * 0.5, 0); ctx.lineTo(taille * 0.5, 0);
      ctx.moveTo(-taille * 0.5, -taille * 0.3); ctx.lineTo(-taille * 0.5, taille * 0.3); ctx.moveTo(taille * 0.5, -taille * 0.3); ctx.lineTo(taille * 0.5, taille * 0.3); ctx.stroke();
    }
    ctx.restore();
  }

  function draw(view, t) {
    if (!level) return;
    const p = level.params;
    const snap = view.snap ?? { jour: 0, energie: p.energie ?? 6, forme: 0, libres: 3, action: null, fini: false, ok: true };
    const prev = view.prev ?? snap;
    const k = view.snap && view.prev ? view.p : 1;
    const energie = prev.energie + (snap.energie - prev.energie) * k;
    const forme = prev.forme + (snap.forme - prev.forme) * k;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // jours de la semaine
    for (let i = 0; i < p.jours; i++) {
      const x = cell * 0.8 + i * (6.9 * cell / Math.max(p.jours, 1)) + 0.1 * cell, y = 0.35 * cell;
      ctx.beginPath(); ctx.arc(x, y, cell * 0.13, 0, Math.PI * 2);
      const fait = i < snap.jour - 1 || (snap.fini && i < snap.jour), courant = i === snap.jour - 1 && !snap.fini;
      ctx.fillStyle = courant ? "#14cbca" : fait ? "#5fd97a" : "rgba(15,32,64,.9)"; ctx.fill();
      ctx.strokeStyle = courant ? "#14cbca" : "rgba(154,167,196,.5)"; ctx.lineWidth = 1.5; ctx.stroke();
    }

    // jauges
    jauge(3.5 * cell, 1.05 * cell, energie, MAX_ENERGIE, energie <= 2 ? "#ff6b6b" : "#ffcb2e", undefined, eclair);
    const maxForme = Math.max(p.forme + 2, 6);
    jauge(3.5 * cell, 1.95 * cell, forme, maxForme, "#5fd97a", p.forme, haltere);

    // créneaux de la journée (3 par jour) : pleins = encore libres
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(4.4 * cell + i * 0.5 * cell, 3.0 * cell, cell * 0.15, 0, Math.PI * 2);
      ctx.fillStyle = i < snap.libres ? "rgba(20,203,202,.85)" : "rgba(15,32,64,.9)"; ctx.fill();
      ctx.strokeStyle = "rgba(20,203,202,.6)"; ctx.lineWidth = 1.5; ctx.stroke();
    }

    // Goki, avec l'activité en cours
    ctx.save(); ctx.shadowColor = "rgba(20,203,202,.5)"; ctx.shadowBlur = 10;
    if (!drawFigure(ctx, goki, 2.0 * cell, H - 0.2 * cell, 3.3 * cell)) { ctx.fillStyle = "#14cbca"; ctx.beginPath(); ctx.arc(2 * cell, 2 * cell, cell * 0.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    if (view.effect?.kind === "action" && snap.action) {
      const e = view.effect.p;
      ctx.save(); ctx.globalAlpha = Math.sin(e * Math.PI);
      icone(snap.action, 3.1 * cell, 1.7 * cell - e * 0.5 * cell, cell * 0.6);
      ctx.restore();
    }
    // Dex qui guette
    ctx.save(); ctx.globalAlpha = 0.85; ctx.shadowColor = "rgba(255,107,107,.5)"; ctx.shadowBlur = 10;
    drawFigure(ctx, dex, W - 0.9 * cell, H - 0.15 * cell + Math.sin(t * 2) * 2, 1.7 * cell, true);
    ctx.restore();
    if (snap.fini && snap.ok === false) { ctx.fillStyle = "rgba(255,107,107,.15)"; ctx.fillRect(0, 0, W, H); }
    if (view.done) {
      ctx.fillStyle = "#ffcb2e";
      for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(2.0 * cell + Math.cos(a) * 60, 0.8 * cell + Math.sin(a) * 30, 2.6, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  return { setLevel, draw };
}
