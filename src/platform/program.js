// Convertit les blocs posés dans l'éditeur en programme simple pour le moteur (platform/engine.js).
// Instructions : { type, id, … } ; valeurs (blocs officiels de Blockly) : { type, … } ou valeur directe pour un bloc ombre.

/** Valeur branchée sur une entrée : valeur directe (bloc ombre), nœud, ou null si la prise est vide. */
function valeur(b, name) {
  const t = b.getInputTargetBlock(name);
  if (!t) return null;
  if (t.isShadow() && t.type === "math_number") return Number(t.getFieldValue("NUM"));
  if (t.isShadow() && t.type === "logic_boolean") return t.getFieldValue("BOOL") === "TRUE";
  return expression(t);
}

function expression(b) {
  const v = (name) => valeur(b, name);
  const node = { type: b.type };
  switch (b.type) {
    case "math_number": node.value = Number(b.getFieldValue("NUM")); break;
    case "logic_boolean": node.value = b.getFieldValue("BOOL") === "TRUE"; break;
    case "logic_negate": node.a = v("BOOL"); break;
    case "logic_operation": case "logic_compare": case "math_arithmetic": node.op = b.getFieldValue("OP"); node.a = v("A"); node.b = v("B"); break;
    case "variables_get": node.name = b.getField("VAR").getText(); break;
    case "condition_jeu": node.cond = b.getFieldValue("COND"); break;
    case "lists_create_with": node.items = b.inputList.filter((i) => i.name.startsWith("ADD")).map((i) => v(i.name)); break;
    case "lists_length": node.list = v("VALUE"); break;
    case "lists_getIndex": node.where = b.getFieldValue("WHERE"); node.list = v("VALUE"); node.at = v("AT"); break;
    default: throw new Error(`Bloc de valeur non géré : ${b.type}`);
  }
  return node;
}

export function blocksToProgram(first) {
  const program = [];
  for (let b = first; b; b = b.getNextBlock()) {
    const inner = (name) => blocksToProgram(b.getInputTargetBlock(name));
    const node = { type: b.type, id: b.id };
    switch (b.type) {
      case "repeter": node.n = Number(b.getFieldValue("N")); node.body = inner("DO"); break;
      case "jusqua": node.body = inner("DO"); break;
      case "jouer_note": node.note = b.getFieldValue("NOTE"); break;
      case "bruitage": node.bruit = b.getFieldValue("BRUIT"); break;
      case "si": node.cond = b.getFieldValue("COND"); node.body = inner("DO"); break;
      case "si_sinon": node.cond = b.getFieldValue("COND"); node.body = inner("DO"); node.else = inner("ELSE"); break;
      case "controls_repeat_ext": node.times = valeur(b, "TIMES"); node.body = inner("DO"); break;
      case "controls_whileUntil": node.mode = b.getFieldValue("MODE"); node.cond = valeur(b, "BOOL"); node.body = inner("DO"); break;
      case "controls_if": {
        const branches = b.inputList.filter((i) => i.name.startsWith("IF")).map((i) => i.name.slice(2));
        node.ifs = branches.map((k) => ({ cond: valeur(b, `IF${k}`), body: inner(`DO${k}`) }));
        if (b.getInput("ELSE")) node.else = inner("ELSE");
        break;
      }
      case "variables_set": node.name = b.getField("VAR").getText(); node.value = valeur(b, "VALUE"); break;
      case "math_change": node.name = b.getField("VAR").getText(); node.delta = valeur(b, "DELTA"); break;
      case "procedures_callnoreturn": node.name = b.getFieldValue("NAME"); node.args = b.getVars().map((_, i) => valeur(b, `ARG${i}`)); break;
      default: // blocs propres à un jeu : liste déroulante « ETAT » et branches « DO » / « ELSE » éventuelles
        if (b.getField("ETAT")) node.etat = b.getFieldValue("ETAT");
        if (b.getInput("DO")) node.body = inner("DO");
        if (b.getInput("ELSE")) node.else = inner("ELSE");
    }
    program.push(node);
  }
  return program;
}

/** Programme complet de l'espace de travail : définitions de procédures, puis blocs sous le départ. */
export function workspaceToProgram(ws, start) {
  const defs = ws.getTopBlocks(true)
    .filter((b) => b.type === "procedures_defnoreturn")
    .map((b) => ({ type: b.type, id: b.id, name: b.getFieldValue("NAME"), params: b.getVars(), body: blocksToProgram(b.getInputTargetBlock("STACK")) }));
  return [...defs, ...blocksToProgram(start?.getNextBlock() ?? null)];
}
