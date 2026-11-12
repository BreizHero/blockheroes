// « Crée ton niveau » : l'élève dessine un labyrinthe, le résout lui-même avec des blocs, puis partage un lien (voir partage.js).
// Page de la plateforme (#creer) : pas un jeu à part, elle fait jouer le jeu « labyrinthe » sur la carte dessinée.
import "./styles/game.css";
import "./styles/creer.css";
import { messages } from "./ui/messages.js";
import { mountGame } from "./mount-game.js";
import { verifierCarte, niveauPartage, encoder, BLOCS, DIRECTIONS } from "./partage.js";

const TAILLES = [[9, 7], [13, 9], [17, 11], [21, 13]]; // colonnes × lignes (impaires : un labyrinthe aléatoire tient exactement)
const FLECHES = { est: "→", sud: "↓", ouest: "←", nord: "↑" };
const CLES_BLOCS = { avancer: "avancer", tourner_gauche: "gauche", tourner_droite: "droite", repeter: "repeter", jusqua: "jusqua", si: "si", si_sinon: "sinon" };
const OUTILS = ["#", ".", "R", "S"]; // mur, chemin, départ, sortie
const NOMS = { "#": "mur", ".": "chemin", R: "depart", S: "sortie" };

/** Carte de départ : un cadre de murs, l'intérieur libre, le départ en haut à gauche et la sortie en bas à droite. */
function carteVide(colonnes, lignes, plein = false) {
  const c = Array.from({ length: lignes }, (_, y) => Array.from({ length: colonnes }, (_, x) => (plein || x === 0 || y === 0 || x === colonnes - 1 || y === lignes - 1 ? "#" : ".")));
  c[1][1] = "R"; c[lignes - 2][colonnes - 2] = "S";
  return c;
}

/**
 * @param {HTMLElement} root
 * @param {object} game   le jeu « labyrinthe » (ses règles et son dessin servent au test)
 * @param {object} [options]
 * @param {Function} [options.onHome]
 */
export function mountCreer(root, game, { onHome } = {}) {
  const M = messages().creer;
  let [colonnes, lignes] = TAILLES[1];
  let carte = carteVide(colonnes, lignes);
  let outil = "#";
  let direction = "est";
  let max = 0;
  const outils = new Set(Object.values(BLOCS));
  let partie = null;
  let enCours = false;

  root.classList.add("bh-home", "bh-creer");
  root.innerHTML = `
    <header class="bh-home-head">
      <p class="bh-eyebrow"><a class="bh-back" data-ref="retourAccueil" href="#"></a></p>
      <h1></h1>
      <p data-ref="intro"></p>
    </header>
    <section data-ref="editeur" class="bh-creer-editeur">
      <div class="bh-creer-gauche">
        <div class="bh-creer-panneau">
          <div class="bh-creer-outils" role="group" data-ref="outils"></div>
          <div class="bh-creer-options" data-ref="options"></div>
        </div>
        <p class="bh-creer-message" data-ref="message" role="status"></p>
        <div class="bh-controls"><button class="bh-btn go" data-ref="tester"></button></div>
      </div>
      <div class="bh-creer-zone"><div class="bh-creer-grille" data-ref="grille" role="grid"></div></div>
    </section>
    <section data-ref="test" class="bh-creer-test" hidden>
      <div class="bh-controls"><button class="bh-btn" data-ref="retour"></button></div>
      <div data-ref="jeu"></div>
      <div class="bh-creer-partage" data-ref="partage" hidden>
        <h2 data-ref="partageTitre"></h2>
        <p data-ref="partageTexte"></p>
        <input data-ref="lien" readonly aria-label="">
        <div class="bh-controls"><button class="bh-btn primary" data-ref="copier"></button></div>
      </div>
    </section>`;
  const $ = Object.fromEntries([...root.querySelectorAll("[data-ref]")].map((e) => [e.dataset.ref, e]));
  $.retourAccueil.textContent = messages().back;
  $.retourAccueil.addEventListener("click", (e) => { e.preventDefault(); onHome?.(); });
  root.querySelector("h1").textContent = M.titre;
  $.intro.textContent = M.intro;
  $.tester.textContent = M.tester;
  $.retour.textContent = M.retour;
  $.copier.textContent = M.copier;
  $.lien.setAttribute("aria-label", M.partage.lien);
  $.grille.setAttribute("aria-label", M.grilleLabel);

  /* ----- options du niveau : taille, direction de départ, blocs permis, limite de blocs ----- */
  const champ = (texte, controle) => {
    const l = document.createElement("label");
    l.className = "bh-creer-champ";
    const t = document.createElement("span"); t.textContent = texte;
    l.append(t, controle);
    $.options.append(l);
    return l;
  };
  const liste = (valeurs, courante, quandChange) => {
    const sel = document.createElement("select");
    for (const [valeur, texte] of valeurs) { const o = document.createElement("option"); o.value = valeur; o.textContent = texte; o.selected = String(valeur) === String(courante); sel.append(o); }
    sel.addEventListener("change", () => quandChange(sel.value));
    return sel;
  };
  champ(M.taille, liste(TAILLES.map(([c, l], i) => [i, `${c} × ${l}`]), 1, (i) => { [colonnes, lignes] = TAILLES[i]; carte = carteVide(colonnes, lignes); construireGrille(); }));
  champ(M.directionTitre, liste(Object.values(DIRECTIONS).map((d) => [d, FLECHES[d]]), direction, (d) => { direction = d; }));
  const limite = document.createElement("input");
  limite.type = "number"; limite.min = "0"; limite.max = "99"; limite.value = "0";
  limite.addEventListener("input", () => { max = Math.min(99, Math.max(0, Math.round(Number(limite.value) || 0))); });
  champ(M.max, limite);
  const blocs = document.createElement("fieldset");
  blocs.className = "bh-creer-blocs";
  const legende = document.createElement("legend"); legende.textContent = M.blocsTitre;
  blocs.append(legende);
  for (const bloc of Object.values(BLOCS)) {
    const l = document.createElement("label");
    const c = document.createElement("input"); c.type = "checkbox"; c.checked = true; c.disabled = bloc === "avancer"; // sans « avancer », impossible de gagner
    c.addEventListener("change", () => { if (c.checked) outils.add(bloc); else outils.delete(bloc); });
    l.append(c, ` ${M.blocsNoms[CLES_BLOCS[bloc]]}`);
    blocs.append(l);
  }
  $.options.append(blocs);

  /* ----- outils ----- */
  const boutons = OUTILS.map((o) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "bh-btn"; b.textContent = M.outils[NOMS[o]];
    b.addEventListener("click", () => { outil = o; majOutils(); });
    $.outils.append(b);
    return b;
  });
  const vider = document.createElement("button");
  vider.type = "button"; vider.className = "bh-btn"; vider.textContent = M.vider;
  vider.addEventListener("click", () => { carte = carteVide(colonnes, lignes); dessiner(); });
  $.outils.append(vider);
  const murs = document.createElement("button");
  murs.type = "button"; murs.className = "bh-btn"; murs.textContent = M.murs;
  murs.addEventListener("click", () => { carte = carteVide(colonnes, lignes, true); dessiner(); });
  $.outils.append(murs);
  const aleatoire = document.createElement("button");
  aleatoire.type = "button"; aleatoire.className = "bh-btn"; aleatoire.textContent = M.aleatoire;
  aleatoire.addEventListener("click", () => {
    const [{ carte: c }] = game.rules.generer({ nombre: 1, largeur: (colonnes - 1) / 2, hauteur: (lignes - 1) / 2, graine: String(Math.random()) });
    carte = c.map((l) => [...l]);
    dessiner();
  });
  $.outils.append(aleatoire);
  function majOutils() { boutons.forEach((b, i) => b.setAttribute("aria-pressed", String(OUTILS[i] === outil))); }

  /* ----- grille : des boutons (accessibles au clavier), on peint en glissant ----- */
  let cases = [];
  function poser(x, y) {
    if (outil === "R" || outil === "S") for (const l of carte) for (let i = 0; i < l.length; i++) if (l[i] === outil) l[i] = ".";
    carte[y][x] = outil;
    dessiner();
  }
  function construireGrille() {
    $.grille.textContent = "";
    cases = [];
    // la taille d'une case se déduit de la place disponible (voir creer.css)
    $.grille.style.setProperty("--cols", colonnes);
    $.grille.style.setProperty("--rows", lignes);
    for (let y = 0; y < lignes; y++) for (let x = 0; x < colonnes; x++) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "bh-creer-case"; b.setAttribute("role", "gridcell");
      b.addEventListener("pointerdown", (e) => { e.preventDefault(); enCours = true; poser(x, y); });
      b.addEventListener("pointerenter", () => { if (enCours && (outil === "#" || outil === ".")) poser(x, y); });
      b.addEventListener("click", (e) => { if (e.detail === 0) poser(x, y); }); // clavier : Entrée ou Espace
      $.grille.append(b);
      cases.push(b);
    }
    dessiner();
  }
  const fin = () => { enCours = false; };
  window.addEventListener("pointerup", fin);
  function dessiner() {
    cases.forEach((b, i) => {
      const x = i % colonnes, y = Math.floor(i / colonnes), t = carte[y][x];
      b.dataset.t = t;
      b.setAttribute("aria-label", `${y + 1}, ${x + 1} : ${M.outils[NOMS[t]]}`);
    });
    $.message.textContent = "";
  }

  /* ----- test : l'élève résout son labyrinthe, puis reçoit un lien ----- */
  $.tester.addEventListener("click", () => {
    const textes = carte.map((l) => l.join(""));
    const erreur = verifierCarte(textes);
    if (erreur) { $.message.textContent = M.erreurs[erreur]; return; }
    $.editeur.hidden = true; $.test.hidden = false; $.partage.hidden = true;
    root.classList.add("en-test"); root.classList.remove("partage-visible");
    if (!outils.has("avancer")) { $.message.textContent = M.erreurs.outils; return; }
    const reglages = { direction, outils: [...outils], max };
    const niveau = niveauPartage(game, { carte: textes, blocs: 99, ...reglages }, "creer");
    partie = mountGame($.jeu, { ...game, levels: [niveau] }, {
      storageKey: "blockheroes-creer",
      onWin: ({ blocks }) => {
        const code = encoder(textes, blocks, { direction, outils: [...outils], max });
        const url = new URL(location.href);
        url.hash = `partage/${code}`;
        $.partageTitre.textContent = M.partage.titre(blocks);
        $.partageTexte.textContent = M.partage.texte;
        $.lien.value = url.href;
        $.partage.hidden = false;
        root.classList.add("partage-visible");
        $.copier.textContent = M.copier;
      },
    });
  });
  $.retour.addEventListener("click", () => { partie?.destroy(); partie = null; $.test.hidden = true; $.editeur.hidden = false; root.classList.remove("en-test", "partage-visible"); });
  $.copier.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($.lien.value); $.copier.textContent = M.partage.copie; } catch { $.lien.select(); }
  });

  majOutils();
  construireGrille();
  return {
    destroy() {
      window.removeEventListener("pointerup", fin);
      partie?.destroy();
      root.innerHTML = "";
      root.classList.remove("bh-home", "bh-creer", "en-test", "partage-visible");
    },
  };
}
