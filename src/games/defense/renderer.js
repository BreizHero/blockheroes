// Dessin de la défense de Farah : terrain en voies, but à gauche, joueurs de LaZYY qui avancent, ballon, réserve de balles.
// Jeu « par tours » : tout est dessiné d'après view.snap (état au pas en cours), view.prev et view.p (voir animator.js).
import { loadImage, drawFigure } from "../../platform/figures.js";
import hero from "./hero.png";
import villain from "./villain.png";

const farah = loadImage(hero);
const lazyy = loadImage(villain);

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  const W = 9.4 * cell, H = 4.1 * cell;
  const LANE = 1.1 * cell;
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

  function draw(view, t) {
    if (!level) return;
    const p = level.params;
    const colW = (7.8 * cell) / p.colonnes;
    const px = (c) => 1.05 * cell + c * colW;
    const py = (lane) => 0.35 * cell + LANE * (lane + 0.5);
    const snap = view.snap ?? { lane: p.voieDepart ?? 1, ennemis: [], balles: p.balles ?? null, tue: null };
    const prev = view.prev;
    const enCours = !!view.effect;
    const q = enCours ? 1 : view.p; // avancement du déplacement (hors tir)

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // terrain : une bande par voie, voie de Farah éclairée
    const lanePos = prev && !enCours && prev.lane !== snap.lane ? prev.lane + (snap.lane - prev.lane) * q : snap.lane;
    for (let l = 0; l < p.voies; l++) {
      roundRect(0.55 * cell, 0.35 * cell + l * LANE + 3, W - 0.7 * cell, LANE - 6, 12);
      ctx.fillStyle = l % 2 ? "rgba(18,56,52,.7)" : "rgba(14,44,56,.7)"; ctx.fill();
      ctx.strokeStyle = "#5fd97a"; ctx.globalAlpha = 0.18 + 0.25 * Math.max(0, 1 - Math.abs(l - lanePos)); ctx.lineWidth = 1.2; ctx.stroke(); ctx.globalAlpha = 1;
    }

    // but (à gauche) : filet, rouge quand un joueur y arrive
    const encaisse = snap.ennemis.some((e) => e.x <= 0);
    ctx.save();
    ctx.strokeStyle = encaisse ? "#ff6b6b" : "#f1f5f9"; ctx.lineWidth = 1.4; ctx.globalAlpha = encaisse ? 1 : 0.55;
    if (encaisse) { ctx.shadowColor = "#ff6b6b"; ctx.shadowBlur = 14; }
    const top = 0.35 * cell, bas = 0.35 * cell + p.voies * LANE;
    roundRect(0.1 * cell, top, 0.5 * cell, bas - top, 6); ctx.stroke();
    for (let y = top + 10; y < bas; y += 14) { ctx.beginPath(); ctx.moveTo(0.1 * cell, y); ctx.lineTo(0.6 * cell, y); ctx.stroke(); }
    ctx.restore();

    // Farah
    const hy = 0.35 * cell + LANE * (lanePos + 0.5);
    ctx.save(); ctx.shadowColor = "rgba(20,203,202,.55)"; ctx.shadowBlur = 10;
    if (!drawFigure(ctx, farah, px(0), hy + 0.42 * cell, 1.5 * cell)) { ctx.fillStyle = "#14cbca"; ctx.beginPath(); ctx.arc(px(0), hy, cell * 0.25, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    if (view.effect?.kind === "action" && snap.balles === p.balles && !snap.tue) { // rechargement
      ctx.strokeStyle = `rgba(255,203,46,${1 - view.effect.p})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(px(0), hy, cell * (0.4 + view.effect.p * 0.4), 0, Math.PI * 2); ctx.stroke();
    }

    // joueurs de LaZYY : ils glissent d'une colonne à l'autre pendant le tour
    const ancien = new Map((prev?.ennemis ?? []).map((e) => [e.id, e]));
    for (const e of snap.ennemis) {
      const a = ancien.get(e.id);
      const x = a && !enCours ? a.x + (e.x - a.x) * q : e.x;
      const nouveau = !a && !enCours && prev && view.p < 1;
      ctx.save(); ctx.globalAlpha = nouveau ? view.p : 1;
      ctx.shadowColor = "rgba(255,107,107,.5)"; ctx.shadowBlur = 10;
      if (!drawFigure(ctx, lazyy, px(x), py(e.y) + 0.4 * cell, 1.05 * cell, true)) { ctx.fillStyle = "#ff6b6b"; ctx.fillRect(px(x) - 8, py(e.y) - 8, 16, 16); }
      ctx.restore();
      if (e.v > 1) { // joueur lent : « z z z »
        ctx.fillStyle = "#9aa7c4"; ctx.font = `bold ${Math.round(cell * 0.22)}px Outfit, system-ui, sans-serif`; ctx.textAlign = "center";
        ctx.fillText("z", px(x) + 12, py(e.y) - 0.55 * cell - Math.sin(t * 2) * 2);
      }
    }
    // tir : le ballon part vers le joueur touché, qui s'efface
    if (snap.tue && view.effect?.kind === "action") {
      const ep = view.effect.p, k = Math.min(1, ep / 0.6);
      const bx = px(0) + (px(snap.tue.x) - px(0)) * k, by = hy + (py(snap.tue.y) - hy) * k - Math.sin(k * Math.PI) * 6;
      ctx.save(); ctx.globalAlpha = ep > 0.6 ? 1 - (ep - 0.6) / 0.4 : 1;
      if (!drawFigure(ctx, lazyy, px(snap.tue.x), py(snap.tue.y) + 0.4 * cell, 1.05 * cell, true)) { ctx.fillStyle = "#ff6b6b"; ctx.fillRect(px(snap.tue.x) - 8, py(snap.tue.y) - 8, 16, 16); }
      ctx.restore();
      if (ep < 0.62) { ctx.fillStyle = "#f1f5f9"; ctx.shadowColor = "#fff"; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; }
    }

    // réserve de balles
    if (p.balles) {
      for (let i = 0; i < p.balles; i++) {
        ctx.beginPath(); ctx.arc(W - 0.45 * cell - i * 0.34 * cell, 0.2 * cell, 0.11 * cell, 0, Math.PI * 2);
        ctx.fillStyle = i < snap.balles ? "#f1f5f9" : "rgba(241,245,249,.12)"; ctx.fill();
      }
    }
    if (view.done) {
      ctx.fillStyle = "#ffcb2e";
      for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(px(0) + Math.cos(a) * 34, hy - 0.4 * cell + Math.sin(a) * 34, 2.6, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  return { setLevel, draw };
}
