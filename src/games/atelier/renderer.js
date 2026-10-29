// Dessin de l'atelier de Jim : vis desserrées, établi en engrenage, Buggster sur les courts-circuits.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";
import villain from "./villain.png";

function gear(ctx, r, color, t = 0) {
  ctx.save(); ctx.rotate(t);
  ctx.strokeStyle = color; ctx.lineWidth = 2.4;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-3, -r - 5, 6, 8);
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

export const createRenderer = createGridRenderer({
  hero, villain, villainChars: "x", accent: "#ff9d2e",
  deco(ctx, { ch, left, used, t, glow, noGlow }) {
    if (ch !== "*" && !used) return;
    ctx.lineJoin = "round";
    if (left) {
      glow("rgba(255,157,46,.7)", 10);
      ctx.strokeStyle = "#ff9d2e"; ctx.fillStyle = "rgba(255,157,46,.18)"; ctx.lineWidth = 2.4;
      ctx.rotate(Math.sin(t * 4) * 0.12);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      noGlow();
      ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.stroke();
    } else {
      ctx.strokeStyle = "#5fd97a"; ctx.lineWidth = 2.4; ctx.globalAlpha = 0.8;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12); }
      ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(-1, 4); ctx.lineTo(6, -4); ctx.stroke();
    }
  },
  goal(ctx, t, cell, { glow, noGlow }) {
    glow("rgba(255,214,0,.7)", 12);
    gear(ctx, cell * 0.24, "#ffd600", t * 0.8);
    noGlow();
  },
});
