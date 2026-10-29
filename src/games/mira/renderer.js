// Dessin de l'atelier de Mira : modèle en pointillés, cases peintes qui s'allument, crayon à l'arrivée.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";
import villain from "./villain.png";

export const createRenderer = createGridRenderer({
  hero, villain, villainChars: "x", accent: "#ffcb2e",
  deco(ctx, { ch, left, used, cell, t, glow, noGlow }) {
    const s = cell / 2 - 9;
    if (left) {
      ctx.setLineDash([5, 5]); ctx.lineDashOffset = -t * 8;
      ctx.strokeStyle = "rgba(255,203,46,.85)"; ctx.lineWidth = 2;
      ctx.strokeRect(-s, -s, s * 2, s * 2);
      ctx.setLineDash([]);
    } else if (used) {
      glow("rgba(244,114,182,.7)", 12);
      ctx.fillStyle = "rgba(244,114,182,.55)"; ctx.fillRect(-s, -s, s * 2, s * 2);
      noGlow();
    }
  },
  goal(ctx, t, cell, { glow, noGlow }) {
    glow("rgba(255,214,0,.7)", 12);
    ctx.strokeStyle = "#ffd600"; ctx.lineWidth = 2.6; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(-12, 12); ctx.lineTo(-8, 4); ctx.lineTo(8, -12); ctx.lineTo(12, -8); ctx.lineTo(-4, 8); ctx.closePath(); ctx.stroke();
    noGlow();
  },
});
