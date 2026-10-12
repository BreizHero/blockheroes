// Parcours : une suite de niveaux piochés dans plusieurs univers (src/parcours/*.json).
// Les univers restent indépendants ; un parcours ne fait que choisir l'ordre.
import "./styles/game.css";
import { createStorage } from "./storage.js";
import { messages } from "./ui/messages.js";
import { texteNiveau, texteParcours, textesDu } from "./i18n.js";

/** Étapes du parcours, reliées à leur jeu et à leur niveau (les étapes introuvables sont ignorées). */
export function etapesDu(parcours, games) {
  return parcours.etapes.map((e, n) => {
    const game = games.find((g) => g.id === e.jeu);
    const index = game?.levels.findIndex((l) => l.id === e.niveau) ?? -1;
    return index === -1 ? null : { n, game, index, level: game.levels[index], notion: e.notion };
  }).filter(Boolean);
}

/** Une étape est réussie si son niveau l'est dans son univers (même sauvegarde que le jeu seul). */
export function etapesReussies(etapes) {
  const cache = {};
  const progres = (id) => (cache[id] ??= createStorage(`blockheroes-${id}`).getProgress());
  return etapes.map((e) => !!progres(e.game.id)[e.level.id]);
}

/** Dans l'écran d'un jeu : remplace l'en-tête par celui du parcours. Utilisé par mountGame et mountMusique. */
export function brancherParcours(root, $, parcours, M) {
  $.eyebrow.textContent = parcours.label;
  $.back.textContent = M.backParcours;
  $.back.hidden = false;
  $.back.addEventListener("click", (e) => { e.preventDefault(); parcours.retour(); });
  root.querySelector(".bh-level-box").hidden = true;
  $.next.textContent = M.nextStep;
}

/**
 * Page d'un parcours : la liste des étapes, chacune ouvre le bon univers au bon niveau.
 * @param {(n: number) => string} linkTo  lien vers l'étape n
 */
export function mountParcours(root, parcours, games, { linkTo, onHome } = {}) {
  const M = messages();
  const etapes = etapesDu(parcours, games);
  const faites = etapesReussies(etapes);
  const nbFaites = faites.filter(Boolean).length;
  const prochaine = Math.max(0, faites.indexOf(false));
  root.innerHTML = `
    <section class="bh-home bh-parcours">
      <header class="bh-home-head">
        <p class="bh-eyebrow"><a class="bh-back" href="#">${M.back}</a>${M.parcoursEyebrow}</p>
        <h1></h1>
        <p class="bh-parcours-desc"></p>
        <div class="bh-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${etapes.length}" aria-valuenow="${nbFaites}">
          <span style="width:${(100 * nbFaites) / Math.max(1, etapes.length)}%"></span>
        </div>
        <small>${M.parcoursProgress(nbFaites, etapes.length)}</small>
      </header>
      <ol class="bh-steps"></ol>
    </section>`;
  root.querySelector("h1").textContent = texteParcours(parcours, "titre");
  root.querySelector(".bh-parcours-desc").textContent = texteParcours(parcours, "description");
  root.querySelector(".bh-back").addEventListener("click", (e) => { e.preventDefault(); onHome?.(); });
  const ol = root.querySelector(".bh-steps");
  etapes.forEach((e, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <a class="bh-step${faites[i] ? " done" : ""}${i === prochaine && !faites[i] ? " next" : ""}" href="${linkTo(i)}">
        <span class="bh-step-num" aria-hidden="true">${faites[i] ? "✓" : i + 1}</span>
        <span class="bh-step-text"><small></small><strong></strong></span>
        <span class="bh-step-tag"></span>
      </a>`;
    li.querySelector("small").textContent = textesDu(e.game).titre;
    li.querySelector("strong").textContent = texteNiveau(e.game, e.level, "titre");
    li.querySelector(".bh-step-tag").textContent = M.notions[e.notion] ?? "";
    li.querySelector("a").setAttribute("aria-label", `${i + 1}. ${textesDu(e.game).titre} : ${texteNiveau(e.game, e.level, "titre")}${faites[i] ? `, ${M.stepDone}` : ""}`);
    ol.append(li);
  });
  return { destroy() { root.innerHTML = ""; } };
}
