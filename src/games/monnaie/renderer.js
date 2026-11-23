// Dessin de la boutique de Lina : pièces et billets étiquetés dans la monnaie choisie, comptoir avec « payé / prix »,
// la subdivision de la monnaie (« 1 € = 100 c ») et, sur la page du jeu, le menu pour choisir la monnaie.
import { createGridRenderer } from "../../platform/grid-renderer.js";
import { paquet, getLang, LANGUE_PAR_DEFAUT } from "../../platform/i18n.js";
import { PAQUETS } from "../../langues/index.js";
import { VALEURS } from "./rules.js";
import { DEVISES, devise, choisirDevise, montant, etiquette, subdivision } from "./devise.js";
import hero from "./hero.svg";

// textes de la boutique dans la langue courante (repli sur l'anglais) : noms des monnaies, « Prix »…
const textes = () => ({ ...PAQUETS[LANGUE_PAR_DEFAUT].jeux.monnaie, ...paquet()?.jeux?.monnaie });
const court = () => textes().devises[devise()].court;

const OR = "#ffd600", ARGENT = "#d9e2ec", CUIVRE = "#e08a4f", BILLET = "#5fd97a";
const couleurPiece = (v) => (v >= 500 ? BILLET : v >= 100 ? OR : v >= 10 ? ARGENT : CUIVRE);

function piece(ctx, v, { glow, noGlow }, t, prise) {
  const lang = getLang();
  const texte = etiquette(v, lang, court());
  const c = couleurPiece(v);
  ctx.globalAlpha = prise ? 0.25 : 1;
  const y = prise ? 0 : Math.sin(t * 2.5 + v) * 1.5;
  glow(`${c}aa`, prise ? 0 : 10);
  ctx.fillStyle = `${c}2e`; ctx.strokeStyle = c; ctx.lineWidth = 2.4;
  ctx.beginPath();
  if (v >= 500) ctx.roundRect(-24, y - 13, 48, 26, 5); // billet
  else ctx.arc(0, y, v >= 100 ? 20 : 17, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  noGlow();
  ctx.fillStyle = c;
  ctx.font = `bold ${texte.length > 6 ? 9 : texte.length > 4 ? 11 : 14}px 'JetBrains Mono', monospace`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(texte, 0, y + 1);
  ctx.globalAlpha = 1;
}

const dessinerGrille = createGridRenderer({
  hero, accent: "#ffb347",
  deco(ctx, info) {
    const v = VALEURS[info.ch];
    if (v !== undefined) piece(ctx, v, info, info.t, info.used);
  },
  goal(ctx, t, cell, { glow, noGlow, view, level }) {
    // comptoir : ce que Lina a payé, et le prix demandé
    const lang = getLang(), prix = level.params.prix, total = view?.total ?? 0;
    glow("rgba(255,214,0,.6)", 12);
    ctx.strokeStyle = OR; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(-27, -22, 54, 44, 8); ctx.stroke();
    noGlow();
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "bold 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = total === prix ? "#5fd97a" : total > prix ? "#ff6b6b" : "#f1f5f9";
    ctx.fillText(montant(total, lang, court()), 0, -9);
    ctx.fillStyle = OR; ctx.fillRect(-20, 0, 40, 1.5);
    ctx.fillText(montant(prix, lang, court()), 0, 11);
  },
  overlay(ctx, { cell, level }) {
    // en haut : le prix demandé et la subdivision de la monnaie
    const lang = getLang(), T = textes();
    ctx.save();
    ctx.font = "bold 15px Outfit, system-ui, sans-serif"; ctx.textBaseline = "middle";
    ctx.direction = document.documentElement.dir === "rtl" ? "rtl" : "ltr";
    ctx.textAlign = "start";
    ctx.fillStyle = OR;
    const x = ctx.direction === "rtl" ? level.cols * cell - cell * 0.3 : cell * 0.3;
    ctx.fillText(`${T.etiquettes.prix} ${montant(level.params.prix, lang, court())}`, x, cell * 0.3);
    ctx.fillStyle = "#9fb3d1";
    ctx.fillText(subdivision(lang, court()), x, cell * 0.62);
    ctx.restore();
  },
});

/** Menu « Monnaie » au-dessus du dessin (seulement sur la page du jeu, pas dans l'aperçu de l'accueil). */
function ajouterChoix(canvas) {
  const carte = canvas.parentElement;
  if (!carte || carte.querySelector(".bh-devise")) return;
  const T = textes();
  const label = document.createElement("label");
  label.className = "bh-devise";
  label.style.cssText = "position:absolute;inset-inline-end:14px;top:10px;display:flex;gap:6px;align-items:center;font:600 13px Outfit,system-ui,sans-serif;color:#cfe3ff;z-index:2";
  const select = document.createElement("select");
  select.style.cssText = "background:#0b1a33;color:#ffd600;border:1px solid #ffb34766;border-radius:8px;padding:3px 6px;font:inherit";
  for (const code of DEVISES) {
    const o = document.createElement("option");
    o.value = code;
    o.textContent = T.devises[code].nom;
    select.append(o);
  }
  select.value = devise();
  select.addEventListener("change", () => choisirDevise(select.value));
  label.append(`${T.etiquettes.monnaie} `, select);
  carte.style.position = "relative";
  carte.append(label);
}

export function createRenderer(canvas, options) {
  const r = dessinerGrille(canvas, options);
  if (canvas.dataset?.ref === "stage") ajouterChoix(canvas);
  return r;
}
