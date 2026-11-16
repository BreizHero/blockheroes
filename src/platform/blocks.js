// Blocs Blockly communs à tous les jeux. Leur texte vient du vocabulaire du jeu
// (section « blocs » de src/langues/<code>.js) : « avancer » devient « voler » pour le dragon, etc.
// Les types restent les mêmes partout, ce qui permet de réutiliser le moteur et la traduction en JavaScript.

import { paquet, LANGUE_PAR_DEFAUT } from "./i18n.js";
import { PAQUETS } from "../langues/index.js";
import { NOMS_NOTES, NOMS_BRUITS } from "./audio.js";
import { mode } from "./mode.js";
import { icone, aIcone } from "./icones.js";

const FLAG = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5 3v18" stroke="#45993d" stroke-width="2.6" stroke-linecap="round"/><path d="M6 4c4-2 7 2 13 0v9c-6 2-9-2-13 0z" fill="#4cbf56" stroke="#45993d" stroke-width="1.2"/></svg>'
);

export const START_BLOCK = "drapeau";

const stmt = { previousStatement: null, nextStatement: null };
const textes = () => ({ ...PAQUETS[LANGUE_PAR_DEFAUT].blocs.communs, ...paquet()?.blocs?.communs });

/* ----- modes « images » et « images et mots » : un pictogramme à la place du texte (ou devant) ----- */
const ICONE_DU_BLOC = { repeter: "repeter", avancer: "avancer", tourner_gauche: "gauche", tourner_droite: "droite", jusqua: "jusqua", si: "si", si_sinon: "si" };
const image = (nom, alt, taille = 34) => ({ type: "field_image", src: icone(nom), width: taille, height: taille, alt });
const decaler = (message, n) => message.replace(/%(\d+)/g, (_, k) => `%${Number(k) + n}`);

/** Les options d'une liste déroulante en pictogrammes (si un dessin existe pour chacune), sinon le texte. */
function optionsImages(options) {
  if (!options?.length || !options.every(([, id]) => aIcone(`cond_${id}`))) return options;
  return options.map(([texte, id]) => [{ src: icone(`cond_${id}`), width: 38, height: 38, alt: texte }, id]);
}

function pictogramme(d, images) {
  const nom = ICONE_DU_BLOC[d.type] ?? (aIcone(d.type) ? d.type : null);
  const liste = (d.args0 ?? []).map((a) => (images && a.type === "field_dropdown" && a.name === "COND" ? { ...a, options: optionsImages(a.options) } : a));
  if (d.type === START_BLOCK) return images ? { ...d, message0: "%1", args0: [{ ...d.args0[0], width: 38, height: 38 }] } : d;
  if (d.type === "condition_jeu") return images ? { ...d, args0: liste } : d;
  if (!nom) return d;
  const img = image(nom, d.tooltip ?? nom);
  if (!images) return { ...d, message0: `%1 ${decaler(d.message0 ?? "", 1)}`.trim(), args0: [img, ...liste] }; // mixte : pictogramme, puis le texte
  if (d.type === "repeter") return { ...d, message0: "%1 %2 %3 %4", args0: [img, ...liste] };
  if (d.type === "jusqua") return { ...d, message0: "%1 %2 %3", args0: [img, ...liste] };
  if (d.type === "si") return { ...d, message0: "%1 %2 %3 %4", args0: [img, ...liste] };
  if (d.type === "si_sinon") return { ...d, message0: "%1 %2 %3 %4 %5 %6 %7", args0: [img, liste[0], liste[1], liste[2], image("sinon", d.tooltip ?? "sinon"), liste[3], liste[4]] };
  return { ...d, message0: "%1", args0: [img] };
}

/** Selon le mode du joueur, remplace le texte des blocs qui ont un pictogramme (les autres restent en texte). */
export function pictogrammes(defs) {
  const m = mode();
  return m === "mots" ? defs : defs.map((d) => pictogramme(d, m === "images"));
}

/** Blocs communs à tous les jeux, même ceux qui ne sont pas sur une grille (ex. studio musique). */
function communs(c = textes(), v = {}) {
  return [
    // un jeu « par tours » peut renommer le départ (« pour chaque pièce… ») : blocs.<jeu>.start et startHelp
    { type: START_BLOCK, message0: v.start ?? c.start, args0: [{ type: "field_image", src: FLAG, width: 26, height: 26, alt: c.flag }], nextStatement: null, style: "event_blocks", tooltip: v.startHelp ?? c.startHelp },
    { type: "repeter", message0: c.repeat, args0: [{ type: "field_number", name: "N", value: 3, min: 1, max: 20, precision: 1 }, { type: "input_dummy" }, { type: "input_statement", name: "DO" }], ...stmt, style: "control_blocks", tooltip: c.repeatHelp },
  ];
}

/** Déclare des blocs Blockly à partir de leurs définitions JSON. */
export function defineBlocks(Blockly, defs) {
  for (const def of defs) Blockly.Blocks[def.type] = { init() { this.jsonInit(def); } };
}

/** Déclare seulement « quand le drapeau vert est cliqué » et « répéter », dans la langue courante. */
export function registerCommonBlocks(Blockly) { defineBlocks(Blockly, pictogrammes(communs())); }

function definitions(v) {
  const c = textes();
  const conditions = v.conditions;
  const defs = [
    ...communs(c, v),
    { type: "avancer", message0: v.avancer, ...stmt, style: "motion_blocks", tooltip: v.avancerAide },
    { type: "tourner_gauche", message0: c.left, ...stmt, style: "motion_blocks", tooltip: c.leftHelp },
    { type: "tourner_droite", message0: c.right, ...stmt, style: "motion_blocks", tooltip: c.rightHelp },
    { type: "jusqua", message0: `${v.jusqua} %1 %2`, args0: [{ type: "input_dummy" }, { type: "input_statement", name: "DO" }], ...stmt, style: "control_blocks", tooltip: c.untilHelp },
    { type: "si", message0: c.if, args0: [{ type: "field_dropdown", name: "COND", options: conditions }, { type: "input_dummy" }, { type: "input_statement", name: "DO" }], ...stmt, style: "control_blocks", tooltip: c.ifHelp },
    // valeur booléenne pour les blocs officiels (si, tant que…) : mêmes conditions que les blocs « si » maison, plus « à l'arrivée »
    { type: "condition_jeu", message0: "%1", args0: [{ type: "field_dropdown", name: "COND", options: [...(conditions ?? []), [c.atGoal, "arrivee"]] }], output: "Boolean", style: "logic_blocks", tooltip: c.conditionHelp },
    // blocs de son, communs à tous les jeux (proposés par le champ « blocs » d'un niveau)
    { type: "jouer_note", message0: c.jouerNote, args0: [{ type: "field_dropdown", name: "NOTE", options: NOMS_NOTES.map((n) => [c.notes?.[n] ?? n, n]) }], ...stmt, style: "sound_blocks", tooltip: c.jouerNoteAide },
    { type: "bruitage", message0: c.bruitage, args0: [{ type: "field_dropdown", name: "BRUIT", options: NOMS_BRUITS.map((n) => [c.bruits?.[n] ?? n, n]) }], ...stmt, style: "sound_blocks", tooltip: c.bruitageAide },
    { type: "si_sinon", message0: c.ifElse, args0: [{ type: "field_dropdown", name: "COND", options: conditions }, { type: "input_dummy" }, { type: "input_statement", name: "DO" }, { type: "input_dummy" }, { type: "input_statement", name: "ELSE" }], ...stmt, style: "control_blocks", tooltip: c.ifElseHelp },
  ];
  for (const [type, a] of Object.entries(v.actions ?? {})) {
    defs.push({ type, message0: a.label, ...stmt, style: "looks_blocks", tooltip: a.tooltip });
  }
  return defs;
}

/** (Re)déclare les blocs avec le vocabulaire du jeu affiché (textesDu(game).blocks), dans la langue courante. */
export function registerBlocks(Blockly, vocabulaire) {
  defineBlocks(Blockly, pictogrammes(definitions(vocabulaire)));
}

const ombre = (n) => ({ shadow: { type: "math_number", fields: { NUM: n } } });
// réglages par défaut des blocs officiels dans la palette (nombres modifiables dans des blocs ombres)
const DEFAUTS = {
  repeter: { fields: { N: 3 } },
  controls_repeat_ext: { inputs: { TIMES: ombre(3) } },
  math_arithmetic: { inputs: { A: ombre(1), B: ombre(1) } },
  logic_compare: { inputs: { A: ombre(0), B: ombre(0) } },
  math_change: { inputs: { DELTA: ombre(1) } },
  variables_set: { inputs: { VALUE: ombre(0) } },
  lists_getIndex: { inputs: { AT: ombre(1) } },
};
const AVEC_VARIABLES = ["variables_get", "variables_set", "math_change"];

/**
 * Palette de blocs proposée pour un niveau (liste « blocs » du JSON : un type, ou { type, fields, extraState }).
 * Avec l'espace de travail (ws) et Blockly, « variables_get » devient un bloc par variable existante et
 * « procedures_callnoreturn » un bloc par procédure définie ; un bouton crée les variables.
 */
export function toolboxFor(level, ws = null, Blockly = null) {
  const contents = [];
  if (ws && Blockly && level.tools.some((t) => AVEC_VARIABLES.includes(t))) {
    contents.push({ kind: "button", text: Blockly.Msg.NEW_VARIABLE, callbackKey: "CREATE_VARIABLE" });
  }
  for (const entry of level.toolEntries ?? level.tools) {
    const e = typeof entry === "string" ? { type: entry } : entry;
    if (e.type === "variables_get") {
      for (const v of ws?.getAllVariables() ?? []) contents.push({ kind: "block", type: "variables_get", fields: { VAR: { id: v.getId() } } });
    } else if (e.type === "procedures_callnoreturn") {
      for (const [name, params] of ws && Blockly ? Blockly.Procedures.allProcedures(ws)[0] : []) {
        contents.push({ kind: "block", type: e.type, extraState: { name, params }, inputs: Object.fromEntries(params.map((_, i) => [`ARG${i}`, ombre(1)])) });
      }
    } else if (e.type === "lists_create_with") {
      const n = e.extraState?.itemCount ?? 2; // 2 éléments par défaut ; le mutateur en ajoute
      contents.push({ kind: "block", ...e, extraState: { itemCount: n }, inputs: Object.fromEntries(Array.from({ length: n }, (_, i) => [`ADD${i}`, ombre(i + 1)])) });
    } else {
      contents.push({ kind: "block", ...DEFAUTS[e.type], ...e });
    }
  }
  return { kind: "flyoutToolbox", contents };
}
