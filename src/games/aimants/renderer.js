// Dessin du robot aimanté : objets (clous et trombones attirés ; canette, bois, bouchon non), aimants posés avec leur pôle,
// et le pôle avant de l'aimant de Ferro. Les aimants posés suivent l'état du jeu (view.snap) : un aimant repoussé disparaît.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import { paquet, LANGUE_PAR_DEFAUT } from "../../platform/i18n.js";
import { PAQUETS } from "../../langues/index.js";
import hero from "./hero.svg";

const NORD = "#ff5a5a", SUD = "#4d8dff";
const lettre = (p) => ({ ...PAQUETS[LANGUE_PAR_DEFAUT].jeux.aimants.poles, ...paquet()?.jeux?.aimants?.poles })[p];

function clou(ctx) {
  ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-14, 10); ctx.lineTo(12, -8); ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(10, -12); ctx.lineTo(16, -4); ctx.stroke();
}
function trombone(ctx) {
  ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.4; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(-6, 12); ctx.lineTo(-6, -10); ctx.arc(0, -10, 6, Math.PI, 0); ctx.lineTo(6, 8); ctx.arc(2, 8, 4, 0, Math.PI); ctx.lineTo(-2, -6); ctx.stroke();
}
function canette(ctx) {
  ctx.fillStyle = "#94a3b833"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-9, -15, 18, 30, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#38e8ff"; ctx.fillRect(-9, -4, 18, 7);
}
function bois(ctx) {
  ctx.fillStyle = "#a0673a"; ctx.strokeStyle = "#5b3418"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-15, -7, 30, 14, 5); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(15, 0, 3, 7, 0, 0, Math.PI * 2); ctx.stroke();
}
function bouchon(ctx) {
  ctx.fillStyle = "#5fd97a55"; ctx.strokeStyle = "#5fd97a"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.roundRect(-11, -8, 22, 16, 4); ctx.fill(); ctx.stroke();
  for (let x = -7; x <= 7; x += 4.6) { ctx.beginPath(); ctx.moveTo(x, -8); ctx.lineTo(x, 8); ctx.stroke(); }
}
const OBJETS = { c: clou, t: trombone, o: canette, w: bois, p: bouchon };

/** Aimant posé : la face tournée vers le chemin porte la couleur et la lettre de son pôle. */
function aimantPose(ctx, p, t) {
  const face = p === "N" ? NORD : SUD, dos = p === "N" ? SUD : NORD;
  ctx.save(); ctx.translate(0, Math.sin(t * 3) * 1.2);
  ctx.shadowColor = face; ctx.shadowBlur = 12;
  ctx.fillStyle = face; ctx.beginPath(); ctx.roundRect(-20, -12, 20, 24, [6, 0, 0, 6]); ctx.fill();
  ctx.fillStyle = dos; ctx.beginPath(); ctx.roundRect(0, -12, 20, 24, [0, 6, 6, 0]); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#fff"; ctx.font = "bold 15px Outfit, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(lettre(p), -10, 1);
  ctx.restore();
}

export const createRenderer = createGridRenderer({
  hero, accent: "#4d8dff",
  deco(ctx, { ch, used, t }) {
    const dessin = OBJETS[ch];
    if (!dessin) return;
    ctx.globalAlpha = used ? 0.18 : 1;
    ctx.translate(0, used ? 0 : Math.sin(t * 2 + ch.charCodeAt(0)) * 1.2);
    dessin(ctx);
    ctx.globalAlpha = 1;
  },
  goal(ctx, t, cell, { glow, noGlow }) {
    // borne de recharge
    glow("rgba(95,217,122,.7)", 12);
    ctx.strokeStyle = "#5fd97a"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(-14, -20, 28, 40, 6); ctx.stroke();
    ctx.fillStyle = "#5fd97a";
    ctx.beginPath(); ctx.moveTo(3, -14); ctx.lineTo(-6, 2); ctx.lineTo(1, 2); ctx.lineTo(-3, 14); ctx.lineTo(7, -3); ctx.lineTo(0, -3); ctx.closePath(); ctx.fill();
    noGlow();
  },
  overlay(ctx, { view, t, cell, level }) {
    // aimants encore posés (d'après l'état du jeu), puis le pôle avant de l'aimant de Ferro
    const poses = view.snap ? new Set(view.snap.aimants) : null;
    level.map.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch !== "n" && ch !== "s") return;
      if (poses && !poses.has(`${x},${y}`)) return;
      ctx.save(); ctx.translate(x * cell + cell / 2, y * cell + cell / 2);
      aimantPose(ctx, ch === "n" ? "N" : "S", t);
      ctx.restore();
    }));
    const p = view.snap?.pole ?? "N";
    const a = (view.ang * Math.PI) / 180;
    const cx = view.x * cell + cell / 2 + Math.cos(a) * cell * 0.36, cy = view.y * cell + cell / 2 + Math.sin(a) * cell * 0.36 - cell * 0.38;
    ctx.save();
    ctx.shadowColor = p === "N" ? NORD : SUD; ctx.shadowBlur = 10;
    ctx.fillStyle = p === "N" ? NORD : SUD;
    ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff"; ctx.font = "bold 13px Outfit, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(lettre(p), cx, cy + 1);
    ctx.restore();
  },
});
