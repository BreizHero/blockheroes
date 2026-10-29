// Dessin du détecteur : chaque case est un message avec ses signes (« ? » sans source, flèche très partagé).
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";
import villain from "./villain.png";

export const createRenderer = createGridRenderer({
  hero, villain, villainChars: "x", accent: "#f472b6",
  deco(ctx, { ch, left, used, level, t, cell, glow, noGlow }) {
    if (!".sv*".includes(ch)) return;
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    const flagged = used;
    ctx.strokeStyle = flagged ? "rgba(95,217,122,.7)" : "rgba(200,230,255,.55)"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect?.(-15, -16, 30, 22, 5) ?? ctx.rect(-15, -16, 30, 22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-5, 6); ctx.lineTo(-9, 12); ctx.lineTo(1, 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-9, -9); ctx.lineTo(9, -9); ctx.moveTo(-9, -3); ctx.lineTo(4, -3); ctx.stroke();
    if ("s*".includes(ch)) { // sans source : point d'interrogation
      glow("rgba(255,203,46,.6)", 6); ctx.fillStyle = "#ffcb2e"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.fillText("?", -17, 17); noGlow();
    }
    if ("v*".includes(ch)) { // très partagé : flèche qui monte
      glow("rgba(56,232,255,.6)", 6); ctx.strokeStyle = "#38e8ff"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(15, 17); ctx.lineTo(15, 8); ctx.moveTo(11, 12); ctx.lineTo(15, 8); ctx.lineTo(19, 12); ctx.stroke(); noGlow();
    }
    if (flagged) { ctx.strokeStyle = "#5fd97a"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(-1, -2); ctx.lineTo(8, -14); ctx.stroke(); }
    else if (left) { ctx.fillStyle = `rgba(255,107,107,${0.12 + 0.08 * Math.sin(t * 5)})`; ctx.fillRect(-15, -16, 30, 22); }
  },
  goal(ctx, t, cell, { glow, noGlow }) {
    glow("rgba(255,214,0,.7)", 12);
    ctx.strokeStyle = "#ffd600"; ctx.lineWidth = 2.6; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(-13, 14); ctx.lineTo(-13, -14); ctx.lineTo(10, -8); ctx.lineTo(-13, -2); ctx.stroke();
    noGlow();
  },
});
