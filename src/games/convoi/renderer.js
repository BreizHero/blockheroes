// Dessin du convoi : amis à rejoindre, refuge, Lord Me First sur ses barricades.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";
import villain from "./villain.png";

export const createRenderer = createGridRenderer({
  hero, villain, villainChars: "x", accent: "#14cbca",
  deco(ctx, { ch, left, used, t, glow, noGlow }) {
    if (ch !== "*") return;
    ctx.lineCap = "round";
    const color = left ? "#ffcb2e" : "#5fd97a";
    glow(left ? "rgba(255,203,46,.7)" : "rgba(95,217,122,.6)", 10);
    ctx.strokeStyle = color; ctx.fillStyle = left ? "rgba(255,203,46,.16)" : "rgba(95,217,122,.16)"; ctx.lineWidth = 2.4;
    const bob = left ? Math.sin(t * 5) * 2 : 0;
    ctx.beginPath(); ctx.arc(0, -9 + bob, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -3 + bob); ctx.lineTo(0, 8); ctx.moveTo(-8, 1 + bob); ctx.lineTo(8, 1 + bob); ctx.moveTo(0, 8); ctx.lineTo(-6, 16); ctx.moveTo(0, 8); ctx.lineTo(6, 16); ctx.stroke();
    noGlow();
    if (left) { ctx.fillStyle = color; ctx.font = "bold 13px sans-serif"; ctx.fillText("!", 10, -14 + bob); }
  },
  goal(ctx, t, cell, { glow, noGlow }) {
    glow("rgba(255,214,0,.7)", 12);
    ctx.strokeStyle = "#ffd600"; ctx.lineWidth = 2.6; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(-15, 4); ctx.lineTo(0, -13); ctx.lineTo(15, 4); ctx.moveTo(-11, 2); ctx.lineTo(-11, 15); ctx.lineTo(11, 15); ctx.lineTo(11, 2); ctx.stroke();
    ctx.strokeRect(-3, 6, 6, 9);
    noGlow();
  },
});
