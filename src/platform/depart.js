// Programme de départ d'un niveau de débogage : le champ « depart » du JSON d'un niveau est un programme bogué
// (même format que les solutions de tests/solutions : [{ type, n, cond, body, else }]), posé en blocs sous le drapeau.

/**
 * Pose le programme sous le bloc de départ.
 * @param {Blockly.Workspace} ws
 * @param {Blockly.Block} start  bloc « drapeau » déjà présent
 * @param {Array} program        nœuds du programme
 */
export function chargerProgramme(ws, start, program) {
  const creer = (n) => {
    const b = ws.newBlock(n.type);
    if (n.type === "repeter") b.setFieldValue(String(n.n), "N");
    if (n.cond) b.setFieldValue(n.cond, "COND");
    if (b.initSvg) { b.initSvg(); b.render(); } // absent hors navigateur (tests)
    return b;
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
  enchainer(program, start.nextConnection);
}
