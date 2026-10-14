// Traduit les blocs en Python avec le générateur officiel de Blockly (blockly/python), affiché à l'élève.
// Seule l'affichage change : l'exécution passe toujours par program.js et engine.js.
// Les noms de fonctions viennent du jeu (clé « code » de src/langues/<code>.js), écrits en snake_case.

import BlocklyPython from "blockly/python.js"; // module CommonJS : import par défaut (marche sous Vite et sous Node)

const gen = BlocklyPython.pythonGenerator;

let T = null; // textes du jeu en cours (src/langues), lus par les générateurs

/** « tournerAGauche();» → « tourner_a_gauche() » (style Python). */
const snake = (appel) => appel.replace(/;$/, "").replace(/[A-Za-z][A-Za-z0-9]*/g, (m) => m.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase());
const nombre = (v) => String(Number(v));

/** Nom de variable d'une boucle « répéter » : i, j, k selon la profondeur d'imbrication (comme dans le JavaScript affiché). */
function variable(block) {
  let profondeur = 0;
  for (let p = block.getSurroundParent(); p; p = p.getSurroundParent()) if (p.type === "controls_repeat_ext") profondeur++;
  return "ijk"[profondeur % 3];
}

const generateurs = {
  // comme le générateur officiel, mais avec les variables i, j, k plutôt que count, count2…
  controls_repeat_ext: (b) => {
    const fois = gen.valueToCode(b, "TIMES", BlocklyPython.Order.NONE) || "0";
    return `for ${variable(b)} in range(${/^\d+$/.test(fois) ? fois : `int(${fois})`}):\n${gen.statementToCode(b, "DO") || gen.PASS}`;
  },
  condition_jeu: (b) => [b.getFieldValue("COND") === "arrivee" ? snake(T.code.arrivee) : snake(T.code.conditions[b.getFieldValue("COND")]), BlocklyPython.Order.ATOMIC],
  drapeau: () => "", // l'événement est géré par programToPython
  // studio musique
  note: (b) => `${snake(T.code.note)}("${T.blocks.notes[b.getFieldValue("NOTE")]}", ${nombre(b.getFieldValue("DUREE"))})\n`,
  son: (b) => `${snake(T.code.son)}("${b.getFieldValue("SON")}", ${nombre(b.getFieldValue("DUREE"))})\n`,
  silence: (b) => `${snake(T.code.silence)}(${nombre(b.getFieldValue("DUREE"))})\n`,
  instrument: (b) => `${snake(T.code.instrument)}("${b.getFieldValue("INSTR")}")\n`,
};

/**
 * Programme Python des blocs posés sous le(s) drapeau(x) vert(s) de l'espace de travail.
 * @param {Blockly.Workspace} ws
 * @param {object} textes     textesDu(game) : { code, blocks }
 * @param {Array}  departs    blocs « drapeau » à traduire, dans l'ordre (une piste chacun)
 * @param {boolean} [pistes]  chaque départ devient une fonction branchée sur le drapeau (studio musique)
 */
export function programToPython(ws, textes, departs, pistes = false) {
  T = textes;
  for (const type of Object.keys(T.code.appels ?? {})) generateurs[type] = () => `${snake(T.code.appels[type])}\n`;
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
