// Dessin de la course contre Atalanta : stade en grille, ronde d'Atalanta numérotée (le temps), Atalanta qui glisse d'une case à l'autre.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";
import villain from "./villain.png";

export const createRenderer = createGridRenderer({
  hero, villain, villainChars: "", accent: "#ff9d2e",
  goal(ctx, t, cell, { glow, noGlow }) {
    glow("rgba(255,214,0,.7)", 12);
    ctx.strokeStyle = "#ffd600"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, cell * 0.22, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2 + t * 0.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * cell * 0.22, Math.sin(a) * cell * 0.22); ctx.stroke(); }
    noGlow();
  },
  overlay(ctx, { view, t, cell, level, figure, glow, noGlow }) {
    const ronde = level.params.ronde.map((c) => c.split(",").map(Number));
    // la ronde : le numéro de chaque instant sur sa case (le premier tour seulement), pour planifier ses pas
    ctx.save();
    ctx.font = `bold ${Math.round(cell * 0.2)}px Outfit, system-ui, sans-serif`; ctx.textBaseline = "top"; ctx.fillStyle = "rgba(255,107,107,.85)";
    const parCase = new Map();
    ronde.slice(0, Math.min(ronde.length, 8)).forEach(([x, y], i) => { const k = `${x},${y}`; parCase.set(k, [...(parCase.get(k) ?? []), i]); });
    for (const [k, temps] of parCase) {
      const [x, y] = k.split(",").map(Number);
      ctx.strokeStyle = "rgba(255,107,107,.45)"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.strokeRect(x * cell + 5, y * cell + 5, cell - 10, cell - 10); ctx.setLineDash([]);
      ctx.fillText(temps.join("·"), x * cell + 8, y * cell + 7);
    }
    ctx.restore();
    // Atalanta : glisse de sa case précédente à sa case actuelle pendant le pas
    const pos = view.snap?.pos ?? { x: ronde[0][0], y: ronde[0][1] };
    const avant = view.prev?.pos ?? pos;
    const p = view.snap && view.prev ? view.p : 1;
    const x = (avant.x + (pos.x - avant.x) * p) * cell + cell / 2, y = (avant.y + (pos.y - avant.y) * p) * cell + cell / 2;
    ctx.save(); ctx.shadowColor = "rgba(255,107,107,.6)"; ctx.shadowBlur = 14;
    figure("villain", x, y, cell * 1.1, pos.x < avant.x);
    ctx.restore();
  },
});
