// Dessin du coffre aux chiffres : chiffres à noter, coffre qui affiche « total / code », 404-Evil Hacker sur les pare-feux.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";
import villain from "./villain.png";

export const createRenderer = createGridRenderer({
  hero, villain, villainChars: "x", accent: "#5b8cff",
  deco(ctx, { ch, used, t, glow, noGlow }) {
    if (!/^[1-9]$/.test(ch)) return;
    ctx.font = "bold 26px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    if (used) { ctx.fillStyle = "rgba(95,217,122,.45)"; ctx.fillText(ch, 0, 0); return; }
    glow("rgba(56,232,255,.7)", 10);
    ctx.fillStyle = "#38e8ff"; ctx.fillText(ch, 0, Math.sin(t * 3 + Number(ch)) * 1.5);
    noGlow();
  },
  goal(ctx, t, cell, { glow, noGlow, view, level }) {
    glow("rgba(255,214,0,.7)", 12);
    ctx.strokeStyle = "#ffd600"; ctx.lineWidth = 2.4; ctx.lineJoin = "round";
    ctx.strokeRect(-17, -13, 34, 26);
    noGlow();
    const total = view?.total ?? 0, code = level.params.code;
    ctx.fillStyle = total === code ? "#5fd97a" : "#ffd600";
    ctx.font = "bold 14px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(`${total}/${code}`, 0, 0);
  },
});
