// Dessin du monde du dragon sur un <canvas> (style néon). Dessin original : un petit dragon orange vu de dessus.

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  let level = null;

  function setLevel(l) {
    level = l;
    canvas.width = l.cols * cell * dpr;
    canvas.height = l.rows * cell * dpr;
    canvas.style.maxWidth = `${Math.round(l.cols * cell * 1.35)}px`;
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  const glow = (color, blur) => { ctx.shadowColor = color; ctx.shadowBlur = blur; };
  const noGlow = () => { ctx.shadowBlur = 0; ctx.shadowColor = "transparent"; };

  function draw(view, t) {
    if (!level) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, level.cols * cell, level.rows * cell);

    for (let y = 0; y < level.rows; y++) for (let x = 0; x < level.cols; x++) {
      const ch = level.map[y][x];
      if (ch === "#") { drawMountain(x * cell + cell / 2, y * cell + cell / 2, (x * 7 + y * 13) % 3); continue; }
      roundRect(x * cell + 3, y * cell + 3, cell - 6, cell - 6, 12);
      ctx.fillStyle = "rgba(16,44,58,.85)"; ctx.fill();
      ctx.strokeStyle = "rgba(122,243,241,.16)"; ctx.lineWidth = 1; ctx.stroke();
    }

    const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
    roundRect(level.goal.x * cell + 3, level.goal.y * cell + 3, cell - 6, cell - 6, 12);
    ctx.fillStyle = `rgba(255,214,0,${0.08 + pulse * 0.06})`; ctx.fill();
    ctx.strokeStyle = `rgba(255,214,0,${0.35 + pulse * 0.3})`; ctx.lineWidth = 1.5; ctx.stroke();
    drawNest(level.goal.x * cell + cell / 2, level.goal.y * cell + cell / 2);

    for (const k of level.targets) {
      const [x, y] = k.split(",").map(Number);
      drawLantern(x * cell + cell / 2, y * cell + cell / 2, !view.targets.has(k), t);
    }

    const bad = view.flash > 0;
    glow("rgba(255,138,42,.45)", 18);
    roundRect(view.x * cell + 3, view.y * cell + 3, cell - 6, cell - 6, 12);
    ctx.fillStyle = bad ? "rgba(255,107,107,.2)" : "rgba(255,138,42,.14)"; ctx.fill();
    noGlow();
    ctx.strokeStyle = bad ? "rgba(255,107,107,.8)" : "rgba(255,170,90,.6)"; ctx.lineWidth = 1.5; ctx.stroke();

    drawDragon(view, t);
  }

  function drawMountain(cx, cy, variant) {
    ctx.save(); ctx.translate(cx, cy);
    const s = 0.8 + variant * 0.1;
    ctx.fillStyle = "rgba(38,62,84,.75)";
    ctx.beginPath(); ctx.moveTo(-22 * s, 16); ctx.lineTo(-4 * s, -16 * s); ctx.lineTo(14 * s, 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(52,80,104,.75)";
    ctx.beginPath(); ctx.moveTo(-4 * s, 16); ctx.lineTo(10 * s, -8 * s); ctx.lineTo(24 * s, 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(214,250,255,.55)";
    ctx.beginPath(); ctx.moveTo(-4 * s, -16 * s); ctx.lineTo(-9 * s, -7 * s); ctx.lineTo(0, -7 * s); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawNest(cx, cy) {
    ctx.save(); ctx.translate(cx, cy);
    ctx.strokeStyle = "#b9773a"; ctx.lineWidth = 3; ctx.lineCap = "round";
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(0, 0, 17, a, a + 0.9); ctx.stroke();
    }
    ctx.fillStyle = "#3a2410"; ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
    glow("rgba(255,203,46,.7)", 10);
    ctx.fillStyle = "#ffcb2e"; ctx.beginPath(); ctx.ellipse(-3, 1, 5, 6.5, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffe28b"; ctx.beginPath(); ctx.ellipse(4, -1, 4.5, 6, 0.3, 0, Math.PI * 2); ctx.fill();
    noGlow();
    ctx.restore();
  }

  function drawLantern(cx, cy, lit, t) {
    ctx.save(); ctx.translate(cx, cy);
    ctx.strokeStyle = "#5c7a90"; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(0, 8); ctx.stroke();
    if (lit) glow("rgba(255,180,60,.95)", 26);
    roundRect(-10, -14, 20, 24, 5);
    ctx.fillStyle = lit ? "rgba(255,190,70,.9)" : "#0b1a2c"; ctx.fill();
    noGlow();
    ctx.strokeStyle = lit ? "#ffe28b" : "#34e7e4"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = lit ? "#ffe28b" : "#34e7e4";
    ctx.fillRect(-7, -19, 14, 4);
    if (lit) {
      const f = 1 + Math.sin(t * 14) * 0.12;
      ctx.fillStyle = "#fff4c2";
      ctx.beginPath(); ctx.ellipse(0, -1, 3.5 * f, 6 * f, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = "rgba(52,231,228,.5)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-5, -2); ctx.lineTo(5, -2); ctx.stroke();
    }
    ctx.restore();
  }

  function drawDragon(view, t) {
    const cx = view.x * cell + cell / 2, cy = view.y * cell + cell / 2;
    const line = view.flash > 0 ? "#ff6b6b" : "#7a2e0b";
    const flap = 0.78 + 0.22 * Math.sin(t * 9 + view.walk * 20);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((view.ang * Math.PI) / 180);
    ctx.translate(view.bump * 14, 0);
    ctx.lineJoin = "round"; ctx.lineCap = "round";

    // souffle de feu ou petite fumée
    if (view.effect?.kind === "action") {
      const p = view.effect.p, len = 18 + cell * 0.75 * Math.min(1, p * 1.6);
      const g = ctx.createLinearGradient(24, 0, 24 + len, 0);
      g.addColorStop(0, "rgba(255,244,194,.95)"); g.addColorStop(0.4, "rgba(255,170,50,.9)"); g.addColorStop(1, "rgba(255,90,40,0)");
      glow("rgba(255,150,40,.9)", 18);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(24, -3); ctx.quadraticCurveTo(24 + len * 0.6, -14, 24 + len, -4 + Math.sin(t * 30) * 3);
      ctx.quadraticCurveTo(24 + len * 0.6, 14, 24, 3); ctx.closePath(); ctx.fill();
      noGlow();
    } else if (view.effect?.kind === "actionfail") {
      ctx.fillStyle = "rgba(170,190,205,.55)";
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(30 + i * 7, Math.sin(i * 2 + t * 6) * 4, 4 + i, 0, Math.PI * 2); ctx.fill(); }
    }

    // queue
    ctx.strokeStyle = "#ff8a2a"; ctx.lineWidth = 6;
    const sway = Math.sin(t * 3 + view.walk * 10) * 4;
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-18, sway, -26, sway * 0.4); ctx.stroke();
    ctx.fillStyle = "#ffc533";
    ctx.beginPath(); ctx.moveTo(-24, sway * 0.4); ctx.lineTo(-33, sway * 0.4 - 6); ctx.lineTo(-31, sway * 0.4 + 6); ctx.closePath(); ctx.fill();

    // ailes
    for (const side of [-1, 1]) {
      ctx.fillStyle = "rgba(255,197,51,.92)"; ctx.strokeStyle = "#e0782a"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-4, side * 6);
      ctx.quadraticCurveTo(-14, side * 24 * flap, -6, side * 28 * flap);
      ctx.quadraticCurveTo(0, side * 20 * flap, 4, side * 26 * flap);
      ctx.quadraticCurveTo(8, side * 16 * flap, 8, side * 7);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(2, side * 8); ctx.lineTo(-4, side * 24 * flap); ctx.stroke();
    }

    // corps
    glow("rgba(255,138,42,.55)", 12);
    const g = ctx.createLinearGradient(0, -9, 0, 9);
    g.addColorStop(0, "#ffb35c"); g.addColorStop(0.5, "#ff8a2a"); g.addColorStop(1, "#e2661c");
    ctx.fillStyle = g; ctx.strokeStyle = line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 13, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    noGlow();
    ctx.fillStyle = "#2dd4bf";
    for (let i = 0; i < 3; i++) { const x = -8 + i * 6; ctx.beginPath(); ctx.moveTo(x - 2.5, 0); ctx.lineTo(x, -3.5); ctx.lineTo(x + 2.5, 0); ctx.lineTo(x, 3.5); ctx.closePath(); ctx.fill(); }

    // tête
    ctx.fillStyle = "#ffe8c2";
    for (const side of [-1, 1]) { ctx.beginPath(); ctx.moveTo(11, side * 5); ctx.lineTo(3, side * 11); ctx.lineTo(9, side * 3); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = "#ff9a3c"; ctx.strokeStyle = line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(14, 0, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(21, 0, 5.5, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7a2e0b";
    for (const side of [-1, 1]) { ctx.beginPath(); ctx.arc(24, side * 2, 0.9, 0, Math.PI * 2); ctx.fill(); }
    for (const side of [-1, 1]) {
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(14.5, side * 4.2, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1a1030"; ctx.beginPath(); ctx.arc(15.6, side * 4.2, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(16.1, side * 4.2 - 0.8, 0.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    if (view.done) {
      ctx.fillStyle = "#ffcb2e";
      glow("rgba(255,203,46,.8)", 8);
      for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32, 2.6, 0, Math.PI * 2); ctx.fill(); }
      noGlow();
    }
  }

  return { setLevel, draw };
}
