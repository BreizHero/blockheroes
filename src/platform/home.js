// Page d'accueil : une carte par jeu, avec un aperçu dessiné par le jeu lui-même.
import "./styles/game.css";
import { createStorage } from "./storage.js";
import { messages } from "./ui/messages.js";
import { texteParcours, textesDu } from "./i18n.js";
import { etapesDu, etapesReussies } from "./parcours.js";

const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>';

/**
 * @param {HTMLElement} root
 * @param {Array} games            liste des jeux (src/games/index.js)
 * @param {(id: string) => string} linkTo   lien vers un jeu (par défaut : "#<id>")
 * @param {object} [options]
 * @param {Array}  [options.liens]     activités extérieures ({ id, url, textes }) affichées après les jeux
 * @param {Array}  [options.parcours]  parcours (src/parcours) affichés avant les jeux
 * @param {(id: string) => string} [options.lienParcours]  lien vers un parcours (par défaut : "#parcours/<id>")
 * @param {string} [options.creer]    adresse de la page « Crée ton niveau » : ajoute sa carte après les jeux
 */
export function mountHome(root, games, linkTo = (id) => `#${id}`, { liens = [], parcours = [], lienParcours = (id) => `#parcours/${id}`, creer = null } = {}) {
  const M = messages();
  root.innerHTML = `
    <section class="bh-home">
      <header class="bh-home-head">
        <p class="bh-eyebrow">${M.homeEyebrow}</p>
        <h1>Block<span>Heroes</span></h1>
        <p>${M.homeIntro}</p>
      </header>
      <div class="bh-section" ${parcours.length ? "" : "hidden"}>
        <h2>${M.parcoursSection}</h2>
        <p>${M.parcoursIntro}</p>
        <div class="bh-paths"></div>
      </div>
      <h2 class="bh-section-title" ${parcours.length ? "" : "hidden"}>${M.universSection}</h2>
      <div class="bh-games"></div>
    </section>`;
  const paths = root.querySelector(".bh-paths");
  for (const p of parcours) {
    const etapes = etapesDu(p, games);
    const done = etapesReussies(etapes).filter(Boolean).length;
    const univers = [...new Set(etapes.map((e) => textesDu(e.game).titre))];
    const card = document.createElement("a");
    card.className = "bh-path-card";
    card.href = lienParcours(p.id);
    card.innerHTML = `
      <h3></h3>
      <p></p>
      <div class="bh-tags">${univers.map((u) => `<span>${u}</span>`).join("")}</div>
      <div class="bh-progress" aria-hidden="true"><span style="width:${(100 * done) / Math.max(1, etapes.length)}%"></span></div>
      <div class="bh-game-foot">
        <small>${M.parcoursProgress(done, etapes.length)}</small>
        <span class="bh-btn go">${ICON_PLAY}${done ? M.continue : M.start}</span>
      </div>`;
    card.querySelector("h3").textContent = texteParcours(p, "titre");
    card.querySelector("p").textContent = texteParcours(p, "description");
    paths.append(card);
  }
  const list = root.querySelector(".bh-games");
  const frames = [];
  for (const game of games) {
    const progress = createStorage(`blockheroes-${game.id}`).getProgress();
    const T = textesDu(game);
    const done = game.levels.filter((l) => progress[l.id]).length;
    const card = document.createElement("a");
    card.className = "bh-game-card";
    card.href = linkTo(game.id);
    card.innerHTML = `
      <div class="bh-game-preview"><canvas aria-hidden="true"></canvas></div>
      <h2></h2>
      <p></p>
      <div class="bh-tags">${T.notions.map((n) => `<span>${n}</span>`).join("")}</div>
      <div class="bh-game-foot">
        <small>${game.libre ? "" : M.progress(done, game.levels.length)}</small>
        <span class="bh-btn go">${ICON_PLAY}${done ? M.continue : M.play}</span>
      </div>`;
    card.querySelector("h2").textContent = T.titre;
    card.querySelector("p").textContent = T.accroche;
    card.setAttribute("aria-label", game.libre ? T.titre : M.cardLabel(T.titre, done, game.levels.length));
    list.append(card);

    // aperçu : dessiné par le jeu s'il le propose (studio musique), sinon le dernier niveau, héros au départ
    if (game.preview) { frames.push(game.preview(card.querySelector("canvas"))); continue; }
    const level = game.levels[game.levels.length - 1];
    const renderer = game.createRenderer(card.querySelector("canvas"), { cell: 40 });
    renderer.setLevel(level);
    const view = { x: level.start.x, y: level.start.y, ang: level.dir * 90, targets: new Set(level.targets), bump: 0, flash: 0, walk: 0, done: false, effect: null };
    frames.push(() => renderer.draw(view, performance.now() / 1000));
  }
  if (creer) {
    const C = M.creer.carte;
    const card = document.createElement("a");
    card.className = "bh-game-card bh-link-card";
    card.href = creer;
    card.innerHTML = `
      <h2></h2>
      <p></p>
      <div class="bh-game-foot"><small></small><span class="bh-btn">${ICON_PLAY}${C.bouton}</span></div>`;
    card.querySelector("h2").textContent = C.titre;
    card.querySelector("p").textContent = C.accroche;
    list.append(card);
  }
  for (const lien of liens) {
    const T = textesDu(lien);
    const card = document.createElement("a");
    card.className = "bh-game-card bh-link-card";
    card.href = lien.url;
    card.target = "_blank";
    card.rel = "noopener";
    card.innerHTML = `
      <h2></h2>
      <p></p>
      <div class="bh-game-foot"><small>↗ ${new URL(lien.url).host}</small><span class="bh-btn">${T.bouton} ↗</span></div>`;
    card.querySelector("h2").textContent = T.titre;
    card.querySelector("p").textContent = T.accroche;
    list.append(card);
  }
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  const loop = () => { frames.forEach((f) => f()); if (!reduceMotion) frame = requestAnimationFrame(loop); };
  loop();
  return { destroy() { cancelAnimationFrame(frame); root.innerHTML = ""; } };
}
