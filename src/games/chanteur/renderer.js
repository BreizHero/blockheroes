// Dessin du robot chanteur : scène éclairée avec Divi qui guette, cases dorées, et la mélodie à jouer en pastilles
// (pleine si la note est bonne, barrée si c'est une fausse note). Les sons joués viennent de view.snap.jouees.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import hero from "./hero.png";
import villain from "./villain.png";

const COULEURS = { do: "#ff6b6b", re: "#ff9f43", mi: "#ffcb2e", fa: "#5fd97a", sol: "#38bdf8", la: "#818cf8", si: "#c084fc", do2: "#f472b6" };
const couleur = (son) => COULEURS[son] ?? "#f1f5f9";

function croche(ctx, x, y, taille, c) {
  ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineWidth = Math.max(1.5, taille * 0.12);
  ctx.beginPath(); ctx.ellipse(x, y, taille * 0.32, taille * 0.24, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + taille * 0.28, y - taille * 0.06); ctx.lineTo(x + taille * 0.28, y - taille * 0.85); ctx.lineTo(x + taille * 0.62, y - taille * 0.6); ctx.stroke();
}

export const createRenderer = createGridRenderer({
  hero, villain, villainChars: "", accent: "#a78bfa",
  deco(ctx, { ch, cell, t, glow, noGlow }) {
    if (ch !== "o") return;
    glow("rgba(255,203,46,.7)", 10);
    ctx.fillStyle = "rgba(255,203,46,.16)"; ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, cell * 0.28 + Math.sin(t * 3) * 1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    noGlow();
  },
  goal(ctx, t, cell, { glow, noGlow }) { // projecteur de la scène
    glow("rgba(255,214,0,.7)", 14);
    ctx.strokeStyle = "#ffd600"; ctx.lineWidth = 2.4;
    for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.85 - i * 0.25; ctx.beginPath(); ctx.arc(0, 0, cell * (0.12 + 0.1 * i) + Math.sin(t * 3 + i) * 1.5, 0, Math.PI * 2); ctx.stroke(); }
    ctx.globalAlpha = 1; noGlow();
  },
  overlay(ctx, { view, t, cell, level, figure }) {
    const g = level.goal;
    // Divi sur la scène (elle copie les voix)
    ctx.save(); ctx.shadowColor = "rgba(255,107,107,.55)"; ctx.shadowBlur = 12;
    figure("villain", g.x * cell + cell / 2, g.y * cell + cell / 2 - cell * 0.1, cell * 1.05, true);
    ctx.restore();
    // la mélodie à jouer
    const sons = level.params.sons ?? [];
    const jouees = view.snap?.jouees ?? [];
    const taille = Math.min(cell * 0.42, (level.cols * cell - cell * 0.5) / Math.max(sons.length, 1));
    sons.forEach((son, i) => {
      const x = cell * 0.3 + taille * (i + 0.5), y = cell * 0.3;
      const fait = i < jouees.length, bon = fait && jouees[i] === son;
      ctx.save();
      ctx.globalAlpha = fait ? 1 : 0.45;
      if (son.startsWith("*")) { ctx.strokeStyle = ctx.fillStyle = "#f1f5f9"; ctx.lineWidth = 2; ctx.strokeRect(x - taille * 0.28, y - taille * 0.28, taille * 0.56, taille * 0.56); if (bon) ctx.fillRect(x - taille * 0.28, y - taille * 0.28, taille * 0.56, taille * 0.56); }
      else croche(ctx, x - taille * 0.1, y + taille * 0.1, taille, bon || !fait ? couleur(son) : "#ff6b6b");
      if (fait && !bon) { ctx.strokeStyle = "#ff6b6b"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - taille * 0.3, y - taille * 0.3); ctx.lineTo(x + taille * 0.3, y + taille * 0.3); ctx.moveTo(x + taille * 0.3, y - taille * 0.3); ctx.lineTo(x - taille * 0.3, y + taille * 0.3); ctx.stroke(); }
      ctx.restore();
    });
    // note qui s'envole au moment où John-Bot joue
    if (view.effect?.kind === "son") {
      const e = view.effect.p, jouee = view.effect.note;
      ctx.save(); ctx.globalAlpha = Math.sin(e * Math.PI);
      croche(ctx, view.x * cell + cell * 0.75, view.y * cell + cell * 0.2 - e * cell * 0.4, cell * 0.5, jouee ? couleur(jouee) : "#f1f5f9");
      ctx.restore();
    }
  },
});
