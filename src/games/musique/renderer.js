// Frise du studio musique : une ligne par piste, une couleur par note, la tête de lecture qui avance.
import { NOTES } from "./engine.js";

const COULEURS = {
  do: "#ff6b6b", re: "#ff9f43", mi: "#ffd23f", fa: "#5fd97a", sol: "#2dd4bf", la: "#4cc9f0", si: "#a78bfa", do_aigu: "#ff8fd8",
  sol_grave: "#1fa391", la_grave: "#3a9cc0", si_grave: "#8467d6",
};
const BATTERIE = { boum: "#f472b6", tchak: "#fde68a", tss: "#7af3f1", clap: "#fb923c", triangle: "#e5e7eb", cloche: "#fbbf24" };
const EFFET = "#86efac"; // bruitages (animaux, nature) du studio libre
const MIN_MIDI = NOTES.sol_grave;
const MAX_MIDI = NOTES.do_aigu;

export function createRenderer(canvas, { dpr = 2, compact = false } = {}) {
  const ctx = canvas.getContext("2d");
  let largeur = 560;
  let textes = { vide: "", piste: (i) => `${i}` };

  function roundRect(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  /**
   * partition : résultat de compile() ; tete : position de lecture en temps (ou null) ;
   * options : { minTemps, fantome } (fantome = partition modèle, dessinée en pointillés)
   */
  function draw(partition, tete = null, { minTemps = 8, modeModele = false } = {}) {
    const pistes = partition.pistes.length ? partition.pistes : [{ events: [] }];
    const haut = compact ? 54 : 74;
    const marge = compact ? 10 : 34;
    const total = Math.max(minTemps, Math.ceil(partition.duree || 0));
    const H = 26 + pistes.length * (haut + 10);
    const W = largeur;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr; canvas.height = H * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const x0 = marge;
    const pas = (W - x0 - 8) / total;
    const X = (temps) => x0 + temps * pas;

    // graduation des temps
    ctx.font = "700 10px Inter, system-ui, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (let b = 0; b <= total; b++) {
      const fort = b % 4 === 0;
      ctx.strokeStyle = fort ? "rgba(122,243,241,.22)" : "rgba(122,243,241,.08)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X(b), 18); ctx.lineTo(X(b), H - 4); ctx.stroke();
      if (fort && b < total && pas * 4 > 22) { ctx.fillStyle = "#8aa0b6"; ctx.fillText(String(b + 1), X(b) + 8, 9); }
    }

    pistes.forEach((piste, i) => {
      const y = 22 + i * (haut + 10);
      roundRect(x0 - 2, y, W - x0 - 6, haut, 12);
      ctx.fillStyle = modeModele ? "rgba(255,214,0,.06)" : "rgba(16,32,64,.55)"; ctx.fill();
      ctx.strokeStyle = modeModele ? "rgba(255,214,0,.35)" : "rgba(126,250,255,.16)"; ctx.lineWidth = 1; ctx.stroke();
      if (!compact) {
        ctx.fillStyle = "#ffe28b"; ctx.font = "900 13px Inter, system-ui, sans-serif";
        ctx.fillText(textes.piste(i + 1), 14, y + haut / 2);
      }
      for (const e of piste.events) {
        const actif = tete !== null && tete >= e.t && tete < e.t + e.dur;
        const w = Math.max(4, e.dur * pas - 3);
        let h, yy, couleur;
        if (e.kind === "son") {
          couleur = BATTERIE[e.son] ?? (e.instrument === "effets" ? EFFET : "#fff"); h = haut * 0.34; yy = y + haut - h - 6;
        } else {
          couleur = COULEURS[e.son] ?? "#fff"; h = Math.max(8, haut * 0.2);
          const k = (e.midi - MIN_MIDI) / (MAX_MIDI - MIN_MIDI);
          yy = y + 6 + (1 - k) * (haut - h - 12);
        }
        ctx.save();
        if (actif) { ctx.shadowColor = couleur; ctx.shadowBlur = 16; }
        roundRect(X(e.t) + 1.5, yy, w, h, e.kind === "son" ? h / 2 : 5);
        ctx.globalAlpha = actif ? 1 : 0.82;
        ctx.fillStyle = couleur; ctx.fill();
        if (actif) { ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke(); }
        ctx.restore();
      }
    });

    if (!partition.pistes.some((p) => p.events.length) && textes.vide && !compact) {
      ctx.fillStyle = "#8aa0b6"; ctx.font = "600 13px Inter, system-ui, sans-serif";
      ctx.fillText(textes.vide, (x0 + W) / 2, 22 + haut / 2);
    }
    if (tete !== null) {
      ctx.strokeStyle = "#12f3ff"; ctx.lineWidth = 2;
      ctx.shadowColor = "#12f3ff"; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(X(Math.min(tete, total)), 16); ctx.lineTo(X(Math.min(tete, total)), H - 2); ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  return {
    draw,
    setWidth(w) { largeur = Math.max(260, Math.round(w)); },
    setTextes(t) { textes = { ...textes, ...t }; },
  };
}
