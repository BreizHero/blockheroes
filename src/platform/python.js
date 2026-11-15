// Traduit les blocs en Python avec le générateur officiel de Blockly (blockly/python), affiché à l'élève.
// Seule l'affichage change : l'exécution passe toujours par program.js et engine.js.
// Les noms de fonctions viennent du jeu (clé « code » de src/langues/<code>.js), écrits en snake_case.

import BlocklyPython from "blockly/python.js"; // module CommonJS : import par défaut (marche sous Vite et sous Node)

const gen = BlocklyPython.pythonGenerator;

let T = null; // textes du jeu en cours (src/langues), lus par les générateurs

/** « tournerAGauche();» → « tourner_a_gauche() » (style Python). */
const snake = (appel) => appel.replace(/;$/, "").replace(/[A-Za-z][A-Za-z0-9]*/g, (m) => m.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase());
const corps = (block, nom) => gen.statementToCode(block, nom) || gen.PASS;
const nombre = (v) => String(Number(v));

/** Nom de variable d'une boucle : i, j, k selon la profondeur d'imbrication (comme dans le JavaScript affiché). */
function variable(block) {
  let profondeur = 0;
  for (let p = block.getSurroundParent(); p; p = p.getSurroundParent()) if (p.type === "repeter") profondeur++;
  return "ijk"[profondeur % 3];
}

const generateurs = {
  condition_jeu: (b) => [b.getFieldValue("COND") === "arrivee" ? snake(T.code.arrivee) : snake(T.code.conditions[b.getFieldValue("COND")]), BlocklyPython.Order.ATOMIC],
  drapeau: () => "", // l'événement est géré par programToPython
  repeter: (b) => `for ${variable(b)} in range(${nombre(b.getFieldValue("N"))}):\n${corps(b, "DO")}`,
  jusqua: (b) => `while not ${snake(T.code.arrivee)}:\n${corps(b, "DO")}`,
  si: (b) => `if ${snake(T.code.conditions[b.getFieldValue("COND")])}:\n${corps(b, "DO")}`,
  si_sinon: (b) => `if ${snake(T.code.conditions[b.getFieldValue("COND")])}:\n${corps(b, "DO")}else:\n${corps(b, "ELSE")}`,
  // blocs de son communs à tous les jeux
  jouer_note: (b) => `${snake(T.code.communs.note)}("${b.getFieldValue("NOTE")}")\n`,
  bruitage: (b) => `${snake(T.code.communs.bruitage)}("${b.getFieldValue("BRUIT")}")\n`,
  // studio musique
  note: (b) => `${snake(T.code.note)}("${T.blocks.notes[b.getFieldValue("NOTE")]}", ${nombre(b.getFieldValue("DUREE"))})\n`,
  son: (b) => `${snake(T.code.son)}("${b.getFieldValue("SON")}", ${nombre(b.getFieldValue("DUREE"))})\n`,
  silence: (b) => `${snake(T.code.silence)}(${nombre(b.getFieldValue("DUREE"))})\n`,
  instrument: (b) => `${snake(T.code.instrument)}("${b.getFieldValue("INSTR")}")\n`,
  effet: (b) => `${snake(T.code.effet)}("${b.getFieldValue("EFFET")}")\n`,
  tempo: (b) => `${snake(T.code.tempo)}("${b.getFieldValue("TEMPO")}")\n`,
  transposer: (b) => `${snake(T.code.transposer)}(${nombre(b.getFieldValue("DEMI"))})\n`,
  volume: (b) => `${snake(T.code.volume)}("${b.getFieldValue("VOL")}")\n`,
  accord: (b) => `with ${snake(T.code.accord)}():\n${corps(b, "DO")}`,
  // électro : composants à état et blocs à deux branches
  interrupteur: (b) => `${snake(T.code.appels.interrupteur)}("${b.getFieldValue("ETAT")}")\n`,
  parallele: (b) => `with ${snake(T.code.appels.parallele)}():\n${gen.prefixLines(`with ${snake(T.code.branche)}():\n${corps(b, "DO")}with ${snake(T.code.branche)}():\n${corps(b, "ELSE")}`, gen.INDENT)}`,
};
const FIXES = new Set(Object.keys(generateurs)); // générateurs écrits à la main : les appels simples du jeu ne les remplacent pas

/**
 * Programme Python des blocs posés sous le(s) drapeau(x) vert(s) de l'espace de travail.
 * @param {Blockly.Workspace} ws
 * @param {object} textes     textesDu(game) : { code, blocks }
 * @param {Array}  departs    blocs « drapeau » à traduire, dans l'ordre (une piste chacun)
 * @param {boolean} [pistes]  chaque départ devient une fonction branchée sur le drapeau (studio musique)
 */
export function programToPython(ws, textes, departs, pistes = false) {
  T = textes;
  for (const type of Object.keys(T.code.appels ?? {})) if (!FIXES.has(type)) generateurs[type] = () => `${snake(T.code.appels[type])}\n`;
  for (const [type, f] of Object.entries(generateurs)) gen.forBlock[type] = (b) => f(b);
  const procedures = ws.getTopBlocks(true).filter((b) => b.type === "procedures_defnoreturn");
  gen.INDENT = "    "; // 4 espaces, comme le veut la convention Python (avant init : PASS en dépend)
  gen.init(ws);
  for (const d of procedures) gen.blockToCode(d); // le générateur officiel range chaque définition dans gen.definitions_
  const codes = departs.map((d) => (d.getNextBlock() ? gen.blockToCode(d.getNextBlock()) : ""));
  if (!pistes) {
    // imports, puis fonctions (clés « %nom »), puis le programme
    const entrees = Object.entries(gen.definitions_);
    const imports = entrees.filter(([k, v]) => k !== "variables" && !k.startsWith("%") && /^(from\s+\S+\s+)?import\s/.test(v)).map(([, v]) => v.trimEnd());
    const fonctions = entrees.filter(([k]) => k.startsWith("%")).map(([, v]) => v.trimEnd());
    return [imports.join("\n"), fonctions.join("\n\n"), codes[0] ?? ""].filter(Boolean).join("\n\n");
  }
  const noms = [];
  const defs = codes.flatMap((c, i) => {
    if (!c) return [];
    noms.push(`track_${i + 1}`);
    return [`def track_${i + 1}():\n${gen.prefixLines(c, gen.INDENT)}`];
  });
  return defs.length ? `${defs.join("\n")}\n${noms.map((n) => `${snake(T.code.quand)}(${n})`).join("\n")}\n` : "";
}
