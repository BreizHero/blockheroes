// « Crée ton niveau » : l'élève dessine un labyrinthe, le résout lui-même avec des blocs, puis partage un lien (voir partage.js).
// Page de la plateforme (#creer) : pas un jeu à part, elle fait jouer le jeu « labyrinthe » sur la carte dessinée.
import "./styles/game.css";
import "./styles/creer.css";
import { messages } from "./ui/messages.js";
import { mountGame } from "./mount-game.js";
import { verifierCarte, niveauPartage, encoder } from "./partage.js";

const COLONNES = 13, LIGNES = 9;
const OUTILS = ["#", ".", "R", "S"]; // mur, chemin, départ, sortie
const NOMS = { "#": "mur", ".": "chemin", R: "depart", S: "sortie" };

/** Carte de départ : un cadre de murs, l'intérieur libre, le départ en haut à gauche et la sortie en bas à droite. */
function carteVide() {
  const c = Array.from({ length: LIGNES }, (_, y) => Array.from({ length: COLONNES }, (_, x) => (x === 0 || y === 0 || x === COLONNES - 1 || y === LIGNES - 1 ? "#" : ".")));
  c[1][1] = "R"; c[LIGNES - 2][COLONNES - 2] = "S";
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
  const carte = carteVide();
  let outil = "#";
  let partie = null;
  let enCours = false;

  root.classList.add("bh-home", "bh-creer");
  root.innerHTML = `
    <header class="bh-home-head">
      <p class="bh-eyebrow"><a class="bh-back" data-ref="retourAccueil" href="#"></a></p>
      <h1></h1>
      <p data-ref="intro"></p>
    </header>
    <section data-ref="editeur" class="bh-creer">
      <div class="bh-creer-outils" role="group" data-ref="outils"></div>
      <div class="bh-creer-grille" data-ref="grille" role="grid"></div>
      <p class="bh-creer-message" data-ref="message" role="status"></p>
      <div class="bh-controls"><button class="bh-btn go" data-ref="tester"></button></div>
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
  vider.addEventListener("click", () => { carte.splice(0, carte.length, ...carteVide()); dessiner(); });
  $.outils.append(vider);
  function majOutils() { boutons.forEach((b, i) => b.setAttribute("aria-pressed", String(OUTILS[i] === outil))); }

  /* ----- grille : des boutons (accessibles au clavier), on peint en glissant ----- */
  const cases = [];
  function poser(x, y) {
    if (outil === "R" || outil === "S") for (const l of carte) for (let i = 0; i < l.length; i++) if (l[i] === outil) l[i] = ".";
    carte[y][x] = outil;
    dessiner();
  }
  for (let y = 0; y < LIGNES; y++) for (let x = 0; x < COLONNES; x++) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "bh-creer-case"; b.setAttribute("role", "gridcell");
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); enCours = true; poser(x, y); });
    b.addEventListener("pointerenter", () => { if (enCours && (outil === "#" || outil === ".")) poser(x, y); });
    b.addEventListener("click", (e) => { if (e.detail === 0) poser(x, y); }); // clavier : Entrée ou Espace
    $.grille.style.gridTemplateColumns = `repeat(${COLONNES}, auto)`;
    $.grille.append(b);
    cases.push(b);
  }
  const fin = () => { enCours = false; };
  window.addEventListener("pointerup", fin);
  function dessiner() {
    cases.forEach((b, i) => {
      const x = i % COLONNES, y = Math.floor(i / COLONNES), t = carte[y][x];
      b.dataset.t = t;
      b.setAttribute("aria-label", `${y + 1}, ${x + 1} : ${M.outils[NOMS[t]]}`);
    });
    $.message.textContent = "";
  }

  /* ----- test : l'élève résout son labyrinthe, puis reçoit un lien ----- */
  $.tester.addEventListener("click", () => {
    const lignes = carte.map((l) => l.join(""));
    const erreur = verifierCarte(lignes);
    if (erreur) { $.message.textContent = M.erreurs[erreur]; return; }
    $.editeur.hidden = true; $.test.hidden = false; $.partage.hidden = true;
    const niveau = niveauPartage(game, { carte: lignes, blocs: 99 }, "creer");
    partie = mountGame($.jeu, { ...game, levels: [niveau] }, {
      storageKey: "blockheroes-creer",
      onWin: ({ blocks }) => {
        const code = encoder(lignes, blocks);
        const url = new URL(location.href);
        url.hash = `partage/${code}`;
        $.partageTitre.textContent = M.partage.titre(blocks);
        $.partageTexte.textContent = M.partage.texte;
        $.lien.value = url.href;
        $.partage.hidden = false;
        $.copier.textContent = M.copier;
      },
    });
  });
  $.retour.addEventListener("click", () => { partie?.destroy(); partie = null; $.test.hidden = true; $.editeur.hidden = false; });
  $.copier.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($.lien.value); $.copier.textContent = M.partage.copie; } catch { $.lien.select(); }
  });

  majOutils();
  dessiner();
  return {
    destroy() {
      window.removeEventListener("pointerup", fin);
      partie?.destroy();
      root.innerHTML = "";
      root.classList.remove("bh-home", "bh-creer");
    },
  };
}
