// Dessin commun des jeux sur grille avec un personnage de TecHeroes (style néon).
// Chaque jeu fournit un « thème » : images du héros et du méchant, couleur d'accent, et la façon de dessiner
// les cases spéciales. Le dessin ne connaît que le niveau et l'état affiché (view, voir animator.js).
//
// theme = {
//   hero: url de l'image du héros (debout, fond transparent),
//   villain: url de l'image du méchant (dessiné sur les cases « villainChars »), facultatif,
//   villainChars: caractères de la carte où apparaît le méchant (ex. "x"),
//   accent: couleur de la grille (ex. "#14cbca"),
//   void(ch): true pour une case sans sol (par défaut « # »),
//   noHero: vrai si le jeu dessine lui-même ses héros (overlay)
//   deco(ctx, info): dessine le contenu d'une case ; info = { ch, cell, t, left, used, level, x, y, view }
//                    (ctx est centré sur la case ; left : objectif encore présent ; used : action déjà faite)
//   goal(ctx, t, cell, { view, level, glow, noGlow }): dessine l'arrivée (ctx centré sur la case)
//   overlay(ctx, { view, t, cell, level, figure, glow, noGlow }): dessiné par-dessus tout (ctx en pixels du canevas) : un méchant qui
//                    bouge, d'après view.snap / view.prev / view.p (voir animator.js) ; figure("hero" | "villain", cx, cy, hauteur, flip)
// }

const loadImage = (url) => {
  if (!url || typeof Image === "undefined") return null;
  const img = new Image();
  img.src = url;
  return img;
};
const ready = (img) => img && img.complete && img.naturalWidth > 0;

export function createGridRenderer(theme) {
  const accent = theme.accent ?? "#14cbca";
  const isVoid = theme.void ?? ((ch) => ch === "#");
  const hero = loadImage(theme.hero);
  const villain = loadImage(theme.villain);

  return function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
    const ctx = canvas.getContext("2d");
    let level = null;

    function setLevel(l) {
      level = l;
      canvas.width = l.cols * cell * dpr;
      canvas.height = l.rows * cell * dpr;
      canvas.style.maxWidth = `${Math.round(l.cols * cell * 1.35)}px`;
    }

    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    };
    const glow = (color, blur) => { ctx.shadowColor = color; ctx.shadowBlur = blur; };
    const noGlow = () => { ctx.shadowBlur = 0; ctx.shadowColor = "transparent"; };

    // image debout posée sur le bas de la case, dépassant un peu vers le haut
    function drawFigure(img, cx, cy, hauteur, flip = false) {
      const w = (img.naturalWidth / img.naturalHeight) * hauteur;
      ctx.save();
      ctx.translate(cx, cy + cell * 0.42);
      if (flip) ctx.scale(-1, 1);
      ctx.drawImage(img, -w / 2, -hauteur, w, hauteur);
      ctx.restore();
    }

    function draw(view, t) {
      if (!level) return;
      const used = view.used ?? new Set();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, level.cols * cell, level.rows * cell);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);

      for (let y = 0; y < level.rows; y++) for (let x = 0; x < level.cols; x++) {
        const ch = level.map[y][x];
        if (isVoid(ch)) continue;
        roundRect(x * cell + 3, y * cell + 3, cell - 6, cell - 6, 12);
        ctx.fillStyle = "rgba(15,32,64,.85)"; ctx.fill();
        ctx.strokeStyle = accent; ctx.globalAlpha = 0.2; ctx.lineWidth = 1; ctx.stroke(); ctx.globalAlpha = 1;
      }
      roundRect(level.goal.x * cell + 3, level.goal.y * cell + 3, cell - 6, cell - 6, 12);
      ctx.fillStyle = `rgba(255,214,0,${0.08 + pulse * 0.06})`; ctx.fill();
      ctx.strokeStyle = `rgba(255,214,0,${0.35 + pulse * 0.3})`; ctx.lineWidth = 1.5; ctx.stroke();

      for (let y = 0; y < level.rows; y++) for (let x = 0; x < level.cols; x++) {
        const ch = level.map[y][x];
        const key = `${x},${y}`;
        const cx = x * cell + cell / 2, cy = y * cell + cell / 2;
        if (theme.villainChars?.includes(ch)) {
          if (ready(villain)) {
            glow("rgba(255,107,107,.55)", 12);
            drawFigure(villain, cx, cy, cell * 1.12);
            noGlow();
          } else { ctx.fillStyle = "#ff6b6b"; ctx.fillRect(cx - 8, cy - 8, 16, 16); }
          continue;
        }
        if (!theme.deco) continue;
        ctx.save(); ctx.translate(cx, cy);
        theme.deco(ctx, { ch, cell, t, left: view.targets.has(key), used: used.has(key), level, x, y, view, glow, noGlow });
        ctx.restore();
      }
      if (theme.goal) { ctx.save(); ctx.translate(level.goal.x * cell + cell / 2, level.goal.y * cell + cell / 2); theme.goal(ctx, t, cell, { glow, noGlow, view, level }); ctx.restore(); }
      if (!theme.noHero) drawHero(view, t);
      theme.overlay?.(ctx, { view, t, cell, level, figure: (who, cx, cy, hauteur, flip) => { const img = who === "hero" ? hero : villain; if (ready(img)) drawFigure(img, cx, cy, hauteur, flip); }, glow, noGlow });
    }

    function drawHero(view, t) {
      const cx = view.x * cell + cell / 2, cy = view.y * cell + cell / 2;
      const bad = view.flash > 0;
      // case du héros et flèche de direction (utile pour se repérer quand il tourne)
      glow(bad ? "rgba(255,107,107,.5)" : accent, 16);
      roundRect(view.x * cell + 3, view.y * cell + 3, cell - 6, cell - 6, 12);
      ctx.fillStyle = bad ? "rgba(255,107,107,.2)" : "rgba(20,203,202,.15)"; ctx.fill();
      noGlow();
      ctx.strokeStyle = bad ? "rgba(255,107,107,.85)" : accent; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate((view.ang * Math.PI) / 180);
      ctx.fillStyle = bad ? "#ff6b6b" : "#ffcb2e";
      ctx.beginPath(); ctx.moveTo(cell * 0.41, 0); ctx.lineTo(cell * 0.3, -cell * 0.09); ctx.lineTo(cell * 0.3, cell * 0.09); ctx.closePath(); ctx.fill();
      ctx.restore();

      const west = Math.abs((((view.ang % 360) + 360) % 360) - 180) < 45;
      const bump = Math.cos((view.ang * Math.PI) / 180) * view.bump * 14;
      const bumpY = Math.sin((view.ang * Math.PI) / 180) * view.bump * 14;
      const hop = view.walk ? Math.abs(Math.sin(view.walk * 14)) * 3 : 0;
      if (ready(hero)) {
        glow("rgba(20,203,202,.5)", 10);
        drawFigure(hero, cx + bump, cy + bumpY - hop, cell * 1.2, west);
        noGlow();
      } else { ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(cx, cy, cell * 0.25, 0, Math.PI * 2); ctx.fill(); }

      if (view.effect?.kind === "action") {
        const p = view.effect.p;
        ctx.strokeStyle = `rgba(255,203,46,${1 - p})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, cell * (0.25 + p * 0.3), 0, Math.PI * 2); ctx.stroke();
      }
      if (view.done) {
        ctx.fillStyle = "#ffcb2e";
        glow("rgba(255,203,46,.8)", 8);
        for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32, 2.6, 0, Math.PI * 2); ctx.fill(); }
        noGlow();
      }
    }

    return { setLevel, draw };
  };
}
