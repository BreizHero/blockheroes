// Pose un programme en blocs (même format que les solutions de tests/solutions). Sert aux niveaux de débogage :
// le champ « depart » du JSON d'un niveau est un programme bogué, posé sous le drapeau ; et aux tests.
// Instructions : { type, n, cond, body, else } et blocs officiels { type, times, cond, ifs, name, value… } ;
// valeurs : un nombre ou un booléen (bloc ombre) ou un { type, … } (voir program.js).

// entrées de valeur de chaque bloc officiel : nom de l'entrée Blockly → clé du nœud
const ENTREES = {
  controls_repeat_ext: { TIMES: "times" },
  controls_whileUntil: { BOOL: "cond" },
  variables_set: { VALUE: "value" },
  math_change: { DELTA: "delta" },
  logic_negate: { BOOL: "a" },
  logic_operation: { A: "a", B: "b" },
  logic_compare: { A: "a", B: "b" },
  math_arithmetic: { A: "a", B: "b" },
  lists_length: { VALUE: "list" },
  lists_getIndex: { VALUE: "list", AT: "at" },
};
// champs de liste déroulante : clé du nœud → nom du champ (seulement si le nœud porte cette clé en texte)
const CHAMPS = { mode: "MODE", op: "OP", where: "WHERE", note: "NOTE", bruit: "BRUIT", etat: "ETAT" };

/**
 * Pose le programme : définitions de procédures (blocs isolés), puis les instructions sous le bloc de départ.
 * @param {Blockly.Workspace} ws
 * @param {Blockly.Block} start  bloc « drapeau » déjà présent
 * @param {Array} program        nœuds du programme
 */
export function chargerProgramme(ws, start, program) {
  const defs = new Map(program.filter((n) => n.type === "procedures_defnoreturn").map((n) => [n.name, n]));
  const rendre = (b) => { if (b.initSvg) { b.initSvg(); b.render(); } }; // absent hors navigateur (tests)
  const variable = (name) => (ws.getVariable(name) ?? ws.createVariable(name)).getId();

  const creer = (n) => {
    const b = ws.newBlock(n.type);
    if (n.type === "repeter") b.setFieldValue(String(n.n), "N");
    if (["si", "si_sinon", "condition_jeu"].includes(n.type)) b.setFieldValue(n.cond, "COND");
    for (const [cle, champ] of Object.entries(CHAMPS)) if (typeof n[cle] === "string") b.setFieldValue(n[cle], champ);
    if (["variables_set", "math_change", "variables_get"].includes(n.type)) b.setFieldValue(variable(n.name), "VAR");
    if (n.type === "controls_if") b.loadExtraState({ elseIfCount: n.ifs.length - 1, hasElse: !!n.else });
    if (n.type === "lists_create_with") b.loadExtraState({ itemCount: n.items.length });
    if (n.type === "procedures_defnoreturn") { b.loadExtraState({ params: n.params.map((name) => ({ name })) }); b.setFieldValue(n.name, "NAME"); }
    if (n.type === "procedures_callnoreturn") b.loadExtraState({ name: n.name, params: defs.get(n.name)?.params ?? [] });
    for (const [entree, cle] of Object.entries(ENTREES[n.type] ?? {})) brancher(b.getInput(entree), n[cle]);
    n.items?.forEach((v, i) => brancher(b.getInput(`ADD${i}`), v));
    n.args?.forEach((v, i) => brancher(b.getInput(`ARG${i}`), v));
    n.ifs?.forEach((branche, i) => {
      brancher(b.getInput(`IF${i}`), branche.cond);
      enchainer(branche.body, b.getInput(`DO${i}`).connection);
    });
    rendre(b);
    return b;
  };
  /** Branche une valeur sur une entrée : bloc ombre pour un nombre ou un booléen, sinon bloc de valeur. */
  const brancher = (entree, v) => {
    if (v === null || v === undefined) return;
    let b;
    if (typeof v === "object") b = creer(v);
    else {
      b = ws.newBlock(typeof v === "boolean" ? "logic_boolean" : "math_number");
      if (typeof v === "boolean") b.setFieldValue(v ? "TRUE" : "FALSE", "BOOL"); else b.setFieldValue(String(v), "NUM");
      b.setShadow(true);
      rendre(b);
    }
    entree.connection.connect(b.outputConnection);
  };
  const enchainer = (nodes = [], connexion) => {
    for (const n of nodes) {
      const b = creer(n);
      connexion.connect(b.previousConnection);
      if (n.body && b.getInput("DO")) enchainer(n.body, b.getInput("DO").connection);
      if (n.else && b.getInput("ELSE")) enchainer(n.else, b.getInput("ELSE").connection);
      connexion = b.nextConnection;
    }
  };

  let y = 220;
  for (const def of defs.values()) {
    const b = creer(def);
    enchainer(def.body, b.getInput("STACK").connection);
    b.moveBy(24, y);
    y += 140;
  }
  enchainer(program.filter((n) => n.type !== "procedures_defnoreturn"), start.nextConnection);
  // newBlock crée la variable « item » par défaut : on retire celles que personne n'utilise
  for (const v of ws.getAllVariables()) if (!ws.getVariableUsesById(v.getId()).length) ws.deleteVariableById(v.getId());
}
