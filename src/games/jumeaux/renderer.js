// Dessin des jumeaux : plaques et portes de même couleur, arrivées « G », Ronney et Farah dessinés d'après view.snap.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";
import ami from "./ami.png"; // Farah (dessinée avec l'image « méchant » du dessin commun : voir overlay)

const COULEUR = { p: "#14cbca", q: "#ff9d2e", D: "#14cbca", E: "#ff9d2e" };
const west = (ang) => Math.abs((((ang % 360) + 360) % 360) - 180) < 45;

const positionsDeDepart = (level) => {
  const r = [{ x: level.start.x, y: level.start.y, ang: level.dir * 90 }, { x: 0, y: 0, ang: (level.params.direction === "ouest" ? 2 : 0) * 90 }];
  level.map.forEach((row, y) => [...row].forEach((c, x) => { if (c === "F") { r[1].x = x; r[1].y = y; } }));
  return r;
};

export const createRenderer = createGridRenderer({
  hero, villain: ami, villainChars: "", accent: "#14cbca", noHero: true,
  deco(ctx, { ch, cell, t, view, x, y, glow, noGlow }) {
    if (ch === "G") {
      glow("rgba(255,214,0,.7)", 10);
      ctx.strokeStyle = "#ffd600"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, cell * 0.2 + Math.sin(t * 3) * 1.5, 0, Math.PI * 2); ctx.stroke();
      noGlow();
    } else if (ch === "p" || ch === "q") {
      const agents = view.snap?.agents ?? [];
      const appuyee = agents.some((a) => Math.round(a.x) === x && Math.round(a.y) === y);
      glow(COULEUR[ch], appuyee ? 16 : 6);
      ctx.strokeStyle = COULEUR[ch]; ctx.fillStyle = appuyee ? COULEUR[ch] : `${COULEUR[ch]}22`; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, cell * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      noGlow();
    } else if (ch === "D" || ch === "E") {
      const ouverte = view.snap?.ouvertes?.[ch] ?? false;
      glow(COULEUR[ch], 8);
      ctx.strokeStyle = COULEUR[ch]; ctx.lineWidth = 3; ctx.lineCap = "round";
      ctx.globalAlpha = ouverte ? 0.3 : 1;
      for (const dx of ouverte ? [-cell * 0.3, cell * 0.3] : [-cell * 0.24, -cell * 0.08, cell * 0.08, cell * 0.24]) { ctx.beginPath(); ctx.moveTo(dx, -cell * (ouverte ? 0.12 : 0.34)); ctx.lineTo(dx, cell * (ouverte ? 0.12 : 0.34)); ctx.stroke(); }
      ctx.globalAlpha = 1; noGlow();
    }
  },
  overlay(ctx, { view, cell, level, figure, glow, noGlow }) {
    const actuel = view.snap?.agents ?? positionsDeDepart(level);
    const avant = view.prev?.agents ?? actuel;
    const p = view.snap && view.prev ? view.p : 1;
    ["hero", "villain"].forEach((qui, i) => {
      const a = actuel[i], b = avant[i] ?? a;
      const x = (b.x + (a.x - b.x) * p) * cell + cell / 2, y = (b.y + (a.y - b.y) * p) * cell + cell / 2;
      ctx.save(); ctx.shadowColor = i ? "rgba(255,157,46,.6)" : "rgba(20,203,202,.6)"; ctx.shadowBlur = 12;
      figure(qui, x, y + cell * 0.42 - cell * 0.42, cell * 1.15, west(a.ang));
      ctx.restore();
    });
  },
});
