// Dessin du terrain de football sur un <canvas> (style néon). Dessins originaux, vus de dessus.

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  let level = null;
  let goalKey = "";

  function setLevel(l) {
    level = l;
    goalKey = `${l.goal.x},${l.goal.y}`;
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
  const centre = (x, y) => [x * cell + cell / 2, y * cell + cell / 2];
  const cle = (k) => k.split(",").map(Number);

  function draw(view, t) {
    if (!level) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, level.cols * cell, level.rows * cell);

    // pelouse : bandes claires et foncées sur le terrain, gazon sombre hors du terrain
    for (let y = 0; y < level.rows; y++) for (let x = 0; x < level.cols; x++) {
      const ch = level.map[y][x];
      if (ch === "#") {
        ctx.fillStyle = "rgba(14,40,32,.55)";
        ctx.fillRect(x * cell, y * cell, cell, cell);
        continue;
      }
      roundRect(x * cell + 2, y * cell + 2, cell - 4, cell - 4, 10);
      ctx.fillStyle = (x + y) % 2 ? "rgba(34,120,70,.75)" : "rgba(42,140,82,.75)"; ctx.fill();
      ctx.strokeStyle = "rgba(220,255,230,.35)"; ctx.lineWidth = 1.5; ctx.stroke();
    }

    drawGoal(...centre(level.goal.x, level.goal.y), t);
    for (let y = 0; y < level.rows; y++) for (let x = 0; x < level.cols; x++) {
      if (level.map[y][x] === "D") drawPlayer(...centre(x, y), 180 + 90 * ((x + y) % 2), "#ff5d6c", "#7a1020", t, 0);
    }
    for (const k of level.targets) {
      const [x, y] = cle(k);
      const servi = !view.targets.has(k);
      const [cx, cy] = centre(x, y);
      if (servi) { glow("rgba(95,217,122,.9)", 18); ctx.strokeStyle = "#5fd97a"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, cell * 0.36, 0, Math.PI * 2); ctx.stroke(); noGlow(); }
      drawPlayer(cx, cy, Math.atan2(view.y - y, view.x - x) * 180 / Math.PI, "#2dd4bf", "#0b5d55", t, servi ? 1 : 0);
    }

    // case du joueur
    const bad = view.flash > 0;
    roundRect(view.x * cell + 3, view.y * cell + 3, cell - 6, cell - 6, 12);
    glow("rgba(255,203,46,.4)", 16);
    ctx.fillStyle = bad ? "rgba(255,107,107,.22)" : "rgba(255,203,46,.12)"; ctx.fill();
    noGlow();
    ctx.strokeStyle = bad ? "rgba(255,107,107,.85)" : "rgba(255,226,139,.7)"; ctx.lineWidth = 1.5; ctx.stroke();

    const [px, py] = centre(view.x, view.y);
    const a = (view.ang * Math.PI) / 180;
    const bob = Math.sin(view.walk * 18) * 2;
    drawPlayer(px + Math.cos(a) * view.bump * 14, py + Math.sin(a) * view.bump * 14, view.ang, "#ffcb2e", "#a86b00", t, 0, "10");

    // ballon : aux pieds, ou en route vers un coéquipier / le but
    let bx = px + Math.cos(a) * (cell * 0.32 + bob), by = py + Math.sin(a) * (cell * 0.32 + bob);
    const e = view.effect;
    if (e?.kind === "action" && e.key) {
      const [tx, ty] = centre(...cle(e.key));
      const tir = e.key === goalKey;
      const q = tir ? Math.min(1, e.p * 1.4) : e.p < 0.5 ? e.p * 2 : 2 - e.p * 2; // une passe revient (une-deux)
      bx += (tx - bx) * q; by += (ty - by) * q;
      ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2; ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(tx, ty); ctx.stroke(); ctx.setLineDash([]);
    } else if (e?.kind === "actionfail") {
      bx += Math.cos(a) * cell * 0.6 * e.p; by += Math.sin(a) * cell * 0.6 * e.p + Math.sin(e.p * Math.PI) * -8;
    }
    if (view.done) { [bx, by] = centre(level.goal.x, level.goal.y); }
    drawBall(bx, by, t);

    if (view.done) {
      const [gx, gy] = centre(level.goal.x, level.goal.y);
      const couleurs = ["#ffcb2e", "#2dd4bf", "#ff5d6c", "#a78bfa", "#ffffff"];
      for (let i = 0; i < 14; i++) {
        const ang = i * 0.9 + t * 1.5, r = 26 + 10 * Math.sin(t * 3 + i);
        ctx.fillStyle = couleurs[i % couleurs.length];
        ctx.fillRect(gx + Math.cos(ang) * r - 2, gy + Math.sin(ang) * r - 2, 4, 4);
      }
    }
  }

  function drawGoal(cx, cy, t) {
    ctx.save(); ctx.translate(cx, cy);
    const s = cell * 0.36;
    glow("rgba(255,255,255,.6)", 12 + 4 * Math.sin(t * 4));
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4; ctx.lineJoin = "round";
    ctx.strokeRect(-s, -s, s * 2, s * 2);
    noGlow();
    ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1;
    for (let i = -s + 6; i < s; i += 6) {
      ctx.beginPath(); ctx.moveTo(i, -s); ctx.lineTo(i, s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-s, i); ctx.lineTo(s, i); ctx.stroke();
    }
    ctx.restore();
  }

  // joueur vu de dessus : épaules (maillot), tête, bras
  function drawPlayer(cx, cy, angDeg, maillot, bord, t, joie, numero) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((angDeg * Math.PI) / 180); ctx.scale(cell / 46, cell / 46);
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    // bras (levés si joie)
    ctx.strokeStyle = "#f2c9a0"; ctx.lineWidth = 4;
    for (const side of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(0, side * 11);
      ctx.lineTo(joie ? 10 : 4, side * (joie ? 20 + 2 * Math.sin(t * 8) : 16)); ctx.stroke();
    }
    glow(maillot, 10);
    ctx.fillStyle = maillot; ctx.strokeStyle = bord; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 9, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    noGlow();
    if (numero) {
      ctx.save(); ctx.rotate(Math.PI / 2);
      ctx.fillStyle = bord; ctx.font = "900 9px Inter, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(numero, 0, 1);
      ctx.restore();
    }
    ctx.fillStyle = "#f2c9a0"; ctx.strokeStyle = "#8a5a32"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(2, 0, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a2410";
    ctx.beginPath(); ctx.arc(0, 0, 5.5, Math.PI * 0.55, Math.PI * 1.45); ctx.fill();
    ctx.restore();
  }

  function drawBall(x, y, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2); ctx.scale(cell / 50, cell / 50);
    glow("rgba(255,255,255,.8)", 8);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#1a2a3a"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    noGlow();
    ctx.fillStyle = "#1a2a3a";
    ctx.beginPath();
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * 2.6, Math.sin(a) * 2.6); }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  return { setLevel, draw };
}
