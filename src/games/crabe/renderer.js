// Dessin du récif du crabe sur un <canvas> (style néon). Ne connaît que le niveau et l’état affiché (view).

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
      if (level.map[y][x] === "#") continue;
      roundRect(x * cell + 3, y * cell + 3, cell - 6, cell - 6, 12);
      ctx.fillStyle = "rgba(15,32,64,.85)"; ctx.fill();
      ctx.strokeStyle = "rgba(126,250,255,.16)"; ctx.lineWidth = 1; ctx.stroke();
    }
    const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
    roundRect(level.goal.x * cell + 3, level.goal.y * cell + 3, cell - 6, cell - 6, 12);
    ctx.fillStyle = `rgba(255,214,0,${0.08 + pulse * 0.06})`; ctx.fill();
    ctx.strokeStyle = `rgba(255,214,0,${0.35 + pulse * 0.3})`; ctx.lineWidth = 1.5; ctx.stroke();

    const bad = view.flash > 0;
    glow("rgba(18,243,255,.45)", 18);
    roundRect(view.x * cell + 3, view.y * cell + 3, cell - 6, cell - 6, 12);
    ctx.fillStyle = bad ? "rgba(255,107,107,.2)" : "rgba(18,243,255,.15)"; ctx.fill();
    noGlow();
    ctx.strokeStyle = bad ? "rgba(255,107,107,.8)" : "rgba(18,243,255,.6)"; ctx.lineWidth = 1.5; ctx.stroke();

    for (const k of level.targets) {
      if (!view.targets.has(k)) continue;
      const [x, y] = k.split(",").map(Number);
      drawShell(x * cell + cell / 2, y * cell + cell / 2, t);
    }
    drawAnemone(level.goal.x * cell + cell / 2, level.goal.y * cell + cell / 2, t);
    drawCrab(view, t);
  }

  function drawShell(cx, cy, t) {
    ctx.save(); ctx.translate(cx, cy + Math.sin(t * 2.4 + cx) * 1.5);
    glow("rgba(255,203,46,.6)", 10);
    ctx.fillStyle = "rgba(255,203,46,.16)"; ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 2.2; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(0, 11); ctx.arc(0, 1, 14, Math.PI * 1.1, Math.PI * 1.9); ctx.closePath(); ctx.fill(); ctx.stroke();
    noGlow();
    ctx.lineWidth = 1.6;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(0, 11); ctx.lineTo(Math.sin(i * 0.38) * 12.5, 1 - Math.cos(i * 0.38) * 12.5); ctx.stroke(); }
    ctx.restore();
  }

  function drawAnemone(cx, cy, t) {
    ctx.save(); ctx.translate(cx, cy);
    ctx.lineCap = "round";
    glow("rgba(244,114,182,.7)", 12);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2, w = Math.sin(t * 2 + i) * 0.16;
      const ex = Math.cos(a + w) * 21, ey = Math.sin(a + w) * 21;
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 9, Math.sin(a) * 9); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.fillStyle = "#ffcb2e"; ctx.beginPath(); ctx.arc(ex, ey, 2.6, 0, Math.PI * 2); ctx.fill();
    }
    noGlow();
    ctx.fillStyle = "#1a1030"; ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffcb2e"; ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawCrab(view, t) {
    const cx = view.x * cell + cell / 2, cy = view.y * cell + cell / 2;
    const line = view.flash > 0 ? "#ff6b6b" : "#34e7e4";
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((view.ang * Math.PI) / 180);
    ctx.translate(view.bump * 14, 0);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = line; ctx.lineWidth = 2.6;
    for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
      const lx = -8 + i * 7, wig = Math.sin(view.walk * 14 + i + side) * 3;
      ctx.beginPath(); ctx.moveTo(lx, side * 12); ctx.lineTo(lx - 3 + wig, side * 19); ctx.lineTo(lx - 6 + wig, side * 23); ctx.stroke();
    }
    for (const side of [-1, 1]) {
      ctx.strokeStyle = line; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(7, side * 9); ctx.lineTo(16, side * 14); ctx.stroke();
      ctx.fillStyle = "#161f2d"; ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(21, side * 14, 6.5, Math.PI * 0.15, Math.PI * 1.85); ctx.lineTo(21, side * 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    glow("rgba(52,231,228,.55)", 14);
    ctx.fillStyle = "#1a2533"; ctx.strokeStyle = line; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 0, 13, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    noGlow();
    ctx.fillStyle = "#06151b";
    roundRect(1, -9, 10, 18, 5); ctx.fill();
    for (const side of [-1, 1]) {
      ctx.fillStyle = line; ctx.beginPath(); ctx.arc(6, side * 4.2, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#eafffe"; ctx.beginPath(); ctx.arc(6.6, side * 4.2, 1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#ffcb2e"; ctx.beginPath(); ctx.arc(-6, 0, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (view.done) {
      ctx.fillStyle = "#ffcb2e";
      glow("rgba(255,203,46,.8)", 8);
      for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30, 2.6, 0, Math.PI * 2); ctx.fill(); }
      noGlow();
    }
  }

  return { setLevel, draw };
}
