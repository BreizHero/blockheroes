// Blocs Blockly communs à tous les jeux. Leur texte vient du vocabulaire du jeu
// (partie « jeux » de src/langues/<code>.js) : « avancer » devient « voler » pour le dragon, etc.
// Les types restent les mêmes partout, ce qui permet de réutiliser le moteur et la traduction en JavaScript.

import { paquet, LANGUE_PAR_DEFAUT } from "./i18n.js";
import { PAQUETS } from "../langues/index.js";

const FLAG = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5 3v18" stroke="#45993d" stroke-width="2.6" stroke-linecap="round"/><path d="M6 4c4-2 7 2 13 0v9c-6 2-9-2-13 0z" fill="#4cbf56" stroke="#45993d" stroke-width="1.2"/></svg>'
);

export const START_BLOCK = "drapeau";

const stmt = { previousStatement: null, nextStatement: null };
const textes = () => ({ ...PAQUETS[LANGUE_PAR_DEFAUT].blocs, ...paquet()?.blocs });

/** Blocs communs à tous les jeux, même ceux qui ne sont pas sur une grille (ex. studio musique). */
function communs(c = textes()) {
  return [
    { type: START_BLOCK, message0: c.start, args0: [{ type: "field_image", src: FLAG, width: 26, height: 26, alt: c.flag }], nextStatement: null, style: "event_blocks", tooltip: c.startHelp },
    { type: "repeter", message0: c.repeat, args0: [{ type: "field_number", name: "N", value: 3, min: 1, max: 20, precision: 1 }, { type: "input_dummy" }, { type: "input_statement", name: "DO" }], ...stmt, style: "control_blocks", tooltip: c.repeatHelp },
  ];
}

/** Déclare des blocs Blockly à partir de leurs définitions JSON. */
export function defineBlocks(Blockly, defs) {
  for (const def of defs) Blockly.Blocks[def.type] = { init() { this.jsonInit(def); } };
}

/** Déclare seulement « quand le drapeau vert est cliqué » et « répéter », dans la langue courante. */
export function registerCommonBlocks(Blockly) { defineBlocks(Blockly, communs()); }

function definitions(v) {
  const c = textes();
  const conditions = v.conditions;
  const defs = [
    ...communs(c),
    { type: "avancer", message0: v.avancer, ...stmt, style: "motion_blocks", tooltip: v.avancerAide },
    { type: "tourner_gauche", message0: c.left, ...stmt, style: "motion_blocks", tooltip: c.leftHelp },
    { type: "tourner_droite", message0: c.right, ...stmt, style: "motion_blocks", tooltip: c.rightHelp },
    { type: "jusqua", message0: `${v.jusqua} %1 %2`, args0: [{ type: "input_dummy" }, { type: "input_statement", name: "DO" }], ...stmt, style: "control_blocks", tooltip: c.untilHelp },
    { type: "si", message0: c.if, args0: [{ type: "field_dropdown", name: "COND", options: conditions }, { type: "input_dummy" }, { type: "input_statement", name: "DO" }], ...stmt, style: "control_blocks", tooltip: c.ifHelp },
    { type: "si_sinon", message0: c.ifElse, args0: [{ type: "field_dropdown", name: "COND", options: conditions }, { type: "input_dummy" }, { type: "input_statement", name: "DO" }, { type: "input_dummy" }, { type: "input_statement", name: "ELSE" }], ...stmt, style: "control_blocks", tooltip: c.ifElseHelp },
  ];
  for (const [type, a] of Object.entries(v.actions ?? {})) {
    defs.push({ type, message0: a.label, ...stmt, style: "looks_blocks", tooltip: a.tooltip });
  }
  return defs;
}

/** (Re)déclare les blocs avec le vocabulaire du jeu affiché (textesDu(game).blocks), dans la langue courante. */
export function registerBlocks(Blockly, vocabulaire) {
  defineBlocks(Blockly, definitions(vocabulaire));
}

/** Palette de blocs proposée pour un niveau (liste « blocs » du JSON du niveau). */
export function toolboxFor(level) {
  return {
    kind: "flyoutToolbox",
    contents: level.tools.map((type) => (type === "repeter" ? { kind: "block", type, fields: { N: 3 } } : { kind: "block", type })),
  };
}
