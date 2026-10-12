// Traduit un programme en JavaScript lisible, affiché à l'élève (« Voir mon code »).
// Les noms de fonctions viennent du jeu (partie « jeux » de src/langues/<code>.js, clé « code »).

export function programToJs(program, code, depth = 0) {
  const pad = "  ".repeat(depth);
  let out = "";
  for (const n of program) {
    const inner = (nodes) => programToJs(nodes ?? [], code, depth + 1);
    switch (n.type) {
      case "repeter": {
        const v = "ijk"[depth % 3];
        out += `${pad}for (let ${v} = 0; ${v} < ${n.n}; ${v}++) {\n${inner(n.body)}${pad}}\n`;
        break;
      }
      case "jusqua": out += `${pad}while (!${code.arrivee}) {\n${inner(n.body)}${pad}}\n`; break;
      case "si": out += `${pad}if (${code.conditions[n.cond]}) {\n${inner(n.body)}${pad}}\n`; break;
      case "si_sinon": out += `${pad}if (${code.conditions[n.cond]}) {\n${inner(n.body)}${pad}} else {\n${inner(n.else)}${pad}}\n`; break;
      default: out += `${pad}${code.appels[n.type]}\n`;
    }
  }
  return out;
}
