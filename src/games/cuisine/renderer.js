// Dessin de la cuisine de Goki : bons aliments (pomme) à prendre, malbouffe (sucrerie) à laisser, table à l'arrivée.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";

export const createRenderer = createGridRenderer({
  hero, accent: "#5fd97a",
  deco(ctx, { ch, left, used, t, glow, noGlow }) {
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    if (ch === "*" && (left || used)) {
      if (used) { ctx.globalAlpha = 0.25; }
      glow("rgba(95,217,122,.7)", 10);
      ctx.strokeStyle = "#5fd97a"; ctx.fillStyle = "rgba(95,217,122,.18)"; ctx.lineWidth = 2.4;
      const bob = left ? Math.sin(t * 3) * 1.5 : 0;
      ctx.beginPath(); ctx.arc(0, 3 + bob, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      noGlow();
      ctx.beginPath(); ctx.moveTo(0, -8 + bob); ctx.lineTo(2, -15 + bob); ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (ch === "x") {
      glow("rgba(251,113,133,.6)", 8);
      ctx.strokeStyle = "#fb7185"; ctx.fillStyle = "rgba(251,113,133,.16)"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-12, -7); ctx.lineTo(12, -7); ctx.lineTo(8, 11); ctx.lineTo(-8, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
      noGlow();
      ctx.beginPath(); ctx.moveTo(-8, 2); ctx.lineTo(8, 2); ctx.stroke();
    }
  },
  goal(ctx, t, cell, { glow, noGlow }) {
    glow("rgba(255,214,0,.7)", 12);
    ctx.strokeStyle = "#ffd600"; ctx.lineWidth = 2.6; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.ellipse(0, 4, 17, 8, 0, 0, Math.PI * 2); ctx.moveTo(-9, -6); ctx.lineTo(-9, -12); ctx.moveTo(0, -8); ctx.lineTo(0, -14); ctx.moveTo(9, -6); ctx.lineTo(9, -12); ctx.stroke();
    noGlow();
  },
});
