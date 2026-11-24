// Dessin du donjon de Tilo : dalles, coffres (ouverts ou fermés), portes (la serrure, puis la porte ouverte),
// monstres de mousse (ils s'effacent quand Tilo les touche), levier, grilles (levées d'après view.snap), le portail de sortie
// et les clés que Tilo porte. Univers et dessins originaux de BlockHeroes.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.svg";

function coffre(ctx, ouvert, t) {
  ctx.lineWidth = 2.4; ctx.strokeStyle = "#0b1f4a";
  if (ouvert) {
    ctx.fillStyle = "#6b3f1d"; ctx.beginPath(); ctx.roundRect(-15, -16, 30, 10, 3); ctx.fill(); ctx.stroke();
    ctx.shadowColor = "#ffd600"; ctx.shadowBlur = 14 + Math.sin(t * 4) * 4;
    ctx.fillStyle = "#ffe680"; ctx.fillRect(-12, -6, 24, 4); ctx.shadowBlur = 0;
  }
  ctx.fillStyle = "#8a5a2b"; ctx.beginPath(); ctx.roundRect(-15, -4, 30, 18, 3); ctx.fill(); ctx.stroke();
  if (!ouvert) { ctx.fillStyle = "#a0673a"; ctx.beginPath(); ctx.roundRect(-15, -14, 30, 12, [7, 7, 0, 0]); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = "#ffcb2e"; ctx.fillRect(-15, 2, 30, 3); ctx.fillRect(-3, -2, 6, 8);
}
function cle(ctx) {
  ctx.strokeStyle = "#0b1f4a"; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(12, 0); ctx.moveTo(8, 0); ctx.lineTo(8, 5); ctx.moveTo(12, 0); ctx.lineTo(12, 5); ctx.stroke();
  ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 3; ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-7, 0, 5, 0, Math.PI * 2); ctx.strokeStyle = "#0b1f4a"; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 3; ctx.stroke();
}
function porte(ctx, ouverte) {
  ctx.fillStyle = "#3a4a6b"; ctx.fillRect(-26, -26, 52, 52);
  ctx.fillStyle = ouverte ? "#0b1530" : "#7a4a24"; ctx.strokeStyle = "#0b1f4a"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-18, 26); ctx.lineTo(-18, -8); ctx.quadraticCurveTo(0, -28, 18, -8); ctx.lineTo(18, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (ouverte) return;
  ctx.strokeStyle = "#5b3a1a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-6, -14); ctx.lineTo(-6, 26); ctx.moveTo(6, -14); ctx.lineTo(6, 26); ctx.stroke();
  ctx.fillStyle = "#ffcb2e"; ctx.beginPath(); ctx.arc(0, 6, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#0b1f4a"; ctx.beginPath(); ctx.arc(0, 5, 1.8, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-1, 5, 2, 5);
}
function monstre(ctx, t) {
  // une boule de mousse grognonne, aux yeux rouges
  const s = 1 + Math.sin(t * 3) * 0.05;
  ctx.scale(s, 1 / s);
  ctx.fillStyle = "#4f8a3c"; ctx.strokeStyle = "#0b1f4a"; ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI, r = i % 2 ? 19 : 16; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r + 6); }
  ctx.lineTo(18, 16); ctx.lineTo(-18, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ff4d4d"; for (const x of [-6, 6]) { ctx.beginPath(); ctx.arc(x, 2, 3.2, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = "#0b1f4a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(-3, -1); ctx.moveTo(10, -4); ctx.lineTo(3, -1); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(-5, 10); ctx.lineTo(-3, 6); ctx.lineTo(-1, 10); ctx.moveTo(1, 10); ctx.lineTo(3, 6); ctx.lineTo(5, 10); ctx.fill();
}
function levier(ctx, actif) {
  ctx.fillStyle = "#4b5563"; ctx.strokeStyle = "#0b1f4a"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.roundRect(-14, 6, 28, 10, 3); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(0, 8); ctx.rotate(actif ? 0.7 : -0.7);
  ctx.strokeStyle = "#0b1f4a"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -20); ctx.stroke();
  ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = actif ? "#5fd97a" : "#ff6b6b"; ctx.beginPath(); ctx.arc(0, -21, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function grille(ctx, levee) {
  ctx.strokeStyle = "#0b1f4a"; ctx.lineWidth = 5;
  const h = levee ? 8 : 48;
  ctx.beginPath(); for (const x of [-18, -9, 0, 9, 18]) { ctx.moveTo(x, -24); ctx.lineTo(x, -24 + h); } ctx.moveTo(-22, -24 + h); ctx.lineTo(22, -24 + h); ctx.stroke();
  ctx.strokeStyle = "#9aa7bd"; ctx.lineWidth = 2.6; ctx.stroke();
}

export const createRenderer = createGridRenderer({
  hero, accent: "#5fd97a",
  deco(ctx, { ch, used, t, view }) {
    if (ch === "c") return coffre(ctx, used, t);
    if (ch === "D") return porte(ctx, used);
    if (ch === "i") return levier(ctx, used);
    if (ch === "g") return grille(ctx, view.snap?.levier);
    if (ch === "m" && !used) return monstre(ctx, t);
  },
  goal(ctx, t, cell, { glow, noGlow }) {
    // portail de sortie : un anneau de pierre où tourne une lumière
    glow("rgba(95,217,122,.7)", 16);
    ctx.strokeStyle = "#9aa7bd"; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 18, 24, 0, 0, Math.PI * 2); ctx.stroke();
    noGlow();
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 15, 21, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = "#123a2a"; ctx.fillRect(-16, -22, 32, 44);
    ctx.strokeStyle = "rgba(95,217,122,.8)"; ctx.lineWidth = 2.4;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, 0, 5 + i * 6, t * 2 + i, t * 2 + i + 3.5); ctx.stroke(); }
    ctx.restore();
  },
  overlay(ctx, { view, cell }) {
    // les clés que Tilo porte
    const n = view.snap?.cles ?? 0;
    for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(cell * (0.4 + i * 0.5), cell * 0.4); ctx.scale(0.8, 0.8); cle(ctx); ctx.restore(); }
  },
});
