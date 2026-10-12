// Dessin de l'espace sur un <canvas> (style néon). Les formes sont des tracés SVG faits main (Path2D) :
// vaisseau, robot, cristal, astéroïde. Ne connaît que le niveau et l'état affiché (view).

const SHIP = new Path2D("M25 0 L5 -11 L-7 -9 L-13 -17 L-18 -14 L-14 -5 L-14 5 L-18 14 L-13 17 L-7 9 L5 11 Z");
const COCKPIT = new Path2D("M11 0 C7 -5 1 -5 -2 0 C1 5 7 5 11 0 Z");
const FLAME = new Path2D("M-15 -4 L-26 0 L-15 4 Z");
const CRYSTAL = new Path2D("M0 -14 L9 -4 L5 12 L-5 12 L-9 -4 Z");
const FACETS = new Path2D("M-9 -4 H9 M0 -14 L-3 -4 L-5 12 M0 -14 L3 -4 L5 12");
const ROCK = new Path2D("M-19 -6 L-8 -18 L6 -16 L18 -5 L16 9 L5 18 L-9 15 L-18 4 Z");
const CRATERS = new Path2D("M-5 -6 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M6 6 m-2.4 0 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0");
const ROBOT_HEAD = new Path2D("M-8 -21 H8 Q10 -21 10 -19 V-9 H-10 V-19 Q-10 -21 -8 -21 Z");
const ROBOT_BODY = new Path2D("M-9 -7 H9 V11 Q9 14 6 14 H-6 Q-9 14 -9 11 Z");
const ROBOT_LIMBS = new Path2D("M0 -21 V-27 M-9 -3 L-16 3 M9 -3 L16 3 M-4 14 V19 M4 14 V19");

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  let level = null;
  let etoiles = [];

  function setLevel(l) {
    level = l;
    canvas.width = l.cols * cell * dpr;
    canvas.height = l.rows * cell * dpr;
    canvas.style.maxWidth = `${Math.round(l.cols * cell * 1.35)}px`;
    // petites étoiles fixes, tirées de la position de la case (pas de hasard : le dessin ne bouge pas d'une image à l'autre)
    etoiles = [];
    for (let y = 0; y < l.rows; y++) for (let x = 0; x < l.cols; x++) {
      for (let i = 0; i < 2; i++) {
        const h = Math.sin((x * 12.9898 + y * 78.233 + i * 37.719) * 43758.5453);
        const a = h - Math.floor(h), b = Math.sin(h * 91.7) * 0.5 + 0.5;
        etoiles.push({ x: x * cell + 8 + a * (cell - 16), y: y * cell + 8 + b * (cell - 16), r: 0.8 + a * 0.9 });
      }
    }
  }

  const roundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };
  const glow = (color, blur) => { ctx.shadowColor = color; ctx.shadowBlur = blur; };
  const noGlow = () => { ctx.shadowBlur = 0; ctx.shadowColor = "transparent"; };
  const libre = (x, y) => { const ch = level.map[y]?.[x]; return ch !== undefined && ch !== "#"; };
  const prochedeLibre = (x, y) => { for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (libre(x + i, y + j)) return true; return false; };

  function draw(view, t) {
    if (!level) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, level.cols * cell, level.rows * cell);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (let y = 0; y < level.rows; y++) for (let x = 0; x < level.cols; x++) {
      if (level.map[y][x] === "#") continue;
      roundRect(x * cell + 3, y * cell + 3, cell - 6, cell - 6, 12);
      ctx.fillStyle = "rgba(15,32,64,.85)"; ctx.fill();
      ctx.strokeStyle = "rgba(126,250,255,.16)"; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.fillStyle = "rgba(200,230,255,.55)";
    for (const e of etoiles) {
      if (level.map[Math.floor(e.y / cell)][Math.floor(e.x / cell)] === "#") continue;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
    }
    for (let y = 0; y < level.rows; y++) for (let x = 0; x < level.cols; x++) {
      if (level.map[y][x] === "#" && prochedeLibre(x, y)) drawRock(x * cell + cell / 2, y * cell + cell / 2, x * 7 + y * 13);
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

    for (let y = 0; y < level.rows; y++) for (let x = 0; x < level.cols; x++) {
      if (level.map[y][x] === "x") drawMine(x * cell + cell / 2, y * cell + cell / 2, t, x + y);
    }
    for (const k of level.targets) {
      if (!view.targets.has(k)) continue;
      const [x, y] = k.split(",").map(Number);
      drawCrystal(x * cell + cell / 2, y * cell + cell / 2, t);
    }
    drawRobot(level.goal.x * cell + cell / 2, level.goal.y * cell + cell / 2, t);
    drawShip(view, t);
    if (view.effect?.kind === "action") drawSparkles(view.effect, t);
  }

  function drawRock(cx, cy, seed) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(seed % 6); ctx.scale(1 + (seed % 3) * 0.08, 1);
    ctx.fillStyle = "#171a33"; ctx.strokeStyle = "#8b7cf6"; ctx.lineWidth = 2.2;
    ctx.fill(ROCK); ctx.stroke(ROCK);
    ctx.strokeStyle = "rgba(139,124,246,.55)"; ctx.lineWidth = 1.4; ctx.stroke(CRATERS);
    ctx.restore();
  }

  function drawMine(cx, cy, t, seed) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.4);
    ctx.strokeStyle = "#ff8a5c"; ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); ctx.lineTo(Math.cos(a) * 19, Math.sin(a) * 19); ctx.stroke();
    }
    glow("rgba(255,107,107,.6)", 12);
    ctx.fillStyle = "#2a1224"; ctx.strokeStyle = "#ff6b6b"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    noGlow();
    const on = Math.sin(t * 6 + seed) > 0;
    ctx.fillStyle = on ? "#ff6b6b" : "#6b2b3a";
    ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawCrystal(cx, cy, t) {
    ctx.save(); ctx.translate(cx, cy + Math.sin(t * 2.4 + cx) * 2);
    glow("rgba(244,114,182,.7)", 12);
    ctx.fillStyle = "rgba(244,114,182,.18)"; ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.4;
    ctx.fill(CRYSTAL); ctx.stroke(CRYSTAL);
    noGlow();
    ctx.strokeStyle = "#ffd1ea"; ctx.lineWidth = 1.5; ctx.stroke(FACETS);
    ctx.restore();
  }

  function drawRobot(cx, cy, t) {
    ctx.save(); ctx.translate(cx, cy + Math.sin(t * 2 + 1) * 2);
    glow("rgba(255,203,46,.55)", 12);
    ctx.fillStyle = "#1a2533"; ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 2.6;
    ctx.fill(ROBOT_BODY); ctx.stroke(ROBOT_BODY);
    ctx.fill(ROBOT_HEAD); ctx.stroke(ROBOT_HEAD);
    noGlow();
    ctx.lineWidth = 2.4; ctx.stroke(ROBOT_LIMBS);
    ctx.fillStyle = "#7efaff";
    for (const side of [-1, 1]) { ctx.beginPath(); ctx.arc(side * 4.2, -14, 2.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = Math.sin(t * 5) > 0 ? "#ff6b6b" : "#6b2b3a";
    ctx.beginPath(); ctx.arc(0, -27, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawShip(view, t) {
    const cx = view.x * cell + cell / 2, cy = view.y * cell + cell / 2;
    const line = view.flash > 0 ? "#ff6b6b" : "#34e7e4";
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((view.ang * Math.PI) / 180);
    ctx.translate(view.bump * 14, 0);
    ctx.fillStyle = "#ffcb2e"; glow("rgba(255,203,46,.8)", 10);
    ctx.save(); ctx.scale(0.75 + 0.25 * Math.sin(t * 30), 1); ctx.fill(FLAME); ctx.restore();
    glow("rgba(52,231,228,.55)", 14);
    ctx.fillStyle = "#1a2533"; ctx.strokeStyle = line; ctx.lineWidth = 2.8;
    ctx.fill(SHIP); ctx.stroke(SHIP);
    noGlow();
    ctx.fillStyle = "#06151b"; ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 2;
    ctx.fill(COCKPIT); ctx.stroke(COCKPIT);
    ctx.restore();
    if (view.done) {
      ctx.fillStyle = "#ffcb2e";
      glow("rgba(255,203,46,.8)", 8);
      for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30, 2.6, 0, Math.PI * 2); ctx.fill(); }
      noGlow();
    }
  }

  function drawSparkles(effect) {
    const [x, y] = effect.key.split(",").map(Number);
    const cx = x * cell + cell / 2, cy = y * cell + cell / 2;
    ctx.strokeStyle = `rgba(255,209,234,${1 - effect.p})`; ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2, r1 = 12 + effect.p * 8, r2 = 18 + effect.p * 14;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); ctx.stroke();
    }
  }

  return { setLevel, draw };
}
