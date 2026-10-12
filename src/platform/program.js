// Convertit les blocs posés dans l'éditeur en programme simple pour le moteur (game/engine.js).

export function blocksToProgram(first) {
  const program = [];
  for (let b = first; b; b = b.getNextBlock()) {
    const inner = (name) => blocksToProgram(b.getInputTargetBlock(name));
    const node = { type: b.type, id: b.id };
    switch (b.type) {
      case "repeter": node.n = Number(b.getFieldValue("N")); node.body = inner("DO"); break;
      case "jusqua": node.body = inner("DO"); break;
      case "si": node.cond = b.getFieldValue("COND"); node.body = inner("DO"); break;
      case "si_sinon": node.cond = b.getFieldValue("COND"); node.body = inner("DO"); node.else = inner("ELSE"); break;
    }
    program.push(node);
  }
  return program;
}
