// Dessin du muséum des squelettes : le squelette de l'animal en pointillés (les places à remplir), les os déjà posés,
// et en rouge l'os faux s'il y en a un. Jeu sans grille : tout se dessine d'après view.snap (rules.snap).
// Chaque animal a sa disposition : une place par os de parametres.os, dans le même ordre (coordonnées en cases).
import { paquet, LANGUE_PAR_DEFAUT } from "../../platform/i18n.js";
import { PAQUETS } from "../../langues/index.js";

const OS_C = "#f1ead2", PLACE = "rgba(241,234,210,.22)", FAUX = "#ff6b6b";
const nomAnimal = (a) => ({ ...PAQUETS[LANGUE_PAR_DEFAUT].jeux.squelettes.animaux, ...paquet()?.jeux?.squelettes?.animaux })[a];
const deg = (d) => (d * Math.PI) / 180;
const place = (type, x, y, a = 0, l = 1) => ({ type, x, y, a: deg(a), l });

// colonne de vertèbres le long d'une courbe : n places de (x0,y0) à (x1,y1), un peu arquée
const colonne = (n, x0, y0, x1, y1, arc = 0) => Array.from({ length: n }, (_, i) => {
  const k = n === 1 ? 0 : i / (n - 1);
  return place("vertebre", x0 + (x1 - x0) * k, y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * arc, (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI);
});

// buste debout (humain, singes) : crâne, colonne, cage, bras, jambes ; longueurs de bras et de jambes selon l'animal
const debout = (cx, bras, jambes) => [
  place("crane", cx, 0.8),
  ...colonne(3, cx, 1.45, cx, 2.25),
  place("cote", cx, 1.85),
  place("bras", cx - 0.62, 1.55 + bras * 0.45, 200, bras), place("bras", cx + 0.62, 1.55 + bras * 0.45, -20, bras),
  place("jambe", cx - 0.3, 2.45 + jambes * 0.5, 100, jambes), place("jambe", cx + 0.3, 2.45 + jambes * 0.5, 80, jambes),
];

const DISPOSITIONS = {
  humain: () => debout(4.5, 0.95, 1.1),
  chimpanze: () => debout(4.5, 1.35, 0.8),
  singe: () => [...debout(4, 1.3, 0.8), ...colonne(6, 4.35, 2.55, 6.6, 1.7, -0.9)],
  poisson: () => [
    place("crane", 1.5, 2.4), place("nageoire", 2.3, 3.0, 30, 0.8),
    ...Array.from({ length: 6 }, (_, i) => [place("vertebre", 2.5 + i * 0.72, 2.4), place("cote", 2.5 + i * 0.72, 2.4, 0, 1 - Math.abs(i - 2) * 0.12)]).flat(),
    place("nageoire", 7.3, 2.4, 0, 1.1),
  ],
  tortue: () => [
    place("crane", 1.6, 2.35), ...colonne(2, 2.25, 2.4, 2.8, 2.45),
    place("carapace", 4.6, 2.3, 0, 1.6),
    place("bras", 3.55, 3.15, 120, 0.7), place("bras", 3.9, 3.25, 100, 0.7),
    place("jambe", 5.35, 3.25, 80, 0.7), place("jambe", 5.7, 3.15, 60, 0.7),
    ...colonne(3, 6.4, 2.55, 7.2, 2.85),
  ],
  crabe: () => [
    place("carapace", 4.5, 2.4, 0, 1.25),
    place("pince", 3.0, 1.35, 200), place("pince", 6.0, 1.35, -20),
    ...Array.from({ length: 4 }, (_, i) => [place("patte", 3.55, 2.25 + i * 0.32, 170 + i * 10), place("patte", 5.45, 2.25 + i * 0.32, 10 - i * 10)]).flat(),
  ],
};

/** Dessine un os (ctx centré sur sa place, en pixels ; c = taille d'une case). */
function dessinerOs(ctx, type, c, l, animal) {
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  switch (type) {
    case "crane": {
      if (animal === "poisson") { ctx.beginPath(); ctx.moveTo(-c * 0.4, 0); ctx.quadraticCurveTo(c * 0.1, -c * 0.45, c * 0.35, -c * 0.1); ctx.lineTo(c * 0.35, c * 0.15); ctx.quadraticCurveTo(0, c * 0.3, -c * 0.4, 0); ctx.fill(); ctx.stroke(); break; }
      const r = animal === "tortue" ? c * 0.22 : c * 0.3;
      ctx.beginPath(); ctx.arc(0, -r * 0.2, r, Math.PI * 0.85, Math.PI * 2.15); ctx.lineTo(r * 0.55, r * 0.75); ctx.lineTo(-r * 0.55, r * 0.75); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.fillStyle = "#0b1a33";
      ctx.beginPath(); ctx.arc(-r * 0.38, -r * 0.1, r * 0.22, 0, Math.PI * 2); ctx.arc(r * 0.38, -r * 0.1, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      break;
    }
    case "vertebre":
      ctx.beginPath(); ctx.roundRect(-c * 0.13, -c * 0.11, c * 0.26, c * 0.22, 5); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -c * 0.11); ctx.lineTo(0, -c * 0.2); ctx.stroke();
      break;
    case "cote":
      if (animal === "poisson") { // arêtes : fines, vers le haut et vers le bas
        ctx.lineWidth = 2;
        for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, s * c * 0.12); ctx.quadraticCurveTo(c * 0.12, s * c * 0.4 * l, -c * 0.05, s * c * 0.62 * l); ctx.stroke(); }
        break;
      }
      for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(0, -c * 0.22 + i * c * 0.17); ctx.quadraticCurveTo(s * c * 0.5, -c * 0.3 + i * c * 0.17, s * c * 0.38, c * 0.02 + i * c * 0.17); ctx.stroke();
      }
      break;
    case "bras": case "jambe": { // os long avec ses deux bouts arrondis
      const L = c * 0.45 * l;
      ctx.lineWidth = 6; ctx.strokeStyle = ctx.fillStyle;
      ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(L, 0); ctx.stroke();
      for (const x of [-L, L]) { ctx.beginPath(); ctx.arc(x, -3, 4.5, 0, Math.PI * 2); ctx.arc(x, 3, 4.5, 0, Math.PI * 2); ctx.fill(); }
      break;
    }
    case "nageoire": {
      const L = c * 0.42 * l;
      ctx.beginPath(); ctx.moveTo(-L * 0.4, 0); ctx.lineTo(L, -L * 0.8); ctx.quadraticCurveTo(L * 0.6, 0, L, L * 0.8); ctx.closePath(); ctx.stroke();
      ctx.lineWidth = 1.5; for (const k of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.moveTo(-L * 0.3, 0); ctx.lineTo(L * 0.8, k * L * 1.2); ctx.stroke(); }
      break;
    }
    case "carapace": {
      const R = c * 0.7 * l;
      if (animal === "crabe") { ctx.beginPath(); ctx.ellipse(0, 0, R, R * 0.62, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); break; }
      ctx.beginPath(); ctx.ellipse(0, 0, R, R * 0.62, 0, Math.PI, Math.PI * 2); ctx.lineTo(R, c * 0.12); ctx.lineTo(-R, c * 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 1.5; // écailles, et la colonne soudée dessous
      for (const x of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.arc(x * R, -R * 0.25, R * 0.2, 0, Math.PI * 2); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(-R, c * 0.06); ctx.lineTo(R, c * 0.06); ctx.stroke();
      break;
    }
    case "pince":
      ctx.beginPath(); ctx.moveTo(-c * 0.4, 0); ctx.lineTo(0, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(c * 0.35, -c * 0.35, c * 0.4, -c * 0.05); ctx.quadraticCurveTo(c * 0.2, -c * 0.1, c * 0.1, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(c * 0.3, c * 0.25, c * 0.36, c * 0.05); ctx.stroke();
      break;
    case "patte": // patte articulée : deux morceaux
      ctx.lineWidth = 5; ctx.strokeStyle = ctx.fillStyle;
      ctx.beginPath(); ctx.moveTo(-c * 0.35, 0); ctx.lineTo(0, -c * 0.12); ctx.lineTo(c * 0.3, c * 0.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -c * 0.12, 3.5, 0, Math.PI * 2); ctx.fill();
      break;
  }
}

export function createRenderer(canvas, { cell = 64, dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  const W = 9 * cell, H = 4.4 * cell;
  let level = null;
  let places = [];

  function setLevel(l) {
    level = l;
    places = DISPOSITIONS[l.params.animal]?.() ?? [];
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.maxWidth = `${Math.round(W * 1.15)}px`;
  }

  function os(p, couleur, remplissage, contour, t, k) {
    ctx.save();
    ctx.translate(p.x * cell, p.y * cell + (k === undefined ? 0 : Math.sin(t * 2 + k) * 0.8));
    ctx.rotate(p.a);
    ctx.strokeStyle = contour; ctx.fillStyle = remplissage; ctx.lineWidth = 2.4;
    if (couleur) { ctx.shadowColor = couleur; ctx.shadowBlur = 10; }
    dessinerOs(ctx, p.type, cell, p.l, level.params.animal);
    ctx.restore();
  }

  function draw(view, t) {
    if (!level) return;
    const snap = view.snap ?? { poses: [], faux: null };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    // vitrine du muséum
    ctx.save();
    ctx.strokeStyle = "rgba(255,214,0,.35)"; ctx.lineWidth = 1.5; ctx.setLineDash([2, 6]);
    ctx.beginPath(); ctx.roundRect(cell * 0.2, cell * 0.2, W - cell * 0.4, H - cell * 0.4, 18); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#ffd600"; ctx.font = `bold ${Math.round(cell * 0.28)}px Outfit, system-ui, sans-serif`; ctx.textBaseline = "middle";
    ctx.textAlign = document.documentElement.dir === "rtl" ? "right" : "left";
    ctx.fillText(nomAnimal(level.params.animal) ?? "", ctx.textAlign === "right" ? W - cell * 0.45 : cell * 0.45, cell * 0.5);
    // places vides en pointillés, puis os posés
    places.forEach((p, i) => {
      if (i < snap.poses.length) return;
      ctx.save(); ctx.setLineDash([3, 4]); os(p, null, "rgba(241,234,210,.05)", PLACE, t); ctx.restore();
    });
    places.forEach((p, i) => { if (i < snap.poses.length) os(p, "rgba(255,240,200,.5)", OS_C, "#b9ac85", t, i); });
    if (snap.faux) {
      const p = places[Math.min(snap.poses.length, places.length - 1)] ?? place(snap.faux, 4.5, 2.2);
      const clignote = 0.55 + 0.45 * Math.sin(t * 8);
      ctx.save(); ctx.globalAlpha = clignote;
      os({ ...p, type: snap.faux }, FAUX, "rgba(255,107,107,.35)", FAUX, t);
      ctx.restore();
    }
    if (view.done) {
      ctx.fillStyle = "#ffcb2e";
      for (let i = 0; i < 8; i++) { const a = t * 1.5 + i * 0.785; ctx.beginPath(); ctx.arc(W / 2 + Math.cos(a) * W * 0.4, H / 2 + Math.sin(a) * H * 0.38, 2.8, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  return { setLevel, draw };
}
