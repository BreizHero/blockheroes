// Monte un jeu BlockHeroes dans n'importe quel élément HTML.
//   import { mountGame } from "./platform/mount-game.js";
//   import crabe from "./games/crabe/index.js";
//   const partie = mountGame(document.querySelector("#jeu"), crabe);

import * as Blockly from "blockly/core";
import "blockly/blocks"; // blocs officiels (variables, logique, maths, boucles, procédures, listes)
import * as Fr from "blockly/msg/fr";
import * as En from "blockly/msg/en";
import * as De from "blockly/msg/de";
import * as Hi from "blockly/msg/hi";
import * as Ru from "blockly/msg/ru";
import * as Ar from "blockly/msg/ar";

import "./styles/game.css";
import { registerBlocks, toolboxFor, START_BLOCK } from "./blocks.js";
import { createTheme } from "./theme.js";
import { workspaceToProgram } from "./program.js";
import { programToJs } from "./javascript.js";
import { programToPython } from "./python.js";
import { chargerProgramme } from "./depart.js";
import { simulateAll } from "./engine.js";
import { createAnimator } from "./animator.js";
import { createStorage } from "./storage.js";
import { audio } from "./audio.js";
import { gameTemplate, collectRefs, STAR } from "./ui/template.js";
import { messages } from "./ui/messages.js";
import { brancherParcours } from "./parcours.js";
import { getLang, direction, texteNiveau, textesDu } from "./i18n.js";
import { mode } from "./mode.js";
import { parler, taire, voixDisponible } from "./voix.js";

// Traductions officielles de Blockly (menus, clic droit…), une par langue de i18n.js.
const BLOCKLY_MSG = { fr: Fr, en: En, de: De, hi: Hi, ru: Ru, ar: Ar };
let theme = null;
// échelle des blocs au départ [téléphone, grand écran] : plus gros pour les petits (pictogrammes)
const ECHELLE = { mots: [0.62, 0.78], mixte: [0.8, 1], images: [0.9, 1.15] };

/**
 * @param {HTMLElement} root   élément qui accueille le jeu
 * @param {object} game        un jeu (src/games/<jeu>/index.js)
 * @param {object} [options]
 * @param {string}   [options.storageKey]  préfixe de sauvegarde (par défaut : blockheroes-<jeu>)
 * @param {number}   [options.startLevel]  index du niveau de départ (sinon : premier non réussi)
 * @param {Function} [options.onHome]      si fourni, affiche « ← Tous les jeux » et l'appelle au clic
 * @param {object}   [options.parcours]    { label, retour(), suivant() | null } : le jeu est une étape d'un parcours
 * @param {Function} [options.onWin]       appelée à chaque victoire avec { level, blocks, stars, program } (ex. « Crée ton niveau »)
 * La langue est celle de i18n.js au moment du montage : pour en changer, appeler destroy() puis remonter le jeu.
 */
export function mountGame(root, game, options = {}) {
  const levels = game.levels;
  const storage = createStorage(options.storageKey ?? `blockheroes-${game.id}`);
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const MESSAGES = messages();
  const T = textesDu(game);
  const say = T.messages;
  Blockly.setLocale(BLOCKLY_MSG[getLang()] ?? En);
  Object.assign(Blockly.Msg, T.blocks.officiels); // vocabulaire du jeu sur les blocs officiels (après la langue, qui réécrit les valeurs d'origine)

  const modeJeu = mode(); // « images », « mixte » ou « mots » (voir mode.js)
  root.classList.add("blockheroes");
  root.innerHTML = gameTemplate(MESSAGES);
  const $ = collectRefs(root);
  if (modeJeu !== "mots") { // les boutons ne gardent que leur icône en mode images : le texte reste pour les lecteurs d'écran
    root.querySelectorAll(".bh-controls .bh-btn").forEach((b) => { b.setAttribute("aria-label", b.textContent.trim()); });
    if (voixDisponible(getLang())) {
      $.lire.hidden = false;
      $.lire.addEventListener("click", () => parler(`${$.levelTitle.textContent}. ${$.levelText.textContent}`, getLang()));
    }
  }
  $.eyebrow.textContent = T.page.eyebrow;
  $.headline.textContent = T.page.headline;
  $.intro.textContent = T.page.intro;
  $.stage.setAttribute("aria-label", T.page.canvasLabel);
  if (options.onHome) {
    $.back.hidden = false;
    $.back.addEventListener("click", (e) => { e.preventDefault(); options.onHome(); });
  }
  // dans un parcours (src/parcours) : en-tête du parcours, et « Étape suivante » peut mener à un autre univers
  const parcours = options.parcours;
  if (parcours) brancherParcours(root, $, parcours, MESSAGES);

  registerBlocks(Blockly, T.blocks);
  theme ??= createTheme(Blockly);
  const ws = Blockly.inject($.blockly, {
    toolbox: { kind: "flyoutToolbox", contents: [] },
    renderer: "zelos",
    rtl: direction() === "rtl",
    theme,
    sounds: false,
    trashcan: false,
    grid: { spacing: 34, length: 34, colour: "#0c2236", snap: false },
    zoom: { controls: false, wheel: false, startScale: ECHELLE[modeJeu][root.clientWidth < 600 ? 0 : 1] },
    move: { scrollbars: true, drag: true, wheel: true },
    maxBlocks: Infinity,
  });
  ws.addChangeListener(Blockly.Events.disableOrphans);
  const onResize = () => Blockly.svgResize(ws);
  window.addEventListener("resize", onResize);
  // la zone des blocs prend la place qui reste dans la fenêtre : Blockly doit suivre ses changements de taille
  const suiviTaille = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
  suiviTaille?.observe($.blockly);

  const renderer = game.createRenderer($.stage);
  const animator = createAnimator({
    speed: reduceMotion ? 2 : 1,
    onStep: (st) => { ws.highlightBlock(st.id); audio.pas(st, rang++); },
    onFinish: finishRun,
    onScene: (lv) => renderer.setLevel(lv), // autre carte du même niveau (variantes)
  });

  let rang = 0; // rang du pas joué (les pas montent sur une gamme)
  let progress = storage.getProgress();
  let index = 0;
  let level = levels[0];

  /* ----- programme ----- */
  const startBlock = () => ws.getBlocksByType(START_BLOCK, false)[0];
  const currentProgram = () => workspaceToProgram(ws, startBlock());
  const countBlocks = () => ws.getAllBlocks(false).filter((b) => b.type !== START_BLOCK && !b.isShadow()).length;
  const programJs = () => programToJs(currentProgram(), T.code) || MESSAGES.emptyCode;
  const programPython = () => programToPython(ws, T, [startBlock()]) || MESSAGES.emptyPython;

  function updateBudget() {
    const n = countBlocks();
    $.budget.innerHTML = level.max ? `<span>${MESSAGES.blocks}</span><b>${n} / ${level.max}</b>` : `<span>${MESSAGES.blocks}</span><b>${n}</b>`;
    $.budget.classList.toggle("full", !!level.max && n >= level.max);
    // Blockly compte aussi les blocs ombres (nombres préremplis) dans sa limite : on les ajoute pour limiter les vrais blocs
    ws.options.maxBlocks = level.max ? level.max + 1 + ws.getAllBlocks(false).filter((b) => b.isShadow()).length : Infinity;
    $.code.textContent = programJs();
    $.py.textContent = programPython();
  }

  // palette : un bloc par variable et par procédure existantes ; mise à jour quand elles changent
  let palette = "";
  function majPalette() {
    const toolbox = toolboxFor(level, ws, Blockly);
    const json = JSON.stringify(toolbox);
    if (json !== palette) { palette = json; ws.updateToolbox(toolbox); }
  }
  ws.registerButtonCallback("CREATE_VARIABLE", () => Blockly.Variables.createVariableButtonHandler(ws));

  ws.addChangeListener((e) => {
    if (e.isUiEvent) return;
    majPalette();
    updateBudget();
    storage.setProgram(level.id, Blockly.serialization.workspaces.save(ws));
  });

  /* ----- exécution ----- */
  function setFeedback(msg, kind = "") {
    if (modeJeu === "images" && kind) parler(msg, getLang()); // réussite ou échec : dit à voix haute
    $.feedback.textContent = msg;
    $.feedback.className = `bh-feedback ${kind}`.trim();
  }
  function setRunning(on) {
    $.run.classList.toggle("go", !on);
    $.run.classList.toggle("stop", on);
    $.run.querySelector("span").textContent = on ? MESSAGES.stop : MESSAGES.run;
    if (!on) ws.highlightBlock(null);
  }

  $.run.addEventListener("click", () => {
    if (animator.running) {
      animator.stop(); setRunning(false); animator.reset(level); setFeedback(MESSAGES.stopped); return;
    }
    const program = currentProgram();
    if (!startBlock()?.getNextBlock()) { setFeedback(MESSAGES.empty, "bad"); return; }
    rang = 0;
    animator.play(level, simulateAll(level, program, game.rules));
    setRunning(true);
    setFeedback(say.running);
  });
  $.ecouter.addEventListener("click", () => audio.ecouter(level.params.sons));
  $.reset.addEventListener("click", () => {
    animator.stop(); setRunning(false); animator.reset(level); setFeedback(say.reset);
  });
  // niveau de débogage : remet le programme bogué du niveau à la place du programme actuel
  $.depart.addEventListener("click", () => {
    animator.stop(); setRunning(false); animator.reset(level);
    Blockly.Events.disable();
    ws.clear();
    poserDepart();
    Blockly.Events.enable();
    updateBudget();
    storage.setProgram(level.id, Blockly.serialization.workspaces.save(ws));
    setFeedback(MESSAGES.departRestored);
  });

  function finishRun(result) {
    setRunning(false);
    audio.fin(result.outcome === "win");
    if (result.outcome !== "win") {
      animator.view.flash = 0;
      const msg = result.outcome === "boucle" ? MESSAGES.boucle
        : result.outcome === "targets" ? say.targets(result.left)
        : say[result.outcome];
      setFeedback(msg, "bad");
      return;
    }
    animator.view.done = true;
    setFeedback(say.win, "good");
    const n = countBlocks();
    const stars = n <= level.best ? 3 : 2;
    progress = { ...progress, [level.id]: Math.max(progress[level.id] || 0, stars) };
    storage.setProgress(progress);
    renderLevels();
    options.onWin?.({ level, blocks: n, stars, program: currentProgram() });
    showWin(n, stars);
  }

  /* ----- fenêtre de victoire ----- */
  function showWin(n, stars) {
    const last = parcours ? !parcours.suivant : index === levels.length - 1;
    $.stars.innerHTML = STAR(true) + STAR(stars >= 2) + STAR(stars >= 3);
    $.stars.setAttribute("aria-label", MESSAGES.starsLabel(stars));
    $.modalTitle.textContent = parcours && last ? MESSAGES.winParcours : MESSAGES.winTitle(last);
    $.modalText.textContent = MESSAGES.winText(n, level.best, stars === 3);
    $.modalCode.textContent = programJs();
    $.next.hidden = last;
    $.modal.hidden = false;
    (last ? $.stay : $.next).focus();
  }
  $.stay.addEventListener("click", () => { $.modal.hidden = true; });
  $.next.addEventListener("click", () => { $.modal.hidden = true; if (parcours) parcours.suivant(); else loadLevel(index + 1); });
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") $.modal.hidden = true; });

  /** Bloc de départ, suivi du programme bogué si le niveau en a un (les évènements doivent être désactivés). */
  function poserDepart() {
    const start = ws.newBlock(START_BLOCK);
    start.initSvg(); start.render(); start.moveBy(24, 24);
    start.setDeletable(false);
    if (level.depart) chargerProgramme(ws, start, level.depart);
  }

  /* ----- niveaux ----- */
  function renderLevels() {
    $.levels.textContent = "";
    levels.forEach((lv, i) => {
      const b = document.createElement("button");
      b.className = "bh-lvl" + (i === index ? " on" : progress[lv.id] ? " done" : "");
      b.textContent = i + 1;
      b.title = texteNiveau(game, lv, "titre");
      b.setAttribute("aria-label", MESSAGES.levelLabel(i + 1, texteNiveau(game, lv, "titre"), !!progress[lv.id]));
      if (i === index) b.setAttribute("aria-current", "step");
      b.addEventListener("click", () => loadLevel(i));
      $.levels.append(b);
    });
  }

  function loadLevel(i) {
    animator.stop(); setRunning(false);
    index = i; level = levels[i];
    $.levelNum.textContent = MESSAGES.levelNum(i + 1, levels.length);
    $.levelTitle.textContent = texteNiveau(game, level, "titre");
    $.levelText.textContent = texteNiveau(game, level, "consigne");
    renderer.setLevel(level);

    $.depart.hidden = !level.depart;
    $.ecouter.hidden = !level.params.sons; // niveau de mélodie : on peut écouter le modèle
    Blockly.Events.disable();
    ws.clear();
    const saved = storage.getProgram(level.id);
    let charge = false;
    if (saved) { try { Blockly.serialization.workspaces.load(saved, ws); charge = true; } catch { ws.clear(); } }
    if (!charge) poserDepart();
    else if (!startBlock()) poserDepart();
    else startBlock().setDeletable(false);
    Blockly.Events.enable();
    updateBudget(); // la limite de blocs du niveau doit être posée avant la palette, sinon elle s'affiche grisée
    palette = "";
    majPalette();

    animator.reset(level);
    renderLevels();
    setFeedback(MESSAGES.ready);
    $.codeBox.open = false;
    $.pyBox.open = false;
  }

  /* ----- boucle d'animation ----- */
  let last = performance.now();
  let frame = 0;
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    animator.update(dt);
    renderer.draw(animator.view, reduceMotion ? 0 : now / 1000);
    frame = requestAnimationFrame(loop);
  }

  const firstOpen = levels.findIndex((lv) => !progress[lv.id]);
  loadLevel(options.startLevel ?? (firstOpen === -1 ? 0 : firstOpen));
  frame = requestAnimationFrame(loop);

  return {
    game,
    loadLevel,
    get levelIndex() { return index; },
    get workspace() { return ws; },
    destroy() {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      suiviTaille?.disconnect();
      animator.stop();
      taire();
      ws.dispose();
      root.innerHTML = "";
      root.classList.remove("blockheroes");
    },
  };
}
