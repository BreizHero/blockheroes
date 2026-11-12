// Écran du studio musique. Même interface que les autres jeux (gabarit, thème, langues, sauvegarde),
// mais la scène est une frise de pistes et l'exécution joue la musique au lieu de déplacer un héros.
import * as Blockly from "blockly/core";
import "blockly/blocks"; // blocs officiels : les fonctions (procédures) du studio libre
import * as Fr from "blockly/msg/fr";
import * as En from "blockly/msg/en";
import * as De from "blockly/msg/de";
import * as Hi from "blockly/msg/hi";
import * as Ru from "blockly/msg/ru";
import * as Ar from "blockly/msg/ar";

import "../../platform/styles/game.css";
import { registerCommonBlocks, defineBlocks, toolboxFor, START_BLOCK } from "../../platform/blocks.js";
import { createTheme } from "../../platform/theme.js";
import { createStorage } from "../../platform/storage.js";
import { gameTemplate, collectRefs, STAR } from "../../platform/ui/template.js";
import { messages } from "../../platform/ui/messages.js";
import { brancherParcours } from "../../platform/parcours.js";
import { getLang, direction, texteNiveau, textesDu } from "../../platform/i18n.js";
import { SONS, SONS_LIBRES, EFFETS, INSTRUMENTS, INSTRUMENTS_LIBRES, DUREES, DUREES_LIBRES, TEMPOS, VOLUMES, DEMI_TONS, compile, check, modele } from "./engine.js";
import { programToPython } from "../../platform/python.js";
import { createRenderer } from "./renderer.js";
import { createSynth } from "./audio.js";

const BLOCKLY_MSG = { fr: Fr, en: En, de: De, hi: Hi, ru: Ru, ar: Ar };
const TEMPS = 60 / 110; // durée d'un temps en secondes (110 battements par minute)
const ICON_NOTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="3" fill="currentColor"/><circle cx="17.5" cy="16" r="3" fill="currentColor"/></svg>';
let theme = null;

/** Les blocs du studio ; `libre` (studio libre) propose plus de durées. */
function definitions(v, libre = false) {
  const stmt = { previousStatement: null, nextStatement: null };
  const liste = (noms, cles) => cles.map((k) => [noms[k], k]);
  const duree = { type: "field_dropdown", name: "DUREE", options: liste(v.durees, libre ? DUREES_LIBRES : DUREES) };
  duree.options.unshift(...duree.options.splice(duree.options.findIndex(([, k]) => k === "1"), 1)); // « 1 temps » en premier : valeur par défaut
  return [
    { type: "note", message0: v.note, args0: [{ type: "field_dropdown", name: "NOTE", options: liste(v.notes, ["do", "re", "mi", "fa", "sol", "la", "si", "do_aigu", "sol_grave", "la_grave", "si_grave"]) }, duree], ...stmt, style: "sound_blocks", tooltip: v.noteAide },
    { type: "son", message0: v.son, args0: [{ type: "field_dropdown", name: "SON", options: liste(v.sons, libre ? SONS_LIBRES : SONS) }, duree], ...stmt, style: "looks_blocks", tooltip: v.sonAide },
    { type: "silence", message0: v.silence, args0: [duree], ...stmt, style: "sound_blocks", tooltip: v.silenceAide },
    { type: "instrument", message0: v.instrument, args0: [{ type: "field_dropdown", name: "INSTR", options: liste(v.instruments, libre ? INSTRUMENTS_LIBRES : INSTRUMENTS) }], ...stmt, style: "motion_blocks", tooltip: v.instrumentAide },
    // studio libre
    { type: "effet", message0: v.effet, args0: [{ type: "field_dropdown", name: "EFFET", options: liste(v.effets, EFFETS) }, duree], ...stmt, style: "list_blocks", tooltip: v.effetAide },
    { type: "tempo", message0: v.tempo, args0: [{ type: "field_dropdown", name: "TEMPO", options: liste(v.tempos, Object.keys(TEMPOS)).sort((a, b) => (a[1] === "normal" ? -1 : b[1] === "normal" ? 1 : 0)) }], ...stmt, style: "control_blocks", tooltip: v.tempoAide },
    { type: "transposer", message0: v.transposer, args0: [{ type: "field_dropdown", name: "DEMI", options: DEMI_TONS.map((d) => [Number(d) > 0 ? `+${d}` : d, d]).sort((a, b) => (a[1] === "0" ? -1 : b[1] === "0" ? 1 : 0)) }], ...stmt, style: "sound_blocks", tooltip: v.transposerAide },
    { type: "volume", message0: v.volume, args0: [{ type: "field_dropdown", name: "VOL", options: liste(v.volumes, Object.keys(VOLUMES)).sort((a, b) => (a[1] === "normal" ? -1 : b[1] === "normal" ? 1 : 0)) }], ...stmt, style: "looks_blocks", tooltip: v.volumeAide },
    { type: "accord", message0: `${v.accord} %1 %2`, args0: [{ type: "input_dummy" }, { type: "input_statement", name: "DO" }], ...stmt, style: "motion_blocks", tooltip: v.accordAide },
  ];
}

function toProgram(first) {
  const out = [];
  for (let b = first; b; b = b.getNextBlock()) {
    const n = { type: b.type, id: b.id };
    switch (b.type) {
      case "note": n.note = b.getFieldValue("NOTE"); n.duree = b.getFieldValue("DUREE"); break;
      case "son": n.son = b.getFieldValue("SON"); n.duree = b.getFieldValue("DUREE"); break;
      case "silence": n.duree = b.getFieldValue("DUREE"); break;
      case "instrument": n.instrument = b.getFieldValue("INSTR"); break;
      case "repeter": n.n = Number(b.getFieldValue("N")); n.body = toProgram(b.getInputTargetBlock("DO")); break;
      case "effet": n.effet = b.getFieldValue("EFFET"); n.duree = b.getFieldValue("DUREE"); break;
      case "tempo": n.tempo = b.getFieldValue("TEMPO"); break;
      case "transposer": n.demi = b.getFieldValue("DEMI"); break;
      case "volume": n.volume = b.getFieldValue("VOL"); break;
      case "accord": n.body = toProgram(b.getInputTargetBlock("DO")); break;
      case "procedures_callnoreturn": n.name = b.getFieldValue("NAME"); break;
    }
    out.push(n);
  }
  return out;
}

function toJs(pistes, T) {
  const c = T.code;
  const nb = (d) => String(Number(d));
  const lignes = (prog, depth) => prog.map((n) => {
    const pad = "  ".repeat(depth);
    switch (n.type) {
      case "note": return `${pad}${c.note}("${T.blocks.notes[n.note]}", ${nb(n.duree)});\n`;
      case "son": return `${pad}${c.son}("${n.son}", ${nb(n.duree)});\n`;
      case "silence": return `${pad}${c.silence}(${nb(n.duree)});\n`;
      case "instrument": return `${pad}${c.instrument}("${n.instrument}");\n`;
      case "effet": return `${pad}${c.effet}("${n.effet}", ${nb(n.duree)});\n`;
      case "tempo": return `${pad}${c.tempo}("${n.tempo}");\n`;
      case "transposer": return `${pad}${c.transposer}(${Number(n.demi)});\n`;
      case "volume": return `${pad}${c.volume}("${n.volume}");\n`;
      case "accord": return `${pad}${c.accord}(() => {\n${lignes(n.body, depth + 1)}${pad}});\n`;
      case "repeter": { const v = "ijk"[(depth - 1) % 3]; return `${pad}for (let ${v} = 0; ${v} < ${n.n}; ${v}++) {\n${lignes(n.body, depth + 1)}${pad}}\n`; }
      default: return "";
    }
  }).join("");
  return pistes.filter((p) => p.length).map((p) => `${c.quand}(() => {\n${lignes(p, 1)}});\n`).join("\n");
}

export function mountMusique(root, game, options = {}) {
  const levels = game.levels;
  const storage = createStorage(options.storageKey ?? `blockheroes-${game.id}`);
  const MESSAGES = messages();
  const T = textesDu(game);
  const say = T.messages;
  Blockly.setLocale(BLOCKLY_MSG[getLang()] ?? En);
  Object.assign(Blockly.Msg, T.blocks.officiels); // vocabulaire du studio sur les blocs officiels (après la langue)

  root.classList.add("blockheroes", "bh-musique");
  root.innerHTML = gameTemplate(MESSAGES);
  const $ = collectRefs(root);
  $.eyebrow.textContent = T.page.eyebrow;
  $.headline.textContent = T.page.headline;
  $.intro.textContent = T.page.intro;
  $.stage.setAttribute("aria-label", T.page.canvasLabel);
  $.reset.innerHTML = `${ICON_NOTE}<span>${say.model}</span>`;
  if (options.onHome) {
    $.back.hidden = false;
    $.back.addEventListener("click", (e) => { e.preventDefault(); options.onHome(); });
  }
  // dans un parcours (src/parcours) : en-tête du parcours, et « Étape suivante » peut mener à un autre univers
  const parcours = options.parcours;
  if (parcours) brancherParcours(root, $, parcours, MESSAGES);

  registerCommonBlocks(Blockly);
  defineBlocks(Blockly, definitions(T.blocks, !!game.libre));
  theme ??= createTheme(Blockly);
  const ws = Blockly.inject($.blockly, {
    toolbox: { kind: "flyoutToolbox", contents: [] },
    renderer: "zelos",
    rtl: direction() === "rtl", theme, sounds: false, trashcan: false,
    grid: { spacing: 34, length: 34, colour: "#0c2236", snap: false },
    zoom: { controls: false, wheel: false, startScale: root.clientWidth < 600 ? 0.62 : 0.74 },
    move: { scrollbars: true, drag: true, wheel: true },
  });
  ws.addChangeListener(Blockly.Events.disableOrphans);

  const renderer = createRenderer($.stage);
  renderer.setTextes({ vide: say.vide2, piste: say.piste });
  const synth = createSynth();
  const resize = () => { renderer.setWidth($.stage.parentElement.clientWidth - 34); Blockly.svgResize(ws); dessiner(); };
  window.addEventListener("resize", resize);
  // la zone des blocs prend la place restante de la fenêtre (page.css) : Blockly suit ses changements de taille
  const suiviTaille = typeof ResizeObserver === "function" ? new ResizeObserver(() => Blockly.svgResize(ws)) : null;
  suiviTaille?.observe($.blockly);
  // les échantillons sont préparés dès le premier contact (les navigateurs n'autorisent le son qu'après un geste)
  root.addEventListener("pointerdown", () => synth.preparer(), { once: true });

  let progress = storage.getProgress();
  let index = 0;
  let level = levels[0];
  let lecture = null; // { partition, t0, debut, modele }

  /* ----- programme ----- */
  const departs = () => ws.getBlocksByType(START_BLOCK, false)
    .sort((a, b) => a.getRelativeToSurfaceXY().y - b.getRelativeToSurfaceXY().y);
  const pistes = () => departs().map((s) => toProgram(s.getNextBlock()));
  const countBlocks = () => ws.getAllBlocks(false).filter((b) => b.type !== START_BLOCK).length;
  // fonctions du joueur (« créer le motif ») : { nom : programme }
  const fonctions = () => Object.fromEntries(ws.getBlocksByType("procedures_defnoreturn", false).map((b) => [b.getFieldValue("NAME"), toProgram(b.getInputTargetBlock("STACK"))]));
  const partitionCourante = () => compile(pistes(), level.bac, fonctions());
  const programJs = () => toJs(pistes(), T) || MESSAGES.emptyCode;
  const programPython = () => programToPython(ws, T, departs(), true) || MESSAGES.emptyPython;
  const minTemps = () => Math.max(8, level.pistes ? modele(level).duree : level.dureeMin);

  function dessiner(tete = null) {
    const p = lecture?.partition ?? partitionCourante();
    renderer.draw(p, tete, { minTemps: Math.max(minTemps(), Math.ceil(p.duree)), modeModele: !!lecture?.modele });
  }

  function updateBudget() {
    const n = countBlocks();
    $.budget.innerHTML = level.max ? `<span>${MESSAGES.blocks}</span><b>${n} / ${level.max}</b>` : `<span>${MESSAGES.blocks}</span><b>${n}</b>`;
    $.budget.classList.toggle("full", !!level.max && n > level.max);
    $.code.textContent = programJs();
    $.py.textContent = programPython();
    if (!lecture) dessiner();
  }

  // palette : un bloc d'appel par fonction définie, mise à jour quand les fonctions changent
  let palette = "";
  function majPalette() {
    const toolbox = toolboxFor(level, ws, Blockly);
    const json = JSON.stringify(toolbox);
    if (json !== palette) { palette = json; ws.updateToolbox(toolbox); }
  }

  ws.addChangeListener((e) => {
    if (e.isUiEvent) return;
    majPalette();
    updateBudget();
    storage.setProgram(level.id, Blockly.serialization.workspaces.save(ws));
  });

  /* ----- lecture ----- */
  function setFeedback(msg, kind = "") {
    $.feedback.textContent = msg;
    $.feedback.className = `bh-feedback ${kind}`.trim();
  }
  function setRunning(on) {
    $.run.classList.toggle("go", !on);
    $.run.classList.toggle("stop", on);
    $.run.querySelector("span").textContent = on ? MESSAGES.stop : MESSAGES.run;
  }
  const horloge = () => synth.now() ?? performance.now() / 1000;

  function jouer(partition, estModele) {
    arreter();
    const t0 = synth.play(partition, TEMPS);
    lecture = { partition, modele: estModele, t0: t0 ?? horloge() + 0.05, sansSon: t0 === null };
    setRunning(!estModele);
    if (lecture.sansSon) setFeedback(say.pasDeSon);
  }
  function arreter() {
    synth.stop();
    lecture = null;
    setRunning(false);
    ws.highlightBlock(null);
    dessiner();
  }

  $.run.addEventListener("click", () => {
    if (lecture && !lecture.modele) { arreter(); setFeedback(say.reset); return; }
    const partition = partitionCourante();
    if (!partition.pistes.some((p) => p.events.length)) { arreter(); setFeedback(say.vide, "bad"); return; }
    if (partition.tropLong) { arreter(); setFeedback(say.tropLong, "bad"); return; }
    if (level.max && countBlocks() > level.max) { arreter(); setFeedback(say.tropDeBlocs(level.max), "bad"); return; }
    jouer(partition, false);
    if (!lecture.sansSon) setFeedback(say.running);
  });
  $.reset.addEventListener("click", () => {
    if (!level.pistes) return;
    jouer(modele(level), true);
    if (!lecture.sansSon) setFeedback(say.modelPlaying);
  });

  const nomJeton = (j) => (j.son === "-" ? say.silenceNom
    : say.pendant(T.blocks.notes[j.son] ?? T.blocks.sons[j.son], T.blocks.durees[j.dur] ?? String(j.dur)));

  function finLecture() {
    const fini = lecture;
    arreter();
    if (fini.modele) { setFeedback(MESSAGES.ready); return; }
    if (level.bac) { setFeedback(say.libreJoue, "good"); return; } // studio libre : pas de victoire, on rejoue et on change
    const r = check(level, fini.partition);
    if (r.outcome !== "win") {
      const prefixe = r.plusieurs ? say.unePiste : "";
      const msg = r.outcome === "vide" ? say.vide
        : r.outcome === "court" ? say.court(r.manque)
        : r.outcome === "pistes" ? say.pistes(r.attendues, r.jouees)
        : r.kind === "instrument" ? prefixe + say.instrument(T.blocks.instruments[r.attendu])
        : r.kind === "tropLong" ? prefixe + say.enTrop(r.index + 1)
        : r.joue ? prefixe + say.note(r.index + 1, nomJeton(r.attendu), nomJeton(r.joue))
        : prefixe + say.manque(r.index + 1, nomJeton(r.attendu));
      setFeedback(msg, "bad");
      return;
    }
    setFeedback(level.libre ? say.winLibre : say.win, "good");
    const n = countBlocks();
    const stars = !level.best || n <= level.best ? 3 : 2;
    progress = { ...progress, [level.id]: Math.max(progress[level.id] || 0, stars) };
    storage.setProgress(progress);
    renderLevels();
    showWin(n, stars);
  }

  /* ----- fenêtre de victoire ----- */
  function showWin(n, stars) {
    const last = parcours ? !parcours.suivant : index === levels.length - 1;
    $.stars.innerHTML = STAR(true) + STAR(stars >= 2) + STAR(stars >= 3);
    $.stars.setAttribute("aria-label", MESSAGES.starsLabel(stars));
    $.modalTitle.textContent = parcours && last ? MESSAGES.winParcours : MESSAGES.winTitle(last);
    $.modalText.textContent = MESSAGES.winText(n, level.best ?? n, stars === 3);
    $.modalCode.textContent = programJs();
    $.next.hidden = last;
    $.modal.hidden = false;
    (last ? $.stay : $.next).focus();
  }
  $.stay.addEventListener("click", () => { $.modal.hidden = true; });
  $.next.addEventListener("click", () => { $.modal.hidden = true; if (parcours) parcours.suivant(); else loadLevel(index + 1); });
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") $.modal.hidden = true; });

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
    arreter();
    index = i; level = levels[i];
    $.levelNum.textContent = MESSAGES.levelNum(i + 1, levels.length);
    $.levelTitle.textContent = texteNiveau(game, level, "titre");
    $.levelText.textContent = texteNiveau(game, level, "consigne");
    $.reset.hidden = !level.pistes;
    root.querySelector(".bh-level-box").hidden = !!level.bac; // un seul « niveau » : pas de numéro ni de pastilles
    palette = ""; majPalette();

    Blockly.Events.disable();
    ws.clear();
    const saved = storage.getProgram(level.id);
    if (saved) { try { Blockly.serialization.workspaces.load(saved, ws); } catch { ws.clear(); } }
    if (!departs().length) {
      const start = ws.newBlock(START_BLOCK);
      start.initSvg(); start.render(); start.moveBy(24, 24);
    }
    departs()[0].setDeletable(false);
    Blockly.Events.enable();

    renderLevels();
    updateBudget();
    setFeedback(MESSAGES.ready);
    $.codeBox.open = false;
    $.pyBox.open = false;
  }

  /* ----- boucle d'animation ----- */
  let frame = 0;
  function loop() {
    if (lecture) {
      const tete = (horloge() - lecture.t0) / TEMPS;
      if (tete > lecture.partition.duree + 0.4) finLecture();
      else {
        dessiner(Math.max(0, tete));
        if (!lecture.modele) {
          const actifs = new Set();
          for (const p of lecture.partition.pistes) for (const e of p.events) if (tete >= e.t && tete < e.t + e.dur) actifs.add(e.id);
          const cle = [...actifs].join();
          if (cle !== lecture.cle) { lecture.cle = cle; ws.highlightBlock(null); actifs.forEach((id) => ws.highlightBlock(id, true)); }
        }
      }
    }
    frame = requestAnimationFrame(loop);
  }

  renderer.setWidth($.stage.parentElement.clientWidth - 34);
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
      window.removeEventListener("resize", resize);
      suiviTaille?.disconnect();
      synth.stop();
      ws.dispose();
      root.innerHTML = "";
      root.classList.remove("blockheroes", "bh-musique");
    },
  };
}
