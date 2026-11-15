// Dessin du circuit : une carte électronique, une LED, un buzzer, un bouton et un capteur de lumière, avec en bas la frise des cycles
// (ce qu'on doit obtenir en contour, ce qu'on obtient en plein). Jeu « par tours » : tout est dessiné d'après view.snap (voir animator.js).

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  const W = 9.4 * cell, H = 4.6 * cell;
  let level = null;

  function setLevel(l) {
    level = l;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.maxWidth = `${Math.round(W * 1.15)}px`;
  }

  const rr = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };
  const fil = (x1, y1, x2, y2, actif, couleur) => {
    ctx.save(); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = actif ? couleur : "rgba(120,150,190,.35)";
    if (actif) { ctx.shadowColor = couleur; ctx.shadowBlur = 8; }
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo((x1 + x2) / 2, y1); ctx.lineTo((x1 + x2) / 2, y2); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.restore();
  };

  function led(x, y, allumee, t) {
    ctx.save(); ctx.translate(x, y);
    if (allumee) { ctx.shadowColor = "#ffcb2e"; ctx.shadowBlur = 28 + 6 * Math.sin(t * 8); }
    ctx.beginPath(); ctx.arc(0, 0, cell * 0.36, Math.PI, 0); ctx.lineTo(cell * 0.36, cell * 0.28); ctx.lineTo(-cell * 0.36, cell * 0.28); ctx.closePath();
    ctx.fillStyle = allumee ? "#ffe27a" : "#2a3550"; ctx.fill();
    ctx.shadowBlur = 0; ctx.strokeStyle = allumee ? "#ffcb2e" : "rgba(154,167,196,.6)"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-cell * 0.15, cell * 0.28); ctx.lineTo(-cell * 0.15, cell * 0.55); ctx.moveTo(cell * 0.15, cell * 0.28); ctx.lineTo(cell * 0.15, cell * 0.45); ctx.stroke();
    ctx.restore();
  }

  function buzzer(x, y, sonne, t) {
    ctx.save(); ctx.translate(x, y);
    ctx.beginPath(); ctx.arc(0, 0, cell * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = sonne ? "#143a3a" : "#1a2236"; ctx.fill();
    ctx.strokeStyle = sonne ? "#14cbca" : "rgba(154,167,196,.6)"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, cell * 0.09, 0, Math.PI * 2); ctx.fillStyle = sonne ? "#14cbca" : "rgba(154,167,196,.6)"; ctx.fill();
    if (sonne) for (let i = 0; i < 3; i++) {
      ctx.globalAlpha = 0.8 - i * 0.22 - 0.15 * Math.sin(t * 12);
      ctx.beginPath(); ctx.arc(0, 0, cell * (0.5 + i * 0.16), -0.7, 0.7); ctx.strokeStyle = "#14cbca"; ctx.lineWidth = 2.5; ctx.stroke();
    }
    ctx.restore();
  }

  function bouton(x, y, appuye) {
    ctx.save(); ctx.translate(x, y);
    rr(-cell * 0.4, -cell * 0.4, cell * 0.8, cell * 0.8, 8); ctx.fillStyle = "#151e33"; ctx.fill(); ctx.strokeStyle = "rgba(154,167,196,.5)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, appuye ? 3 : 0, cell * (appuye ? 0.22 : 0.26), 0, Math.PI * 2);
    ctx.fillStyle = appuye ? "#ff6b8b" : "#c2415f"; ctx.fill();
    if (appuye) { ctx.shadowColor = "#ff6b8b"; ctx.shadowBlur = 14; ctx.stroke(); }
    ctx.restore();
  }

  function capteur(x, y, nuit) {
    ctx.save(); ctx.translate(x, y);
    rr(-cell * 0.4, -cell * 0.4, cell * 0.8, cell * 0.8, 8); ctx.fillStyle = nuit ? "#0a1230" : "#2a3a5c"; ctx.fill(); ctx.strokeStyle = "rgba(154,167,196,.5)"; ctx.lineWidth = 2; ctx.stroke();
    if (nuit) { // lune
      ctx.fillStyle = "#a78bfa"; ctx.beginPath(); ctx.arc(0, 0, cell * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = "destination-out"; ctx.beginPath(); ctx.arc(cell * 0.12, -cell * 0.07, cell * 0.19, 0, Math.PI * 2); ctx.fill();
    } else { // soleil
      ctx.fillStyle = "#ffcb2e"; ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 2.5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(0, 0, cell * 0.14, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * cell * 0.2, Math.sin(a) * cell * 0.2); ctx.lineTo(Math.cos(a) * cell * 0.28, Math.sin(a) * cell * 0.28); ctx.stroke(); }
    }
    ctx.restore();
  }

  const etiquette = (txt, x, y) => { ctx.fillStyle = "#9fb3cc"; ctx.font = `700 ${Math.round(cell * 0.2)}px Inter, sans-serif`; ctx.textAlign = "center"; ctx.fillText(txt, x, y); };

  // une ligne de la frise : contour = attendu, plein = obtenu jusqu'ici
  function frise(y, attendu, obtenu, t, couleur, nom) {
    const n = level.params.duree, x0 = cell * 1.5, w = (W - x0 - cell * 0.4) / n;
    ctx.fillStyle = "#9fb3cc"; ctx.font = `700 ${Math.round(cell * 0.19)}px Inter, sans-serif`; ctx.textAlign = "left"; ctx.fillText(nom, cell * 0.3, y + cell * 0.2);
    for (let i = 0; i < n; i++) {
      const x = x0 + i * w;
      const veut = attendu ? attendu[i] === "1" : null;
      rr(x + 3, y, w - 6, cell * 0.3, 5);
      if (obtenu[i] !== undefined) {
        const bon = veut === null || (obtenu[i] === "1") === veut;
        ctx.fillStyle = obtenu[i] === "1" ? couleur : "rgba(20,32,60,.95)"; ctx.fill();
        if (!bon) { ctx.strokeStyle = "#ff6b6b"; ctx.lineWidth = 3; ctx.stroke(); }
      } else { ctx.fillStyle = "rgba(15,32,64,.7)"; ctx.fill(); }
      if (veut !== null && (obtenu[i] === undefined || (obtenu[i] === "1") === veut)) {
        ctx.strokeStyle = veut ? couleur : "rgba(154,167,196,.45)"; ctx.lineWidth = veut ? 2 : 1.2; ctx.setLineDash(veut ? [] : [4, 4]); rr(x + 3, y, w - 6, cell * 0.3, 5); ctx.stroke(); ctx.setLineDash([]);
      }
    }
  }

  function draw(view, t) {
    if (!level) return;
    const p = level.params;
    const snap = view.snap ?? { t: 0, led: false, buzzer: false, bouton: (p.bouton ?? "")[0] === "1", nuit: (p.nuit ?? "")[0] === "1", histoLed: "", histoBuzzer: "", fini: false, ok: true };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // carte électronique
    const cx = 3.0 * cell, cy = 1.6 * cell;
    rr(cx - cell * 1.2, cy - cell * 1.1, cell * 2.4, cell * 2.2, 14);
    ctx.fillStyle = "#0b3a3a"; ctx.fill(); ctx.strokeStyle = "#14cbca"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = "#10252a"; rr(cx - cell * 0.5, cy - cell * 0.4, cell * 1.0, cell * 0.8, 6); ctx.fill();
    etiquette("loop()", cx, cy + 5);
    ctx.fillStyle = "#14cbca";
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(cx - cell * 1.2, cy - cell * 0.75 + i * cell * 0.5, 4, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(cx + cell * 1.2, cy - cell * 0.75 + i * cell * 0.5, 4, 0, Math.PI * 2); ctx.fill(); }

    // composants et fils (sorties à droite, entrées à gauche)
    const lx = 6.6 * cell, bx = 8.3 * cell, ex = 0.9 * cell, nx = 0.9 * cell;
    const aBuzzer = p.buzzer !== undefined, aBouton = p.bouton !== undefined, aNuit = p.nuit !== undefined;
    fil(cx + cell * 1.2, cy - cell * 0.75, lx - cell * 0.4, 1.0 * cell, snap.led, "#ffcb2e");
    led(lx, 1.0 * cell, snap.led, t); etiquette("LED", lx, 1.95 * cell);
    if (aBuzzer) { fil(cx + cell * 1.2, cy - cell * 0.25, bx - cell * 0.5, 1.0 * cell, snap.buzzer, "#14cbca"); buzzer(bx, 1.0 * cell, snap.buzzer, t); etiquette("buzzer", bx, 1.95 * cell); }
    if (aBouton) { fil(ex + cell * 0.4, 0.9 * cell, cx - cell * 1.2, cy - cell * 0.75, snap.bouton, "#ff6b8b"); bouton(ex, 0.9 * cell, snap.bouton); etiquette("bouton", ex, 1.7 * cell); }
    if (aNuit) { fil(nx + cell * 0.4, 2.3 * cell, cx - cell * 1.2, cy - cell * 0.25, true, snap.nuit ? "#a78bfa" : "#ffcb2e"); capteur(nx, 2.3 * cell, snap.nuit); etiquette("lumière", nx, 3.1 * cell); }

    // frise des cycles
    let y = 3.45 * cell;
    frise(y, p.led, snap.histoLed, snap.t, "#ffcb2e", "LED");
    if (aBuzzer) { y += cell * 0.4; frise(y, p.buzzer, snap.histoBuzzer, snap.t, "#14cbca", "buzzer"); }
    // cycle en cours
    const n = p.duree, x0 = cell * 1.5, w = (W - x0 - cell * 0.4) / n;
    if (!snap.fini) { ctx.fillStyle = "#ffffff"; ctx.beginPath(); const px = x0 + Math.min(snap.t, n - 1) * w + w / 2; ctx.moveTo(px - 5, 3.3 * cell); ctx.lineTo(px + 5, 3.3 * cell); ctx.lineTo(px, 3.3 * cell + 6); ctx.fill(); }
    if (snap.fini && snap.ok === false) { ctx.fillStyle = "rgba(255,107,107,.12)"; ctx.fillRect(0, 0, W, H); }
    if (view.done) { ctx.fillStyle = "#ffcb2e"; for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(lx + Math.cos(a) * 40, cell + Math.sin(a) * 26, 2.6, 0, Math.PI * 2); ctx.fill(); } }
  }

  return { setLevel, draw };
}
