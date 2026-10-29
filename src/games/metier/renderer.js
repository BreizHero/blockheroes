// Dessin du métier à tisser : la tapisserie se tisse rangée par rangée vers le bas, le modèle de Divi est tracé en pointillés d'or.
// Jeu « par tours » : tout est dessiné d'après view.snap (état au pas en cours) et view.p (voir animator.js).
import { loadImage, drawFigure } from "../../platform/figures.js";
import hero from "./hero.png";
import villain from "./villain.png";

const maya = loadImage(hero);
const divi = loadImage(villain);

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  const W = 9.4 * cell;
  let level = null, H = 4.4 * cell;

  function setLevel(l) {
    level = l;
    const p = l.params;
    const cw = Math.min(0.8 * cell, (7.2 * cell) / p.depart.length);
    H = Math.max(4.4 * cell, (p.generations + 1) * cw + 0.8 * cell);
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.maxWidth = `${Math.round(W * 1.15)}px`;
  }

  const roundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };

  function draw(view, t) {
    if (!level) return;
    const p = level.params;
    const cols = p.depart.length;
    const cw = Math.min(0.8 * cell, (7.2 * cell) / cols);
    const x0 = W - 0.4 * cell - cols * cw, y0 = 0.4 * cell;
    const snap = view.snap ?? { rows: [[...p.depart].map((c) => (c === "1" ? 1 : 0))], fini: false, ok: true };
    const nb = snap.rows.length;
    // la dernière rangée apparaît de gauche à droite pendant le tour
    const reveal = view.snap && view.prev && view.prev.rows.length < nb && view.p < 1 ? view.p : 1;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // modèle de Divi : cases à tisser, en pointillés d'or
    ctx.save();
    ctx.setLineDash([3, 3]); ctx.strokeStyle = "rgba(255,203,46,.55)"; ctx.lineWidth = 1.2;
    (p.cible ?? []).forEach((row, r) => {
      for (let c = 0; c < cols; c++) if (row[c] === "1") { roundRect(x0 + c * cw + 2.5, y0 + (r + 1) * cw + 2.5, cw - 5, cw - 5, 4); ctx.stroke(); }
    });
    ctx.restore();

    // tapisserie tissée
    for (let r = 0; r < nb; r++) {
      for (let c = 0; c < cols; c++) {
        const x = x0 + c * cw, y = y0 + r * cw;
        const visible = r < nb - 1 || c < reveal * cols;
        roundRect(x + 1.5, y + 1.5, cw - 3, cw - 3, 5);
        ctx.fillStyle = "rgba(15,32,64,.75)"; ctx.fill();
        ctx.strokeStyle = "rgba(167,139,250,.18)"; ctx.lineWidth = 1; ctx.stroke();
        if (visible && snap.rows[r][c]) {
          const faux = snap.fini && !snap.ok && p.cible && r > 0 && p.cible[r - 1][c] !== "1";
          ctx.save();
          ctx.shadowColor = faux ? "#ff6b6b" : "#a78bfa"; ctx.shadowBlur = 8;
          roundRect(x + 3, y + 3, cw - 6, cw - 6, 5);
          ctx.fillStyle = faux ? "rgba(255,107,107,.75)" : "rgba(167,139,250,.85)"; ctx.fill();
          ctx.restore();
        } else if (visible && snap.fini && !snap.ok && r > 0 && p.cible?.[r - 1][c] === "1") { // fil manquant
          roundRect(x + 3, y + 3, cw - 6, cw - 6, 5); ctx.strokeStyle = "#ff6b6b"; ctx.lineWidth = 2; ctx.stroke();
        }
      }
    }
    // balayage de la rangée en cours
    if (reveal < 1) {
      ctx.fillStyle = "rgba(95,217,122,.5)";
      ctx.fillRect(x0 + reveal * cols * cw - 1.5, y0 + (nb - 1) * cw, 3, cw);
    }

    // personnages : Maya en haut, Divi (la copieuse) en bas
    ctx.save(); ctx.shadowColor = "rgba(20,203,202,.5)"; ctx.shadowBlur = 10;
    if (!drawFigure(ctx, maya, 1.0 * cell, 0.4 * cell + 2.1 * cell, 2.1 * cell)) { ctx.fillStyle = "#14cbca"; ctx.beginPath(); ctx.arc(cell, cell, cell * 0.3, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.shadowColor = "rgba(255,107,107,.5)"; ctx.shadowBlur = 10;
    drawFigure(ctx, divi, 1.0 * cell, H - 0.25 * cell + Math.sin(t * 2) * 2, 1.6 * cell);
    ctx.restore();
    if (view.done) {
      ctx.fillStyle = "#ffcb2e";
      for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(1.0 * cell + Math.cos(a) * 44, 0.9 * cell + Math.sin(a) * 44, 2.6, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  return { setLevel, draw };
}
