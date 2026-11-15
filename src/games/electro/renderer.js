// Dessin du circuit : la pile à gauche, les composants posés sur le fil du haut, le retour du courant par le bas.
// Les branches « en parallèle » s'écartent au-dessus et en dessous. Le courant est dessiné par des points qui avancent.
// Jeu « par tours » : tout est dessiné d'après view.snap (voir animator.js) : { arbre, court, grille }.

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  const W = 9.4 * cell, H = 4.6 * cell;
  let level = null;
  let t = 0;

  function setLevel(l) {
    level = l;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.maxWidth = `${Math.round(W * 1.15)}px`;
  }

  // mesures en « unités » de composant (1 unité = u pixels)
  const largeur = (liste) => liste.reduce((w, n) => w + (n.type === "parallele" ? Math.max(largeur(n.a), largeur(n.b), 1) + 1 : 1), 0);
  const hauteur = (liste) => Math.max(1, ...liste.map((n) => (n.type === "parallele" ? hauteur(n.a) + hauteur(n.b) : 1)));

  const COULEUR = "#38e8ff";
  function fil(x1, y1, x2, y2, courant, rouge) {
    ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = 3;
    ctx.strokeStyle = rouge ? "#ff4d4d" : courant ? COULEUR : "rgba(120,150,190,.4)";
    if (courant || rouge) { ctx.shadowColor = rouge ? "#ff4d4d" : COULEUR; ctx.shadowBlur = 8; }
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    if (courant && !rouge) { // électrons qui avancent
      ctx.setLineDash([2, 22]); ctx.lineDashOffset = -t * 40; ctx.lineWidth = 6; ctx.strokeStyle = "#ffffff";
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.restore();
  }

  function symbole(n, x, y, u) {
    ctx.save(); ctx.translate(x, y); ctx.lineWidth = 2.8; ctx.lineCap = "round"; ctx.lineJoin = "round";
    const r = u * 0.3;
    const trait = n.courant ? COULEUR : "rgba(154,167,196,.75)";
    ctx.strokeStyle = trait;
    if (n.type === "interrupteur") {
      ctx.beginPath(); ctx.arc(-r, 0, 3, 0, 7); ctx.arc(r, 0, 3, 0, 7); ctx.fillStyle = trait; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(n.etat === "ouvert" ? r * 0.7 : r, n.etat === "ouvert" ? -r * 1.1 : 0); ctx.stroke();
    } else if (n.type === "resistance") {
      ctx.beginPath(); ctx.rect(-r * 1.1, -r * 0.5, r * 2.2, r); ctx.fillStyle = "rgba(20,32,60,.9)"; ctx.fill(); ctx.stroke();
    } else if (n.type === "ampoule") {
      const f = n.eclat === "faible" ? 0.45 : 1;
      if (n.allume) { ctx.shadowColor = "#ffcb2e"; ctx.shadowBlur = 30 * f; }
      ctx.beginPath(); ctx.arc(0, 0, r * 1.15, 0, 7);
      ctx.fillStyle = n.allume ? `rgba(255,226,122,${0.35 + 0.65 * f})` : "#1c2744"; ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = n.allume ? "#ffcb2e" : trait; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.8, -r * 0.8); ctx.lineTo(r * 0.8, r * 0.8); ctx.moveTo(r * 0.8, -r * 0.8); ctx.lineTo(-r * 0.8, r * 0.8); ctx.stroke();
    } else if (n.type === "led") {
      if (n.allume) { ctx.shadowColor = "#5fd97a"; ctx.shadowBlur = 26; }
      ctx.beginPath(); ctx.moveTo(-r * 0.7, -r); ctx.lineTo(-r * 0.7, r); ctx.lineTo(r * 0.8, 0); ctx.closePath();
      ctx.fillStyle = n.grille ? "#3a2a2a" : n.allume ? "#7dff9a" : "#1c2744"; ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = n.grille ? "#ff4d4d" : n.allume ? "#5fd97a" : trait; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.8, -r); ctx.lineTo(r * 0.8, r); ctx.stroke();
      if (n.grille) { ctx.strokeStyle = "#ff4d4d"; ctx.beginPath(); ctx.moveTo(-r, -r); ctx.lineTo(r, r); ctx.moveTo(r, -r); ctx.lineTo(-r, r); ctx.stroke(); }
    } else if (n.type === "buzzer") {
      ctx.beginPath(); ctx.arc(0, 0, r * 1.1, 0, 7); ctx.fillStyle = n.allume ? "#143a3a" : "#1c2744"; ctx.fill();
      ctx.strokeStyle = n.allume ? "#14cbca" : trait; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, 7); ctx.fillStyle = ctx.strokeStyle; ctx.fill();
      if (n.allume) for (let i = 0; i < 2; i++) { ctx.globalAlpha = 0.75 - i * 0.25 - 0.15 * Math.sin(t * 12); ctx.beginPath(); ctx.arc(0, 0, r * (1.5 + i * 0.4), -0.7, 0.7); ctx.stroke(); }
    }
    ctx.restore();
  }

  // dessine une suite de composants sur le fil à la hauteur y, de x à x+largeur ; renvoie la largeur
  function liste(l, x, y, u, courantEntree, rouge) {
    let cx = x;
    for (const n of l) {
      if (n.type === "parallele") {
        const w = Math.max(largeur(n.a), largeur(n.b), 1) * u;
        const ha = hauteur(n.a) * u, hb = hauteur(n.b) * u, total = ha + hb;
        const ya = y - total / 2 + ha / 2, yb = y + total / 2 - hb / 2;
        const x0 = cx + u * 0.5, x1 = x0 + w;
        fil(cx, y, x0, y, n.courant, rouge); fil(x1, y, x1 + u * 0.5, y, n.courant, rouge);
        for (const [br, yy] of [[n.a, ya], [n.b, yb]]) {
          const c = br.length ? br.every((e) => e.courant) : n.courant && !n.court;
          fil(x0, y, x0, yy, c, rouge); fil(x1, yy, x1, y, c, rouge);
          const lw = largeur(br) * u;
          fil(x0, yy, x0 + (w - lw) / 2, yy, c, rouge);
          liste(br, x0 + (w - lw) / 2, yy, u, c, rouge);
          fil(x0 + (w + lw) / 2, yy, x1, yy, c, rouge);
        }
        cx = x1 + u * 0.5;
      } else {
        fil(cx, y, cx + u, y, n.courant, rouge);
        symbole(n, cx + u / 2, y, u);
        cx += u;
      }
    }
    return cx - x;
  }

  function draw(view, temps) {
    if (!level) return;
    t = temps;
    const snap = view.snap ?? { arbre: [], court: false, grille: false };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const arbre = snap.arbre;
    const mx = cell * 0.9, droite = W - cell * 0.9;
    const u = Math.min(cell * 1.05, (droite - mx - cell * 0.6) / Math.max(largeur(arbre), 1));
    const h = hauteur(arbre) * u;
    const yHaut = Math.max(cell * 1.0, h / 2 + cell * 0.45), yBas = H - cell * 0.5;
    const rouge = snap.court;
    const courant = arbre.length > 0 && arbre.every((n) => n.courant) && !rouge; // sans composant, le circuit est ouvert

    // pile (à gauche), fil de retour (en bas)
    const ym = (yHaut + yBas) / 2;
    fil(mx, yHaut, mx, ym - 14, courant, rouge); fil(mx, ym + 14, mx, yBas, courant, rouge);
    fil(mx, yBas, droite, yBas, courant, rouge); fil(droite, yBas, droite, yHaut, courant, rouge);
    ctx.strokeStyle = "#ffcb2e"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx - 20, ym - 8); ctx.lineTo(mx + 20, ym - 8); ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx - 11, ym + 8); ctx.lineTo(mx + 11, ym + 8); ctx.stroke();
    ctx.fillStyle = "#ffcb2e"; ctx.font = `800 ${Math.round(cell * 0.24)}px Inter, sans-serif`; ctx.textAlign = "left"; ctx.fillText("+", mx + 26, ym - 3);

    if (arbre.length) {
      const w = liste(arbre, mx, yHaut, u, courant, rouge);
      fil(mx + w, yHaut, droite, yHaut, courant, rouge);
    } else fil(mx, yHaut, droite, yHaut, false, false);

    if (snap.court) { ctx.fillStyle = `rgba(255,77,77,${0.1 + 0.08 * Math.sin(t * 10)})`; ctx.fillRect(0, 0, W, H); }
    if (view.done) { ctx.fillStyle = "#ffcb2e"; for (let i = 0; i < 6; i++) { const a = t * 2 + i * 1.047; ctx.beginPath(); ctx.arc(W / 2 + Math.cos(a) * 70, H * 0.3 + Math.sin(a) * 26, 2.6, 0, 7); ctx.fill(); } }
  }

  return { setLevel, draw };
}
