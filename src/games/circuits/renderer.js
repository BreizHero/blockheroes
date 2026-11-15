// Écran de mesure du labo des circuits (comme un oscilloscope) : tension et courant du composant choisi au fil du temps,
// et la barre qui se remplit tant que le circuit atteint l'objectif.
const L = 640, H = 440;

export function createRenderer(canvas, { dpr = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  canvas.width = L * dpr; canvas.height = H * dpr;

  function courbe(x, y, w, h, points, cle, couleur, titre, unite, echelle) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = "rgba(4,13,31,.7)"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(120,160,210,.25)"; ctx.lineWidth = 1;
    for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(0, (h * k) / 4); ctx.lineTo(w, (h * k) / 4); ctx.stroke(); }
    ctx.fillStyle = couleur; ctx.font = "700 15px Inter, sans-serif"; ctx.textAlign = "left"; ctx.fillText(titre, 8, 18);
    const vals = points.map((p) => p[cle] * echelle);
    const max = Math.max(1e-9, ...vals.map(Math.abs));
    const haut = Math.ceil(max * 1.15 * 10) / 10 || 1;
    ctx.textAlign = "right"; ctx.fillStyle = "#9fb3cc"; ctx.font = "12px Inter, sans-serif"; ctx.fillText(`${haut.toFixed(haut < 10 ? 1 : 0)} ${unite}`, w - 6, 16);
    if (vals.length > 1) {
      ctx.strokeStyle = couleur; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.shadowColor = couleur; ctx.shadowBlur = 6;
      ctx.beginPath();
      vals.forEach((v, k) => { const px = (k / (vals.length - 1)) * w, py = h - 8 - ((v / haut + 1e-12) * (h - 30)); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * @param {object} d  { titre, valeur, resultat: { v, i, p } | null, historique: [{ v, i }], tenu: 0..1, message, textes: { mesure, tension, courant, puissance } }
   */
  function draw(d) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L, H);
    ctx.textAlign = "center";
    if (!d.resultat) {
      ctx.fillStyle = "#9fb3cc"; ctx.font = "700 20px Inter, sans-serif";
      const mots = d.textes.mesure.split(" "), lignes = [];
      let ligne = "";
      for (const m of mots) { if ((ligne + " " + m).length > 30) { lignes.push(ligne); ligne = m; } else ligne = ligne ? `${ligne} ${m}` : m; }
      lignes.push(ligne);
      lignes.forEach((t, k) => ctx.fillText(t, L / 2, H / 2 - 30 + k * 28));
    } else {
      ctx.fillStyle = "#ffffff"; ctx.font = "800 22px Inter, sans-serif"; ctx.fillText(`${d.titre}${d.valeur ? ` · ${d.valeur}` : ""}`, L / 2, 30);
      const r = d.resultat;
      const mesure = [[d.textes.tension, `${r.v.toFixed(2)} V`, "#ffd84d"], [d.textes.courant, `${(r.i * 1000).toFixed(Math.abs(r.i) < 0.1 ? 1 : 0)} mA`, "#38e8ff"], [d.textes.puissance, `${(r.p * 1000).toFixed(r.p < 0.1 ? 1 : 0)} mW`, "#5fd97a"]];
      mesure.forEach(([nom, val, c], k) => {
        const x = 110 + k * 210;
        ctx.fillStyle = "#9fb3cc"; ctx.font = "600 13px Inter, sans-serif"; ctx.fillText(nom, x, 60);
        ctx.fillStyle = c; ctx.font = "800 24px 'JetBrains Mono', monospace"; ctx.fillText(val, x, 90);
      });
      courbe(20, 108, L - 40, 130, d.historique, "v", "#ffd84d", d.textes.tension, "V", 1);
      courbe(20, 250, L - 40, 130, d.historique, "i", "#38e8ff", d.textes.courant, "mA", 1000);
    }
    // barre de réussite
    if (d.tenu !== null && d.tenu !== undefined) {
      ctx.fillStyle = "rgba(15,32,64,.9)"; ctx.fillRect(20, H - 38, L - 40, 14);
      ctx.fillStyle = d.tenu >= 1 ? "#5fd97a" : "#14cbca"; ctx.fillRect(20, H - 38, (L - 40) * Math.min(1, d.tenu), 14);
    }
  }
  return { draw };
}
