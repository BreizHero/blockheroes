// Dessin du labyrinthe de John-Bot : sortie en portail, murs sombres.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";

export const createRenderer = createGridRenderer({
  hero, accent: "#38bdf8",
  goal(ctx, t, cell, { glow, noGlow }) {
    glow("rgba(255,214,0,.7)", 12);
    ctx.strokeStyle = "#ffd600"; ctx.lineWidth = 2.4;
    for (let i = 0; i < 3; i++) {
      ctx.globalAlpha = 0.9 - i * 0.25;
      ctx.beginPath(); ctx.arc(0, 0, cell * (0.12 + 0.1 * i) + Math.sin(t * 3 + i) * 1.5, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1; noGlow();
  },
});
