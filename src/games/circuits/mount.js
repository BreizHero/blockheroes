// Écran du labo des circuits. Même interface que les autres jeux (gabarit, niveaux, victoire, sauvegarde), mais à la place des blocs :
// un éditeur de circuit (editeur.js), la simulation en direct (engine.js) et un écran de mesure à la place de la scène (renderer.js).
import "../../platform/styles/game.css";
import "./circuits.css";
import { createStorage } from "../../platform/storage.js";
import { gameTemplate, collectRefs, STAR } from "../../platform/ui/template.js";
import { messages } from "../../platform/ui/messages.js";
import { brancherParcours } from "../../platform/parcours.js";
import { texteNiveau, textesDu } from "../../platform/i18n.js";
import { audio } from "../../platform/audio.js";
import { creerSimulation, verifier, valeur, VALEURS } from "./engine.js";
import { symbole, symboleReel, etiquette } from "./dessin.js";
import { creerEditeur } from "./editeur.js";
import { createRenderer } from "./renderer.js";

const DUREE_REUSSITE = 1.2; // secondes pendant lesquelles l'objectif doit tenir

const copie = (x) => JSON.parse(JSON.stringify(x));
const CLE_VUE = "blockheroes-circuits-vue";
const lireVue = () => { try { return localStorage.getItem(CLE_VUE) === "reel"; } catch { return false; } };

export function mountCircuits(root, game, options = {}) {
  const levels = game.levels;
  const storage = createStorage(options.storageKey ?? `blockheroes-${game.id}`);
  const MESSAGES = messages();
  const T = textesDu(game);
  const say = T.messages;
  const parcours = options.parcours;

  root.classList.add("blockheroes", "bh-circuits");
  root.innerHTML = gameTemplate(MESSAGES);
  let $ = collectRefs(root);
  $.eyebrow.textContent = T.page.eyebrow;
  $.headline.textContent = T.page.headline;
  $.intro.textContent = T.page.intro;
  $.stage.setAttribute("aria-label", T.page.canvasLabel);
  $.run.hidden = true; // la simulation tourne en direct : pas de bouton Exécuter
  root.querySelector(".bh-program h3").textContent = say.zone;
  if (options.onHome) {
    $.back.hidden = false;
    $.back.addEventListener("click", (e) => { e.preventDefault(); options.onHome(); });
  }
  if (parcours) brancherParcours(root, $, parcours, MESSAGES);

  // zone d'édition à la place de l'espace de blocs : palette des composants, réglages du composant choisi, canvas
  $.blockly.classList.add("bh-circ-zone");
  $.blockly.innerHTML = `
    <div class="bh-circ-barre"><div class="bh-circ-palette" data-ref="palette"></div><button type="button" class="bh-btn bh-circ-vue" data-ref="vue"></button></div>
    <div class="bh-circ-reglages" data-ref="reglages" hidden>
      <strong data-ref="nomChoisi"></strong>
      <span data-ref="groupeValeur" class="bh-circ-valeur"><button type="button" class="bh-btn" data-ref="moins" aria-label="${say.moins}">−</button><output data-ref="valeur"></output><button type="button" class="bh-btn" data-ref="plus" aria-label="${say.plus}">+</button></span>
      <button type="button" class="bh-btn" data-ref="basculer"></button>
      <button type="button" class="bh-btn" data-ref="pivoter"></button>
      <button type="button" class="bh-btn" data-ref="supprimer"></button>
    </div>
    <canvas class="bh-circ-canvas" data-ref="zone" aria-label="${say.zoneLabel}"></canvas>`;
  $ = collectRefs(root);
  $.pivoter.textContent = say.pivoter;
  $.supprimer.textContent = say.supprimer;
  const renderer = createRenderer($.stage);

  let reel = lireVue(); // vue réaliste (vrais composants) ou schéma (symboles)
  let progress = storage.getProgress();
  let index = 0;
  let level = levels[0];
  let circuit = null;
  let sim = null;
  let editeur = null;
  let gagne = false;
  let tenu = 0;
  let dernierMessage = "";
  let historique = []; // échantillons du composant choisi : { t, v, i }
  let prochainEchantillon = 0;
  let grilles = new Set();
  let dernierBip = 0;
  const noms = say.leds;

  const nomDe = (c) => say.composants[c.type];
  const ajoutes = () => circuit.composants.filter((c) => !c.fixe).length;

  /* ----- circuit du niveau ----- */
  function charger(i, repartir = false) {
    index = i; level = levels[i];
    circuit = copie(level.depart);
    const saved = repartir ? null : storage.getProgram(level.id);
    if (saved?.composants && saved?.fils) {
      for (const c of saved.composants) circuit.composants.push(c);
      for (const f of saved.fils) circuit.fils.push(f);
    }
    for (const f of circuit.fils) f.fixe = f.fixe ?? false;
    sim = creerSimulation(circuit);
    gagne = false; tenu = 0; dernierMessage = ""; historique = []; grilles = new Set();
    if (editeur) editeur.charger(circuit);
  }
  function sauver() {
    storage.setProgram(level.id, { composants: circuit.composants.filter((c) => !c.fixe), fils: circuit.fils.filter((f) => !f.fixe) });
  }

  /* ----- éditeur et réglages ----- */
  editeur = creerEditeur($.zone, {
    circuit: { composants: [], fils: [] },
    etat: () => sim?.etat,
    reel: () => reel,
    noms,
    quandChange() { sauver(); majBudget(); majReglages(editeur.selection); },
    quandSelection(sel) { historique = []; majReglages(sel); },
  });
  function majReglages(sel) {
    $.reglages.hidden = !sel;
    if (!sel) return;
    if (sel.sorte === "fil") {
      const fixe = circuit.fils.find((f) => f.id === sel.id)?.fixe;
      $.nomChoisi.textContent = say.fil;
      $.groupeValeur.hidden = true; $.basculer.hidden = true; $.pivoter.hidden = true; $.supprimer.hidden = !!fixe;
      return;
    }
    const c = circuit.composants.find((d) => d.id === sel.id);
    if (!c) { $.reglages.hidden = true; return; }
    $.nomChoisi.textContent = nomDe(c);
    const liste = VALEURS[c.type];
    $.groupeValeur.hidden = !liste || !!c.fixe;
    if (liste) $.valeur.textContent = etiquette(c, noms) || String(valeur(c));
    $.basculer.hidden = c.type !== "interrupteur";
    if (c.type === "interrupteur") $.basculer.textContent = c.ouvert ? say.fermer : say.ouvrir;
    $.pivoter.hidden = !!c.fixe; $.supprimer.hidden = !!c.fixe;
  }
  $.moins.addEventListener("click", () => editeur.valeurPlus(-1));
  $.plus.addEventListener("click", () => editeur.valeurPlus(1));
  $.pivoter.addEventListener("click", () => editeur.pivoter());
  $.supprimer.addEventListener("click", () => editeur.supprimer());
  $.basculer.addEventListener("click", () => {
    const c = circuit.composants.find((d) => d.id === editeur.selection?.id);
    if (c) { c.ouvert = !c.ouvert; sauver(); majReglages(editeur.selection); }
  });

  function majPalette() {
    $.palette.textContent = "";
    for (const type of level.disponibles) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "bh-btn bh-circ-compo";
      const mini = document.createElement("canvas");
      mini.width = 120; mini.height = 56; mini.setAttribute("aria-hidden", "true");
      const ctx = mini.getContext("2d");
      ctx.translate(60, 28);
      (reel ? symboleReel : symbole)(ctx, { type, v: undefined, ouvert: type === "interrupteur" }, 17, null, 0, "#8aa0b6");
      const nom = document.createElement("span");
      nom.textContent = say.composants[type];
      b.append(mini, nom);
      b.setAttribute("aria-label", say.ajouter(say.composants[type]));
      b.addEventListener("click", () => { editeur.ajouter(type); $.zone.focus({ preventScroll: true }); });
      $.palette.append(b);
    }
  }

  function majVue() {
    $.vue.textContent = reel ? say.vueSchema : say.vueReelle;
    $.vue.setAttribute("aria-pressed", String(reel));
  }
  $.vue.addEventListener("click", () => {
    reel = !reel;
    try { localStorage.setItem(CLE_VUE, reel ? "reel" : "schema"); } catch { /* stockage indisponible */ }
    majVue(); majPalette();
  });
  majVue();

  function majBudget() {
    const n = ajoutes();
    $.budget.innerHTML = level.best && !level.bac ? `<span>${say.composantsNb}</span><b>${n} / ${level.best + 3}</b>` : `<span>${say.composantsNb}</span><b>${n}</b>`;
  }

  function setFeedback(msg, kind = "") {
    if (msg === dernierMessage + kind) return;
    dernierMessage = msg + kind;
    $.feedback.textContent = msg;
    $.feedback.className = `bh-feedback ${kind}`.trim();
  }

  /* ----- victoire ----- */
  function resume() {
    return circuit.composants.map((c) => [nomDe(c), etiquette(c, noms)].filter(Boolean).join(" ")).join(" · ");
  }
  function victoire() {
    gagne = true;
    audio.fin(true);
    const n = ajoutes();
    const stars = !level.best || n <= level.best ? 3 : 2;
    progress = { ...progress, [level.id]: Math.max(progress[level.id] || 0, stars) };
    storage.setProgress(progress);
    renderLevels();
    setFeedback(say.win, "good");
    const last = parcours ? !parcours.suivant : index === levels.length - 1;
    $.stars.innerHTML = STAR(true) + STAR(stars >= 2) + STAR(stars >= 3);
    $.stars.setAttribute("aria-label", MESSAGES.starsLabel(stars));
    $.modalTitle.textContent = parcours && last ? MESSAGES.winParcours : MESSAGES.winTitle(last);
    $.modalText.textContent = say.winTexte(n, level.best ?? n, stars === 3);
    $.modalCode.textContent = resume();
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
  function loadLevel(i, repartir = false) {
    charger(Math.max(0, Math.min(levels.length - 1, i)), repartir);
    $.levelNum.textContent = MESSAGES.levelNum(index + 1, levels.length);
    $.levelTitle.textContent = texteNiveau(game, level, "titre");
    $.levelText.textContent = texteNiveau(game, level, "consigne");
    root.querySelector(".bh-level-box").hidden = level.bac && levels.length === 1;
    majPalette(); majBudget(); majReglages(null); renderLevels();
    setFeedback(level.bac ? say.libre : say.pret);
  }
  $.reset.addEventListener("click", () => { storage.setProgram(level.id, null); loadLevel(index, true); setFeedback(say.reset); });

  /* ----- boucle d'animation ----- */
  let frame = 0, dernier = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - dernier) / 1000);
    dernier = now;
    sim.avancer(dt);
    const etat = sim.etat;

    // verdict
    const v = verifier(level, circuit, etat);
    const vide = ajoutes() === 0 && circuit.fils.every((f) => f.fixe);
    if (!level.bac && !gagne) {
      tenu = v.ok ? tenu + dt : 0;
      if (v.ok && tenu >= DUREE_REUSSITE) victoire();
      else if (!vide) setFeedback(v.ok ? say.tientBon : say.causes[v.cause], v.cause === "grille" || v.cause === "surcharge" ? "bad" : "");
      else setFeedback(say.pret);
    }
    // sons : le buzzer sonne, un composant qui grille
    if ([...etat.comps.values()].some((r) => r.sonne) && now - dernierBip > 180) { dernierBip = now; audio.bruit("bip"); }
    for (const [id, r] of etat.comps) if (r.grille && !grilles.has(id)) { grilles.add(id); audio.bruit("erreur"); }

    // mesures du composant choisi
    const sel = editeur.selection;
    const comp = sel?.sorte === "comp" ? circuit.composants.find((c) => c.id === sel.id) : null;
    const r = comp ? etat.comps.get(comp.id) : null;
    if (r && sim.t >= prochainEchantillon) {
      prochainEchantillon = sim.t + 0.05;
      historique.push({ t: sim.t, v: r.v, i: r.i });
      if (historique.length > 120) historique.shift();
    }
    editeur.dessiner(now / 1000);
    renderer.draw({
      titre: comp ? nomDe(comp) : "", valeur: comp ? etiquette(comp, noms) : "", resultat: comp && r ? r : null, historique,
      tenu: level.bac ? null : tenu / DUREE_REUSSITE, textes: say,
    });
    frame = requestAnimationFrame(loop);
  }

  const firstOpen = levels.findIndex((lv) => !progress[lv.id]);
  loadLevel(options.startLevel ?? (firstOpen === -1 ? 0 : firstOpen));
  frame = requestAnimationFrame(loop);

  return {
    game,
    loadLevel,
    get levelIndex() { return index; },
    get circuit() { return circuit; },
    get editeur() { return editeur; },
    destroy() {
      cancelAnimationFrame(frame);
      editeur.detruire();
      root.innerHTML = "";
      root.classList.remove("blockheroes", "bh-circuits");
    },
  };
}
