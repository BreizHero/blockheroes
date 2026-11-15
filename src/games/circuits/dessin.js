// Dessin du labo des circuits (sans DOM : reçoit un contexte 2D). Tension = couleur du fil (bleu 0 V → orange tension de la pile),
// courant = points qui avancent le long des fils, composants qui s'allument (LED, ampoule), sonnent (buzzer) ou grillent.
import { COLONNES, LIGNES, LONGUEUR, bornes, cle, valeur, VALEURS, DEFAUT, courantsFils } from "./engine.js";

const MARGE = 0.7; // en cases

/**
 * Taille d'une case et position de la grille dans un espace de largeur × hauteur pixels. Sur un écran en hauteur, la grille est
 * couchée (x et y échangés) pour mieux remplir la place : `ecran(x, y)` donne le point à l'écran, `grille(px, py)` le chemin inverse.
 */
export function miseEnPage(largeur, hauteur) {
  const sur = (cols, rows) => Math.max(8, Math.min(largeur / (cols - 1 + 2 * MARGE), hauteur / (rows - 1 + 2 * MARGE)));
  const droit = sur(COLONNES, LIGNES), couche = sur(LIGNES, COLONNES);
  const transpose = couche > droit;
  const cell = transpose ? couche : droit;
  const cols = transpose ? LIGNES : COLONNES, rows = transpose ? COLONNES : LIGNES;
  const ox = (largeur - cell * (cols - 1)) / 2, oy = (hauteur - cell * (rows - 1)) / 2;
  return {
    cell, ox, oy, transpose,
    ecran: (x, y) => (transpose ? [ox + y * cell, oy + x * cell] : [ox + x * cell, oy + y * cell]),
    grille: (px, py) => { const a = (px - ox) / cell, b = (py - oy) / cell; return transpose ? [b, a] : [a, b]; },
  };
}

const COULEURS_LED = { 1.8: "#ff4d4d", 2: "#ffd84d", 2.1: "#5fd97a", 3: "#4da6ff" };

/** Couleur d'un point selon sa tension (0 V = bleu, tension maximale = orange). */
export function couleurTension(v, vmax) {
  const r = Math.max(0, Math.min(1, vmax > 0 ? v / vmax : 0));
  return `hsl(${215 - 190 * r}, 85%, ${48 + 12 * r}%)`;
}

/** Texte de la valeur d'un composant : « 470 Ω », « 9 V », « 100 µF »… `noms` : noms des couleurs de LED. */
export function etiquette(c, noms = []) {
  const x = valeur(c);
  switch (c.type) {
    case "pile": case "ampoule": return `${x} V`;
    case "resistance": return x >= 1000 ? `${x / 1000} kΩ` : `${x} Ω`;
    case "condensateur": return x >= 1e-3 ? `${x * 1e3} mF` : `${Math.round(x * 1e6)} µF`;
    case "led": return noms[VALEURS.led.indexOf(x)] ?? "";
    default: return "";
  }
}

/** Un composant dessiné le long de l'axe x, centré en (0,0), de longueur LONGUEUR·cell. `r` : résultat de la simulation (ou rien). */
export function symbole(ctx, c, cell, r, t = 0, couleurFil = "#8aa0b6") {
  const L = LONGUEUR * cell, demi = L / 2, corps = cell * 0.62;
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = Math.max(2, cell * 0.11);
  const trait = "#c7d6ea";
  const fil = (x1, x2) => { ctx.strokeStyle = couleurFil; ctx.beginPath(); ctx.moveTo(x1, 0); ctx.lineTo(x2, 0); ctx.stroke(); };
  const lum = r?.lum ?? 0;
  switch (c.type) {
    case "resistance": {
      fil(-demi, -corps); fil(corps, demi);
      ctx.strokeStyle = trait; ctx.fillStyle = "rgba(20,32,60,.9)";
      ctx.beginPath(); ctx.rect(-corps, -cell * 0.28, corps * 2, cell * 0.56); ctx.fill(); ctx.stroke();
      break;
    }
    case "pile": {
      fil(-demi, -cell * 0.2); fil(cell * 0.2, demi);
      ctx.strokeStyle = "#ffcb2e";
      ctx.beginPath(); ctx.moveTo(-cell * 0.2, -cell * 0.5); ctx.lineTo(-cell * 0.2, cell * 0.5); ctx.stroke(); // plaque + : longue
      ctx.lineWidth *= 1.6; ctx.beginPath(); ctx.moveTo(cell * 0.2, -cell * 0.28); ctx.lineTo(cell * 0.2, cell * 0.28); ctx.stroke(); // plaque − : courte et épaisse
      ctx.fillStyle = "#ffcb2e"; ctx.font = `800 ${Math.round(cell * 0.4)}px Inter, sans-serif`; ctx.textAlign = "center";
      ctx.fillText("+", -cell * 0.55, -cell * 0.45);
      break;
    }
    case "led": {
      fil(-demi, -cell * 0.35); fil(cell * 0.35, demi);
      const couleur = COULEURS_LED[valeur(c)] ?? "#ff4d4d";
      if (lum > 0.02) { ctx.shadowColor = couleur; ctx.shadowBlur = cell * (0.6 + 1.6 * lum); }
      ctx.beginPath(); ctx.moveTo(-cell * 0.35, -cell * 0.38); ctx.lineTo(-cell * 0.35, cell * 0.38); ctx.lineTo(cell * 0.35, 0); ctx.closePath();
      ctx.fillStyle = r?.grille ? "#2a2020" : lum > 0.02 ? couleur : "#1c2744"; ctx.globalAlpha = r?.grille ? 1 : 0.35 + 0.65 * Math.max(lum, lum > 0.02 ? 0 : 0.25); ctx.fill(); ctx.globalAlpha = 1;
      ctx.shadowBlur = 0; ctx.strokeStyle = r?.grille ? "#ff4d4d" : lum > 0.02 ? couleur : trait; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cell * 0.35, -cell * 0.4); ctx.lineTo(cell * 0.35, cell * 0.4); ctx.stroke();
      // deux petites flèches de lumière
      ctx.lineWidth *= 0.7; ctx.beginPath(); ctx.moveTo(cell * 0.05, -cell * 0.5); ctx.lineTo(cell * 0.3, -cell * 0.78); ctx.moveTo(cell * 0.3, -cell * 0.5); ctx.lineTo(cell * 0.55, -cell * 0.78); ctx.stroke();
      if (r?.grille) { ctx.strokeStyle = "#ff4d4d"; ctx.lineWidth = cell * 0.1; ctx.beginPath(); ctx.moveTo(-cell * 0.4, -cell * 0.4); ctx.lineTo(cell * 0.4, cell * 0.4); ctx.moveTo(cell * 0.4, -cell * 0.4); ctx.lineTo(-cell * 0.4, cell * 0.4); ctx.stroke(); }
      break;
    }
    case "ampoule": {
      fil(-demi, -cell * 0.5); fil(cell * 0.5, demi);
      if (lum > 0.02) { ctx.shadowColor = "#ffcb2e"; ctx.shadowBlur = cell * (0.8 + 2 * lum); }
      ctx.beginPath(); ctx.arc(0, 0, cell * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = lum > 0.02 ? `rgba(255,226,122,${0.25 + 0.75 * lum})` : "#1c2744"; ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = r?.grille ? "#ff4d4d" : lum > 0.02 ? "#ffcb2e" : trait; ctx.stroke();
      ctx.beginPath();
      if (r?.grille) { ctx.moveTo(-cell * 0.3, cell * 0.2); ctx.lineTo(-cell * 0.08, -cell * 0.05); ctx.moveTo(cell * 0.08, cell * 0.05); ctx.lineTo(cell * 0.3, -cell * 0.2); }
      else { ctx.moveTo(-cell * 0.35, -cell * 0.35); ctx.lineTo(cell * 0.35, cell * 0.35); ctx.moveTo(cell * 0.35, -cell * 0.35); ctx.lineTo(-cell * 0.35, cell * 0.35); }
      ctx.stroke();
      break;
    }
    case "interrupteur": {
      fil(-demi, -cell * 0.5); fil(cell * 0.5, demi);
      ctx.strokeStyle = trait; ctx.fillStyle = trait;
      for (const x of [-cell * 0.5, cell * 0.5]) { ctx.beginPath(); ctx.arc(x, 0, cell * 0.1, 0, Math.PI * 2); ctx.fill(); }
      ctx.beginPath(); ctx.moveTo(-cell * 0.5, 0);
      if (c.ouvert) ctx.lineTo(cell * 0.4, -cell * 0.45); else ctx.lineTo(cell * 0.5, 0);
      ctx.stroke();
      break;
    }
    case "buzzer": {
      fil(-demi, -cell * 0.5); fil(cell * 0.5, demi);
      ctx.beginPath(); ctx.arc(0, 0, cell * 0.5, 0, Math.PI * 2); ctx.fillStyle = r?.sonne ? "#143a3a" : "#1c2744"; ctx.fill();
      ctx.strokeStyle = r?.sonne ? "#14cbca" : trait; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, cell * 0.14, 0, Math.PI * 2); ctx.fillStyle = ctx.strokeStyle; ctx.fill();
      if (r?.sonne) for (let i = 0; i < 2; i++) { ctx.globalAlpha = 0.85 - i * 0.3 - 0.2 * Math.sin(t * 14); ctx.beginPath(); ctx.arc(0, 0, cell * (0.75 + i * 0.28), -0.8, 0.8); ctx.stroke(); }
      ctx.globalAlpha = 1;
      break;
    }
    case "condensateur": {
      fil(-demi, -cell * 0.18); fil(cell * 0.18, demi);
      ctx.strokeStyle = trait;
      ctx.beginPath(); ctx.moveTo(-cell * 0.18, -cell * 0.5); ctx.lineTo(-cell * 0.18, cell * 0.5); ctx.moveTo(cell * 0.18, -cell * 0.5); ctx.lineTo(cell * 0.18, cell * 0.5); ctx.stroke();
      if (r) { // la charge : un remplissage entre les plaques
        const pleine = Math.min(1, Math.abs(r.v) / 6);
        ctx.fillStyle = `rgba(56,232,255,${0.15 + 0.5 * pleine})`; ctx.fillRect(-cell * 0.18, -cell * 0.5, cell * 0.36, cell);
      }
      break;
    }
    default:
  }
  ctx.restore();
}

// couleurs du code des résistances : noir, marron, rouge, orange, jaune, vert, bleu, violet, gris, blanc
const BANDES = ["#111", "#7b3f00", "#e02424", "#f97316", "#facc15", "#22a447", "#2f5bea", "#9333ea", "#8b8b8b", "#f5f5f5"];
const bandesDe = (ohms) => { const e = Math.max(0, Math.floor(Math.log10(ohms)) - 1); const m = Math.round(ohms / 10 ** e); return [Math.floor(m / 10), m % 10, e]; };

/** Le même composant, mais dessiné comme un vrai (résistance à bagues de couleur, LED à dôme, ampoule à filament, pile…). */
export function symboleReel(ctx, c, cell, r, t = 0, couleurFil = "#8aa0b6") {
  const L = LONGUEUR * cell, demi = L / 2;
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = Math.max(2, cell * 0.11);
  const fil = (x1, x2) => { ctx.strokeStyle = couleurFil; ctx.beginPath(); ctx.moveTo(x1, 0); ctx.lineTo(x2, 0); ctx.stroke(); };
  const rect = (x, y, w, h, rayon) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, rayon); else ctx.rect(x, y, w, h); };
  const lum = r?.lum ?? 0;
  switch (c.type) {
    case "resistance": {
      const w = cell * 1.5, h = cell * 0.62;
      fil(-demi, -w / 2); fil(w / 2, demi);
      rect(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = "#d8b98a"; ctx.fill(); ctx.strokeStyle = "#a88a5c"; ctx.lineWidth = 1.5; ctx.stroke();
      const [a, b, m] = bandesDe(valeur(c));
      [[-0.45, a], [-0.2, b], [0.05, m]].forEach(([x, k]) => { ctx.fillStyle = BANDES[k]; ctx.fillRect(w * x - w * 0.045, -h / 2 + 1, w * 0.09, h - 2); });
      ctx.fillStyle = "#d4a017"; ctx.fillRect(w * 0.3 - w * 0.045, -h / 2 + 1, w * 0.09, h - 2);
      break;
    }
    case "pile": {
      const w = cell * 1.8, h = cell * 0.95;
      fil(-demi, -w / 2 - cell * 0.12); fil(w / 2, demi);
      rect(-w / 2 - cell * 0.14, -cell * 0.2, cell * 0.16, cell * 0.4, 3); ctx.fillStyle = "#d4d8de"; ctx.fill(); // plot + (côté borne A)
      rect(-w / 2, -h / 2, w, h, 6); ctx.fillStyle = "#1f2a44"; ctx.fill(); ctx.strokeStyle = "#4a5f8a"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#ffcb2e"; ctx.fillRect(-w / 2, -h / 2 + 3, w * 0.3, h - 6);
      ctx.fillStyle = "#1f2a44"; ctx.font = `800 ${Math.round(cell * 0.46)}px Inter, sans-serif`; ctx.textAlign = "center"; ctx.fillText("+", -w / 2 + w * 0.15, cell * 0.16);
      ctx.fillStyle = "#e6edf7"; ctx.font = `800 ${Math.round(cell * 0.4)}px Inter, sans-serif`; ctx.fillText(`${valeur(c)} V`, w * 0.15, cell * 0.14);
      break;
    }
    case "led": {
      const couleur = COULEURS_LED[valeur(c)] ?? "#ff4d4d", rr = cell * 0.46;
      fil(-demi, -cell * 0.1); fil(cell * 0.1, demi);
      if (lum > 0.02) { ctx.shadowColor = couleur; ctx.shadowBlur = cell * (0.7 + 2 * lum); }
      // dôme : demi-disque au-dessus de l'axe, collerette plate en dessous (le côté plat est la cathode, vers B)
      ctx.beginPath(); ctx.arc(0, 0, rr, Math.PI, 0); ctx.lineTo(rr, cell * 0.2); ctx.lineTo(-rr, cell * 0.2); ctx.closePath();
      ctx.globalAlpha = r?.grille ? 1 : 0.4 + 0.6 * Math.max(lum, lum > 0.02 ? 0 : 0.2);
      ctx.fillStyle = r?.grille ? "#2a2020" : lum > 0.02 ? couleur : `${couleur}`; ctx.fill(); ctx.globalAlpha = 1;
      ctx.shadowBlur = 0; ctx.strokeStyle = r?.grille ? "#ff4d4d" : "rgba(255,255,255,.55)"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = cell * 0.06; ctx.beginPath(); ctx.arc(-rr * 0.35, -rr * 0.2, rr * 0.5, Math.PI * 1.1, Math.PI * 1.55); ctx.stroke(); // reflet
      ctx.fillStyle = "#cfd6df"; ctx.fillRect(rr * 0.7, -rr * 0.2, rr * 0.3, cell * 0.4); // méplat côté cathode
      if (r?.grille) { ctx.strokeStyle = "#ff4d4d"; ctx.lineWidth = cell * 0.1; ctx.beginPath(); ctx.moveTo(-rr, -rr); ctx.lineTo(rr, cell * 0.2); ctx.moveTo(rr, -rr); ctx.lineTo(-rr, cell * 0.2); ctx.stroke(); }
      break;
    }
    case "ampoule": {
      fil(-demi, -cell * 0.55); fil(cell * 0.55, demi);
      if (lum > 0.02) { ctx.shadowColor = "#ffcb2e"; ctx.shadowBlur = cell * (0.9 + 2.2 * lum); }
      ctx.beginPath(); ctx.arc(0, -cell * 0.05, cell * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = lum > 0.02 ? `rgba(255,226,122,${0.3 + 0.7 * lum})` : "rgba(200,220,255,.12)"; ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = r?.grille ? "#ff4d4d" : "rgba(220,235,255,.8)"; ctx.lineWidth = 1.6; ctx.stroke();
      rect(-cell * 0.22, cell * 0.38, cell * 0.44, cell * 0.28, 2); ctx.fillStyle = "#9aa4b2"; ctx.fill(); // culot
      ctx.strokeStyle = lum > 0.02 ? "#fff2b0" : "#8b95a5"; ctx.lineWidth = Math.max(1.5, cell * 0.07);
      ctx.beginPath(); ctx.moveTo(-cell * 0.2, cell * 0.4);
      if (r?.grille) { ctx.lineTo(-cell * 0.12, -cell * 0.1); ctx.moveTo(cell * 0.12, -cell * 0.2); ctx.lineTo(cell * 0.2, cell * 0.4); }
      else { ctx.lineTo(-cell * 0.18, -cell * 0.1); ctx.lineTo(-cell * 0.09, cell * 0.0); ctx.lineTo(0, -cell * 0.15); ctx.lineTo(cell * 0.09, 0); ctx.lineTo(cell * 0.18, -cell * 0.1); ctx.lineTo(cell * 0.2, cell * 0.4); }
      ctx.stroke();
      break;
    }
    case "interrupteur": {
      const w = cell * 1.3, h = cell * 0.8;
      fil(-demi, -w / 2); fil(w / 2, demi);
      rect(-w / 2, -h / 2, w, h, 6); ctx.fillStyle = "#2b3240"; ctx.fill(); ctx.strokeStyle = "#5c6b82"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#cfd6df";
      for (const x of [-w / 2 + cell * 0.18, w / 2 - cell * 0.18]) { ctx.beginPath(); ctx.arc(x, cell * 0.12, cell * 0.08, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = c.ouvert ? "#ff8a8a" : "#7dff9a"; ctx.lineWidth = cell * 0.12;
      ctx.beginPath(); ctx.moveTo(-w / 2 + cell * 0.18, cell * 0.12); ctx.lineTo(c.ouvert ? w / 2 - cell * 0.3 : w / 2 - cell * 0.18, c.ouvert ? -cell * 0.28 : cell * 0.12); ctx.stroke();
      break;
    }
    case "buzzer": {
      fil(-demi, -cell * 0.55); fil(cell * 0.55, demi);
      ctx.beginPath(); ctx.arc(0, 0, cell * 0.55, 0, Math.PI * 2); ctx.fillStyle = "#15181f"; ctx.fill();
      ctx.strokeStyle = r?.sonne ? "#14cbca" : "#4a5568"; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, cell * 0.12, 0, Math.PI * 2); ctx.fillStyle = "#050608"; ctx.fill();
      ctx.fillStyle = "#cfd6df"; ctx.font = `800 ${Math.round(cell * 0.3)}px Inter, sans-serif`; ctx.textAlign = "center"; ctx.fillText("+", -cell * 0.33, -cell * 0.2);
      if (r?.sonne) for (let i = 0; i < 2; i++) { ctx.globalAlpha = 0.85 - i * 0.3 - 0.2 * Math.sin(t * 14); ctx.strokeStyle = "#14cbca"; ctx.beginPath(); ctx.arc(0, 0, cell * (0.8 + i * 0.28), -0.8, 0.8); ctx.stroke(); }
      ctx.globalAlpha = 1;
      break;
    }
    case "condensateur": {
      const w = cell * 0.95, h = cell * 0.9;
      fil(-demi, -w / 2); fil(w / 2, demi);
      rect(-w / 2, -h / 2, w, h, 5); ctx.fillStyle = "#1d3f8f"; ctx.fill(); ctx.strokeStyle = "#7da2ee"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#e6edf7"; ctx.fillRect(w / 2 - w * 0.28, -h / 2 + 2, w * 0.2, h - 4); // bande de la borne −
      ctx.fillStyle = "#1d3f8f"; ctx.font = `800 ${Math.round(cell * 0.4)}px Inter, sans-serif`; ctx.textAlign = "center"; ctx.fillText("−", w / 2 - w * 0.18, cell * 0.14);
      if (r) { const pleine = Math.min(1, Math.abs(r.v) / 6); ctx.fillStyle = `rgba(56,232,255,${0.5 * pleine})`; ctx.fillRect(-w / 2 + 2, -h / 2 + 2, w * 0.55, h - 4); }
      break;
    }
    default:
  }
  ctx.restore();
}

/**
 * Dessine tout le circuit.
 * @param {CanvasRenderingContext2D} ctx   (transformation = pixels CSS)
 * @param {object} circuit
 * @param {object} etat        résultat de la simulation { comps, tensions, surcharge }
 * @param {object} o           { largeur, hauteur, t, selection: { sorte, id } | null, noms, grille: true, apercu: fil en cours [[x,y],…] }
 */
export function dessinerCircuit(ctx, circuit, etat, o) {
  const { cell, ecran } = miseEnPage(o.largeur, o.hauteur);
  ctx.clearRect(0, 0, o.largeur, o.hauteur);
  if (o.grille !== false) {
    ctx.fillStyle = "rgba(120,160,210,.22)";
    for (let y = 0; y < LIGNES; y++) for (let x = 0; x < COLONNES; x++) { const [px, py] = ecran(x, y); ctx.fillRect(px - 1, py - 1, 2, 2); }
  }
  const tensions = etat?.tensions ?? new Map();
  const vmax = Math.max(1, ...[...tensions.values()].map(Math.abs));
  const coul = (p) => (tensions.size ? couleurTension(tensions.get(cle(p)) ?? 0, vmax) : "#4a6d9c");
  const courants = etat?.comps?.size ? courantsFils(circuit, etat) : new Map();
  const choisi = (sorte, id) => o.selection?.sorte === sorte && o.selection.id === id;

  // fils
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const degre = new Map();
  for (const f of circuit.fils) {
    for (const p of [f.a, f.b]) degre.set(cle(p), (degre.get(cle(p)) ?? 0) + 1);
    const [ax, ay] = ecran(f.a[0], f.a[1]), [bx, by] = ecran(f.b[0], f.b[1]);
    const g = ctx.createLinearGradient(ax, ay, bx, by);
    g.addColorStop(0, coul(f.a)); g.addColorStop(1, coul(f.b));
    ctx.lineWidth = Math.max(3, cell * 0.14) + (choisi("fil", f.id) ? 3 : 0);
    ctx.strokeStyle = choisi("fil", f.id) ? "#ffffff" : g;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
  }
  for (const c of circuit.composants) for (const p of bornes(c)) degre.set(cle(p), (degre.get(cle(p)) ?? 0) + 1);
  for (const [k, n] of degre) if (n >= 3) { const [x, y] = k.split(",").map(Number); const [px, py] = ecran(x, y); ctx.fillStyle = coul([x, y]); ctx.beginPath(); ctx.arc(px, py, cell * 0.17, 0, Math.PI * 2); ctx.fill(); }

  // composants
  for (const c of circuit.composants) {
    const [a, b] = bornes(c);
    const [pax, pay] = ecran(a[0], a[1]), [pbx, pby] = ecran(b[0], b[1]);
    const mx = (pax + pbx) / 2, my = (pay + pby) / 2;
    const ang = Math.atan2(pby - pay, pbx - pax);
    if (choisi("comp", c.id)) {
      ctx.save(); ctx.translate(mx, my); ctx.rotate(ang);
      ctx.strokeStyle = "#ffffff"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect?.(-cell * 1.65, -cell * 0.95, cell * 3.3, cell * 1.9, 10) ?? ctx.rect(-cell * 1.65, -cell * 0.95, cell * 3.3, cell * 1.9); ctx.stroke();
      ctx.restore();
    }
    ctx.save(); ctx.translate(mx, my); ctx.rotate(ang);
    const rv = etat?.comps?.get(c.id);
    (o.reel ? symboleReel : symbole)(ctx, c, cell, rv, o.t ?? 0, tensions.size ? couleurTension((tensions.get(cle(a)) + tensions.get(cle(b))) / 2 || 0, vmax) : "#6f8fbd");
    ctx.restore();
    // bornes
    for (const p of [a, b]) { const [qx, qy] = ecran(p[0], p[1]); ctx.fillStyle = coul(p); ctx.beginPath(); ctx.arc(qx, qy, cell * 0.11, 0, Math.PI * 2); ctx.fill(); }
    // étiquette (à côté, jamais à l'envers)
    const texte = etiquette(c, o.noms);
    if (texte) {
      ctx.fillStyle = "#9fb3cc"; ctx.font = `700 ${Math.round(cell * 0.46)}px Inter, sans-serif`; ctx.textAlign = "center";
      ctx.fillText(texte, mx, my + cell * 1.2);
    }
  }

  // courant : des points qui avancent dans les fils
  const temps = o.t ?? 0;
  for (const f of circuit.fils) {
    const i = courants.get(f.id) ?? 0;
    if (Math.abs(i) < 2e-5) continue;
    const vitesse = (1 + 5 * Math.min(1, Math.abs(i) / 0.08)) * Math.sign(i); // cases par seconde
    const dx = f.b[0] - f.a[0], dy = f.b[1] - f.a[1], long = Math.hypot(dx, dy), pas = 0.55;
    ctx.fillStyle = "#ffffff"; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 4;
    const decal = ((temps * vitesse) % pas + pas) % pas;
    for (let s = decal; s < long; s += pas) { const [qx, qy] = ecran(f.a[0] + (dx * s) / long, f.a[1] + (dy * s) / long); ctx.beginPath(); ctx.arc(qx, qy, Math.max(1.8, cell * 0.075), 0, Math.PI * 2); ctx.fill(); }
    ctx.shadowBlur = 0;
  }

  // fil en cours de tracé
  if (o.apercu?.length > 1) {
    ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.setLineDash([6, 5]); ctx.lineWidth = Math.max(3, cell * 0.12);
    ctx.beginPath(); o.apercu.forEach((p, k) => { const [qx, qy] = ecran(p[0], p[1]); k ? ctx.lineTo(qx, qy) : ctx.moveTo(qx, qy); }); ctx.stroke(); ctx.setLineDash([]);
  }
  if (etat?.surcharge) { ctx.fillStyle = `rgba(255,77,77,${0.1 + 0.07 * Math.sin((o.t ?? 0) * 10)})`; ctx.fillRect(0, 0, o.largeur, o.hauteur); }
}
