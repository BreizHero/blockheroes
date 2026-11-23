// Dessin de la tribu d'Oka : silex, fagots de bois, baies, champignons toxiques, foyers (le feu prend quand on l'allume),
// parois de grotte (une peinture apparaît), la grotte d'arrivée, et ce qu'Oka porte (d'après view.snap).
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.svg";

function silex(ctx) {
  ctx.fillStyle = "#6b7280"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(-6, -10); ctx.lineTo(8, -12); ctx.lineTo(13, 4); ctx.lineTo(2, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, -10); ctx.lineTo(0, 0); ctx.lineTo(13, 4); ctx.moveTo(0, 0); ctx.lineTo(2, 11); ctx.stroke();
}
function bois(ctx) {
  ctx.lineCap = "round";
  for (const [a, c] of [[-0.35, "#a0673a"], [0.1, "#8a5a2b"], [0.45, "#b07440"]]) {
    ctx.save(); ctx.rotate(a); ctx.strokeStyle = "#3b2412"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(15, 0); ctx.stroke();
    ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  }
}
function baies(ctx) {
  ctx.strokeStyle = "#5fd97a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, -4); ctx.stroke();
  ctx.fillStyle = "#5fd97a"; ctx.beginPath(); ctx.ellipse(6, -12, 6, 3, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#c026d3";
  for (const [x, y] of [[-6, 2], [5, 2], [0, 9], [-1, -3]]) { ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill(); }
}
function champignon(ctx) {
  ctx.fillStyle = "#f1f5f9"; ctx.fillRect(-4, -2, 8, 14);
  ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.ellipse(0, -2, 14, 10, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fff"; for (const [x, y] of [[-7, -6], [2, -9], [7, -5]]) { ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill(); }
}
function foyer(ctx, allume, t) {
  ctx.fillStyle = "#6b7280";
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 15, 8 + Math.sin(a) * 6, 5, 4, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8, 10); ctx.lineTo(8, 4); ctx.moveTo(8, 10); ctx.lineTo(-8, 4); ctx.stroke();
  if (!allume) return;
  ctx.shadowColor = "#ff9d2e"; ctx.shadowBlur = 18;
  for (const [c, h, w] of [["#ff5a1f", 26, 11], ["#ffd600", 16, 6]]) {
    const f = Math.sin(t * 9) * 2;
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-w, 6); ctx.quadraticCurveTo(-w, -h * 0.4, f, -h); ctx.quadraticCurveTo(w, -h * 0.4, w, 6); ctx.closePath(); ctx.fill();
  }
  ctx.shadowBlur = 0;
}
function paroi(ctx, peinte) {
  ctx.fillStyle = "#4b3a2e"; ctx.strokeStyle = "#7a6250"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-22, -20, 44, 40, 8); ctx.fill(); ctx.stroke();
  if (!peinte) { ctx.setLineDash([3, 4]); ctx.strokeStyle = "rgba(255,214,0,.45)"; ctx.beginPath(); ctx.roundRect(-15, -12, 30, 24, 5); ctx.stroke(); ctx.setLineDash([]); return; }
  // peinture : un animal au tracé simple, ocre et rouge, et une main
  ctx.strokeStyle = "#e0853a"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.ellipse(-2, -2, 11, 6, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-9, 3); ctx.lineTo(-10, 11); ctx.moveTo(5, 3); ctx.lineTo(6, 11); ctx.moveTo(9, -5); ctx.lineTo(15, -9); ctx.moveTo(15, -9); ctx.lineTo(16, -13); ctx.stroke();
  ctx.fillStyle = "#c2410c";
  ctx.beginPath(); ctx.arc(-15, -12, 3, 0, Math.PI * 2); ctx.fill();
}

export const createRenderer = createGridRenderer({
  hero, accent: "#e0853a",
  deco(ctx, { ch, used, t }) {
    if (ch === "f") return foyer(ctx, used, t);
    if (ch === "p") return paroi(ctx, used);
    const dessin = { s: silex, b: bois, v: baies, x: champignon }[ch];
    if (!dessin || used) return;
    ctx.translate(0, Math.sin(t * 2 + ch.charCodeAt(0)) * 1.2);
    dessin(ctx);
  },
  goal(ctx, t, cell, { glow, noGlow }) {
    // entrée de la grotte
    glow("rgba(224,133,58,.6)", 12);
    ctx.fillStyle = "#3b2a1e"; ctx.strokeStyle = "#e0853a"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-24, 22); ctx.quadraticCurveTo(-26, -24, 0, -24); ctx.quadraticCurveTo(26, -24, 24, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    noGlow();
    ctx.fillStyle = "#0b0a12"; ctx.beginPath(); ctx.moveTo(-12, 22); ctx.quadraticCurveTo(-12, -6, 0, -8); ctx.quadraticCurveTo(12, -6, 12, 22); ctx.closePath(); ctx.fill();
  },
  overlay(ctx, { view, cell }) {
    // ce qu'Oka porte
    const s = view.snap ?? { silex: 0, bois: 0, baies: 0 };
    const items = [["silex", silex], ["bois", bois], ["baies", baies]].filter(([k]) => s[k] > 0);
    ctx.save();
    items.forEach(([k, dessin], i) => {
      const x = cell * (0.45 + i * 1.05), y = cell * 0.45;
      ctx.save(); ctx.translate(x, y); ctx.scale(0.7, 0.7); dessin(ctx); ctx.restore();
      ctx.fillStyle = "#f1f5f9"; ctx.font = "bold 15px Outfit, system-ui, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      ctx.fillText(`× ${s[k]}`, x + 14, y + 2);
    });
    ctx.restore();
  },
});
